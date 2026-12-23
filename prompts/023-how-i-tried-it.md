# 023: "How I tried it" pages

- **Date:** 2026-12-23
- **Built by:** Claude in Claude Code (cloud session)
- **Inputs:** Harshal's words on a voice call (speech to text), relayed. His two test chats from Dec 22: "Remittance flow review" and "RPM patient onboarding flow review".

## Prompt (his words, as heard)

> If you go to Claude Code, you could see I tested it on two things: remittance flow and RPM patient onboarding flow. So can you create a page on the second look site itself for these two use cases? How I did it, what was the initial draft, the Claude created, and when I once the draft was ready, I ran it through second look. I asked second look to test it, and these are the results I got. ... all the issues it found, and you can show it in detail, very detailed ... there is accessibility, contrast, screen reader, layout and text sizes, everything.

Follow-ups on the same call:

- "No, don't [call it] the case study, but this is how I tried it. And give it a very beautiful simple name."
- "No, there is no client name. It's like, I just tested, I just gave a prompt, Claude generated the output, I just ran it through second look and I got the results." Add screenshots of Claude's output and of the results.
- "Don't call it field test, just call it how I tried it."
- "Make it look beautiful."
- "Don't give preview links, just put those screenshots somewhere on the use cases. There are two use cases I tried. User clicks on it and get to see all the proper layout, the result, the output, the result. And it screenshots."

## What was done

- New page `/how-i-tried-it` with two cards, one per try, and a page per try: `/how-i-tried-it/send-money` and `/how-i-tried-it/patient-onboarding`.
- Each try shows the prompt as he typed it, what Claude built (with screenshots), who Second Look judged the flow for, every issue grouped by severity (what the person hits, evidence, fix, and why it matters where the report gave a reason), accessibility grouped by area, what passed and what it couldn't check.
- Content lives in `lib/tries.ts`. Issues are taken from the two Second Look reports, with standard numbers and heuristic author names removed for public copy. Nothing was added that the reports didn't find.
- Screenshots were re-captured from the same two builds with Playwright, in the states the reports describe (for example the hidden "Send code" error at 879 px on a 740 px screen, and a pasted spaced code losing a digit). The original evidence images from the review sessions couldn't be read from here.
- No links to the prototypes, by his choice. No client names. People, clinic and numbers in the flows are made-up demo data.
- "How I tried it" added first in the header nav. Small-phone nav keeps each link on one line.
