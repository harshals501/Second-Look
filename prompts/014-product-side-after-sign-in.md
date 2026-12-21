# 014: The product side after sign-in

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** notes relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed:

> so the menu, the product page, like how exactly when you are on the marketing side, and then once you get into the application, the entire UI got changed. Your menu shows up in the left side, and on the center. So I want it to be more look like a product experience, like imagine Claude. You are on the marketing side, you ask people to download the application. Or try using it in the browser. So how exactly the entire UI shifts? You're on the marketing side, you do the sign in, and then you are logged in and you jumped into the product. Right? So the UI gets changed.

> No, so the marketing page looks simple, like we don't need more lot of text. I mean, we need to make it little text see the small input, useful judgment. This screen is fine. This section is fine. The friction map, next to the friction map, we find every spot where your screen makes people work too hard and brain walks you through. So unnecessary text, I don't want. There.

## What was done

- **Marketing side (`/`):** a Sign in button in the top bar (Open app once signed in). The "Small input. Useful judgment." How it works section is back as it was. The Friction Map keeps one line beside its title: "We find every spot where your screen makes people work too hard." The rest stays short.
- **Product side (`/app`):** after Google sign-in, people land in an app shell. A left sidebar holds New review, Review, The Friction Map and Product page, then the free plan ("0 of 1 free review used", "More reviews are coming with paid plans."), then their initials, name and Sign out. The review workspace sits in the centre, and results open on the right as before.
- **Routing:** signing in from anywhere lands on `/app`. A signed-in visit to `/demo` goes to `/app`, and a signed-out visit to `/app` goes to `/demo`. Signing out returns to `/`. Signed-out visitors still get their one free review on `/demo`, and a review done before signing up still unlocks its change prompts in the app.
- **On phones:** the sidebar becomes a compact top area with the brand, the account, New review and the plan line.
- **Health check:** it now logs the number of sign-ups and of people with a review used: counts only, in the server log.
- No UI or design skills were used.

## Checks

- Against the mocks: Sign in in the top bar, both redirects, Open app when signed in, the sidebar with name and plan, a signed-in review with change prompts, the count moving to 1 of 1, New review clearing the workspace, no sideways scrolling at 390 px. The unlock-after-sign-up flow passes through the new redirect.
- The older demo suite passes (34 checks).

**Not tested:** the real Google round trip into `/app`.

## Result

Commit on `claude/eloquent-archimedes-54m69s`, deployed by Vercel.
