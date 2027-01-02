// As folhas de bichinhos, moradores e ícones do site, e as frases do jogo nos 8 idiomas. Roda dentro de uma cópia do repositório do jogo.
import fs from 'node:fs';import {navegador} from './testes/apoio.mjs';import {servirJogo} from './testes/arquivos.mjs';
const OUT=process.env.OUT;fs.mkdirSync(OUT,{recursive:true});
const s=await servirJogo(),nav=await navegador(false),ctx=await nav.newContext({viewport:{width:412,height:870},locale:'pt-BR',bypassCSP:true}),pg=await ctx.newPage();
await pg.goto(s.url+'/#lab');await pg.waitForFunction(()=>window.__mopalu);
await pg.evaluate(()=>{MopaluLang.set('pt');[...document.querySelectorAll('#cast button')].find(b=>b.textContent==='Astro').click();const D=__mopalu,S=D.S;S.P.name='NINO';S.owner='LIA';S.pts=3480;S.t=Date.UTC(2027,3,14,14);D.bulk(false);D.PZ.lab.h=14});
await pg.click('#out');await pg.waitForFunction(()=>__mopalu.ui.mode==='praca');await pg.waitForTimeout(800);
const r=await pg.evaluate(RES=>{const P=__mopalu.PZ,T=P.T,A=MopaluArt,M=P.MAIS,tela=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},ids=Object.keys(A.C),out={};
 const W=24,H=28,poe=(g,id,ex,q,cor,roupa,x,y)=>{g.drawImage(T.sprite(id,ex,q,0,cor),x+3,y+H-19);if(roupa)M.dress(g,id,x+4,y+H-18,roupa)};
 // 1. as 52 formas em cinza-marca (a cor entra na página) x chapéus x 2 quadros
 const CH=[null,{hat:'palha'},{hat:'cartola'},{hat:'bone'},{hat:'touca'},{hat:'laco'},{hat:'flores'}],COR='#ff00ff';
 for(let i=0;i<CH.length;i++){const c=tela(W*26,H*4),g=c.getContext('2d');ids.forEach((id,k)=>{for(const q of[0,1])poe(g,id,k%3?'ok':'joy',q,COR,CH[i],(k%26)*W,((k/26|0)*2+q)*H)});out['formas-'+i]=c.toDataURL()}
 // 2. os 45 moradores, com a roupa deles: 26 da cidade e 19 do leste e das ilhas
 const mor=[...RES.map(([id,n,f,,de])=>({id,n,de,f,cor:T.colOf(f),w:M.WRr[id]||null,l:M.ST[id]})),...Historias.MO.map(m=>({id:m.id,n:m.n,f:m.f,cor:m.col||T.colOf(m.f),w:m.w,l:m.l}))],c=tela(W*mor.length,H*2),g=c.getContext('2d');
 mor.forEach((m,i)=>{for(const q of[0,1])poe(g,m.f,i%3?'joy':'ok',q,m.cor,m.w,i*W,q*H)});out.moradores=c.toDataURL();
 // 3. a linha da vida: o ovo não está aqui (é desenhado na página)
 return {out,ids:ids.map(id=>({id,n:A.C[id].n,st:A.C[id].st,cor:T.colOf(id)})),mor}},fs.readFileSync('jogo/praca.js','utf8').match(/const RES=`([^`]+)`/)[1].split(';').map(s=>s.split('|')));
console.log(r.mor.length,'moradores');
for(const k in r.out)fs.writeFileSync(`${OUT}/${k}.png`,Buffer.from(r.out[k].split(',')[1],'base64'));fs.writeFileSync(OUT+'/dados.json',JSON.stringify({ids:r.ids,mor:r.mor}));
await nav.close();await s.parar();process.exit();
