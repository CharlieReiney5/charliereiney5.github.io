---
title: OmniDraft
summary: A year-long, multi-sport fantasy league where friend groups draft real teams and athletes across the sports calendar and score on real-world results.
stack: [TypeScript, React, Vite, TanStack Query, Supabase, Postgres, pgTAP, Cloudflare Pages, Resend, Web Push, Vitest]
status: Pre-launch
live: https://playomnidraft.com
featured: true
order: 3
---

OmniDraft is fantasy sports for people who follow more than one sport. A league drafts a portfolio of real teams and athletes across the whole sports calendar, and scoring follows real results such as championships, final standings and playoff runs, not individual stat lines.

## The pilot

An 8-sport pilot league of 10 to 12 managers drafts on January 31, 2027 and runs through July 31, with weekly trades, projected standings and a Sunday email digest.

## Progress

The draft engine runs on the server, and a simulated 12-manager draft runs end to end through the real backend. Managers now have a draft lobby, where they count down to the draft, browse the pool with each entry's standings and recent results, build a private pick queue and name a stand-in. Sports pools and standings can be refreshed from live data providers for F1, the Premier League, college basketball, the NBA, NHL, pro tennis and golf, with hand entry and CSV upload as a fallback. The live draft room is built too: each manager sees who is on the clock and picks from their own phone, and the commissioner can pause the draft, undo or correct a pick, or pick for an absent manager. When the last pick goes in, every roster is saved in one step.

## How it's built

- An installable web app (Vite, React, TypeScript) hosted on Cloudflare Pages.
- Supabase for Postgres, auth, realtime updates, Edge Functions and scheduled jobs; Resend for email and Web Push for notifications.
- Every game rule lives in one pure TypeScript package with no I/O, so scoring, trades and the draft are unit-tested in isolation with Vitest, and the database rules have their own pgTAP tests.
- Each sports data provider sits behind one shared interface, with rate limiting, retries and checked parsing, so a changed API fails with a plain reason instead of saving a wrong number.
- CI runs lint, type checks, tests and the full local Supabase stack on every pull request, and deploys on merge.

The code is private; the app is live at playomnidraft.com.
