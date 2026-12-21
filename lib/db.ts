// Sign-ups: one row per Google account in a Postgres database (Neon, from the
// Vercel Marketplace). It holds the Google account ID, name, email, how many
// free reviews the person has used, and when they signed up. No screenshots
// or findings are ever stored here.
//
// Off until DATABASE_URL (or POSTGRES_URL) is set: then sign-in works as
// before and counts live in lib/usage.ts's store only.

import { neon } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || "";
export const dbConfigured = Boolean(url);
const sql = url ? neon(url) : null;

let ready: Promise<void> | null = null;
function ensureTable(): Promise<void> {
  ready ??= (async () => {
    await sql!`CREATE TABLE IF NOT EXISTS users (
      google_id      text PRIMARY KEY,
      email          text NOT NULL UNIQUE,
      name           text,
      reviews_used   integer NOT NULL DEFAULT 0,
      created_at     timestamptz NOT NULL DEFAULT now(),
      last_sign_in   timestamptz NOT NULL DEFAULT now()
    )`;
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

async function run<T>(f: () => Promise<T>, fallback: T): Promise<T> {
  if (!sql) return fallback;
  try {
    await ensureTable();
    return await f();
  } catch (e) {
    console.error(JSON.stringify({ event: "db_error", message: e instanceof Error ? e.message : "unknown" }));
    return fallback;
  }
}

/** Called on each Google sign-in: adds the person or refreshes their name. */
export function recordSignIn(googleId: string, email: string, name: string | null): Promise<void> {
  return run(async () => {
    await sql!`INSERT INTO users (google_id, email, name)
      VALUES (${googleId}, ${email.toLowerCase()}, ${name})
      ON CONFLICT (google_id) DO UPDATE
        SET email = EXCLUDED.email, name = EXCLUDED.name, last_sign_in = now()`;
  }, undefined);
}

/** Free reviews this signed-in person has used, or 0 if unknown. */
export function reviewsUsed(email: string): Promise<number> {
  return run(async () => {
    const rows = (await sql!`SELECT reviews_used FROM users WHERE email = ${email.toLowerCase()}`) as {
      reviews_used: number;
    }[];
    return rows[0]?.reviews_used ?? 0;
  }, 0);
}

/** Add (or with a negative number, give back) reviews used. */
export function addReviewsUsed(email: string, by: number): Promise<void> {
  return run(async () => {
    await sql!`UPDATE users SET reviews_used = GREATEST(0, reviews_used + ${by})
      WHERE email = ${email.toLowerCase()}`;
  }, undefined);
}

/** A review done before signing up counts once the person signs up to unlock it. */
export function markReviewUsed(email: string): Promise<void> {
  return run(async () => {
    await sql!`UPDATE users SET reviews_used = GREATEST(reviews_used, 1)
      WHERE email = ${email.toLowerCase()}`;
  }, undefined);
}

/** For /api/health: creates the table if needed and says whether it can be read. */
export async function dbStatus(): Promise<"not_configured" | "ready" | "error"> {
  if (!sql) return "not_configured";
  try {
    await ensureTable();
    const rows = (await sql`SELECT count(*)::int AS users, count(*) FILTER (WHERE reviews_used > 0)::int AS reviewed FROM users`) as {
      users: number;
      reviewed: number;
    }[];
    // Counts only, in the server log: no names or emails.
    console.log(JSON.stringify({ event: "db_health", users: rows[0]?.users ?? 0, reviewed: rows[0]?.reviewed ?? 0 }));
    return "ready";
  } catch (e) {
    console.error(JSON.stringify({ event: "db_error", message: e instanceof Error ? e.message : "unknown" }));
    return "error";
  }
}
