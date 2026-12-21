# 008: Change prompts, and one free review per person

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** two notes relayed from another of Harshal's sessions, each with his own words from a voice call.

## Prompt

Harshal's own words, as relayed:

> Yeah, so that sounds good to me.

> No, I think that should wait for a paid plan. So, what we'll do once the analysis is done and they want a change prompt for that, probably we'll ask them for sign up. Sign up and then get the change prompt on that particular screen. Now, tomorrow, if they want to run more analysis, or like, they want to upload more screens, then probably they must pay for it.

The relayed notes also asked for: only the must-have checks (about 51) and at most 5 findings on the free review, with no blurred cards; the full 140-check review kept for a paid plan; and the public copy rules from prompt 007.

## What was built

The second message is clear on two things, so these were built:

- **Change prompts:** every finding gets a prompt to paste into an AI tool: the problem, why it matters, the change, keep the rest as it is, check estimated values, and say what changed. It's written in code from the finding, so it adds no model cost. The prompts are sealed with the review and shown, with a Copy button, after free Google sign-up, for that screen. There's no rerun and nothing is stored. The whole-screen prompt waits for a paid plan.
- **One free review per person:** sign-up no longer gives 5 reviews a day. After the free review, the page says "More reviews are coming with paid plans", and the API answers 402 without calling the model.

## Waiting for Harshal's own words

- "Yeah, so that sounds good to me" came without the proposal it answered, so the must-have-only, 5-finding free review isn't built. The free review still runs all 140 checks and locks the findings past the top 5.
- In "that should wait for a paid plan", it isn't clear what "that" is. Sign-up still unlocks the findings past the top 5, as before.
- The copy rules still need his own words.

## Checks

Against a mock OpenRouter and Notion:

- Before sign-up, no prompts reach the browser. An open card says the prompt unlocks on sign-up.
- After sign-up, all 12 findings show with prompts. Copy puts the prompt on the clipboard and announces "Copied". The prompts fit at 390 px and 200% text.
- A signed-in account gets one review, then a 402. A fresh account has one free review.
- With sign-in off, every prompt is shown.
- The 50-check browser suite passes.

**Not tested:** the real model, the real Google round trip, and whether the prompts work well in real AI tools.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
