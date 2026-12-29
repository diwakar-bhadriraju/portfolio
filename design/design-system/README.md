# diwakar.sh — Design System (frozen 2026-12-29)

Direction: **man(1) grammar, instrumented with real numbers** — Unix editorial brutalism.
Source of truth: `design/source/*.fig` (native OpenPencil) + `design/authoring/*.html` (the
editable authoring sources produce them). Implementation must consume these tokens and specs;
no creative decisions left to the frontend.

## 1. Colors

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#0E0D0B` | page background (warm near-black) |
| `--surface` | `#151310` | row hover, table headers, panels |
| `--surface-2` | `#1A1814` | nested active states (rare) |
| `--border` | `#2A2722` | hairlines, row separators |
| `--border-strong` | `#3A362E` | chips (inactive), code blocks, panels |
| `--ink` | `#E8E4DC` | primary text (warm paper) |
| `--muted` | `#9A9487` | secondary text — interactive targets (≥4.5:1 on bg) |
| `--faint` | `#55524A` | metadata, non-interactive (decorative only) |
| `--accent` | `#8C66FF` | electric indigo-violet (R2): links on hover, `.sh`, section nos, keys — highest-frequency visible light, 
| `--accent-dim` | `#714FD1` | dimmed accent: borders, secondary highlights |
| `--ok` | `#7FB069` | MEASURED / active / verified chips |
| `--warn` | `#E0A83C` (R2) | frozen / paused status — the lower-energy end of the scale |
| `--fail` | `#D4574F` | WALL / falsified / seed chips |

Rules: no gradients anywhere. Accent is amber; green/red are semantic status only, kept sparse.
Text on accent must be `--bg`; accent on bg must be ≥ `--accent`.

## 2. Typography

Self-hosted: Archivo (display), IBM Plex Mono (text/meta), IBM Plex Serif (long-form prose only).

| Role | Face / weight | Size / line-height | Tracking |
|---|---|---|---|
| Masthead (home) | Archivo 900 | 124px / 0.95 | −0.04em |
| Page title | Archivo 900 | 64px / 1.0 | −0.03em |
| Section title | Archivo 800 | 34px / 1 | −0.02em |
| Role/chapter title | Archivo 800 | 26px / 1 | −0.01em |
| Body mono | Plex Mono 400 | 14px / 1.65 | 0 |
| Prose serif | Plex Serif 400/600 | 16.5px / 1.8 | 0 |
| Meta | Plex Mono 500/600 | 11–13px / 1.55 | +0.06–0.14em caps |
| Chips | Plex Mono 600 | 11px / 1 | +0.1em caps |

Uppercase + letterspacing is a structure signal (labels, keys), never body text.

## 3. Spacing & layout

- 8px grid. Gutters: 64px (desktop canvas 1440), 20px (mobile 390).
- Content column `1312px` = 1440 − 2×64. Table rows: 62–64px high.
- Path bar 56px; footer 68px; section paddings 36–44px top.
- Rules: 1px `--border`; `4px double` border reserved for the concept-B motif — not in the final.

## 4. Breakpoints & responsive behavior

| Width | Behavior |
|---|---|
| ≥1024 | desktop: side-by-side hero, 6-column instrument rows, marginalia column |
| 768–1023 | tablet: hero stacks, table keeps 3 columns, margin notes below body |
| <768 | mobile (`home-v2-mobile.fig`): 2-line header, masthead 56px, rows wrap (name+chip / desc / metrics), chips scroll, man block stacks |

Mobile is a designed artifact, not a shrink: row = stacked block with inline metrics.

## 5. Components

- **pathbar** — `~ / diwakar.sh / <path>`; current section in ink, parent in mono muted; amber for diwakar.sh root; right slot: build meta.
- **chip** — states: neutral, `.ok` (measured/active), `.warn` (frozen/in-progress), `.fail` (wall/seed).
- **sec** — number + title + hairline + optional "→" link.
- **tree rows** (projects) — NAME | PURPOSE | EVIDENCE (right-aligned number) | SCALE (right-aligned, amber numeral) | STATUS chip | →; hover: surface bg + amber arrow.
- **man block** — KEY (amber, caps) / value rows; the identity header on home and project pages.
- **marginalia** — right column, `[n]` amber refs, ≥13px text, 1.8 lh; carries measurements and status.
- **measurements table** — QUANTITY | VALUE | SOURCE; value column ink-semibold.
- **status strip / prevnext / footer** — as rendered.

## 6. Motion & interaction

- Hover: background lift (surface), underline reveal, amber arrow shift. Duration ≤160ms, `cubic-bezier(0.2,0.7,0.3,1)`.
- `prefers-reduced-motion`: all transitions off.
- Focus: visible 1px amber outline; keyboard order = DOM order.
- No scroll-jacking, no parallax, no entrance choreography.

## 7. Content rules

- Every project number must be true (see `research/project-inventory.md`); status chips come from the content source, not the design.
- webmcp page lists exactly the tools the site registers; never more.
- Path strings on pages (`~/projects` etc.) are copy — they are the navigation language.

## 8. Files

- Tokens: `design/design-system/tokens.css` (canonical) · export to CSS vars in `src/styles/tokens.css` at implementation.
- Renders: `design/exports/*.png` (1.5×; 2× mobile) · sources: `design/source/*.fig` · authoring: `design/authoring/*.html`.
- Reviews: `design/reviews/c1-*.md`, `c2-*.md` + `review.sh` runner.