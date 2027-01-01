// Os testes de tela. Nos dois navegadores, nos 8 idiomas e em 7 larguras: nada sobra para o lado, nada cortado, botão em uma linha só, alvo de toque de 44 px,
// texto que se lê e nenhum pedido para fora. Depois, uma vez por navegador, o que se mexe. Uso: node scripts/testes/pagina_telas.mjs   (SO=chromium ou SO=webkit para um só; CASO="parte do nome" para um caso)
import assert from 'node:assert/strict';
import * as pw from 'playwright';
import {montar, LINGUAS} from '../montar/montar.mjs';
import {servir} from './apoio/servir.mjs';
montar();
const s = await servir(), LARGURAS = [320, 360, 390, 768, 1024, 1280, 1440]; let falhas = 0;
const falha = (onde, m) => { falhas++; console.error(`FALHOU ${onde}: ${m}`); };
const rola = pg => pg.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += innerHeight * .9) { scrollTo(0, y); await new Promise(r => setTimeout(r, 25)); } scrollTo(0, 0); });
const medir = () => {
  const l = [], W = document.documentElement.clientWidth, nome = e => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}${e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''} "${(e.textContent || '').trim().slice(0, 30)}"`;
  if (document.documentElement.scrollWidth > W || document.body.scrollWidth > W + 1) l.push(`a página rola para o lado: ${document.body.scrollWidth} em ${W}`);
  const correm = '.desfile,.fita,.rola,.laco,.so-voz,.pular,#lugar,.cheia,.clima,#fundo,.visor,.paises';
  const visivel = e => e.checkVisibility({checkVisibilityCSS: true, checkOpacity: false}) && e.getClientRects().length;
  const lin = c => { c /= 255; return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4; }, lum = c => .2126 * lin(c[0]) + .7152 * lin(c[1]) + .0722 * lin(c[2]), rgba = s => (s.match(/[\d.]+/g) || []).map(Number);
  for (const e of document.querySelectorAll('h1,h2,h3,p,li,a,button,dt,dd,b,q,summary,span,code,figcaption,input[type=range],legend')) {
    if (!visivel(e) || e.closest('svg')) continue; const r = e.getBoundingClientRect();
    if (!e.closest(correm)) {
      if (r.left < -1 || r.right > W + 1) l.push(`sai da tela: ${nome(e)} (${Math.round(r.left)} a ${Math.round(r.right)} de ${W})`);
      if (e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== 'inline') l.push(`texto mais largo que a caixa: ${nome(e)}`);
    }
    if (e.closest('.so-voz,.pular')) continue;
    // o contraste, quando o fundo é uma cor lisa
    if ([...e.childNodes].some(n => n.nodeType === 3 && n.data.trim())) {
      const cs = getComputedStyle(e); let p = e, fundo = null; while (p) { const c = getComputedStyle(p), f = rgba(c.backgroundColor); if (c.backgroundImage !== 'none') break; if (f.length === 3 || f[3] > .9) { fundo = f; break; } p = p.parentElement; }
      if (fundo) { const a = lum(rgba(cs.color)), b = lum(fundo), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05), grande = parseFloat(cs.fontSize) >= 24 || parseFloat(cs.fontSize) >= 18.6 && +cs.fontWeight >= 700; if (k < (grande ? 3 : 4.5)) l.push(`contraste de ${k.toFixed(1)}: ${nome(e)}`); }
      if (parseFloat(cs.fontSize) < 14) l.push(`letra de ${cs.fontSize}: ${nome(e)}`);
    }
  }
  for (const e of document.querySelectorAll('.bt,.opcoes label>span,summary,.elos a,#lingua a')) { if (!visivel(e)) continue; const r = e.getBoundingClientRect(); if (r.height < 43.5 || r.width < 43.5) l.push(`alvo pequeno (${Math.round(r.width)}x${Math.round(r.height)}): ${nome(e)}`); }
  for (const e of document.querySelectorAll('.bt>span,.opcoes label>span,.mesa label>span,#lingua a')) { if (!visivel(e)) continue; const rg = document.createRange(); rg.selectNodeContents(e); const y = new Set([...rg.getClientRects()].filter(r => r.width > 1).map(r => Math.round(r.top / 8))); if (y.size > 1) l.push(`botão em mais de uma linha: ${nome(e)}`); }
  for (const e of document.querySelectorAll('h1,h2,h3')) { if (!visivel(e)) continue; for (const n of e.childNodes) if (n.nodeType === 3) for (const m of n.data.matchAll(/[^\s-]+(?=\s|$)/g)) { const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].map(r => Math.round(r.top / 8))).size > 1) l.push(`palavra partida no título: ${m[0]} em ${nome(e)}`); } }
  // nos cartões do mural, nenhuma palavra se parte; só a composta longa, uma vez, no hífen invisível que o texto traz
  for (const e of document.querySelectorAll('.mural p')) { const n = e.firstChild; for (const m of n.data.matchAll(/[\p{L}’\u00ad]+/gu)) { const g = document.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); if (new Set([...g.getClientRects()].filter(r => r.width > 1).map(r => Math.round(r.top / 8))).size > (m[0].includes('\u00ad') ? 2 : 1)) l.push(`palavra partida no cartão: ${m[0]} em ${nome(e)}`); } }
  const b = [...document.querySelectorAll('#barra>*,.acoes>*')].filter(visivel).map(e => [e, e.getBoundingClientRect()]).filter(([e]) => !e.matches('.acoes')); for (const [e, r] of b) for (const [f, q] of b) if (e !== f && r.left < q.right - 1 && q.left < r.right - 1) l.push(`a barra se atropela: ${nome(e)} com ${nome(f)}`);
  return [...new Set(l)];
};
for (const motor of ['chromium', 'webkit']) {
  if (process.env.SO && process.env.SO !== motor) continue;
  const nav = await pw[motor].launch(motor === 'chromium' ? {args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']} : {}), t0 = Date.now(), nova = async (op = {}) => { const ctx = await nav.newContext({viewport: {width: 390, height: 844}, locale: 'en-US', ...op}), pg = await ctx.newPage(), erros = []; pg.on('pageerror', e => erros.push(e.message)); pg.on('console', m => m.type() === 'error' && erros.push(m.text())); pg.on('request', r => { if (!r.url().startsWith(s.url) && !/^(data|blob):/.test(r.url())) erros.push(`pediu algo de fora: ${r.url()}`); }); if (op.foto) await pg.addInitScript(() => { window.__foto = 1; }); /* o navegador de teste desenha sem placa de vídeo: sem isto, cairia para as fixas */ if (!op.com3d) await pg.route('**/assets/cenas.js*', r => r.fulfill({contentType: 'text/javascript', body: ''})); return {ctx, pg, erros}; };
  // 1. As medidas, nos 8 idiomas
  for (const [id, lang] of process.env.CASO ? [] : LINGUAS) {
    const {ctx, pg, erros} = await nova({locale: lang}); await pg.goto(s.url + (id === 'en' ? '' : `${id}/`)); await pg.evaluate(() => document.fonts.ready);
    for (const w of LARGURAS) { await pg.setViewportSize({width: w, height: w < 700 ? 780 : 800}); await rola(pg); await pg.evaluate(() => scrollTo(0, innerHeight * 3)); await pg.waitForTimeout(260); for (const m of await pg.evaluate(medir)) falha(`${motor} ${id} ${w}`, m); }
    for (const e of new Set(erros)) falha(`${motor} ${id}`, e); await ctx.close();
  }
  // 2. O que se mexe
  const caso = async (nome, f, op) => { if (process.env.CASO && !nome.includes(process.env.CASO)) return; const x = await nova(op); try { await f(x); assert.deepEqual(x.erros, []); console.log(`ok ${motor}: ${nome}`); } catch (e) { falha(`${motor}: ${nome}`, e.message.slice(0, 600)); } await x.ctx.close(); };
  await caso('o provador troca a forma, a cor e o chapéu', async ({pg}) => {
    await pg.goto(s.url); await pg.locator('.formas').scrollIntoViewIfNeeded(); await pg.waitForSelector('.parede canvas'); const v = () => pg.evaluate(() => document.querySelector('#bicho').toDataURL()); await pg.waitForTimeout(500); await pg.click('#pausa'); let a = await v();
    for (const q of ['[data-forma="1"]', '[name=cor][value="4"]', '[name=chapeu][value="2"]']) { await pg.locator(q).click(); await pg.waitForTimeout(250); const b = await v(); assert.notEqual(a, b, q); a = b; }
  });
  await caso('o idioma: sugere, não leva à força, e o menu abre e fecha pelo teclado', async ({pg}) => {
    await pg.goto(s.url); assert.equal(new URL(pg.url()).pathname, '/mopalu-website/'); assert.ok(await pg.locator('#sugestao').isVisible()); assert.match(await pg.locator('#sugestao p').textContent(), /Deutsch/);
    await pg.locator('#lingua summary').focus(); await pg.keyboard.press('Enter'); assert.ok(await pg.locator('#lingua ul').isVisible()); await pg.keyboard.press('Escape'); assert.ok(!await pg.locator('#lingua ul').isVisible());
    await pg.evaluate(() => scrollTo(0, innerHeight * 2)); await pg.waitForFunction(() => document.querySelector('#sugestao').getBoundingClientRect().bottom < 0); /* sobe com a página: nunca cobre as cenas */ await pg.goto(s.url + '?de'); 
    await pg.locator('#sugestao a').click(); await pg.waitForURL('**/de/'); assert.ok(!await pg.locator('#sugestao').isVisible());
  }, {locale: 'de-DE'});
  await caso('"Baixar" acompanha a rolagem: no Android baixa na hora; nos outros, leva à seção que diz que é só para Android', async ({pg}) => {
    await pg.goto(s.url); await pg.waitForTimeout(400); assert.ok(!await pg.locator('.fixo').isVisible()); await pg.evaluate(() => scrollTo(0, 3000)); await pg.waitForTimeout(600); assert.ok(await pg.locator('.fixo').isVisible());
    assert.deepEqual(await pg.$$eval('.vai-apk', l => [...new Set(l.map(a => a.getAttribute('href')))]), ['#baixar']); await pg.locator('.fixo').click(); await pg.waitForTimeout(900); assert.ok(await pg.locator('.sem-android').isVisible()); assert.match(await pg.locator('.ficha code').textContent(), /^[0-9a-f]{64}$/); assert.equal(await pg.locator('iframe').count(), 0);
    const b = await pg.context().browser().newContext({viewport: {width: 390, height: 844}, userAgent: 'Mozilla/5.0 (Linux; Android 16; Aparelho) AppleWebKit/537.36 Chrome/150.0 Mobile Safari/537.36', hasTouch: true, isMobile: motor === 'chromium'}), p = await b.newPage(); await p.goto(s.url + 'pt/'); assert.ok(await p.$$eval('.vai-apk,#apk', l => l.every(a => a.href.endsWith('.apk') && a.hasAttribute('download')))); assert.ok(!await p.locator('.sem-android').isVisible()); await b.close();
  });
  await caso('rolando, a barra cobre inteiro o que passa por baixo dela', async ({pg}) => {
    await pg.goto(s.url + 'pt/'); const alto = await pg.evaluate(() => document.body.scrollHeight); for (let y = 40; y < alto; y += 630) { await pg.evaluate(y => scrollTo(0, y), y); await pg.waitForFunction(() => document.documentElement.classList.contains('rolou'), null, {timeout: 3000}); await pg.waitForTimeout(60); assert.deepEqual(await pg.evaluate(() => [.02, .3, .5, .7, .98].flatMap(k => [4, 33, 58].map(q => document.elementFromPoint(innerWidth * k, q))).filter(e => !e?.closest('#barra')).length), 0, `em ${y}`); }
    await pg.waitForTimeout(250); assert.equal(await pg.evaluate(() => getComputedStyle(document.querySelector('#barra'), '::before').opacity), '1');
  }, {viewport: {width: 834, height: 1194}});
  await caso('sem JavaScript, a página fica inteira', async ({pg}) => {
    await pg.goto(s.url + 'pt/'); for (const q of ['.fixo', '.par img >> nth=1', '.parede img', '.mural li >> nth=26', '.caminhos .app', '.gentes >> nth=2', '#perguntas details >> nth=8']) assert.ok(await pg.locator(q).isVisible(), q); assert.equal(await pg.locator('#apk').getAttribute('download'), '');
  }, {javaScriptEnabled: false});
  await caso('com "reduzir movimento", nada anda sozinho e o 3D não entra', async ({pg}) => {
    await pg.goto(s.url); await rola(pg); await pg.locator('#moradores').scrollIntoViewIfNeeded(); await pg.waitForTimeout(500); assert.equal(await pg.evaluate(() => document.getAnimations().length), 0); assert.equal(await pg.evaluate(() => [...document.querySelectorAll('.desfile')].every(d => d.scrollLeft === 0)), true); assert.ok(!await pg.evaluate(() => [...document.scripts].some(x => x.src.includes('cenas'))));
  }, {reducedMotion: 'reduce'});
  // as cenas de verdade, só no Chromium: no WebKit de teste não há placa de vídeo
  if (motor === 'chromium') await caso('com o 3D, os botões acompanham a cena', async ({pg}) => {
    await pg.goto(s.url + 'pt/'); await pg.waitForFunction(() => document.documentElement.classList.contains('cenas-vivas'), null, {timeout: 60000}); await pg.evaluate(() => document.querySelector('#dia').scrollIntoView());
    await pg.locator('[name=tempo][value=neve]').check(); await pg.waitForFunction(() => document.querySelector('[name=estacao][value=inverno]').checked, null, {timeout: 20000});
    await pg.evaluate(() => document.dispatchEvent(new CustomEvent('mopalu:cena', {detail: {tipo: 'estado', ilha: 'vulcao'}}))); assert.ok(await pg.locator('[name=ilha][value=vulcao]').isChecked()); assert.match(await pg.locator('.onde').textContent(), /ronca/);
    await pg.evaluate(() => document.dispatchEvent(new CustomEvent('mopalu:cena', {detail: {tipo: 'estado', ilha: 'ilhota'}}))); assert.equal(await pg.locator('.onde').textContent(), '???');
    await pg.waitForTimeout(400); /* a cor do botão muda em 0,15 s */ for (const m of await pg.evaluate(medir)) falha('chromium 3D', m);
  }, {com3d: true, foto: true, viewport: {width: 1180, height: 820}});
  if (motor === 'chromium') await caso('celular que não dá conta do 3D volta para as imagens fixas, mas não em segundo plano', async ({pg}) => {
    await pg.addInitScript(() => { const r = window.requestAnimationFrame.bind(window); window.lento = 0; window.requestAnimationFrame = f => window.lento ? setTimeout(() => r(f), window.lento) : r(f); window.oculta = false; Object.defineProperty(document, 'hidden', {get: () => window.oculta}); });
    await pg.goto(s.url + 'pt/'); await pg.waitForFunction(() => document.documentElement.classList.contains('cenas-vivas'), null, {timeout: 60000});
    await pg.evaluate(() => { window.oculta = true; window.lento = 90; }); await pg.waitForTimeout(12000); assert.ok(await pg.evaluate(() => MopaluCenas.vivo), 'em segundo plano, não cai');
    await pg.evaluate(() => { window.oculta = false; document.dispatchEvent(new Event('visibilitychange')); }); await pg.waitForFunction(() => document.documentElement.classList.contains('cenas-fixas'), null, {timeout: 45000});
    assert.ok(await pg.locator('#topo .aparelho').isVisible()); assert.ok(!await pg.locator('.so-3d >> nth=0').isVisible());
  }, {com3d: true, viewport: {width: 390, height: 500}});
  // no topo, o texto nunca cai em cima do aparelho, com 3D (Chromium) nem com a imagem recortada, nos 8 idiomas
  const batem = (pg, d) => pg.evaluate(d => { d ||= (r => [r.left, r.top, r.right, r.bottom])(document.querySelector('#topo .aparelho').getBoundingClientRect()); const l = []; if (d[1] < 0 || d[3] > Math.max(innerHeight, document.querySelector('#topo').offsetHeight) + 2 || d[2] - d[0] < 90) l.push(`aparelho cortado: ${d.map(Math.round)}`); for (const e of document.querySelectorAll('#topo .texto>*')) { if (!e.checkVisibility()) continue; const g = document.createRange(); g.selectNodeContents(e); for (const r of g.getClientRects()) if (r.width > 1 && r.left < d[2] && r.right > d[0] && r.top < d[3] && r.bottom > d[1]) { l.push(`${e.tagName} em cima do aparelho: ${r.right | 0},${r.bottom | 0} contra ${d.map(Math.round)}`); break; } } return l; }, d);
  const TOPO = [[390, 844], [600, 900], [768, 1024], [820, 1000], [820, 1180], [834, 1194], [900, 800], [1024, 768], [1024, 1366], [1100, 1000], [1180, 820]];
  await caso('no topo, o texto e o aparelho não se sobrepõem', async ({pg}) => { for (const [id] of LINGUAS) { await pg.goto(s.url + (id === 'en' ? '' : id + '/')); await pg.evaluate(() => document.fonts.ready); for (const [width, height] of TOPO) { await pg.setViewportSize({width, height}); for (const m of await batem(pg)) falha(`${motor} imagem ${id} ${width}x${height}`, m); } } });
  if (motor === 'chromium') await caso('no topo, com o 3D, também não', async ({pg}) => {
    const textos = {}; for (const [id] of LINGUAS) { await pg.goto(s.url + (id === 'en' ? '' : id + '/')); textos[id] = await pg.locator('#topo .texto').innerHTML(); }
    await pg.waitForFunction(() => document.documentElement.classList.contains('cenas-vivas'), null, {timeout: 60000});
    for (const [width, height] of TOPO) { await pg.setViewportSize({width, height}); for (const id in textos) { const d = await pg.evaluate(async h => { document.querySelector('#topo .texto').innerHTML = h; MopaluCenas.S.e.sec.topo.c = null; MopaluCenas.S.e.pinta(60); const q = __cenas.quadros; while (__cenas.quadros < q + 3) await new Promise(r => setTimeout(r, 30)); return MopaluCenas.aparelho(); }, textos[id]); for (const m of await batem(pg, d)) falha(`3D ${id} ${width}x${height}`, m); } }
  }, {com3d: true, foto: true});
  if (motor === 'chromium') await caso('no topo, o aparelho já nasce embaixo do texto, sem escorregar', async ({pg}) => {
    await pg.addInitScript(() => document.addEventListener('mopalu:cena', ev => { if (ev.detail.tipo !== 'viva') return; const q = __cenas.quadros, f = () => __cenas.quadros < q + 2 ? setTimeout(f, 5) : window.__nasceu = MopaluCenas.aparelho(); f(); }));
    await pg.goto(s.url + 'pt/'); await pg.waitForFunction(() => window.__nasceu, null, {timeout: 60000}); for (const m of await batem(pg, await pg.evaluate(() => window.__nasceu))) falha('3D ao nascer', m);
  }, {com3d: true, foto: true});
  await caso('a página perdida mostra o caminho de volta em qualquer profundidade', async ({pg, erros}) => { await pg.goto(s.url + 'nada/aqui/dentro'); assert.ok(await pg.locator('h1').isVisible()); assert.equal(erros.length, 1); erros.length = 0; await pg.locator('.principal').click(); await pg.waitForURL(s.url); });
  console.log(`${motor}: ${Math.round((Date.now() - t0) / 1000)} s`); await nav.close();
}
s.parar(); if (falhas) { console.error(`${falhas} falha(s)`); process.exit(1); } console.log('Tudo certo.'); process.exit();
