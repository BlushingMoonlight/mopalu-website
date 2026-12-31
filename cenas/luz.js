/* A cor de cada hora (a rua vem da tabela do próprio jogo), o céu e os pedaços de sombreador que todas as maquetes usam. */
import * as N from 'three';import {hex} from './uteis.js';
const V3=N.Vector3,V2=N.Vector2,tab=l=>l.map(([h,...c])=>[h,c.map(hex)]);
const RUA=tab([[0,'#6970ae'],[4.8,'#6970ae'],[5.8,'#a68fb6'],[6.6,'#f6c6a2'],[8,'#fff0d6'],[11,'#fffaf0'],[15,'#fff1d6'],[16.4,'#ffdca6'],[17.4,'#ffc18e'],[18.2,'#f7ac8c'],[18.9,'#c792a8'],[19.8,'#7a76b0'],[20.8,'#6970ae'],[24,'#6970ae']]);
const CEU=tab([[0,'#141b4a','#4a4c96'],[4.8,'#1a2256','#565399'],[6,'#6a7fc4','#ffc3a0'],[7.5,'#74c3ee','#ffeccf'],[10,'#6ec8f0','#d8f3fb'],[15,'#6ec8f0','#dcf4f6'],[16.8,'#7fb8e6','#ffe2b0'],[17.9,'#7a86cf','#ffb487'],[18.8,'#4f4f9f','#f78f86'],[19.8,'#262b6b','#8a62a4'],[20.8,'#141b4a','#4a4c96'],[24,'#141b4a','#4a4c96']]);
const em=(T,h)=>{let i=1;while(i<T.length-1&&T[i][0]<h)i++;const a=T[i-1],b=T[i];let k=Math.max(0,Math.min(1,(h-a[0])/(b[0]-a[0])));k=k*k*(3-2*k);return a[1].map((c,j)=>c.map((v,q)=>v+(b[1][j][q]-v)*k))};
export const textura=(i,f=N.LinearFilter)=>{const t=i.isTexture?i:i.getContext?new N.CanvasTexture(i):new N.Texture(i);t.colorSpace=N.NoColorSpace;t.generateMipmaps=false;t.minFilter=t.magFilter=f;t.flipY=false;t.needsUpdate=true;return t};
export const PRETO=(()=>{const t=new N.DataTexture(new Uint8Array([0,0,0,255]),1,1);t.needsUpdate=true;return t})();
export const uniformes=()=>({uTempo:{value:0},uCor:{value:new V3(1,1,1)},uNoite:{value:0},uSol:{value:0},uOnda:{value:99},uOrig:{value:new V2(22,24.6)},uSomb:{value:new V2},uForca:{value:.35},uCeu1:{value:new V3},uCeu2:{value:new V3},uAstro:{value:new V3},uAsp:{value:new V2(1,1)},uFim:{value:new V3},uNev:{value:0},uPx:{value:1},uVento:{value:1},uToque:{value:new N.Vector4(0,0,-9,2.2)},uMolhado:{value:0},uCinza:{value:0},uNv:{value:new V3(1e4,2e4,0)},uLO:{value:new V2},uHor:{value:-1},uGiro:{value:new V2(1,0)}});
const c1=new V3,c2=new V3;
/* clima: cinza 0 a 1, mistura [cor, quanto] */
export function hora(U,h,cl={}){const[r]=em(RUA,h),[a,b]=em(CEU,h),n=h<5?1:h<6.5?1-(h-5)/1.5:h<17.2?0:h<19.4?(h-17.2)/2.2:1,s=Math.max(-1,Math.min(1,(h-12.5)/6)),z=cl.cinza||0;
 U.uCor.value.set(...r);U.uCeu1.value.set(...a);U.uCeu2.value.set(...b);if(z){c1.set(...hex(n>.6?'#4f598f':cl.cor||'#a9b8cc'));U.uCor.value.lerp(c1,z*.62);c2.set(...hex(n>.6?'#1a2040':cl.ceu||'#8fa3ba'));U.uCeu1.value.lerp(c2,z*.8);c2.set(...hex(n>.6?'#343b66':cl.ceu2||'#c3d0dc'));U.uCeu2.value.lerp(c2,z*.8)}
 const noite=Math.max(n,z*(cl.acende||0));U.uNoite.value=noite;U.uSol.value=s;U.uFim.value.copy(U.uCeu2.value);U.uCinza.value=z;
 const alt=Math.max(0,Math.cos(s*1.25));U.uSomb.value.set(s*1.25+.12,-.28-.3*(1-alt));U.uForca.value=(n>=1?.16:.4*(1-n)+.16*n)*(1-z*.75);if(n>.5){const k=Math.min(1,(n-.5)*2);U.uSomb.value.lerp(c3,k*k)}
 const dia=h>5.6&&h<18.9,k=dia?(h-5.6)/13.3:((h<12?h+24:h)-18.9)/10.7,pe=U.uAsp.value.x<1.1;U.uAstro.value.set(pe?.91:dia?.5+.42*k:.86-.1*k,dia?.42+.46*Math.sin(k*Math.PI):.76+.12*Math.sin(k*Math.PI),dia?0:1);if(pe)U.uAstro.value.y=Math.min(U.uAstro.value.y,.8);return n}
const c3=new V2(.35,-.35);
export const AMOSTRA=`
vec4 pix(sampler2D t,vec2 u,vec2 s){vec2 p=u*s,f=fwidth(p),i=floor(p+.5);p=i+clamp((p-i)/max(f,1e-4),-.5,.5);return texture2D(t,p/s);}
vec3 visor(vec3 c){float l=dot(c,vec3(.3,.59,.11));return mix(vec3(.13,.19,.22),vec3(.894,.925,.839),smoothstep(.28,.62,l));}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}`;
export const LUZ=`
uniform vec3 uCor,uFim;uniform float uNoite,uOnda,uSol,uNev,uTempo;uniform sampler2D uLuz;uniform vec2 uOrig,uReg,uLO;uniform vec3 uNv;
/* a névoa do horizonte: some no céu o que está longe da câmera */
vec3 nevoa(vec3 c,vec3 w){return mix(c,uFim,uNv.z*smoothstep(uNv.x,uNv.y,1./gl_FragCoord.w));}
/* de dia não há luz a somar, e com a cidade montada não há onda: sai antes, e o quadro fica leve */
vec3 acende(vec3 c,vec3 w,float sombra,float alto){if(uNoite<=0.)return c*uCor*sombra;vec3 p=texture2D(uLuz,(w.xz-uLO)/uReg).rgb*uNoite*alto;vec3 r=max(c*uCor*sombra,c*p*vec3(1.12,1.02,.92));return r+p*p*vec3(.10,.06,.03);}
vec3 onda(vec3 c,vec3 v,vec3 w){if(uOnda>1e3)return c;float d=distance(w.xz,uOrig)-uOnda;d+=(rnd(floor(w.xz*4.))-.5)*1.2;float k=smoothstep(0.,.35,-d);c=mix(v,c,k);return c+vec3(1.,.95,.7)*.5*smoothstep(1.4,0.,abs(d+.6))*step(.05,uOnda);}`;
/* o céu é pintado por último, só onde não há nada na frente: o que a cena cobre não custa */
export function ceu(U){const m=new N.Mesh(new N.PlaneGeometry(2,2),new N.ShaderMaterial({uniforms:U,depthTest:true,depthWrite:false,vertexShader:`varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}`,fragmentShader:`varying vec2 vU;uniform vec3 uCeu1,uCeu2,uAstro;uniform vec2 uAsp;uniform float uNoite,uTempo,uOnda,uCinza,uHor;${AMOSTRA}
void main(){vec2 p=vU*uAsp;float y=vU.y;vec3 c=uHor>-.5?mix(uCeu2,uCeu1,smoothstep(uHor,uHor+.55,y)):mix(mix(uCeu2,uCeu1,smoothstep(.3,.95,y)),mix(uCeu2,uCeu1,.72),smoothstep(.36,.0,y));
 vec2 g=floor(p*120.);float r=rnd(g);c+=step(.9965,r)*smoothstep(.35,.9,y)*uNoite*(1.-uCinza)*(.55+.45*sin(uTempo*2.+r*900.))*vec3(1.,.96,.8);
 float gr=uAsp.x<1.1?130.:90.;vec2 a=(floor(p*gr)+.5)/gr-uAstro.xy*uAsp;a*=uAsp.x<1.1?1.35:1.;float d=length(a);vec3 k=uAstro.z>.5?vec3(1.,.95,.76):vec3(1.,.93,.62);float m=step(d,.05);if(uAstro.z>.5)m*=1.-step(length(a-vec2(.02,.012)),.04);c+=(k*.22*smoothstep(.3,.04,d))*(1.-uCinza);c=mix(c,k,m*(1.-uCinza));
 gl_FragColor=vec4(mix(vec3(.894,.925,.839),c,smoothstep(2.,14.,uOnda)),1.);}`}));m.frustumCulled=false;m.renderOrder=5;return m}
/* nuvens em pixels: [x, y, z, largura, giro] */
export function nuvens(U,l){const c=document.createElement('canvas');c.width=40;c.height=16;const x=c.getContext('2d'),r=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};r(4,8,32,6,'#fff');r(8,5,12,4,'#fff');r(11,2,8,4,'#fff');r(20,4,10,5,'#fff');r(2,10,36,3,'#fff');r(4,13,32,1,'#c3d8f0');r(2,12,3,1,'#c3d8f0');r(20,8,10,1,'#e2eefa');
 const t=textura(c,N.NearestFilter);t.flipY=true;const p=[],u=[],f=[],i=[];l.forEach(([X,Y,Z,s,g=0],k)=>{const a=Math.cos(g)*s/2,b=Math.sin(g)*s/2;p.push(X-a,Y,Z-b,X+a,Y,Z+b,X+a,Y+s*.4,Z+b,X-a,Y+s*.4,Z-b);u.push(0,0,1,0,1,1,0,1);f.push(X,X,X,X);i.push(k*4,k*4+1,k*4+2,k*4,k*4+2,k*4+3)});const g=new N.BufferGeometry();g.setAttribute('position',new N.Float32BufferAttribute(p,3));g.setAttribute('uv',new N.Float32BufferAttribute(u,2));g.setAttribute('aF',new N.Float32BufferAttribute(f,1));g.setIndex(i);
 const m=new N.Mesh(g,new N.ShaderMaterial({uniforms:{...U,uN:{value:t}},transparent:true,depthWrite:false,side:N.DoubleSide,vertexShader:`attribute float aF;varying vec2 vU;uniform float uTempo,uVento;void main(){vU=uv;vec3 p=position;p.x+=sin(uTempo*.05+aF)*2.5;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying vec2 vU;uniform sampler2D uN;uniform vec3 uCeu2,uCor;uniform float uOnda,uNoite;void main(){vec4 t=texture2D(uN,vU);if(t.a<.5)discard;gl_FragColor=vec4(mix(t.rgb*uCor,uCeu2,.25+.45*uNoite),smoothstep(10.,24.,uOnda)*(.92-.3*uNoite));}`}));m.frustumCulled=false;m.renderOrder=-5;return m}
