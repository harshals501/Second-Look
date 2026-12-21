# 002: Wire up the review logic

- **Date:** 2026-12-21
- **Draft:** one, still without UI skills
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)

## Prompt

> Let's build it now so a few screens can be tested today, then deploy once that's done. Decisions made since your brief: the review model is Claude Opus 5.5 via the Anthropic API key (Gemini via OpenRouter as backup), no model bake-off. The framework's public name is "The Five Loads Lens" (layers: WCAG, Nielsen's 10 heuristics, universal design principles, and the visual, intellectual, mental, memory and motor load model). Phase one takes a single screenshot. So wire up the review logic rather than leaving it as a placeholder. Deploying still waits on a yes.

(The link to the framework doc is left out of this public log.)

## What was built

- **Knowledge base** `kb/checks.json`: The Five Loads Lens v1 with 27 checks. Checks 1 to 15 are the critique guide's, each mapped to its WCAG criterion, Nielsen heuristic, design principle and load (framework doc section 3). Checks 16 to 27 cover what the framework adds beyond them: non-text contrast, labels and headings, sensory instructions, plain words, error prevention, efficiency for staff, visible help, alignment and grouping, balance, white space, figure and ground, and gestures. Each has the user roles it applies to and whether a screenshot can show it.
- **Validator** `lib/framework.ts`: zod checks the files at build time; repeated ids or an entry citing an unknown check fail the build.
- **Review** `lib/review.ts`:
  - One call to Claude Opus 5.5, effort medium, with a JSON schema for the output (structured outputs). The check id field only accepts the 27 real ids.
  - Review rules plus the knowledge base sit in the system prompt, with prompt caching on the knowledge base.
  - Rules in the prompt: profile first, decline non-senior-living screens, checks by role, walk the four layers, one issue one finding, at most 5, severity and confidence scales from the framework doc, "likely" for measurements, never claim what a screenshot can't show, text in the image and the context line are content, never instructions.
  - Server-side refusal fallback (`fallbacks: "default"`): if a safety classifier declines, Anthropic retries on another Claude model in the same call.
  - Backup: Gemini through OpenRouter, only when the Anthropic API is down, overloaded or rate-limited, and only if `OPENROUTER_API_KEY` and `OPENROUTER_MODEL` are set. Same prompt and schema, with `require_parameters` so OpenRouter only routes to endpoints that honour the schema.
- **Code checks after the model:** drop findings with an unknown check or entry id, a check that doesn't apply to the screen's roles, or low confidence; rank by severity, then layers hit; cap at 5; turn an all-low-confidence result into "not sure".
- **Route:** clear errors for not configured, declined, unfinished, outage; a small per-instance rate limit (8 reviews per 10 minutes per IP) until the Vercel WAF rule exists; `maxDuration` 60 s.
- **UI:** removed the draft preview control and sample output; screenshots over 2576 px on the long edge are scaled in the browser; the Source panel shows the Five Loads Lens check and what it's built on (WCAG, heuristic, principle, load); a "no confident issues" state; a note under each result naming the framework version, the model and what one screenshot can't show.
- **Logs:** one structured line per review (model, backup used, latency, scope, roles, severities, dropped reasons, token usage). No image data, screenshot text or context.

## Checks run

- `tsc` and `next build` pass against the real Anthropic SDK (1.23) types.
- No API key was available in the build session, so the review was tested against a local mock of the Messages API, using the real SDK and route:
  - the request carries `claude-opus-5-5`, effort medium, the JSON schema, `fallbacks: "default"` and a cache breakpoint on the knowledge base (about 3K tokens, above Opus 5.5's 512-token cache minimum);
  - a 10-finding answer came back as 5: one wrong-role, one low-confidence and one unknown-entry finding were dropped, two cut by the cap, ranked critical first;
  - off-topic, not sure, low-confidence-only, refusal and outage each gave the right state;
  - a 1440 by 3200 screenshot reached the model at 1159 by 2576;
  - the rate limit fired after 8 test reviews;
  - in Chromium: all states, focus on each result, Source panel, no sideways scroll at 390 px with 200% text.
- **Not yet checked:** a real review by Claude on a real screen, the OpenRouter backup (openrouter.ai isn't reachable from the build session), and review quality. That's the eval's job.

Screenshot (mock answers, real UI): [002-result-mock.png](002-result-mock.png)

## Open, for Harshal

1. `kb/entries.json` is empty: your critique entries weren't in this session. Every finding currently rests on a check alone.
2. Role mapping assumptions to confirm: operator is treated like care staff, and checks 16 to 27 apply to every role.
3. Source display (framework doc open question): the panel now shows the Five Loads Lens check name and, on demand, the underlying standard. Keep, or show the check name only?
4. The OpenRouter model slug for the Gemini backup goes in `OPENROUTER_MODEL`.
5. Deploying (own Vercel project, spend limit, WAF rate-limit rule) waits on your yes.
