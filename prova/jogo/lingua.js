/* Idiomas: o jogo é escrito em português e traduzido na hora de desenhar. As traduções vêm de textos.js. */
(()=>{"use strict";
const NAMES={pt:"Português",en:"English",es:"Español",fr:"Français",de:"Deutsch",it:"Italiano",nl:"Nederlands",pl:"Polski"},K=window.MopaluKeys||[],D=window.MopaluDict||{},has=k=>k==="pt"||!!D[k];
let L="pt";try{L=localStorage.getItem("mopalu-lang")||""}catch{}if(!has(L)||!NAMES[L]){const l=(navigator.languages||[navigator.language||"en"]).map(s=>s.slice(0,2).toLowerCase()).find(k=>NAMES[k]&&has(k));L=l||(has("en")?"en":"pt")}
/* o bichinho é "ele" ou "ela": a variante da fêmea vem do textos.js, escolhida só aqui, pelo sexo do bichinho desta casa. O texto que fala do
   bichinho de outra pessoa, ou de uma geração que já foi, leva o sexo dele na frente (MopaluDe). */
const DE={F:"\uE001",M:"\uE002"},E=window.MopaluEla||{};let quem=()=>"M",ultS="M";const sexo=()=>quem()==="F"?"F":"M";
window.MopaluDe=(g,s)=>(DE[g]||"")+s;
let TB={},nodes=[],cb=()=>{};
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function load(){TB={M:monta(D[L]),F:monta(D[L]||K,E[L]||{})}}
function monta(d,fem){const M=new Map(),pats=[],t={M,pats,cache:new Map(),so:!!d};if(!d)return t;K.forEach((k,i)=>{const v=fem?.[i]||d[i];if(!v)return;if(/\{\d\}/.test(k)){const ord=[...k.matchAll(/\{(\d)\}/g)].map(m=>+m[1]);pats.push({re:new RegExp("^"+k.split(/\{\d\}/).map(esc).join(/* "2 de 3" é só de número: senão "Flor de cerejeira" vira "2 sur 3" */k==="{0} de {1}"?"(\\d+)":"(.+?)")+"$"),v,ord,n:k.replace(/\{\d\}/g,"").length})}else M.set(k,v)});pats.sort((a,b)=>b.n-a.n);return t}
function tr(s,g){if(s==null)return"";s=String(s);g=s.includes(DE.F)?"F":s.includes(DE.M)?"M":g||sexo();if(/[\uE001\uE002]/.test(s)){/* a data do diário fica fora da marca */s=s.replace(/[\uE001\uE002]/g,"")}
 const{M,pats,cache,so}=TB[g];if(!so)return s;if(cache.has(s))return cache.get(s);let o=M.get(s);
 if(o==null){const m=s.match(/^(\d\d\/\d\d) (\d\d)h (.+)$/);if(m)o=`${m[1]} ${m[2]}h ${tr(m[3],g)}`}
 if(o==null){const m=s.match(/^(.+): (\d+\/\d+)$/);if(m)o=`${tr(m[1],g)}: ${m[2]}`}
 /* nome de móvel com a linha: cada lado é um texto */
 if(o==null){const m=s.match(/^(.+?) · (.+)$/);if(m)o=`${tr(m[1],g)} · ${tr(m[2],g)}`}
 if(o==null)for(const p of pats){const m=s.match(p.re);if(m){o=p.v;p.ord.forEach((n,i)=>{o=o.split("{"+n+"}").join(tr(m[i+1],g))});break}}
 if(o==null){o=s;if(window.__miss&&L!=="pt")window.__miss.add(s)}if(cache.size>3000)cache.clear();cache.set(s,o);return o}
window.MopaluTr=s=>tr(s);
function page(){document.documentElement.lang=L==="pt"?"pt-BR":L;for(const n of nodes){if(n.t)n.n.nodeValue=n.a+tr(n.t)+n.b;else n.n.setAttribute(n.at,tr(n.v))}}
window.MopaluLang={get:()=>L,sexo,/* quem diz o sexo é o game.js; a cada quadro, só olha se mudou */de(f){quem=f},confere(){if(sexo()===ultS)return;ultS=sexo();page();cb()},name:()=>NAMES[L],list:()=>Object.entries(NAMES).filter(([k])=>has(k)),set(k){L=k;try{localStorage.setItem("mopalu-lang",k)}catch{}load();page();const s=document.getElementById("lang");if(s)s.value=k;cb()},
 start(f){cb=f;const w=document.createTreeWalker(document.querySelector("main"),NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest("script,style,#bench,#lang,#hint,#log,#pw,#ft,#fuv,#idv,#saldo,#fundos,#idiomas,.zoo,h1,.lcd")||!/[A-Za-zÀ-ú]{2}/.test(n.nodeValue)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});let n;while(n=w.nextNode()){const m=n.nodeValue.match(/^(\s*)([\s\S]*?)(\s*)$/);nodes.push({n,a:m[1],t:m[2].replace(/\s+/g," "),b:m[3]})}
  for(const e of document.querySelectorAll("main [placeholder],main [aria-label]:not(#lang)")){for(const at of["placeholder","aria-label"])if(e.hasAttribute(at)&&/[a-zà-ú]{3}/.test(e.getAttribute(at)))nodes.push({n:e,at,v:e.getAttribute(at)})}
  const s=document.getElementById("lang");if(s){for(const[k,v]of this.list()){const o=document.createElement("option");o.value=k;o.textContent=v;s.append(o)}s.onchange=()=>this.set(s.value)}load();page();if(s)s.value=L}};
load()})();
