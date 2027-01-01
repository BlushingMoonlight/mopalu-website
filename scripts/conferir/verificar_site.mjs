// A conferência leve, em todo PR. Monta o site e confere: os idiomas com as mesmas chaves, os links, nada de fora, nada em linha, os nomes proibidos, o nome
// do dono, os números que podem aparecer, os endereços só no config.js, os pesos e as metas de cada página. Uso: node scripts/conferir/verificar_site.mjs
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {gzipSync} from 'node:zlib';
import config from '../../config.js';
import {digital} from '../montar/cenas.mjs';
import {montar, LINGUAS, RAIZ, SAIDA} from '../montar/montar.mjs';
import {conferirSeo} from './seo.mjs';
const erros = [], ler = f => fs.readFileSync(path.join(RAIZ, f), 'utf8'), no = f => fs.readFileSync(path.join(SAIDA, f), 'utf8');

// 1. Os idiomas: as mesmas chaves, na mesma ordem, nada vazio, e nenhum texto esquecido em inglês.
const forma = (v, p = '') => Array.isArray(v) ? v.flatMap((x, i) => forma(x, `${p}[${i}]`)) : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => forma(x, `${p}.${k}`)) : [[p, v]];
const base = forma(JSON.parse(ler('idiomas/en.json')));
for (const [id] of LINGUAS) {
  const l = forma(JSON.parse(ler(`idiomas/${id}.json`))), a = base.map(x => x[0]).join('\n'), b = l.map(x => x[0]).join('\n');
  if (a !== b) erros.push(`idiomas/${id}.json: as chaves não são as do en.json (${base.find((x, i) => x[0] !== l[i]?.[0])?.[0] || 'sobra no fim'})`);
  for (const [k, v] of l) { if (typeof v !== 'string' || !v.trim()) erros.push(`idiomas/${id}.json: ${k} está vazio`); if (/[<>]| {2}|--|\p{Extended_Pictographic}/u.test(v)) erros.push(`idiomas/${id}.json: ${k} tem marcação, espaço dobrado ou emoji`); }
  if (id !== 'en') { const iguais = l.filter(([, v], i) => v === base[i]?.[1] && v.split(' ').length > 3); if (iguais.length) erros.push(`idiomas/${id}.json: ainda em inglês: ${iguais.map(x => x[0]).join(', ')}`); }
  // 2. Só os números conferidos no código do jogo, as idades, os tempos de vida e o que é fato do aplicativo.
  const PODE = new Set(['52', '7', '44', '19', '300', '45', '21', '8', '13', '17', '18', '1', '3', '8.0', '256', '64']);
  for (const [k, v] of l) for (const [n] of v.matchAll(/\d+(?:\.\d+)?/g)) if (!PODE.has(n)) erros.push(`idiomas/${id}.json: ${k} tem um número não conferido: ${n}`);
}
const jogo = JSON.parse(ler('idiomas/do-jogo.json')); for (const [id] of LINGUAS) if (jogo[id]?.falas.length !== 45 || jogo[id]?.festas.length !== 21 || jogo[id]?.lendas.length !== 18 || jogo[id]?.prontas.length !== 6) erros.push(`idiomas/do-jogo.json: ${id} incompleto`);

// 3. O site montado: todo link leva a algum lugar daqui (ou aos dois endereços do config.js), nada em linha, um h1, toda imagem com alt e tamanho.
const {linguas} = montar(), pasta = new URL(config.site).pathname, FORA = [config.privacidade, config.contato, config.site];
for (const f of [...linguas.map(l => `${l.pasta}index.html`), '404.html']) {
  const h = no(f), ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])), corpo = h.replace(/<link rel="(?:canonical|alternate)"[^>]*>|<meta property="og:[^>]*>/g, '');
  for (const [, u] of corpo.matchAll(/\s(?:href|src|srcset|data-src|data-cenas)="([^"]*)"/g)) {
    if (/^https?:|^\/\//.test(u)) { if (!FORA.some(x => u.startsWith(x))) erros.push(`${f}: endereço de fora: ${u}`); continue; }
    if (u.startsWith('#')) { if (!ids.has(u.slice(1))) erros.push(`${f}: âncora sem destino: ${u}`); continue; }
    if (u.startsWith('/') && f !== '404.html') erros.push(`${f}: caminho que não é relativo: ${u}`);
    const alvo = u.startsWith('/') ? path.join(SAIDA, u.replace(pasta, '')) : path.join(SAIDA, path.dirname(f), u), limpo = alvo.replace(/[?#].*$/, '');
    if (!fs.existsSync(limpo) || fs.statSync(limpo).isDirectory() && !fs.existsSync(path.join(limpo, 'index.html'))) erros.push(`${f}: link quebrado: ${u}`);
  }
  if (/<script(?![^>]*\bsrc=)/.test(h) || /\son[a-z]+="/.test(h) || /\sstyle="/.test(h) || /<style/.test(h)) erros.push(`${f}: tem script ou estilo em linha (a política de segurança bloquearia)`);
  if ((h.match(/<h1/g) || []).length !== 1) erros.push(`${f}: precisa de um h1 só`);
  for (const [img] of h.matchAll(/<img[^>]*>/g)) if (!/\salt="/.test(img) || !/\swidth="\d+"/.test(img) || !/\sheight="\d+"/.test(img)) erros.push(`${f}: imagem sem alt ou sem tamanho: ${img.slice(0, 90)}`);
  // ninguém joga sem baixar: nenhum quadro, nenhum link para o jogo fora a privacidade, e o aplicativo sempre à mão
  if (/<iframe/.test(h) || [...h.matchAll(/href="([^"]+)"/g)].some(([, u]) => u.startsWith(new URL(config.privacidade).origin) && u !== config.privacidade)) erros.push(`${f}: leva a jogar sem o aplicativo`);
  if (f !== '404.html' && !h.includes('id="apk"')) erros.push(`${f}: falta o botão que baixa o aplicativo`);
  if (/undefined|\[object|NaN/.test(h)) erros.push(`${f}: sobrou um valor vazio`);
  if (f !== '404.html') { const t = h.match(/<title>([^<]*)/)[1], d = h.match(/name="description" content="([^"]*)/)[1]; if (t.length > 75 || d.length > 175) erros.push(`${f}: título (${t.length}) ou descrição (${d.length}) comprido demais`); if ((h.match(/hreflang="/g) || []).length < 17) erros.push(`${f}: falta hreflang`); }
  // 4. O peso: até 600 KB para a página aparecer inteira no topo, antes do 3D.
  if (f !== '404.html') {
    const b = p => fs.statSync(path.join(SAIDA, p)).size, z = p => gzipSync(fs.readFileSync(path.join(SAIDA, p))).length, topo = h.match(/<section id="topo"[\s\S]*?src="([^"]+)"/).slice(1).map(u => b(path.join(path.dirname(f), u)));
    const total = gzipSync(h).length + z('assets/site.css') + z('assets/site.js') + Math.max(...topo) + fs.readdirSync(path.join(SAIDA, 'assets/fontes')).filter(x => x.endsWith('woff2')).reduce((s, x) => s + b(`assets/fontes/${x}`), 0);
    if (total > 600e3) erros.push(`${f}: ${Math.round(total / 1e3)} KB até o topo aparecer; a meta é 600`);
  }
}
for (const f of fs.readdirSync(path.join(RAIZ, 'assets'), {recursive: true}).map(String)) { const p = path.join(RAIZ, 'assets', f), n = fs.statSync(p).size; if (/\.(webp|png|jpg)$/.test(f) && n > 400e3) erros.push(`assets/${f}: ${Math.round(n / 1e3)} KB é demais para uma imagem`); if (/^site\.(css|js)$|^perdido/.test(f) && /url\(["']?(?:https?:)?\/\/|fetch\(|document\.cookie|localStorage|sessionStorage/.test(fs.readFileSync(p, 'utf8'))) erros.push(`assets/${f}: pede algo de fora ou guarda algo no aparelho`); }

// 5. O repositório é público: nenhuma marca de terceiro (a mesma lista do mopalu-sistema), o nome do dono, segredo, nem endereço do servidor do jogo fora do config.js.
const claro = b => Buffer.from(b, 'base64').toString('utf8'), MARCAS = ['dGFtYWdvdGNoaQ==', 'YmFuZGFp', 'aXBhZA==', 'aXBob25l', 'ZGlnaW1vbg==', 'cG9rZW1vbg==', 'cG9rw6ltb24=', 'bmludGVuZG8=', 'aGFiYm8='].map(claro), DONO = new RegExp(`\\b${claro('amVhbg==')}\\b`, 'i');
const SEGREDO = [/-----BEGIN [A-Z ]*PRIVATE KEY/, /gh[pousr]_[A-Za-z0-9]{20}|github_pat[_]/, /\bsk-[\w-]{20}|\bAKIA[A-Z0-9]{16}|\bxox[abp]-[\w-]{10}|\bAIza[\w-]{30}/, /\b[a-z]+:\/\/[^\s:/]+:(?!\$\{)[^\s@<]+@/, /(?<![\w.-])(?!127\.0\.0\.1|0\.0\.0\.0)(?=[\d.-]{9})\d{1,3}(?:[.-]\d{1,3}){3}(?![\w-]|\.\d)/, /[\w.+-]+@[\w-]+\.[a-z]{2,}/i];
const arquivos = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], {cwd: RAIZ, encoding: 'utf8'}).trim().split('\n').filter(f => fs.existsSync(path.join(RAIZ, f)));
for (const f of arquivos) {
  if (/\.(jks|keystore|p12|pfx|pem|aab)$|(^|\/)\.env/.test(f) || /\.apk$/.test(f) && f !== config.apk) { erros.push(`${f}: não entra no repositório`); continue; }
  if (/\.(woff2|png|jpg|webp|apk|glb|bin)$/.test(f) || /OFL|^LICENCAS\/|package-lock/.test(f)) continue;
  const s = ler(f), m = MARCAS.find(q => s.toLowerCase().includes(q)); if (m) erros.push(`${f}: tem o nome de uma marca de terceiro`);
  if (DONO.test(s)) erros.push(`${f}: tem o nome do dono`);
  if (f !== 'config.js' && s.includes(new URL(config.privacidade).host)) erros.push(`${f}: o endereço do servidor do jogo mora só no config.js`);
  if (f !== 'config.js' && !/^assets\/cenas\.js$/.test(f)) for (const r of SEGREDO) { const a = s.match(r); if (a) erros.push(`${f}: parece ter segredo, contato ou endereço de servidor: ${a[0].slice(0, 12)}…`); }
}
// 6. O pacote do 3D saiu do código de cenas/ que está aqui.
if (!ler('assets/cenas.js').trimEnd().endsWith(`//# cenas ${digital()}`)) erros.push('assets/cenas.js: não é o do código de cenas/: rode o cenas/ferramentas/montar.sh');
// 7. O que a busca e a prévia de compartilhamento leem não mudou sem querer.
erros.push(...conferirSeo());
if (erros.length) { console.error(`${erros.length} problema(s):\n- ${[...new Set(erros)].join('\n- ')}`); process.exit(1); }
console.log(`Tudo certo: ${linguas.length} idiomas com ${base.length} textos cada, ${arquivos.length} arquivos no repositório.`);
