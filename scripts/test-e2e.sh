#!/usr/bin/env bash
# Run Playwright E2E tests against an isolated Docker stack.
# Usage from the frontend directory: npm run test:e2e

set -euo pipefail

cd "$(dirname "$0")/.."

export FRONTEND_PORT=8081
export BACKEND_PORT=8082
export POSTGRES_PORT=5433
export PLAYWRIGHT_BASE_URL="http://127.0.0.1:${FRONTEND_PORT}"
export PLAYWRIGHT_HTML_OPEN=never

e2e_compose() {
  docker compose -p "issuetracker-e2e-$$" --env-file .env.example "$@"
}

# Clean up E2E environment when script exits
trap "e2e_compose down -v" EXIT

# Start E2E environment
e2e_compose up --build --wait --wait-timeout 90

echo
echo "Waiting for backend to be ready..."
curl --fail --silent --output /dev/null \
  --write-out "%{onerror}%{stderr}Backend readiness check failed: %{errormsg}\n" \
  --max-time 5 --retry 20 --retry-delay 2 --retry-all-errors \
  "$PLAYWRIGHT_BASE_URL/api/auth/me"

(cd frontend && npx playwright test "$@")
