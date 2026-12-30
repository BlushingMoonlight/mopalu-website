/* Uma maquete: os desenhos do jogo recortados com espessura, o chão de verdade em degraus e a sombra, em três chamadas de desenho.
   dados = {sp, cores, W, H, inst} da folha; lugar = {w, h, q ou caixa ou degraus}. As medidas são em quadros de 16 pontos. */
import * as N from 'three';import {hex} from './uteis.js';import {AMOSTRA,LUZ,textura} from './luz.js';
export const novo=()=>({p:[],c:[],a:[],k:[],i:[],n:0});
export const quad=(B,v,c,a,k)=>{for(let q=0;q<4;q++){B.p.push(v[q][0],v[q][1],v[q][2]);const d=c.length===4?c[q]:c;B.c.push(d[0],d[1],d[2]);B.a.push(a[0],a[1],a[2],a[3]||0);B.k.push(k[0],k[1])}const n=B.n;B.i.push(n,n+1,n+2,n,n+2,n+3);B.n+=4};
/* k: x = face (0 desenho, 1 cima, 2 esquerda, 3 direita, 4 frente lisa, 5 desenho deitado, 6 verso), y = jeito (1 planta, 2 poste, 9 brilha sempre) */
export function peca(B,D,s,x,y,z,f,deita,j,a,verso){const[ax,ay,w,h,L]=D.sp[s],W=D.W,H=D.H,u=[[ax,ay+h],[ax+w,ay+h],[ax+w,ay],[ax,ay]].map(([a,b])=>[a/W,b/H,0]),e=v=>v.map(p=>p.map(q=>q/16));D.rgb??=D.cores.map(q=>hex('#'+q));
 if(deita)quad(B,e([[x,y+f,z],[x+w,y+f,z],[x+w,y+f,z-h],[x,y+f,z-h]]),u,a,[5,j]);else{quad(B,e([[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]]),u,a,[0,j]);if(verso)quad(B,e([[x,y,z-f],[x+w,y,z-f],[x+w,y+h,z-f],[x,y+h,z-f]]),u,a,[6,j])}
 for(let i=0;i<L.length;i+=5){const t=L[i],q=L[i+1],b0=L[i+2],b1=L[i+3],c=D.rgb[L[i+4]];let v,k;
  if(deita){const Z=z-h+q,zz=b=>z-h+b,A=y,F=y+f;if(t===0)continue;if(t===3){v=[[x+b0,A,Z+1],[x+b1,A,Z+1],[x+b1,F,Z+1],[x+b0,F,Z+1]];k=4}else if(t===1){v=[[x+q,A,zz(b0)],[x+q,A,zz(b1)],[x+q,F,zz(b1)],[x+q,F,zz(b0)]];k=2}else{v=[[x+q+1,A,zz(b1)],[x+q+1,A,zz(b0)],[x+q+1,F,zz(b0)],[x+q+1,F,zz(b1)]];k=3}}
  else{const T=y+h;if(t===3)continue;if(t===0){v=[[x+b0,T-q,z],[x+b1,T-q,z],[x+b1,T-q,z-f],[x+b0,T-q,z-f]];k=1}else if(t===1){v=[[x+q,T-b1,z-f],[x+q,T-b1,z],[x+q,T-b0,z],[x+q,T-b0,z-f]];k=2}else{v=[[x+q+1,T-b1,z],[x+q+1,T-b1,z-f],[x+q+1,T-b0,z-f],[x+q+1,T-b0,z]];k=3}}
  quad(B,e(v),c,a,[k,j])}}
export const malha=B=>{const g=new N.BufferGeometry();g.setAttribute('position',new N.Float32BufferAttribute(B.p,3));g.setAttribute('aC',new N.Float32BufferAttribute(B.c,3));g.setAttribute('aA',new N.Float32BufferAttribute(B.a,4));g.setAttribute('aK',new N.Float32BufferAttribute(B.k,2));g.setIndex(B.i);return g};
export const NASCE=`
uniform float uMonta,uFora,uVento;uniform vec4 uToque;
float mola(float k){k=clamp(k,0.,1.);return 1.-pow(2.,-8.*k)*cos(k*9.5);}
vec3 nasce(vec3 p,vec4 a,float tipo){float k=uMonta*1.25-a.z,m=mola(k/.25),q=smoothstep(0.,.02,k),s=1.-smoothstep(0.,.1,uFora*1.25-a.z);m*=s;q*=smoothstep(0.,.05,s);
 p.xz=a.xy+(p.xz-a.xy)*mix(.6,1.,m)*q;float y=p.y-a.w;y=y*(.25+.75*m)*q+(1.-m)*2.4*q*step(.5,s);
 if(tipo>.5&&tipo<1.5)p.x+=(sin(uTempo*(.9+uVento*.2)+a.x*1.7+a.y)*.05+sin(uTempo*2.3+a.y*2.)*.02+(uVento-1.)*.05)*y*.6*uVento;
 float d=distance(a.xy,uToque.xy),t=uTempo-uToque.z;if(d<uToque.w&&t>0.&&t<1.1){float h=t/1.1;y=y*(1.+.22*sin(h*18.)*exp(-h*5.))+abs(sin(h*6.28))*.5*exp(-h*3.5);}
 p.y=a.w+y;return p;}`;
/* o desenho sem lados (jeito 1.25) vira de frente para a câmera: girando a cena, a árvore de longe não vira lâmina */
export const GIRA='if(abs(aK.y-1.25)<.1){vec2 o=p.xz-aA.xy;p.xz=aA.xy+vec2(o.x*uGiro.x+o.y*uGiro.y,o.y*uGiro.x-o.x*uGiro.y);}';
/* o recorte: serve à cidade, aos móveis e à gente */
export const materialRecorte=(U,{vert,decl='',defs={}})=>new N.ShaderMaterial({uniforms:U,defines:defs,side:N.DoubleSide,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform float uTempo;uniform vec2 uGiro;${decl}
void main(){vC=aC;vK=aK;vH=fract(aA.x*3.7+aA.y*1.3);vec3 p=position;vY=p.y-aA.w;${vert}}`,
fragmentShader:`varying vec3 vC,vW;varying vec2 vK;varying float vH,vY;uniform sampler2D uArte,uGlow;uniform vec2 uTam;${AMOSTRA}${LUZ}
void main(){vec3 c=vC,b,gl=vec3(0.);float s=1.,g=0.,k=floor(vK.x+.5),o=floor(uTempo*3.)*.6;
 if(k<.5||k>4.5){vec4 t=pix(uArte,vC.xy,uTam);if(t.a<.5)discard;c=t.rgb;if(k<.5){if(uNoite>0.){vec4 q=texture2D(uGlow,(floor(vC.xy*uTam)+.5)/uTam);g=q.a*smoothstep(.25+vH*.5,.3+vH*.5,uNoite);gl=q.rgb;}s=1.03;}else if(k>5.5)s=.72;else{s=1.05;if(c.b>.7&&c.r<.4)c+=.16*step(.93,sin(vW.x*9.+o)*sin(floor(vW.z*8.)*2.1+o*.7));}}
 else if(k<1.5){s=1.1;c=mix(c,vec3(1.),.1);}else if(k<2.5)s=mix(.86,.74,clamp(uSol*.5+.5,0.,1.));else if(k<3.5)s=mix(.7,.86,clamp(uSol*.5+.5,0.,1.));else s=.9;
 if(vK.y<.5||k>0.)s*=mix(.8,1.,smoothstep(0.,.55,vY));if(vK.y>.5&&vK.y<1.5)s*=mix(.86,1.05,smoothstep(.5,1.5,vY));
 vec3 v=visor(c),w=vW;w.z+=k<.5?.45:0.;w.x+=k>1.5&&k<2.5?-.4:k>2.5&&k<3.5?.4:0.;
#ifdef DENTRO
 b=acende(c,w,s,.8);
#else
 b=acende(c,w,s,exp(-max(0.,vY-1.2)*.42));
#endif
 if(vK.y>8.5)b=max(b,c*(k<.5?1.06:.8));
 b=mix(b,gl*1.06,g);b=mix(b,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(nevoa(b,vW),v,vW),1.);
}`});
/* a sombra no chão; "corta" tira o que passa da beirada de uma maquete solta */
export const materialSombra=(U,corta)=>new N.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:N.NotEqualStencilFunc,stencilZPass:N.ReplaceStencilOp,side:N.DoubleSide,vertexShader:`attribute vec3 aC;attribute vec4 aA;attribute vec2 aK;varying vec2 vU;varying vec3 vW;uniform vec2 uSomb;uniform float uTempo;${NASCE}
void main(){vU=aC.xy;vec3 p=nasce(position,aA,aK.y);p.xz+=uSomb*(p.y-aA.w);p.y=aA.w+.04;vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vU;varying vec3 vW;uniform sampler2D uArte;uniform float uForca,uOnda;uniform vec2 uOrig,uReg;uniform vec3 uNv;void main(){if(texture2D(uArte,vU).a<.5||${corta?'vW.x<0.||vW.x>uReg.x||vW.z<0.||vW.z>uReg.y||':''}distance(vW.xz,uOrig)>uOnda)discard;gl_FragColor=vec4(.10,.12,.32,uForca*(1.-uNv.z*smoothstep(uNv.x,uNv.y,1./gl_FragCoord.w)));}`});
const LADOS=[[[.45,.74,.36],[.27,.44,.27],[.62,.42,.27],[.5,.33,.22]],[[.95,.86,.62],[.8,.68,.44],[.86,.74,.5],[.78,.64,.42]],[[.93,.97,1.],[.72,.8,.9],[.56,.56,.62],[.44,.44,.52]],[[.36,.33,.38],[.24,.21,.26],[.3,.27,.32],[.2,.18,.22]],[[.42,.3,.52],[.24,.18,.34],[.27,.22,.36],[.17,.14,.25]],[[.96,.93,.86],[.72,.66,.58],[.55,.4,.3],[.46,.33,.25]],[[.76,.71,.36],[.5,.45,.24],[.62,.42,.27],[.5,.33,.22]],[[.93,.96,.98],[.7,.78,.84],[.62,.42,.27],[.5,.33,.22]]];
export function maquete(U,D,lugar,chao,o={}){const G=new N.Group(),{w,h}=lugar,M={G,w,h},cx=o.cx??w/2,cz=o.cz??h/2,raio=o.raio??Math.hypot(w,h)/2;
 const E=6,lc=document.createElement('canvas');lc.width=w*E;lc.height=h*E;const lx=lc.getContext('2d');lx.fillStyle='#000';lx.fillRect(0,0,lc.width,lc.height);lx.globalCompositeOperation='lighten';const oc=document.createElement('canvas');oc.width=lc.width;oc.height=lc.height;const ox=oc.getContext('2d');ox.fillStyle='#fff';ox.fillRect(0,0,oc.width,oc.height);ox.filter='blur(3px)';
 const poca=(x,z,r,c,f=1)=>{x*=E;z*=E;r*=E;const g=lx.createRadialGradient(x,z,0,x,z,r);g.addColorStop(0,c);g.addColorStop(.35,c+'c8');g.addColorStop(.7,c+'50');g.addColorStop(1,c+'00');lx.globalAlpha=f;lx.fillStyle=g;lx.fillRect(x-r,z-r,r*2,r*2)};
 const B=novo(),S=novo(),I=[],L=lugar.inst;M.postes=[];for(let i=0;i<L.length;i+=7)I.push(L.slice(i,i+7));/* a árvore em camadas gira inteira, em volta do tronco: as três camadas dividem o mesmo pé */if(o.gira)for(let i=0;i+2<I.length;i++)if(I[i][6]===1&&I[i+1][6]===1&&I[i+2][6]===1&&D.sp[I[i][0]][3]>22){const p=[(I[i][1]+D.sp[I[i][0]][2]/2-(o.dx||0)*16)/16,Math.round((I[i][3]-(o.dz||0)*16)/16)];for(const q of[0,1,2])I[i+q][7]=p}I.sort((a,b)=>b[3]-a[3]);
 for(const[s,x0,y,z0,f,deita,j,pe]of I){const x=x0-(o.dx||0)*16,z=z0-(o.dz||0)*16,W=D.sp[s][2],H=D.sp[s][3],X=(x+W/2)/16,Z=j===1?Math.round(z/16):z/16-f/32,d=Math.min(1,Math.hypot(X-cx,(Z-cz)*1.1)/raio+(o.atraso?.(X,Z)||0)),y0=(o.alto||0)+(lugar.degraus?Math.floor(y/48)*3:0),a=[X,Z,d*.94+(Math.abs(Math.sin(X*12.9+Z*78.2)*43758)%1)*.05,y0];if(pe){a[0]=pe[0];a[1]=pe[1]}const Y=y+(o.alto||0)*16;
  peca(B,D,s,x,Y,z,f,deita,pe?1.25:j,a,o.verso);if(j===2){M.postes.push([X,Y/16+H/16-.45,z/16+.1]);poca(X,z/16+.2,4.6,'#ffcf8c')}if(W>45&&!deita&&H>45&&W<72&&!o.semPorta)poca(X,z/16+.5,3.4,'#ffc27a',.95);
  ox.fillStyle=W>45?'#0009':'#0007';if(!deita)ox.fillRect(x/16*E-1,(z-f)/16*E-1,W/16*E+2,f/16*E+3);if(deita)continue;
  const n=Math.max(1,Math.ceil(f/9)),[ax,ay]=D.sp[s],u=[[ax,ay+H],[ax+W,ay+H],[ax+W,ay],[ax,ay]].map(([a,b])=>[a/D.W,b/D.H,0]);for(let q=0;q<n;q++){const zz=z-(n>1?f*q/(n-1):f/2);quad(S,[[x,Y,zz],[x+W,Y,zz],[x+W,Y+H,zz],[x,Y+H,zz]].map(p=>p.map(r=>r/16)),u,a,[0,j])}}
 for(const p of o.pocas||[])poca(...p);
 /* a beirada fica escura: fora da maquete não vaza luz */
 if(o.solta){lx.globalCompositeOperation='source-over';lx.globalAlpha=1;lx.fillStyle='#000';for(const r of[[0,0,lc.width,1],[0,lc.height-1,lc.width,1],[0,0,1,lc.height],[lc.width-1,0,1,lc.height]])lx.fillRect(...r)}
 D.tArte??=textura(D.arte);D.tLuz??=D.luzImg?textura(D.luzImg):vazia();
 const Q=M.U={...U,uMonta:{value:o.pronta?1:0},uFora:{value:0},uRaio:{value:999},uBuraco:{value:-1},uReg:{value:new N.Vector2(w,h)},uLuz:{value:textura(lc)},uAO:{value:textura(oc)},uArte:{value:D.tArte},uGlow:{value:D.tLuz},uTam:{value:new N.Vector2(D.W,D.H)},uGanho:{value:o.ganho||1},uChao:{value:textura(chao)},uCT:{value:new N.Vector2(chao.width,chao.height)},uLados:{value:LADOS[o.lado||0].map(c=>new N.Vector3(...c))},uCen:{value:new N.Vector2(cx,cz)}};
 const FIM='vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);';
 const cid=M.cidade=new N.Mesh(malha(B),materialRecorte(Q,{decl:NASCE,vert:'p=nasce(p,aA,aK.y);'+GIRA+FIM}));cid.renderOrder=1;
 const sg=malha(S);const som=M.sombra=new N.Mesh(sg,materialSombra(Q,!o.inteira));som.renderOrder=3;
 /* o chão */
 const T=novo(),AL=o.alto||0,FU=o.fundo??-2.2,top=(x0,x1,z0,z1,y,v0=z0,v1=z1,n=lugar.hq||h)=>quad(T,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],[[x0/w,v1/n,y],[x1/w,v1/n,y],[x1/w,v0/n,y],[x0/w,v0/n,y]],[0,0,0],[0,0]),lado=(v,y,k)=>quad(T,v,[0,0,y],[0,0,0],[k,0]);
 if(lugar.degraus){const n=lugar.hq=lugar.degraus.at(-1)[1]+4;let zf=0;const e=lugar.degraus;M.nivel=[];e.forEach(([a,b,y],i)=>{const z0=a-2*i-2,z1=b-2*i-2;M.nivel.push([z0,z1,y]);top(1,w-1,z0,z1,y,a,b,64);const ab=i<e.length-1?e[i+1][2]:FU;if(i<e.length-1)quad(T,[[1,ab,z1],[w-1,ab,z1],[w-1,y,z1],[1,y,z1]],[[1/w,(b+2)/64,0],[(w-1)/w,(b+2)/64,0],[(w-1)/w,b/64,0],[1/w,b/64,0]],[0,0,0],[4,0]);else lado([[1,FU,z1],[w-1,FU,z1],[w-1,y,z1],[1,y,z1]],y,1);lado([[1,FU,z0],[1,FU,z1],[1,y,z1],[1,y,z0]],y,2);lado([[w-1,FU,z1],[w-1,FU,z0],[w-1,y,z0],[w-1,y,z1]],y,3)});lado([[w-1,FU,0],[1,FU,0],[1,e[0][2],0],[w-1,e[0][2],0]],e[0][2],1)}
 else if(!lugar.q&&o.inteira)top(0,w,0,h,0);
 else if(!lugar.q){top(0,w,0,h,0);lado([[0,FU,h],[w,FU,h],[w,0,h],[0,0,h]],0,1);lado([[0,FU,0],[0,FU,h],[0,0,h],[0,0,0]],0,2);lado([[w,FU,h],[w,FU,0],[w,0,0],[w,0,h]],0,3)}
 else{const q=lugar.q,al=(x,z)=>{if(x<0||z<0||x>=w||z>=h)return-9;const v=q.charCodeAt(z*w+x)-48;return o.altura(v)};M.al=al;
  for(let z=0;z<h;z++){for(let x=0;x<w;){const y=al(x,z);if(y<-5){x++;continue}let x1=x+1;while(x1<w&&al(x1,z)===y)x1++;top(x,x1,z,z+1,y);x=x1}
   for(let x=0;x<w;){const y=al(x,z),b=al(x,z+1);if(y<.1||b>=y){x++;continue}let x1=x+1;while(x1<w&&al(x1,z)===y&&al(x1,z+1)===b)x1++;const F=Math.max(b,FU);lado([[x,F,z+1],[x1,F,z+1],[x1,y,z+1],[x,y,z+1]],y,1);x=x1}}
  for(let x=0;x<w;x++)for(const s of[-1,1])for(let z=0;z<h;){const y=al(x,z),b=al(x+s,z);if(y<.1||b>=y){z++;continue}let z1=z+1;while(z1<h&&al(x,z1)===y&&al(x+s,z1)===b)z1++;const F=Math.max(b,FU),X=s>0?x+1:x;lado(s<0?[[X,F,z],[X,F,z1],[X,y,z1],[X,y,z]]:[[X,F,z1],[X,F,z],[X,y,z],[X,y,z1]],y,s<0?2:3);z=z1}}
 const base=M.base=new N.Mesh(malha(T),new N.ShaderMaterial({uniforms:Q,side:o.verso?N.DoubleSide:N.FrontSide,vertexShader:`attribute vec3 aC;attribute vec2 aK;varying vec3 vW,vC;varying float vF;void main(){vW=position;vC=aC;vF=aK.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 vW,vC;varying float vF;uniform sampler2D uChao,uAO;uniform float uGanho,uMonta,uRaio,uBuraco,uMolhado;uniform vec2 uCT,uCen;uniform vec3 uLados[4];${AMOSTRA}${LUZ}
void main(){vec3 c;float s=1.,k=floor(vF+.5),t=floor(uTempo*2.),dc=distance(vW.xz,uCen)+(rnd(floor(vW.xz*2.))-.5)*1.5;if(dc>uRaio||dc<uBuraco)discard;vec3 em=vec3(0.);
 if(k<.5||k>3.5){c=min(pix(uChao,vC.xy,uCT).rgb*uGanho,vec3(1.));if(k<.5){float ao=texture2D(uAO,vW.xz/uReg).r;s=mix(1.,ao,.55*smoothstep(.2,.7,uMonta)*(1.-smoothstep(.2,1.,uFimA())));}else s=.9;
  if(c.b>.7&&c.r<.4){vec2 q=floor(vW.xz*vec2(4.,8.));float o=sin(q.x*.7+q.y*1.9+t*.8)*sin(q.y*2.7-t*.35);c+=vec3(.2,.2,.14)*step(.82,o);}
  if(c.r>.85&&c.g<.55&&c.b<.25)em=c*(.75+.25*sin(uTempo*2.+floor(vW.x*4.)));
  if(uMolhado>0.&&k<.5){float n=rnd(floor(vW.xz*.5)+3.);c*=1.-.16*uMolhado;vec2 cel=floor(vW.xz*1.6),f=fract(vW.xz*1.6)-.5;float a=fract(uTempo*1.3+rnd(cel)*7.),r=length(floor(f*14.)/14.);c+=.22*uMolhado*step(abs(r-a*.45),.05)*(1.-a)*step(.35,rnd(cel+floor(uTempo*1.3+rnd(cel)*7.)));}}
 else{vec2 q=floor(vec2(k>1.5?vW.z:vW.x,vC.z-vW.y)*16.);float d=q.y,r=rnd(floor(q/vec2(2.,1.))),b=4.+floor(rnd(vec2(floor(q.x/3.),7.))*4.);c=d<b?uLados[0]:d<b+1.?uLados[1]:mix(uLados[2],uLados[3],step(16.+floor(sin(q.x*.09)*3.),d));if(d>b+1.&&r>.95)c*=.84;if(d>b+1.&&r<.03)c*=1.25;if(d<b&&r>.9)c*=1.1;s=k<1.5?.97:.78;s*=mix(1.,.72,smoothstep(0.,36.,d));}
 vec3 f=acende(c,vW,s,k<.5?1.:.35);f=max(f,em);f=mix(f,uFim,uNev*smoothstep(12.,-14.,vW.z-uReg.y*.5));gl_FragColor=vec4(onda(nevoa(f,vW),vec3(.894,.925,.839),vW),1.);}`.replace('void main()','float uFimA(){return 0.;}\nvoid main()')}));base.renderOrder=2;
 G.add(cid,som,base);for(const m of G.children){m.geometry.computeBoundingSphere();m.geometry.boundingSphere.radius+=6}M.lib=()=>{for(const m of G.children){m.geometry.dispose();m.material.dispose()}Q.uLuz.value.dispose();Q.uAO.value.dispose()};return M}
let vz;const vazia=()=>vz??=(()=>{const t=new N.DataTexture(new Uint8Array(4),1,1);t.needsUpdate=true;return t})();
