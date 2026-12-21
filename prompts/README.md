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
