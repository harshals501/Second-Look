# Second Look

A second opinion on senior living healthcare screens. Upload one screenshot of a screen used by older adults, their family caregivers or care staff, and get up to five UX findings, each naming the check it comes from. It says "not sure" rather than guess, and declines screens that aren't senior living.

**Status:** phase one, draft one (built without UI skills). The review is wired to Claude Opus 5.5 and reviews through **The Five Loads Lens v1**. Nothing is deployed.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`. Without a key the page loads but every review returns "isn't connected to its review model yet".

## How a review works

1. The browser scales screenshots larger than 2576 px on the long edge, then posts one image and an optional context line to `/api/review`.
2. The route checks type (PNG, JPG, WebP), size (5 MB) and context length (200 characters), and applies a small per-instance rate limit.
3. One call to Claude Opus 5.5 (effort medium, structured output) with the review rules and the knowledge base as a cached system prompt. The model builds the screen profile, decides scope and returns findings that can only cite real check ids.
4. Code checks then drop any finding that cites an unknown id, a check that doesn't apply to the screen's user roles, or low confidence; rank by severity, then by how many layers it hits; cap at 5. If only low-confidence issues were found, the result becomes "not sure".
5. If the Anthropic API is down or overloaded and `OPENROUTER_API_KEY` is set, the same prompt and schema go to the backup model on OpenRouter.

The screenshot is held in memory for the request and never stored. Server logs carry only counts, roles, severities, latency and token usage.

## Where things are

| Path | What it is |
|------|------------|
| `app/page.tsx` | The page: intro, privacy note, footer |
| `app/components/ReviewTool.tsx` | Upload, context, states, result |
| `app/components/FindingCard.tsx` | One finding: severity, source, feedback |
| `app/api/review/route.ts` | Upload checks, then the review |
| `lib/review.ts` | Prompt, model call, backup, code checks |
| `lib/framework.ts` | Loads and validates the knowledge base |
| `kb/checks.json` | The Five Loads Lens v1: 27 checks across four layers |
| `kb/entries.json` | Harshal's critique entries (empty until added) |
| `lib/types.ts` | The review output contract (PRD v1, 5.4) |
| `prompts/` | Numbered log of every build prompt and its result |
| `docs/` | PRD, research, frameworks and the phase-one plan behind it all |

## Rules for this repo

- Separate from harshalsonar.in, with its own Vercel project.
- Nothing goes live without Harshal's yes.
- Screenshots are never stored.
