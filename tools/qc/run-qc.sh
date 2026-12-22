#!/bin/sh
# One-command local QC: ./tools/qc/run-qc.sh <video> [min-score]
set -e
VIDEO="${1:?usage: run-qc.sh <video> [min-score]}"
MIN="${2:-90}"
DIR="$(cd "$(dirname "$0")" && pwd)"
exec python3 "$DIR/qc.py" "$VIDEO" --min-score "$MIN" --out qc-report.json
