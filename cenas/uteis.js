export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sv=(a,b,k)=>{k=clamp((k-a)/(b-a));return k*k*(3-2*k)},mix=(a,b,k)=>a+(b-a)*k;
export const img=u=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=u});
export const hex=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)/255);
let BASE='assets/cenas/';export const poeBase=b=>{BASE=b};
const guarda={};export const pacote=(n,luz)=>guarda[n]??=Promise.all([fetch(BASE+n+'.json').then(r=>{if(!r.ok)throw Error(n);return r.json()}),img(BASE+n+'.png'),luz?img(BASE+n+'-luz.png'):null]).then(([d,arte,l])=>({...d,arte,luzImg:l}));
export const figura=n=>guarda['f'+n]??=img(BASE+n+'.png');
export const sorte=(a,b=0)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s)};
