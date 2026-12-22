import { NextResponse } from "next/server";
import { dbStatus } from "@/lib/db";
import { skillConfigured } from "@/lib/skillServer";

export const dynamic = "force-dynamic";

// Whether the skill server is switched on (NOTION_TOKEN and SECOND_LOOK_TEAM_KEY
// both set) and whether the usage log can be reached. Says nothing about values.
export async function GET() {
  return NextResponse.json(
    { skill: skillConfigured() ? "configured" : "not_configured", usage_log: await dbStatus() },
    { headers: { "Cache-Control": "no-store" } },
  );
}
