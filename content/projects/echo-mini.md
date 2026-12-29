---
slug: echo-mini
name: Echo Mini RE
dir: echo-mini-re
section: "10"
domain: systems
kind: experiment
status: active
chip: ok
title: "echo-mini-re(1)"
tagline: "A FiiO DAP's firmware, mapped and modified — 42-byte EQ patch, verified on hardware."
purpose: "Reverse-engineer the FiiO Echo Mini firmware and patch it — bass shelf in the DSP chain, toggle at a byte, custom splash."
evidence: "3 images"
scale: "42 B patch"
synopsis: |
  Ghidra import, Capstone disassembly, Unicorn emulation. Corrected address model after a
  probe series was invalidated on record. The result: a one-pole bass shelf (α=1/128) spliced
  into the RKnanoC DSP chain, an EQ-screen toggle at a single byte, a custom boot splash —
  and the proof, on the device: audible, clean, no clipping at −12 dB.
stack: "thumbv7m · Ghidra · Capstone · Unicorn · sha256 verification"
license: "not stated"
commitStats: "no VCS — artifact set + hardware verdicts are the evidence"
order: 10
links:
  repo: ""
  docs: ""
description: |
  No VCS lives in the working directory, which is the point: the evidence is the artifact set
  (‑BASS.IMG / ‑BYPASS.IMG, V4X-FINAL, boot splash frames) and the hardware verdicts.

  The patch discipline is the story: |s| ≤ 2²³ before «8 — saturation handled, not assumed.
  A 42-byte EQ-slot replacement with a byte-exact splice and a sha256 verification loop.
  Every probe series is documented, including the one that was invalidated on record.
marginalia:
  - ref: "[01]"
    text: "one-pole bass shelf — α = 1/128, spliced into the DSP chain"
  - ref: "[02]"
    text: "EQ-screen toggle: one byte"
  - ref: "[03]"
    text: "|s| ≤ 2²³ before «8 — saturation handled, not assumed"
  - ref: "[04]"
    text: "hardware verdict: audible, clean, no clipping at −12 dB"
architecture:
  - layer: mapping
    text: "Ghidra import · Rockchip RKnanoC firmware image · address model corrected on record"
  - layer: tooling
    text: "Capstone disassembly · Unicorn emulation for probe validation"
  - layer: patch
    text: "42-byte EQ-slot replacement · byte-exact splice · sha256 verification loop"
measurements:
  - q: "patch size"
    a: "42 bytes (EQ slot replacement)"
    src: "artifact diff, echo-mini working dir"
  - q: "Bass shelf coefficient"
    a: "α = 1/128, one-pole"
    src: "patch source, echo-mini working dir"
  - q: "hardware verification"
    a: "audible bass, clean, no clipping at −12 dB"
    src: "on-device listening test, verified"
  - q: "releases"
    a: "-BASS.IMG / -BYPASS.IMG · V4X-FINAL · boot-splash frames"
    src: "artifact set"
statusText: "Active. Closed-loop example of the site's rule: the proof lives on the device, not in the commit log."
---
