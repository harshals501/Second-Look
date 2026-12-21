// Output schema from PRD v1, section 5.4. The UI renders exactly this shape,
// so swapping the placeholder for the real model call needs no UI change.

export type UserRole = "older_adult" | "family_caregiver" | "care_staff" | "operator";
export type Severity = "critical" | "major" | "minor";
export type Confidence = "high" | "medium" | "low";

export interface ScreenProfile {
  user_roles: UserRole[];
  device: string;
  task_moment: string;
}

export interface Finding {
  id: string;
  check_id: string;
  /** Harshal's critique entry this draws on, or null. */
  entry_id: string | null;
  severity: Severity;
  confidence: Confidence;
  issue: string;
  why_it_matters: string;
  fix: string;
}

export interface ReviewResult {
  in_scope: boolean;
  screen_profile: ScreenProfile | null;
  not_sure: { flag: boolean; reason: string | null };
  findings: Finding[];
  /** The model that served this review. */
  model: string;
  /** True only for fixed sample output. Real reviews are false. */
  placeholder: boolean;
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
  | "server_error";

export interface ReviewError {
  error: ReviewErrorCode;
  message: string;
}

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const MAX_CONTEXT_CHARS = 200;
export const MAX_FINDINGS = 5;
export const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"] as const;

export const ROLE_LABELS: Record<UserRole, string> = {
  older_adult: "Older adult",
  family_caregiver: "Family caregiver",
  care_staff: "Care staff",
  operator: "Operator",
};
