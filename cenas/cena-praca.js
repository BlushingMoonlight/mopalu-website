/* Topo, mergulho, cidade e dia: um mundo só. O aparelho, a entrada pelo visor, a praça que se monta e o bichinho que passeia por ela.
   "P" é a linha do tempo da entrada: 0 aparelho parado, .42 dentro do visor, .7 cidade montada. */
import * as N from 'three';import {cenaAparelho} from './cena-aparelho.js';import {maquete} from './maquete.js';import {gente,mapa,passo,pose} from './gente.js';import {pontos,chuva,coracao} from './clima.js';import {uniformes,hora,ceu,nuvens} from './luz.js';import {mundoEmVolta,chaoDoMundo,pecasDoMundo,pico,EST} from './entorno.js';import {pacote,figura,clamp,sv,mix,hex,sorte} from './uteis.js';
const X0=2,Y0=2,W=40,H=38,INI=[22,24.62];
const PETALA={primavera:['#ffb8d1',1],verao:['#d8f0a0',.12],outono:['#e8923c',1],inverno:['#ffffff',0]};
const TEMPO={sol:{},chuva:{cinza:.85,chuva:.55,vento:1.25,acende:.75},neve:{cinza:.22,neve:.75,vento:.8,acende:.25,cor:'#dfe8f6',ceu:'#b4c6da',ceu2:'#eef4f9'},bravo:{cinza:1,chuva:1,vento:2.3,acende:.9,cor:'#5d6d94',ceu:'#39445f',ceu2:'#6f7f9c'}};
export function cenaPraca(R){let E,chaoM,cabo,lon=0,ap,U,cena,cam,at,G,mp,eu,cor,pt,ch,neve,lug=[],est='primavera',est0='primavera',M={},troca=null,h=13.5,horaU=null,tempo='sol',cl={cinza:0,chuva:0,neve:0,vento:1,acende:0},alvoCl=TEMPO.sol,jan=[-1,-1,1,1],raio=0,prox=6,indo=null,h0=0,tour=0,livre=null,ultimo=null,pan=0,gx=0,tp=-9,wpp=.05;
const A=new N.Vector3,B=new N.Vector3,L=new N.Vector3,v=new N.Vector3,v2=new N.Vector3,F=new N.Vector3(22,0,23);
const TOUR=[[22,29],[17,36.5],[6.5,28],[7,21],[13,24],[22,18.6],[22,12],[17,9.4],[22,8.2],[27,19.5],[33,21],[36.5,21],[36.5,28],[33,36.5],[22,37.5],[22,24.6]];
const cidade=async(n,pronta)=>{const[D,c]=await Promise.all([pacote('praca-'+n,1),figura('praca-'+n+'-chao')]);const m=maquete(U,D,{w:W,h:H,inst:D.inst},c,{inteira:1,verso:1,dx:X0,dz:Y0,cx:20,cz:22,raio:27,lado:{outono:6,inverno:7}[n]||0,pronta,ganho:n==='inverno'?1.13:1,atraso:(x,z)=>z>23.5&&!pronta&&n==='primavera'&&!M.primavera?.usada?.3:0,pocas:[[20,20,5,'#a9d0ff',.6],[18.4,15.3,3,'#ffb8a0',.9],[21.6,15.3,3,'#ffb8a0',.9],[20.6,6.6,5.5,'#ffc987'],[16.5,5,3.4,'#ffb066']]});m.D=D;m.E=pecasDoMundo(U,E,n,m);m.G.add(m.E);return m};
/* tudo dentro da cena fica em medidas da praça, com o canto da maquete em 0,0; "p()" traz do mapa do jogo */
const p=(x,y)=>[x-X0,y-Y0];
return{secoes:['topo','mergulho','cidade','dia'],get cam(){return cam},lugares:()=>lug,livre:x=>livre=x,estado:()=>({hora:h,tempo,estacao:est}),
async carrega(){const[gd]=await Promise.all([pacote('gente'),document.fonts?Promise.race([document.fonts.load('800 92px Grandstander').catch(()=>0),new Promise(r=>setTimeout(r,1500))]):0]);ap=cenaAparelho(R,gd);this.ap=ap;await new Promise(r=>setTimeout(r));
 E=await mundoEmVolta();U=uniformes();U.uOrig.value.set(...p(...INI));cena=new N.Scene;cam=new N.PerspectiveCamera(30,1,.3,460);cena.add(ceu(U),nuvens(U,Array.from({length:26},(_,i)=>{const a=i/26*6.283+sorte(i,1)*.2,r=150+sorte(i,2)*60;return[20+Math.sin(a)*r,16+sorte(i,3)*40,15-Math.cos(a)*r,24+sorte(i,4)*26,a]})));chaoM=chaoDoMundo(U,E);cena.add(chaoM);
 M.primavera=at=await cidade('primavera');M.primavera.usada=1;lug=[...at.D.lug,['fonte',20,24,2.6,23,0]];cena.add(at.G);chaoM.V.uLuz.value=at.E.luz.value;chaoM.V.uReg.value=at.E.reg.value;chaoM.V.uLO=at.E.LO;chaoM.material.uniforms.uLO=at.E.LO;const g=[...at.D.livre];mp=mapa(Array.from({length:H},(_,y)=>g.slice((y+Y0)*44+X0,(y+Y0)*44+X0+W).join('')).join(''),W,H);
 G=gente(U,gd,['s1','tm4','s4','f5','tv1','n2','oF','s2','t4','f3','n5','tv5','oM','bbM','gato0','gato2','cao0','cao3','pomba','pomba','pomba','pomba','gaivota','gaivota','gaivota','papagaio0','barquinho','bike','k3','balao','cabine','cabine','barca','barco2','gaivota','gaivota'],{luz:at.U.uLuz,reg:at.U.uReg,fino:{gaivota:2,pomba:3,bike:3,papagaio0:3,cabine:20,barca:15,barco2:7,balao:12}});eu=G.atores[0];G.eu=eu;[eu.x,eu.z]=p(...INI);
 G.atores.forEach((a,i)=>{if(!i)return;a.livre=i<18;if(a.livre){const q=mp.perto(4+sorte(i,1)*32,6+sorte(i,2)*30)||[20,20];a.x=q[0]+.5;a.z=q[1]+.7;a.espera=sorte(i,3)*3;a.vel=i>13?1.9:1+sorte(i,4)*.7}});
 cor=coracao();const l=[];for(const q of[...at.postes,...at.E.postes])l.push([...q,0]);for(let i=0;i<46;i++)l.push([2+Math.random()*36,.6+Math.random()*2.2,2+Math.random()*34,1]);for(let i=0;i<150;i++)l.push([Math.random()*76-18,Math.random()*9,Math.random()*66-14,2]);for(let i=0;i<36;i++)l.push([20,2.6,19.4,3]);for(const q of lug)if(/^(h\d|eu)$/.test(q[0]))for(let i=0;i<4;i++)l.push([q[2]-2.7,q[3]-.2,q[4]-3,4]);for(let i=0;i<620;i++)l.push([Math.random()*96-26,Math.random()*14,Math.random()*92-26,5]);for(let i=0;i<5;i++)for(let k=0;k<64;k++)l.push([i,k/32*Math.PI+(k%3)*.05,[1,.74,.45][k%3],7]);pt=pontos(U,l);ch=chuva(U,90,84,900);ch.position.set(-25,0,-23);
 /* o cabo do teleférico, da estação da cidade à montanha */
 {const A=new N.Vector3(5,3.6,38.6),B=new N.Vector3(-3.5,pico(-3.5,-41)+3.6,-41.5);cabo=[A,B];cena.add(new N.Line(new N.BufferGeometry().setFromPoints([A,B]),new N.LineBasicMaterial({color:0x4a4038,transparent:true,opacity:.8})));cabo.linha=cena.children.at(-1)}
 cena.add(G.malha,G.sombra,cor,pt,ch);this.G=G},
mede(e){ap?.mede(e);if(!cam)return;cam.aspect=e.W/e.H;cam.fov=cam.aspect<1.1?36:28;cam.updateProjectionMatrix();U.uPx.value=e.H*e.dpr/2/Math.tan(cam.fov*Math.PI/360);U.uAsp.value.set(cam.aspect,1)},
controle(nome,x,e){if(nome==='hora'){horaU=x==null||x===''?null:+x}else if(nome==='tempo'||nome==='estacao'){if(PETALA[x])this.muda(x,e),nome==='tempo'&&(tempo='sol');else if(TEMPO[x]){tempo=x;if(x==='neve')this.muda('inverno',e);else if(x==='sol'&&est==='inverno')this.muda('primavera',e)}alvoCl=TEMPO[tempo]}else return false;return true},
async muda(n,e){if(n===est&&!troca)return;est0=est;est=n;const m=M[n]??=await cidade(n);if(est!==n||m===at)return;if(troca){troca.de.G.parent&&cena.remove(troca.de.G);acaba(at)}cena.add(m.G);chaoM.V.uS.value.set(EST.indexOf(est0),EST.indexOf(n),0);chaoM.V.uLuz.value=m.E.luz.value;troca={de:at,t:e.vivo?0:1};at=m;m.U.uMonta.value=0;m.U.uFora.value=0;m.U.uRaio.value=0;m.U.uBuraco.value=-1;e.pinta(120);G.malha.material.uniforms.uLuz.value=m.U.uLuz.value},
anda(e){const s=e.sec,{t,dt,vivo,quieto}=e,mm=s.mergulho,to=s.topo;let P=mm?(mm.m>0?.04+.66*mm.m:to?.04*clamp(-to.top/to.h):.04):to&&to.top+to.h>e.vh*.5?0:.7;if(quieto)P=P<.3?0:.7;e.P=P;const sobe=sv(.36,.68,P),D=s.dia,ld=D?.l||0,emDia=D?sv(e.vh*.7,0,D.top):0;
 U.uTempo.value=t;const mt=clamp((P-.36)/.3);if(troca){troca.t+=dt/1.7;const k=clamp(troca.t);at.U.uMonta.value=k*1.02;at.U.uRaio.value=k*36;chaoM.V.uS.value.z=k>=1?1e4:Math.max(k*36,k*k*k*260);troca.de.U.uFora.value=k*1.02;troca.de.U.uBuraco.value=k*36;if(k>=1){cena.remove(troca.de.G);acaba(at);troca=null}}else at.U.uMonta.value=mt;
 U.uOnda.value=P>=.7?1e4:sv(.37,.6,P)*44+Math.pow(sv(.52,.7,P),2)*420;chaoM.visible=P>.3;cabo.linha.visible=P>.68;chaoM.V.uMolhado.value=cl.chuva;pt.v.uPronto.value=sv(.6,.68,P);
 /* hora e tempo */
 const alvo=horaU??(quieto?13.5:mix(13.5,20.8,D?(D.curta?sv(1,10,D.visto):sv(.12,.72,ld)):0));h+=(alvo-h)*(vivo?Math.min(1,dt*7):1);if(Math.abs(alvo-h)<.01)h=alvo;const k=vivo?Math.min(1,dt*1.8):1;for(const q of['cinza','chuva','neve','acende'])cl[q]+=((alvoCl[q]||0)-cl[q])*k;cl.vento+=((alvoCl.vento||1)-cl.vento)*k;for(const q of['cor','ceu','ceu2'])cl[q]=alvoCl[q]||(cl.cinza>.05?cl[q]:undefined);
 const n=hora(U,h,cl);if(tempo==='bravo'&&vivo){if(t>prox){prox=t+4.5+Math.random()*5;raio=1}raio*=Math.pow(.02,dt);if(raio>.02){U.uCor.value.addScalar(raio*.55);U.uCeu1.value.addScalar(raio*.3);U.uCeu2.value.addScalar(raio*.3)}}
 U.uVento.value=cl.vento;U.uMolhado.value=cl.chuva;ch.v.uQ.value=cl.chuva;ch.visible=cl.chuva>.02;pt.v.uNeve.value=cl.neve;pt.v.uFogo.value=P>=.68&&vivo&&tempo==='sol'?sv(19.5,20.3,h):0;pt.v.uFogoL.value.set(e.W/e.H<1.1?F.x*.4+12:22,e.W/e.H<1.1?5:3.5,e.W/e.H<1.1?1:-9);const pe=PETALA[est];pt.v.uPet.value.set(...hex(pe[0]));pt.v.uPetN.value=pe[1]*(1-cl.chuva);
 const est1=[Math.round(h*10)/10,tempo,est,n>.3].join();if(est1!==ultimo){ultimo=est1;e.avisa('estado',{hora:h,tempo,estacao:est,noite:n>.3||cl.cinza>.7,auto:horaU===null})}
 /* quem passeia */
 const solto=P>.62&&!quieto;eu.anda=false;eu.sombra=1;if(!solto){if(P<.5){[eu.x,eu.z]=p(...INI);eu.rota=null;tour=0;eu.espera=1}}else if(t>(eu.feliz||0)){if(eu.rota?.length){if(passo(eu,dt,indo?4:2.6)){if(indo){indo.ao?.();indo=null;eu.espera=7}else eu.espera=.7}}else if((eu.espera-=dt)<0){const q=p(...TOUR[tour++%TOUR.length]);eu.rota=mp.rota(eu.x,eu.z,...q)}}
 const foge=tempo==='bravo';for(const a of G.atores){a.anda&&=a===eu;if(a===eu)continue;if(a.livre){if(!vivo||t<(a.feliz||0));else if(a.rota?.length)passo(a,dt,a.vel*(foge?2.2:1));else if((a.espera-=dt)<0){a.espera=foge?.2:.6+Math.random()*3.5;const q=[a.x+(Math.random()-.5)*18,a.z+(Math.random()-.5)*16];a.rota=mp.rota(a.x,a.z,clamp(q[0],1,38),clamp(q[1],1,36)).slice(0,22)}
   const nasc=clamp((at.U.uMonta.value*1.25-.7-a.i*.012)*6);a.ve=(troca?1:nasc)>0;const e1=troca?1:nasc<1?Math.sin(nasc*2.2)*1.2:1;a.sx=a.sy=e1*(1+.32*sobe);if(a.i>13){a.espelha=1;a.q=0;a.ry=0;a.alto=t<(a.feliz||0)?Math.abs(Math.sin((a.feliz-t)*7))*.5:a.anda?Math.abs(Math.sin(t*9+a.i))*.1:0;a.sombra=1.1}else pose(a,t,t<(a.feliz||0)&&a.feliz)}}
 G.V.uBorda.value=P>.55?1:0;pose(eu,t,t<(eu.feliz||0)&&eu.feliz,sobe);eu.sx=eu.sy=1.12+.36*sobe;bichos(t,dt,sobe,foge);cor.anda(t);
 if(P<.42)ap.anda(e);
 /* a câmera sai do tamanho exato do bichinho no visor, recua e passa a acompanhar */
 const ret=cam.aspect<1.1,f=Math.tan(cam.fov*Math.PI/360);e.fre=P<.42&&e.janela;if(e.fre)jan=e.janela;const[x0,y0,x1,y1]=jan,D0=.07/((y1-y0)/42*f),[ex,ez]=p(...INI);A.set(ex-(x0+x1)/2*D0*f*cam.aspect,.56-(y0+16*(y1-y0)/42)*D0*f,ez+D0+.2);
 const sc=s.cidade,sd=s.dia,cc=ret?mix(sc?.c||0,sd?.c||0,emDia)*sv(.42,.7,P):0,ff=ret?mix(sc?.f||1,sd?.f||1,emDia):1;
 /* "lon" é a vista de longe, com a cidade pequena no meio do mundo: ao sair do visor, e de novo no dia. Na seção da cidade a câmera chega perto */
 lon=Math.max(emDia,sv(.5,.7,P)*(sc?sv(e.vh*.3,e.vh,sc.top):0));
 const lar=ret?mix(16.5,34,lon):mix(50,100,lon),Df=Math.max(lar/2/(f*cam.aspect),(ret?mix(27,66,lon)/mix(1,ff,sv(.42,.7,P)):mix(32,60,lon))/2/f),el=ret?mix(.5,.4,lon):mix(.42,.34,lon),lc=s.cidade?.l||0,or=(quieto?.1:mix(-.3,.2,(clamp((P-.5)*5)+lc+ld)/3)+Math.sin(t*.15)*.02)*(ret?.7:1)+gx*(1-emDia),vira=clamp(Math.abs(gx)/.9),baixa=0;wpp=lar/e.W;
 U.uNv.value.set(Df*1.12+6,Df*1.12+190,sobe);
 /* o arrasto: em pé, corre a cidade e, na beirada, gira em volta dela; deitado, gira. Uns segundos depois volta sozinho, pelo lado mais curto */
 if(!e.toque&&(t-tp>5||indo)){const q=Math.pow(.5,dt);gx-=Math.round(gx/6.2832)*6.2832;pan*=q;gx*=q}
 e.encaixa(cam,cc);const kf=1-Math.pow(.25,dt);if(P<.6)F.set(20,0,21.5);F.x+=(clamp(eu.x,9,31)-F.x)*kf;F.z+=(clamp(eu.z-1,10,30)-F.z)*kf;const seg=(ret?1:.12)*(1-lon)*(1-vira);L.set(mix(20,F.x,seg),2.6+baixa,mix(ret?mix(20.5,15,lon):mix(19.5,12,lon),F.z+(ret?1:0),seg));
 if(ret){const x=L.x+pan*(1-emDia),y=clamp(x,3,37);if(e.toque&&x!==y){gx-=(x-y)*.022;pan=y-L.x}L.x=y}
 B.set(L.x+Math.sin(or)*Math.cos(el)*Df,L.y+Math.sin(el)*Df,L.z+Math.cos(or)*Math.cos(el)*Df);cam.position.copy(A).lerp(B,sobe*sobe*(sobe*.35+.65));cam.lookAt(v2.set(A.x,A.y,A.z-D0).lerp(L,sv(0,.7,sobe)));if(livre){cam.position.set(...livre.p);cam.lookAt(...livre.l)}
 /* onde fica o horizonte na tela, para o céu e a névoa se encontrarem ali */
 cam.updateMatrixWorld();cam.getWorldDirection(v);v.y=0;v.normalize().multiplyScalar(4000).add(cam.position);v.y=cam.position.y;v.project(cam);U.uHor.value=sobe>.5?clamp((v.y+1)/2,-.4,2):-1;
 /* o balão voa sobre os campos do leste; o teleférico vai e vem; a barca e um barco andam no mar */
 {const g=G.atores,a=g[29],k=mix(1.5,3,lon),longe=sobe>.75;a.ve=longe&&tempo!=='bravo';a.x=(ret?31:52)+Math.sin(t*.03)*3;a.y=(ret?9:12)+k+Math.sin(t*.4)*.4;a.z=ret?-16:-10;a.sx=a.sy=k*.8;a.ry=or;a.sombra=0;
  for(const n of[30,31]){const b=g[n],u=(t*.022+(n-30)*.5)%1,w=n===30?u:1-u;b.ve=longe;b.x=mix(cabo[0].x,cabo[1].x,w);b.y=mix(cabo[0].y,cabo[1].y,w)-2.85;b.z=mix(cabo[0].z,cabo[1].z,w)+.4;b.ry=Math.sin(t*1.4+n)*.09;b.sx=b.sy=1;b.sombra=0}
  for(const[n,z,ve,d]of[[32,78,.9,1],[33,92,.6,-1]]){const b=g[n],u=(t*ve+n*31)%150;b.ve=longe;b.x=d>0?u-50:100-u;b.z=z;b.y=-.3+Math.sin(t*1.5+n)*.1;b.espelha=1;b.vira=d;b.sx=b.sy=n===32?1.5:1.3;b.ry=Math.sin(t*.9+n)*.04;b.sombra=0}
  for(const n of[34,35]){const b=g[n],u=t*.2+n*2;b.ve=longe;b.x=24+Math.sin(u)*26;b.z=62+Math.cos(u*.8)*9;b.y=7+Math.sin(t*.7+n);b.sx=1.4;b.sy=1.4*(.75+.35*Math.sin(t*9+n));b.espelha=1;b.vira=Math.cos(u)>0?1:-1;b.sombra=0}
  G.grava();
  /* o sol nunca fica atrás do cesto: perto do balão, ele sobe */
  const c=U.uAstro.value,q=v.set(a.x,a.y+3*a.sy,a.z).project(cam),dx=(c.x-(q.x+1)/2)*cam.aspect,m=.2;c.y=Math.max(c.y,U.uHor.value+.09);if(a.ve&&Math.abs(dx)<m)c.y=Math.max(c.y,(q.y+1)/2+Math.sqrt(m*m-dx*dx))}},
desenha(e){const P=e.P,w=e.fre,[fx,fy,fw,fh]=e.fresta;if(P<.42)ap.fundoDe(e);
 if(P>.24){R.clearDepth();if(w){const a=(clamp(w[0],-1,1)+1)/2*e.W,b=Math.max(fy,(clamp(w[1],-1,1)+1)/2*e.H),c=Math.min(fy+fh,(clamp(w[3],-1,1)+1)/2*e.H);R.setScissor(a,b,(clamp(w[2],-1,1)+1)/2*e.W-a,Math.max(0,c-b))}R.render(cena,cam);R.setScissor(fx,fy,fw,fh);R.clearDepth()}
 if(P<.42)ap.desenha(e)},
baixo(ev,e){if(e.P<.2)ap.baixo(ev,e);h0=h},
move(ev,dx,e){if(e.P<.2)return ap.move(ev,dx,e);const d=ev.clientX-e.toque.x0;if(e.toque.sec==='dia'&&Math.abs(d)>8)horaU=clamp(h0+d/Math.min(e.W,700)*15,6,22);else if(e.toque.sec!=='dia'&&e.P>.62){tp=e.t;if(e.W/e.H<1.1)pan-=dx*wpp;else gx-=dx*.0045}},
solta(a,e){if(ap)ap.solta(a,e)},
toque(ev,e,a){if(e.P<.2)return ap.toque(ev,e,a);if(e.P<.62)return;const r=e.mira(ev,cam).ray,o=r.origin,d=r.direction;
 /* outro bichinho: vai até lá e diz oi */
 let m=null,md=1.2;for(const b of G.atores){if(!b.livre&&b!==eu)continue;const l=r.distanceToPoint(v.set(b.x,.8,b.z));if(l<md){md=l;m=b}}if(m===eu){eu.feliz=e.t+1.3;cor.de(eu,e.t);return}
 /* um lugar com nome: ele vai até a porta */
 let q=null,qz=-1;for(const l of lug){const[id,x0,x1,top,z]=l,k=(z-Y0-o.z)/d.z,x=o.x+d.x*k+X0,y=o.y+d.y*k;if(k>0&&x>x0-.2&&x<x1+.2&&y>-.2&&y<top+.3&&z>qz){q=l;qz=z}}
 if(m&&(md<.75||!q||m.z+Y0>qz-.5)){m.rota=null;m.espera=6;const t0=e.t;indo={ao(){const w=U.uTempo.value;eu.feliz=m.feliz=w+1.4;cor.de(m,w);e.avisa('oi',{quem:m.nome})}};eu.rota=mp.rota(eu.x,eu.z,m.x+(eu.x<m.x?-1.2:1.2),m.z);if(!eu.rota.length)indo.ao(),indo=null;return}
 if(q){const cx=(q[1]+q[2])/2-X0;U.uToque.value.set(cx,(q[4]-Y0)-(q[3]>3?.94:.2),e.t,.9);indo={ao(){e.avisa('lugar',{id:q[0],chegou:true,...e.naTela(cx,q[3],q[4]-Y0,cam)})}};eu.rota=mp.rota(eu.x,eu.z,cx,q[4]-Y0+.6);e.avisa('lugar',{id:q[0],chegou:false,...e.naTela(cx,q[3],q[4]-Y0,cam)});return}
 let id=null;const k=-o.y/d.y,x=o.x+d.x*k,z=o.z+d.z*k,gx=x+X0,gz=z+Y0;if(((gx-10)/6.8)**2+((gz-8.5)/4.8)**2<1)id='lago';else if(gx>24&&gx<41&&gz>3&&gz<15)id='bosque';else if(gx>28.8&&gx<31.2&&gz>31.8&&gz<35.2)id='canteiro';if(id)e.avisa('lugar',{id,chegou:false,x:ev.clientX,y:ev.clientY});if(k<0||x<0||z<0||x>W||z>H)return;U.uToque.value.set(x,z,e.t,1.6);indo={};eu.rota=mp.rota(eu.x,eu.z,x,z)}};
function acaba(m){m.U.uMonta.value=1;m.U.uFora.value=0;m.U.uRaio.value=999;m.U.uBuraco.value=-1}
function bichos(t,dt,sobe,foge){const g=G.atores,ve=sobe>.75;for(let i=18;i<g.length;i++){const a=g[i];a.ve=ve;a.q=0}
 for(let i=18;i<22;i++){const a=g[i],r=sorte(i,5);const c=(t*.06+r)%1,voa=c>.8||foge;a.x=13+i*1.1%5+(i-18)*3.2+Math.sin(t*.3+i)*.4;a.z=16.4+sorte(i,6)*3;a.sx=a.sy=1.1;if(voa){const k=foge?1:(c-.8)/.2;a.y=Math.sin(k*3.14)*5;a.x+=Math.sin(k*6.28)*6;a.sy=.7+.5*Math.abs(Math.sin(t*16))}else{a.y=0;a.alto=0;a.ry=Math.sin(t*3+i*2)>.6?.6:0}a.sombra=.7}
 for(let i=22;i<25;i++){const a=g[i],u=(t*(.028+i*.0011)+sorte(i,1))%1,s=i%2?1:-1;a.x=20+s*(u*76-38);a.z=8+i%3*8+Math.sin(u*9)*3;a.y=9+Math.sin(t*.7+i)*.7;a.sx=1.3;a.espelha=1;a.vira=s;a.sy=1.3*(.75+.35*Math.sin(t*9+i*2));a.sombra=0}
 {const a=g[25],u=t*.35;a.x=26+Math.sin(u)*7;a.z=26+Math.cos(u*.8)*5;a.y=4.2+Math.sin(u*2.3)*.6;a.sy=1.1*(.8+.3*Math.sin(t*14));a.sx=1.1;a.espelha=1;a.vira=Math.cos(u)>0?1:-1;a.sombra=0}
 {const a=g[26],u=t*.12;a.x=8+Math.cos(u)*3.4;a.z=6.6+Math.sin(u)*1.7;a.y=.02+Math.sin(t*1.6)*.05;a.espelha=1;a.vira=Math.sin(u)>0?-1:1;a.ry=Math.sin(t*1.3)*.05;a.sombra=0}
 {const b=g[27],c=g[28],u=(t*.05)%2,s=u<1?1:-1,k=u<1?u:2-u;b.x=c.x=3+k*34;b.z=34.9;c.z=34.75;b.espelha=c.espelha=1;b.vira=c.vira=s;b.sx=b.sy=1.35;c.sx=c.sy=1.2;b.y=0;c.y=.42+Math.abs(Math.sin(t*8))*.04;c.q=Math.floor(t*6)%2;c.x-=s*.15;b.sombra=1.6;c.sombra=0}}
}
