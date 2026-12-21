# 012: No model name on the review

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** a note relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed:

> So this is the output it has generated.
> I don't want to mention at the bottom that we are using Opus 4.5.

"Opus 4.5" is speech recognition for the model the footer named.

## What was done

- The footer under a review now reads "Reviewed by the Second Look brain on The Friction Map, with checks as of <date>."
- The review API no longer sends the model's name: `toPublic` in `lib/publicResult.ts` drops it. The server logs still record it.

## Checks

- Against the mocks, the review response holds no model or provider name, and the footer reads as above.
- The browser suites pass (34 + 13 checks).

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
