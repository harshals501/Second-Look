# 021: The harshalsonar.in look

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
- The story page and the install steps pick up the same look. Content, routes and behaviour of the skill-only site are unchanged.

## Checks

- Built on top of the skill-only site (`claude/skill-site`, d3984d9) on branch `claude/skill-site-restyle`, with a Vercel preview, after Harshal said the main call to action is downloading the skill and the screenshot review must not be reachable (he is removing the OpenRouter key). Nothing went live.

## Follow-up (same call, his words)

> You need to redesign this page. In such a way that we are saying that how many checks ... we don't need to mention WCAG or all those things ... you can write 290 or 300 plus checks.

- New "What it checks" section: "390+ expert checks, and growing", with six areas in plain words (accessibility, core design principles, forms errors and states, AI-built screens, AI features, domain packs). No check, standard or heuristic names.
- Figures from the Notion checks database on Dec 22: 391 checks written, 140 switched on (the skill only sends switched-on checks), so the page says 140 run in every review today.

## Follow-up 2 (same call, his words)

> And can you add how to instructions clearly on the page? ... Get the file. Put it in your cloud code. ... even in the navigation, you can add how and why I built it, and how to use the skill.
> See the how to like how and why I built second look. That's it's very text heavy. I just reduce the text and keep it simple. ... I don't add repetitive sections like the friction map and all there because it's already there on the homepage.

- "How to use it" has three clear steps: get the file, put it in Claude Code (copyable lines for Mac or Linux and Windows PowerShell, plus the team key), run it (`/second-look review this flow` and an address). Each line has a Copy button. It replaces the old install steps, not added beside them.
- Top navigation: "How to use it" and "How and why I built it".
- Story page cut down to the hero, why (two lines), the four-date journey (one line each) and one closing line. The four steps, the Friction Map and the knowledge base layers are gone, since the home page already has them. The two unconfirmed lines are gone too.

## Follow-up 3 (same call, his words)

> If one navigational element is redirecting you somewhere and another one is taking you to another page, that doesn't make sense. So I don't mind keeping it in single site, single page website ... how and why I build it will have a small section in a story form ... initially I thought of idea, but then I built a screenshot tool, identified a gap, and then I thought of making it a skill ... It took me 2 working days.
> Now make every change that I've told you and just make it live.

- One page: both menu links scroll on the home page. The /story page is gone; /story redirects to the new "How and why I built it" card on the home page (idea, screenshot tool, found a gap, skill; two working days).
- Went live on his words "just make it live".
