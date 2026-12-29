---
title: cinemaudio
summary: An open-source agentic pipeline, built on LangGraph, that adapts books and nonfiction into multi-voice audio with a scene-by-scene musical score and sound effects.
stack: [Python 3.12, LangGraph, LangChain, Pydantic, JSON Schema, ffmpeg, Kokoro TTS, pytest, Ruff, mypy, GitHub Actions]
status: In progress
repo: https://github.com/CharlieReiney5/cinemaudio
featured: true
order: 2
---

cinemaudio turns text into cinematic audio. For fiction it casts voices for narration and dialogue and scores and sound-designs each scene. For nonfiction and textbooks it produces a faithful multi-voice narration, such as host and expert, that keeps the source's content and structure.

## What it does today

One command turns a scene of *A Scandal in Bohemia* into a three-voice MP3 with music, ambience, stingers and spot effects, mixed under the dialogue at -16 LUFS, all on a free local stack.

Each chapter is split into scenes, and each scene gets a music plan (its tone, mood, energy and where the tone turns) matched against 16 music beds. A sound director then places cues on the spoken script so effects land on the words they belong to, and the mixer ducks everything under speech. The music changes only at a scene break or a real turn. Every cue is written to an editable cue sheet, and a run that fails resumes where it stopped.

## Bring your own providers

Every LLM step (who speaks, where scenes start, each scene's tone and the sound cues) is opt-in and has a free rules-based version. The script LLM, voice, music and sound-effects providers are swappable in config with your own API keys, including Anthropic, OpenAI, Ollama and low-cost OpenAI-compatible hosts such as Qwen, Kimi, DeepSeek and OpenRouter. Keys are stored in the OS keychain, and each named host only ever sends its key to its own servers.

The tone step reads a book one chapter at a time in a single conversation, so earlier chapters give context and repeated prompts are billed at the host's cheaper cached rate.

## Next

Nonfiction narration is the next phase. Tests run against public-domain texts, from a Sherlock Holmes short story up to full novels.

## How it's built

Python 3.12 managed with uv, with LangGraph running the pipeline and Pydantic models behind the script and cue-sheet formats, which are published as JSON Schemas. ffmpeg handles the mix and Kokoro provides the free local voice. The code is typed throughout and checked with mypy and Ruff, the test suite runs offline with a fake voice and a scripted LLM, and CI runs on every pull request. Licensed Apache-2.0.
