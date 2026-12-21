// The Second Look skill's server side. The skill a developer installs is a
// short stub; everything it knows lives in Notion and is read live here:
// its instructions (a Notion page) and the checks (the checks database).
// Nothing is stored, and no model is called. Callers need the team key.

import { createHash, timingSafeEqual } from "node:crypto";

const NOTION_VERSION = "2025-09-03";
const api = () => process.env.NOTION_API_BASE || "https://api.notion.com/v1";

export const skillConfigured = () => Boolean(process.env.SECOND_LOOK_TEAM_KEY && process.env.NOTION_TOKEN);

/** Constant-time compare of the bearer token with SECOND_LOOK_TEAM_KEY. */
export function teamKeyOk(req: Request): boolean {
  const key = process.env.SECOND_LOOK_TEAM_KEY;
  const got = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!key || !got) return false;
  const a = createHash("sha256").update(key).digest();
  const b = createHash("sha256").update(got).digest();
  return timingSafeEqual(a, b);
}

type RichText = { plain_text: string; annotations?: { bold?: boolean; italic?: boolean; code?: boolean } }[];
interface Block {
  id: string;
  type: string;
  has_children?: boolean;
  [k: string]: unknown;
}

function text(rt: RichText | undefined): string {
  return (rt ?? [])
    .map((t) => {
      let s = t.plain_text;
      if (t.annotations?.code) s = `\`${s}\``;
      if (t.annotations?.bold) s = `**${s}**`;
      if (t.annotations?.italic) s = `*${s}*`;
      return s;
    })
    .join("");
}

async function children(token: string, id: string): Promise<Block[]> {
  const out: Block[] = [];
  let cursor: string | undefined;
  do {
    const url = `${api()}/blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, "Notion-Version": NOTION_VERSION },
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`Notion returned ${res.status} for the skill page`);
    const body = (await res.json()) as { results: Block[]; has_more: boolean; next_cursor: string | null };
    out.push(...body.results);
    cursor = body.has_more && body.next_cursor ? body.next_cursor : undefined;
  } while (cursor);
  return out;
}

/** A Notion page as Markdown: headings, paragraphs, lists, quotes, code, to two levels. */
export async function pageMarkdown(token: string, pageId: string, depth = 0): Promise<string> {
  const lines: string[] = [];
  const pad = "  ".repeat(depth);
  let n = 0;
  for (const b of await children(token, pageId)) {
    const v = b[b.type] as { rich_text?: RichText; language?: string; checked?: boolean } | undefined;
    const t = text(v?.rich_text);
    n = b.type === "numbered_list_item" ? n + 1 : 0;
    switch (b.type) {
      case "heading_1": lines.push(`\n# ${t}`); break;
      case "heading_2": lines.push(`\n## ${t}`); break;
      case "heading_3": lines.push(`\n### ${t}`); break;
      case "bulleted_list_item": lines.push(`${pad}- ${t}`); break;
      case "numbered_list_item": lines.push(`${pad}${n}. ${t}`); break;
      case "to_do": lines.push(`${pad}- [${v?.checked ? "x" : " "}] ${t}`); break;
      case "quote": case "callout": lines.push(`${pad}> ${t}`); break;
      case "code": lines.push("```" + (v?.language ?? ""), t, "```"); break;
      case "divider": lines.push("---"); break;
      case "paragraph": lines.push(t ? `${pad}${t}` : ""); break;
      default: break;
    }
    if (b.has_children && depth < 2 && b.type !== "child_page" && b.type !== "child_database") {
      lines.push(await pageMarkdown(token, b.id, depth + 1));
    }
  }
  const md = lines.join("\n").replace(/\n{3,}/g, "\n\n");
  return depth === 0 ? md.trim() : md;
}

export const SKILL_PAGE_TITLE = "Second Look skill";
let foundPageId: string | undefined;

/** The instructions page: SECOND_LOOK_SKILL_PAGE_ID, or the shared page titled "Second Look skill". */
export async function skillPageId(token: string): Promise<string | undefined> {
  if (process.env.SECOND_LOOK_SKILL_PAGE_ID) return process.env.SECOND_LOOK_SKILL_PAGE_ID;
  if (foundPageId) return foundPageId;
  const res = await fetch(`${api()}/search`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Notion-Version": NOTION_VERSION, "Content-Type": "application/json" },
    body: JSON.stringify({ query: SKILL_PAGE_TITLE, filter: { property: "object", value: "page" }, page_size: 20 }),
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Notion search returned ${res.status}`);
  const body = (await res.json()) as {
    results: { id: string; archived?: boolean; in_trash?: boolean; properties?: Record<string, { type: string; title?: { plain_text: string }[] }> }[];
  };
  const match = body.results.find((p) => {
    if (p.archived || p.in_trash) return false;
    const t = Object.values(p.properties ?? {}).find((v) => v.type === "title")?.title;
    return (t ?? []).map((x) => x.plain_text).join("").trim().toLowerCase() === SKILL_PAGE_TITLE.toLowerCase();
  });
  foundPageId = match?.id;
  return foundPageId;
}
