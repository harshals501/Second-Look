# Second Look

A second opinion on senior living healthcare screens. Upload one screenshot of a screen used by older adults, their family caregivers or care staff, and get up to five UX findings, each naming the check it comes from. It says "not sure" rather than guess, and declines screens that aren't senior living.

**Status:** phase one, draft one (built without UI skills). The UI is in place; **the review logic is a placeholder** that returns labelled sample findings. Nothing is deployed.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Copy `.env.example` to `.env.local` to set the human audit email.

## Where things are

| Path | What it is |
|------|------------|
| `app/page.tsx` | The page: intro, privacy note, footer |
| `app/components/ReviewTool.tsx` | Upload, context, states, result |
| `app/components/FindingCard.tsx` | One finding: severity, source, feedback |
| `app/api/review/route.ts` | Upload checks, then the review |
| `lib/review-placeholder.ts` | **Placeholder** review: swap for the real one |
| `lib/framework.ts` | **Provisional** checks until the framework is settled |
| `lib/types.ts` | The review output contract (PRD v1, 5.4) |
| `prompts/` | Numbered log of every build prompt and its result |

## Rules for this repo

- Separate from harshalsonar.in, with its own Vercel project.
- Nothing goes live without Harshal's yes.
- Screenshots are never stored.
