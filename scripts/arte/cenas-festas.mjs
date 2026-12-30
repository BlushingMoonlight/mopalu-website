const d={natal:[2026,11,22,19.5,2],bruxas:[2026,9,30,19.5,1],carnaval:[2027,1,8,15,0],pascoa:[2027,2,28,11,3]},L=[];
const S={natal:[[22,18],[12,20],[30,24],[8,30]],bruxas:[[25,9],[34,24],[12,31],[22,8]],carnaval:[[22,18],[36,23],[16,30],[20,37]],pascoa:[[12,12],[28,12],[33,33],[9,24]]};
for(const k in d)S[k].forEach(([x,y],i)=>{const[a,m,q,h,s]=d[k];L.push([`${k}-${i}`,`async({P,L,leva,T})=>{P.DAT.lab=Date.UTC(${a},${m},${q})/864e5;L.h=${h};L.sea=${s};leva(${x},${y},[0,1]);if('${k}'==='carnaval')T.pets.slice(0,6).forEach((p,i)=>{T.place(p,${x}-3+i,${y}+1+i%2);p.wait=60;p.dance=T.now()+99})}`,{n:12,seg:2,c:[0,26,160,120]}])});
export default L;
