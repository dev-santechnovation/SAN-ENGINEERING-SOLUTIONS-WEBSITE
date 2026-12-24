#!/usr/bin/env bash
# Releases the latest main branch on the server. Run by CI, or by hand: bash deploy/deploy.sh
set -euo pipefail
cd "${APP_DIR:-/var/www/san}"

git fetch origin main
git merge --ff-only origin/main
npm ci
npm run build
pm2 startOrReload ecosystem.config.cjs --update-env
pm2 save

for i in $(seq 1 15); do
  if curl -fsS http://127.0.0.1:3001/api/health; then echo; echo "Deployed $(git rev-parse --short HEAD)"; exit 0; fi
  sleep 2
done
echo "API did not answer after restart. Check: pm2 logs san-api" >&2
exit 1
