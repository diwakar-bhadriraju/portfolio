---
slug: vektor
name: Vektor
dir: vektor
section: "11"
domain: systems
kind: independent
status: frozen
chip: warn
title: "vektor(1)"
tagline: "An offline-first Android survival toolkit — privacy and zero connectivity as the product."
purpose: "Survival app for Android that works with no network at all — privacy-first by design."
evidence: "1 public repo"
scale: "offline-first"
synopsis: |
  A public Kotlin project tagged "Privacy & Offline First" (2026-07). The product decision is
  the engineering decision: every feature justified against the no-connectivity constraint.
stack: "Kotlin · Android · offline-first architecture"
license: "not stated"
commitStats: "public repo · 2026-07"
order: 11
links:
  repo: "https://github.com/diwakar-bhadriraju/Vektor"
  docs: ""
description: |
  Vektor is an Android application for survival contexts, built around two constraints:
  it must work offline, and it must not leak. The repo's own tagline — "Privacy & Offline
  First" — is the spec; no connectivity-dependent feature survives review.

  Smaller and quieter than the flagship projects, included because it is a finished,
  publishable idea with a clear point of view.
marginalia:
  - ref: "[01]"
    text: "privacy and offline are the product, not a feature list"
  - ref: "[02]"
    text: "public repo — the constraint is visible in the commit history"
architecture:
  - layer: app
    text: "Kotlin Android app — offline-first, privacy-first by explicit design decision"
measurements:
  - q: "status"
    a: "frozen — completed idea, not actively maintained"
    src: "inventory 2026-12-28"
  - q: "constraint"
    a: "zero-connectivity operation, privacy-first"
    src: "repo tagline"
statusText: "Frozen. Honest small entry: real repo, clear purpose, no invented metrics."
---
