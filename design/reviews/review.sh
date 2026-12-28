#!/usr/bin/env bash
# walker.sh design review runner.
# Independent reviewer: Ollama llava:7b (local vision model) by default.
# Preferred secondary (Claude Code) currently unavailable: OAuth expired;
# OpenRouter key has $0 balance; OpenCode Go quota exhausted until ~2027-01-08.
# Re-run any review with the real reviewer by exporting REVIEW_CMD.
set -euo pipefail
IMG="${1:?usage: review.sh <image> <prompt-file> [out-file]}"
PROMPT="$(cat "${2:?usage: review.sh <image> <prompt-file> [out-file]}")"
OUT="${3:-$(basename "${IMG%.*}")-review.md}"
: "${REVIEW_MODEL:=llava:7b}"

if [ -n "${REVIEW_CMD:-}" ]; then
  # shellcheck disable=SC2086
  eval "$REVIEW_CMD" > "$OUT"
else
  ollama run "$REVIEW_MODEL" "You are an independent design reviewer. Evaluate the attached image honestly and critically. ${PROMPT}" "$IMG" > "$OUT" 2>/dev/null || {
    # ollama CLI image support varies; fall back to API
    B64=$(base64 -w0 "$IMG")
    curl -s http://localhost:11434/api/generate -d "{\"model\":\"$REVIEW_MODEL\",\"prompt\":\"You are an independent design reviewer. Evaluate the attached image honestly and critically. ${PROMPT}\",\"images\":[\"$B64\"]}" | jq -r '.response' > "$OUT"
  }
fi
echo "→ $OUT ($(wc -c < "$OUT") bytes)"