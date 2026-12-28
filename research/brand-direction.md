# Brand direction — walker.sh (Phase 2)

Creative direction for the personal engineering website. This document is the contract for the OpenPencil designs. The independent reviewer will evaluate against this + the research files.

## Positioning

**walker.sh = the digital home of an independent engineer who builds systems from the silicon up and measures everything he claims.**

The evidence base (research/) shows a consistent engineering persona:

1. **Builds the layer beneath the abstraction** — boot sectors, spiking networks, spectral dycores, firmware patches, CSI DSP.
2. **Verification culture** — pre-registered experiments, SHA-256 determinism gates, retractions-as-evidence, adversarial evaluations, "measured, not claimed" (anima walls, ORBiS living record, RuView PROOF.md, TGP 1,898/1,898 checks).
3. **End-to-end systems** — hardware → firmware → DSP/ML → backend → UI (RuView spans all).
4. **Agent-first workflow** — AI agents as co-engineers; several repos carry agent-authored commits. Radically honest about it.
5. **Open research attitude** — publishes white papers, keeps failure ledgers.

One sentence: *"Systems engineer. Builds sensing, simulation, and learning systems from the physics up — and publishes the measurements, including the failures."*

## Naming

- Brand: **walker.sh** (working domain; a UNIX-adjacent handle — `walker`, the forager; configurable via env).
- Identity: **"Diwakar 'walker' Bhadriraju"** — walker as the public handle, legal name in /about + contact (user-selected).

## Design direction — Unix editorial brutalism

A sophisticated combination of:
- a man page's information grammar (NAME / SYNOPSIS / DESCRIPTION / STATUS / SEE ALSO),
- Swiss poster typography (one dominant grotesque display face, huge, tight),
- a technical instrument's restraint (hairline rules, monospace metadata, no ornament),
- a research paper's honesty artifacts (status chips: MEASURED / WALL / RETRACTED).

### Guardrails (hard)

| Avoid | Because |
|---|---|
| Fake terminal emulators, typing animations, blinking cursors, `$` prompts | The most tired AI-portfolio trope; the brief bans it. The man-page *grammar* stays, terminal *cosplay* dies. |
| Purple/blue AI gradients, glassmorphism, floating blobs | Banned by brief. |
| Emoji, l33t, "sudo" jokes | Cheapens the credibility the content earns. |
| Stock photos | Banned. Real project artifacts (diagrams, screenshots, benchmark tables) only. |
| Rounded-corner SaaS cards | Use sharp edges, hairlines, and rules instead. |
| Hero that says "Hi, I'm a passionate developer" | The hero is a systems statement with real data, never a greeting. |

### Color (intent; exact tokens in design system)

- **Amber phosphor on warm charcoal** — reference: DEC VT220 amber monochrome, not green-on-black hacker cliché.
  - bg `#0E0D0B` (near-black, warm), surface `#151310`, border `#2A2722`, ink `#E8E4DC` (warm paper), muted `#8C877B`, faint `#55524A`.
  - accent `#E0A83C` (amber), amber-dim `#B98A2F`.
  - Semantic status (sparse): `MEASURED` green `#7FB069`, `WALL/FAIL/EXCLUDED` red `#D4574F`, `IN-PROGRESS` amber.
- No gradients. One accent + semantic status color only.

### Typography

- **Display: Archivo** (600–900, tight tracking, often UPPERCASE for labels) — Swiss grotesque energy, distinct from the Inter/Space-Grotesk default.
- **Text & metadata: IBM Plex Mono** (400/500/600/700) — the man-page voice; body copy can be mono at comfortable sizes (14–16px) for the technical-spec feel, with generous line-height.
- Self-hosted via @fontsource. No external font CDNs.

### Layout grammar

- **Path-based navigation**: `~/` `~/projects` `~/about` `~/research` `~/now` — breadcrumb-style nav. Footer line ends every page, man-page style: `walker.sh(1) · Last build 2026-12-28 · CC BY-NC 4.0`.
- **Hero**: giant display `walker.sh` + one-sentence position line + a REAL filesystem tree of `~/projects/` with true metadata (commits, tests, status chips). The tree is the portfolio summary — data, not adjectives.
- **Status chips** in every project header: `MEASURED · 3128 tests`, `WALL · fitness ceiling measured`, `RETRACTED · see ledger`, `IN PROGRESS`. These carry the verification-culture brand.
- **Hairline rules** (1px borders) as structure; generous whitespace; 12-col grid, 8px spacing baseline.
- Diagrammable moments: project pages get real architecture diagrams (SVG), benchmark tables (not charts for charts' sake).

### Interaction intent

- Underline-reveal links, row hover that expands metadata, project filters as "domain" chips, page transitions as instant (no fluff). `prefers-reduced-motion` respected. No scroll-jacking, no parallax.

## The three concepts (to render in OpenPencil)

1. **man(1) — Unix Editorial.** Man-page document grammar throughout; hero rule line; margins like a typeset spec; the most austere. Navigation = path bar. 
2. **workbench — Systems Workbench.** Instrument-panel density: split panes, telemetry-style headers, metric callouts, blueprint grid, diagrams as heroes. More chrome, more color pairs (amber + status), denser rhythm.
3. **notebook — Research Notebook.** Tufte-style: paper columns, serif editorial body (IBM Plex Serif), margin notes carrying file:line citations, numbered figure captions; warmer, calmer, more memoir. The honest-failure content's best home.

All three share: dark-first, amber accent, mono metadata, status chips, path nav, real data. They differ in *grammar* (document vs instrument vs memoir).

## Evaluation criteria (used for selection + review)

Distinctiveness · authenticity (does it feel like THIS engineer, not a template) · information hierarchy · readability · mobile potential · long-term maintainability (content updates) · how well it carries the WebMCP story (the /webmcp tools page must not feel bolted on).

## Selection plan

Render all three → self-inspect → submit to independent reviewer (Claude Code, the machine's authenticated secondary LLM) with the brief + research + renders → ≥2 revision cycles → combine the best elements if a hybrid clearly wins → freeze.

## What the site must feel like at the end

Not a portfolio-with-a-terminal-theme. A carefully typeset engineering home: the homepage reads like the opening of a well-kept notebook, the projects read like man pages with honest status fields, and the whole thing is fast, keyboard-navigable, and quietly unforgettable.