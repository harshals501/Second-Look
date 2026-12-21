import { NextResponse } from "next/server";
import { runReview, SCENARIOS, type Scenario } from "@/lib/review-placeholder";
import { ACCEPTED_TYPES, MAX_CONTEXT_CHARS, MAX_FILE_BYTES, type ReviewError } from "@/lib/types";

// The image lives in memory for this request only and is never stored.
export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return fail(400, "no_file", "Add a screenshot to review.");
  }

  const image = form.get("image");
  const context = String(form.get("context") ?? "").trim();
  const scenarioRaw = String(form.get("scenario") ?? "result");

  if (!(image instanceof Blob) || image.size === 0) return fail(400, "no_file", "Add a screenshot to review.");
  if (!(ACCEPTED_TYPES as readonly string[]).includes(image.type))
    return fail(415, "bad_type", "That file type isn't supported. Use a PNG, JPG or WebP screenshot.");
  if (image.size > MAX_FILE_BYTES) return fail(413, "too_large", "That file is over 5 MB. Try a smaller screenshot.");
  if (context.length > MAX_CONTEXT_CHARS)
    return fail(400, "context_too_long", `Keep the context to ${MAX_CONTEXT_CHARS} characters.`);

  // Draft-one preview only: lets the UI show the error and rate-limit states.
  if (scenarioRaw === "rate_limited") return fail(429, "rate_limited", "Too many reviews in a short time. Wait a minute and try again.");
  if (scenarioRaw === "error") return fail(500, "server_error", "Something went wrong on our side. Your screenshot wasn't stored. Try again.");

  const scenario: Scenario = (SCENARIOS as string[]).includes(scenarioRaw) ? (scenarioRaw as Scenario) : "result";

  try {
    const result = await runReview(image, context, scenario);
    return NextResponse.json(result);
  } catch {
    return fail(500, "server_error", "Something went wrong on our side. Your screenshot wasn't stored. Try again.");
  }
}

function fail(status: number, error: ReviewError["error"], message: string) {
  return NextResponse.json<ReviewError>({ error, message }, { status });
}
