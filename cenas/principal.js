/* A porta de entrada das cenas. A página chama:
     await MopaluCenas.iniciar({canvas:'#palco', base:'assets/cenas/', forcar:false})   devolve false quando deve ficar a imagem fixa
     MopaluCenas.controle(nome, valor)   nome: hora (6 a 22), tempo (sol, chuva, neve, bravo), estacao (primavera, verao, outono, inverno),
                                         casa (comum, sonhos), ilha (nome, número, 'proxima', 'anterior', 'girar')
     MopaluCenas.pausar() e .continuar()
   e ouve no document: "mopalu:cena" {tipo:'viva'|'fixa'|'pronta'|'cena'|'estado', cena, ...} e "mopalu:lugar" {id, chegou, x, y}.
   O 3D não escreve texto nenhum (fora o nome do jogo impresso no aparelho). Cena nova: um arquivo cena-*.js e um poe() aqui. */
import {criaPalco} from './palco.js';import {cenaPraca} from './cena-praca.js';import {cenaCasa} from './cena-casa.js';import {cenaMundo} from './cena-mundo.js';import {cenaFundezas} from './cena-fundezas.js';import {poeBase} from './uteis.js';
let S=null,cenas=[],guardados=[];const doc=document.documentElement;
const avisa=(tipo,d={})=>{const lugar=tipo==='lugar';document.dispatchEvent(new CustomEvent(lugar?'mopalu:lugar':'mopalu:cena',{detail:lugar?d:{tipo,...d}}))};
const fixa=()=>{doc.classList.remove('cenas-vivas');doc.classList.add('cenas-fixas');avisa('fixa');return false};
const M=window.MopaluCenas={vivo:false,ILHAS:['praia','montanha','coqueiros','vulcao','flores','gelada','piratas','estrelas','ilhota'],
async iniciar(o={}){if(S)return true;const cv=typeof o.canvas==='object'&&o.canvas||document.querySelector(o.canvas||'#palco'),quieto=o.quieto??matchMedia('(prefers-reduced-motion:reduce)').matches;if(!cv||!o.forcar&&(quieto||navigator.connection?.saveData))return fixa();
 poeBase(o.base||'assets/cenas/');try{S=criaPalco({cv,quieto,guarda:!!window.__foto,avisa,caiu(){M.vivo=false;fixa()}})}catch(e){S=null;return fixa()}
 cenas=[cenaPraca(S.R),cenaCasa(S.R),cenaMundo(S.R),cenaFundezas(S.R)];for(const c of cenas)S.poe(c);M.cenas=cenas;M.S=S;
 return new Promise(ok=>{const f=ev=>{if(ev.detail.tipo!=='pronta')return;document.removeEventListener('mopalu:cena',f);requestAnimationFrame(()=>{doc.classList.remove('cenas-fixas');doc.classList.add('cenas-vivas');/* a imagem fixa saiu e a dica entrou */S.e.reencaixa();M.vivo=true;for(const g of guardados)M.controle(...g);guardados=[];avisa('viva');ok(true)})};document.addEventListener('mopalu:cena',f);S.e.pinta(60)})},
controle(nome,valor){if(!S)return void guardados.push([nome,valor]);for(const c of cenas)if(c.controle){const f=()=>{c.controle(nome,valor,S.e);S.e.pinta(60)};if(c.pronta)f();else(c.fila??=[]).push(f)}},
aparelho:()=>cenas[0]?.ap?.caixa(S.e),estado:()=>Object.assign({},...cenas.filter(c=>c.pronta).map(c=>c.estado?.())),pausar(){S?.pausa(true)},continuar(){S?.pausa(false)}};
document.addEventListener('mopalu:cena',e=>{if(e.detail.tipo==='pronta')for(const c of cenas)if(c.pronta&&c.fila){const l=c.fila;c.fila=null;l.forEach(f=>f())}});
document.dispatchEvent(new CustomEvent('mopalu:cena',{detail:{tipo:'carregada'}}));
