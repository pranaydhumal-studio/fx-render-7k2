#!/bin/sh
# One-command local QC:        ./tools/qc/run-qc.sh <video> [min-score]
# QC + auto-fix + re-QC:       ./tools/qc/run-qc.sh --fix <video> [min-score]
# --fix writes <video>-fixed.mp4 + fix-report.json, exit 0 only if final PASS.
DIR="$(cd "$(dirname "$0")" && pwd)"
if [ "$1" = "--fix" ]; then
  VIDEO="${2:?usage: run-qc.sh --fix <video> [min-score]}"
  MIN="${3:-90}"
  exec python3 "$DIR/fix.py" "$VIDEO" --min-score "$MIN"
fi
VIDEO="${1:?usage: run-qc.sh <video> [min-score]}"
MIN="${2:-90}"
exec python3 "$DIR/qc.py" "$VIDEO" --min-score "$MIN" --out qc-report.json
