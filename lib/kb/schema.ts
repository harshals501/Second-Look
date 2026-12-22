// The knowledge base, as the review uses it. It is read from Notion at
// runtime (lib/kb/notion.ts) and lives only there: no copy of the checks is
// kept in this repo. Rows pass through these schemas, so a malformed row is
// skipped rather than breaking a review.

import { z } from "zod";

export const FRAMEWORK_NAME = "The Five Loads Lens";
export const FRAMEWORK_VERSION = "1";

export const Role = z.enum(["older_adult", "family_caregiver", "care_staff", "operator"]);
export const Load = z.enum(["visual", "intellectual", "mental", "memory", "motor"]);

// Where a check applies: General on every screen; a domain pack only when the
// screen is in that domain; AI-generated when the screen shows signs of it.
export const Pack = z.enum([
  "General",
  "Privacy",
  "E-commerce",
  "Fintech",
  "Healthcare",
  "AI products",
  "Dashboards",
  "Mobile apps",
  "AI-generated",
]);

// C01 to C100 are general checks; R are regulation, P domain and A AI-generated checks.
const CheckId = z.string().regex(/^[CRPA]\d{2,3}$/, "ID must look like C01, R01, P01 or A01");

export const CheckSchema = z.object({
  id: CheckId,
  number: z.number().int().positive(),
  name: z.string().min(1),
  look_for: z.string().min(1),
  layers: z.object({
    wcag: z.string().nullable(),
    heuristic: z.string().nullable(),
    principle: z.string().nullable(),
    load: z.array(Load).min(1),
  }),
  judgeable: z.string().min(1),
  user_roles: z.array(Role).min(1),
  source: z.string().min(1),
  pack: Pack.default("General"),
  /** Runs in the free review: the "Must have" box in Notion. */
  must_have: z.boolean().default(false),
});

// Fields from the critique guide, plus user_roles (PRD 5.4).
export const EntrySchema = z.object({
  id: z.string().min(1),
  check: CheckId,
  screen_type: z.string(),
  user_roles: z.array(Role).min(1),
  user_moment: z.string(),
  severity: z.enum(["critical", "major", "minor"]),
  issue: z.string().min(1),
  why_it_matters: z.string().min(1),
  fix: z.string().min(1),
  source: z.string(),
  example_screen: z.string(),
  date: z.string().nullable(),
});

export const KnowledgeBaseSchema = z.object({
  checks: z.array(CheckSchema).min(1),
  entries: z.array(EntrySchema),
  never_claim: z.array(z.string()),
  /** Latest edit to any row, ISO date. */
  updated: z.string(),
});

export type Check = z.infer<typeof CheckSchema>;
export type Entry = z.infer<typeof EntrySchema>;
export type KnowledgeBase = z.infer<typeof KnowledgeBaseSchema>;
export type KbSource = "notion" | "cached";

/** A check runs in the free review when "Must have" is ticked in Notion. */
export function isMustHave(check: { must_have?: boolean }): boolean {
  return Boolean(check.must_have);
}

/**
 * Integrity rules across rows: ids are unique, entries cite a check that
 * exists. Offending rows are dropped and reported, not thrown.
 */
export function tidy(kb: KnowledgeBase): { kb: KnowledgeBase; skipped: { id: string; reason: string }[] } {
  const skipped: { id: string; reason: string }[] = [];
  const seen = new Set<string>();
  const checks = [...kb.checks]
    .sort((a, b) => a.number - b.number || a.id.localeCompare(b.id))
    .filter((c) => (seen.has(c.id) ? (skipped.push({ id: c.id, reason: "repeated id" }), false) : seen.add(c.id)));
  const entries = [...kb.entries]
    .sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }))
    .filter((e) => {
      if (seen.has(e.id)) return skipped.push({ id: e.id, reason: "repeated id" }), false;
      if (!checks.some((c) => c.id === e.check)) return skipped.push({ id: e.id, reason: `unknown check ${e.check}` }), false;
      seen.add(e.id);
      return true;
    });
  return { kb: { ...kb, checks, entries }, skipped };
}
