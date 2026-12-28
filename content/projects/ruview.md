---
slug: ruview
name: RuView
dir: ruview
section: "01"
domain: sensing
status: active
chip: ok
title: "ruview(1)"
tagline: "WiFi as a sense — presence, vitals & pose from channel state information. No cameras, no wearables."
purpose: "WiFi sensing → presence, vitals & pose. No cameras."
evidence: "3,128 tests"
scale: "322 ADRs"
synopsis: |
  ESP32 nodes read the radio waves bodies disturb — and turn them into presence,
  breathing & heart rate, falls, sleep staging, 17-keypoint pose.
stack: "Rust · ESP-IDF (ESP32-S3/C6) · Candle/ONNX · PyO3 · TypeScript"
license: "MIT"
commitStats: "1,600+ commits · 322 ADRs · 3,128 tests"
order: 1
links:
  repo: "https://github.com/ruvnet/RuView"
  docs: "https://github.com/ruvnet/RuView/tree/main/docs"
description: |
  Every router already fills a room with radio waves. When people move, breathe, or sit
  still, they disturb those waves in measurable ways. RuView captures the disturbances —
  channel state information — from $9 ESP32 nodes and runs them through a DSP + ML
  pipeline written from scratch in Rust.

  The result is a sensing platform, not an app: 21 smart-home entities per node, a Matter
  bridge, an Apple Home HAP-1.1 bridge, Home Assistant discovery, and a model catalog that
  includes vitals, sleep staging, occupancy estimation, and disaster triage.

  Presence, vitals, and pose — through walls, in the dark, with no cameras and no
  wearables. That removes the two objections that kill every camera-based monitoring
  system: privacy and hardware cost. The pipeline is deterministic by construction — a
  SHA-256 gate makes every experiment reproducible.

  Claims are self-graded: measured where the numbers exist, claimed where they do not
  yet. Retractions are filed in the repo, not hidden.
marginalia:
  - ref: "[01]"
    text: "3,128 tests pass on the determinism gate · MEASURED"
  - ref: "[02]"
    text: "322 ADRs — every architecture decision on record"
  - ref: "[03]"
    text: "82.7% torso-PCK@20 — vs 72.3% MultiFormer · MEASURED"
  - ref: "[04]"
    text: "node cost $9 · no cameras · no cloud required"
  - ref: "[05]"
    text: "some catalog claims remain CLAIMED until measured — self-graded, on record"
architecture:
  - layer: firmware
    text: "ESP32-S3/C6 CSI capture — OTA, NVS provisioning, WASM3 edge, LP-core motion gate · 99.56% ESP-NOW sync measured"
  - layer: models
    text: "RuVector (128-dim contrastive CSI encoder, 82.3% held-out temporal-triplet) · WiFlow pose (82.7% PCK@20) · BFLD privacy layer · MAT triage"
  - layer: inference
    text: "Rust, Candle/ONNX — 4-bit quantized, 8 KB encoder; ~164k embeddings/s on an M4 Pro"
  - layer: integrate
    text: "Home Assistant (21 entities/node) · Matter · Apple Home · MCP tool harness · PyPI wifi-densepose"
measurements:
  - q: "test suite"
    a: "3,128 passing"
    src: "repo · PROOF.md gate"
  - q: "architecture decision records"
    a: "322"
    src: "docs/adr/"
  - q: "WiFlow pose accuracy"
    a: "82.7% PCK@20"
    src: "MM-Fi benchmark vs MultiFormer 72.3%"
  - q: "RuVector contrastive accuracy"
    a: "82.3% triplet"
    src: "held-out temporal triplets"
  - q: "node sync (ESP-NOW mesh)"
    a: "99.56%"
    src: "measured, multi-node testbed"
  - q: "encoder footprint"
    a: "4-bit · 8 KB"
    src: "quantized RuVector"
  - q: "smart-home entities per node"
    a: "21"
    src: "HA-DISCO MQTT"
statusText: "ACTIVE — v3.0.0 (2026-02) · integrations shipping"
---

# RuView

See `research/project-inventory.md` for the evidence chain. Numbers are measured, sourced
in the measurements table above; unmeasured catalog claims are explicitly marked CLAIMED
in the repo's self-grading scheme.