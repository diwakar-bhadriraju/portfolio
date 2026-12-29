# Project inventory — verified research (Phase 1)

Evidence methods: local git reflogs/remotes, GitHub public API, README + source inspection by scout agents (2026-12-28). Ownership verdict per project: **OWN** (sole author, verified identity), **OWN-local** (sole author, no remote), **MIXED** (aliases), **CONTRIB** (other's repo), **CLONE** (no commits).

## Selected for the portfolio

| Project | Verdict | Stack | Status | Angle | Value |
|---|---|---|---|---|---|
| **RuView** | OWN (user-confirmed; ruvnet/rUv) | Rust (~40 crates), ESP-IDF C, PyO3, TS, WASM | Active/beta | **Flagship** — WiFi→spatial intelligence: CSI from $9 ESP32 nodes; presence/vitals/fall/sleep/pose sensing; 322 ADRs; 3,128 tests; SHA-256 determinism gate; SOTA WiFlow pose 82.7% PCK@20 vs MultiFormer 72.3%; 105-cog edge catalog; HA/Apple/Google/Alexa/Matter bridges | 5 |

> **Superseded 2026-12-29 (R6).** The owner directed RuView's removal from the public
> catalog: "it was a fork of other project". The local checkout is a shallow 1-commit
> clone of `ruvnet/RuView`, whose remote history is authored by `rUv`; the earlier
> ownership assumption is retracted. This row is retained as the historical research
> record only.
| **anima** | OWN (public, ⭐1) | Rust (5 crates) | Frozen v0.1.0 | Spiking LIF foraging organism, no hand-designed internals; white paper; **measured walls** (internal-band saturation; fitness ceiling ~137.6) | 5 |
| **ORBiS** | OWN-local (alias `ORBiS <orbis@orbis.dev>`, 255 commits) | Julia core, Python diag, Rust viz | Active (M8 on roadmap) | Greenfield Earth-system model: own spectral dycore, conservation to 1e-14, 31 retractions in living record, EKP calibration, TCRE 2.419, 14 ADRs; laptop-first | 5 |
| **TGP** | OWN (64 commits) | Python/FastAPI + SvelteKit | Complete/frozen | Judgment-support system: provenance-preserving, non-directive (never recommends); 30,246 claims / 99 works; adversarial eval 1,898/1,898 checks pass, 320+ tests | 5 |
| **GATE-Isekai** | OWN (56 commits) | Python/FastAPI + React 19/Vite | Complete (STAGE20) | Exam-prep RPG: learning as power system; 3,891 concepts, 7,107 questions, 49 quests; deterministic-core + honest ML (nothing auto-promoted); event-sourced JSONL | 5 |
| **cratey** | OWN (public, 17 commits) | Rust (relm4/GTK4) | Active | Native AppImage manager for Linux: drag-drop import, .desktop integration, GitHub Releases updates, synthesized icons — never executes AppImages | 4 |
| **AeroForge** | OWN (5 commits, agent-assisted) | Python/NumPy/FastAPI + Three.js | Complete | 6-DOF quadrotor sim: from-scratch physics → IMU/GPS/baro sensors → EKF/UKF/PID/NMPC → RL hover policy; ~4 cm RMSE; 136 tests | 4 |

## Research / experiments section

| Project | Verdict | Stack | Status | Angle | Value |
|---|---|---|---|---|---|
| **skynet** | OWN | Design+evidence log (anima) | Phase B done | ANIMA evolution campaign: dead-genome credit, basin archives, falsified hypotheses (metabolic "breakthrough" withdrawn), md5 gates | 5 |
| **Snowsky ECHO Mini** | OWN-local (no VCS) | thumbv7m asm, Unicorn, Ghidra | Active | Reverse-engineered FiiO DAP firmware: modified DSP chain — hardware-verified bass mod (audible, clean, no clipping), custom boot splash, 42-byte EQ patch, run-addr model | 4.5 |
| **VoiceBot → voice-assistant** | OWN | Deno (2026, public) → Python/FastAPI whisper.cpp + Indic-Parler (local, paused) | Paused | Local-first voice assistant; CPU-first design (1650 4GB w/ broken driver); barge-in state machine; 26 tests. *Excluded from public site per user* | — |
| **custom-bootloader / custom-fs** | OWN (public, tiny) | x86 asm / C | Starter | KISS OS: hand-written 512-byte boot sector; minimal FS skeleton. "In-progress OS-from-scratch" item | 2 |

## Studied / used / not portfolio items

- MOM6 + MOM6-examples — NOAA clones, zero commits; built locally for ORBiS ocean validation (mention as context inside ORBiS story only).
- ReChord — Bruno Moraga's firmware (Diwakar: 7 contrib commits). Exclude.
- kicad-mcp — blwfish's MCP server (fork). Tooling mention in /now or tools list only.
- Prospectra, TimeMachine, Vektor — **excluded from public site per user checkpoint** (personal job tool / z-lib corpus / thin). Keep in research files for context.
  - TimeMachine note: two committer identities (`Diwakar` + `walker <walker@local>`); corpus books sourced from z-lib — copyright risk was the exclusion driver.

## Pattern worth surfacing on the site

Across anima/ORBiS/skynet/TGP/GATE-Isekai there's a consistent **verification culture**: pre-registration, determinism gates, retractions-as-evidence, adversarial evaluation, "never invent" citation rules. That is the site's honest differentiator — present it as a design motif ("measured, not claimed") without bragging.