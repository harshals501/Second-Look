# 016: The Second Look skill, with its brain in Notion

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** notes relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed (voice):

> perfect. But don't miss the understanding the user first. Who is the user? Who is going to use it? What kind of business it is? The skill starts with this understanding.

> No, so the you can build this skill, but I want you to do one thing. I don't want to add anything, any brain stuff like all the knowledge base stays in Notion.

> Yeah, nothing from it goes to the GitHub.

> Or the skill.

> Perfect. Go ahead and build this skill. But now, two things. One is building the skill, and second thing is building the knowledge base. Where are we at building the detailed knowledge base?

## What was done

- `GET /api/skill` (`app/api/skill/route.ts`, `lib/skillServer.ts`): it needs the team key and reads Notion live. It serves the skill's instructions from a Notion page and the checks from the Notion checks database. It stores nothing and calls no model, and stays off until `SECOND_LOOK_TEAM_KEY` is set.
- The skill a developer installs is a short stub that fetches its instructions from this route. The stub and the instructions are kept out of this repo, as Harshal asked: the instructions belong on a Notion page.

## Checks

- Against a mock of Notion: no key and a wrong key get 401. The must-have scope returns 51 checks and the full scope returns 140. The instructions page comes back as Markdown, and an unknown part gets 400.
