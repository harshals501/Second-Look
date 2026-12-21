import { NextResponse } from "next/server";
import { readFromNotion } from "@/lib/kb/notion";
import { isMustHave } from "@/lib/kb/mustHave";
import { pageMarkdown, skillConfigured, skillPageId, teamKeyOk } from "@/lib/skillServer";

export const dynamic = "force-dynamic";

const json = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

// GET /api/skill?part=instructions            the skill's instructions: the Notion page
//                                             titled "Second Look skill" (or SECOND_LOOK_SKILL_PAGE_ID)
// GET /api/skill?part=checks&packs=Fintech&scope=must|all
//                                             checks from the Notion database
// Authorization: Bearer <team key>. Reads Notion live; stores nothing; calls no model.
export async function GET(req: Request) {
  if (!skillConfigured()) return json({ error: "not_configured" }, 503);
  if (!teamKeyOk(req)) return json({ error: "unauthorized" }, 401);
  const token = process.env.NOTION_TOKEN!;
  const url = new URL(req.url);
  const part = url.searchParams.get("part") ?? "instructions";

  try {
    if (part === "instructions") {
      const pageId = await skillPageId(token);
      if (!pageId) return json({ error: "no_instructions_page" }, 503);
      const markdown = await pageMarkdown(token, pageId);
      console.log(JSON.stringify({ event: "skill_instructions", chars: markdown.length }));
      return json({ markdown });
    }

    if (part === "checks") {
      const packs = new Set(
        ["General", ...(url.searchParams.get("packs") ?? "").split(",")].map((p) => p.trim()).filter(Boolean),
      );
      const all = url.searchParams.get("scope") === "all";
      const { kb } = await readFromNotion(token);
      const checks = kb.checks
        .filter((c) => packs.has(c.pack) && (all || isMustHave(c)))
        .map((c) => ({ id: c.id, name: c.name, look_for: c.look_for, judgeable: c.judgeable, pack: c.pack }));
      console.log(JSON.stringify({ event: "skill_checks", n: checks.length, packs: [...packs], all }));
      return json({ checks, never_claim: kb.never_claim, updated: kb.updated });
    }

    return json({ error: "unknown_part" }, 400);
  } catch {
    console.error(JSON.stringify({ event: "skill_error", part }));
    return json({ error: "notion_unavailable" }, 502);
  }
}
