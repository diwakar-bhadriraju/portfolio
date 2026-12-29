---
slug: voicebot
name: VoiceBot
dir: voicebot
section: "12"
domain: systems
kind: independent
status: frozen
chip: warn
title: "voicebot(1)"
tagline: "A local-first voice assistant, from a Deno prototype to whisper.cpp + Indic-Parler on a broken-GPU laptop."
purpose: "Voice assistant that runs locally — CPU-first, barge-in capable, private by construction."
evidence: "26 tests"
scale: "CPU-first"
synopsis: |
  Two generations: a public Deno prototype wired to OpenAI, then the real direction — a
  Python/FastAPI pipeline on whisper.cpp + Indic-Parler TTS that runs on a 1650 4 GB with a
  broken driver, i.e. CPU-first by necessity. Paused, not abandoned: the barge-in state
  machine and the local-first design are the interesting parts.
stack: "Deno · OpenAI API → Python/FastAPI · whisper.cpp · Indic-Parler TTS"
license: "not stated"
commitStats: "public VoiceBot repo 2026-07 · local assistant paused"
order: 12
links:
  repo: "https://github.com/diwakar-bhadriraju/VoiceBot"
  docs: ""
description: |
  The arc matters more than either version: start with the easiest path (cloud API), discover
  the constraint that matters (privacy, broken hardware, cost), and rebuild the same product
  locally — CPU-first, ASR and TTS on-device, nothing leaving the machine.

  The barge-in state machine (interruptible synthesis) and the 26-test suite are the
  engineering spine; the hardware story is the honesty — designed against a laptop whose GPU
  driver is dead.
marginalia:
  - ref: "[01]"
    text: "cloud prototype → local pipeline: the constraint drove the redesign"
  - ref: "[02]"
    text: "CPU-first forever — 1650 4 GB with a broken driver"
  - ref: "[03]"
    text: "barge-in state machine: interruptible synthesis"
  - ref: "[04]"
    text: "26 tests reported on the local pipeline"
architecture:
  - layer: v1
    text: "Deno + OpenAI API voice bot — public prototype"
  - layer: v2
    text: "Python/FastAPI · whisper.cpp ASR · Indic-Parler TTS — fully local, CPU-first"
  - layer: interaction
    text: "barge-in state machine · wake word path"
measurements:
  - q: "tests"
    a: "26 reported (local pipeline)"
    src: "voice-assistant working dir"
  - q: "hardware ceiling"
    a: "runs on 1650 4 GB with broken driver — CPU inference"
    src: "working dir notes"
statusText: "Paused. Interesting for the constraint-driven redesign, not for scale — presented that way."
---
