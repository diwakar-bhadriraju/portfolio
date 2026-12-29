# Experience — verified research (Phase 1)

Source: resume PDF (Diwakar_Bhadriraju_Resume.pdf, diwakar.sh root). Cross-referenced against project evidence. Unverified items flagged.

## Employment

### SDE 1 — Sdaemon Infotech Pvt. Ltd (Pune, on-site, full-time) · 10/2026 – Present
*[source: LinkedIn screenshots provided by user 2026-12-29; "5 mos" tenure at capture. NOT on the 2026-12-28 resume — resume predates this role.]*

- Solution Engineering: business requirements → technical architectures → tailored solutions.
- AI & Agentic Systems: LLM-powered applications, agentic workflows, tool orchestration, intelligent automation.
- Systems Integration: third-party platforms/APIs/services — explicitly including **MCP-based integrations** (nice tie-in with walker.sh's WebMCP surface).
- Platform Engineering: e-commerce ecosystems, primarily Shopify and WooCommerce.
- Deployment & Infrastructure: app infra, DevOps workflows, deployment, production troubleshooting.
- End-to-End Ownership: requirements → architecture → implementation → integration → deployment → iteration.

### AI & Systems Engineer Intern — Sphere Global (Hyderabad) · 11/2025 – 07/2026
*[per resume; internship ongoing/finished per resume timeline — resume claims through 07/2026; treat end date as resume-stated]*

- Agentic AI workflow (LangChain/LangGraph): runtime log analysis → root-cause investigation → code-context retrieval → proposed fixes → Jira tickets → PR-ready code. (Overlaps with his agent-heavy tooling culture; no repo evidence — enterprise code, not public.)
- CV pipelines: multi-camera vehicle detection/tracking/classification for industrial yard monitoring.
- Monocular vehicle localization: GPS coordinates from camera imagery, reducing sensing-hardware dependence.
- Camera calibration, photogrammetry, geometric vision (OpenCV): depth, scene reconstruction, cross-camera alignment.
- Deep-learning vehicle damage detection/verification, precision-over-recall emphasis.
- FastAPI backends + PyDeck geospatial visualization for live monitoring.
- Feature-matching/stitching benchmark for panoramic reconstruction.
- SolidWorks + Blender camera-placement design, mechanical assemblies, product-engineering review assets.

### Aerodynamics Lead — Team Aviators International, VIT Chennai · 10/2023 – 10/2024
- Led 10-member aerospace/embedded team; design/test/documentation coordination; introduced structured workflows; mentored juniors in simulation, debugging, problem-solving. Consistent with AeroForge simulation interest. No repo evidence.

## Education

**VIT Chennai — B.Tech CSE (spl. Cyber Physical Systems), 07/2021 – 07/2025, 8.63 CGPA** — resume.

## Certifications (resume-stated, not independently verified)

- Microsoft Certified: Azure Administrator Associate
- AWS Certified Cloud Practitioner

## Awards (resume-stated, not independently verified)

- **Best Paper Award** — "SQL Query Optimizer using Reinforcement Learning for Low-Power Devices", CDAC, 01/2025. (Matches his embedded + RL interests.)
- **2nd Place** — GKN Aerospace Drone Development Challenge, 11/2023 (embedded flight-control system).

## Engineering-story cross-references (verified)

| Resume claim | Local/GitHub evidence |
|---|---|
| Custom x86 bootloader (asm + C, QEMU/GDB) | custom-bootloader repo (512 B boot sector, Assembly); custom-fs (C skeleton) — honest scale: starter |
| Deno Voice Bot, local LLM | VoiceBot repo (Deno + OpenAI API, 2026-07) — accurate; newer local voice-assistant is Python/FastAPI (whisper.cpp + Indic-Parler) |
| Avian species detection, edge deployment | Not found in local inventory `[INFERENCE: college-era project, unpublishable]` |
| Vektor — offline-first Android survival app | Vektor repo (Kotlin, "Privacy & Offline First", 2026-07) — accurate |
| LLM tools, langchain, RAG, agentic AI | TGP, Prospectra, GATE-Isekai, Sphere workflow — accurate |
| Computer vision depth | RuView (pose/vitals), AeroForge (sim), Sphere CV work — accurate |
| llama.cpp | RuView, voice-assistant — accurate |
| Azure/AWS cloud | resume-only `[not verified]` |

## Tone guidance for /experience

- Lead with Sdaemon (current, live role), then Sphere (enterprise work), then Aviators (leadership), then education.
- Certifications/awards: fine to list once resume-stated; do not over-engineer them.
- Do not claim the CDAC paper or GKN award as repository evidence — they are resume claims.
- Sdaemon is forward-deployed/AI-integration work: frame as shipping, not research — matches the site's measured-vs-claimed voice.