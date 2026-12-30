/* O varal da praça: uma bandeira para cada estante completa da Casa das Lembranças, sempre no mesmo lugar do cordão. Só enfeite. */
window.VaralMod=function(X){
"use strict";
const{R,Q,VW,VH,D}=X,H=window.Historias,X0=13*Q+8,X1=20*Q-6,Y0=16*Q-22,PE=17*Q-1;
const COR={bosque:"#2f8f4a",campo:"#e0a52e",pantano:"#8a9a3a",costa:"#3f78c8",canion:"#c9502e",ruina:"#b3ab98",vento:"#8fd0ff",fundo:"#7a4fd0",porto:"#ff9fc4",coco:"#2fc4b2",vulcao:"#ff7a2a",flor:"#e8304a",gelo:"#ffffff",pirata:"#3a4060",estrela:"#ffe95c"};
const alt=x=>Y0+Math.round(Math.sin((x-X0)/(X1-X0)*Math.PI)*3);
function coisas(c,L){if(X1<c.x-8||X0>c.x+VW+8||PE<c.y-8||Y0>c.y+VH)return;const co=X.MUNDO.MU().co;L.push([PE,()=>{
 R(X0-1-c.x,Y0-2-c.y,3,12,D);R(X0-2-c.x,Y0-4-c.y,5,3,"#d8344a");R(X1-3-c.x,PE-1-c.y,8,2,"#0003");R(X1-1-c.x,Y0-2-c.y,3,PE-Y0+2,D);R(X1-2-c.x,Y0-4-c.y,5,3,"#d8344a");
 for(let x=X0+2;x<X1-1;x++)R(x-c.x,alt(x)-c.y,1,1,D);
 H.CO.forEach((e,i)=>{if(!co.includes(e.id))return;const x=X0+3+i*6,y=alt(x+2)-c.y+1,v=Math.sin(X.t*2.2+i*.7),d=v>.55?1:v<-.55?-1:0,k=COR[e.id];
  R(x-c.x,y-1,5,1,D);R(x-c.x,y,5,3,k);R(x-c.x+(d>0?1:0),y+3,d?4:5,1,k);R(x+1-c.x+d,y+4,3,2,k);R(x+2-c.x+d,y+6,1,2,k);R(x-c.x,y,1,3,"#fff6")})}])}
return{coisas,COR}};
