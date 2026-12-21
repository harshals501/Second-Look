// A change prompt: one finding written as a request a builder can paste into
// an AI coding or design tool. Built from the finding itself, in code, so it
// costs no model tokens and says nothing the finding doesn't.

import type { Finding, ScreenProfile } from "./types";

const MEASURED = /\blikely\b/i;

export function changePrompt(f: Finding, profile: ScreenProfile | null, context: string): string {
  const screen = profile
    ? `the ${profile.device.toLowerCase()} screen used by ${profile.audience.toLowerCase()} (${profile.task_moment.toLowerCase()})`
    : "this screen";
  const lines = [
    `Make one change to ${screen}.`,
    context ? `Context from the builder: ${context}` : null,
    "",
    `Problem: ${f.issue}`,
    `Why it matters: ${f.why_it_matters}`,
    `Change: ${f.fix}`,
    "",
    "Keep everything else on the screen as it is: layout, content and behaviour.",
    MEASURED.test(f.issue) || MEASURED.test(f.fix)
      ? "This was estimated from a screenshot. Check the real values in the code or design file before and after the change."
      : null,
    "When you're done, say exactly what you changed.",
  ];
  return lines.filter((l) => l !== null).join("\n");
}
