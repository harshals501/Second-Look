# 011: The sign-ups database

- **Date:** 2026-12-21
- **Model building it:** Claude Opus 5.5 in Claude Code (cloud session)
- **Inputs:** notes relayed from another of Harshal's sessions, with his own words from a voice call.

## Prompt

Harshal's own words, as relayed:

> So let's do it super base, no? Where we'll store, or like if for now, Vercel database is also fine. But you need to create it. And connect it to my build.

"Super base" is Supabase, as heard by speech recognition. Earlier he agreed to store each person's Google sign-in, name, email and review count.

## What was done

- **Database code:** `lib/db.ts` talks to a Neon Postgres database from the Vercel Marketplace, through `DATABASE_URL`. It has one `users` table: Google account ID, email, name, free reviews used, sign-up time and last sign-in time.
- **Sign-in:** each Google sign-in saves or refreshes the person's row.
- **Count:** a signed-in person's free-review count also lives in the table, so it holds across browsers and server restarts. A review unlocked after signing up counts as used.
- **Privacy line:** beside the sign-up button, under the upload box and on the product page: "Signing up saves your name, email, Google account ID and how many reviews you've used… It's never shared or sold, and screenshots are never stored."
- **Not stored:** screenshots, findings or change prompts.

## Checks

- The table and every statement were run against a local Postgres 16: create, insert, update on second sign-in, count up, count back, mark used.
- With no database set, the browser suites still pass (34 + 13 checks): one free review, the unlock flow, a tampered sealed text.

**Not tested:** the real Neon database, which doesn't exist yet, and the real Google round trip.

## Result

The code is committed on `claude/eloquent-archimedes-54m69s` and deployed by Vercel. It does nothing until the database exists.

**Waiting on Harshal:** creating the store means accepting Neon's terms, which only he can do: Vercel, the second-look project, Storage, Create Database, Neon, the Free plan, accept the terms, then connect it to second-look in all environments. Google sign-in also still needs AUTH_SECRET, AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET.

## Follow-up: the store is connected

Harshal created the Neon store in Vercel and connected it to second-look for Preview and Production. A new `GET /api/health` route creates the `users` table and reports whether the database is ready, without showing any rows. Pushing it redeployed production with the new variables.
