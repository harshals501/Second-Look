# 010: The must-have free review

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** notes relayed from another of Harshal's sessions, with his own words from a voice call; the Notion page "Second Look: candidate checks for review", which marks 51 Group A checks as Must.

## Prompt

Harshal's own words, as relayed:

> Exactly, yeah. It should do the same thing. It should only run the 51 must have checks.

> Yeah, let's stop it and pick it from the code side.

The second message is about ticking "Must have" in Notion one page at a time, which asked him to approve each page.

His earlier words (prompt 008) set the rest: sign up to get the change prompt for that screen, and more analysis needs a paid plan.

## What was done

- **Must-have list in code:** `lib/kb/mustHave.ts` lists the 51 checks the candidate page marks Must (33 general, 11 regulation, 7 for AI-generated screens). A check ticked "Must have" in Notion also counts. The snapshot carries the flag too.
- **Free review:** only the must-have checks reach the model, and only the critique entries for them. It returns at most the 5 most serious findings. There are no locked cards. A plain line under the findings says the full review runs all 140-plus checks and is coming with paid plans.
- **Sign-up** unlocks only the change prompts for that review.
- **Copy:** the product page, demo and meta text now say "the five most serious problems". The full 140-plus check review is described as coming with paid plans.
- **Notion:** a "Must have" checkbox was added to the checks database. 9 checks were ticked through the connector before Harshal asked to stop. The rest come from the list in code.

## Checks

- Against the mocks, the model got exactly 51 check IDs, none of the original 27.
- 12 raw findings became the 5 most serious, with no locked cards and the full-review line shown.
- Sign-up unlocked 5 change prompts. A tampered sealed text showed none.
- The browser suites pass (50 + 34 + 13 checks).

**Not tested:** the real model, the real Google round trip.

**Note:** the original 27 checks, including text contrast and colour-only signals, aren't in the must-have list, so the free review doesn't run them now. Add their IDs to `lib/kb/mustHave.ts`, or tick them in Notion, to bring them back.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
