# Final QA report — walker.sh v1 (2026-12-29)

Everything below was actually run this session against the built site (`dist/`, served
locally). Raw transcripts in the session history; artifacts in `design/screenshots/`.

## Functional (browser-driven, headless Chromium)

| Check | Result |
|---|---|
| Routes `/` `/projects/` `/projects/[8 slugs]` `/research/` `/experience/` `/about/` `/now/` `/contact/` `/webmcp/` `/webmcp-content.json` | all HTTP 200 |
| `/webmcp-content.json` payload | 16 tools · 8 projects · 4 research · profile `walker` ✓ schema-validated at build |
| WebMCP registration (spec-conformant stub manager) | **16/16 registered**, `waitForToolsUntil` resolved, no pending errors |
| WebMCP execution | `get_project`(ruview) ✓ · `get_project_architecture`(anima) ✓ · `get_project_measurements`(orbis, 6 rows) ✓ · `search_projects`("wifi"→ruview) ✓ · `filter_projects`(sensing→ruview) ✓ · `get_now`(4 items) ✓ · `list_papers`(1) ✓ |
| WebMCP validation | unknown slug → rejected with choices · missing slug → rejected · bad domain → rejected with valid list ✓ |
| WebMCP graceful fallback | real Chromium exposes no `toolManager` → zero errors, site unchanged ✓ (no fake endpoint) |
| Project filter UI | 8 → sensing 1 → all 8 ✓ |
| Keyboard | focus + Enter on a tree row navigates to the project page ✓ |
| Mobile | 390×844: no horizontal overflow, stacked rows ✓ |

## Visual (design freeze vs live)

- OCR parity per page: home (pathbar, WALKER(1), masthead, lede, chips, man block, 8 project
  rows), ruview case study, mobile home — content and order match the frozen renders.
- Palette: background sampled `srgba(14,13,11)` = `#0E0D0B` both renderers; amber accent
  present in hero zone.
- Structure: full-band background coverage 91.1% (design) vs 92.9% (live) — layout parity;
  per-pixel RMSE does not converge across renderers (OpenPencil vs Chromium text rasterization)
  and is not a regression signal.
- Independent reviewer (llava:7b, local): "layout and spacing mostly preserved … no broken
  elements"; no actionable regressions. Limitation: preferred secondary (Claude Code) had an
  expired OAuth session — re-run with `review.sh` after `claude login`.

## Accessibility

Skip link ✓ · `main`/`nav[aria-label]`/`footer` landmarks ✓ · single `h1` per page ✓ ·
focus outline visible on interactive rows ✓ · `prefers-reduced-motion` honored (CSS + emulated
test) ✓ · contrast (token math): ink 13.6:1 · muted 7.0:1 · accent 8.3:1 · status colors ≥4.5:1
✓ · no images requiring alt text on content pages (favicon/OG are metadata).

## Performance / SEO

- Core Web Vitals (local, headless Chromium): **LCP 80ms · FCP 80ms · CLS 0 · TTFB 1ms · 0 long tasks**.
- Bundle: total dist 1.1 MB incl. fonts; JS 88 KB raw (one script, zod-boundary check);
  CSS 38 KB; self-hosted woff2 (variable Archivo 38 KB) — no third-party requests.
- SEO: per-page title/description/canonical/OG, `robots.txt`, sitemap-index (site URL from
  `SITE_URL`, default https://walker.sh), semantic headings, JSON-LD-ready content model.

## Known limitations (honest)

- WebMCP native support not present in the test Chromium build — registration verified via a
  spec-conformant stub, not a shipping browser agent.
- LinkedIn read was blocked (HTTP 999); employment copy stays at resume level.
- ORBiS/TGP/GATE-Isekai/AeroForge have no public repos — pages carry no repo links rather
  than invented ones.