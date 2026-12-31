/* O aparelho do jogo, refeito para o site: menos divisões, peças juntadas e sem prender a rolagem. */
import * as N from 'three';import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';import IC from './icones.js';
export function aparelho(R){
const scene=new N.Scene(),dev=new N.Group();scene.add(dev);
{const e=new N.Scene();e.background=new N.Color(0x8fa6a8);const pn=(c,i,x,y,z,w,h)=>{const m=new N.Mesh(new N.PlaneGeometry(w,h),new N.MeshBasicMaterial({color:new N.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)};
 pn(0xffffff,7,-5,6,5,5,3);pn(0xfff0d0,3,6,3,4,2,6);pn(0xffd9a0,1.6,0,-6,2,10,5);pn(0xffffff,3.5,3,5,-6,5,3);pn(0xbfe8ff,2,-6,0,-5,3,6);
 const p=new N.PMREMGenerator(R);scene.environment=p.fromScene(e,.03,.1,100,{size:128}).texture;scene.environmentIntensity=.5;p.dispose()}
const key=new N.DirectionalLight(0xffffff,1.35);key.position.set(-3,5,6);scene.add(key,new N.HemisphereLight(0xffffff,0xffe2b0,.98));
const pl=(color,o={})=>new N.MeshPhysicalMaterial({color,roughness:.34,clearcoat:.9,clearcoatRoughness:.12,...o});
const A=1.5,B=1.98,C=.7,fn=(x,y,z)=>{const w=A*(1-.03*y/B);return Math.pow(Math.pow(Math.pow(Math.abs(x/w),2.9)+Math.pow(Math.abs(y/B),2.7),3.2/2.8)+Math.pow(Math.abs(z/C),3.2),1/3.2)};
const raio=(f,b,n)=>{let a=0;for(let i=0;i<n;i++){const m=(a+b)/2;f(m)<1?a=m:b=m}return a},surf=(x,y)=>raio(m=>fn(x,y,m),C,20);
const body=new N.SphereGeometry(1,96,60);body.rotateX(Math.PI/2);
{const P=body.attributes.position,Q=body.attributes.normal,v=new N.Vector3(),g=new N.Vector3(),col=[],c1=new N.Color(0xff7a35),c2=new N.Color(0xe85a1c),h=.004;
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).normalize();v.multiplyScalar(raio(m=>fn(v.x*m,v.y*m,v.z*m),4,22));P.setXYZ(i,v.x,v.y,v.z>.5&&Math.abs(v.x)<1.02&&Math.abs(v.y-.42)<1.05?.45:v.z);
  g.set(fn(v.x+h,v.y,v.z)-fn(v.x-h,v.y,v.z),fn(v.x,v.y+h,v.z)-fn(v.x,v.y-h,v.z),fn(v.x,v.y,v.z+h)-fn(v.x,v.y,v.z-h)).normalize();Q.setXYZ(i,g.x,g.y,g.z);const c=v.z>0?c1:c2;col.push(c.r,c.g,c.b)}
 body.setAttribute('color',new N.Float32BufferAttribute(col,3));/* a frente é furada atrás do visor: por ali se vê a praça */const J=body.index.array,o=[],dn=i=>P.getZ(i)>0&&Math.abs(P.getX(i))<.96&&Math.abs(P.getY(i)-.4)<1.05;for(let i=0;i<J.length;i+=3)if(!(dn(J[i])||dn(J[i+1])||dn(J[i+2])))o.push(J[i],J[i+1],J[i+2]);body.setIndex(o)}
const shell=new N.Mesh(body,pl(0xffffff,{vertexColors:true}));dev.add(shell);
{const pts=[];for(let i=0;i<60;i++){const t=i/60*Math.PI*2,x=Math.cos(t),y=Math.sin(t),a=raio(m=>fn(x*m,y*m,0),4,20);pts.push(new N.Vector3(x*a,y*a,0))}
 dev.add(new N.Mesh(new N.TubeGeometry(new N.CatmullRomCurve3(pts,true),110,.017,5,true),new N.MeshStandardMaterial({color:0x8f2f0a,roughness:.6})))}
const rr=(w,h,r,bow=0)=>{const s=new N.Shape(),x=w/2,y=h/2,to=(cx,cy,a,b)=>bow?s.quadraticCurveTo(cx,cy,a,b):s.lineTo(a,b);s.moveTo(-x+r,-y);to(0,-y-bow,x-r,-y);s.quadraticCurveTo(x,-y,x,-y+r);to(x+bow,0,x,y-r);s.quadraticCurveTo(x,y,x-r,y);to(0,y+bow,-x+r,y);s.quadraticCurveTo(-x,y,-x,y-r);to(-x-bow,0,-x,-y+r);s.quadraticCurveTo(-x,-y,-x+r,-y);return s};
const ext=(s,d,b)=>new N.ExtrudeGeometry(s,{depth:d,bevelEnabled:!!b,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:12});
const LW=1.78,LH=LW*42/38,CY=.42,WY=-.045,FZ=.79;
{const s=rr(2.24,2.4,.3,.05),h=rr(LW+.06,LH+.06,.09);h.curves.forEach(c=>['v0','v1','v2'].forEach(k=>c[k]&&(c[k].y+=WY)));s.holes.push(h);const g=ext(s,.36,.05);g.translate(0,CY,FZ-.41);dev.add(new N.Mesh(g,pl(0xfff3dc)));
 dev.add(new N.Mesh(mergeGeometries([[0,LH/2+.008,LW+.05,.034],[0,-LH/2-.008,LW+.05,.034],[LW/2+.008,0,.034,LH],[-LW/2-.008,0,.034,LH]].map(([x,y,w,h])=>new N.BoxGeometry(w,h,.2).translate(x,CY+WY+y,FZ-.14))),new N.MeshStandardMaterial({color:0x23306b,roughness:.7})))}
/* o visor */
const TW=760,TH=840,CELL=20,BAND=120,MX=60,mk=()=>{const c=document.createElement('canvas');c.width=TW;c.height=TH;return c},tex=c=>{const t=new N.CanvasTexture(c);t.colorSpace=N.SRGBColorSpace;t.anisotropy=4;return t};
const card=mk(),kx=card.getContext('2d');kx.fillStyle='#e4ecd6';kx.fillRect(0,0,TW,TH);kx.strokeStyle='#cfe0ea';kx.lineWidth=26;for(let r=70;r<700;r+=84){kx.beginPath();kx.arc(TW/2,TH/2+300,r,0,7);kx.stroke()}
kx.fillStyle='#f8d3c4';kx.fillRect(0,0,TW,BAND-8);kx.fillRect(0,TH-BAND+8,TW,BAND);kx.fillStyle='#fbe3d8';for(let i=0;i<5;i++)for(const y of[56,TH-56]){kx.beginPath();kx.arc(76+i*152,y,46,0,7);kx.fill()}
const dots=mk(),dx=dots.getContext('2d'),dt=tex(dots),visor=[];
const plane=(m,z)=>{const p=new N.Mesh(new N.PlaneGeometry(LW,LH),m);p.position.set(0,CY+WY,z);dev.add(p);return p};
const lcd=(o,z,op=1)=>{const m=new N.MeshBasicMaterial({transparent:true,depthWrite:false,...o});m.userData.op=op;visor.push(m);return plane(m,z)};
lcd({map:tex(card)},FZ-.2);const sh=lcd({map:dt},FZ-.195,.17);sh.position.x+=.012;sh.position.y-=.016;const lcdP=lcd({map:dt},FZ-.15);
const vm=new N.MeshPhysicalMaterial({color:0,roughness:.06,transparent:true,blending:N.AdditiveBlending,depthWrite:false,specularIntensity:.55}),glass=plane(vm,FZ-.045);glass.renderOrder=5;
const paths=IC.map(s=>[...s.matchAll(/<path([^>]*)>|<circle([^>]*)>/g)].map(m=>{const a=m[1]||m[2],g=k=>(a.match(new RegExp('(?:^|\\s)'+k+'="([^"]*)"'))||[])[1];let p;if(m[1])p=new Path2D(g('d'));else{p=new Path2D();p.arc(+g('cx'),+g('cy'),+g('r'),0,7)}return{p,even:g('fill-rule')==='evenodd',line:+g('stroke-width')||0,only:g('fill')==='none'}}));
let sig='';function tela(pts,ic){const s=ic+pts.join();if(s===sig)return false;sig=s;dx.clearRect(0,0,TW,TH);
 dx.fillStyle='#1c2a3308';for(let y=0;y<30;y++)for(let x=0;x<32;x++)dx.fillRect(MX+x*CELL+1,BAND+y*CELL+1,CELL-2,CELL-2);dx.fillStyle='#16232cf2';for(const q of pts){const x=q%32,y=q>>5;if(y<30)dx.fillRect(MX+x*CELL+1,BAND+y*CELL+1,CELL-2,CELL-2)}
 paths.forEach((ps,i)=>{dx.save();dx.translate(76+(i%5)*152-39,(i<5?56:TH-56)-39);dx.scale(3.25,3.25);dx.globalAlpha=ic===i+1?.93:.09;dx.fillStyle=dx.strokeStyle='#16232c';dx.lineCap='round';for(const q of ps){if(!q.only)dx.fill(q.p,q.even?'evenodd':'nonzero');if(q.line){dx.lineWidth=q.line;dx.stroke(q.p)}}dx.restore()});dt.needsUpdate=true;return true}
const decal=(t,h,color,font='800 92px Grandstander, sans-serif')=>{const c=document.createElement('canvas'),x=c.getContext('2d');x.font=font;c.width=Math.ceil(x.measureText(t).width)+24;c.height=128;x.font=font;x.fillStyle=color;x.textAlign='center';x.textBaseline='middle';x.fillText(t,c.width/2,68);return new N.Mesh(new N.PlaneGeometry(h*c.width/128,h),new N.MeshBasicMaterial({map:tex(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}))};
/* botões: os três aros são uma peça só */
const K={},hits=[],aros=[],capG=mergeGeometries([new N.SphereGeometry(.225,28,10,0,Math.PI*2,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.62),new N.CylinderGeometry(.225,.225,.14,28,1,true).rotateX(Math.PI/2).translate(0,0,-.07)]),capM=pl(0x2c5be8,{roughness:.42,clearcoat:.55});
for(const[k,x,y]of[['A',-.62,-1.24],['B',0,-1.37],['C',.62,-1.24]]){const z=surf(x,y),g=new N.Group(),h=.01,n=new N.Vector3(fn(x+h,y,z)-fn(x-h,y,z),fn(x,y+h,z)-fn(x,y-h,z),fn(x,y,z+h)-fn(x,y,z-h)).normalize().add(new N.Vector3(0,0,1.6)).normalize();g.position.set(x,y,z);g.quaternion.setFromUnitVectors(new N.Vector3(0,0,1),n);g.updateMatrix();aros.push(new N.TorusGeometry(.248,.034,8,32).applyMatrix4(g.matrix));
 const b=new N.Mesh(capG,capM);b.position.z=.035;g.add(b);const hit=new N.Mesh(new N.SphereGeometry(.34,8,6),new N.MeshBasicMaterial({visible:false}));hit.userData.k=k;g.add(hit);hits.push(hit);dev.add(g);K[k]={b,t:0}}
dev.add(new N.Mesh(mergeGeometries(aros),pl(0xb8430f)));
/* verso */
const back=new N.Group();back.rotation.y=Math.PI;dev.add(back);{const g=ext(rr(1.7,1.25,.16),.1,.03);g.translate(0,-.12,.62);back.add(new N.Mesh(g,pl(0xf06a28,{roughness:.5,clearcoat:.3})));const d=[];for(let i=0;i<4;i++)d.push(new N.BoxGeometry(.36-.05*i,.022,.012).translate(0,-.46-.055*i,.751));back.add(new N.Mesh(mergeGeometries(d),new N.MeshStandardMaterial({color:0x5a1c04,roughness:.9})))}
dev.add(new N.Mesh(mergeGeometries([-.82,.82].map(x=>new N.SphereGeometry(.34,28,18).scale(1,.95,.8).translate(x,1.78,0))),new N.MeshPhysicalMaterial({color:0x2c5be8,roughness:.25,clearcoat:1})));
const an=new N.Vector3(1.6,.5,0);{const l=new N.Mesh(new N.TorusGeometry(.14,.045,10,28),pl(0xe85a1c));l.position.copy(an);dev.add(l)}
/* corrente: um pêndulo simples, que segue o giro */
const NB=14,SEG=.115,ball=new N.InstancedMesh(new N.SphereGeometry(.05,10,7),new N.MeshStandardMaterial({color:0xe3e7ea,metalness:1,roughness:.2}),NB);ball.frustumCulled=false;scene.add(ball);
const cp=[],co=[],m4=new N.Matrix4(),v1=new N.Vector3(),v2=new N.Vector3(),top=()=>dev.localToWorld(v1.set(an.x+.02,an.y-.13,0));
function corrente(n){dev.updateMatrixWorld();if(!cp.length){const a=top();for(let i=0;i<NB;i++){cp[i]=new N.Vector3(a.x+i*.004,a.y-i*SEG,a.z);co[i]=cp[i].clone()}}
 for(let s=0;s<n;s++){for(let i=1;i<NB;i++){const p=cp[i],o=co[i];v2.copy(p).sub(o).multiplyScalar(.965);o.copy(p);p.add(v2);p.y-=.0045}for(let r=0;r<8;r++){cp[0].copy(top());for(let i=1;i<NB;i++){v2.copy(cp[i]).sub(cp[i-1]);const d=v2.length()||1e-4,f=(d-SEG)/d*(i===1?1:.5);cp[i].addScaledVector(v2,-f);if(i>1)cp[i-1].addScaledVector(v2,f)}
  for(let i=2;i<NB;i++){const q=dev.worldToLocal(v2.copy(cp[i])),f=fn(q.x*.965,q.y*.965,q.z*.93);if(f<1){q.multiplyScalar(1/Math.max(f,.4));cp[i].copy(dev.localToWorld(q))}}}}
 for(let i=0;i<NB;i++)ball.setMatrixAt(i,m4.makeTranslation(cp[i].x,cp[i].y,cp[i].z));ball.instanceMatrix.needsUpdate=true}
let som;{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'#0a164070');g.addColorStop(.5,'#0a164030');g.addColorStop(1,'#0a164000');x.fillStyle=g;x.fillRect(0,0,128,128);const st=new N.CanvasTexture(c);st.colorSpace=N.SRGBColorSpace;/* sem isto ela clareia o azul-escuro em vez de sombrear */som=new N.Mesh(new N.PlaneGeometry(3.5,.6),new N.MeshBasicMaterial({map:st,transparent:true,depthWrite:false}));som.position.set(0,-2.32,-.6);som.renderOrder=-1;scene.add(som)}
{const l=decal('Mopalu',.17,'#23306b');l.position.set(0,CY+1.075,FZ+.004);dev.add(l);for(const k in K){const d=decal(k,.17,'#dfe8ff');d.position.z=.146;K[k].b.add(d)}const b=decal('Mopalu',.3,'#a33c0b');b.position.set(0,.1,.755);back.add(b)}
const abre=v=>{visor.forEach(m=>{m.opacity=m.userData.op*(1-v)});back.visible=v<=0;vm.opacity=.38*(1-v);glass.visible=v<.98;for(const m of visor)m.visible=v<.995};
return{scene,dev,K,hits,shell,lcdP,LW,LH,CX:0,CY:CY+WY,FZ,tela,corrente,abre,som}}
