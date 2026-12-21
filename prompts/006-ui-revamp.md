# 006: UI revamp to the design system, and a usage limit

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** three files from Harshal: a reference product page (`index.html`), a reference review screen (`demo.html`) and "Second Look design system.md", now [docs/6-design/design-system.md](../docs/6-design/design-system.md).

## Prompt

> Revamp Second Look's UI to match the Manus reference. Treat the design system doc as the source of truth for this and every future page (tokens, Inter + DM Mono, shared Menu, motion, accessibility rules).
> 1. A product one-pager at / based on index.html, with the shared Menu (Product page, Try the demo, How it works, The Five Loads Lens). No pricing for now. Present it as a real product that's free to use.
> 2. Broaden the copy: it's no longer only for senior living or healthcare screens, so the hero and other lines should say it reviews any screen. Keep The Five Loads Lens.
> 3. A demo page based on demo.html, wired to the real review API. The findings panel stays hidden until Review is clicked, the desktop splits into two columns after that, and on mobile the results open as a full-screen dialog. Remove the demo state toggle from the live build.
> 4. A usage limit, because the link is now public and each review costs him about 9 rupees: one free review with no login, then Google sign-in for more. List any env vars he has to add, such as Google OAuth credentials, and don't break reviews while they're missing.
> 5. Keep WCAG 2.2 AA, test at 390px and at 200% text, and push to the same branch so Vercel redeploys.

A correction arrived while it was being built:

> Correction to point 2 of the revamp brief: don't broaden the copy to "any screen". Keep Second Look positioned for senior living screens only, everywhere: hero, product page, demo and meta text. The review checks stay as they are. Everything else in the brief stands.

## What was done

- **Design system in code:** `app/globals.css` rewritten with the doc's tokens, components, motion and breakpoints; Inter and DM Mono through `next/font`.
- **Shared header** (`SiteMenu.tsx`): wordmark, contextual link, Menu popover with Escape, outside click and `aria-current`.
- **Product page** at `/` from the reference, positioned for senior living screens, with a free-to-use note and no pricing.
- **Demo** at `/demo`, wired to `/api/review`: hidden results until Review, two columns on desktop, a native full-screen `<dialog>` on phones, collapsible findings with Expand all, a loading stage showing the uploaded screenshot, and no state toggle. The old `ReviewTool` and `FindingCard` were replaced.
- **Positioning:** the first push (e41f736) broadened the copy and the review scope to any screen, as point 2 asked. After the correction, a second commit put the copy back to senior living screens everywhere (hero, product page, demo, meta text) and restored the review prompt and scope rule exactly as they were before this prompt, so non-senior-living screens are declined again. The checks were never changed.
- **Usage limit:** Auth.js with Google; one free review per browser (and 3 per network address), then a daily allowance when signed in (5 by default). Counted before the model call and given back on failure. Off until the three auth variables are set.

## Checks

- `tsc` and `next build` pass.
- Against the local mocks: with no auth variables, three reviews in a row all return 200; with test auth variables, the second anonymous review returns 401 `sign_in_required`, a fresh cookie on the same address gets the rest of the 3, and a failed review gives the free review back.
- A Playwright script, 50 checks, all passing: the menu (labels, current page, Escape and focus return, outside click) at 1280 and 390 px; no results column before Review; the two-column split with the upload column at 43%; 5 findings, focus on the heading, Expand and Collapse all, Source, Helpful, Dismiss; the sign-in notice after the free review; on a 390 px phone, the full-screen dialog with focus inside, Close and Escape; no horizontal scroll at 390 px with 200% text; every control at least 44 px tall.

## Worth knowing

- The limit is off on the live site until Harshal adds `AUTH_SECRET`, `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET` in Vercel and redeploys.
- The page still has `noindex`, so search engines don't list it until Harshal says so.
- Vercel deployment protection may still show a Vercel login to outside visitors (implementation doc, section 14).
