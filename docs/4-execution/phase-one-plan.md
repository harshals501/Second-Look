# Phase one execution plan

Written Dec 21, 2026, and updated the same day for the move to OpenRouter and a Notion knowledge base. It draws on [PRD v1](../1-product-requirements/prd-v1.md) and the decisions made today. It covers what has been built, what is left, and the order to do it in. Lines marked (inference) are the plan's own judgement, not a decision Harshal has made.

## Goal

Phase one (PRD section 4.4) is one page. A builder uploads one screenshot of a senior living screen and gets a screen profile and up to five findings. Each finding is cited to a check, has a confidence level, and the tool says "not sure" rather than guess. Screens that aren't senior living are declined. It ships with its own eval score and a build log as a credibility piece.

## Decisions so far

| Decision | Status | Where it's recorded |
|---|---|---|
| Review model | Claude Opus 5.5, called through OpenRouter with the OpenRouter key (no separate Anthropic key). No model bake-off. | Model and framework doc, then Harshal's change, Dec 21 |
| Backup model | Gemini through OpenRouter, used only if Opus errors | Same doc, Dec 21 |
| Knowledge base | Lives in Notion under the Second Look page. The backend reads it at runtime, with `kb/snapshot.json` as a fallback. | Harshal, Dec 21 |
| Framework | The Five Loads Lens v1: WCAG 2.2 AA, Nielsen's 10 heuristics, universal design principles, and the five loads (visual, intellectual, mental, memory, motor) | [The Five Loads Lens](../3-frameworks/five-loads-lens.md), Dec 21 |
| Input | One screenshot per review. PDF and flows come later. | Same doc, section 4 |
| Live tool or recorded demo | Live: the review calls the model | Implied by wiring the live review, Dec 21 |
| Where it lives | Its own repo and its own Vercel project, separate from harshalsonar.in | Harshal's build rules |
| Going live | Nothing goes live without Harshal's yes | Harshal's build rules |
| Build method | Draft one without UI skills; draft two later with his vetted skills; a numbered prompt log in `prompts/` | Harshal's build rules; PRD "Claude Code prompts" |
| Telemetry (PostHog or server logs) | **Open** | PRD "Decisions for Harshal" |
| Human audit link in phase one | **Open.** The link is built but hidden until an email is set. | PRD "Decisions for Harshal" |
| Seeding the knowledge base with more critique entries | **Open** | PRD "Decisions for Harshal" |
| Launch bar if the eval misses 10 of 12 | **Open** | PRD "Decisions for Harshal" |
| Framework open questions: load-model name, intellectual vs mental split, how much source to show | **Open** | Framework doc section 6 |

## Where the build stands

Requirement IDs are from PRD section 5.2.

| ID | Requirement | Status |
|---|---|---|
| F1.1 | Upload one PNG, JPG or WebP up to 5 MB, by picker or drag and drop | Built. Large screenshots are scaled to 2576 px in the browser. |
| F1.2 | Optional context line, 200 characters | Built |
| F1.3 | Screen profile | Built |
| F1.4 | Off-topic decline | Built |
| F1.5 | Checks by user role, union for mixed screens, checks 3 and 5 always | Built, in the prompt and again in code |
| F1.6 | Up to 5 findings ranked by severity, with every field | Built. Ties are ranked by how many layers the issue hits. Since prompt 007: every failing check, up to 20, with the top 5 shown before sign-in. |
| F1.7 | "Not sure" state | Built |
| F1.8 | Code check: drop unknown ids, cap at 5 | Built. Also drops wrong-role and low-confidence findings. |
| F1.9 | Helpful, Not helpful, Dismiss | Buttons built. Nothing is recorded until telemetry is chosen. |
| F1.10 | Source on demand | Built: the Five Loads Lens check and what it's built on |
| F1.11 | Request a human audit | Built, hidden until `NEXT_PUBLIC_AUDIT_EMAIL` is set |
| F1.12 | Public eval table and build log pages | **Not built** |
| F1.13 | Clear errors with retry | Built |

Also built: the Notion knowledge base (two databases) and its reader, with row validation, a 5-minute copy and fallbacks; a structured server log line per review with no image data; and a small per-instance rate limit.

Tested against local mocks of OpenRouter and the Notion API. **No real review has run yet.** See [prompt 004](../../prompts/004-end-to-end.md).

## Steps, in order

### 1. First real reviews (today)

- Connect it: create a Notion internal integration and share the "Second Look knowledge base" page with it, then put `NOTION_TOKEN` and `OPENROUTER_API_KEY` in `.env.local` and run `npm install && npm run dev`. Or approve a private preview (step 6).
- Confirm OpenRouter's slug for Opus 5.5 on openrouter.ai/models. The default is `anthropic/claude-opus-5.5`; set `OPENROUTER_MODEL` if it differs.
- Try 3 to 5 screens: at least one starter screen from the critique guide, one other senior living screen and one off-topic screen.
- Read every finding against the screenshot. Note anything wrong, vague or overclaimed. That becomes the first error analysis.
- Check the server log: `kb_loaded` with source notion, and `cache_read` above 0 on the second review, which shows the knowledge base is being cached.

### 2. Knowledge base

- Add Harshal's critique entries as rows in the Notion "Critique entries" database and set Status to Ready. A row with a missing field or an unknown check is skipped and named in the `kb_loaded` log line.
- Confirm the role mapping assumptions: operator treated like care staff, and checks 16 to 27 applying to every role.
- Decide on the seeding session (PRD: one 60 to 90 minute session could add 15 to 20 entries).

### 3. Eval (PRD 5.4, prompt P1-D1-05)

- 12 screens in `eval/screens/`: the 3 starter screens, 7 other senior living screens (medication reminder, appointment booking, telehealth call, community events, resident billing portal, family messaging, fall-alert setup) and 2 off-topic screens. Use mock or public, credited screens, not client work.
- A reference review by Harshal for each in `eval/labels.json`.
- An eval runner that sends each screen through the same `runReview` and writes `eval/RESULTS.md`.
- Pass bar: at least 10 of 12 screens pass, 0 harmful findings, every finding grounded, 2 of 2 off-topic screens declined.
- Two or three trusted designers check a sample, so the maker doesn't grade alone.

### 4. Error analysis and fixes

- Group failures by type: wrong scope, wrong role, ungrounded, overclaimed measurement, vague fix.
- Change the knowledge base or the spec first, the prompt second (PRD 8.2). Re-run the eval after every change.

### 5. Remaining phase-one features

- Telemetry, once chosen: the PRD's event list, never with image data, screenshot text or personal data. This makes F1.9 feedback count.
- `/eval` and `/build-log` pages (F1.12). The build log can draw on `prompts/` and these docs.
- An accessibility review of Second Look's own page before launch (PRD risk table).

### 6. Deploy (each step waits on Harshal's yes)

1. Create a separate Vercel project for this repo, not attached to harshalsonar.in.
2. Set the environment variables: `OPENROUTER_API_KEY` and `NOTION_TOKEN`, plus optionally `OPENROUTER_MODEL`, `OPENROUTER_BACKUP_MODEL` and `NEXT_PUBLIC_AUDIT_EMAIL`.
3. Set a monthly credit limit on the OpenRouter key, and add one Vercel WAF rate-limit rule.
4. Private preview deploy. Re-run the step 1 screens on it.
5. Go or no-go against the launch bar. The page has `noindex` until the go.
6. Public launch with the eval table and build log. Where it's linked from, and the subdomain, are Harshal's call.

### 6a. Revamp to the design system (done Dec 21, prompt 006)

- Product page at `/`, demo at `/demo`, shared Menu, copy kept to senior living screens.
- Usage limit: one free review, then Google sign-in. Harshal adds `AUTH_SECRET`, `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` in Vercel to turn it on.

### 6b. Any screen and 140 checks (done Dec 21, prompt 007)

- Scope moved from senior living to any product screen, by Harshal's call. Sections 1 to 5 above still describe the senior living plan; the eval set needs new non-senior-living screens to match.
- 113 approved checks added in Notion with packs, for 140. Since prompt 010 the free review runs only the 51 must-have checks and shows the 5 most serious findings.
- Before sign-in the top 5 are shown and the rest are locked; Google sign-in unlocks them. This needs the three auth variables in Vercel.
- Since prompt 008: a copyable change prompt per finding, unlocked by Google sign-up for that review; one free review per person, more with paid plans (not built). The whole-screen prompt is kept for a paid plan.
- Waiting for Harshal's confirmation: must-have checks only and at most 5 findings on the free review, whether sign-up should still unlock findings past the top 5, and the public copy rules (no framework or standard names; "14 years of UX experience built into one brain"; "140-plus expert checks").

### 7. After launch

- Read each review's log line and feedback daily; add critique entries; post a v1.1 note in the build log (PRD 9.2).
- Draft two: rebuild the UI on a new branch with the vetted skills and compare the two in the build log.

## Timing

The PRD planned launch for Mon Dec 21, 2026, today. It also says that when time runs short, scope is cut rather than the date (fix the time, flex the scope). Steps 1 to 4 are the minimum before a public launch that the PRD's go/no-go bar allows; steps 5 and 6 can split across days (inference). Whether to hold the date or the scope is Harshal's call.

## Costs to watch

The framework doc estimates about 8 cents per review on Claude Opus 5.5 (OpenRouter charges the provider's price; its log line now reports the cost per review), or about $8 for 100 reviews a day, before real usage numbers exist (inference in that doc). The spend limit in step 6 caps it.
