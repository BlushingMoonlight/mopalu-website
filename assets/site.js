// O que se mexe na página. Sem este arquivo, ela continua inteira: só imagens, links e texto. Nada é guardado no aparelho e nada é pedido de fora.
(() => {
  'use strict';
  const $ = (q, d = document) => d.querySelector(q), $$ = (q, d = document) => [...d.querySelectorAll(q)], doc = document.documentElement, raiz = doc.dataset.raiz;
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches, android = /Android/i.test(navigator.userAgent), toque = matchMedia('(pointer:coarse)').matches && navigator.maxTouchPoints > 0;
  doc.classList.add('js', 'no-topo'); if (!quieto) doc.classList.add('anima');
  if (android) doc.classList.add('android'); else if (toque) doc.classList.add('outros');
  let parado = false;

  // "Jogar agora" entra na barra quando o do topo sai da tela
  new IntersectionObserver(l => doc.classList.toggle('no-topo', l.at(-1).isIntersecting)).observe($('#botoes'));

  // o menu de idiomas fecha com um toque fora ou com Esc
  const lingua = $('#lingua');
  addEventListener('pointerdown', ev => { if (!lingua.contains(ev.target)) lingua.open = false; });
  addEventListener('keydown', ev => { if (ev.key === 'Escape' && lingua.open) { lingua.open = false; $('summary', lingua).focus(); } });

  // sugere o idioma do aparelho, sem levar ninguém à força e sem insistir com quem já escolheu aqui dentro
  const aqui = doc.lang.slice(0, 2), quer = (navigator.languages || [navigator.language || '']).map(s => s.slice(0, 2).toLowerCase()).find(k => $(`#lingua a[lang^="${k}"]`));
  if (quer && quer !== aqui && !document.referrer.startsWith(location.origin)) {
    const dito = {en: ['This site also speaks English.', 'Read in English'], pt: ['Este site também fala português.', 'Ler em português'], es: ['Este sitio también habla español.', 'Leer en español'], fr: ['Ce site parle aussi français.', 'Lire en français'], de: ['Diese Seite spricht auch Deutsch.', 'Auf Deutsch lesen'], it: ['Questo sito parla anche italiano.', 'Leggi in italiano'], nl: ['Deze site spreekt ook Nederlands.', 'Lees in het Nederlands'], pl: ['Ta strona mówi też po polsku.', 'Czytaj po polsku']}[quer], s = $('#sugestao');
    $('p', s).textContent = dito[0]; $('a', s).textContent = dito[1]; $('a', s).href = $(`#lingua a[lang^="${quer}"]`).href; s.lang = quer; s.hidden = false;
    const some = () => { s.hidden = true; removeEventListener('scroll', desceu); }, desceu = () => { if (scrollY > innerHeight * 1.2) some(); }; // não cobre os controles das cenas nem os do jogo
    $('button', s).onclick = some; addEventListener('scroll', desceu, {passive: true});
  }

  // os números dos moradores e o passo de cada um
  for (const g of $$('.gente')) { g.style.setProperty('--m', g.dataset.m); g.style.animationDelay = `${-(g.dataset.m % 7) * .13}s`; }

  // só se mexe o que está na tela
  const olho = new IntersectionObserver(l => { for (const x of l) x.target.classList.toggle('vis', x.isIntersecting); }, {rootMargin: '80px'});
  const vigia = d => { for (const x of $$('.laco,.fase,.gente', d)) olho.observe(x); };

  // os desfiles: rolam sozinhos, param debaixo do dedo e continuam de onde a pessoa deixou
  const desfiles = $$('.desfile').map(el => {
    const t = $('.trilha', el), vel = +el.dataset.vel, d = {el, vel, x: 0, larg: 0, vis: false, solto: 0, seg: false};
    if (!quieto) { const itens = [...t.children]; for (const i of itens) { const c = i.cloneNode(true); c.setAttribute('aria-hidden', 'true'); t.append(c); } }
    new IntersectionObserver(l => { d.vis = l.at(-1).isIntersecting; if (d.vis) { d.larg = t.scrollWidth / 2; if (vel < 0 && !d.x) d.x = d.larg; anda(); } }, {rootMargin: '60px'}).observe(el);
    el.addEventListener('pointerdown', () => { d.seg = true; }); for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, () => { d.seg = false; d.solto = performance.now() + 1800; });
    el.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') d.seg = true; }); el.addEventListener('pointerleave', () => { d.seg = false; });
    el.addEventListener('wheel', () => { d.solto = performance.now() + 1200; }, {passive: true});
    return d;
  });
  let roda = 0, antes = 0;
  function anda() { if (!roda && !quieto && !parado) { antes = 0; roda = requestAnimationFrame(passo); } }
  function passo(t) {
    roda = 0; const dt = antes ? Math.min(.05, (t - antes) / 1000) : 0; antes = t; let algum = false;
    for (const d of desfiles) {
      if (!d.vis) continue; algum = true;
      if (d.seg || t < d.solto) { d.x = d.el.scrollLeft; continue; }
      if (!d.larg) d.larg = $('.trilha', d.el).scrollWidth / 2;
      d.x += d.vel * dt; if (d.x >= d.larg) d.x -= d.larg; if (d.x < 0) d.x += d.larg; d.el.scrollLeft = d.x;
    }
    if (algum && !parado && !document.hidden) roda = requestAnimationFrame(passo);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) anda(); });
  vigia();

  // o botão de pausa vale para tudo o que se mexe, 3D incluído
  const pausa = $('#pausa'), rotulo = pausa.getAttribute('aria-label'); pausa.hidden = quieto;
  pausa.onclick = () => { parado = !parado; pausa.setAttribute('aria-pressed', parado); pausa.setAttribute('aria-label', parado ? pausa.dataset.continuar : rotulo); doc.classList.toggle('quieto', parado); window.MopaluCenas?.[parado ? 'pausar' : 'continuar'](); if (!parado) anda(); };

  // o mergulho sem 3D: a cor se abre dentro do visor conforme a rolagem
  const mergulho = $('#mergulho'), par = $('.par');
  if (!quieto) { const rola = () => { const r = mergulho.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; par.style.setProperty('--v', Math.min(1, Math.max(0, (-r.top / (r.height - innerHeight) - .08) / .6)).toFixed(3)); }; addEventListener('scroll', rola, {passive: true}); rola(); }

  // os controles das cenas: mudam a imagem fixa e, com 3D, também a cena
  const manda = (n, v) => window.MopaluCenas?.controle(n, v), dia = $('#dia'), noite = $('.noite', dia), aviso = $('.aviso', dia);
  const hora = $('[data-controle=hora]'), poeHora = () => { const h = +hora.value, u = Math.min(1, Math.max(0, (h - 17.2) / 2.6)); noite.style.setProperty('--n', (u * u * (3 - 2 * u)).toFixed(3)); };
  hora.addEventListener('input', () => { poeHora(); manda('hora', +hora.value); }); poeHora();
  const ilhas = Object.fromEntries($$('.fita figure').map((f, i) => [i, f]));
  for (const f of $$('fieldset[data-controle]')) f.addEventListener('change', ev => {
    const n = f.dataset.controle, v = ev.target.value;
    if (n === 'tempo') { dia.dataset.t = v; aviso.hidden = v !== 'bravo'; }
    if (n === 'ilha') onde(v);
    manda(n, v);
  });
  const NOMES = ['praia', 'montanha', 'leste', 'porto', 'coqueiros', 'vulcao', 'flores', 'gelada', 'piratas', 'estrelas'], onde = v => { const f = ilhas[NOMES.indexOf(v)]; $('.onde').textContent = f ? $('figcaption', f).lastChild.textContent : '???'; }, mostra = l => { const r = l.closest('.rola'); r.scrollTo({left: l.offsetLeft - (r.clientWidth - l.offsetWidth) / 2, behavior: 'smooth'}); }; /* a última ilha é segredo */ onde('praia');

  // os nomes dos lugares da cidade, quando o 3D diz onde a pessoa tocou
  const lugar = $('#lugar'), lugares = JSON.parse($('#cidade').dataset.lugares); let some = 0;
  document.addEventListener('mopalu:lugar', ev => { const {id, x, y} = ev.detail, n = lugares[id]; if (!n) return; lugar.textContent = n; lugar.classList.add('on'); const w = lugar.offsetWidth; lugar.style.transform = `translate(${Math.round(Math.min(innerWidth - w - 10, Math.max(10, x - w / 2)))}px,${Math.round(Math.max(70, y - 54))}px)`; clearTimeout(some); some = setTimeout(() => lugar.classList.remove('on'), 2400); });
  document.addEventListener('mopalu:cena', ev => { const d = ev.detail; if (d.tipo === 'estado' && d.hora != null && document.activeElement !== hora) hora.value = d.hora;
    if (d.tipo === 'estado') { // a cena também muda sozinha: as ilhas passam, e a neve traz o inverno
      for (const n of ['ilha', 'tempo', 'estacao']) if (d[n]) { const i = $(`[name=${n}][value="${d[n]}"]`); if (i) { i.checked = true; if (n === 'ilha') mostra(i.parentElement); } else for (const x of $$(`[name=${n}]:checked`)) x.checked = false; }
      if (d.tempo) { dia.dataset.t = d.tempo; aviso.hidden = d.tempo !== 'bravo'; }
      if (d.ilha) onde(d.ilha);
    }
    if (d.tipo === 'fixa') poeHora(); if (d.tipo === 'viva') { manda('casa', $('[name=casa]:checked').value); if (parado) window.MopaluCenas.pausar(); } });

  // o provador: 52 formas, 10 cores e 7 chapéus, com a arte do jogo em rosa-choque trocada pela cor escolhida
  const provador = $('.provador'), CORES = ['#f7b6c8', '#f59f8c', '#f5c08a', '#ffe27a', '#d5e58a', '#bde7c0', '#a8e0dc', '#b9d4f5', '#d9c2f0', '#fff7ea'], folhas = new Map(); let forma = 19, quadro = 0;
  const carrega = i => folhas.get(i) || folhas.set(i, new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = `${raiz}assets/arte/formas-${i}.webp`; })).get(i);
  const escolhida = n => +$(`[name=${n}]:checked`, provador).value; let pintada = null, chave = '';
  async function pinta() {
    const cor = escolhida('cor'), ch = escolhida('chapeu'), k = `${cor}-${ch}`;
    if (k !== chave) {
      const im = await carrega(ch); if (k !== `${escolhida('cor')}-${escolhida('chapeu')}`) return;
      const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d', {willReadFrequently: true}); g.drawImage(im, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height), p = d.data, n = parseInt(CORES[cor].slice(1), 16); for (let i = 0; i < p.length; i += 4) if (p[i] > 240 && p[i + 1] < 16 && p[i + 2] > 240) { p[i] = n >> 16; p[i + 1] = n >> 8 & 255; p[i + 2] = n & 255; }
      g.putImageData(d, 0, 0); pintada = c; chave = k;
    }
    const g = $('#bicho').getContext('2d'); g.clearRect(0, 0, 24, 28); g.drawImage(pintada, forma % 26 * 24, ((forma / 26 | 0) * 2 + quadro) * 28, 24, 28, 0, 0, 24, 28);
    const col = parede.clientWidth < 460 ? 8 : 9, lin = Math.ceil(52 / col); if (tela.width !== col * 24) { tela.width = col * 24; } if (tela.height !== lin * 28) tela.height = lin * 28;
    const w = tela.getContext('2d'); w.clearRect(0, 0, tela.width, tela.height);
    for (let i = 0; i < 52; i++) { const x = i % col * 24, y = (i / col | 0) * 28; if (i === forma) { w.fillStyle = '#ffd45c'; w.fillRect(x, y + 2, 24, 26); } w.drawImage(pintada, i % 26 * 24, ((i / 26 | 0) * 2 + (quadro + i) % 2) * 28, 24, 28, x, y, 24, 28); }
  }
  const parede = $('.parede'), tela = document.createElement('canvas'); tela.setAttribute('role', 'img'); tela.setAttribute('aria-label', $('img', parede).alt);
  let bate = 0; new IntersectionObserver(async l => {
    const v = l.at(-1).isIntersecting; clearInterval(bate); if (!v) return;
    if (!tela.isConnected) { try { await carrega(1); } catch { return; } provador.hidden = false; $('img', parede).replaceWith(tela); }
    pinta(); if (!quieto) bate = setInterval(() => { if (!parado) { quadro ^= 1; pinta(); } }, 460);
  }, {rootMargin: '300px'}).observe($('.formas'));
  provador.addEventListener('change', pinta); addEventListener('resize', () => { if (chave) pinta(); });
  for (const b of $$('[data-forma]')) b.onclick = () => { const q = +b.dataset.forma; if (q) forma = (forma + q + 52) % 52; else { forma = Math.random() * 52 | 0; for (const n of ['cor', 'chapeu']) { const l = $$(`[name=${n}]`, provador); l[Math.random() * l.length | 0].checked = true; } } pinta(); };
  tela.addEventListener('click', ev => { const r = tela.getBoundingClientRect(), col = tela.width / 24, i = Math.floor((ev.clientX - r.left) / r.width * col) + Math.floor((ev.clientY - r.top) / r.height * tela.height / 28) * col; if (i < 52) { forma = i; pinta(); } });

  // o jogo de verdade, num quadro, só depois do toque
  const prova = $('#prova'), provar = $('#provar'), fecha = $('#fecha-prova'), espera = $('.carregando', prova), capa = $('.capa', prova); let quadroJogo = null;
  provar.hidden = false;
  provar.onclick = () => { provar.hidden = true; espera.hidden = false; quadroJogo = document.createElement('iframe'); quadroJogo.title = prova.dataset.titulo; quadroJogo.src = prova.dataset.src; const v = $('.visor', prova), k = Math.min(1, v.clientWidth / 366); if (k < 1) { quadroJogo.style.width = `${100 / k}%`; quadroJogo.style.height = `${100 / k}%`; quadroJogo.style.transform = `scale(${k})`; } /* o jogo precisa de 366 pontos de largura */ v.append(quadroJogo); quadroJogo.style.opacity = 0; fecha.hidden = false; };
  addEventListener('message', ev => { if (ev.origin !== location.origin || ev.source !== quadroJogo?.contentWindow || ev.data !== 'mopalu:prova-pronta') return; quadroJogo.style.opacity = 1; capa.hidden = true; quadroJogo.focus({preventScroll: true}); });
  const tira = foco => { if (!quadroJogo) return; quadroJogo.remove(); quadroJogo = null; capa.hidden = false; espera.hidden = true; provar.hidden = false; fecha.hidden = true; if (foco) provar.focus({preventScroll: true}); };
  fecha.onclick = () => tira(true);
  new IntersectionObserver(l => { if (!l.at(-1).isIntersecting) tira(false); }, {rootMargin: '700px'}).observe(prova);

  // o 3D entra por último, e só onde faz sentido
  if (doc.dataset.cenas && !quieto && !navigator.connection?.saveData) {
    // enquanto ele não chega, a imagem fixa do dia espera: se o 3D vier, ela nem é baixada
    doc.classList.add('espera-3d'); const chega = () => doc.classList.remove('espera-3d'); new IntersectionObserver((l, o) => { if (l.at(-1).isIntersecting) { chega(); o.disconnect(); } }, {rootMargin: '500px'}).observe(dia); addEventListener('load', () => setTimeout(chega, 8000)); document.addEventListener('mopalu:cena', ev => { if (ev.detail.tipo === 'fixa') chega(); });
    const liga = () => { const s = document.createElement('script'); s.src = doc.dataset.cenas; s.onload = () => window.MopaluCenas?.iniciar({canvas: '#palco', base: `${raiz}assets/cenas/`}); document.head.append(s); };
    const vai = () => ('requestIdleCallback' in window ? requestIdleCallback(liga, {timeout: 2500}) : setTimeout(liga, 300));
    if (document.readyState === 'complete') vai(); else addEventListener('load', vai);
  }
})();
