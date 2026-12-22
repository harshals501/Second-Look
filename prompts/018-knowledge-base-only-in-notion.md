# 018: The knowledge base lives only in Notion

- **Date:** 2026-12-22
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** Harshal's yes in chat to a proposal, and his words from a voice call just before it.

## Prompt

The proposal Harshal said yes to ("Yes, go ahead"): take the knowledge base files out of the Second Look repo, have the app read checks only from Notion, and move any checks that live only in the code into Notion.

His words from the call, as relayed:

> don't unknowingly, like, mistakenly delete things which are not there in Notion. So I want you to create a project file in Notion and put every files project folder in Notion and put all the files under it.

## What was done

- Before anything was removed, every project file (README, `.env.example`, all of `docs/` and `prompts/` with their images, `kb/snapshot.json`, `lib/kb/mustHave.ts`, `scripts/pull-kb.ts`) was copied into Notion under "Second Look project files", one page per file, each with the original file attached. Sizes were checked against the repo.
- The 42 must-have checks that were only listed in code were ticked "Must have" in Notion, so all 51 are marked there. The free review now runs exactly the checks ticked in Notion.
- Removed: `kb/snapshot.json`, `lib/kb/mustHave.ts`, `scripts/pull-kb.ts` (and `npm run kb:pull`), `docs/3-frameworks/five-loads-lens.md`, `docs/2-research/model-choice-and-review-framework.md`, `docs/2-research/critique-guide.md`, and the checks table in the implementation document.
- `lib/kb/index.ts` reads Notion only. If Notion can't be read it uses the last good copy the server already holds; with none, the review fails cleanly ("The review didn't finish") and nothing is stored. `kb_source` is now `notion` or `cached`.

## Checks

- The 140 check IDs in the old snapshot matched the Notion database exactly before the snapshot was removed.
- Built on a Vercel preview deployment from this branch.

## Note

Old copies of the removed files stay in this repo's git history while the repo is public.
