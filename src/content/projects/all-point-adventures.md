---
title: All Point Adventures
summary: Website for a Charlotte-based guiding company offering Kilimanjaro summits, Tanzania safaris and local backpacking trips, with online booking.
stack: [Astro, TypeScript, Content Collections, CSS design system, Stripe Checkout, Netlify]
status: Live
live: https://allpoints-adv.com
featured: true
order: 4
---

All Point Adventures runs guided Kilimanjaro summits, Tanzania safaris and local backpacking trips. I'm the assistant guide and CTO, and I built and run the website.

## What it does

Each trip is a Markdown file, so adding one creates its card and its detail page without touching code. Travelers can book and pay online through Stripe Checkout.

## How it's built

An Astro static site in TypeScript with a hand-built CSS design system and images optimized at build time. A small serverless endpoint creates Stripe Checkout sessions, and the site is hosted on Netlify.
