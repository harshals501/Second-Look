// What a review shows the public. The checks behind a review, their names,
// IDs and the standards they rest on, stay on the server: a finding says
// only which step of The Friction Map it sits in. Logs keep the check IDs.

import type { Finding, ReviewResult } from "./types";

export const FRICTION_MAP = "The Friction Map";

/** The five steps, one per kind of effort a screen can ask of people. */
export const STEPS = {
  visual: "Glance",
  intellectual: "Grasp",
  mental: "Decide",
  memory: "Remember",
  motor: "Reach",
} as const;
export type Step = (typeof STEPS)[keyof typeof STEPS];

export function stepOf(f: Finding): Step {
  const load = f.check?.load?.[0] as keyof typeof STEPS | undefined;
  return (load && STEPS[load]) || "Glance";
}

export function toPublic({ model: _model, ...r }: ReviewResult): ReviewResult {
  return {
    ...r,
    findings: r.findings.map(({ check_id: _id, check: _check, entry, entry_id: _e, ...f }) => ({
      ...f,
      step: stepOf({ ...f, check: _check } as Finding),
      from_critique: Boolean(entry),
    })),
    framework: {
      ...r.framework,
      name: FRICTION_MAP,
      // "Alt text (WCAG 1.1.1)" becomes "Alt text".
      never_claim: r.framework.never_claim.map((c) => c.replace(/\s*\([^)]*\)\s*$/, "")),
    },
  };
}
