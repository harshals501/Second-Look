# 003: Project docs folder

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)

## Prompt

> Second job, alongside the build: add a project docs folder in the repo that keeps everything behind Second Look, so the journey becomes a public use case. Four parts: 1) product requirements: PRD v1; 2) research: market research, critique guide, model choice and review framework, thinking like a PM in the AI era; 3) frameworks: The Five Loads Lens (from the model and framework Doc) and the OUTCOMES builder framework; 4) an execution plan for phase one, written from the PRD and today's decisions. Save each as markdown. If you can't read any of those Docs from your session, list which ones in your reply rather than rewriting them from memory.

(The Doc links are left out of this public log.)

## What was done

- All six Docs were readable. Each was exported from Claude Docs as .docx and converted to markdown with pandoc, so the text is the original's, not a rewrite. Diagrams were extracted as images next to each file.
- The conversion flattened code blocks into paragraphs. The PRD's 26 prompt blocks were restored from the Doc's source text, and the critique guide's one knowledge-base example was re-fenced.
- `docs/3-frameworks/five-loads-lens.md` is sections 2 to 5 of the model and framework doc, unchanged, with the naming section moved to the top and a pointer to `kb/checks.json`.
- `docs/4-execution/phase-one-plan.md` was written fresh: today's decisions and the open ones, the status of each PRD requirement F1.1 to F1.13, and the remaining steps (first real reviews, knowledge base, eval, error analysis, telemetry and pages, deploy behind Harshal's yes, after launch).
- `docs/README.md` indexes the four parts and says how the copies were made.

## Checks run

- Every converted file opened and read through at the top; tables, links and images survived.
- No email addresses or credentials in any of the docs.
