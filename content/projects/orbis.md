---
slug: orbis
name: ORBiS
dir: orbis
section: "02"
domain: simulation
kind: research
status: active
chip: ok
title: "orbis(1)"
tagline: "An Earth-system model, one laptop at a time — own spectral dycore, conservation to 1e-14."
purpose: "Earth-system model — own spectral dycore, Julia."
evidence: "255 commits"
scale: "1e-14 ΔE"
synopsis: |
  Greenfield Earth-system model in Julia: modular, observable, reproducible climate
  simulation for a laptop first, with a documented path to HPC and GPU execution.
stack: "Julia ≥1.11 (SpeedyTransforms/RingGrids) · Python xarray (diagnostics) · Rust (viz)"
license: "Apache-2.0"
commitStats: "255 commits · 31 retractions filed · 14 ADRs"
order: 2
links:
  repo: ""
  docs: ""
description: |
  ORBiS is a greenfield, open-source Earth-system modelling research platform: scientifically
  rigorous, modular, observable, and reproducible — targeting locally runnable climate
  simulations on a laptop-class machine first, with a documented path to HPC and GPU execution.

  The dynamical core is our own — a spectral primitive-equation core validated up a complexity
  ladder (barotropic → shallow water → dry PE → moist gray aquaplanet), with conservation
  enforced by construction: flux-form divergence, no mass/energy fixers ("a fixer is a bug
  report"), and in-the-loop budget callbacks at ≤1e-14 per step.

  The project keeps a living record with retractions filed as first-class evidence — the
  failure ledger is part of the model's provenance. Heavy validated components (MOM6, CICE,
  GEOS-Chem) are wrapped out-of-process at later milestones, never embedded.
marginalia:
  - ref: "[01]"
    text: "own spectral dycore — cases 2/5/8 mass exact · MEASURED"
  - ref: "[02]"
    text: "conservation ≤1e-14 per step — budget callback in the loop"
  - ref: "[03]"
    text: "M8 GPU path: G0–G7 ≤1.3e-11 · 12.4× speedup measured"
  - ref: "[04]"
    text: "31 retractions filed — living record, not a trophy shelf"
  - ref: "[05]"
    text: "M7.6 100-yr PI control: blocked on HPC allocation — gate not faked"
architecture:
  - layer: core
    text: "OrbisCore — grids, fields, CF I/O; OrbisAtmos — spectral dycore + physics; OrbisLand/Ocean — carbon pools (ADR-0009)"
  - layer: coupler
    text: "CMEPS-pattern mediator — central flux computation, conservative TempestRemap weights, per-component fluxes prohibited"
  - layer: validation
    text: "oracles: climlab, FaIR v2, PyCO2SYS, SpeedyWeather (~1,400 SYPD on a laptop) — cross-checked, not trusted"
  - layer: discipline
    text: "run manifests: git SHA, config hash, input checksums · CF-1.11 NetCDF · CMIP6-DRS layout · EKP calibration"
measurements:
  - q: "conservation"
    a: "≤1e-14/step"
    src: "in-the-loop budget callbacks (dry core)"
  - q: "GPU speedup"
    a: "12.4×"
    src: "M8.1–M8.3 closed, opt-in driver"
  - q: "GPU numerical drift"
    a: "G0–G7 ≤1.3e-11"
    src: "driver validation suite"
  - q: "retractions on record"
    a: "31"
    src: "paper/ORBiS-living-record.md"
  - q: "architecture decisions"
    a: "14 ADRs"
    src: "docs/decisions.md"
  - q: "calibration"
    a: "posterior 4/4 in-band"
    src: "EKP vs observations"
decisions:
  - "Own spectral dycore instead of wrapping an existing core — a fixer is a bug report: mass and energy are conserved by construction, never patched in."
  - "Heavy validated components (MOM6, CICE, GEOS-Chem) are wrapped out-of-process at later milestones, never embedded."
  - "CMEPS-pattern mediator: central flux computation with conservative TempestRemap weights; per-component fluxes prohibited."
limitations:
  - "M7.6 100-year pre-industrial control is blocked on an HPC allocation — the gate is not faked to pass."
  - "Laptop-class resolution is the operating point; the M8 GPU path (12.4×) exists but is not the default."
statusText: "ACTIVE — closing M8; M7.6 waits on HPC allocation"
---

# ORBiS

Local-only repository (no public remote); commit identity is the project alias
`ORBiS <orbis@orbis.dev>`, sole author per reflog. Status numbers from `docs/roadmap.md`.