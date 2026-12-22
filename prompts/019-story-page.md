# 019: The story page

- **Date:** 2026-12-22
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** Harshal's words on a voice call (speech to text), relayed.

## Prompt

> I just want to keep second look available on two places. One is on my personal website, and another one is on the separate Vercel link that is being generated. So, changes that you have made on my personal website's page of second look, I just want you to make the same changes on the Vercel site it already had. So, the contextual changes. So, go ahead and make those changes.

## What was done

- New page `/story`: "How and why I built Second Look", with the same sections and words as the Second Look page on harshalsonar.in (why, the journey, the four skill steps, The Friction Map, the three private knowledge base layers, built end to end, where it stands), set in this site's design system. The last journey step says Second Look now lives in two places.
- Linked from the "Who's behind it" section and the footer of the product page.
- Two lines are marked UNCONFIRMED in the code until Harshal checks them, as on the personal site.
- The internal lens name, the standards behind the checks and model names stay off the page.

## Checks

- Built on a Vercel preview from branch `claude/kb-only-in-notion`; nothing went live.
