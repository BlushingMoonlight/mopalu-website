// As frases dos moradores e as frases prontas, nos 8 idiomas, tiradas das traduções do próprio jogo.
// Uso: node scripts/fotos/arte/frases.mjs <pasta do mopalu-sistema> <dados.json do folhas.mjs>
import fs from 'node:fs';import path from 'node:path';
const [,,REPO,DADOS]=process.argv,L=['en','pt','es','fr','de','it','nl','pl'],ler=l=>JSON.parse(fs.readFileSync(path.join(REPO,'idiomas',l+'.json'),'utf8')),T=Object.fromEntries(L.map(l=>[l,ler(l)])),pt=T.pt;
const {mor}=JSON.parse(fs.readFileSync(DADOS,'utf8')),QUAL={momo:1,pepe:0,lulu:1,otis:2,nana:0,kofi:0,ines:0,nico:1,yuna:1,olaf:1,amir:0,tess:0,gigi:1,raju:1,zuzu:0,tito:1,bia:0,leo:0,mara:2,dino:1,kai:0,lola:0,pema:1,urs:1,inti:1,suri:1,jonas:0,dora:2,rosana:1,bento:0,nilo:0,lume:1,iara:1,tome:0,zeca:1};
const tr=(l,s)=>{const i=pt.indexOf(s);if(i<0)throw Error('sem tradução: '+s);return String(T[l][i]).replace(/\[([^|\]]*)\|[^\]]*\]/g,'$1')};
// a lenda da ilhota fica de fora: é segredo do jogo
const LENDAS=[...['historias','ilhas_textos'].map(f=>fs.readFileSync(path.join(REPO,'jogo',f+'.js'),'utf8')).join('').matchAll(/\{id:"\w+",q:"\w+",t:"([^"]+)"/g)].map(m=>m[1]).filter(s=>!/ilhota/.test(s));
const saida={ordem:mor.map(m=>({id:m.id,n:m.n}))};
for(const l of L)saida[l]={falas:mor.map(m=>tr(l,m.l[QUAL[m.id]??0])),lendas:LENDAS.map(s=>tr(l,s)),prontas:['Oi!','Vamos pescar?','Vamos ser amigos?','Adorei a sua roupa!','Vem comigo!','Achei um tesouro!'].map(s=>tr(l,s)),festas:[...fs.readFileSync(path.join(REPO,'jogo/datas.js'),'utf8').match(/const FP=(\[\[.*?\]\])/s)[1].matchAll(/\["(\w\w)",\d+,\d+,\d+,"([^"]+)","([^"]+)"\]/g)].map(([,p,n,d])=>[p,tr(l,n),tr(l,d)])};
fs.writeFileSync(path.join(import.meta.dirname,'../../../idiomas/do-jogo.json'),JSON.stringify(saida,null,1)+'\n');
