# 013: A simpler product page

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** a note relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed:

> One more feedback I have: the sign, like, the home screen is looking too text heavy. There is a lot of text. And since we are giving expertise on UX, probably I don't want it to go like, since we are not fixing it.
> Like the UX, and it needs to be simple.

## What was done

- **Hero:** the name, "Expert UX judgment on any screen.", one line ("One screenshot in. The five problems that matter most, with fixes."), the two buttons and "First review free. No sign-in." The eyebrow and the long free-review note are gone; the sign-up privacy line stays beside the sign-up button on the demo.
- **How it works:** three short rows with an icon each: Upload a screenshot → The brain reads it → Get the five fixes. No paragraphs.
- **The Friction Map:** five tiles, each a name and a short question (Glance: Seen at a glance?). The intro and the closing paragraph are gone. The stats are shortened: 14 years of UX judgment, 140+ expert checks, ~1 min per review. On phones the tiles become one-line rows.
- **Removed:** the sample finding section, the audiences section, and the check label on the hero illustration.
- **Honest line:** "An honest second opinion, not a certification. Screenshots are never stored."
- No UI or design skills were used.

## Checks

- Words in the page body: 578 before, 148 after (page with header and footer: 597 to 167).
- No sideways scrolling at 390 px or 1280 px. The page names no standards, checks or model.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
