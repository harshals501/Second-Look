// Refresh kb/snapshot.json from Notion: npm run kb:pull
// Needs NOTION_TOKEN (in .env.local or the shell). The snapshot is the
// fallback the app uses when Notion can't be reached, so commit it after
// a pull that changed it.

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { readFromNotion } from "../lib/kb/notion";
import { KnowledgeBaseSchema, tidy } from "../lib/kb/schema";

function loadEnvLocal() {
  if (!existsSync(".env.local")) return;
  for (const line of readFileSync(".env.local", "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

async function main() {
  loadEnvLocal();
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new Error("Set NOTION_TOKEN first.");
  const { kb: raw, skipped: rowSkips } = await readFromNotion(token, 20_000);
  const { kb, skipped } = tidy(KnowledgeBaseSchema.parse(raw));
  writeFileSync("kb/snapshot.json", JSON.stringify(kb, null, 2) + "\n");
  console.log(`Wrote kb/snapshot.json: ${kb.checks.length} checks, ${kb.entries.length} entries, ${kb.never_claim.length} never-claim items, updated ${kb.updated}.`);
  for (const s of [...rowSkips, ...skipped]) console.log(`Skipped ${s.id}: ${s.reason}`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
