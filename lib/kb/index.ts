// One place the review gets its knowledge base from: Notion only.
// Order: a fresh in-memory copy (5 minutes) → Notion → the last good Notion
// copy this server already holds. There is no copy of the checks in the repo,
// so if Notion can't be read and nothing is cached, the review fails cleanly
// instead of falling back to a file.

import { readFromNotion } from "./notion";
import { tidy, type KbSource, type KnowledgeBase } from "./schema";

const TTL_MS = Number(process.env.KB_CACHE_SECONDS ?? 300) * 1000;

export interface LoadedKb {
  kb: KnowledgeBase;
  source: KbSource;
}

export class KnowledgeBaseUnavailable extends Error {}

let cached: (LoadedKb & { at: number }) | null = null;
let inflight: Promise<LoadedKb> | null = null;

async function load(): Promise<LoadedKb> {
  const token = process.env.NOTION_TOKEN;
  if (!token) throw new KnowledgeBaseUnavailable("NOTION_TOKEN is not set");
  const started = Date.now();
  try {
    const { kb: raw, skipped: rowSkips } = await readFromNotion(token);
    const { kb, skipped } = tidy(raw);
    const all = [...rowSkips, ...skipped];
    console.log(
      JSON.stringify({
        event: "kb_loaded",
        source: "notion",
        latency_ms: Date.now() - started,
        checks: kb.checks.length,
        must_have: kb.checks.filter((c) => c.must_have).length,
        entries: kb.entries.length,
        never_claim: kb.never_claim.length,
        skipped: all,
      }),
    );
    cached = { kb, source: "notion", at: Date.now() };
    return cached;
  } catch (err) {
    console.log(
      JSON.stringify({
        event: "kb_fallback",
        reason: err instanceof Error ? err.message : "unknown",
        using: cached ? "last_notion_copy" : "none",
      }),
    );
    if (!cached) throw new KnowledgeBaseUnavailable(err instanceof Error ? err.message : "Notion unavailable");
    const fallback: LoadedKb = { kb: cached.kb, source: "cached" };
    // Try Notion again after a short pause rather than on every request.
    cached = { ...cached, at: Date.now() - TTL_MS + 30_000 };
    return fallback;
  }
}

export async function getKnowledgeBase(): Promise<LoadedKb> {
  if (cached && Date.now() - cached.at < TTL_MS) return cached;
  inflight ??= load().finally(() => (inflight = null));
  return inflight;
}

/** Test hook: forget the cached copy. */
export function resetKnowledgeBaseCache() {
  cached = null;
}
