// PLACEHOLDER review logic. No model is called and the screenshot is not
// read. It returns fixed sample results so every UI state can be built and
// checked. The real review (framework + chosen AI model) replaces
// runReview() later; its return type is the contract the UI depends on.

import { getCheck } from "./framework";
import { MAX_FINDINGS, type Finding, type ReviewResult } from "./types";

export type Scenario = "result" | "not_sure" | "off_topic";
export const SCENARIOS: Scenario[] = ["result", "not_sure", "off_topic"];

const SAMPLE_FINDINGS: Finding[] = [
  {
    id: "f1",
    check_id: "C05",
    entry_id: null,
    severity: "critical",
    confidence: "medium",
    issue: "Sample: the missed-dose alert seems to rely on red colour alone.",
    why_it_matters:
      "A caregiver with reduced colour vision, or glancing at the phone at night, may not tell a missed dose from a routine reminder.",
    fix: "Add a label (\"Missed\") and an icon to the alert, and keep the colour as a third signal.",
  },
  {
    id: "f2",
    check_id: "C01",
    entry_id: null,
    severity: "major",
    confidence: "low",
    issue: "Sample: the Call button is likely smaller than 44 by 44 px.",
    why_it_matters: "Small targets cause missed taps for people with tremor or reduced dexterity.",
    fix: "Make key actions at least 44 by 44 px. Sizes from a screenshot are estimates, so confirm in your design file.",
  },
  {
    id: "f3",
    check_id: "C03",
    entry_id: null,
    severity: "minor",
    confidence: "low",
    issue: "Sample: the grey timestamp text is likely below 4.5:1 contrast.",
    why_it_matters: "Older eyes lose contrast sensitivity, so faint text becomes unreadable.",
    fix: "Darken the text and check the exact ratio with a contrast checker.",
  },
];

export async function runReview(_image: Blob, _context: string, scenario: Scenario): Promise<ReviewResult> {
  // Simulate model latency so the reviewing state is visible.
  await new Promise((r) => setTimeout(r, 1200));

  if (scenario === "off_topic") {
    return { in_scope: false, screen_profile: null, not_sure: { flag: false, reason: null }, findings: [], placeholder: true };
  }

  const profile = {
    user_roles: ["family_caregiver" as const],
    device: "Mobile",
    task_moment: "Checking a parent's medicines at night (sample)",
  };

  if (scenario === "not_sure") {
    return {
      in_scope: true,
      screen_profile: profile,
      not_sure: { flag: true, reason: "The screenshot is too small or blurry to read the text with confidence." },
      findings: [],
      placeholder: true,
    };
  }

  return {
    in_scope: true,
    screen_profile: profile,
    not_sure: { flag: false, reason: null },
    findings: postCheck(SAMPLE_FINDINGS),
    placeholder: true,
  };
}

/** F1.8: drop findings that cite an unknown check id, cap at 5, rank by severity. */
export function postCheck(findings: Finding[]): Finding[] {
  const order = { critical: 0, major: 1, minor: 2 };
  return findings
    .filter((f) => getCheck(f.check_id))
    .sort((a, b) => order[a.severity] - order[b.severity])
    .slice(0, MAX_FINDINGS);
}
