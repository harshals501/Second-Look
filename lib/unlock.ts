// Change prompts, and findings past the first five, are locked until the
// visitor signs up. The
// server holds no copy: it seals them (AES-256-GCM, keyed from AUTH_SECRET)
// and hands the sealed text to the browser, which sends it back to
// /api/unlock after Google sign-in. So the blur can't be lifted in dev tools,
// the review isn't rerun, and nothing about the screenshot is stored.

import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
import { FREE_VISIBLE, type Finding, type ReviewResult } from "./types";

const TTL_MS = 2 * 60 * 60 * 1000; // two hours to sign in and come back

function key(): Buffer {
  return createHash("sha256").update(`second-look-unlock:${process.env.AUTH_SECRET ?? ""}`).digest();
}

export function seal(findings: Finding[]): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify({ exp: Date.now() + TTL_MS, findings }), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

/** The sealed findings, or null if the text was tampered with or has expired. */
export function unseal(sealed: string): Finding[] | null {
  try {
    const raw = Buffer.from(sealed, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", key(), raw.subarray(0, 12));
    decipher.setAuthTag(raw.subarray(12, 28));
    const text = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8");
    const { exp, findings } = JSON.parse(text) as { exp: number; findings: Finding[] };
    return Date.now() < exp ? findings : null;
  } catch {
    return null;
  }
}

/**
 * Before sign-in: show the first five findings without their change prompts,
 * and seal every finding, prompts included, for /api/unlock after sign-in.
 */
export function lockForVisitor(result: ReviewResult): ReviewResult {
  if (result.findings.length === 0) return result;
  const extra = result.findings.slice(FREE_VISIBLE);
  return {
    ...result,
    findings: result.findings.slice(0, FREE_VISIBLE).map(({ change_prompt: _p, ...f }) => f),
    locked: { findings: extra.map((f) => ({ id: f.id, severity: f.severity })), sealed: seal(result.findings) },
  };
}
