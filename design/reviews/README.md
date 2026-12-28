# Review provenance — walker.sh design reviews

## What was reviewed, by whom, when

| Cycle | Date | Reviewer | Artifacts reviewed | Output |
|---|---|---|---|---|
| 1 — concepts | 2026-12-28 | `llava:7b` (Ollama, local) + OCR/pixel ground truth | 3 concept renders + brief | `c1-a-man1.md` · `c1-b-workbench.md` · `c1-c-notebook.md` · `c1-synthesis.md` |
| 2 — revisions | 2026-12-29 | `llava:7b` + OCR/pixel | home v2 desktop, home v2 mobile, project page | `c2-home.md` · `c2-home-mobile.md` · `c2-project-page.md` · `c2-synthesis.md` |
| Final — live vs design | 2026-12-29 | `llava:7b` + OCR/palette/browser QA | live screenshots vs frozen exports | `final-live-vs-design.md` · `final-qa.md` |

## Honest limitations (why llava)

The brief's preferred independent reviewer is the machine's secondary LLM (Claude Code,
authenticated). At review time:

- **Claude Code**: OAuth session expired (`claude login` required) — unavailable.
- **OpenRouter credential**: connects, but $0 balance ("Insufficient credits") — unavailable.
- **OpenCode Go vision**: monthly quota exhausted (~resets 2027-01-08) — unavailable.

The only genuinely independent, vision-capable model on this machine was the local
**llava:7b via Ollama** — weak at fine typography but capable of holistic layout critique and
actual (if rough) image analysis. Its specific factual claims were cross-checked against
OCR and pixel sampling before acceptance; hallucinated points (e.g. "stock photos", metric
values) were rejected.

## Re-running with the preferred reviewer

```sh
# after `claude login`:
cd design/reviews
REVIEW_CMD='claude -p "$(cat $1)" $2' ./review.sh <image> <prompt-file> [out.md]
```

Or via Ollama again:

```sh
./review.sh design/exports/home-v2-desktop-preview.png prompt.md out.md
```

## Ground truth used alongside

- `tesseract` OCR on every render and every live screenshot (text/layout parity).
- ImageMagick palette sampling (`#0E0D0B` background exact; amber accent present).
- Band-wise background-coverage comparison (design 91.1% vs live 92.9% — structural parity;
  per-pixel RMSE does not converge across renderers and is not reported as a signal).
- Headless-Chromium functional/vitals/a11y runs (see `final-qa.md`).