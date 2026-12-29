---
slug: anima
name: ANIMA
dir: anima
section: "03"
domain: learning
kind: research
status: frozen
chip: warn
title: "anima(1)"
tagline: "A nervous system that grows — and the two walls it hit, measured and published."
purpose: "Self-organizing spiking organism that forages."
evidence: "209 tests"
scale: "2 walls measured"
synopsis: |
  A developmental artificial nervous system: a spiking LIF network receives retinal and
  proprioceptive frames from a physical 3D body in an arena, and controls it to find and
  consume food — no hand-designed internals, no pretrained models, no external memory.
stack: "Rust (5 crates: core · world · exp · viz · telemetry) · Python config · LaTeX paper"
license: "MIT"
commitStats: "360 commits · ⭐ 1 · white paper + journal draft"
order: 3
links:
  repo: "https://github.com/diwakar-bhadriraju/anima"
  docs: "https://github.com/diwakar-bhadriraju/anima/blob/main/docs/white-paper.md"
description: |
  ANIMA is an attempt to grow, rather than build, an intelligent agent. We fix only the
  boundaries: sensory inputs in, motor outputs out, a physical world, a survival rule, and
  fundamental plasticity laws. The network organizes its own internals.

  The repository is a frozen research artifact (v0.1.0). It documents what we demonstrated —
  self-organization, 3D embodiment, persistent food-patch foraging (up to 3–36 meals per
  life), long survival under a difficulty ladder (up to 2,230 beats) — and what we could not
  demonstrate, and why:

  The main finding is two measured walls. Internal-band saturation: the internal layer fires
  at 100% every tick, so reward-gated plasticity becomes a non-selective global wash that
  evolution ignores. And a fitness-economy ceiling: the population pins at ~121.8/121.0
  (plain) and ~137.5–137.6 (density/ARS) — a homing "escape" to 179.4 was shown to be a
  scoring artefact, and withdrawn. These are measured limits, not hidden defects.
marginalia:
  - ref: "[01]"
    text: "wall 1 — internal-band saturation: 256/256 KC firing · MEASURED"
  - ref: "[02]"
    text: "wall 2 — fitness ceiling ~137.6 · MEASURED, dose-response run #67"
  - ref: "[03]"
    text: "pretrained weights: zero · hand-designed internals: zero"
  - ref: "[04]"
    text: "determinism: seeded RNG + frozen identity line, env-gated"
  - ref: "[05]"
    text: "white paper: every number re-runnable from the appendix"
architecture:
  - layer: core
    text: "LIF neurons, STDP, structural plasticity — written from scratch in Rust"
  - layer: world
    text: "3D arena: body (position, yaw, pitch, velocity), retina, proprioception, food, energy, death"
  - layer: experiment
    text: "env-gated mechanisms (SL2_* / WL2_* switches) — off means byte-identical baseline"
  - layer: viz & data
    text: "live neural microscope · Parquet+ZSTD telemetry · LaTeX white paper and Phase I journal draft"
measurements:
  - q: "foraging persistence"
    a: "3–36 meals/life"
    src: "SL2_STASIS runs"
  - q: "max survival"
    a: "2,230 beats"
    src: "difficulty ladder"
  - q: "fitness ceiling (plain)"
    a: "121.8/121.0"
    src: "evolution, measured"
  - q: "fitness ceiling (density/ARS)"
    a: "137.5–137.6"
    src: "evolution, measured"
  - q: "internal band saturation"
    a: "100% firing"
    src: "the wall — white paper §8"
  - q: "suite"
    a: "209 passing"
    src: "anima-core + world"
decisions:
  - "Only the boundaries are fixed: sensory inputs, motor outputs, a physical world, a survival rule, plasticity laws. The network organizes its own internals."
  - "Env-gated mechanisms (SL2_* / WL2_* switches): off means a byte-identical baseline."
  - "Seeded RNG + a frozen identity line keep every run deterministic."
limitations:
  - "Wall 1 — internal-band saturation: the internal layer fires at 100% every tick, so reward-gated plasticity becomes a non-selective global wash."
  - "Wall 2 — fitness-economy ceiling ~137.5–137.6; a homing escape to 179.4 was shown to be a scoring artefact and withdrawn."
  - "Frozen at v0.1.0 — the walls are characterized, not broken."
statusText: "FROZEN — research artifact v0.1.0; walls are the finding"
---

# ANIMA

Sole author (360 commits, all Diwakar Bhadriraju); public on GitHub. The measured-negative
result is presented as first-class evidence — the site links the white paper, not a summary.