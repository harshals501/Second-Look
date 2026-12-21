# Second Look

Expert UX judgment on any product screen: web, mobile, tablet or desktop. Upload one screenshot and the free review runs Second Look's 51 must-have checks (of 140) and shows the 5 most serious findings, each with why it matters, how to fix it and a change prompt to paste into an AI tool (unlocked by free Google sign-up). It says "not sure" rather than guess, and declines images that aren't product screens. The full 140-check review is for paid plans, not built yet.

**Status:** phase one. Live on Vercel as its own project. Two pages: the product page (`/`) and the demo (`/demo`), styled from [the design system](docs/6-design/design-system.md). The review calls Claude Opus 5.5 through OpenRouter and reviews through **The Five Loads Lens v1**, read from Notion at runtime. One free review per person. Free Google sign-up unlocks that review's change prompts (a copyable prompt per finding) and the findings past the top 5; more reviews are coming with paid plans.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Copy `.env.example` to `.env.local` and set:

- `OPENROUTER_API_KEY`: the review model. Without it the page loads but every review returns "isn't connected to its review model yet".
- `NOTION_TOKEN`: a Notion internal integration token, with the "Second Look knowledge base" page shared with that integration. Without it the review uses `kb/snapshot.json`.

- `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`: turn on the usage limit (one free review per person) and the lock on change prompts and on findings past the top 5. Without all three, reviews are unlimited and every finding and prompt is shown. See `.env.example` for the optional Redis store.
- `DATABASE_URL` (optional, added by Vercel when a Neon Postgres store is connected): saves each Google sign-up's account ID, name, email and free reviews used (`lib/db.ts`). Screenshots and findings are never stored.

`npm run kb:pull` refreshes `kb/snapshot.json` from Notion. Commit it after a pull that changed it, so the fallback stays current.

## The knowledge base

It lives in Notion, under the Second Look page, in "Second Look knowledge base":

- **Five Loads Lens checks**: 140 checks (ID, name, what to look for, the WCAG, heuristic, principle and load layers, user roles, pack, source, Active), plus 8 "Never claim" rows: what one screenshot can't show. IDs are `C01`–`C98` (core), `R01`–`R20` (regulation risk), `P01`–`P13` (patterns) and `A01`–`A14` (AI-generated screens), with gaps where a candidate wasn't approved. **Pack** says where a check applies: General (every screen), a domain (Privacy, E-commerce, Fintech, Healthcare, AI products, Dashboards, Mobile apps), or AI-generated (any screen).
- **Critique entries**: Harshal's critiques, one row per issue. Only rows with Status "Ready" reach the model.

The server reads both through the Notion API and keeps the copy for 5 minutes, so an edit in Notion reaches the next review within about 5 minutes with no redeploy. A row that doesn't fit the format is skipped and logged (`kb_loaded`). If Notion can't be read, the review uses the last good copy, then `kb/snapshot.json` (`kb_fallback`).

## How a review works

1. The browser scales screenshots larger than 2576 px on the long edge, then posts one image and an optional context line to `/api/review`.
2. The route checks type (PNG, JPG, WebP), size (5 MB) and context length (200 characters), and applies a small per-instance rate limit.
3. The knowledge base is loaded (from the 5-minute copy or from Notion). One call to Claude Opus 5.5 through OpenRouter, with structured output (a strict JSON schema) and the review rules plus knowledge base as a cached system prompt. The model builds the screen profile, decides scope and returns findings that can only cite real check ids.
4. Code checks then drop any finding that cites an unknown id, a check that doesn't apply to the screen's user roles, or low confidence; rank by severity, then by how many layers it hits; cap at 5. If only low-confidence issues were found, the result becomes "not sure".
5. If the visitor isn't signed in and the limit is on, findings past the top 5 are sealed (AES-256-GCM, keyed from `AUTH_SECRET`, 2-hour expiry). The browser gets only their severities and the sealed text. After Google sign-in, `/api/unlock` opens the sealed text and returns those findings, so the review isn't rerun and nothing is stored.
6. If `OPENROUTER_BACKUP_MODEL` is set, OpenRouter moves to that model (Gemini) only when Opus errors: an outage, overload or rate limit. A refusal is not retried elsewhere.

The screenshot is held in memory for the request and never stored. Server logs carry only counts, roles, severities, latency and token usage.

## Where things are

| Path | What it is |
|------|------------|
| `app/page.tsx` | The product page |
| `app/components/SiteMenu.tsx` | Shared header: wordmark, contextual link, Menu |
| `app/demo/DemoApp.tsx` | The demo: upload, context, states, results panel or dialog |
| `app/demo/FindingCard.tsx` | One collapsible finding: severity, why, fix, source, feedback |
| `app/demo/actions.ts` | Google sign-in and sign-out (server actions) |
| `app/api/review/route.ts` | Upload checks, usage limit, then the review |
| `app/api/usage/route.ts` | The visitor's remaining reviews |
| `app/api/unlock/route.ts`, `lib/unlock.ts` | Seal findings and change prompts before sign-in; open them after |
| `lib/changePrompt.ts` | Writes each finding's change prompt |
| `lib/kb/mustHave.ts` | The must-have checks the free review runs (add an ID to grow it, or tick "Must have" in Notion) |
| `lib/publicResult.ts` | Strips check names and standards from what the browser gets |
| `auth.ts`, `lib/usage.ts` | Google sign-in (Auth.js) and the usage counts |
| `app/globals.css` | Design system tokens and components |
| `lib/review.ts` | Prompt, OpenRouter call, code checks |
| `lib/kb/notion.ts` | Reads the two Notion databases |
| `lib/kb/index.ts` | 5-minute copy and fallbacks |
| `lib/kb/schema.ts` | The knowledge base's shape and integrity rules |
| `kb/snapshot.json` | Fallback copy of the Notion knowledge base |
| `scripts/pull-kb.ts` | `npm run kb:pull`: refresh the snapshot from Notion |
| `lib/types.ts` | The review output contract (PRD v1, 5.4) |
| `prompts/` | Numbered log of every build prompt and its result |
| `docs/` | PRD, research, frameworks, the phase-one plan, implementation and the design system |

## Rules for this repo

- Separate from harshalsonar.in, with its own Vercel project.
- Nothing goes live without Harshal's yes.
- Screenshots are never stored.
