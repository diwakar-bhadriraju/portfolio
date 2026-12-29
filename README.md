# diwakar.sh

Personal engineering website — a man-page-grammar portfolio with WebMCP as a first-class
capability. Working domain **diwakar.sh** (configurable via `SITE_URL`; the repo lives in
`diwakar.sh`).

> Independent systems engineer. I build sensing, simulation and learning systems from the
> physics up — and I publish the measurements, including the failures.

## Stack

- **Astro 7** (static output, TypeScript, content collections from `content/`)
- **Vanilla CSS** with the frozen design tokens (`design/design-system/README.md`)
- **zod** at the WebMCP payload boundary
- Fonts self-hosted via @fontsource (Archivo Variable · IBM Plex Mono · IBM Plex Serif)

## Quickstart

```sh
bun install
bun run dev        # http://localhost:4321
bun run build      # → dist/
bun run preview    # serve the build
SITE_URL=https://diwakar.sh bun run build   # override the canonical domain
```

Requires Node ≥ 22 / bun (astro 7). No API keys, no runtime services.

## Project layout

```
content/            ← the single source of truth (profile · projects · research · now · experience)
  profile/profile.md
  projects/{orbis,anima,tgp,gate-isekai,aeroforge,cratey,kiss-os}.md
  research/{skynet,echo-mini,papers,mom6}.md
  now/now.md   experience/experience.md
  activity/*.md   notebooks/*.md
design/             ← OpenPencil design source (native .fig) + exports + review history
  source/  exports/  design-system/  reviews/  authoring/  screenshots/
research/           ← verified identity + project inventory + content gaps (Phase 1 evidence)
docs/               ← design-freeze, IA, deployment, webmcp
src/
  layouts/Base.astro     12 pages · path nav · SEO head · webmcp client
  pages/                 /  /projects/  /projects/[slug]  /research  /experience
                         /about  /now  /log  /contact  /notebooks  /webmcp  + /webmcp-content.json
  lib/content.ts         collection helpers
  lib/tools.ts           the 16 WebMCP tool definitions (single source)
  lib/payload-schema.ts  shared zod wire contract
  lib/payload.ts         build-time payload assembly
  scripts/webmcp.ts      client registration (graceful no-op without support)
```

The website UI and the WebMCP tools consume the **same** `content/` files: pages render
from the collections, the tools read `/webmcp-content.json` generated from them in the
build. No duplicated profile/project data anywhere.

## WebMCP

- 18 read-only tools: identity (7) · projects (7) · research (4).
- Registered client-side via `window.toolManager.registerTool` per
  [webmachinelearning.github.io/webmcp](https://webmachinelearning.github.io/webmcp/).
- SecureContext-only: works on HTTPS/localhost; feature-detected — browsers without
  support simply never register and the site is unchanged (no fake endpoints).
- Inputs are validated per call; unknown slugs/domains reject with actionable messages
  listing the choices.
- See `docs/WEBMCP.md` and the site's `/webmcp` page.

## Deployment

Static output (`dist/`) — any static host (Nginx, Cloudflare Pages, GitHub Pages, S3).
Set `SITE_URL` at build time for canonical/OG URLs. See `docs/DEPLOYMENT.md`.

## Environment

| Variable | Default | Purpose |
|---|---|---|
| `SITE_URL` | `https://diwakar.sh` | canonical domain for sitemap/SEO/OG |

Nothing else is read from the environment — no secrets in this repo.

## Editing content

Edit the markdown in `content/`; frontmatter is validated against `src/content.config.ts`
at build time (typos fail the build — that is intentional). `content/now/now.md` is the
versioned source of the `/now` page ("the honest version of this page: git log of
content/now/").

## Design provenance

Design was produced, reviewed (two independent cycles) and frozen in OpenPencil before
any implementation — see `docs/design-freeze.md` and `design/reviews/`. The frontend is an
implementation of that freeze; creative changes belong back in the design documents first.

## Honesty rules (enforced by the content)

- Every project number has a source (`measurements[].src`); numbers come from
  `research/project-inventory.md`.
- Status chips are drawn from content; anima is `frozen` (its walls are the finding),
  kiss-os is `seed`.
- ReChord / kicad-mcp / MOM6 are not presented as authored work (see
  `research/project-inventory.md`); MOM6 carries an explicit clone+build label.
- RuView was removed from the catalog on 2026-12-29 at the owner's direction (a fork of
  ruvnet/RuView, not authored work).

## License

Content and site design © 2026 Diwakar Bhadriraju. Code MIT — see LICENSE.