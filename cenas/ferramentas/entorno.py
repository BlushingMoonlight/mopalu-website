# Monta a folha e o mapa do mundo em volta da cidade, a partir do json do entorno.mjs. Uso: python3 entorno.py <dados.json> <saida/>
# Sai entorno.json {tipos: [[desenho no verão, outono, inverno, primavera], ...], pos: [tipo, x, z, ...], chao, mapa, ilhas} e entorno.png, com a luz da noite à parte.
import json,sys
from PIL import Image
from folha import *
d=json.load(open(sys.argv[1]));OUT=sys.argv[2];F=Folha(OUT)
LESTE=('casaV','museu','celeiro','cabana','casaLago','casaVinha','casaArv','casinha','palafita','casaC','farolV')
FUNDO.update(dict(casaV=30,museu=30,celeiro=34,moinho=26,cabana=26,casaLago=26,casaVinha=26,casaArv=24,casinha=20,palafita=24,carvalho=30,navio=30,farolV=22,portaoL=8,arv=8,casco=26,mercado=30,iglu=26,balao=16,light=34,kiosk=16))
# miudeza que de longe não se vê, e o que é só do chão
FORA={'gaivota','barcaF','pegada','floco','osso2','garrafaP','xis','bauP','borbo','coco','conchaG','caranguejo','estrelaM','algaM','brasaF','pedrinhaV','cestaP','gelo','capimM','pocaM','barril','caixote','rede2','bigorna','abob','sapo','marco','placaL','alcapao','anel','pontec','cristalE','pedraE','florN','cogumL1','ventoM','rochedo','buoy','nest','sign','moitaV','bancaM','agulha','posteP','rack','canteiroF','redeC'}
P1={'tree','bush','pine','arv','arvS','arvE','pinhoN','palm','coqueiro'}
def luz2(k,a,n):
    g=luz(dict(k='house' if k in LESTE else k),a,n) if k in CASAS+LESTE+('lamp','light','kiosk','moinho') else None
    return g
perto=set() # só o que fica junto da cidade leva os lados, que dão a espessura; o resto é um recorte de duas faces
tipos=[];ti={};pos=[];extra={}
for o in d['objs']:
    k=o['k']
    if k in FORA:continue
    v=[]
    for q in o['v']:
        a=limpa(im(q['dia']));n=im(q['noi'])
        if k in CASAS:a=comp(a)
        if k=='tele':p=a.load();[p.__setitem__((x,y),(0,0,0,0)) for y in range(a.height) for x in range(a.width) if not -35<=x+q['ox']<35 or a.height-y>43 and not 8<=x+q['ox']<=22 or a.height-y>66];a=comp(a)
        bb=a.getbbox();g=luz2(k,a,n);v.append((F.add(a.crop(bb),g.crop(bb) if g else None),q['ox']+bb[0],q['oy']+a.height-bb[3]))
    j=1 if k in P1 else 2 if k in('lamp','lanterna') else 0
    if not o.get('ilha') and o['x']<56 and -9<o['y']<60 or o.get('ex'):perto|={x[0] for x in v}
    m,ox,oy=v[0][0],v[0][1],v[0][2];W=F.sp[m][0].width;H=F.sp[m][0].height
    dt=1 if H<=9 and W>=H else 0
    t=(tuple(x[0] for x in v),FUNDO.get(k,max(4,min(10,W//4))),j,dt,ox,oy)
    if t not in ti:ti[t]=len(tipos);tipos.append([*t[0],*t[1:]])
    z=o['y']+o['h']-(0 if o['h']>2 else .3 if o['h']==1 else .4)
    if o.get('ex'):extra[k]=ti[t];continue
    r=[ti[t],round((o['x']+o['w']/2)*2),round(z*10)]
    if o.get('ilha'):d['ilhas'][o['ilha']].setdefault('pos',[]).extend(r)
    else:pos+=r
# o chão: cada tipo numa coluna, cada estação numa linha, com um quadro de folga em volta para não vazar o vizinho
ks=sorted(int(k) for k in d['chao']);C=Image.new('RGB',(len(ks)*32,128))
for i,k in enumerate(ks):
    for s in range(4):C.paste(im(d['chao'][str(k)][s]).convert('RGB'),(i*32,s*32))
C.quantize(128,dither=0).save(f'{OUT}/entorno-chao.png',optimize=True)
# o mapa: um ponto por quadro, o tipo de chão na cor
M=Image.new('P',(d['W'],d['H']));M.putdata([ks.index(ord(c)-48) for c in d['g']]);M.putpalette([v for i in range(256) for v in (i*8%256,)*3]);M.save(f'{OUT}/entorno-mapa.png',optimize=True)
# as ilhas numa folha só
il=d['ilhas'];W=sum(i['w']*4+2 for i in il.values());I=Image.new('RGB',(W,120));x=0
for n,i in il.items():
    I.paste(im(i['chao']).convert('RGB'),(x,0));i['u']=x;x+=i['w']*4+2;del i['chao']
I.quantize(96,dither=0).save(f'{OUT}/entorno-ilhas.png',optimize=True)
for i,q in enumerate(F.sp):
    if i not in perto:F.sp[i]=(q[0],q[1],[])
F.grava('entorno',dict(tipos=tipos,pos=pos,extra=extra,ilhas=il,ks=ks),1024);print(len(tipos),'tipos',len(pos)//3,'peças')
