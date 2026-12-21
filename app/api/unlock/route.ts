import { NextResponse } from "next/server";
import { auth, authConfigured } from "@/auth";
import { unseal } from "@/lib/unlock";
import { markReviewUsed } from "@/lib/db";

export const dynamic = "force-dynamic";

// Signed-in visitors trade the sealed text from a locked review for every
// finding with its change prompt. The findings are in the text and aren't
// stored; the sign-ups database only notes that this person's free review is used.
export async function POST(req: Request) {
  if (!authConfigured) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const session = await auth().catch(() => null);
  if (!session?.user?.email) return NextResponse.json({ error: "sign_in_required" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { sealed?: unknown } | null;
  const findings = typeof body?.sealed === "string" && body.sealed.length < 200_000 ? unseal(body.sealed) : null;
  if (!findings)
    return NextResponse.json({ error: "expired", message: "That review has expired. Its change prompts can't be shown now. Nothing was stored." }, { status: 410 });
  await markReviewUsed(session.user.email);
  console.log(JSON.stringify({ event: "findings_unlocked", n: findings.length }));
  return NextResponse.json({ findings }, { headers: { "Cache-Control": "no-store" } });
}
