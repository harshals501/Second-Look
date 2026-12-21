# 017: Skill v1 for rollout

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** a note relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed (voice):

> Let's build the version one we'll just roll it out tomorrow or day after. And then we'll see how it goes and we'll keep on enhancing it.

## What was done

- The skill's instructions (kept in Notion, not in this repo) now have the skill find the developer's running local app, or start it, and walk it with Playwright at phone and desktop sizes. It takes its own screenshots instead of asking for them, and reads the code for states the walk can't reach.
- `/api/skill` now finds the instructions page by its title, "Second Look skill", among the pages shared with the Notion integration, so `SECOND_LOOK_SKILL_PAGE_ID` is optional.

## Checks

- The walk script ran against a test page, where it caught a console error, sideways scroll at phone size, small tap targets, an unlabelled input and a focus outline that wasn't visible. It also ran against this app's own dev server.
- Against a mock of Notion, the title lookup skipped a trashed page and a near-match, found the page, and cached it.
