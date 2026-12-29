# DESIGN FREEZE — diwakar.sh v1 (2026-12-29, branded walker.sh at freeze)

Status: **FROZEN** — frontend implementation may begin. This gate records that every
pre-implementation condition from the project brief is met.

## Milestone record

- Creative direction selected: **man(1) grammar, instrumented with real numbers** (from 3 rendered
  concepts: man(1) · workbench · notebook).
- Independent review: **2 full cycles** completed with an independent model (llava:7b, local;
  preferred Claude Code unavailable — OAuth expired; note in reviews/README) + OCR/pixel ground
  truth on every render.
- Major issues: none open at freeze. All accepted feedback applied (contrast, marginalia size,
  metric columns).
- Required screens, all rendered and inspected:
  1. Home — desktop (`exports/home-v2-desktop.png`)
  2. Home — mobile (`exports/home-v2-mobile.png`)
  3. Projects listing (`projects-index.png`)
  4. Individual project page (`project-ruview.png` — the specimen all 8 share)
  5. Experience (`experience.png`)
  6. About (`about.png`)
  7. Research & experiments (`research.png`)
  8. Notes → replaced by `/now` (no writing inventory exists — verified in research/)
  9. Contact (`contact.png`)
  10. Navigation (path bar — every render)
  11. Hover/focus states (specified in design-system/README §6)
  12. WebMCP catalogue page (`webmcp.png`) — first-class capability surface
- Design system + tokens: `design/design-system/README.md`, `tokens.css`.
- Native sources preserved: `design/source/*.fig` (10 documents; OpenPencil 0.19.0).
- Authoring sources preserved: `design/authoring/*.html` (editable design source of truth).

## Implementation contracts (from the freeze)

1. Tokens → `src/styles/tokens.css`, byte-equivalent values.
2. Pages: `/` `/projects` `/projects/[slug]` `/research` `/experience` `/about` `/now` `/contact` `/webmcp`.
3. Content lives in `content/` and feeds BOTH pages and WebMCP tools.
4. WebMCP: register exactly the 16 tools documented on `/webmcp` (SecureContext-only,
   graceful degradation, no fake endpoints).
5. All project numbers from `research/project-inventory.md` — measured, not invented.
6. Typefaces self-hosted (Archivo · IBM Plex Mono · IBM Plex Serif).

---

## Revision R2 — 2026-12-29 (user-directed, post-freeze)

**Accent color shift, amber → indigo-violet.** User: "the more the energy the violet it
becomes… something near indigo, telling that I am a high energy high frequency guy" —
grounded in the blackbody radiation scale (red → amber → white → blue → violet; violet is
the highest-frequency visible light).

- `--accent` `#E0A83C` → `#8C66FF` (electric indigo-violet, hue ≈ 255°); `--accent-dim`
  `#B98A2F` → `#714FD1`. Contrast on `--bg`: 5.2:1 (AA text) — down from 8.3:1, still passing.
- Touched surfaces (checker + pixel-verified after rebuild): tokens.css, favicon.svg, og.svg,
  design-system tokens (README + css); status colors (ok/fail) intentionally unchanged —
  semantic greens/reds stay semantic.
- The OpenPencil `.fig` sources retain the amber baseline; R2 is a token-level change and the
  next OpenPencil round should sync the accent in the documents.

---


## Revision R4 — 2026-12-29 (user-directed, post-freeze)

**Brand domain shift: walker.sh → diwakar.sh** (walker.sh not registered — user: "walker.sh is
kinda not available, can we shift to diwakar.sh").

- `handle`/`site` → `diwakar`/`diwakar.sh`: masthead, pathbar brand, footer `diwakar.sh(1)`,
  hero-id `DIWAKAR(1)`, page titles, man NAME, favicon (`d.`), og mark, WebMCP titles,
  `SITE_URL` default → `https://diwakar.sh` (still env-configurable), sitemap/robots.
- **Pseudonym scrubbed** (user, same session: the "walker" alias is a pseudo name and must not
  appear): identity rows, author lines, commitStats notes, source comments, README — zero
  occurrences outside this historical revision record.
- OpenPencil renders show `WALKER(1)`; the change is a content/token-level find-replace, not
  a composition change — next OpenPencil round syncs the name.

## Revision R3 — 2026-12-29 (user-directed polish batch, commit 9a940f4)

**Interaction + composition polish**, five items the user approved ("do all the five"):

- Spectral strip: 3px blue→indigo→violet blackbody gradient under the hero (the
  "more energy, more violet" motif, static, aria-hidden).
- Home project tree grouped by domain (SENSING / SIMULATION / LEARNING / SYSTEMS),
  hairline group headers — 14 rows stay, present as content statement.
- `::selection` indigo wash + thin themed scrollbar.
- Nowbar `short` field (schema + payload) — no more prose-splitting truncation.
- Pathbar active-section marker (2px accent underline via `a.on::after`).

---

## Revision R5 — 2026-12-29 (user-directed, post-freeze)

**Light mode + privacy scrubs + mobile nav fix.**

- **Light theme** (user: "light mode too! not too bright or entirely white"): warm
  paper `#F2EFE8`, darkened ink, indigo accent `#6A4FD0` (4.97:1 light contrast),
  spectra stops per theme; system-preference default + persisted `LIGHT`/`DARK`
  toggle (localStorage `theme`); `color-scheme` + `theme-color` follow the theme.
- **Hero personal location removed** (user: "remove my location as hyderabad … not
  the job or education ones" — later clarified jobs keep their cities): profile
  `location` dropped from schema/payload + hero; Sdaemon (Pune), Sphere Global
  (Hyderabad) and Aviators (VIT Chennai) locations retained.
- **Wide-window measure** (R5.1): `--maxw` 1160 → 1280/1420 at ≥1360/1680 viewports
  (user: "compressed to middle" on a ~1580 CSS px window).
- **Light hairline contrast** (R5.2): `--border`/`--border-strong` darkened for
  light mode so row separators read; mobile pathbar nav now wraps instead of
  overflowing (`overflow-x: auto` → wrap at ≤767px).
- Dead `.res*` mobile rules pruned (R1 removed the research strip).
- OpenPencil `.fig` sources retain the dark amber baseline; R5 is token/content-level.

---

## Risks carried into implementation

- Browser WebMCP support is nascent — feature-detect, never assume.
- Domain (diwakar.sh) remains configurable — single env var (`SITE_URL`).

---

## Revision R6 — 2026-12-29 (user-directed, post-freeze)

**RuView removed from the catalog** (user: "remove ruview from my portfolio, it was a fork
of other project"). The earlier checkpoint had treated it as owned (ruvnet identity); the
owner's explicit direction supersedes that.

- Deleted `content/projects/ruview.md`; removed its row from `/now`, the papers listing,
  profile links (`github_ruview`, huggingface), and contact channels; prospectra cross-ref,
  tool example, README, DEPLOYMENT updated. Home tree and WebMCP payload now carry 13
  projects. Research docs retain the historical record.
- Repo: the site history is force-pushed to the old `portfolio` repo per the owner's
  direction (old "dumb" portfolio hard-reset; backup mirror preserved locally).

---

## Revision R7 — 2026-12-29 (user-directed improvement brief)

**Content, positioning, log, notebooks, WebMCP, responsive hardening.** No redesign:
every addition reuses frozen components (Sec, tree-row, chip, pagehead) and tokens.

- Content corrections: the stale "Eight builds" copy (projects index) is now an
  auto-count (`{projects.length}`); /about's empty `base` row removed earlier (R6);
  hero personal location stays removed per user direction; `of 08` case-study labels
  → `of {projects.length}`.
- Positioning: home gains an EXPERIENCE section (Sec 02, compact tree rows) with
  Sdaemon first; employment stays visually distinct from the project catalog.
- Projects: `kind` field (independent | research | experiment | production) added to
  schema, content and WebMCP payload; home tree groups by kind; /projects filters by
  kind; expandable TECHNICAL DECISIONS / LIMITATIONS &amp; LESSONS sections (native
  `<details>`) on projects with documented facts only; status chips unchanged.
- Activity log: `/log` + `content/activity` collection (10 real entries, ISO dates,
  tags), auto-rendered; WebMCP `list_activity`.
- Notebooks: `/notebooks` + markdown article layout (tables, code, blockquotes —
  `.nb` prose) with 2 real notebooks (ORBiS conservation, ANIMA walls) written only
  from verified facts; project pages auto-link their notebook.
- WebMCP: 16 → 18 tools (`list_activity`, `list_notebooks`); filter/search support
  `kind`; /webmcp gains capabilities + error-handling sections; payload carries
  `activity` + `notebooks`.
- Responsive: fixed a pre-existing tablet overflow (fixed tree columns
  220+410+170+170 exceeded sub-1100px containers) and a mobile `.sc` nowrap overflow;
  verified zero horizontal overflow at 431/768/900/1440.
- Docs: README/DEPLOYMENT/WEBMCP tool counts → 18; DEPLOYMENT post-deploy checks
  updated. PWA evaluated and skipped: fully static site, zero runtime deps — a
  service worker adds offline caching with no real win at this size.
- OpenPencil note: all additions are frozen-component assemblies; the `.fig` sources
  do not yet show the experience section, kind groups or the new pages — next OpenPencil
  round syncs them.

---

## Revision R1 — 2026-12-29 (user-directed, post-freeze)

Supersedes the home composition only, on explicit user direction ("showcase my projects,
not research papers"):

- Home: the research strip (frozen home-v2 render) is replaced by a one-line **field notes**
  strip under the project tree; `/research` leaves the pathbar (footer + field-notes links
  keep the route reachable).
- Catalog grows **8 → 14**: skynet + echo-mini move from research to projects; Vektor,
  VoiceBot, Prospectra, TimeMachine re-included (superseding the checkpoint exclusion).
  TimeMachine's corpus stays private and unlinked (z-lib risk).
- All rendered elements are frozen components (tree rows, chips, nowbar, section markers) —
  composition change only; the visual system is untouched. The frozen `home-v2-desktop.fig`
  remains the visual baseline; if the composition is reworked again, do it in OpenPencil
  first.