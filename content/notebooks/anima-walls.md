---
slug: anima-walls
title: "Two measured walls: what ANIMA's evolution actually hit"
date: "2026-12-28"
project: anima
tags:
  - label: learning
    kind: neutral
  - label: failure-analysis
    kind: warn
lead: "The point of ANIMA is not that it worked — it is that the walls are measured, published, and re-runnable."
---

# Two measured walls

## The premise

ANIMA attempts to grow, rather than build, an intelligent agent. Only the boundaries are
fixed: sensory inputs in, motor outputs out, a physical world, a survival rule, and
fundamental plasticity laws. Everything else — the internals — is left to self-organize.
No pretrained models, no hand-designed internals, no external memory.

## What was demonstrated

- Self-organization of a spiking LIF network over a real 3D body.
- Persistent food-patch foraging: 3–36 meals per life.
- Long survival under a difficulty ladder: up to 2,230 beats.

All runs are deterministic: seeded RNG with a frozen identity line. Experimental
mechanisms are env-gated (`SL2_*` / `WL2_*` switches) — when off, the run is
byte-identical to the baseline.

## Wall 1 — internal-band saturation

The internal layer fired at **256/256 KC per tick** — saturation. With every neuron
always active, reward-gated plasticity could no longer select anything: the weight
update became a non-selective global wash that evolution simply ignored.

The fix is not obvious, which is why the wall is the finding: a network that cannot
produce silence cannot learn.

## Wall 2 — the fitness-economy ceiling

The population pinned at ~121.8/121.0 (plain) and ~137.5–137.6 (density/ARS). A homing
"escape" to 179.4 appeared — and was shown to be a **scoring artefact**, then withdrawn
and published as such. The ceiling is a measured limit of the fitness economy, not a
hidden defect.

## The protocol

- Every number in the white paper is re-runnable from the appendix.
- Claims are graded MEASURED vs CLAIMED; SOTA-style tables exist only where numbers exist.
- 209 tests across the workspace; the repo is a frozen research artifact at v0.1.0.

## Lessons

1. A measured wall is worth more than a cherry-picked success — it tells the next
   experiment where to aim.
2. Saturation is a phase transition: below it plasticity selects, above it nothing does.
3. Withdrawing your own headline result (179.4) is part of the method, not a failure of it.