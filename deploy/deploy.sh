#!/usr/bin/env bash
# Releases the latest main branch on the server. Run by CI, or by hand: bash deploy/deploy.sh
set -euo pipefail
cd "${APP_DIR:-/var/www/san}"

git fetch origin main
git merge --ff-only origin/main
docker compose up -d --build --wait
docker compose exec -T nginx nginx -s reload
docker image prune -f
echo "Deployed $(git rev-parse --short HEAD)"
