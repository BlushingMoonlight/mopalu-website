// Guarda o que a busca e a prévia de compartilhamento leem em cada página (título, descrição, canonical, idiomas, robots, Open Graph, dados
// estruturados e títulos h1 a h3) e recusa a mudança sem querer. O verificar_site.mjs roda junto.
// Uso: node scripts/conferir/seo.mjs (confere) ou node scripts/conferir/seo.mjs --gravar (a mudança é de propósito: diga no resumo do PR)
import fs from 'node:fs';
import path from 'node:path';
import {montar, RAIZ, SAIDA} from '../montar/montar.mjs';
const REFERENCIA = path.join(RAIZ, 'scripts/dados/seo_referencia.json');
const tags = (h, r) => [...h.matchAll(r)].map(m => m[0].replace(/\s+/g, ' '));
function ler(f) {
  const h = fs.readFileSync(path.join(SAIDA, f), 'utf8');
  return {
    titulo: h.match(/<title>([^<]*)/)?.[1] ?? null,
    metas: tags(h, /<meta (?:name="(?:description|robots|twitter:[^"]+)"|property="og:[^"]+")[^>]*>/g),
    enderecos: tags(h, /<link rel="(?:canonical|alternate)"[^>]*>/g),
    estruturados: [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1].trim()),
    titulos: [...h.matchAll(/<(h[1-3])\b[^>]*>([\s\S]*?)<\/\1>/g)].map(m => `${m[1]}: ${m[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()}`),
  };
}
// O site já tem de estar montado em _site/.
export function paginas() { return Object.fromEntries(fs.readdirSync(SAIDA, {recursive: true}).map(f => String(f).split(path.sep).join('/')).filter(f => f.endsWith('.html')).sort().map(f => [f, ler(f)])); }
export function conferirSeo() {
  const agora = paginas(), antes = JSON.parse(fs.readFileSync(REFERENCIA, 'utf8')), erros = [];
  for (const f of new Set([...Object.keys(antes), ...Object.keys(agora)])) {
    if (!agora[f] || !antes[f]) { erros.push(`${f}: ${agora[f] ? 'página nova, fora da referência' : 'a página sumiu'} do SEO`); continue; }
    for (const k of Object.keys(agora[f])) if (JSON.stringify(agora[f][k]) !== JSON.stringify(antes[f][k])) erros.push(`${f}: mudou o SEO (${k}); se é de propósito, rode o seo.mjs --gravar`);
  }
  return erros;
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  montar();
  if (process.argv.includes('--gravar')) { fs.writeFileSync(REFERENCIA, JSON.stringify(paginas(), null, 1) + '\n'); console.log('Referência gravada.'); }
  else { const erros = conferirSeo(); if (erros.length) { console.error(`- ${erros.join('\n- ')}`); process.exit(1); } console.log(`SEO igual à referência: ${Object.keys(paginas()).length} páginas.`); }
}
