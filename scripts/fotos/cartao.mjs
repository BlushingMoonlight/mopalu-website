// Refaz a imagem de compartilhar (assets/marca/cartao.jpg, 1200x630), sem texto de idioma nenhum: o mundo com a cidade no meio, tirado da própria cena 3D, o
// aparelho e o nome. Uso: node scripts/fotos/cartao.mjs
import path from 'node:path';
import {chromium} from 'playwright';
import {montar} from '../montar/montar.mjs';
import {servir} from '../testes/apoio/servir.mjs';
montar(); const s = await servir(), nav = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']}), a = s.url + 'assets/';
const cena = await (await nav.newContext({bypassCSP: true, viewport: {width: 1400, height: 760}})).newPage(); await cena.addInitScript(() => { window.__foto = 1; }); await cena.goto(s.url); await cena.waitForFunction(() => window.MopaluCenas?.vivo, null, {timeout: 60000});
await cena.addStyleTag({content: 'body *{visibility:hidden!important}#palco{visibility:visible!important}html{scroll-behavior:auto!important}'}); await cena.evaluate(() => { document.querySelector('#dia').scrollIntoView(); MopaluCenas.controle('hora', 13); Object.defineProperty(MopaluCenas.cenas[0].G.atores[29], 've', {get: () => false, set() {}}); /* o balão cairia atrás do aparelho, cortado */ }); await cena.waitForTimeout(6000);
const fundo = (await cena.screenshot()).toString('base64'), pg = await nav.newPage({viewport: {width: 1200, height: 630}});
await pg.route('**/cartao.html', r => r.fulfill({contentType: 'text/html', body: `<style>@font-face{font-family:G;src:url(${a}fontes/grandstander-latin-800-normal.woff2)}*{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:#7fd0f2}
.c{position:absolute;width:1400px;height:760px;top:-50px;left:-190px}.d{position:absolute;right:30px;top:40px;height:612px;-webkit-mask:linear-gradient(#000 88.5%,transparent 91%);/* a sombra dele é do topo da página, não daqui */filter:drop-shadow(0 16px 0 #16204f33)}h1{position:absolute;left:46px;top:40px;font:800 104px/1 G;color:#16204f;background:#fff;border-radius:34px;padding:28px 40px 12px;box-shadow:0 9px 0 #16204f33;letter-spacing:-.02em}</style>
<img class="c" src="data:image/png;base64,${fundo}"><img class="d" src="${a}fixas/aparelho.webp"><h1>Mopalu</h1>`}));
await pg.goto(s.url + 'cartao.html'); await pg.evaluate(() => document.fonts.ready); await pg.waitForLoadState('networkidle');
if (!await pg.evaluate(() => [...document.images].every(i => i.naturalWidth))) throw new Error('faltou uma imagem do cartão');
await pg.screenshot({path: path.join(import.meta.dirname, '../../assets/marca/cartao.jpg'), type: 'jpeg', quality: 84}); await nav.close(); s.parar(); process.exit();
