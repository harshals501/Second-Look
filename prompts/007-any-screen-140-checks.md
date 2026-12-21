# 007: Any screen, 140 checks, and locked findings past the top 5

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** a brief relayed from another of Harshal's sessions, with his own words from a voice call; the Notion page "Second Look: candidate checks for review" (113 Group A checks, 22 Group B).

## Prompt

Harshal's own words, as relayed:

> Hi. Yeah, so I just want to approve all the 47 that you have identified so far. So these checks needs to go there. I have reviewed everyone. Each one of them.
>
> It's 147, right?
>
> Exactly. So on the blur, what we would do, sign up to unlock this. And what are the plans? Are we going to show up all the 140 checks there, we are saying top 5, but when how exactly that works now?
>
> Perfect. So let's do it. Let me know if all these changes are done on the site. So we are just moving away from senior living now. And going to any screen.

The relayed brief turned this into five points:

1. Any screen, healthcare included; stop declining other screens.
2. Add the 113 approved Group A checks next to the current 27, for 140; Group B stays out.
3. Run all checks and show only the ones that fail: the top 5 in full, the rest blurred with only the severity visible and a "Sign up to unlock" prompt; free Google sign-in (5 reviews a day) unlocks all. No paid plan.
4. A copyable change prompt on each finding, and one for all findings.
5. Marketing copy rules: name no standards or frameworks publicly; "14 years of UX experience built into one brain"; "140-plus expert checks".

Points 1 to 3 are in Harshal's words and were built. Points 4 and 5 aren't, so they wait for his confirmation. Point 5 would also remove "The Five Loads Lens" from public copy, which an earlier brief kept.

## What was done

- **Notion:** a Pack select on the checks database; 113 new rows (numbers 28 to 140; IDs C28–C98, R01–R20, P01–P13, A01–A14, with gaps), all user roles, WCAG and heuristic pulled from each source, "Added by: Candidate checks Dec 21". Checked: 140 active checks with 140 distinct IDs, plus the 8 never-claim rows.
- **Schema and snapshot:** IDs now match `^[CRPA]\d{2,3}$`; checks carry a pack (default General); `kb/snapshot.json` holds all 140.
- **Review:** any product screen is in scope again (only non-screens are declined). The prompt runs every check that applies by pack and reports every clear failure, up to 20, with no passes. Regulation checks flag a risk, never compliance. The knowledge base sent to the model is compact (about 27,000 characters for 140 checks). Model timeout 110 s, route `maxDuration` 120 s.
- **Locked findings:** before sign-in, the server keeps the top 5 and seals the rest (AES-256-GCM, keyed from `AUTH_SECRET`, 2-hour expiry), so only their severities reach the browser. The demo shows one blurred placeholder card per locked finding with its severity, and a "Sign up to unlock" box. After Google sign-in, `/api/unlock` opens the sealed text, and every finding shows without rerunning the review.
- **Copy:** product page, demo and meta text say any screen, every failing check, top 5 before sign-in. Framework names are unchanged until point 5 is confirmed.

## Checks

Against a mock OpenRouter and Notion, with sign-in configured:

- 12 failing checks gave 5 full findings and 7 locked cards at 1280 and 390 px; heading "12 findings"; no locked text in the API response; placeholders `aria-hidden`; no overflow at 200% text; 48 px button.
- `/api/unlock` gave 401 when not signed in. Signed in, a saved review unlocked to 12 findings and cleared its storage; a tampered sealed text stayed locked with an "expired" message.
- With sign-in not configured, all 12 were shown and `/api/unlock` gave 503.
- The earlier 50-check browser suite still passes.

**Not tested:** a review against the real model with 140 checks; the real Google sign-in round trip. The cost per review is an estimate: about 7 to 15 US cents.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
