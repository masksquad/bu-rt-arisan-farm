#!/usr/bin/env bash
# Refresh this farm package from ~/workspace/animated-shorts.
# Copies: all of src/, data files of EVERY episode registered in
# src/Root.tsx (ep1 ep1long ep2 ep4 ep5 ep6 ep7 ep8 ep9 — the bundler
# resolves all of them), package.json/lock, public/ep9 + public/fonts
# binaries as *.b64 (split >20MB into parts), ci-assets.sha256, MANIFEST.txt
# from an actual find listing. Never copies the project's remotion.config.ts
# (farm config guards the local browser pin with fs.existsSync).
set -euo pipefail
PKG="$(cd "$(dirname "$0")/.." && pwd)"
PROJ="$HOME/workspace/animated-shorts"
cd "$PKG"
rm -rf src episodes public
mkdir -p src episodes public/ep9 public/fonts
cp -r "$PROJ/src/." src/
cp "$PROJ/package.json" "$PROJ/package-lock.json" "$PROJ/tsconfig.json" .
for ep in ep1 ep1long ep2 ep4 ep5 ep6 ep7 ep8 ep9; do
  mkdir -p "episodes/$ep"
  find "$PROJ/episodes/$ep" -maxdepth 1 -type f \( -name '*.json' -o -name '*.md' -o -name '*.txt' \) \
    -exec cp {} "episodes/$ep/" \;
done
# binary assets -> base64 (upload channel is UTF-8 only), split oversized
: > ci-assets.sha256
for f in "$PROJ/public/ep9/mix.wav" "$PROJ/public/ep9/voice.wav" \
         "$PROJ/public/fonts/Montserrat-800.ttf" "$PROJ/public/fonts/Montserrat-900.ttf"; do
  rel="${f#$PROJ/}"
  mkdir -p "$(dirname "$rel")"
  base64 -w 76 "$f" > "$rel.b64"
  if [ "$(stat -c%s "$rel.b64")" -gt 20000000 ]; then
    split -b 18M -d -a 2 "$rel.b64" "$rel.b64.part-"
    rm "$rel.b64"
  fi
  (cd "$PROJ" && sha256sum "$rel") >> ci-assets.sha256
done
sort -k2 ci-assets.sha256 -o ci-assets.sha256
find . -type f -not -path './node_modules/*' -not -name MANIFEST.txt -printf '%s\t%p\n' | sed 's|\t\./|\t|' | sort -t$'\t' -k2 > MANIFEST.txt
echo "synced: $(wc -l < MANIFEST.txt) files, $(du -sh . | cut -f1)"
cat MANIFEST.txt
