// One place the review gets its knowledge base from.
// Order: a fresh in-memory copy (5 minutes) → Notion → the last good Notion
// copy → kb/snapshot.json. Notion being slow or down never fails a review.

import snapshotFile from "@/kb/snapshot.json";
import { readFromNotion } from "./notion";
import { KnowledgeBaseSchema, tidy, type KbSource, type KnowledgeBase } from "./schema";

const TTL_MS = Number(process.env.KB_CACHE_SECONDS ?? 300) * 1000;

export interface LoadedKb {
  kb: KnowledgeBase;
  source: KbSource;
}

let cached: (LoadedKb & { at: number }) | null = null;
let inflight: Promise<LoadedKb> | null = null;
let snapshot: KnowledgeBase | null = null;

function fromSnapshot(): KnowledgeBase {
  snapshot ??= tidy(KnowledgeBaseSchema.parse(snapshotFile)).kb;
  return snapshot;
}

async function load(): Promise<LoadedKb> {
  const token = process.env.NOTION_TOKEN;
  if (!token) return { kb: fromSnapshot(), source: "snapshot" };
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
        entries: kb.entries.length,
        never_claim: kb.never_claim.length,
        skipped: all,
      }),
    );
    cached = { kb, source: "notion", at: Date.now() };
    return cached;
  } catch (err) {
    const fallback: LoadedKb = cached ?? { kb: fromSnapshot(), source: "snapshot" };
    console.log(
      JSON.stringify({
        event: "kb_fallback",
        reason: err instanceof Error ? err.message : "unknown",
        using: cached ? "last_notion_copy" : "snapshot",
      }),
    );
    // Try Notion again after a short pause rather than on every request.
    cached = { ...fallback, at: Date.now() - TTL_MS + 30_000 };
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
