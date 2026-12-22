// Output schema from PRD v1, section 5.4, plus what the UI needs to show a
// finding's source. The knowledge base lives on the server (read from
// Notion), so each finding carries its own check and entry details.

export type UserRole = "older_adult" | "family_caregiver" | "care_staff" | "operator";
export type Severity = "critical" | "major" | "minor";
export type Confidence = "high" | "medium" | "low";

export interface ScreenProfile {
  /** Who uses the screen, in plain words. */
  audience: string;
  /** Care roles, when the screen is for older adults or their carers; else empty. */
  user_roles: UserRole[];
  device: string;
  task_moment: string;
}

export interface Finding {
  id: string;
  /** Server only: the public result leaves out the check (lib/publicResult.ts). */
  check_id?: string;
  /** Harshal's critique entry this draws on, or null. Server only. */
  entry_id?: string | null;
  severity: Severity;
  confidence: Confidence;
  issue: string;
  why_it_matters: string;
  fix: string;
  /** The check this finding cites, as the knowledge base had it. Server only. */
  check?: CheckInfo;
  /** The critique entry it draws on, if any. Server only. */
  entry?: { id: string; issue: string } | null;
  /** The Friction Map step it sits in: Glance, Grasp, Decide, Remember or Reach. */
  step?: string;
  /** Whether it draws on a real critique. */
  from_critique?: boolean;
  /** A prompt to paste into an AI tool to make the fix. Sent only after sign-in. */
  change_prompt?: string;
}

export interface CheckInfo {
  number: number;
  name: string;
  look_for: string;
  wcag: string | null;
  heuristic: string | null;
  principle: string | null;
  load: string[];
  source: string;
}

export interface ReviewResult {
  in_scope: boolean;
  screen_profile: ScreenProfile | null;
  not_sure: { flag: boolean; reason: string | null };
  findings: Finding[];
  /** The model that served this review. Server only: toPublic drops it. */
  model?: string;
  framework: {
    name: string;
    version: string;
    /** Date of the latest edit to the knowledge base. */
    kb_updated: string;
    /** "notion" normally; "cached" if Notion couldn't be read and the last good copy was used. */
    kb_source: "notion" | "cached";
    /** What one screenshot can't show, so Second Look never checks it. */
    never_claim: string[];
  };
  /** The visitor's allowance after this review (added by the route). */
  usage?: Usage;
  /**
   * Before sign-in: the severities of findings past the first five, and every
   * finding with its change prompt, sealed for /api/unlock (lib/unlock.ts).
   */
  locked?: { findings: { id: string; severity: Severity }[]; sealed: string };
}

export interface Usage {
  enforced: boolean;
  signedIn: boolean;
  name: string | null;
  remaining: number;
  limit: number;
}

export type ReviewErrorCode =
  | "bad_type"
  | "too_large"
  | "no_file"
  | "context_too_long"
  | "rate_limited"
  | "declined"
  | "incomplete"
  | "not_configured"
  | "server_error"
  | "sign_in_required"
  | "paid_required";

export interface ReviewError {
  error: ReviewErrorCode;
  message: string;
}

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_CONTEXT_CHARS = 200;
/** Most findings one review returns. The free review shows the 5 most serious. */
export const MAX_FINDINGS = 5;
/** Findings shown in full before sign-in; the rest are locked. */
export const FREE_VISIBLE = 5;
export const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  older_adult: "Older adult",
  family_caregiver: "Family caregiver",
  care_staff: "Care staff",
  operator: "Operator",
};
