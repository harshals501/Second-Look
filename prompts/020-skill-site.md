# 020: The site becomes the skill's home

- **Date:** 2026-12-22
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** Harshal's words on a voice call (speech to text), relayed.

## Prompt

> The second look site has to be a place from where they get to learn about what exactly the skill is, and they should be able to download the skill. That's it. Nothing else.

> and this skill sits in the cloud code. And I'm gonna remove the open router API keys from Vercel environment because that are not required. And all the other things like Neon database, everything.

> Correct. So let's keep Neon there. (to keeping Neon to count how many reviews the devs run)

## What was done

- `/` is now the skill page: what it is, the four steps, The Friction Map, a three-step install (download `SKILL.md`, save it to `~/.claude/skills/second-look/`, set the team key), who's behind it, and three questions.
- `SKILL.md` stub at `public/skill/second-look/SKILL.md`: no checks, no key; it fetches instructions from this site's `/api/skill`.
- Removed the screenshot review product: `/demo`, `/app`, `/api/review`, `/api/unlock`, `/api/usage`, Google sign-in (`auth.ts`, `/api/auth`), and the code behind them (OpenRouter call, change prompts, usage limits, sign-ups).
- Neon now only counts skill calls (`lib/db.ts`, table `skill_calls`): part, packs, scope, checks sent, success, time. No code, names or keys.
- `/api/health` reports whether the skill server and the usage log are set up.
- `/story` points to the install section instead of the old review.

## Checks

- Built on a Vercel preview from branch `claude/skill-site`; nothing went live.
