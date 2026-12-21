# 004: Build phase one end to end, with the knowledge base in Notion

- **Date:** 2026-12-21
- **Draft:** one, still without UI skills
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)

## Prompt

> Build the whole phase one end to end: the UI, the backend, and the knowledge base, all connected. The knowledge base (The Five Loads Lens layers and the critiques) lives in Notion, and the backend reads it from there; put it under the existing Second Look Notion page unless you find a better-fitting Notion folder. Model access: call Opus 5.5 through OpenRouter with the OpenRouter key, not a separate Anthropic API key. Report back once everything is built and working; deploying still waits on a yes.

(The Notion link is left out of this public log.)

## What was built

- **Knowledge base in Notion.** The Second Look page now has a "Second Look knowledge base" page, which explains how to edit it. No better-fitting Notion folder turned up: a search found no earlier critiques or knowledge base pages. The page holds two databases:
  - **Five Loads Lens checks**: the 27 checks, each with its four layers (WCAG, Nielsen heuristic, design principle, load), user roles, whether a screenshot can show it, the source and an Active box. It also has 8 "Never claim" rows, the things one screenshot can't show.
  - **Critique entries**: the critique guide's fields (screen type, user roles, moment, check, severity, issue, why it matters, fix, source, example screen, date), with an auto ID (SL-CRIT-n) and a Draft or Ready status. It's empty until Harshal adds his critiques.
- **Backend reads Notion** (`lib/kb/`):
  - plain fetch to the Notion API (data sources, version 2025-09-03), with pagination;
  - each row is checked against a schema. A bad row, a repeated ID or an entry that cites an unknown check is skipped and named in the log, and the review carries on;
  - only Active checks and Ready entries are used;
  - the copy is kept for 5 minutes, so a Notion edit reaches reviews within about 5 minutes with no redeploy;
  - if Notion is down or the token fails, the review uses the last good copy, then `kb/snapshot.json`;
  - `npm run kb:pull` refreshes the snapshot from Notion.
- **Model through OpenRouter** (`lib/review.ts`):
  - one call to `anthropic/claude-opus-5.5`, with a strict JSON schema whose check IDs come from the live knowledge base;
  - review rules plus knowledge base are sent as a cached system prompt;
  - optional Gemini backup, passed to OpenRouter as a second model, which it tries only if Opus errors;
  - refusals, cut-off answers and wrong-shaped answers each get a clear error.
  - The Anthropic SDK is gone.
- **UI:** each finding now carries its own check and entry details from the server, so the browser no longer bundles the knowledge base. The note under a result gives the knowledge base date, and says when the saved copy was used.
- **Logs:** `kb_loaded` and `kb_fallback` lines, plus the knowledge base source and the cost per review on `review_completed`. Still no image data, screenshot text or context.

## Checks run

- `tsc` and `next build` pass.
- **Against local mocks of OpenRouter and the Notion API**, with the real route and code:
  - the knowledge base loaded over two pages of Notion rows: 27 checks, 8 never-claim items and 1 Ready entry. The inactive check, the trashed check and the Draft entry were left out, a check with no "Look for" was skipped, and an entry citing C99 was skipped, each named in the log;
  - a 10-finding answer came back as 5, ranked, and the finding citing SL-CRIT-1 showed that entry in its Source panel;
  - the backup model, off-topic, not sure, low confidence only, refusal, cut-off answer, wrong-shaped answer, outage (502), bad key (503) and missing key (503) each gave the right state;
  - Notion down on a cold start used the snapshot; Notion failing after a good load kept the last Notion copy; no Notion token used the snapshot;
  - the request had both models, `require_parameters`, the strict schema (with no numeric bounds) and a cache breakpoint on the knowledge base;
  - `npm run kb:pull` wrote the snapshot from the mock;
  - in Chromium: 5 cards, focus on the result, Source panels, all states, a 1440 by 3200 screenshot sent at 1159 by 2576, and no sideways scroll at 390 px with 200% text.
- **Against the real services:** openrouter.ai lists `anthropic/claude-opus-5.5` with image input and structured outputs, at $4 per million input tokens and $20 per million output. The Notion API is reachable from the build session.
- **Not yet checked:** a real review. The build session had no OpenRouter key or Notion token, so no real call to Opus 5.5 or to the live Notion databases has run.

## What Harshal needs to do to run it for real

1. In Notion, create an internal integration (Settings, Connections, Develop or manage integrations), copy its token, and share the "Second Look knowledge base" page with it.
2. Put `OPENROUTER_API_KEY` and `NOTION_TOKEN` in `.env.local`, then run `npm run dev`. The first review's log should show `kb_loaded` with source notion.

Screenshot (mock answers, real UI): [004-result-mock.png](004-result-mock.png)
