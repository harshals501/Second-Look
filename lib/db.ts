// Skill usage: one row per call to /api/skill, in Postgres (Neon, from the
// Vercel Marketplace). Each row holds only what was asked for: the part
// (instructions or checks), the packs and scope, how many checks went back,
// and when. No code, screenshots, findings, names or keys are stored.
//
// Off until DATABASE_URL (or POSTGRES_URL) is set; the skill works without it.
// Logging never fails or slows a skill call: errors are logged and dropped.

import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const dbConfigured = Boolean(url);
const sql = url ? neon(url) : null;

let ready: Promise<void> | null = null;
function ensureTable(): Promise<void> {
  ready ??= (async () => {
    await sql!`CREATE TABLE IF NOT EXISTS skill_calls (
      id          bigserial PRIMARY KEY,
      part        text NOT NULL,
      packs       text,
      scope       text,
      checks_sent integer,
      ok          boolean NOT NULL,
      created_at  timestamptz NOT NULL DEFAULT now()
    )`;
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

export interface SkillCall {
  part: string;
  packs?: string;
  scope?: string;
  checksSent?: number;
  ok: boolean;
}

/** Records one skill call. Never throws. */
export async function logSkillCall(c: SkillCall): Promise<void> {
  if (!sql) return;
  try {
    await ensureTable();
    await sql`INSERT INTO skill_calls (part, packs, scope, checks_sent, ok)
      VALUES (${c.part}, ${c.packs ?? null}, ${c.scope ?? null}, ${c.checksSent ?? null}, ${c.ok})`;
  } catch (e) {
    console.error(JSON.stringify({ event: "db_error", message: e instanceof Error ? e.message : "unknown" }));
  }
}

/** For /api/health: whether the usage table can be reached. */
export async function dbStatus(): Promise<"not_configured" | "ok" | "error"> {
  if (!sql) return "not_configured";
  try {
    await ensureTable();
    await sql`SELECT 1 FROM skill_calls LIMIT 1`;
    return "ok";
  } catch {
    return "error";
  }
}
