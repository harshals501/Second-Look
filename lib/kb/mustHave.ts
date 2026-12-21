// The must-have checks: the ones the free review runs. This list is the
// source of truth, so the free review works without editing Notion. A check
// ticked "Must have" in Notion counts too, so the list can grow from either
// place. To add one here, add its ID.
//
// From the candidate-checks review, Dec 21, 2026: 33 general checks,
// 11 regulation checks and 7 for AI-generated screens.

export const MUST_HAVE_IDS: ReadonlySet<string> = new Set([
  // General
  "C28", "C29", "C30", "C31", "C32", "C33", "C45", "C46", "C47", "C48", "C50",
  "C52", "C56", "C57", "C58", "C61", "C63", "C66", "C67", "C68", "C69", "C70",
  "C71", "C72", "C73", "C74", "C75", "C84", "C86", "C87", "C88", "C92", "C94",
  // Regulation
  "R01", "R02", "R03", "R07", "R09", "R10", "R11", "R13", "R15", "R18", "R19",
  // AI-generated screens
  "A01", "A02", "A04", "A05", "A06", "A07", "A12",
]);

export function isMustHave(check: { id: string; must_have?: boolean }): boolean {
  return MUST_HAVE_IDS.has(check.id) || Boolean(check.must_have);
}
