#!/bin/sh
# bundles the layout generator and the previewer. Needs esbuild and three in $WEB (npm i esbuild three)
H=$(cd "$(dirname "$0")" && pwd); WEB=${WEB:-/home/claude/web}; cp "$H"/web/*.js "$H"/web/gen.mjs "$WEB"/ && cd "$WEB" && npx esbuild viewer.js --bundle --minify --format=iife --outfile=viewer.min.js --log-level=error && npx esbuild gen.mjs --bundle --minify --platform=node --format=esm --outfile="$H/tool/gen.mjs" --log-level=error
