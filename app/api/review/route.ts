import { NextResponse } from "next/server";
import { ReviewFailure, runReview } from "@/lib/review";
import { reserveReview, usageKind } from "@/lib/usage";
import { lockForVisitor } from "@/lib/unlock";
import { changePrompt } from "@/lib/changePrompt";
import { toPublic } from "@/lib/publicResult";
import { ACCEPTED_TYPES, MAX_CONTEXT_CHARS, MAX_FILE_BYTES, type ReviewError } from "@/lib/types";

// A full run of 140 checks can take over a minute; Vercel functions allow 300 s.
// The model call itself times out at 110 s.
export const maxDuration = 120;

// Best-effort limit per server instance. The real limit is a Vercel WAF rule
// set at deploy time (PRD 4.6); this only stops one tab hammering the route.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 8;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

// The image lives in memory for this request only and is never stored.
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return fail(429, "rate_limited", "Too many reviews in a short time. Wait a few minutes and try again.");

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail(400, "no_file", "Add a screenshot to review.");
  }

  const image = form.get("image");
  const context = String(form.get("context") ?? "").trim();

  if (!(image instanceof Blob) || image.size === 0) return fail(400, "no_file", "Add a screenshot to review.");
  if (!(ACCEPTED_TYPES as readonly string[]).includes(image.type))
    return fail(415, "bad_type", "That file type isn't supported. Use a PNG, JPG or WebP screenshot.");
  if (image.size > MAX_FILE_BYTES) return fail(413, "too_large", "That file is over 5 MB. Try a smaller screenshot.");
  if (context.length > MAX_CONTEXT_CHARS)
    return fail(400, "context_too_long", `Keep the context to ${MAX_CONTEXT_CHARS} characters.`);

  // Usage limit: one free review per person; more come with paid plans (lib/usage.ts).
  const slot = await reserveReview(req);
  if (!slot.ok) {
    console.log(JSON.stringify({ event: "review_limited", reason: slot.reason }));
    return fail(402, "paid_required", "You've used your free review. More reviews are coming with paid plans. Nothing was stored.");
  }

  try {
    const reviewed = await runReview(image, context, usageKind(slot.usage));
    // The public result names no checks or standards (lib/publicResult.ts).
    const full = toPublic({
      ...reviewed,
      findings: reviewed.findings.map((f) => ({ ...f, change_prompt: changePrompt(f, reviewed.screen_profile, context) })),
    });
    // Before sign-up: the top five findings, no change prompts, the rest sealed.
    const result = slot.usage.enforced && !slot.usage.signedIn ? lockForVisitor(full) : full;
    const res = NextResponse.json({ ...result, usage: slot.usage });
    if (slot.setCookie) res.headers.append("Set-Cookie", slot.setCookie);
    return res;
  } catch (err) {
    await slot.release().catch(() => {});
    console.log(
      JSON.stringify({
        event: "review_failed",
        error_type: err instanceof ReviewFailure ? err.code : "server_error",
        detail: err instanceof ReviewFailure ? err.detail : err instanceof Error ? err.name : undefined,
      }),
    );
    if (err instanceof ReviewFailure) {
      if (err.code === "not_configured")
        return fail(503, "not_configured", "Second Look isn't connected to its review model yet. Nothing was stored.");
      if (err.code === "declined")
        return fail(422, "declined", "Second Look couldn't review this screenshot. Try a different one. Nothing was stored.");
      if (err.code === "incomplete")
        return fail(502, "incomplete", "The review didn't finish. Try again. Nothing was stored.");
    }
    return fail(502, "server_error", "Something went wrong on our side. Your screenshot wasn't stored. Try again.");
  }
}

function fail(status: number, error: ReviewError["error"], message: string) {
  return NextResponse.json<ReviewError>({ error, message }, { status });
}
