// Tira do próprio jogo o mundo em volta da cidade (a orla, a praia, o mar, as terras do leste e as ilhas, em miniatura), nas quatro estações, e grava num json.
// Uso: node entorno.mjs <mopalu-sistema com npm ci> <saida.json>
import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const [,,REPO,OUT]=process.argv,{abre}=await import(pathToFileURL(path.resolve(REPO,'video/base.mjs')).href),a=await abre();
const r=await a.pg.evaluate(()=>{
 const P=__mopalu.PZ,T=P.T,TR=Terras,M=PracaMapa,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},LESTE=134;
 const caixa=im=>{let x0=999,y0=999,x1=-1,y1=-1;const d=im.data,W=im.width;for(let y=0;y<im.height;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>200){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return x1<0?null:[x0,y0,x1-x0+1,y1-y0+1]},corta=(im,b)=>{const c=mk(im.width,im.height);c.getContext('2d').putImageData(im,0,0);const q=mk(b[2],b[3]);q.getContext('2d').drawImage(c,-b[0],-b[1]);return q.toDataURL()};
 const S={objs:[],W:M.N,H:84};let g='';for(let y=0;y<84;y++)for(let x=0;x<M.N;x++)g+=String.fromCharCode(48+M.at(x,y));S.g=g;
 /* de cada tipo de chão, um pedaço de 2 por 2 quadros que seja só dele, em cada estação */
 S.chao={};const tipos=[...new Set([...g].map(c=>c.charCodeAt(0)-48))].sort((a,b)=>a-b);for(const v of tipos){let m=null,mn=-1e9;for(let y=1;y<82;y+=2)for(let x=1;x<M.N-2;x+=2){let n=0;for(let j=-1;j<3;j++)for(let i=-1;i<3;i++)if(M.at(x+i,y+j)===v)n+=i>=0&&i<2&&j>=0&&j<2?10:1;if(v===3&&y<60)n-=20;if(n>mn){mn=n;m=[x,y]}}S.chao[v]=[0,1,2,3].map(s=>{const c=mk(32,32);M.chao(c.getContext('2d'),s,m[0]*16,m[1]*16,32,32);return c.toDataURL()})}
 /* as peças de fora da maquete da cidade */
 const fora=M.O.filter(o=>o.y+o.h<=84&&o.x<44&&!(o.x>=2&&o.x+o.w<=42&&o.y>=2&&o.y+o.h<=40&&!['tele','palm'].includes(o.k)));
 const extra=['tele','chalm','pine','chale'].map(k=>M.O.find(o=>o.k===k&&o.y>84)).filter(Boolean);
 const des=(o,s)=>T.desObj(o,s,o.x*16+o.w*8-80,(o.y+o.h)*16-150),poe=(l,ex)=>{const im=[];for(const h of[11,21])for(const s of[0,1,2,3]){P.lab.h=h;P.lab.sea=s;for(let i=0;i<3;i++)__anda(33);im.push(l.map(o=>{const q=des(o,s),b=caixa(q);return b&&{q,b}}))}l.forEach((o,i)=>{const v=im.slice(0,4).map(q=>q[i]);if(v.every(Boolean))S.objs.push({k:o.k,id:o.id,x:o.x,y:o.y,w:o.w,h:o.h,ex,v:v.map(({q,b},s)=>({ox:b[0]-80,oy:150-b[1]-b[3],dia:corta(q,b),noi:corta(im[4+s][i].q,b)}))})})};for(let i=0;i<fora.length;i+=40)poe(fora.slice(i,i+40));poe(extra,1);
 const est={ma:['vilaM','velhaM','ruinaM'],co:[],se:[],fe:{},do:{},est:[0,0,0,0],le:{},casa0:true,esp:false,sino:0},cv=mk(420,360),gx=cv.getContext('2d',{willReadFrequently:true}),RR=(a,b,w,h,c)=>{gx.fillStyle=c;gx.fillRect(Math.round(a),Math.round(b),Math.ceil(w),Math.ceil(h))};
 const terra=(o,s,nt)=>{gx.setTransform(1,0,0,1,0,0);gx.clearRect(0,0,420,360);TR.desenha(RR,gx,o,120,300-o.h*16,s,1.3,est,nt);const im=gx.getImageData(0,0,420,360),b=caixa(im);return b&&{im,b}};
 const pega=(o,ilha)=>{try{const v=[0,1,2,3].map(s=>{const d=terra(o,s,0),n=terra(o,s,1)||d;return d&&{ox:d.b[0]-120-o.w*8,oy:300-d.b[1]-d.b[3],dia:corta(d.im,d.b),noi:corta(n.im,d.b)}});if(v.every(Boolean))S.objs.push({k:o.k,id:o.id,x:o.x,y:o.y,w:o.w,h:o.h,ilha,v})}catch{}};
 for(const o of TR.O)if(o.y+o.h<=84&&o.x<LESTE)pega(o);
 S.ilhas={};for(const[n,x,y,w,h]of[['porto',44,150,44,30],['coqueiros',88,149,32,25],['vulcao',121,149,29,26],['flores',146,149,29,25],['gelada',44,179,33,25],['piratas',78,179,34,25],['estrelas',114,179,34,25]]){const c=mk(w*4,h*4),q=mk(w*16,h*16);M.chao(q.getContext('2d'),n==='gelada'?2:0,x*16,y*16,w*16,h*16);c.getContext('2d').drawImage(q,0,0,w*4,h*4);let a='';for(let j=0;j<h;j++)for(let i=0;i<w;i++)a+=[3,10].includes(M.at(x+i,y+j))?'.':'#';S.ilhas[n]={x,y,w,h,q:a,chao:c.toDataURL()};
  const l=TR.O.filter(o=>o.x>=x&&o.x+o.w<=x+w&&o.y>=y&&o.y+o.h<=y+h);l.sort((a,b)=>b.w*b.h-a.w*a.h);for(const o of l.slice(0,30))pega(o,n)}
 return S});
fs.writeFileSync(OUT,JSON.stringify(r));const n={};for(const o of r.objs)n[o.k]=(n[o.k]||0)+1;console.log(r.objs.length,JSON.stringify(n),Object.keys(r.chao).join());await a.fim();process.exit()
