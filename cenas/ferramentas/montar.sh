#!/bin/sh
# Junta tudo em assets/cenas.js. Precisa do three@0.188 e do esbuild numa pasta node_modules (MODULOS).
cd "$(dirname "$0")/.." && M=${MODULOS:-node_modules} && NODE_PATH=$M "$M/.bin/esbuild" principal.js --bundle --minify --format=iife --target=es2020 --outfile=../assets/cenas.js --legal-comments=eof --log-level=warning && gzip -9c ../assets/cenas.js | wc -c
