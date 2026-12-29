---
slug: kiss-os
name: KISS OS
dir: kiss-os
section: "08"
domain: systems
kind: experiment
status: seed
chip: fail
title: "kiss-os(1)"
tagline: "An operating system from scratch — 512 useful bytes at a time."
purpose: "Operating system from scratch — boot sector, minimal FS."
evidence: "512 B MBR"
scale: "asm"
synopsis: |
  KISS OS: a hand-written 512-byte x86 boot sector (Assembly) that boots under QEMU, with a
  minimal filesystem implementation in C next on the list. The slow, honest way.
stack: "x86 Assembly · C · QEMU · GDB"
license: "GPL-3.0"
commitStats: "boot sector: 512 B · 2 public repos"
order: 8
links:
  repo: "https://github.com/diwakar-bhadriraju/custom-bootloader"
  docs: "https://github.com/diwakar-bhadriraju/custom-fs"
description: |
  KISS OS started as a 512-byte boot sector written by hand in Assembly — the classic MBR
  boot sequence, debugged under QEMU with GDB. The filesystem skeleton follows in C.

  This is a seed, not a product: no kernel, no scheduler, no drivers yet. It is here because
  the record is the point — a low-level counterweight to the machine-learning work, and a
  reminder that the layer beneath the abstraction is always the interesting one.
marginalia:
  - ref: "[01]"
    text: "512-byte MBR — hand-written, QEMU-verified"
  - ref: "[02]"
    text: "minimal FS in C — skeleton stage"
  - ref: "[03]"
    text: "status: SEED — shown because the record is the point"
architecture:
  - layer: boot
    text: "bootloader.asm (569 B) → boot.bin (512 B) — BIOS boot sequence, memory init"
  - layer: fs
    text: "custom-fs: minimal filesystem implementation in C (skeleton)"
  - layer: debug
    text: "QEMU + GDB for low-level system visibility"
measurements:
  - q: "boot sector"
    a: "512 B"
    src: "boot.bin"
  - q: "source"
    a: "569 B asm"
    src: "bootloader.asm"
  - q: "filesystem"
    a: "skeleton"
    src: "custom-fs (C)"
decisions:
  - "512-byte boot sector first: constraints before convenience — a two-stage boot keeps the first sector loadable anywhere."
limitations:
  - "QEMU-verified only; no real-hardware boot yet."
  - "Filesystem stage is a minimal skeleton."
statusText: "SEED — boot sector boots; filesystem in progress"
---

# KISS OS

Starter-stage, public. Included as an honest in-progress item; the page marks it SEED so
nobody mistakes scope for depth.