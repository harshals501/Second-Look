import { NextResponse } from "next/server";
import { authConfigured } from "@/auth";
import { dbStatus } from "@/lib/db";

export const dynamic = "force-dynamic";

// Whether the sign-ups database and Google sign-in are set up. Says nothing
// about anyone: no rows, counts or settings values.
export async function GET() {
  return NextResponse.json(
    { database: await dbStatus(), sign_in: authConfigured ? "configured" : "not_configured" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
