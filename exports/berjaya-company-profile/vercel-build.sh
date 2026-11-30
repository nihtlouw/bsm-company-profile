#!/usr/bin/env sh
set -eu

ROOT_DIR="$(CDPATH= cd -- "$(dirname -- "$0")/../.." && pwd)"

if [ ! -d "$ROOT_DIR/node_modules" ]; then
  npm --prefix "$ROOT_DIR" ci --include=dev --no-audit --no-fund
fi

npm --prefix "$ROOT_DIR" run build

rm -rf .vercel
cp -a "$ROOT_DIR/.vercel" .vercel
