# Second Look

A second opinion on senior living healthcare screens. Upload one screenshot of a screen used by older adults, their family caregivers or care staff, and get up to five UX findings, each naming the check it comes from. It says "not sure" rather than guess, and declines screens that aren't senior living.

**Status:** phase one, draft one (built without UI skills). Built end to end: the page, the review route, and a knowledge base in Notion. The review calls Claude Opus 5.5 through OpenRouter and reviews through **The Five Loads Lens v1**, read from Notion at runtime. Nothing is deployed.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Copy `.env.example` to `.env.local` and set:

- `OPENROUTER_API_KEY`: the review model. Without it the page loads but every review returns "isn't connected to its review model yet".
- `NOTION_TOKEN`: a Notion internal integration token, with the "Second Look knowledge base" page shared with that integration. Without it the review uses `kb/snapshot.json`.

`npm run kb:pull` refreshes `kb/snapshot.json` from Notion. Commit it after a pull that changed it, so the fallback stays current.

## The knowledge base

It lives in Notion, under the Second Look page, in "Second Look knowledge base":

- **Five Loads Lens checks**: 27 checks (ID, name, what to look for, the WCAG, heuristic, principle and load layers, user roles, source, Active), plus 8 "Never claim" rows: what one screenshot can't show.
- **Critique entries**: Harshal's critiques, one row per issue. Only rows with Status "Ready" reach the model.

The server reads both through the Notion API and keeps the copy for 5 minutes, so an edit in Notion reaches the next review within about 5 minutes with no redeploy. A row that doesn't fit the format is skipped and logged (`kb_loaded`). If Notion can't be read, the review uses the last good copy, then `kb/snapshot.json` (`kb_fallback`).

## How a review works

1. The browser scales screenshots larger than 2576 px on the long edge, then posts one image and an optional context line to `/api/review`.
2. The route checks type (PNG, JPG, WebP), size (5 MB) and context length (200 characters), and applies a small per-instance rate limit.
3. The knowledge base is loaded (from the 5-minute copy or from Notion). One call to Claude Opus 5.5 through OpenRouter, with structured output (a strict JSON schema) and the review rules plus knowledge base as a cached system prompt. The model builds the screen profile, decides scope and returns findings that can only cite real check ids.
4. Code checks then drop any finding that cites an unknown id, a check that doesn't apply to the screen's user roles, or low confidence; rank by severity, then by how many layers it hits; cap at 5. If only low-confidence issues were found, the result becomes "not sure".
5. If `OPENROUTER_BACKUP_MODEL` is set, OpenRouter moves to that model (Gemini) only when Opus errors: an outage, overload or rate limit. A refusal is not retried elsewhere.

The screenshot is held in memory for the request and never stored. Server logs carry only counts, roles, severities, latency and token usage.

## Where things are

| Path | What it is |
|------|------------|
| `app/page.tsx` | The page: intro, privacy note, footer |
| `app/components/ReviewTool.tsx` | Upload, context, states, result |
| `app/components/FindingCard.tsx` | One finding: severity, source, feedback |
| `app/api/review/route.ts` | Upload checks, then the review |
| `lib/review.ts` | Prompt, OpenRouter call, code checks |
| `lib/kb/notion.ts` | Reads the two Notion databases |
| `lib/kb/index.ts` | 5-minute copy and fallbacks |
| `lib/kb/schema.ts` | The knowledge base's shape and integrity rules |
| `kb/snapshot.json` | Fallback copy of the Notion knowledge base |
| `scripts/pull-kb.ts` | `npm run kb:pull`: refresh the snapshot from Notion |
| `lib/types.ts` | The review output contract (PRD v1, 5.4) |
| `prompts/` | Numbered log of every build prompt and its result |
| `docs/` | PRD, research, frameworks and the phase-one plan behind it all |

## Rules for this repo

- Separate from harshalsonar.in, with its own Vercel project.
- Nothing goes live without Harshal's yes.
- Screenshots are never stored.
