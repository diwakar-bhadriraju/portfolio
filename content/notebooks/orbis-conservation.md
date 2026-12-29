---
slug: orbis-conservation
title: "Conservation by construction: the ORBiS spectral dycore"
date: "2026-12-28"
project: orbis
tags:
  - label: design
    kind: neutral
  - label: simulation
    kind: neutral
lead: "Why the dycore never needs a fixer — mass and energy are conserved by construction, and the budget callback is in the loop."
---

# Conservation by construction

## The problem

Atmospheric models drift. Flux-form divergence discretizations lose and gain mass at
machine precision, and the classic engineering answer is a *fixer* — an ad-hoc
normalization that re-balances the totals every N steps. Fixers mask the bug instead of
locating it; they corrupt the very conservation they claim to restore.

The ORBiS position is that a fixer is a bug report: **if the scheme conserves, no fixer
is needed; if it does not, the scheme is wrong.** The project therefore enforces
conservation by construction rather than by repair.

## The decision

- Write an **own spectral dycore** — a primitive-equation core validated up a complexity
  ladder (barotropic → shallow water → dry primitive equations → moist gray aquaplanet)
  instead of wrapping an existing core.
- Use **flux-form divergence** everywhere, so interior fluxes cancel by construction and
  only boundary fluxes can change the totals.
- Put a **budget callback in the loop**: every step reports the exact change in mass and
  energy, measured at ≤1e-14 per step. Drift is visible on the step it happens, not
  discovered months later.

## Architecture (as built)

| Layer | Responsibility |
|---|---|
| OrbisCore | grids, fields, CF I/O |
| OrbisAtmos | spectral dycore + physics |
| OrbisLand / OrbisOcean | carbon pools (ADR-0009) |
| Coupler | CMEPS-pattern mediator — central flux computation, conservative TempestRemap weights, per-component fluxes prohibited |
| Validation | oracles: climlab, FaIR v2, PyCO2SYS, SpeedyWeather (~1,400 SYPD on a laptop) — cross-checked, not trusted |

The coupler rule is the same idea one layer up: components never exchange fluxes
bilaterally (where double-counting hides); the mediator owns every flux.

## Evidence

- Conservation ≤1e-14 per step — in-the-loop budget callbacks (dry core).
- 255 commits, 14 ADRs, **31 retractions filed as first-class evidence** — the failure
  ledger is part of the model's provenance.
- M8 GPU path measured G0–G7 ≤1.3e-11 with a 12.4× end-to-end speedup (opt-in).
- Target throughput reference: ~1,400 SYPD on a laptop via SpeedyWeather.

## Limitations

- The 100-year pre-industrial control (M7.6) is blocked on an HPC allocation — the gate
  is not faked to pass.
- Laptop-class resolution is the operating point; the GPU path exists but is not default.

## What failure looks like here

Retractions are filed as first-class evidence, with the same care as results. The
threshold for claiming something works is a reproducible measurement in the run
manifest — git SHA, config hash, input checksums — not a plot that looks plausible.