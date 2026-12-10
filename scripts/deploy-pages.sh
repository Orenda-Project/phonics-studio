#!/bin/sh
# Build and push dist/ to the gh-pages branch (GitHub Pages: "Deploy from a branch" -> gh-pages / root).
# Needs only normal push rights, no workflow scope. Run from the repo root: sh scripts/deploy-pages.sh
set -e
cd "$(dirname "$0")/.."
npm run build
# Guard: rc/ may hold only the shipped comparison sets (human-*, jugnu-*). Anything else is a licensing mistake.
# Strict: only flat files named human-*.mp3 or jugnu-*.mp3, plus the index.json that lists them (no subfolders, dotfiles or other types).
BAD=$(find dist/rc -mindepth 1 | sed 's|^dist/rc/||' | grep -vE '^((human|jugnu)-[A-Za-z0-9_-]+\.mp3|index\.json)$' || true)
[ -z "$BAD" ] || { echo "Refusing to deploy, unexpected files in dist/rc:"; echo "$BAD"; exit 1; }
REMOTE=$(git remote get-url origin)
D=$(mktemp -d)
cp -r dist/. "$D"/
touch "$D/.nojekyll"
cd "$D"
git init -q
git checkout -q -b gh-pages
git add -- assets index.html favicon.svg voices sentences rc .nojekyll
git commit -q -m "deploy $(date +%F_%H%M)"
git push -q -f "$REMOTE" gh-pages
cd - >/dev/null && rm -rf "$D"
echo "deployed gh-pages"
