#!/usr/bin/env bash
set -euo pipefail
export PORT="${PORT:-3107}" NODE_ENV=development NEVERLOSE_DATA_DIR="${NEVERLOSE_DATA_DIR:-/tmp/neverlose-e2e-state}"
rm -rf "$NEVERLOSE_DATA_DIR"; mkdir -p artifacts
npm start > artifacts/e2e-server.log 2>&1 & PID=$!; trap 'kill $PID 2>/dev/null || true' EXIT
for i in {1..30}; do curl -sf "http://127.0.0.1:$PORT/api/health" >/dev/null && break; sleep 0.3; done
NEVERLOSE_BASE_URL="http://127.0.0.1:$PORT" node scripts/demo-e2e.mjs
