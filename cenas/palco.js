/* O palco único: um contexto WebGL preso atrás da página. Cada seção com data-cena abre uma fresta nele, do tamanho dela, e a cena daquela seção
   é desenhada só ali: rolando, uma cena empurra a outra sem corte e sem prender a página. Uma cena é
   {secoes:[nomes], carrega(), anda(e), desenha(e), mede(e), toque(ev,e), baixo, move, solta}. "e.sec" traz, por seção, quanto dela já passou. */
import * as N from 'three';import {clamp} from './uteis.js';
export function criaPalco({cv,quieto,guarda,caiu,avisa}){
const R=new N.WebGLRenderer({canvas:cv,antialias:true,alpha:true,stencil:true,powerPreference:'low-power',preserveDrawingBuffer:guarda});R.setClearColor(0,0);R.autoClear=false;R.info.autoReset=false;
const cenas=[],secs=[...document.querySelectorAll('[data-cena]')].map(el=>({el,nome:el.dataset.cena,l:0,top:0,h:1}));for(const s of secs)if(!s.el.style.touchAction)s.el.style.touchAction='pan-y';
const e={R,W:0,H:0,vh:0,dpr:0,t:0,dt:0,vivo:!quieto,quieto,toque:null,sec:Object.fromEntries(secs.map(s=>[s.nome,s])),avisa,sujo:0,pinta:(n=40)=>{sujo=Math.max(sujo,n);pede()}};
let lim=innerWidth<800?1.25:2,sujo=3,pausa=false,ult=0,ped=0,cont=0,ini=0,atual=null,suave=scrollY,morto=false;
const mede=()=>{const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,lim);e.vh=innerHeight;/* a mesma conta do site.css: deitado, o texto do topo fica ao lado do aparelho */e.larg=matchMedia('(min-width:600px) and (min-aspect-ratio:11/10)').matches;if(!w||w===e.W&&h===e.H&&d===e.dpr)return false;Object.assign(e,{W:w,H:h,dpr:d});R.setPixelRatio(d);R.setSize(w,h,false);/* outro tamanho de tela: nasce no lugar certo, sem escorregar do antigo */for(const s of secs)s.c=s.f=null;for(const c of cenas)c.mede?.(e);sujo=Math.max(sujo,3);return true};
/* a rolagem da página é a do aparelho; só a cena a segue com um pouco de maciez */
/* o que sobra livre na seção entre o texto e os controles, para a cena se encaixar ali (só em pé): c = quanto o centro desce, f = a altura livre */
let relogio=0;const espaco=()=>{const pe=e.W/e.H<1.1||!e.larg;for(const s of secs){let y0=0,y1=Math.min(1,s.h/e.vh);if(pe&&s.h<e.vh*1.45){const T=s.el.getBoundingClientRect().top;for(const q of s.el.querySelectorAll('.texto,.mesa,[data-ocupa]')){const r=q.getBoundingClientRect();if(!r.height||r.bottom-T>e.vh*1.45)continue;const a=(r.top-T)/e.vh,b=(r.bottom-T)/e.vh;if(q.matches('.texto'))y0=Math.max(y0,b);else y1=Math.min(y1,a)}if(y1-y0<.28){const m=(y0+y1)/2;y0=m-.14;y1=m+.14}}else y0=0,y1=1;const c=(y0+y1)/2-.5,f=y1-y0;s.c=s.c==null?c:s.c+(c-s.c)*.15;s.f=s.f==null?f:s.f+(f-s.f)*.15;if(Math.abs(c-s.c)<.002)s.c=c}};
/* desloca o desenho para o centro do espaço livre */
e.encaixa=(cam,c)=>{const y=Math.round(c*e.vh+(e.vh-e.H)/2);cam.setViewOffset(e.W,e.H,0,-y,e.W,e.H)};
const lugar=()=>{if(sujo>30||++relogio%6===0||secs[0]?.c==null)espaco();const d=quieto?0:suave-scrollY;for(const s of secs){const r=s.el.getBoundingClientRect();s.top=r.top;s.h=r.height;const t=r.top-d,v=e.vh;s.l=s.h>v*1.2?clamp(-t/(s.h-v)):clamp((v-t)/(v+s.h));s.curta=s.h<=v*1.45;const meio=t<v*.35&&t+s.h>v*.65;s.visto=meio?(s.visto||0)+e.dt:t>v||t+s.h<0?0:s.visto||0;s.m=clamp((v*.6-t)/Math.max(1,s.h-v*.4))}};
function quadro(t){e.dt=Math.max(0,Math.min(.05,ult?(t-ult)/1000:.016));ult=t;e.vivo=!(pausa||quieto);if(e.vivo)e.t+=e.dt;suave+=(scrollY-suave)*(guarda?1:1-Math.pow(.0008,e.dt));if(Math.abs(suave-scrollY)<.5)suave=scrollY;lugar();e.sujo=sujo;
 R.info.reset();R.setScissorTest(false);R.clear();let meio=null,k=0;
 for(const c of cenas){let a=1e9,b=-1e9;for(const n of c.secoes){const s=e.sec[n];if(!s)continue;a=Math.min(a,s.top);b=Math.max(b,s.top+s.h)}if(a>e.vh*2.2||b<-e.vh*1.2)continue;c.perto??=c.carrega().then(()=>{c.pronta=true;c.mede?.(e);avisa('pronta',{cena:c.secoes[0]});e.pinta()},x=>{console.error(x)});
  const y0=Math.max(0,a),y1=Math.min(e.H,b);if(!c.pronta||y1-y0<1)continue;if(a<e.vh/2&&b>e.vh/2)meio=c;e.fresta=[0,e.H-y1,e.W,y1-y0];if(k++)R.clearDepth();try{c.anda(e);R.setScissorTest(true);R.setScissor(...e.fresta);R.clear(false,true,true);c.desenha(e)}catch(x){console.error(x);c.pronta=false}}
 R.setScissorTest(false);e.meio=meio;let n=null;for(const s of secs)if(s.top<=e.vh/2&&s.top+s.h>e.vh/2)n=s.nome;if(n!==atual){atual=n;avisa('cena',{cena:n})}
 window.__cenas={tri:R.info.render.triangles,cham:R.info.render.calls,dpr:e.dpr,cena:atual,quadros:(window.__cenas?.quadros||0)+1};if(sujo>0)sujo--}
/* a cada segundo vê se o celular dá conta: duas medidas ruins seguidas, ou uma muito ruim (menos de 14 quadros), baixam a densidade; três boas a sobem.
   No piso da densidade, três medidas seguidas abaixo de 20 quadros por segundo devolvem a imagem fixa. Não conta a medida com cena carregando nem com um
   buraco grande (a aba voltou, o aparelho engasgou). Mudar o tamanho apaga o palco: por isso a conta vem sempre antes do quadro */
let mau=0,bom=0,fraco=0,caiuq=false,buraco=0,antes=0;
const cai=()=>{if(morto)return;morto=true;R.setScissorTest(false);R.clear();caiu()};
const conta=t=>{if(!ini){ini=antes=t;cont=buraco=0}buraco=Math.max(buraco,t-antes);antes=t;cont++;if(t-ini<=1000)return;const q=cont*1000/(t-ini),vale=!guarda&&e.vivo&&buraco<900&&!cenas.some(c=>c.perto&&!c.pronta);ini=t;cont=buraco=0;if(!vale)return void(mau=bom=fraco=0);
 mau=q<26?mau+1:0;bom=q>50?bom+1:0;fraco=lim<.8&&q<20?fraco+1:0;if(fraco>2)return cai();if((mau>1||mau&&q<14)&&lim>.8){lim=lim>1.2&&q>=14?1:.75;mau=0;caiuq=true;mede()}else if(bom>2&&!caiuq&&lim<2){lim=2;mede()}};
const visivel=()=>secs.some(s=>{const r=s.el.getBoundingClientRect();return r.bottom>-innerHeight*1.2&&r.top<innerHeight*2.2}),naTela=()=>secs.some(s=>{const r=s.el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight});
function laco(t){ped=0;if(morto)return;if(document.hidden||!visivel()){if(sujo){sujo=0;R.setScissorTest(false);R.clear()}ult=ini=0;mau=fraco=0;return}const na=naTela();if(na)conta(t);else ini=0;if(morto)return;if(na?(e.vivo&&!pausa||sujo||suave!==scrollY):sujo||cenas.some(c=>!c.perto))quadro(t);
 if(na||sujo)pede()}
function pede(){if(!ped)ped=requestAnimationFrame(laco)}
const deControle=t=>t.closest?.('a,button,input,select,textarea,summary,label,[data-controle],[data-livre]');
addEventListener('pointerdown',ev=>{if(morto)return;const s=ev.target.closest?.('[data-cena]');if(!s||deControle(ev.target)||ev.button>0)return;const c=cenas.find(c=>c.pronta&&c.secoes.includes(s.dataset.cena));if(!c?.toque)return;e.toque={c,x:ev.clientX,x0:ev.clientX,y0:ev.clientY,s:performance.now(),sec:s.dataset.cena};c.baixo?.(ev,e);e.pinta()});
addEventListener('pointermove',ev=>{const a=e.toque;if(!a)return;const dx=ev.clientX-a.x;a.x=ev.clientX;a.c.move?.(ev,dx,e);e.pinta()});
const solta=ev=>{const a=e.toque;if(!a)return;e.toque=null;if(ev.type==='pointerup'&&Math.hypot(ev.clientX-a.x0,ev.clientY-a.y0)<9&&performance.now()-a.s<600)a.c.toque(ev,e,a);a.c.solta?.(a,e);e.pinta()};addEventListener('pointerup',solta);addEventListener('pointercancel',solta);
const ray=new N.Raycaster,mp=new N.Vector2;e.mira=(ev,cam)=>{const r=cv.getBoundingClientRect();mp.set((ev.clientX-r.left)/r.width*2-1,1-(ev.clientY-r.top)/r.height*2);ray.setFromCamera(mp,cam);return ray};
const pv=new N.Vector3;e.naTela=(x,y,z,cam)=>{pv.set(x,y,z).project(cam);return{x:(pv.x+1)/2*e.W,y:(1-pv.y)/2*e.H}};
/* põe [x, y, z] num ponto da tela (0 a 1, da altura visível), a uma distância da câmera */
e.ponto=(x,y,d,cam)=>pv.set(x*2-1,1-y*e.vh/e.H*2,.5).unproject(cam).sub(cam.position).normalize().multiplyScalar(d).add(cam.position);
addEventListener('scroll',()=>e.pinta(3),{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)e.pinta(3)});new ResizeObserver(()=>{if(mede()&&!morto&&!document.hidden)quadro(performance.now());e.pinta(3)}).observe(cv);addEventListener('resize',()=>{mede();e.pinta(3)});
cv.addEventListener('webglcontextlost',ev=>{ev.preventDefault();cai()});mede();
return{e,R,poe:c=>{if(c.secoes.some(n=>e.sec[n]))cenas.push(c)},pausa:v=>{pausa=v;ult=0;e.pinta()}}}
