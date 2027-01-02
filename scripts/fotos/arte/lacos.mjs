import fs from 'node:fs';import {navegador} from './testes/apoio.mjs';import {servirJogo} from './testes/arquivos.mjs';
const OUT=process.env.OUT,SO=process.env.SO?new RegExp(process.env.SO):null,N=+(process.env.N||12);fs.mkdirSync(OUT,{recursive:true});
const s=await servirJogo(),nav=await navegador(false),ctx=await nav.newContext({viewport:{width:412,height:870},locale:'pt-BR',bypassCSP:true}),pg=await ctx.newPage();pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.route('**/praca.js',r=>{const t=fs.readFileSync('jogo/praca.js','utf8'),a='T:{sprite,colOf,';if(t.split(a).length!==2)throw Error('praca.js mudou');return r.fulfill({contentType:'text/javascript',body:t.replace(a,'T:{low,'+a.slice(3))})});
await pg.goto(s.url+'/#lab');console.log(1);await pg.waitForFunction(()=>window.__mopalu);
await pg.evaluate(()=>{MopaluLang.set('pt');[...document.querySelectorAll('#cast button')].find(b=>b.textContent==='Astro').click();const D=__mopalu,S=D.S;S.P.name='NINO';S.owner='LIA';S.pts=3480;S.t=Date.UTC(2027,3,14,14);D.bulk(false);Object.assign(D.PZ.lab,{h:14,rain:false,sea:3,full:true})});
await pg.click('#out');await pg.waitForFunction(()=>__mopalu.ui.mode==='praca');
await pg.evaluate(()=>{const P=__mopalu.PZ,T=P.T,z=__mopalu.S.pz;T.shut();T.scene=null;z.wel=z.paisP=z.psH=z.vu=z.v7=z.f7=1;z.cobV=1;z.nov=9;z.lar={t:'ap',n:2,i:3};__mopalu.S.g=__mopalu.S.P.g='M';z.wear={hat:'palha'};z.bichos=[{id:1,k:'gato',c:0,n:'MIA',fo:90,ca:90,ac:1,ga:0},{id:2,k:'cao',c:1,n:'BOB',fo:90,ca:90,ac:0,ga:0},{id:3,k:'cavalo',c:0,n:'SOL',fo:90,ca:90,ac:0,ga:0},{id:4,k:'coelho',c:0,n:'LUA',fo:90,ca:90,ac:0,ga:0}];z.obras={jogos:1,estufa:1,spa:1};z.pan={Tomate:9,Morango:9,Peixe:9,Milho:9,Cenoura:9,Cogumelo:9,'Abóbora':9};z.gal=0});
await pg.waitForTimeout(3000);
const {default:L}=await import(process.env.CENAS);
for(const [n,f,o={}] of L){if(SO&&!SO.test(n))continue;try{
 const r=await pg.evaluate(async([src,o,N])=>{const D=__mopalu,P=D.PZ,T=P.T,S=D.S,z=S.pz,L=P.lab,H=window.Historias;T.shut();T.scene=null;P.TEMPO.cancela();P.DAT.lab=null;Object.assign(L,{h:14,rain:false,sea:0,ev:null});P.CASA.modo(0);T.my.rest=null;T.my.bike=T.my.boat=false;T.my.cav=null;T.my.dance=0;z.lar={t:'ap',n:2,i:3};z.sai=0;
  const A=()=>P.key('A'),op=re=>{const i=T.menu?.opts.findIndex(q=>re.test(q[0]));if(i==null||i<0)throw Error('sem '+re+' em '+(T.menu?.title)+': '+T.menu?.opts?.map(q=>q[0]).join('|'));T.menu.opts[i][1]()};
  const leva=(x,y,d)=>{y>84&&0;T.place(T.my,x,y);if(d)T.my.dir=d;T.tick(.05)},longe=(x,y)=>{P.MUNDO.leva(x,y);T.tick(.05)},anda=(x,y)=>{T.my.dir=[x,y]};
  const q=async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},w=async s=>{for(let i=0;i<s*20;i++){T.tick(.05);if(i%10==0)await q()}};
  const ctx={D,P,T,S,z,L,H,A,op,leva,longe,q,w,my:T.my};
  await (eval(src))(ctx);await w(o.seg??1);
  const cv=document.createElement('canvas'),[X,Y,W,Hh]=o.c||[16,40,128,96];const n=o.n||N;cv.width=W*n;cv.height=Hh;const g=cv.getContext('2d');g.imageSmoothingEnabled=false;
  const cheio=document.createElement('canvas');cheio.width=160;cheio.height=176;
  for(let i=0;i<n;i++){if(o.cada)await (eval(o.cada))(ctx,i);T.tick(o.dt||.09);await q();if(!i)cheio.getContext('2d').drawImage(T.low,0,0);g.drawImage(T.low,X,Y,W,Hh,i*W,0,W,Hh)}
  return [cv.toDataURL(),cheio.toDataURL(),T.my.x+','+T.my.y,T.menu?.title]},[f.toString(),{...o,cada:o.cada?.toString()},N]);
 fs.writeFileSync(`${OUT}/${n}.png`,Buffer.from(r[0].split(',')[1],'base64'));fs.writeFileSync(`${OUT}/${n}--cheio.png`,Buffer.from(r[1].split(',')[1],'base64'));console.log('ok',n,r[2],r[3]||'')}catch(e){console.log('FALHA',n,e.message.slice(0,400))}}
await nav.close();await s.parar();process.exit();
