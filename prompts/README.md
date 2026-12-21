# Prompt log

One numbered entry per prompt given to Claude Code while building Second Look, with what came back. Kept for Harshal's public write-up of the build.

Each entry has: the prompt as given, the draft it belongs to, what was built, what was checked, and what is still open.

| # | Date | Draft | Prompt | Result |
|---|------|-------|--------|--------|
| [001](001-ui-draft-one.md) | 2026-12-21 | Draft one (no UI skills) | Start building Second Look's UI in this new repo | Next.js page with every review state, placeholder `/api/review`, provisional checks |
| [002](002-review-logic.md) | 2026-12-21 | Draft one (no UI skills) | Wire up the review: Opus 5.5, Gemini backup, The Five Loads Lens | Live review route, 27-check knowledge base, code checks; tested against a mock API |
| [003](003-project-docs.md) | 2026-12-21 | n/a | Add a project docs folder: PRD, research, frameworks, execution plan | `docs/` with 8 markdown files exported from the original Docs, plus a new phase-one plan |
| [004](004-end-to-end.md) | 2026-12-21 | Draft one (no UI skills) | Build phase one end to end; knowledge base in Notion; Opus 5.5 through OpenRouter | Two Notion databases read at runtime with fallbacks; OpenRouter call; tested against mocks, slug confirmed on OpenRouter |
| [005](005-implementation-doc.md) | 2026-12-21 | n/a | Write a technical implementation document | `docs/5-implementation/implementation.md`: build process step by step and the system end to end |
| [006](006-ui-revamp.md) | 2026-12-21 | Design system revamp | Revamp the UI to the Manus reference and design system; senior living only (after a correction); usage limit | Product page, `/demo` with dialog on mobile, shared Menu, Google sign-in after one free review; 50 browser checks pass |
| [007](007-any-screen-140-checks.md) | 2026-12-21 | Design system | Approve 113 candidate checks; any screen; top 5 shown, the rest locked until sign-in | 140 checks in Notion with packs; every failing check reported (up to 20); sealed unlock after Google sign-in; change prompts and copy rules await confirmation |
| [008](008-change-prompts-one-free-review.md) | 2026-12-21 | Design system | Sign up to get the change prompt for that screen; more reviews need a paid plan | Copyable change prompt per finding, unlocked on sign-up; one free review per person; must-have-only free review and copy rules await confirmation |
| [009](009-friction-map.md) | 2026-12-21 | Design system | Don't name the loads, standards or checks in public; "14 years" and "140-plus checks"; The Friction Map | Framework section rewritten as The Friction Map; review API and UI name no checks or standards |
| [010](010-must-have-free-review.md) | 2026-12-21 | Design system | Free review runs only the 51 must-have checks; do it from the code side | Must-have list in code (and a Notion checkbox); 5 most serious findings; no locked cards; prompts unlock on sign-up |
| [011](011-sign-ups-database.md) | 2026-12-21 | Design system | Store sign-ups in Supabase or a Vercel database; create it and connect it to the build | Neon Postgres code: one row per Google account with name, email and review count; privacy line on the site; the store itself waits on Harshal accepting Neon's terms in Vercel |
| [012](012-no-model-name.md) | 2026-12-21 | Design system | Don't mention the model at the bottom of the review | Footer and review API name no model; server logs still do |
| [013](013-simpler-product-page.md) | 2026-12-21 | Design system | The home screen is too text heavy; it needs to be simple | Product page cut from 578 to 148 words: short hero, three icon steps, five Friction Map tiles, one honest line |
| [014](014-product-side-after-sign-in.md) | 2026-12-21 | Design system | After sign-in the whole UI should change into the product, like Claude; keep "Small input. Useful judgment." and one Friction Map line | Sign in in the top bar; `/app` with a left sidebar (New review, plan, account, Sign out) and the review workspace in the centre |
| [015](015-navigation-and-flow.md) | 2026-12-21 | Design system | Animated sample findings, audiences back, fintech and healthcare, no menu, a creative call to action, no marketing links in the product; navigation left to Claude | Logo-only top bar, "Get a second look", rotating sample cards, who's behind it, three questions, clean workspace and sidebar |
| [016](016-skill-server.md) | 2026-12-21 | Draft one, no UI skills | Build the skill; it starts with understanding the users; the knowledge base stays in Notion and nothing goes to GitHub | `/api/skill` behind a team key reads the skill's instructions and the checks live from Notion; the skill itself stays off GitHub |
| [017](017-skill-v1.md) | 2026-12-21 | Draft one, no UI skills | Build version one and roll it out in a day or two | The skill walks the developer's local app with Playwright itself; the server finds the instructions page by title |
