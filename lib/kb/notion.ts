// Reads the knowledge base from the two Notion databases under the
// "Second Look knowledge base" page, through the Notion REST API
// (data sources, API version 2025-09-03). Plain fetch, no SDK.

import { CheckSchema, EntrySchema, type Check, type Entry, type KnowledgeBase } from "./schema";

const NOTION_VERSION = "2025-09-03";
// Read at call time, not import time, so scripts can load .env.local first.
const api = () => process.env.NOTION_API_BASE || "https://api.notion.com/v1";

// Data source ids of the two databases. Override with env vars if the
// databases are ever recreated.
const checksDataSource = () => process.env.NOTION_CHECKS_DATA_SOURCE_ID || "43d19741-fd10-8196-a5a5-000bf7bde1fb";
const entriesDataSource = () => process.env.NOTION_ENTRIES_DATA_SOURCE_ID || "43d19741-fd10-8168-a1ec-000b2c6f6123";

type Prop =
  | { type: "title"; title: { plain_text: string }[] }
  | { type: "rich_text"; rich_text: { plain_text: string }[] }
  | { type: "number"; number: number | null }
  | { type: "select"; select: { name: string } | null }
  | { type: "multi_select"; multi_select: { name: string }[] }
  | { type: "checkbox"; checkbox: boolean }
  | { type: "unique_id"; unique_id: { prefix: string | null; number: number | null } }
  | { type: "date"; date: { start: string } | null }
  | { type: string; [k: string]: unknown };

interface Row {
  id: string;
  last_edited_time: string;
  in_trash?: boolean;
  archived?: boolean;
  properties: Record<string, Prop>;
}

export class NotionError extends Error {
  constructor(
    message: string,
    public status?: number,
  ) {
    super(message);
  }
}

async function queryAll(token: string, dataSourceId: string, timeoutMs: number): Promise<Row[]> {
  const rows: Row[] = [];
  let cursor: string | undefined;
  do {
    const res = await fetch(`${api()}/data_sources/${dataSourceId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ page_size: 100, ...(cursor ? { start_cursor: cursor } : {}) }),
      signal: AbortSignal.timeout(timeoutMs),
      cache: "no-store",
    });
    if (!res.ok) throw new NotionError(`Notion returned ${res.status} for data source ${dataSourceId}`, res.status);
    const body = (await res.json()) as { results: Row[]; has_more: boolean; next_cursor: string | null };
    rows.push(...body.results.filter((r) => !r.in_trash && !r.archived));
    cursor = body.has_more && body.next_cursor ? body.next_cursor : undefined;
  } while (cursor);
  return rows;
}

// ---------- Property readers ----------

function text(p: Prop | undefined): string | null {
  if (!p) return null;
  if (p.type === "title" && "title" in p) return join(p.title as { plain_text: string }[]);
  if (p.type === "rich_text" && "rich_text" in p) return join(p.rich_text as { plain_text: string }[]);
  if (p.type === "select" && "select" in p) return (p.select as { name: string } | null)?.name ?? null;
  return null;
}
function join(parts: { plain_text: string }[]): string | null {
  const s = parts.map((t) => t.plain_text).join("").trim();
  return s || null;
}
function num(p: Prop | undefined): number | null {
  return p?.type === "number" && "number" in p ? (p.number as number | null) : null;
}
function list(p: Prop | undefined): string[] {
  return p?.type === "multi_select" && "multi_select" in p ? (p.multi_select as { name: string }[]).map((o) => o.name) : [];
}
function checked(p: Prop | undefined): boolean {
  return p?.type === "checkbox" && "checkbox" in p ? Boolean(p.checkbox) : false;
}
function uniqueId(p: Prop | undefined): string | null {
  if (p?.type !== "unique_id" || !("unique_id" in p)) return null;
  const u = p.unique_id as { prefix: string | null; number: number | null };
  return u.number == null ? null : u.prefix ? `${u.prefix}-${u.number}` : String(u.number);
}
function date(p: Prop | undefined): string | null {
  return p?.type === "date" && "date" in p ? ((p.date as { start: string } | null)?.start ?? null) : null;
}

// ---------- Row mappers ----------

export type Skipped = { id: string; reason: string };

export function mapCheckRows(rows: Row[]): { checks: Check[]; never_claim: string[]; skipped: Skipped[] } {
  const checks: Check[] = [];
  const never: { n: number; name: string }[] = [];
  const skipped: Skipped[] = [];
  for (const r of rows) {
    const p = r.properties;
    if (!checked(p["Active"])) continue;
    const id = text(p["ID"]) ?? r.id;
    if (text(p["Kind"]) === "Never claim") {
      const name = text(p["Name"]);
      if (name) never.push({ n: num(p["Number"]) ?? 999, name });
      continue;
    }
    const parsed = CheckSchema.safeParse({
      id,
      number: num(p["Number"]),
      name: text(p["Name"]),
      look_for: text(p["Look for"]),
      layers: {
        wcag: text(p["WCAG"]),
        heuristic: text(p["Heuristic"]),
        principle: text(p["Principle"]),
        load: list(p["Load"]),
      },
      judgeable: text(p["Judgeable"]) ?? "partly",
      user_roles: list(p["User roles"]),
      source: text(p["Source"]),
      pack: text(p["Pack"]) ?? "General",
      must_have: checked(p["Must have"]),
    });
    if (parsed.success) checks.push(parsed.data);
    else skipped.push({ id, reason: firstIssue(parsed.error) });
  }
  never.sort((a, b) => a.n - b.n);
  return { checks, never_claim: never.map((x) => x.name), skipped };
}

export function mapEntryRows(rows: Row[]): { entries: Entry[]; skipped: Skipped[] } {
  const entries: Entry[] = [];
  const skipped: Skipped[] = [];
  for (const r of rows) {
    const p = r.properties;
    if (text(p["Status"]) !== "Ready") continue;
    const id = uniqueId(p["Entry ID"]) ?? r.id;
    const parsed = EntrySchema.safeParse({
      id,
      check: (text(p["Check ID"]) ?? "").toUpperCase(),
      screen_type: text(p["Screen type"]) ?? "",
      user_roles: list(p["User roles"]),
      user_moment: text(p["User moment"]) ?? "",
      severity: text(p["Severity"]),
      issue: text(p["Issue"]),
      why_it_matters: text(p["Why it matters"]),
      fix: text(p["Fix"]),
      source: text(p["Source"]) ?? "",
      example_screen: text(p["Example screen"]) ?? "",
      date: date(p["Date"]),
    });
    if (parsed.success) entries.push(parsed.data);
    else skipped.push({ id, reason: firstIssue(parsed.error) });
  }
  return { entries, skipped };
}

function firstIssue(err: { issues: { path: PropertyKey[]; message: string }[] }): string {
  const i = err.issues[0];
  return i ? `${i.path.map(String).join(".") || "row"}: ${i.message}` : "invalid row";
}

/** Fetch and map both databases. Throws NotionError if Notion can't be read. */
export async function readFromNotion(token: string, timeoutMs = 8000): Promise<{ kb: KnowledgeBase; skipped: Skipped[] }> {
  const [checkRows, entryRows] = await Promise.all([
    queryAll(token, checksDataSource(), timeoutMs),
    queryAll(token, entriesDataSource(), timeoutMs),
  ]);
  const c = mapCheckRows(checkRows);
  const e = mapEntryRows(entryRows);
  if (c.checks.length === 0) throw new NotionError("Notion returned no active checks");
  const updated = [...checkRows, ...entryRows].map((r) => r.last_edited_time).sort().at(-1) ?? new Date().toISOString();
  return {
    kb: { checks: c.checks, entries: e.entries, never_claim: c.never_claim, updated: updated.slice(0, 10) },
    skipped: [...c.skipped, ...e.skipped],
  };
}
