# 001: Start building the UI (draft one)

- **Date:** 2026-12-21
- **Draft:** one, built without UI skills (no design plugins, no component library, plain CSS)
- **Model:** Claude Opus 5.5 in Claude Code (cloud session)
- **Branch:** `claude/eloquent-archimedes-54m69s`

## Prompt

> Start building Second Look's UI in this new repo.
>
> Context (from Harshal's main chat): Second Look is his screen review tool, shipped in public as a credibility piece. Phase one: someone uploads a single screenshot of a senior living healthcare screen (mobile or web) and gets up to 5 expert UX findings, each naming what it checks, with "not sure" over guessing, and it declines screens that aren't senior living. PRD v1 and the critique guide are linked. The review framework (WCAG, Nielsen's 10 heuristics, universal design principles and his visual, intellectual, mental, memory and motor load model, packaged under his own framework name) and the AI model are still being researched, so keep the review logic as a placeholder for now. His earlier rules: keep it separate from his live site harshalsonar.in, with its own Vercel project, and nothing goes live without his yes; draft one is built without UI skills (draft two later with his vetted skills), and keep a numbered log of each prompt and its result for his public write-up.

(Links to the PRD and critique guide are left out of this public log.)

## What Claude read first

- PRD v1: section 4.4 (MVP), 5.2 (F1.1 to F1.13), 5.3 (non-functional), 5.4 (output schema) and prompt P1-D1-04 (the result screen).
- Critique guide: the 15 checks, severity scale and sources.

## What was built

- **Stack:** Next.js 16, React 19, TypeScript, plain CSS. Matches the PRD's constraint (Next.js on Vercel Hobby).
- **One page** (`app/page.tsx`, `app/components/`):
  - Intro line, plus "Before you upload: blur names and health details. Nothing is stored."
  - Upload by picker or drag and drop, with an image preview; PNG, JPG or WebP up to 5 MB, other files rejected with a plain message (F1.1).
  - Optional context field, 200 characters, with a live count (F1.2).
  - States: reviewing ("Reading your screen"), result, not sure, off-topic decline, server error, rate limited, each with plain wording and a retry where it fits (F1.4, F1.7, F1.13).
  - Result: "Who this screen is for" profile first (F1.3), then up to 5 finding cards ranked by severity. Each card shows severity (label plus icon, not colour alone), confidence, issue, why it matters, fix, a Source toggle naming the check and critique entry, and Helpful, Not helpful and Dismiss (F1.6, F1.9, F1.10).
  - Footer: "A second opinion, not a WCAG certification or medical advice." and a "Request a human audit" mailto link, shown only when `NEXT_PUBLIC_AUDIT_EMAIL` is set (F1.11).
- **API route** `app/api/review/route.ts`: validates file type, size and context length, then calls the placeholder. The image is kept in memory for the request only.
- **Placeholder review** `lib/review-placeholder.ts`: no model call, the screenshot isn't read. Returns fixed sample findings, every one labelled "Sample". Includes the code post-check from F1.8 (drop unknown check ids, cap at 5, sort by severity).
- **Provisional framework** `lib/framework.ts`: the 15 critique-guide checks stand in until Harshal's framework and its name are settled. The Source panel says the checks are provisional.
- **Output contract** `lib/types.ts`: the PRD 5.4 schema. The real review only has to return this shape.
- **Draft preview control:** a radio group on the page to pick which state the placeholder returns, so every state can be seen before the review logic exists. To be removed with the placeholder.
- Search engines are told not to index the page (`robots: noindex`) until Harshal says it can go public.

## Checks run

- `npm run build` and `tsc`: pass.
- Drove the page in headless Chromium:
  - every state (findings, not sure, off-topic, error, rate limited) renders, and focus moves to the outcome heading each time;
  - a `.txt` file is rejected with the plain message;
  - Source toggle, Helpful and Dismiss work (3 cards to 2 after one dismiss);
  - no button, link or field is under 44 px tall;
  - at 390 px wide with text at 200%, nothing scrolls sideways. The first run found the "Choose a different screenshot" button overflowing by 16 px; fixed by letting button labels wrap.
- Not checked yet: a full WCAG 2.2 AA audit, screen reader testing, real drag and drop with a mouse.

Screenshot of the result state: [001-result-desktop.png](001-result-desktop.png)

## Not done, on purpose

- No AI model call and no real review: the framework and model are still being researched.
- No Vercel project, no deploy, nothing live. That needs Harshal's yes, and goes in its own Vercel project, separate from harshalsonar.in.
- No telemetry yet (PostHog or server logs is still his decision in the PRD).
- No eval runner, no build log or eval table pages.
- Images aren't scaled down in the browser before upload yet (PRD 5.3).

## Open questions for Harshal

1. Framework name: the Source panel shows "Framework name to come" until you choose one.
2. Human audit email: set `NEXT_PUBLIC_AUDIT_EMAIL`, or leave it empty to hide the link (the PRD lists this as your decision).
3. The off-topic message in the PRD links to the critique guide. It isn't public yet, so there's no link for now.
