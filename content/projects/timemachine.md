---
slug: timemachine
name: TimeMachine
dir: timemachine
section: "14"
domain: learning
status: frozen
chip: warn
title: "timemachine(1)"
tagline: "Semantic time travel over a private book corpus — answers that carry their source and their era."
purpose: "Query a private local book corpus semantically — retrieval that respects provenance over popularity."
evidence: "local corpus"
scale: "RAG pipeline"
synopsis: |
  A RAG pipeline over a private ebook corpus with a web UI: ask a question, get the passages
  that best answer it, each answer carrying its source and era. The interesting engineering
  is the retrieval semantics — questions phrased as "what did people think about X in Y"
  resolve to era-appropriate sources.
stack: "Python · embeddings · vector search · web UI"
license: "not stated"
commitStats: "local repo · two committer identities (Diwakar + walker)"
order: 14
links:
  repo: ""
  docs: ""
description: |
  TimeMachine treats a book collection as a body of knowledge distributed across time.
  Instead of a single "best answer", retrieval is era-aware: the same question about
  governance, physics, or machine learning returns the sources of the era you ask about.

  The corpus is private and stays private; the engineering — chunking, embeddings, retrieval
  with provenance, the web UI — is what this entry documents.
marginalia:
  - ref: "[01]"
    text: "era-aware retrieval — answers carry their source and era"
  - ref: "[02]"
    text: "provenance over popularity: every answer traceable to its passage"
  - ref: "[03]"
    text: "corpus is private — the engineering is what is shared"
architecture:
  - layer: corpus
    text: "private local ebook corpus — never published"
  - layer: retrieval
    text: "embeddings · vector search · era-aware ranking"
  - layer: ui
    text: "web UI over the retrieval layer"
measurements:
  - q: "status"
    a: "frozen — engineering documented, corpus private"
    src: "inventory 2026-12-28"
  - q: "retrieval principle"
    a: "provenance + era over popularity"
    src: "project design notes"
statusText: "Frozen. The engineering is the deliverable; the corpus is private and unlinked."
---
