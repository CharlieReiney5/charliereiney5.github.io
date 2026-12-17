---
title: OmniDraft
summary: A year-long, multi-sport fantasy league where friend groups draft real teams and athletes across the sports calendar and score on real-world results.
stack: [TypeScript, React, Vite, Supabase, Postgres, Cloudflare Pages, Resend, Web Push, Vitest]
status: Pre-launch
live: https://playomnidraft.com
featured: true
order: 3
---

OmniDraft is fantasy sports for people who follow more than one sport. A league drafts a portfolio of real teams and athletes across the whole sports calendar, and scoring follows real results such as championships, final standings and playoff runs, not individual stat lines.

## The pilot

A 12-manager, 8-sport pilot drafts on January 31, 2027 and runs through July 31, with weekly trades, projected standings and a Sunday email digest.

## How it's built

- An installable web app (Vite, React, TypeScript) hosted on Cloudflare Pages.
- Supabase for Postgres, auth, realtime updates, Edge Functions and scheduled jobs; Resend for email and Web Push for notifications.
- Every game rule lives in one pure TypeScript package with no I/O, so scoring and trades are unit-tested in isolation with Vitest.
- CI runs lint, type checks, tests and the full local Supabase stack on every pull request, and deploys on merge.

The code is private; the app is live at playomnidraft.com.
