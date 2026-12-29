---
slug: aeroforge
name: AeroForge
dir: aeroforge
section: "06"
domain: simulation
kind: research
status: done
chip: ok
title: "aeroforge(1)"
tagline: "A quadrotor in pure Python — then given sensors, an EKF, and taught to hover."
purpose: "6-DOF quadrotor sim — physics → sensors → control → RL."
evidence: "136 tests"
scale: "4 cm RMSE"
synopsis: |
  A from-scratch, physically coherent 6-DOF quadrotor simulator: physics core → sensor
  layer → estimation & control framework (EKF, UKF, PID, NMPC) → RL hover policy, with a
  browser Three.js visualization that only ever reads telemetry.
stack: "Python 3.10+ · NumPy · FastAPI · Three.js + Vite · uv"
license: "MIT"
commitStats: "5 commits · 136 tests · 35 test files"
order: 6
links:
  repo: ""
  docs: ""
description: |
  AeroForge builds a quadrotor from the physics up: motor models with RPM lag and momentum
  theory thrust (T = Ct·ρ·n²·D⁴), rigid-body Newton–Euler with quaternion integration (no
  gimbal lock), wind and deterministic gusts as drag on relative air velocity — and a strict
  rule that the browser renderer never computes motion: it reads simulation snapshots only.

  Sensors lie like real sensors: IMU, GPS (10 Hz) and barometer (50 Hz) with configurable
  noise, bias, latency. Against that instrumented world, the estimation and control suite is
  compared honestly: 16-state EKF with numerical Jacobians, UKF sigma points, cascaded PID,
  and a physics-informed NMPC — ~4 cm RMSE, holding ~3 cm in 5 m/s wind; then a SAC hover
  policy trained over the UKF estimate, evaluated against the PID/NMPC baselines. Every
  benchmark lives in results/ with diagnostic plots.
marginalia:
  - ref: "[01]"
    text: "6-DOF, quaternion — no gimbal lock, no browser-side physics"
  - ref: "[02]"
    text: "EKF 16-state · numerical Jacobians · ~4 cm RMSE · MEASURED"
  - ref: "[03]"
    text: "NMPC: physics-informed warm start; 3 cm hold in 5 m/s wind"
  - ref: "[04]"
    text: "RL: SAC hover policy vs PID/NMPC baselines, on record"
  - ref: "[05]"
    text: "deterministic seedable sensors — every run reproducible"
architecture:
  - layer: physics
    text: "motor RPM lag · momentum-theory thrust · Newton–Euler rigid body · wind/gust drag — pure NumPy, headless"
  - layer: sensors
    text: "IMU/GPS/baro with noise, bias, rate, latency — configurable, seedable"
  - layer: estimation
    text: "EKF (16-state, numerical Jacobian) · UKF · cascaded PID · linearized MPC · NMPC v0.3.1"
  - layer: frontend
    text: "FastAPI ~1 kHz physics thread · 60 Hz snapshot stream · Three.js HUD and telemetry — renderer never computes"
measurements:
  - q: "state estimate"
    a: "≈4 cm RMSE"
    src: "EKF + low-noise, benchmark"
  - q: "wind rejection"
    a: "~3 cm hold"
    src: "NMPC, 5 m/s wind"
  - q: "physics tests"
    a: "15"
    src: "test_physics.py"
  - q: "sensor tests"
    a: "11"
    src: "test_sensors.py"
  - q: "v0.3 control tests"
    a: "15 + 11 + 6"
    src: "EKF/UKF/NMPC + covariance regression"
  - q: "total suite"
    a: "136 passing"
    src: "35 test files"
decisions:
  - "The browser renderer never computes motion — it only ever reads simulation telemetry."
  - "Sensors lie like real sensors: configurable noise, bias and latency — estimation is never tested against perfect data."
  - "Deterministic, seedable sensors keep every run reproducible."
limitations:
  - "~4 cm RMSE on the estimation suite; ~3 cm hold in 5 m/s wind; no outdoor or degraded-sensor validation yet."
  - "Commit history is shallow (5 commits for 136 tests) — the depth lives in the results/ artifacts."
statusText: "DONE — v0.3 frozen; v0.5 RL workstream documented in results/"
---

# AeroForge

Sole author; README declares versions, results/ carries the v0.4/v0.5 reports. Local-only.
Built heavily with AI-agent assistance (committed agent session logs) — consistent with the
site's agent-first framing.