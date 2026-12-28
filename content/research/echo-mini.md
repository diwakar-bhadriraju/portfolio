---
slug: echo-mini
name: "echo-mini-re/ — firmware reverse engineering"
status: done
tags:
  - label: thumbv7m
    kind: neutral
  - label: hw-verified
    kind: ok
lead: |
  FiiO Echo Mini DAP: map the Rockchip RKnanoC firmware image, then patch it — a one-pole
  bass shelf (α=1/128) spliced into the DSP chain, an EQ-screen toggle at a single byte, and
  a custom boot splash. Verified on hardware: bass audible, clean, no clipping at −12 dB.
findings:
  - k: method
    v: Ghidra import + Capstone disassembly + Unicorn emulation; address model corrected after a probe series was invalidated on record.
  - k: patch size
    v: 42-byte EQ-slot replacement · byte-exact splice with sha256 verification loop.
  - k: overflow discipline
    v: '"|s| ≤ 2²³ before «8 — saturation handled, not assumed."'
  - k: releases
    v: -BASS.IMG / -BYPASS.IMG images, V4X-FINAL artifacts, boot splash frames.
---

# Echo Mini reverse engineering

No VCS in the working dir — evidence is the artifact set + hardware verdicts, which is the
point of the exercise: the proof is on the device, not in the commit log.