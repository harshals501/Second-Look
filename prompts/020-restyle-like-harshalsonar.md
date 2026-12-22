# 020: The harshalsonar.in look

- **Date:** 2026-12-22
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** Harshal's words on a voice call (speech to text), relayed.

## Prompt

> Now, for now, let's keep both. I mean, I haven't published it on my personal website. But I just want the look and feel of this, the second one, similar to what you built for my personal website.

## What was done

- Same visual language as harshalsonar.in (redesign live Dec 22): pure white and pastel blue, navy bands with one vivid blue, Instrument Sans with an Instrument Serif italic accent, softer and lighter headings, sentence-case blue eyebrows, navy pill buttons with a blue glow.
- Hero on a pastel mesh with a dot grid; the hero picture is a navy card that tilts toward the pointer, its finding card floats.
- Cards are white with a ring shadow that lifts and glows under the pointer. Friction Map numbers are navy circles, as on the personal site.
- Sticky glass header with a scroll progress bar; navy footer band.
- Blocks below the fold fade and lift in as they scroll into view (`app/components/Motion.tsx`). Nothing moves when the visitor asks their system for less motion, and the page reads the same without JavaScript.
- Demo, workspace and story page pick up the same tokens. Content, routes and behaviour are unchanged.

## Checks

- Built from the live branch `claude/eloquent-archimedes-54m69s` (9355b49) on its own branch, `claude/restyle-like-harshalsonar`, with a Vercel preview. Nothing went live.
