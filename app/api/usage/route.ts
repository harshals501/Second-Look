import { NextResponse } from "next/server";
import { getUsage } from "@/lib/usage";

export const dynamic = "force-dynamic";

// What the demo shows above the upload: free review left, or signed-in allowance.
export async function GET(req: Request) {
  return NextResponse.json(await getUsage(req), { headers: { "Cache-Control": "no-store" } });
}
