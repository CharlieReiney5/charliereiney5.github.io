---
title: Bandits for Dummies
summary: Hands-on lessons on multi-armed bandits, from a game where you play the bandit to modules on digital marketing, clinical trials and network routing.
stack: [JavaScript, HTML, CSS, Canvas charts, Thompson sampling, Node test runner, GitHub Actions]
status: In progress
repo: https://github.com/CharlieReiney5/charlie-toybox
live: https://charliereiney5.github.io/charlie-toybox/bandits-for-dummies/
liveLabel: Play it
featured: true
order: 1
---

Bandits for Dummies teaches how multi-armed bandit algorithms work by letting you be one.

## Button Bandit

The opening game gives you buttons with hidden payout distributions and a fixed number of presses. Every press either explores a button you know little about or exploits the best one found so far. At the end the game reveals the true distributions and plots your cumulative regret against a 50/50 A/B test (a straight line) and a Thompson-sampling bandit (a curve that flattens). Harder levels add up to eight buttons and a contextual mode, where a spin of a wheel changes which button is best.

## Digital marketing

The marketing module starts from a classic two-headline A/B test, with 95% intervals and a significance test, then runs the same simulated visitors through a never-ending 50/50 split, test-then-ship, and Thompson sampling. It moves on to three to six call-to-action variants and finally to mobile and desktop visitors who prefer different layouts, where a contextual bandit beats a single shipped winner. It then applies the same ideas to pricing, promotions and marketing budget allocation. Each step averages many fresh runs so one lucky run can't decide the comparison.

## Clinical trials and network routing

Two more modules show bandits outside marketing: adaptive allocation in clinical trials, including the ethics that led to Thompson sampling in the first place, and routing server and network traffic when costs and conditions change.

## How it's built

Each module is one HTML file with no build step and no dependencies. A shared script holds the Beta and Thompson-sampling helpers and the canvas charts, so every module draws regret and traffic-share charts the same way.

A Node test suite checks the sampling and statistics helpers and the charts, and confirms that every page's scripts parse and only call helpers the shared script provides. GitHub Actions runs it on every pull request and push to main, and the site deploys straight from the main branch to GitHub Pages.
