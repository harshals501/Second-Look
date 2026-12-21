# 005: Technical implementation document

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)

## Prompt

> Please write a proper technical implementation document for Second Look and commit it to the docs folder on this branch, for example docs/5-implementation/implementation.md. It should cover the process used to build it, how each part was created, every small step along the way, and how the whole system works end to end: the UI, the review API, the Opus 5.5 call through OpenRouter, the Notion knowledge base and its fallbacks, the Five Loads Lens checks, the guardrails on findings, the env vars and the Vercel deploy. It will be turned into an artifact later. The first real review ran fine today on the live site after the env vars were added.

## What was done

- Wrote [docs/5-implementation/implementation.md](../docs/5-implementation/implementation.md), in 17 sections:
  - the build process, step by step for prompts 001 to 004 and the deploy;
  - a system diagram;
  - the repository layout;
  - the UI, the review API and the pipeline;
  - the Notion schema, reader, validation, 5-minute copy and fallbacks;
  - all 27 checks in one table, plus the never-claim list;
  - the OpenRouter request, schema, prompt rules and answer handling;
  - the guardrails in schema, prompt and code;
  - privacy, security and logs;
  - the environment variables;
  - the Vercel deploy;
  - testing, runbooks, and known limits.
- The facts came from the code at this commit, the prompt log, and the Vercel project's settings (read only). The checks table was generated from `kb/snapshot.json`, not retyped.
- Added the document to `docs/README.md`.

## Worth knowing

- The Vercel project has Vercel Authentication on for every deployment except custom domains. People outside the Vercel team may see a login screen instead of the page. The document flags this, and nothing was changed.
