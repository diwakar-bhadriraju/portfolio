# Review cycle 1 — synthesis & decisions (design/reviews)

Reviewer: `llava:7b` via Ollama (local, independent). Preferred secondary (Claude Code) unavailable: OAuth session expired; OpenRouter key has $0 balance; OpenCode Go quota exhausted until ~2027-01-08. Re-run with the real reviewer: `REVIEW_CMD="claude -p \"$(cat prompt)\" image" ./review.sh image prompt out`. OCR + pixel checks (tesseract/ImageMagick) ran alongside as ground truth.

## Verdicts per concept

| Concept | Layout health (OCR+pixels) | Independent critique (llava) | My read |
|---|---|---|---|
| A · man(1) | intact, palette exact | nav contrast could be stronger; man-page grammar "interesting and unique"; mono may read gimmicky to some | Strongest identity, cleanest hierarchy. Keep as skeleton. |
| B · workbench | intact | clean hierarchy; LED+metrics "clearly display data"; risks generic dark-dashboard | Metrics columns are a genuine improvement — fold numbers into A's table. LEDs: keep as status color language. |
| C · notebook | intact | serif legible, figure well-integrated; **margin notes too small** (valid); book metaphor "may not fit an engineer portfolio" | Keep margin-note *mechanism* (status per section) on project pages at ≥13px; serif reserved for long-form prose only. |

## Direction selected

**man(1) as the site grammar, instrumented with real numbers, warmed by notebook details on inner pages.**

- Navigation, sectioning, hero, footer: Concept A.
- Project rows: A's tree + B's right-aligned evidence/scale columns (tests · commits/scale), status chip + arrow.
- Inner pages: NAME/DESCRIPTION/ARCHITECTURE/STATUS man-grammar + serif prose + marginalia status notes (≥13px) from C.
- Chips keep the semantic MEASURED/WALL/FROZEN language — the verification-culture motif.

## Accepted changes from review

1. **Nav/interactive contrast up**: interactive muted text `#8C877B` → `#9A9487`; non-interactive faint stays `#55524A`. (A review point; also WCAG-minded.)
2. **Margin notes ≥13px** on project pages, with 1.8 line-height. (C review point.)
3. **Metric columns right-aligned, tabular-ish** (B strength).
4. Filenames/paths remain the navigation language (A).
5. Mobile: single-column, ≤56px masthead, scrollable chip row — designed explicitly, not a CSS afterthought.

## Rejected (with reason)

- Full workbench chrome (panel headers, LED rows) — reads as monitoring tool, not a person.
- Book title page as home (C) — the volume metaphor is a one-time flourish; grammar beats costume.
- Notes/writing section — no writing inventory exists (research/) → replaced by /now.
- Any terminal/typing animation idea — banned by brief; not revisited.

## Evidence

- Renders: `exports/concept-a-man1.png` (2160×2736), `b`, `c`.
- OCR transcripts: c1-*.md + local tool output this session.
- Re-run script: `design/reviews/review.sh`.