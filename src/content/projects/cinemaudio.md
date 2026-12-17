---
title: cinemaudio
summary: An open-source agentic pipeline, built on LangGraph, that adapts books and nonfiction into multi-voice audio with a musical score and sound effects.
stack: [Python 3.12, LangGraph, LangChain Core, Pydantic, JSON Schema, pytest, Ruff, mypy]
status: In progress
# repo: https://github.com/CharlieReiney5/cinemaudio  (add once the repo is public)
order: 2
---

cinemaudio turns text into cinematic audio. For fiction it casts voices for narration and dialogue and scores and sound-designs each scene. For nonfiction and textbooks it produces a faithful multi-voice narration, such as host and expert, that keeps the source's content and structure.

## Bring your own providers

The script LLM, voice, music and sound-effects providers are swappable in config, using your own API keys. A free local stack runs with no keys at all.

## Status

The foundations are in place: the package, the script and cue-sheet schemas (published as JSON Schemas), the pipeline graph and the agent loop. Audio output is the next phase. Tests run against public-domain texts, from a Sherlock Holmes short story up to a full novel.

## How it's built

Python 3.12 managed with uv, typed throughout and checked with mypy and Ruff. Licensed Apache-2.0.
