// The Five Loads Lens v1: Second Look's review framework. Layers, in order:
// WCAG 2.2 AA (what a screenshot can show), Nielsen's 10 heuristics,
// universal design principles, and the visual, intellectual, mental, memory
// and motor load model. The knowledge base lives in kb/*.json and is
// validated here, so a broken file fails the build rather than a review.

import { z } from "zod";
import checksFile from "@/kb/checks.json";
import entriesFile from "@/kb/entries.json";
import type { UserRole } from "./types";

const Role = z.enum(["older_adult", "family_caregiver", "care_staff", "operator"]);

const CheckSchema = z.object({
  id: z.string().regex(/^C\d{2}$/),
  number: z.number().int().positive(),
  name: z.string().min(1),
  look_for: z.string().min(1),
  layers: z.object({
    wcag: z.string().nullable(),
    heuristic: z.string().nullable(),
    principle: z.string().nullable(),
    load: z.string(),
  }),
  judgeable: z.string(),
  user_roles: z.array(Role).min(1),
  source: z.string().min(1),
  added_by: z.string(),
});

const ChecksFileSchema = z.object({
  framework: z.string(),
  version: z.string(),
  updated: z.string(),
  notes: z.string(),
  not_judgeable_from_screenshot: z.array(z.string()),
  checks: z.array(CheckSchema).min(1),
});

// Fields from the critique guide, plus user_roles (PRD 5.4).
const EntrySchema = z.object({
  id: z.string().min(1),
  screen_type: z.string(),
  user_roles: z.array(Role).min(1),
  user_moment: z.string(),
  check: z.string(),
  severity: z.enum(["critical", "major", "minor"]),
  issue: z.string(),
  why_it_matters: z.string(),
  fix: z.string(),
  source: z.string(),
  example_screen: z.string(),
  date: z.string(),
});

export type Check = z.infer<typeof CheckSchema>;
export type Entry = z.infer<typeof EntrySchema>;

const kb = ChecksFileSchema.parse(checksFile);
export const ENTRIES: Entry[] = z.array(EntrySchema).parse(entriesFile);
export const CHECKS: Check[] = kb.checks;
export const FRAMEWORK_NAME = kb.framework;
export const FRAMEWORK_VERSION = kb.version;
export const NOT_JUDGEABLE = kb.not_judgeable_from_screenshot;

// Fail fast on repeated ids or entries that cite a check that doesn't exist.
const ids = new Set<string>();
for (const item of [...CHECKS, ...ENTRIES]) {
  if (ids.has(item.id)) throw new Error(`Knowledge base: id ${item.id} repeats`);
  ids.add(item.id);
}
for (const e of ENTRIES) {
  if (!CHECKS.some((c) => c.id === e.check)) throw new Error(`Knowledge base: entry ${e.id} cites unknown check ${e.check}`);
}

export function getCheck(id: string): Check | undefined {
  return CHECKS.find((c) => c.id === id);
}

export function getEntry(id: string): Entry | undefined {
  return ENTRIES.find((e) => e.id === id);
}

/** F1.5: the union of checks for the given roles. Checks 3 and 5 always apply (they're mapped to every role). */
export function checksForRoles(roles: UserRole[]): Check[] {
  return CHECKS.filter((c) => c.user_roles.some((r) => roles.includes(r)));
}
