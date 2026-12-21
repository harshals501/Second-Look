# Second Look: the project docs

Everything behind Second Look, kept next to the code so the journey from idea to tool can be read as a public use case. The code shows what was built; these docs show why, from what research, and in what order.

## 1. Product requirements

- [PRD v1](1-product-requirements/prd-v1.md) (Dec 17, 2026): the problem, market, solution, requirements with telemetry, success metrics, launch plan, and the numbered Claude Code prompts for each phase.

## 2. Research

- [Senior living healthcare: where products are being built](2-research/market-research.md) (Dec 16, 2026): US market, funding, what operators buy, an India snapshot, and why phase one starts with three screen types.
- [Senior living UX critique guide](2-research/critique-guide.md) (Dec 16, 2026): the 15 checks, 5 principles and severity scale that seeded the knowledge base.
- [Model choice and review framework](2-research/model-choice-and-review-framework.md) (Dec 21, 2026): which vision model reads the screens, and the four-layer framework behind every review.
- [Thinking like a PM in the AI era](2-research/thinking-like-a-pm-in-the-ai-era.md): the full-stack builder framework the PRD follows.

## 3. Frameworks

- [The Five Loads Lens](3-frameworks/five-loads-lens.md): Second Look's own review framework, taken from the model and framework doc. The review reads it from the Notion "Five Loads Lens checks" database, with [`kb/snapshot.json`](../kb/snapshot.json) as a fallback copy.
- [The OUTCOMES loop](3-frameworks/outcomes-loop.md): Harshal's builder framework.

## 4. Execution

- [Phase one execution plan](4-execution/phase-one-plan.md) (Dec 21, 2026): decisions so far, what's built, and the steps left before launch.

## 5. Implementation

- [Technical implementation](5-implementation/implementation.md) (Dec 21, 2026): how phase one was built, step by step, and how it works end to end: the UI, the review API, Opus 5.5 through OpenRouter, the Notion knowledge base and its fallbacks, the Five Loads Lens checks, the guardrails, the env vars and the Vercel deploy.

## 6. Design

- [Second Look design system](6-design/design-system.md) (Dec 21, 2026): the source of truth for every page: tokens, Inter and DM Mono, the shared Menu, components, motion and accessibility rules.

## Build log

Every prompt given to Claude Code, with what came back, is in [`prompts/`](../prompts/README.md).

## How these were made

Sections 1 and 2 and the OUTCOMES loop are exports of the original Claude Docs, converted to markdown on Dec 21, 2026, with the text unchanged. Code blocks were restored where the conversion flattened them. The Five Loads Lens page is sections 2 to 5 of the model and framework doc. The execution plan and the implementation document were written fresh from the PRD and the day's decisions. When an original Doc changes, export it again rather than editing the copy here.
