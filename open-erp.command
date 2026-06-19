#!/bin/zsh

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
PORT="5173"
URL="http://localhost:${PORT}/"
LOG_FILE="/tmp/factory-erp-server.log"

cd "$PROJECT_DIR" || exit 1

if ! /usr/bin/curl -fsS "$URL" >/dev/null 2>&1; then
  /usr/bin/python3 -m http.server "$PORT" >"$LOG_FILE" 2>&1 &
  sleep 1
fi

/usr/bin/open "$URL"
