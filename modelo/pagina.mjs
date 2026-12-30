// O modelo da página. Recebe os textos de um idioma (t), as frases tiradas do jogo (j) e o que o montar.mjs calculou (c) e devolve o HTML.
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ic = {
  sol: '<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19"/>',
  lua: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500Z"/>',
  mundo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  baixa: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  joga: '<path fill="currentColor" d="M8 5v14l11-7z"/>',
  esq: '<path d="M15 5l-7 7 7 7"/>', dir: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
  dado: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01" stroke-width="3.200"/>'
};
const svg = (n, k = '') => `<svg class="ic ${k}" viewBox="0 0 24 24" aria-hidden="true">${ic[n]}</svg>`;

export function pagina({t, j, c}) {
  const r = c.raiz, arte = `${r}assets/arte/`;
  const foto = (cena, alt, prioridade) => { const f = c.fixa(cena); return `<picture class="fixa cheia"><source media="(min-aspect-ratio:11/10)" srcset="${r}${f.largo}"><img src="${r}${f.alto}" alt="${e(alt)}" width="585" height="1266" ${prioridade ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}></picture>`; };
  const laco = (n, q = 12, larga = 0) => `<span class="laco q${q}${larga ? ' larga' : ''}"><img src="${arte}lacos/${n}.webp" alt="" width="${(larga ? 160 : 128) * q}" height="${larga ? 120 : 96}" loading="lazy" decoding="async"></span>`;
  const tela = (n, alt, k = '', h = 176) => `<img class="pixel ${k}" src="${arte}telas/${n}.webp" alt="${e(alt)}" width="160" height="${h}" loading="lazy" decoding="async">`;
  const jogar = (k = '') => `<a class="bt principal ${k}" href="${c.jogo}">${svg('joga')}<span>${e(t.jogar)}</span></a>`;
  const baixar = (k = '') => `<a class="bt ${k}" href="${r}${c.apk.arquivo}" download>${svg('baixa')}<span>${e(t.baixar)}</span></a>`;
  const opcoes = (nome, titulo, l, marcada, k = '') => `<fieldset class="opcoes ${k}" data-controle="${nome}"><legend class="so-voz">${e(titulo)}</legend>${l.map(([v, s]) => `<label><input type="radio" name="${nome}" value="${v}"${v === marcada ? ' checked' : ''}><span>${e(s)}</span></label>`).join('')}</fieldset>`;
  const morador = (i, k = '') => `<i class="gente ${k}" data-m="${i}"></i>`;
  const bando = l => `<div class="bando" aria-hidden="true">${l.map(m => morador(m)).join('')}</div>`;
  const linguas = c.linguas.map(l => `<li><a href="${r}${l.pasta}" lang="${l.lang}" hreflang="${l.lang}"${l.id === c.id ? ' aria-current="page"' : ''}>${e(l.nome)}</a></li>`).join('');
  const ONDE = {praia: 'farol', montanha: 'montanha', leste: 'casa-arvore', porto: 'i-porto2', coqueiros: 'i-coqueiros', vulcao: 'i-vulcao2', flores: 'i-flores', gelada: 'i-gelada', piratas: 'i-piratas', estrelas: 'i-estrelas'};
  const GRANDES = new Set(['pesca', 'teleferico', 'cavalo', 'fogueira', 'terraco', 'dancar', 'museu']);
  return `<!doctype html>
<html lang="${c.lang}" data-raiz="${r}"${c.cenas ? ` data-cenas="${r}${c.cenas}"` : ''}>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${c.csp}">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${e(t.titulo)}</title>
<meta name="description" content="${e(t.descricao)}">
<link rel="canonical" href="${c.site}${c.pasta}">
${c.linguas.map(l => `<link rel="alternate" hreflang="${l.lang}" href="${c.site}${l.pasta}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${c.site}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Mopalu"><meta property="og:locale" content="${c.og}">
<meta property="og:title" content="${e(t.titulo)}"><meta property="og:description" content="${e(t.descricao)}">
<meta property="og:url" content="${c.site}${c.pasta}"><meta property="og:image" content="${c.site}assets/marca/cartao.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${e(t.topo_alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#7fd0f2">
<link rel="icon" href="${r}assets/marca/icone.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${r}assets/marca/icone-192.png">
<link rel="preload" href="${r}assets/fontes/grandstander-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/site.css?${c.marca}">
<script src="${r}assets/site.js?${c.marca}" defer></script>
</head>
<body>
<a class="pular" href="#conteudo">${e(t.pular)}</a>
<div id="fundo" aria-hidden="true"><svg class="aneis" viewBox="-200 -200 400 400"><circle r="75"/><circle r="111"/><circle r="147"/><circle r="183"/></svg><svg class="ondas" viewBox="0 0 1200 200" preserveAspectRatio="none"><path d="M0 60C160 10 330 110 560 66S980 0 1200 62V200H0Z" fill="#4b8df0"/><path d="M0 128C210 80 390 150 640 122S1010 96 1200 132V200H0Z" fill="#23306b"/></svg></div>
<canvas id="palco" aria-hidden="true"></canvas>
<header id="barra">
 <a class="marca" href="#topo">Mopalu</a>
 <div class="acoes">
  <button id="pausa" class="bt redondo" aria-pressed="false" aria-label="${e(t.pausar)}" data-continuar="${e(t.continuar)}" hidden><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="p" fill="currentColor" d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"/><path class="c" fill="currentColor" d="M8 5v14l11-7z"/></svg></button>
  <details id="lingua"><summary class="bt redondo" aria-label="${e(t.idioma)}: ${e(t.nome)}">${svg('mundo')}</summary><ul>${linguas}</ul></details>
  ${jogar('fixo')}
 </div>
</header>
<main id="conteudo" tabindex="-1">

<section id="topo" data-cena="topo">
 ${foto('topo', t.topo_alt, 1)}
 <div class="texto">
  <h1>${e(t.topo_h)}</h1>
  <p>${e(t.topo_p)}</p>
  <p class="botoes" id="botoes">${jogar()}${baixar('so-android')}</p>
  <p class="dica so-3d">${e(t.topo_dica)}</p>
 </div>
</section>

<section id="mergulho" data-cena="mergulho">
 <div class="preso">
  <div class="texto"><h2>${e(t.mergulho_h)}</h2><p>${e(t.mergulho_p)}</p></div>
  <div class="fixa par"><img src="${arte}mergulho-antes.webp" alt="${e(t.mergulho_antes)}" width="636" height="780" loading="lazy" decoding="async"><img class="b" src="${arte}mergulho-depois.webp" alt="${e(t.mergulho_depois)}" width="636" height="780" loading="lazy" decoding="async"></div>
 </div>
</section>

<section id="cidade" data-cena="cidade" data-lugares="${e(JSON.stringify(t.lugares))}">
 ${foto('cidade', t.cidade_alt)}
 <div class="texto"><h2>${e(t.cidade_h)}</h2><p>${e(t.cidade_p)}</p><p class="dica so-3d">${e(t.cidade_dica)}</p></div>
</section>
<p id="lugar" role="status" aria-live="polite"></p>

<section id="dia" data-cena="dia">
 ${foto('cidade', '')}
 ${foto('dia', t.dia_alt).replace('fixa cheia', 'fixa cheia noite')}
 <div class="clima fixa" aria-hidden="true"></div>
 <div class="texto"><h2>${e(t.dia_h)}</h2><p>${e(t.dia_p)}</p></div>
 <div class="mesa">
  <p class="aviso" role="status" hidden>${e(t.dia_aviso)}</p>
  <div class="hora">${svg('sol', 'sol')}<input data-controle="hora" type="range" min="6" max="22" step=".05" value="20.5" aria-label="${e(t.dia_hora)}">${svg('lua', 'lua')}</div>
  ${opcoes('tempo', t.dia_tempo, ['sol', 'chuva', 'neve', 'bravo'].map(v => [v, t['tempo_' + v]]), 'sol')}
  ${opcoes('estacao', t.dia_estacao, ['primavera', 'verao', 'outono', 'inverno'].map(v => [v, t['est_' + v]]), 'primavera', 'so-3d')}
 </div>
</section>

<section id="jogue" class="cor-sol">
 <div class="largo duas">
  <div class="texto"><h2>${e(t.jogue_h)}</h2><p class="lead">${e(t.jogue_p)}</p>
   <ul class="notas"><li>${e(t.jogue_1)}</li><li>${e(t.jogue_2)}</li></ul>
   <p class="depois">${e(t.jogue_3)}</p><p>${jogar('escuro')}</p></div>
  <div class="moldura" id="prova" data-src="${r}prova/jogo/index.html?l=${c.id}" data-titulo="${e(t.jogue_quadro)}">
   <div class="visor"><div class="capa">${tela('praca-dia', '')}<button class="bt principal grande" id="provar" hidden>${svg('joga')}<span>${e(t.jogue_ir)}</span></button><p class="carregando" role="status" hidden>${e(t.jogue_carregando)}</p></div></div>
   <button class="bt redondo" id="fecha-prova" aria-label="${e(t.jogue_fechar)}" hidden>${svg('x')}</button>
  </div>
 </div>
</section>

<section id="vida" class="cor-creme">
 <div class="largo">
  <div class="texto"><h2>${e(t.vida_h)}</h2><p class="lead">${e(t.vida_p)}</p></div>
  <ol class="fases">${t.fases.map(([n, q], i) => `<li><i class="fase f${i}"></i><b>${e(n)}</b><span>${e(q)}</span></li>`).join('')}</ol>
  <div class="formas">
   <div class="escolha">
    <h3>${e(t.formas_h)}</h3><p>${e(t.formas_p)}</p>
    <div class="provador" hidden>
     <div class="pedestal"><button class="bt redondo" data-forma="-1" aria-label="${e(t.forma_ant)}">${svg('esq')}</button><canvas id="bicho" width="24" height="28" role="img" aria-label="${e(t.forma)}"></canvas><button class="bt redondo" data-forma="1" aria-label="${e(t.forma_prox)}">${svg('dir')}</button></div>
     <fieldset class="opcoes cores" data-livre><legend>${e(t.cor)}</legend>${t.cores.map((n, i) => `<label><input type="radio" name="cor" value="${i}"${i ? '' : ' checked'}><span class="tinta t${i}"><span class="so-voz">${e(n)}</span></span></label>`).join('')}</fieldset>
     <fieldset class="opcoes" data-livre><legend>${e(t.chapeu)}</legend>${t.chapeus.map((n, i) => `<label><input type="radio" name="chapeu" value="${i}"${i === 1 ? ' checked' : ''}><span>${e(n)}</span></label>`).join('')}</fieldset>
     <button class="bt" data-forma="0">${svg('dado')}<span>${e(t.forma_sorte)}</span></button>
    </div>
   </div>
   <div class="parede"><img class="pixel" src="${arte}formas-todas.webp" alt="${e(t.formas_alt)}" width="286" height="88" loading="lazy" decoding="async"></div>
  </div>
  <h3 class="meio">${e(t.familia_h)}</h3>
  <ul class="trio">${['casar', 'bebe-estrela', 'familia'].map((n, i) => `<li class="cartao">${laco(n)}<p>${e(t.familia[i])}</p></li>`).join('')}</ul>
 </div>
</section>

<section id="casa" data-cena="casa"${c.tem('casa') ? ' class="com-foto"' : ''}>
 ${c.tem('casa') ? foto('casa', t.casa_alt2) : ''}
 <div class="largo duas">
  <div class="texto"><h2>${e(t.casa_h)}</h2><p>${e(t.casa_p)}</p></div>
  <figure class="fixa sala">${tela('casa-comum', t.casa_alt1, 'comum', 158)}${tela('casa-montada', t.casa_alt2, 'sonhos', 158)}<figcaption>${e(t.casa_legenda)}</figcaption></figure>
 </div>
 <div class="mesa">${opcoes('casa', t.casa_controle, [['comum', t.casa_comum], ['sonhos', t.casa_sonhos]], 'sonhos')}</div>
</section>
<div class="faixa vitrine"><p class="largo">${e(t.vitrine)}</p>${[0, 1, 2].map(i => `<div class="desfile" data-vel="${i % 2 ? -26 : 26}" tabindex="-1"><div class="trilha"><img class="pixel" src="${arte}vitrine-${i}.webp" alt="" width="${c.vitrine[i]}" height="56" loading="lazy" decoding="async"></div></div>`).join('')}</div>

<section id="fazer" class="cor-azul">
 <div class="largo">
  <div class="texto"><h2>${e(t.fazer_h)}</h2><p class="lead">${e(t.fazer_p)}</p></div>
  <ul class="mural">${Object.entries(t.fazer).map(([n, s]) => `<li class="cartao${GRANDES.has(n) ? ' g' : ''}">${laco(n)}<p>${e(s)}</p></li>`).join('')}</ul>
 </div>
</section>

<section id="mundo" data-cena="mundo">
 <div class="largo"><div class="texto"><h2>${e(t.mundo_h)}</h2><p>${e(t.mundo_p)}</p></div></div>
 <div class="fita fixa" tabindex="0" role="region" aria-label="${e(t.mundo_fita)}">${Object.entries(t.ilhas).map(([k, [n, s]]) => `<figure>${tela(ONDE[k], '')}<figcaption><b>${e(n)}</b>${e(s)}</figcaption></figure>`).join('')}</div>
 <div class="mesa so-3d"><p class="onde" role="status"></p>${opcoes('ilha', t.mundo_controle, Object.entries(t.ilhas).filter(([k]) => !['leste', 'porto'].includes(k)).map(([k, [n]]) => [k, n]), 'praia', 'rola')}</div>
</section>

<section id="fundezas" data-cena="fundezas"${c.tem('fundezas') ? ' class="com-foto"' : ''}>
 ${c.tem('fundezas') ? foto('fundezas', t.fundezas_alt) : ''}
 <div class="largo duas"><div class="texto"><h2>${e(t.fundezas_h)}</h2><p>${e(t.fundezas_p)}</p></div>
 ${c.tem('fundezas') ? '' : `<div class="fixa cavernas">${tela('fundas1', t.fundezas_alt)}${tela('fundas2', '')}${tela('fundas3', '')}</div>`}</div>
 <div class="lendas"><p class="largo">${e(t.fundezas_lendas)}</p><div class="desfile" data-vel="22" tabindex="-1"><ul class="trilha">${j.lendas.map(s => `<li>${e(s)}</li>`).join('')}</ul></div></div>
</section>

<section id="moradores" class="cor-grama">
 <div class="largo"><div class="texto"><h2>${e(t.moradores_h)}</h2><p class="lead">${e(t.moradores_p)}</p></div></div>
 ${[0, 1, 2].map(q => `<div class="desfile gentes" data-vel="${q % 2 ? -34 : 30}" tabindex="-1"><ul class="trilha">${j.falas.map((s, i) => i % 3 === q ? `<li><q>${e(s)}</q>${morador(i)}<b>${e(c.nomes[i])}</b></li>` : '').join('')}</ul></div>`).join('')}
</section>

<section id="festas" class="cor-noite">
 <div class="largo">
  <div class="texto"><h2>${e(t.festas_h)}</h2></div>
  <ul class="festas">${Object.entries(t.festas).map(([n, [a, b]]) => `<li class="cartao">${laco(n, n === 'f-fogos' ? 14 : 12, 1)}<p><b>${e(a)}</b>${e(b)}</p></li>`).join('')}</ul>
  <h3 class="meio">${e(t.festas_mundo)}</h3>
 </div>
 <div class="desfile" data-vel="28" tabindex="-1"><ul class="trilha paises">${j.festas.map(([, n, d]) => `<li><b>${e(n)}</b>${e(d)}</li>`).join('')}</ul></div>
</section>

<section id="juntos" class="cor-rosa">
 <div class="largo">
  <div class="duas"><div class="texto"><h2>${e(t.juntos_h)}</h2><p class="lead">${e(t.juntos_p)}</p><p>${e(t.juntos_so)}</p></div>
  <div class="roda">${[[1, 0], [6, 2], [29, 1], [11, 5]].map(([m, f], i) => `<div class="p${i}"><q>${e(j.prontas[f])}</q>${morador(m)}</div>`).join('')}</div></div>
  <h3>${e(t.idades_h)}</h3>
  <ul class="trio idades">${t.idades.map(([a, b]) => `<li class="cartao"><p><b>${e(a)}</b>${e(b)}</p></li>`).join('')}</ul>
  <p class="meio">${e(t.juntos_seg)}</p>
 </div>
</section>

<section id="numeros" class="cor-gema">
 <div class="largo"><h2>${e(t.numeros_h)}</h2><dl>${t.numeros.map(([n, s], i) => `<div><dt>${e(s)}</dt><dd>${morador([3, 12, 20, 27, 34, 41][i])}${e(n)}</dd></div>`).join('')}</dl></div>
</section>

<section id="semnada" class="cor-ceu">
 <div class="largo"><h2 class="so-voz">${e(t.semnada_h)}</h2><ul>${t.semnada.map(s => `<li>${e(s)}</li>`).join('')}</ul>${bando([9, 0, 24, 15, 38])}</div>
</section>

<section id="baixar" class="cor-creme">
 <div class="largo">
  <h2>${e(t.baixar_h)}</h2>
  <div class="caminhos">
   <div class="cartao nav"><h3>${e(t.nav_h)}</h3><p>${e(t.nav_p)}</p><p>${jogar()}</p><p class="miudo">${e(t.nav_dica)}</p><p class="miudo so-outros">${e(t.so_nav)}</p>${tela('praca-outono', '', 'janela')}</div>
   <div class="cartao app"><h3>${e(t.app_h)}</h3><p>${e(t.app_p)}</p><p>${baixar()}</p>
    <dl class="ficha"><div><dt>${e(t.app_ficha.versao)}</dt><dd>${c.apk.versao}</dd></div><div><dt>${e(t.app_ficha.tamanho)}</dt><dd>${c.apk.tamanho}</dd></div><div><dt>${e(t.app_ficha.android)}</dt><dd>${e(t.app_ficha.android_v)}</dd></div><div class="cod"><dt>${e(t.app_ficha.sha)}</dt><dd><code>${c.apk.sha.replace(/(.{8})/g, '$1<wbr>')}</code></dd></div></dl></div>
  </div>
  <div class="antes"><h3>${e(t.antes_h)}</h3><ol>${t.antes.map(([a, b]) => `<li><b>${e(a)}</b> ${e(b)}</li>`).join('')}</ol><p>${e(t.antes_perm)}</p><p>${e(t.antes_save)}</p></div>
 </div>
</section>

<section id="perguntas" class="cor-creme">
 <div class="largo estreito"><h2>${e(t.perguntas_h)}</h2>${t.perguntas.map(([a, b]) => `<details><summary>${e(a)}</summary><p>${e(b)}</p></details>`).join('')}</div>
</section>
</main>

<footer>
 <div class="largo">${bando([5, 18, 30, 22])}
  <p class="marca">Mopalu</p>
  <p class="feito">${e(t.rodape_feito)}</p>
  <p>${jogar()}</p>
  <p>${e(t.rodape_priv)}</p>
  <ul class="elos"><li><a href="${c.jogo}privacidade.html">${e(t.rodape_jogo)}</a></li><li><a href="${c.contato}">${e(t.rodape_contato)}</a></li><li><a href="${r}licencas.txt">${e(t.rodape_lic)}</a></li></ul>
  <p class="miudo">${e(t.rodape_aviso)}</p>
  <p class="miudo">© 2026 Mopalu. ${e(t.rodape_dir)}</p>
 </div>
</footer>
<div id="sugestao" role="region" hidden><p></p><a class="bt principal"></a><button class="bt redondo" aria-label="${e(t.fechar)}">${svg('x')}</button></div>
</body>
</html>
`;
}

export function perdido({linguas, c}) {
  const r = c.raiz;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${c.csp}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Mopalu: 404</title><link rel="icon" href="${r}assets/marca/icone.svg" type="image/svg+xml"><link rel="stylesheet" href="${r}assets/site.css?${c.marca}"><script src="${r}assets/perdido.js?${c.marca}" defer></script>
</head>
<body class="perdido">
<main><i class="gente" data-m="6"></i>
${linguas.map((l, i) => `<div lang="${l.lang}" data-l="${l.id}"${i ? ` class="outra" data-p="${e(l.t.perdido_p)}"` : ''}>${i ? `<p><b>${e(l.t.perdido_h)}</b> <a href="${r}${l.pasta}">${e(l.t.perdido_ir)}</a></p>` : `<h1>${e(l.t.perdido_h)}</h1><p>${e(l.t.perdido_p)}</p><p><a class="bt principal" href="${r}${l.pasta}"><span>${e(l.t.perdido_ir)}</span></a></p>`}</div>`).join('\n')}
</main>
</body>
</html>
`;
}
