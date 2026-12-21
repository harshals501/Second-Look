# 009: The Friction Map, and no checks or standards in public

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** notes relayed from another of Harshal's sessions, with his own words from a voice call and his screenshot of the live framework section.

## Prompt

Harshal's own words, as relayed:

> See, it's not making change to the review framework that I discussed. It hasn't made change.

> The file loads that we discussed, that I just don't want to take the name. It has to be 14 years of experience and like 140 plus checks. Something like that. And the review framework needs to be see the same things, but it should not write visual intellectual mental memory and model. And the vocabularies and heuristics. I mean, just don't mention these things because I just don't want to expose the things that I'm using. It has to be. It should. See, you cannot reveal all the checks. What you're using in the background. You don't need to sell the USB.

> Just yeah, exactly. Just write, create something very interesting and creative so that people should think that this is something really different. Create a, like, how exactly the brain works. Write it as very very smartly, like a business person.

> Exactly. Make it more creative. Like, why don't you just give me the framework, creative framework first, and then write it? How creatively we can add this? To make it look beautiful, unique.

> The Friction Map

The other session offered frameworks to choose from; he picked The Friction Map, with five steps: Glance, Grasp, Decide, Remember, Reach.

## What was done

- **Product page:** the old framework section was replaced by "How the Second Look brain works: The Friction Map." It has the five steps as questions, a strip ("14 years", "140+", "About a minute") and a short pitch. "We apply the lens" became "The brain reads it". The menu says The Friction Map. The honest note no longer names a standard.
- **Demo:** the intro and loading text use The Friction Map. Each finding shows its Friction Map step in place of the old Source panel. The footer and the "what one screenshot can't show" list name no standards.
- **API:** the review response no longer carries check IDs, check names, what a check looks for, critique entry IDs or the standards behind a check. Each finding carries only its step. Server logs keep check IDs for the eval.
- **Model prompt:** findings may not name a standard, guideline number, heuristic, principle, load or check.
- **Unchanged:** the knowledge base, the checks and the review logic.

## Checks

- Against the mocks, neither the product page nor the demo, nor the review response, contains a standard, framework, load or check name.
- No horizontal scroll at 390 px with 200% text.
- The browser suites pass.

**Not tested:** whether the real model keeps check and standard names out of its own wording. The prompt rule asks it to, but nothing in code checks that yet.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
