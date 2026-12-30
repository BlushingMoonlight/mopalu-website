// Refaz a imagem de compartilhar (assets/marca/cartao.jpg, 1200x630), sem texto de idioma nenhum: o aparelho, a cidade e o nome. Uso: node testes/cartao.mjs
import path from 'node:path';
import {chromium} from 'playwright';
import {montar} from '../scripts/montar.mjs';
import {servir} from '../scripts/servir.mjs';
montar(); const s = await servir(), nav = await chromium.launch(), pg = await nav.newPage({viewport: {width: 1200, height: 630}}), a = s.url + 'assets/';
await pg.route('**/cartao.html', r => r.fulfill({contentType: 'text/html', body: `<style>@font-face{font-family:G;src:url(${a}fontes/grandstander-latin-800-normal.woff2)}*{margin:0}body{width:1200px;height:630px;overflow:hidden;position:relative;background:#7fd0f2}
.c{position:absolute;inset:0;width:1420px;height:888px;top:-150px;left:-200px;object-fit:cover}.d{position:absolute;right:-90px;top:-55px;height:740px;filter:drop-shadow(0 16px 0 #16204f33)}h1{position:absolute;left:46px;top:40px;font:800 104px/1 G;color:#16204f;background:#fff;border-radius:34px;padding:28px 40px 12px;box-shadow:0 9px 0 #16204f33;letter-spacing:-.02em}</style>
<img class="c" src="${a}fixas/cidade-largo.webp"><img class="d" src="${a}arte/aparelho-largo.webp"><h1>Mopalu</h1>`}));
await pg.goto(s.url + 'cartao.html'); await pg.evaluate(() => document.fonts.ready); await pg.waitForLoadState('networkidle');
if (!await pg.evaluate(() => [...document.images].every(i => i.naturalWidth))) throw new Error('faltou uma imagem do cartão');
await pg.screenshot({path: path.join(import.meta.dirname, '../assets/marca/cartao.jpg'), type: 'jpeg', quality: 84}); await nav.close(); s.parar(); process.exit();
