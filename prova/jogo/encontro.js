/* O encontro na praça: os lugares iguais para todos, a meta que a turma soma junto, o aviso, a ida e a volta, a mesa do sábado e quem
   recebe quem chega. Sem internet, os moradores ajudam. O fluxo: docs/fluxo/evento.md; no servidor, evento.mjs */
window.EncontroMod=function(X,C){
"use strict";
const{api,Z,S,R,h,F,D,Q,N,VW,VH,open,shut,toast,emote,say,hash,free,near,evNow,evNext}=X,tr=s=>X.tr(s),pad2=n=>String(n).padStart(2,"0"),EV=()=>window.PracaEV;
const PREMIO=60,META=8,AJUDA=["Cada peixe do lago conta.","Cada estrela conta.","Cada baú conta.","Cada regada na árvore conta.","Cada balão conta.","Cada dança no palco conta.","Cada coisa levada para a mesa conta."];
const ide=e=>e.id??"lab",naPraca=()=>X.my.x<N&&X.my.y<84;
/* o evento de agora no jogo salvo: o que já pegou, quanto ajudou, os moradores que ajudaram e se já ganhou */
function meu(e){const z=Z();if(z.evt?.id!==ide(e)||!z.evt.p)z.evt={id:ide(e),p:[],s:0,m:0,g:0,c:0,r:0};return z.evt}
/* estrelas, baús e balões: o número do evento diz onde, então são os mesmos para todo mundo */
function lugares(e){if(!e)return[];const v=meu(e);if(![1,2,4].includes(e.k))return[];const l=[],n=+e.id||7;for(let i=0;l.length<14&&i<4000;i++){const x=3+Math.floor(hash(n%9973,i,61)*(N-6)),y=3+Math.floor(hash(n%9973,i,67)*(N-6));if(free(x,y)&&X.reachT(x,y)&&!l.some(q=>Math.abs(q.x-x)+Math.abs(q.y-y)<4))l.push({x,y,i:l.length})}return l.filter(q=>!v.p.includes(q.i))}
/* ---------- a turma ---------- */
let tu=null,fes=0,cd=0,tm=0,diz=0;
const turma=e=>{const v=meu(e);return X.REDE.on()&&tu?.id===e.id?tu:{soma:v.s+v.m,meta:META,feito:v.g,gente:v.s?1:0}};
function festa(){fes=X.t+8;const e=evNow();if(e)meu(e).g=1;api.tune(api.SOM.evo);emote(X.my,"star",5);X.diary("ajudou a turma a bater a meta");diz=X.t+1.4;api.save()}
function ajuda(k,n=1){const e=evNow();if(!e||e.k!==k)return;if(k===3)cd=X.t+3;const v=meu(e);v.s+=n;if(X.REDE.on()&&e.id)envia(e,v);else confere(v);api.save()}
/* vai sempre o total: repetir não soma, e quem reconecta não perde. Daí em diante, quem paga este evento é o servidor */
const envia=(e,v)=>{if(!v.g&&v.s){v.r=1;X.REDE.manda("ajuda",e.id,Math.min(24,v.s))}};
function confere(v){if(!v.g&&!v.r&&v.s&&v.s+v.m>=META){v.g=1;X.pts(PREMIO);festa()}}
const RM={turma(id,soma,meta,feito,gente){const e=evNow();if(!tu&&e?.id===id)envia(e,meu(e));tu={id,soma,meta,feito,gente}},festa(id,n){X.ECO.ganha(n);festa()}};
/* a árvore, na quarta: depois da rega do dia, dá para continuar regando com a turma */
function rega(){if(evNow()?.k!==3)return false;shut();if(X.t<cd){toast("A terra ainda está bebendo. Um instante.");return true}cd=X.t+3;emote(X.my,"sun");api.tune([[900,60],[1100,60],[900,60]]);ajuda(3);return true}
/* ---------- a mesa do sábado ---------- */
const ME=[25,27,3];let posta=false;
const solo=v=>{for(let i=0;i<ME[2];i++)window.PracaMapa.solid[ME[1]*N+ME[0]+i]=v};
function mesa(){const e=evNow();if(e?.k!==6)return shut();const v=meu(e),s=S(),leva=(n,f)=>()=>{shut();if(evNow()?.k!==6)return toast("A mesa já foi recolhida.");f();ajuda(6,2);emote(X.my,"heart",3);api.tune(api.SOM.good);toast(`Ele levou para a mesa: ${n}.`)};
 open("Mesa da turma",["Cada um traz um pouco. Todos comem juntos."],[["Arrumar a mesa",()=>{shut();if(X.t<cd)return toast("Já está arrumada. Daqui a pouco tem mais.");cd=X.t+4;emote(X.my,"note",3);api.tune(api.SOM.key);ajuda(6)}],...(v.c?[]:[["Provar um pedaço",()=>{v.c=1;shut();X.glad(0);emote(X.my,"heart",3);toast("Que delícia!");api.save()}]]),...(v.s>=24?[]:[...Object.keys(s.foods).map(f=>[api.PT[f]||f,leva(api.PT[f]||f,()=>api.take("f",f)),0,"levar"]),...Object.keys(Z().pan).map(n=>[n,leva(n,()=>C.add(n,-1)),0,"levar"])]),["Sair",shut]])}
function reach(){if(!posta||X.scene)return null;const m=X.my,x=m.x+m.dir[0],y=m.y+m.dir[1];return y===ME[1]&&x>=ME[0]&&x<ME[0]+ME[2]?["Mesa da turma",mesa]:null}
function coisas(c,L){if(!posta)return;const x=ME[0]*Q-c.x,y=ME[1]*Q-c.y;if(x<-64||y<-32||x>VW||y>VH+16)return;const e=evNow(),n=e?Math.min(6,1+Math.floor(turma(e).soma/2)):1;L.push([(ME[1]+1)*Q-3,()=>{R(x+2,y+13,46,3,"#0003");R(x,y-3,48,14,D);R(x+1,y-2,46,8,"#fff8e6");for(let i=0;i<46;i+=8)R(x+1+i,y-2,4,8,"#ff9a8a");R(x+1,y+6,46,4,"#c98d55");R(x+3,y+10,3,5,D);R(x+42,y+10,3,5,D);
 const P=[[4,"#f0a03c"],[12,"#e8485f"],[20,"#8d68cf"],[27,"#58b88a"],[34,"#ffd45c"],[41,"#4a90e0"]];for(let i=0;i<n;i++){const[a,k]=P[i];R(x+a-1,y-4,6,4,D);R(x+a,y-3,4,2,"#fff");R(x+a,y-6,4,3,D);R(x+a+1,y-5,2,2,k)}}])}
/* ---------- ir e voltar ---------- */
let volta=null;
const preso=()=>C.tt||X.auto;
function ir(){const m=X.my;X.menuOff();if(preso())return toast("Termine aqui primeiro.");volta=m.boat?null:[m.x,m.y];m.boat=false;X.TEMPO.cancela();X.MUNDO.leva(22,24,volta?"Na praça! O Menu leva de volta para onde ele estava.":"Na praça!")}
function voltar(){const v=volta;X.menuOff();if(!v)return;if(preso()||X.my.boat)return toast("Termine aqui primeiro.");volta=null;X.TEMPO.cancela();X.MUNDO.leva(v[0],v[1],"De volta para onde ele estava.")}
function info(){const e=evNow();if(!e)return shut();const q=turma(e);open(EV()[e.k][0],[AJUDA[e.k],q.feito?"A turma já conseguiu!":`A turma: ${q.soma} de ${q.meta}`,...(X.REDE.on()?[`Ajudando: ${q.gente}`]:[]),meu(e).g?"O seu prêmio já veio.":`Quem ajudar ganha ${PREMIO} moedas.`],[["Certo",shut]])}
/* as linhas do Menu: o evento, quando há, e o caminho de volta */
const linhas=()=>{const e=evNow();return[...(e?[naPraca()?["O evento de agora",info,0,"","star"]:["Ir para o evento",ir,0,"","star"]]:[]),...(volta&&naPraca()?[["Voltar para onde estava",voltar,0,"","map"]]:[])]};
/* ---------- quem recebe quem chega: uma vez por dia ---------- */
let rec=null;
function recebe(){const z=Z(),d=X.dia1();if(rec===null){if(z.recD===d||X.auto||X.scene||X.menu||X.TEMPO.forte()||!naPraca()||X.my.y>43||!z.wel)return;const l=X.pets.filter(p=>p.r&&!p.bike);const p=l.find(p=>p.r.id==="bia")||l.sort((a,b)=>near(a,X.my)-near(b,X.my))[0];if(!p)return;
  z.recD=d;if(near(p,X.my)>9||near(p,X.my)<2){let ok=0;for(let q=6;q>3&&!ok;q--)for(const[a,b]of[[q,0],[-q,0],[0,q],[0,-q]])if(free(X.my.x+a,X.my.y+b)&&X.reachT(X.my.x+a,X.my.y+b)){X.place(p,X.my.x+a,X.my.y+b);ok=1;break}}rec={p,u:X.t+14};X.send(p,X.my.x,X.my.y,true);p.wait=9;return}
 const{p,u}=rec;if(near(p,X.my)<2.4){p.path=[];p.wait=7;p.flip=X.my.px>p.px?1:0;emote(p,"note",1);say(p,frase(),6);p.syU=X.t+8;p.emU=0;rec=0}else if(X.t>u)rec=0;else if(!p.path.length&&!p.mv)X.send(p,X.my.x,X.my.y,true)}
function frase(){const e=evNow(),n=evNext(),z=Z();if(e)return`Chegou na hora! Agora tem: ${EV()[e.k][0]}.`;if(n.at-Date.now()<4*36e5)return`Às ${pad2(n.at.getHours())}:${pad2(n.at.getMinutes())} tem evento aqui: ${EV()[n.k][0]}. Venha!`;const r=X.RES.find(r=>z.req[r.id]);if(r)return`Que bom te ver! ${r.n} procura uma coisa. Passe lá quando puder.`;return"Que bom te ver! Hoje a praça está gostosa."}
/* ---------- o laço ---------- */
let avis=0,tk=0;
function avisa(n=evNext(),d=n.at-Date.now()){if(d>0&&d<=6e5&&avis!==+n.at){avis=+n.at;toast(`Daqui a ${Math.max(1,Math.round(d/6e4))} min tem evento na praça: ${EV()[n.k][0]}`,6000)}}
function tick(d){const e=evNow(),q=e?.k===6;if(q!==posta&&!(q&&!X.scene&&!X.MUNDO.fora()&&X.my.y===ME[1]&&X.my.x>=ME[0]-1&&X.my.x<=ME[0]+ME[2])){posta=q;solo(q?1:0)}
 if(!X.REDE.on())tu=null;if(e&&!X.REDE.on()){const v=meu(e);if(v.s&&!v.g&&(tm+=d)>40){tm=0;v.m++;confere(v)}}
 if(diz&&X.t>diz){diz=0;toast(`A turma conseguiu! +${PREMIO} moedas`,6000)}
 if((tk-=d)>0)return;tk=1;if(!e)tu=null;if(!X.scene)avisa();if(rec!==0)recebe()}
/* a barra da turma, no canto, só na praça e na praia */
function hud(){const e=evNow();if(!e||X.menu||X.scene||!naPraca())return;const q=turma(e),y=X.LAR.prox()&&!Z().psH?92:50,w=236,k=Math.min(1,q.soma/q.meta);h.fillStyle="#1a1f3ad9";h.fillRect(8,y,w,40);h.fillStyle="#3b4470";h.fillRect(14,y+28,w-12,7);h.fillStyle=q.feito?"#8be08f":"#ffd45c";h.fillRect(14,y+28,Math.round((w-12)*(q.feito?1:k)),7);h.font=F(24,600);h.textBaseline="middle";h.textAlign="left";h.fillStyle="#fff";h.fillText(tr("A turma"),14,y+15,130);h.textAlign="right";h.fillText(q.feito?"✓":`${q.soma}/${q.meta}`,w+2,y+15,96);h.textAlign="left"}
const COR=["#ffd45c","#ff7a9c","#6fe0c8","#fff","#8d9bff"];
function ar(){if(X.t>fes||X.MUNDO.fora())return;for(let i=0;i<46;i++){const a=hash(i,2,7),b=hash(i,5,7);R(Math.round((a*VW+Math.sin(X.t*2+i)*6+VW)%VW),Math.round((b*VH+X.t*(26+i%5*7))%VH),i%3?2:3,2,COR[i%5])}}
return{R:RM,lugares,ajuda,rega,reach,coisas,linhas,ir,voltar,mesa,tick,hud,ar,avisa,turma,meu,enter(){rec=null;volta=null;avis=0},get volta(){return volta}}};
