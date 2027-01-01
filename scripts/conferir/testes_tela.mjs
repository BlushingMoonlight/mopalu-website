// Roda todos os testes, um por vez. Todo .mjs de scripts/testes/ é um teste: o novo entra sozinho, sem lista; o que eles têm em comum mora em
// scripts/testes/apoio/. Uso: node scripts/conferir/testes_tela.mjs [começo do nome]
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const RAIZ = path.resolve(import.meta.dirname, '../..'), PASTA = path.join(RAIZ, 'scripts/testes'), comeco = process.argv[2] || '';
const testes = fs.readdirSync(PASTA).filter(f => f.endsWith('.mjs') && f.startsWith(comeco)).sort(), falhas = [];
if (!testes.length) { console.error(`nenhum teste em scripts/testes/ começa com "${comeco}"`); process.exit(1); }
for (const f of testes) { console.log(`— ${f}`); if (spawnSync(process.execPath, [path.join(PASTA, f)], {cwd: RAIZ, stdio: 'inherit'}).status !== 0) falhas.push(f); }
if (falhas.length) { console.error(`Falhou: ${falhas.join(', ')}`); process.exit(1); }
console.log(`Tudo certo: ${testes.length} testes.`);
