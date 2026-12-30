/* O aparelho com o bichinho vivo no visor, sobre o fundo de anéis e ondas do jogo. A câmera entra pelo visor no mergulho. */
import * as N from 'three';import {aparelho} from './modelo-aparelho.js';import {clamp,sv,mix} from './uteis.js';
export function cenaAparelho(R,D){const fundo=new N.Mesh(new N.PlaneGeometry(2,2),new N.ShaderMaterial({uniforms:{uA:{value:new N.Vector2(1,1)},uC:{value:new N.Vector2(.5,.36)},uT:{value:0}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}',fragmentShader:`varying vec2 vU;uniform vec2 uA,uC;uniform float uT;void main(){vec2 p=(vU-uC)*uA;float d=length(p)/min(1.,max(uA.x,.62)),px=fwidth(d);vec3 c=vec3(.498,.816,.949);for(int i=0;i<4;i++){float r=.30+float(i)*.145+.006*sin(uT*.8-float(i)*.9);c=mix(c,vec3(1.),smoothstep(px,-px,abs(d-r)-.026)*(.5-.12*float(i)));}
float x=vU.x*uA.x,y=vU.y,py=fwidth(y)*1.2,k=1.7/max(uA.x,.75);float a=.185+.028*sin(x*k*3.1+.6+uT*.25)+.014*sin(x*k*6.7-uT*.2),b=.095+.02*sin(x*k*3.6+2.6-uT*.2)+.01*sin(x*k*7.9);c=mix(c,vec3(.294,.553,.941),smoothstep(py,-py,y-a));c=mix(c,vec3(.137,.188,.42),smoothstep(py,-py,y-b));gl_FragColor=vec4(c,1.);}`}));fundo.frustumCulled=false;fundo.renderOrder=-20;const ap=aparelho(R);const cf=new N.Scene;cf.add(fundo),ca=new N.PerspectiveCamera(26,1,.05,60),v=new N.Vector3,v2=new N.Vector3;
/* o mesmo bichinho da praça, em pontos: sem a borda de adesivo */
const pts=(()=>{const c=document.createElement('canvas');c.width=D.W;c.height=D.H;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(D.arte,0,0);return[[0,1],[2,3]].map(l=>l.map(f=>{const[s,ox,oy]=D.quem.s1[f],[a,b,w,h]=D.sp[s],d=x.getImageData(a,b,w,h).data,r=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if(d[k+3]>200&&d[k]+d[k+1]+d[k+2]<215)r.push([i+ox+16,28-oy-h+j])}return r}))})();
const COR=['.##.##.','#######','#######','.#####.','..###..','...#...'].flatMap((r,j)=>[...r].map((q,i)=>q==='#'?[i,j]:0).filter(Boolean));
let girar=0,vg=0,ic=0,feliz=-9;
const janela=()=>{const a=ap.dev.localToWorld(v.set(-ap.LW/2,ap.CY-ap.LH/2,ap.FZ-.05)).project(ca),x=a.x,y=a.y,b=ap.dev.localToWorld(v2.set(ap.LW/2,ap.CY+ap.LH/2,ap.FZ-.05)).project(ca);return[x,y,b.x,b.y]};
const aperta=(k,t)=>{if(k==='A')ic=ic%9+1;else{if(k==='C')ic=0;feliz=t+1.6}ap.K[k].t=t+.15};
return{ativa:p=>p<.42,toca:p=>p<.2,fundo,mede(e){fundo.material.uniforms.uA.value.set(e.W/e.H,1);fundo.material.uniforms.uC.value.set(e.W/e.H>1.1?.71:.5,e.W/e.H>1.1?.52:.36);ca.aspect=e.W/e.H;ca.updateProjectionMatrix()},
anda(e){const{t,vivo,W,H}=e,p=e.P,mg=sv(.1,.4,p),abre=sv(.27,.39,p),al=1-sv(.03,.16,p),larg=W/H>1.1;
 if(!(e.toque&&e.P<.2)){girar+=vg;vg*=.93;const volta=Math.round(girar/(Math.PI*2))*Math.PI*2;if(Math.abs(vg)<.002)girar+=(volta-girar)*(vivo?.05:.2)}
 ap.dev.rotation.set((.1+Math.sin(t*.9)*.03)*al,(girar+(e.quieto?-.32:-.34+Math.sin(t*.7)*.2))*al,0);ap.dev.position.y=Math.sin(t*1.3)*.04*al;
 for(const k in ap.K){const b=ap.K[k];b.b.position.z+=((b.t>t||b.s?-.085:.035)-b.b.position.z)*.4}
 const tn=Math.tan(ca.fov*Math.PI/360),sT=e.sec.topo||{c:0,f:1},dist=larg?Math.max(2.75/tn,3.35/(tn*ca.aspect)):Math.max(2.5/tn/(sT.f*.97),1.95/(tn*ca.aspect)),perto=Math.min(ap.LH/2/tn,ap.LW/2/(tn*ca.aspect))*.96,d=Math.exp(mix(Math.log(dist),Math.log(perto),mg)),lado=1-sv(.06,.24,p),des=larg?dist*tn*ca.aspect*.42*lado:0,dy=larg?0:-dist*tn*2*sT.c*lado;
 ca.position.set(-des,mix(0,ap.CY,sv(0,.55,mg))-dy,ap.FZ-.05+d);ca.lookAt(ca.position.x,ca.position.y,0);ca.updateMatrixWorld();
 ap.abre(abre);if(vivo||e.sujo)ap.corrente(vivo?2:e.sujo>2?90:2);
 const fe=t<feliz,fr=Math.floor(t*(fe?5:1.7))%2,s=pts[fe?1:0][fr].map(([a,b])=>(b+(fe&&fr?-3:0))*32+a);if(fe)for(const[a,b]of COR)s.push((b+3)*32+a+21);ap.tela(s,ic);ap.scene.updateMatrixWorld();
 fundo.material.uniforms.uT.value=t;e.janela=janela();e.abre=abre;},
/* onde o aparelho está na tela, para o teste conferir que o texto não fica em cima */
caixa(e){const b=new N.Box3().setFromObject(ap.shell),r=[1e9,1e9,-1e9,-1e9];for(let i=0;i<8;i++){v.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).project(ca);const x=(v.x+1)/2*e.W,y=(1-v.y)/2*e.H;r[0]=Math.min(r[0],x);r[1]=Math.min(r[1],y);r[2]=Math.max(r[2],x);r[3]=Math.max(r[3],y)}return r},
fundoDe:e=>e.R.render(cf,ca),desenha:e=>e.R.render(ap.scene,ca),
baixo(ev,e){const k=e.mira(ev,ca).intersectObjects([...ap.hits,ap.shell],false)[0]?.object.userData.k;if(k){e.toque.k=k;ap.K[k].s=1;aperta(k,e.t)}},
move(ev,dx,e){if(e.toque.k)return;vg=dx*.009;girar+=vg},
toque(ev,e){if(!e.toque&&e.mira(ev,ca).intersectObject(ap.lcdP)[0])feliz=e.t+1.6},
solta(a,e){if(a.k)ap.K[a.k].s=0;if(e.quieto)vg=0}}}
