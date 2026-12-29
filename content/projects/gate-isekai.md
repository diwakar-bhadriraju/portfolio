---
slug: gate-isekai
name: GATE-Isekai
dir: gate-isekai
section: "05"
domain: learning
kind: independent
status: done
chip: ok
title: "gate-isekai(1)"
tagline: "An exam-prep RPG where learning is the power system."
purpose: "Exam-prep RPG — learning is the power system."
evidence: "7,107 questions"
scale: "3,891 concepts"
synopsis: |
  A single-player isekai RPG that is genuinely an adaptive GATE CSE 2027 exam-preparation
  system: the deterministic core chooses what to study, grades every answer, tracks mastery,
  and unlocks world content — the endgame is a real 65-question, 100-mark, 180-minute GATE
  simulation under official marking rules.
stack: "Python 3.12 · FastAPI · React 19 · Vite 7 · NetworkX · BM25 + dense retrieval"
license: "MIT"
commitStats: "54 commits (STAGE 0→20) · 3,891 concepts · 7,107 questions · 49 quests"
order: 5
links:
  repo: ""
  docs: ""
description: |
  GATE-Isekai reimagines exam preparation as a world with a power system: learning mechanics
  ARE the game mechanics. A real-textbook corpus and an ingested question bank feed a
  knowledge graph; retrieval is frozen (BM25 ∪ dense all-MiniLM-L6-v2 → BGE rerank); and a
  deterministic authority decides truth — the hierarchy of authority is explicit.

  Machine learning occupies a bounded role: classical ML (LR/IRT/BKT) runs a shadow registry
  with autopilot, and nothing is ever promoted without audit — the 'ML honesty' stage report
  is part of the record. A local LLM tutor explains and chats, but never decides.

  Scale: 3,891 concepts · 7,107 questions · 49 quests · 14 regions / 49 territories /
  57 locations · 3 official-rule blueprints. Persistence is append-only JSONL event sourcing;
  the 20-stage build is documented stage by stage, including the BKT posterior bug fix and
  the dummy-BGE retraction.
marginalia:
  - ref: "[01]"
    text: "7,107 questions · 3,891 concepts · 49 quests — all ingest-counted"
  - ref: "[02]"
    text: "ML never promoted without audit — shadow registry by contract"
  - ref: "[03]"
    text: "endgame: real GATE-2027 rules, 65q/100m/180min"
  - ref: "[04]"
    text: "retrieval frozen: BM25 ∪ MiniLM-L6-v2 → BGE rerank"
  - ref: "[05]"
    text: "event-sourced JSONL — every answer an audit trail"
architecture:
  - layer: corpus
    text: "real textbooks + GATEOverflow bank → knowledge graph (NetworkX)"
  - layer: engines
    text: "deterministic Learning · Question · Exam · Quest · World · RPG engines — decisions stay deterministic"
  - layer: ml
    text: "LR/IRT/BKT shadow registry, autopilot, never promoted · LLM tutor explains only"
  - layer: transport
    text: "FastAPI · append-only JSONL events · React 19 client · Vitest + Playwright E2E"
measurements:
  - q: "concepts"
    a: "3,891"
    src: "corpus graph"
  - q: "questions"
    a: "7,107"
    src: "ingested bank"
  - q: "quests / territories"
    a: "49 / 49"
    src: "world content"
  - q: "stages"
    a: "STAGE 0→20"
    src: "docs/stage reports"
  - q: "e2e + unit suites"
    a: "full green"
    src: "Vitest + Playwright"
statusText: "DONE — complete at STAGE 20; content frozen"
---

# GATE-Isekai

Sole author (54 commits). Local-only. The 'ML honesty' stage report and the corruption-
recovery commits are part of the story the site tells.