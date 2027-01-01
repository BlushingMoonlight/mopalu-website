// Monta o site em _site/: uma página por idioma, a partir do modelo/pagina.mjs e dos idiomas/*.json, mais o mapa do site, a 404 e as licenças.
// Uso: node scripts/montar/montar.mjs
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {inflateRawSync} from 'node:zlib';
import config from '../../config.js';
import {pagina, perdido} from '../../modelo/pagina.mjs';
export const RAIZ = path.resolve(import.meta.dirname, '../..'), SAIDA = path.join(RAIZ, '_site');
export const LINGUAS = [['en', 'en', 'en_US'], ['pt', 'pt-BR', 'pt_BR'], ['es', 'es', 'es_ES'], ['fr', 'fr', 'fr_FR'], ['de', 'de', 'de_DE'], ['it', 'it', 'it_IT'], ['nl', 'nl', 'nl_NL'], ['pl', 'pl', 'pl_PL']];
// Nada em linha, nada de fora e nenhum quadro.
const CSP = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'";
const ler = f => fs.readFileSync(path.join(RAIZ, f)), json = f => JSON.parse(ler(f)), existe = f => fs.existsSync(path.join(RAIZ, f));

/** A versão, o tamanho e o SHA-256 do aplicativo. A versão do nome precisa ser a de dentro do arquivo. */
export function aplicativo() {
  const b = ler(config.apk), versao = config.apk.match(/(\d+\.\d+\.\d+)\.apk$/)?.[1];
  if (!versao) throw new Error('o nome do APK precisa terminar com a versão');
  // acha o AndroidManifest.xml pelo índice do zip e procura a versão nele
  let i = b.length - 22; while (b.readUInt32LE(i) !== 0x06054b50) i--;
  let p = b.readUInt32LE(i + 16), dentro = null;
  for (let n = b.readUInt16LE(i + 10); n--;) {
    const nome = b.toString('utf8', p + 46, p + 46 + b.readUInt16LE(p + 28));
    if (nome === 'AndroidManifest.xml') { const o = b.readUInt32LE(p + 42), ini = o + 30 + b.readUInt16LE(o + 26) + b.readUInt16LE(o + 28), d = b.subarray(ini, ini + b.readUInt32LE(p + 20)); dentro = b.readUInt16LE(p + 10) ? inflateRawSync(d) : d; }
    p += 46 + b.readUInt16LE(p + 28) + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  if (!dentro || !(dentro.includes(Buffer.from(versao, 'utf16le')) || dentro.includes(versao))) throw new Error(`o APK não é da versão ${versao}`);
  return {arquivo: config.apk, versao, bytes: b.length, sha: createHash('sha256').update(b).digest('hex')};
}

// palavra de uma letra e número não ficam no fim da linha: o espaço depois deles não quebra ("à noite", "w domu", "1 hora")
const junta = v => typeof v === 'string' ? v.replace(/(?<=^|[\s(])(\p{L}|\d+) (?=\S)/gu, '$1\u00a0') : Array.isArray(v) ? v.map(junta) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, junta(x)])) : v;

export function montar() {
  fs.rmSync(SAIDA, {recursive: true, force: true}); fs.mkdirSync(SAIDA);
  for (const d of ['assets', 'baixar']) fs.cpSync(path.join(RAIZ, d), path.join(SAIDA, d), {recursive: true});
  const apk = aplicativo(), jogo = json('idiomas/do-jogo.json'), marca = createHash('sha256').update(ler('assets/site.css')).update(ler('assets/site.js')).digest('hex').slice(0, 8);
  // A imagem fixa de cada cena: a do assets/fixas/, quando existe; se não, a do protótipo.
  const RESERVA = {cidade: 'dia', dia: 'noite'};
  const fixa = cena => Object.fromEntries(['largo', 'alto'].map(q => [q, existe(`assets/fixas/${cena}-${q}.webp`) ? `assets/fixas/${cena}-${q}.webp` : `assets/arte/${RESERVA[cena]}-${q}.webp`]));
  const largura = f => { const b = ler(f), k = b.indexOf('VP8L'); return 1 + (b.readUInt32LE(k + 9) & 0x3fff); };
  const medida = f => { const b = ler(f); if (b.toString('latin1', 12, 16) !== 'VP8X') throw new Error(`${f}: esperava uma imagem com transparência`); return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]; };
  const linguas = LINGUAS.map(([id, lang, og]) => ({id, lang, og, t: junta(json(`idiomas/${id}.json`)), pasta: id === 'en' ? '' : `${id}/`})).map(l => ({...l, nome: l.t.nome}));
  const comum = {...config, csp: CSP, marca, linguas, fixa, tem: cena => ['largo', 'alto'].every(q => existe(`assets/fixas/${cena}-${q}.webp`)), aparelho: medida('assets/fixas/aparelho.webp'), cenas: existe('assets/cenas.js') ? 'assets/cenas.js' : '', nomes: jogo.ordem.map(m => m.n), vitrine: [0, 1, 2].map(i => largura(`assets/arte/vitrine-${i}.webp`))};
  for (const l of linguas) {
    const tamanho = new Intl.NumberFormat(l.lang, {maximumFractionDigits: 1, minimumFractionDigits: 1}).format(apk.bytes / 1e6) + ' MB';
    fs.mkdirSync(path.join(SAIDA, l.pasta), {recursive: true});
    fs.writeFileSync(path.join(SAIDA, l.pasta, 'index.html'), pagina({t: l.t, j: jogo[l.id], c: {...comum, ...l, apk: {...apk, tamanho}, raiz: l.pasta ? '../' : './'}}));
  }
  // A 404 aparece em qualquer profundidade: só ela usa o caminho inteiro, tirado do config.js.
  fs.writeFileSync(path.join(SAIDA, '404.html'), perdido({linguas, c: {...comum, raiz: new URL(config.site).pathname}}));
  fs.writeFileSync(path.join(SAIDA, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${linguas.map(l => `<url><loc>${config.site}${l.pasta}</loc>${linguas.map(k => `<xhtml:link rel="alternate" hreflang="${k.lang}" href="${config.site}${k.pasta}"/>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(SAIDA, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${config.site}sitemap.xml\n`);
  const lic = ['LICENCAS/three.txt', 'assets/fontes/OFL-figtree.txt', 'assets/fontes/OFL-grandstander.txt'];
  fs.writeFileSync(path.join(SAIDA, 'licencas.txt'), lic.map(f => `===== ${path.basename(f, '.txt')} =====\n\n${ler(f)}`).join('\n\n'));
  fs.writeFileSync(path.join(SAIDA, '.nojekyll'), '');
  return {linguas, apk};
}
if (process.argv[1] === import.meta.filename) { const {linguas, apk} = montar(); console.log(`_site/ pronto: ${linguas.length} idiomas, aplicativo ${apk.versao}.`); }
