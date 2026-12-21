// PLACEHOLDER. The review framework is still being researched: WCAG,
// Nielsen's 10 heuristics, universal design principles and the visual,
// intellectual, mental, memory and motor load model, under a framework name
// Harshal hasn't chosen yet. Until then the UI shows the 15 checks from the
// Senior living UX critique guide (Dec 16, 2026) so the Source toggle has
// something real to point at. Replace this file when the framework is settled.

export const FRAMEWORK_NAME = "Framework name to come";
export const FRAMEWORK_IS_PLACEHOLDER = true;

export interface Check {
  id: string;
  number: number;
  name: string;
  look_for: string;
  source: string;
}

export const CHECKS: Check[] = [
  { id: "C01", number: 1, name: "Touch targets", look_for: "At least 24 by 24 CSS px; aim for 44 by 44 on key actions like Call, Confirm, SOS", source: "WCAG 2.5.8, 2.5.5" },
  { id: "C02", number: 2, name: "Spacing between targets", look_for: "Tightly clustered links cause wrong taps for people with reduced dexterity", source: "NN/g; W3C older users" },
  { id: "C03", number: 3, name: "Text contrast", look_for: "4.5:1 minimum for body text; older eyes lose contrast sensitivity", source: "WCAG 1.4.3; W3C older users" },
  { id: "C04", number: 4, name: "Text size and zoom", look_for: "Readable default size; layout survives 200% text resize", source: "WCAG 1.4.4; NN/g" },
  { id: "C05", number: 5, name: "Colour is never the only signal", look_for: "Alert severity, vitals out of range and task status also use text, icon or shape", source: "WCAG 1.4.1" },
  { id: "C06", number: 6, name: "Alert priority is unmistakable", look_for: "Critical, warning and info look and sound different; few alerts reach the top tier", source: "Lewandowska 2020" },
  { id: "C07", number: 7, name: "One clear next action per alert", look_for: "Each alert says what happened, to whom, when, and the one thing to do now", source: "Inference from check 6; NN/g" },
  { id: "C08", number: 8, name: "Caregiver and older adult both served", look_for: "The screen shows who did what so handoffs don't drop", source: "AARP AgeTech Collaborative" },
  { id: "C09", number: 9, name: "No re-typing across tools", look_for: "Data already entered is carried forward", source: "WCAG 3.3.7; LeadingAge CTO Hotline" },
  { id: "C10", number: 10, name: "Errors are easy to see and fix", look_for: "Plain message, what went wrong, how to fix it", source: "NN/g" },
  { id: "C11", number: 11, name: "Low memory load", look_for: "Steps stay visible, no hidden menus, no codes to remember", source: "W3C older users; WCAG 3.3.8; NN/g" },
  { id: "C12", number: 12, name: "Stable, consistent navigation", look_for: "Key steps stay in the same place across updates", source: "NN/g" },
  { id: "C13", number: 13, name: "Enough time", look_for: "No time-outs that lose work; user can extend or turn off limits", source: "WCAG 2.2.1" },
  { id: "C14", number: 14, name: "Consent the person understands and can change", look_for: "Plain words on what is monitored and who sees it", source: "Sun et al. 2024" },
  { id: "C15", number: 15, name: "Builds confidence, not blame", look_for: "Reassuring copy, undo, visible help", source: "NN/g" },
];

export function getCheck(id: string): Check | undefined {
  return CHECKS.find((c) => c.id === id);
}
