---
slug: tgp
name: TGP
dir: tgp
section: "04"
domain: learning
kind: independent
status: done
chip: ok
title: "tgp(1)"
tagline: "Judgment support that refuses to decide for you — evidence-bounded by contract."
purpose: "Judgment support — evidence-bounded, never recommends."
evidence: "1,898/1,898 checks"
scale: "30,246 claims"
synopsis: |
  A personal judgment-support system: it takes a situation (text, image, audio, video) and
  produces typed, provenance-preserving analysis — what's shown, evidence, options,
  consequences, unknowns — while the user stays the decision-maker.
stack: "Python 3.12 · FastAPI · SvelteKit 3/Svelte 5 · SQLite · optional Ollama (explicit degradation)"
license: "Apache-2.0"
commitStats: "64 commits · 320+ tests · 1,898/1,898 adversarial checks"
order: 4
links:
  repo: ""
  docs: ""
description: |
  TGP operationalizes an epistemic-safety philosophy into enforceable contracts — no
  recommendations, no scores, no ranking, no mind-reading; every output ends USER_REQUIRED.
  That's not decoration: the code refuses to produce a recommendation.

  The corpus is lawful by construction: 30,246 claims across 99 works, public domain + OER +
  CC-BY only, ingested through adapters with a manifest and ledger — no unauthorized fetching.
  Retrieval is hybrid (BM25 + adaptive track + Laya routing) with published recall: R@5 .472,
  MRR .500, and a measured false-sufficiency rate of zero.

  The system was adversarially evaluated: 156 scenarios · 1,898/1,898 checks · 0 failures,
  plus a multimodal end-to-end pass (35 scenarios / 245 checks). Architecture and invariants
  are documented in an 18 KB whitepaper and an evidence model.
marginalia:
  - ref: "[01]"
    text: "recommendations: 0 — non-directive by contract, not by taste"
  - ref: "[02]"
    text: "adversarial eval: 1,898/1,898 checks pass · MEASURED"
  - ref: "[03]"
    text: "30,246 claims · 99 works · lawful corpus only"
  - ref: "[04]"
    text: "false-sufficiency: 0 · MEASURED"
  - ref: "[05]"
    text: "320+ tests · 18 KB whitepaper · evidence model"
architecture:
  - layer: acquire
    text: "lawful corpus: manifest, ledger, adapters — public domain / OER / CC-BY only"
  - layer: knowledge
    text: "claims, concept resolution, contradiction adjudication, claim graph"
  - layer: reasoning
    text: "evidence-bounded, configurable providers · sufficiency.py (false-sufficiency = 0)"
  - layer: decision
    text: "non-directive DecisionModel · consent-gated memory · multimodal intake (vision/audio)"
measurements:
  - q: "adversarial checks"
    a: "1,898/1,898"
    src: "156 scenarios · 0 failures"
  - q: "multimodal e2e"
    a: "245/245"
    src: "35 scenarios"
  - q: "claims in corpus"
    a: "30,246"
    src: "99 works, lawful sources"
  - q: "BM25 recall"
    a: "R@5 .472"
    src: "bm25_claim eval"
  - q: "reciprocal rank"
    a: "MRR .500"
    src: "retrieval eval"
  - q: "false sufficiency"
    a: "0"
    src: "sufficiency.py, measured"
statusText: "DONE — complete architecture; no further versions planned"
---

# TGP

Sole author (64 commits, two-day build). Local-only — no public repo; the site presents the
system design and measurements without a link.