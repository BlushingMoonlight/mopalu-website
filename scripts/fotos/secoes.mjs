// Fotografa cada seção. Uso: node scripts/fotos/secoes.mjs <pasta> [idiomas] [tamanhos] [3d] [seções]   (idiomas e tamanhos separados por vírgula)
import fs from 'node:fs';
import {chromium} from 'playwright';
import {servir} from '../testes/apoio/servir.mjs';
const [,, pasta, ids = 'en', tams = '390x844,1280x800', modo = '', so = ''] = process.argv, s = await servir(); fs.mkdirSync(pasta, {recursive: true});
const nav = await chromium.launch({args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
for (const t of tams.split(',')) for (const id of ids.split(',')) {
  const [w, h] = t.split('x').map(Number), ctx = await nav.newContext({viewport: {width: w, height: h}, locale: id === 'pt' ? 'pt-BR' : id, isMobile: w < 800, hasTouch: w < 800}), pg = await ctx.newPage();
  pg.on('pageerror', e => console.log(id, t, 'ERRO', e.message)); pg.on('console', m => m.type() === 'error' && console.log(id, t, m.text().slice(0, 300)));
  if (modo === '3d') await pg.addInitScript(() => { window.__foto = 1; }); else await pg.route('**/assets/cenas.js*', r => r.fulfill({contentType: 'text/javascript', body: ''}));
  await pg.goto(s.url + (id === 'en' ? '' : id + '/')); if (modo === '3d') await pg.waitForFunction(() => document.documentElement.classList.contains('cenas-vivas'), null, {timeout: 60000});
  const secs = await pg.$$eval('main>section,main>.faixa,footer', l => l.map((e, i) => [e.id || e.className.split(' ').pop() || 'rodape', i]));
  for (const [n, i] of secs) {
    if (so && !so.split(',').includes(n)) continue;
    const alt = await pg.evaluate(i => { const e = document.querySelectorAll('main>section,main>.faixa,footer')[i]; const r = e.getBoundingClientRect(); scrollTo(0, scrollY + r.top + (e.id === 'mergulho' ? innerHeight * .55 : 0)); return r.height; }, i);
    await pg.waitForTimeout(modo === '3d' ? 2500 : 650); await pg.waitForFunction(() => [...document.images].every(i => { const r = i.getBoundingClientRect(); return i.complete || !r.width || r.top > innerHeight || r.bottom < 0 || r.left > innerWidth || r.right < 0; }), null, {timeout: 4000}).catch(() => console.log(n, "imagem demorou"));
    for (let k = 0; k < (n === 'mergulho' ? 1 : Math.min(4, Math.ceil((alt - 60) / h))); k++) { if (k) { await pg.evaluate(h => scrollBy(0, h), h); await pg.waitForTimeout(500); } await pg.screenshot({path: `${pasta}/${t}-${id}-${String(i).padStart(2, '0')}-${n}${k ? '-' + k : ''}.png`}); }
  }
  await ctx.close();
}
await nav.close(); s.parar(); process.exit();
