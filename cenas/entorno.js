/* O mundo em volta da cidade, com o mapa do próprio jogo: a orla, a praia e o mar ao sul, a estrada, o bosque, os campos e a vila a leste, a mata em volta, a
   montanha do teleférico atrás e as ilhas no mar. O chão é um plano só: o sombreador lê o mapa (um ponto por quadro) e pinta cada quadro com um pedaço da arte
   do jogo, na estação certa. As peças perto da cidade têm espessura; as de longe são recortes de duas faces. Tudo some na névoa do horizonte. */
import * as N from 'three';import {novo,peca,quad,malha,NASCE,materialRecorte,materialSombra} from './maquete.js';import {AMOSTRA,LUZ,textura,PRETO} from './luz.js';import {pacote,figura,hex,sorte,clamp} from './uteis.js';
export const EST=['verao','outono','inverno','primavera'];const X0=2,Y0=2;
/* onde cada ilha fica no mar, em quadros do mapa: a mesma ordem do jogo, a barca só anda menos */
const MAR={porto:[62,122],coqueiros:[104,114],vulcao:[138,118],flores:[166,116],gelada:[58,156],piratas:[96,158],estrelas:[132,158]};
/* os picos: [x, z, raio, altura], nas medidas da cena */
const PICOS=[[-3,-78,37,34],[-40,-86,33,25],[30,-98,34,21],[-24,-58,17,10],[66,-112,30,14],[-74,-78,28,16]];
export const pico=(x,z)=>{let h=0;for(const[a,b,r,H]of PICOS){const d=Math.hypot(x-a,(z-b)*1.1)/r;if(d<1)h=Math.max(h,H*Math.pow(1-d,1.25)*(1+.16*Math.sin(x*.31+z*.17)*Math.sin(z*.27-x*.12))+(sorte(x,z)-.5)*1.1)}return Math.max(0,Math.round(h/1.1)*1.1)};
let dados;export const mundoEmVolta=()=>dados??=Promise.all([pacote('entorno',1),figura('entorno-chao'),figura('entorno-mapa'),figura('entorno-ilhas')]).then(([D,chao,mapa,ilhas])=>{const c=document.createElement('canvas');c.width=D.ks.length;c.height=4;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(chao,0,0,c.width,4);return{D,chao:textura(chao,N.NearestFilter),mapa:textura(mapa,N.NearestFilter),media:textura(c,N.NearestFilter),ilhas:textura(ilhas),IW:ilhas.width,IH:ilhas.height}});
/* o chão. "jeito": 'mundo' lê o mapa e deixa o buraco da cidade; 'rua' é só grama com uma rua na frente */
export function chaoDoMundo(U,E,jeito='mundo',o={}){const n=E.D.ks.length,V={...U,uLuz:U.uLuz||{value:PRETO},uReg:U.uReg||{value:new N.Vector2(1,1)},uMapa:{value:E.mapa},uAz:{value:E.chao},uMed:{value:E.media},uS:{value:new N.Vector3(3,3,1e4)},uGanho:{value:1}};
 const g=new N.PlaneGeometry(900,900).rotateX(-Math.PI/2),m=new N.Mesh(g,new N.ShaderMaterial({uniforms:V,vertexShader:`varying vec3 vW;void main(){vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,fragmentShader:`varying vec3 vW;uniform sampler2D uMapa,uAz,uMed;uniform vec3 uS;uniform float uMolhado;${AMOSTRA}${LUZ}
float qual(vec2 t){${jeito==='terra'?`return 0.;`:jeito==='rua'?`float z=t.y-${o.z.toFixed(1)};return z<0.||z>3.?0.:z<1.||z>2.?11.:1.;`:`if(t.y>83.)return 3.;if(t.x>175.)t.x=175.;if(t.x>=0.&&t.y>=0.)return floor(texture2D(uMapa,(t+.5)/vec2(176.,84.)).r*255./8.+.5);
 if(t.y<46.)return 0.;if(t.y<47.)return 1.;if(t.y<49.)return 7.;float s=63.+floor(1.3*sin(t.x*.45)+.8*sin(t.x*.17+1.)+.5);return t.y<s?6.:t.y<s+1.?8.:t.y<s+6.?9.:3.;`}}
void main(){vec2 m=vW.xz+vec2(${X0}.,${Y0}.);${jeito==='rua'?'':jeito==='terra'?`float b=1.5*sin(vW.z*.4)+sin(vW.z*.9);if(vW.x>${o.x1}.+floor(b)||vW.z>${o.z1}.)discard;`:`if(m.x>2.&&m.x<42.&&m.y>2.&&m.y<40.)discard;`}
 vec2 t=floor(m),f=fwidth(m)*16.;float k=qual(t),r=distance(vW.xz,vec2(20.,20.))+(rnd(t)-.5)*2.<uS.z?uS.y:uS.x,l=smoothstep(.7,2.4,max(f.x,f.y));
 vec2 q=floor(fract(m/2.)*32.);vec3 c=mix(texture2D(uAz,(vec2(k*32.,r*32.)+q+.5)/vec2(${n*32}.,128.)).rgb,texture2D(uMed,(vec2(k,r)+.5)/vec2(${n}.,4.)).rgb,l);
 if(k==0.)c*=1.+.05*(rnd(floor(m/7.)+3.)-.5)+.035*(rnd(floor(m/3.))-.5);
 if(k==3.||k==9.){vec2 p=floor(vW.xz*vec2(1.6,3.2));float o=sin(p.x*.35+p.y*1.3+floor(uTempo*2.5)*.35)*sin(p.y*.61-floor(uTempo*2.5)*.21+p.x*.07);c+=vec3(.04,.055,.05)*step(.25,sin(vW.z*.35+sin(vW.x*.11)*2.+uTempo*.25));c+=vec3(.42,.36,.24)*step(.93,o)*step(.55,rnd(floor(p/vec2(3.,1.))));}
 c*=1.-.16*uMolhado;vec3 a=acende(c,vW,1.,1.);gl_FragColor=vec4(onda(nevoa(a,vW),vec3(.894,.925,.839),vW),1.);}`}));m.frustumCulled=false;m.renderOrder=2;m.V=V;return m}
/* uma peça da folha do entorno: "perto" leva os lados, "longe" é só o desenho, dos dois lados */
const SO={};
export function poePeca(B,E,s,tipo,X,Z,y,a,perto){const D=E.D,T=D.tipos[tipo],i=T[s],[,,W,H,L]=D.sp[i],f=T[4],lon=E.lon??={W:D.W,H:D.H,cores:D.cores,sp:D.sp.map(q=>[...q.slice(0,4),[]])};peca(B,perto&&L.length?D:lon,i,Math.round(X*16+T[7]),Math.round(y*16)+T[8],Math.round(Z*16),f,T[6],T[5],a,perto&&!T[6]);return[W,H,T[8],f,T[6],T[5],i]}
/* tudo o que fica em pé, numa estação. "cid" é a maquete da cidade: dela vêm as árvores em camadas e o compasso com que tudo nasce */
export function pecasDoMundo(U,E,n,cid){const D=E.D,s=EST.indexOf(n),G=new N.Group,B=novo(),A=novo(),S=novo(),SA=novo(),C=cid.D,K=3,LO=[-14,-14],RG=[160,106],lc=document.createElement('canvas');lc.width=RG[0]*K;lc.height=RG[1]*K;const lx=lc.getContext('2d');lx.fillRect(0,0,lc.width,lc.height);lx.globalCompositeOperation='lighten';
 const poca=(x,z,r,c)=>{x=(x-LO[0])*K;z=(z-LO[1])*K;r*=K;const g=lx.createRadialGradient(x,z,0,x,z,r);g.addColorStop(0,c);g.addColorStop(.35,c+'c8');g.addColorStop(.7,c+'50');g.addColorStop(1,c+'00');lx.fillStyle=g;lx.fillRect(x-r,z-r,r*2,r*2)};for(const p of cid.postes)poca(p[0],p[2]+.1,4.6,'#ffcf8c');
 const postes=[],dist=(x,z)=>Math.hypot(Math.max(0,-x,x-40),Math.max(0,-z,z-38)),atraso=(x,z)=>clamp(.3+Math.hypot(x-20,z-20)/150,0,1);
 const sombra=(b,sp,F,x,y,z,a,j,oy)=>{const[ax,ay,W,H]=F.sp[sp],X=(x-W/2/16);quad(b,[[X,oy,z],[X+W/16,oy,z],[X+W/16,oy+H/16,z],[X,oy+H/16,z]],[[ax,ay+H],[ax+W,ay+H],[ax+W,ay],[ax,ay]].map(([p,q])=>[p/F.W,q/F.H,0]),a,[0,j])};
 /* as três camadas de uma árvore da cidade */
 const I=C.inst;let arv=null;for(let i=0;i<I.length-14&&!arv;i+=7)if(I[i+6]===1&&I[i+13]===1&&I[i+20]===1&&C.sp[I[i]][3]>22)arv=[0,7,14].map(q=>I.slice(i+q,i+q+7));const cx=arv[0][1]+C.sp[arv[0][0]][2]/2,cz=arv[0][3];
 const arvore=(x,z)=>{const a=[x,z,atraso(x,z),0];for(const[sp,X,y,Z,f,,j]of arv)peca(A,C,sp,Math.round(x*16+X-cx),y,Math.round(z*16+Z-cz),f,0,j,a);sombra(SA,arv[0][0],C,x,0,z-.25,a,1,arv[0][2]/16)};
 const TREE=D.tipos.findIndex(t=>t[0]===D.tipos[D.pos[0]][0]),PINHO=D.extra.pine,cartao=(tipo,x,z,y=0,perto=false)=>poePeca(B,E,s,tipo,x,z,y,[x,z,atraso(x,z),y],perto);
 for(let i=0;i<D.pos.length;i+=3){const t=D.pos[i],x=D.pos[i+1]/2-X0,z=D.pos[i+2]/10-Y0,d=dist(x,z);if(t===TREE){/* a fileira da beirada abre clareiras: é mata, não muro */if(sorte(x,z*1.3)>(z>38?.3:x>40?.42:.62))continue;arvore(x+(sorte(z,x)-.5)*.7,z+(sorte(x,z+4)-.5)*.5);continue}
  const[W,H,oy,f,deita,j]=cartao(t,x,z,0,d<16);if(j===2){postes.push([x,oy/16+H/16-.45,z+.1]);poca(x,z+.2,4.6,'#ffcf8c')}else if(W>42&&H>40&&!deita&&j!==1)poca(x,z+.5,3.6,'#ffc27a');if(d<16&&!deita)for(let q=0;q<2;q++)sombra(S,D.tipos[t][s],D,x,0,z-f/16*q,[x,z,atraso(x,z),0],j,oy/16)}
 /* a mata em volta, onde o mapa do jogo acaba: perto da cidade ela é cheia; longe, rala */
 for(let i=0;i<2600;i++){const x=-100+sorte(i,1)*250,z=-66+sorte(i,2)*110,d=dist(x,z),h=pico(x,z);if(x>-3&&z>-3||h>16||d<1.6)continue;const mata=Math.sin(x*.11+2)*Math.sin(z*.13+x*.05)+.35;if(d>7&&mata<.25+sorte(i,3)*.8||d<=7&&sorte(i,4)<.55)continue;if(d<7&&x>-7&&x<47)arvore(x,z);else cartao(h>2||z<-40&&sorte(i,5)<.6?PINHO:TREE,x,z,h)}
 cartao(D.extra.tele,-3.5,-41,pico(-3.5,-41));for(const[t,x,z]of[['chalm',-11,-43],['chalm',8,-42],['chale',2.5,-45]])cartao(D.extra[t],x,z,pico(x,z));
 /* o que há em cada ilha, em miniatura */
 for(const n in D.ilhas){const l=D.ilhas[n],[mx,mz]=MAR[n],px=mx-l.x-l.w/2-X0,pz=mz-l.y-l.h/2-Y0;for(let i=0;i<l.pos.length;i+=3)cartao(l.pos[i],l.pos[i+1]/2+px,l.pos[i+2]/10+pz,.5)}
 D.tArte??=textura(D.arte);D.tLuz??=textura(D.luzImg);const luz={value:textura(lc)},reg={value:new N.Vector2(...RG)},Q={...U,uMonta:cid.U.uMonta,uFora:cid.U.uFora,uLuz:luz,uReg:reg,uLO:{value:new N.Vector2(...LO)},uArte:{value:D.tArte},uGlow:{value:D.tLuz},uTam:{value:new N.Vector2(D.W,D.H)}},QC={...Q,uArte:cid.U.uArte,uGlow:cid.U.uGlow,uTam:cid.U.uTam};
 const jeito={decl:NASCE,vert:'p=nasce(p,aA,aK.y);vW=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);'},poe=(b,u,o=1)=>{const m=new N.Mesh(malha(b),materialRecorte(u,jeito));m.frustumCulled=false;m.renderOrder=o;G.add(m);return m};poe(B,Q);poe(A,QC);
 for(const[b,u]of[[S,Q],[SA,QC]]){const m=new N.Mesh(malha(b),materialSombra(u,false));m.frustumCulled=false;m.renderOrder=3;G.add(m)}
 /* a montanha em degraus, com a neve no alto */
 const M=novo(),gr=['#7fb85f','#b8ad5a','#e4edf2','#8cc26e'][s],P=2,cor=(y,x,z)=>{const r=sorte(x*1.7,z*2.3),nv=s===2?3:14+2.5*Math.sin(x*.23+z*.1);return hex(y>nv?r<.25?'#eaf1f7':'#fafdff':y>nv-2.2&&r<.45?'#eef4f9':y>5.5+r*2?r<.5?'#8d93a8':'#969cb0':gr)};
 for(let z=-150;z<-34;z+=P)for(let x=-104;x<98;){const y=pico(x+1,z+1),b=pico(x+1,z+3);if(y<.1){x+=P;continue}const c=cor(y,x,z);let x1=x+P;while(x1<98&&pico(x1+1,z+1)===y&&pico(x1+1,z+3)===b&&sorte(x1,z)<.55)x1+=P;const a=[0,-60,.55,0];quad(M,[[x,y,z+P],[x1,y,z+P],[x1,y,z],[x,y,z]],c,a,[1,0]);if(b<y)quad(M,[[x,b,z+P],[x1,b,z+P],[x1,y,z+P],[x,y,z+P]],c.map(v=>v*.86),a,[4,0]);const e=pico(x-1,z+1),d=pico(x1+1,z+1);if(e<y)quad(M,[[x,e,z],[x,e,z+P],[x,y,z+P],[x,y,z]],c,a,[2,0]);if(d<y)quad(M,[[x1,d,z+P],[x1,d,z],[x1,y,z],[x1,y,z+P]],c,a,[3,0]);const t=pico(x+1,z-1);if(t<y)quad(M,[[x1,t,z],[x,t,z],[x,y,z],[x1,y,z]],c.map(v=>v*.7),a,[4,0]);x=x1}
 poe(M,Q);
 /* o chão das ilhas */
 const T=novo();for(const n in D.ilhas){const l=D.ilhas[n],[mx,mz]=MAR[n],px=mx-l.w/2-X0,pz=mz-l.h/2-Y0,a=[px+l.w/2,pz+l.h/2,.9,0],q=(x,y)=>x>=0&&y>=0&&x<l.w&&y<l.h&&l.q[y*l.w+x]==='#',lado=hex(n==='vulcao'?'#3a3138':n==='gelada'?'#b4c8da':'#cdb07a');for(let y=0;y<l.h;y++)for(let x=0;x<l.w;){if(!q(x,y)){x++;continue}let x1=x+1;while(q(x1,y)&&q(x1,y+1)===q(x,y+1))x1++;const u=v=>(l.u+v*4)/E.IW,w=v=>v*4/E.IH;quad(T,[[px+x,.5,pz+y+1],[px+x1,.5,pz+y+1],[px+x1,.5,pz+y],[px+x,.5,pz+y]],[[u(x),w(y+1),0],[u(x1),w(y+1),0],[u(x1),w(y),0],[u(x),w(y),0]],a,[5,0]);if(!q(x,y+1))quad(T,[[px+x,0,pz+y+1],[px+x1,0,pz+y+1],[px+x1,.5,pz+y+1],[px+x,.5,pz+y+1]],lado,a,[4,0]);x=x1}}
 poe(T,{...Q,uArte:{value:E.ilhas},uGlow:{value:PRETO},uTam:{value:new N.Vector2(E.IW,E.IH)}});
 Object.assign(G,{postes,luz,reg,LO:Q.uLO});return G}
