#!/bin/sh
# Junta tudo em assets/cenas.js, com o three e o esbuild do package.json. Antes: npm ci. A última linha guarda a impressão digital do código de
# cenas/, que o verificar_site.mjs confere. Uso: sh cenas/ferramentas/montar.sh
set -e; cd "$(dirname "$0")/../.."
node_modules/.bin/esbuild cenas/principal.js --bundle --minify --format=iife --target=es2020 --outfile=assets/cenas.js --legal-comments=eof --log-level=warning
echo "//# cenas $(node --input-type=module -e "import {digital} from './scripts/montar/cenas.mjs'; console.log(digital())")" >> assets/cenas.js
gzip -9c assets/cenas.js | wc -c
