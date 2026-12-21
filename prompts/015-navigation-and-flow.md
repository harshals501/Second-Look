# 015: Navigation and flow, marketing side to product

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** notes relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed (voice, so some words may be misheard):

> The specific beats, a sample finding, a specific beats week. So I just want uh, an animation there, where at least we are showing two three findings, and that is an animating section. … Useful from first draft to final handoff, this is also fine. And then an honest second opinion. …

> And like on the marketing page, I don't even need the menu. …

> And I also want to bring the healthcare and fintech expertise

> Yeah, I think 5 is fine. And then rest, because I want to build trust. There.

> You can pick my photo from my personal website, which is harshalsonar.in.

> Let's not even have anything there on the first thing. Once the user click on, and I don't want the try demo button, I just want something very creative. … You have review, friction map and product page. Why do we even want it on the inside the application?

> See, you need to work very smartly as a co-founder on the navigation part. So I'll leave it up to you. Check the entire marketing site, fix it like an experienced UX person, an interaction person from 14 years of experience. I need to see that how you design it, and then based, once you give me your version, I'll tell you my expertise, like how I want it to behave and how I want it to work.

## What was done

- **Top bar:** the wordmark only. The Menu, Open demo, Sign in and Open app are gone.
- **One call to action:** "Get a second look →", with a small eye that glances toward the arrow now and then, and on hover. It's used twice, in the hero and at the end. "See how it works" is a quiet text link.
- **Sample findings:** "Specific beats vague." is back, animated. Three cards show at a time, and every 3 seconds the oldest fades up and out while a new one arrives. It pauses on hover or focus, has a Pause button, and stays still for people who ask for reduced motion.
- **Back:** "Useful from first draft to final handoff." (audiences).
- **Fintech and healthcare:** in the stats ("14 years of UX in fintech and healthcare") and in the new "Who's behind it" section.
- **Who's behind it:** Harshal Sonar, with a short line. The photo shows initials for now: his site couldn't be reached from the build session.
- **Questions:** three short answers: is my screenshot stored (no), what's free, and what signing up adds.
- **Returning users:** "Signed up before? Sign in" in the footer, the only sign-in on the marketing side.
- **Workspace (`/demo`):** the wordmark only, "Get a second look.", the upload and context fields. No marketing links.
- **App shell:** the sidebar's Review, The Friction Map and Product page links are gone. The wordmark starts a new review.
- **Not changed:** all five findings stay free without sign-in, and signing up unlocks the change prompts.
- No UI or design skills were used.

## Checks

- Against the mocks: logo-only top bar, no "Try the demo", two calls to action, cards rotating with 3 visible, Pause stops them, reduced motion stops them, audiences, fintech and healthcare line, who's behind it, three questions, the footer sign-in only when signed out, a logo-only workspace, signed-in call to action into the app, no marketing links in the sidebar, no sideways scrolling at 390 px, no standard, check or model names.
- Page body: 427 words.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
