// A 404: põe o idioma do aparelho na frente e acende uma lanterna debaixo do dedo.
const m = document.querySelector('main'), k = (navigator.language || 'en').slice(0, 2), g = document.querySelector('.gente');
g.style.setProperty('--m', g.dataset.m); g.classList.add('vis');
const minha = document.querySelector(`[data-l="${k}"].outra`), dela = document.querySelector('[data-l]:not(.outra)');
if (minha) { // troca os dois de lugar, sem mudar o resto da lista
  const t = [[dela.querySelector('h1'), minha.querySelector('b')], [dela.querySelector('a span'), minha.querySelector('a')]]; for (const [a, b] of t) [a.textContent, b.textContent] = [b.textContent, a.textContent];
  const a = dela.querySelector('a'), b = minha.querySelector('a'); [a.href, b.href] = [b.href, a.href]; dela.querySelector('h1+p').textContent = minha.dataset.p; [dela.lang, minha.lang] = [minha.lang, dela.lang];
}
{ const r = g.getBoundingClientRect(); m.style.setProperty('--y', `${r.top + r.height / 2 + scrollY}px`); } // a luz começa em cima dele
addEventListener('pointermove', ev => { const r = m.getBoundingClientRect(); m.style.setProperty('--x', `${ev.clientX - r.left}px`); m.style.setProperty('--y', `${ev.clientY - r.top}px`); });
