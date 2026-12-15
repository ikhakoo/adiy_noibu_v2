#!/usr/bin/env bash
# One-shot QA: SEO + JSON-LD + Lighthouse + (optional) pixel diff vs wireframe screenshot.
#   qa/run-all.sh <url-or-file> <name>
# <name> is used for the report folder (qa/reports/<name>/) and to find wireframe screenshots:
#   ../shots/<name>.png   (desktop board)  -> build captured at the same viewport and diffed
#   ../shots/M<name>.png  (mobile board)   -> same, at the mobile board size
# Env:
#   WF_PNG=path.png        diff against this PNG instead of ../shots/<name>.png
#   SHOTS_DIR=dir          wireframe screenshot folder (default ../shots relative to qa/)
#   LH_PRESETS="mobile desktop"   Lighthouse presets to run (default: mobile)
#   SKIP="lighthouse diff" skip steps (any of: seo jsonld lighthouse diff)
#   ALLOW_EXTERNAL=1       let local-file renders fetch external hosts (default: blocked, offline)
# Exit code: 0 if no step reported errors, 1 otherwise. Steps never stop the run.
set -u
QA="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET="${1:-}"; NAME="${2:-}"
if [[ -z "$TARGET" || -z "$NAME" ]]; then echo "usage: $0 <url-or-file> <name>" >&2; exit 64; fi
[[ "$TARGET" =~ ^https?:// ]] || TARGET="$(cd "$(dirname "$TARGET")" && pwd)/$(basename "$TARGET")"
OUT="$QA/reports/$NAME"; mkdir -p "$OUT"
SHOTS_DIR="${SHOTS_DIR:-$QA/../shots}"
SKIP="${SKIP:-}"; EXT=(); [[ "${ALLOW_EXTERNAL:-}" == 1 ]] && EXT=(--allow-external)
declare -A RES; FAIL=0
skip() { [[ " $SKIP " == *" $1 "* ]]; }
step() { # step <key> <cmd...>
  local key=$1; shift
  echo; echo "=== $key ==="
  "$@" 2>&1 | tee "$OUT/$key.log"; local rc=${PIPESTATUS[0]}
  RES[$key]=$([[ $rc == 0 ]] && echo ok || echo "FAIL(rc=$rc)"); [[ $rc == 0 ]] || FAIL=1
}
cd "$QA"
skip seo    || step seo    node seo-check.mjs "$TARGET" --json "$OUT/seo.json" "${EXT[@]}"
skip seo    || step seo-mobile node seo-check.mjs "$TARGET" --mobile --json "$OUT/seo-mobile.json" "${EXT[@]}"
skip jsonld || step jsonld node jsonld-check.mjs "$TARGET" --json "$OUT/jsonld.json" "${EXT[@]}"
if ! skip lighthouse; then
  for P in ${LH_PRESETS:-mobile}; do step "lighthouse-$P" node lighthouse.mjs "$TARGET" --name "$NAME-$P" --out-dir "$OUT" --preset "$P" --html; done
fi
if ! skip diff; then
  declare -a PAIRS=()
  if [[ -n "${WF_PNG:-}" ]]; then PAIRS+=("$WF_PNG")
  else for f in "$SHOTS_DIR/$NAME.png" "$SHOTS_DIR/M$NAME.png"; do [[ -f "$f" ]] && PAIRS+=("$f"); done; fi
  if (( ${#PAIRS[@]} == 0 )); then echo; echo "=== diff === skipped (no $SHOTS_DIR/$NAME.png or M$NAME.png; set WF_PNG)"; RES[diff]=skipped; fi
  for WF in "${PAIRS[@]}"; do
    B=$(basename "$WF" .png)
    step "shot-$B" node shot.mjs "$TARGET" "$OUT/build-$B.png" --match "$WF" "${EXT[@]}"
    # a pixel mismatch is information, not a failure: no --fail-above here
    step "diff-$B" node pixel-diff.mjs "$WF" "$OUT/build-$B.png" --out "$OUT/diff-$B.png" --json "$OUT/diff-$B.json"
  done
fi
echo; echo "=== summary: $NAME ($TARGET) -> $OUT ==="
for k in "${!RES[@]}"; do printf '  %-22s %s\n' "$k" "${RES[$k]}"; done | sort
for f in "$OUT"/*.lighthouse.summary.json; do [[ -f "$f" ]] && node -e 'const s=require(process.argv[1]);console.log("  "+require("path").basename(process.argv[1])+": "+Object.entries(s.scores).map(([k,v])=>k+" "+v).join(" | "))' "$f"; done
for f in "$OUT"/diff-*.json; do [[ -f "$f" ]] && node -e 'const s=require(process.argv[1]);console.log("  "+require("path").basename(process.argv[1])+": "+s.mismatchPct+"% mismatch ("+s.sizeA+" vs "+s.sizeB+")")' "$f"; done
exit $FAIL
