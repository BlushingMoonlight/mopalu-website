# Monta as folhas de desenho e as peças de cada cena, a partir do dados.json do tirar.mjs. Uso: python3 montar.py <dados.json> <sprites/> <saida/>
import json,sys
from PIL import Image
from folha import *
d=json.load(open(sys.argv[1]));SP=sys.argv[2];OUT=sys.argv[3]
DEITA={'plot','canteiroF','racha','pegada','xis','cestaP_'}
def pecas(F,objs,x0,y0,z=lambda o:o['y']+o['h'],alt=lambda o:0,lug=None,fora=()):
    inst=[]
    for o in objs:
        k=o['k']
        if k in fora:continue
        a=limpa(im(o['dia']));n=im(o['noi'])
        if k in CASAS:a=comp(a)
        cx=o['x']+o['w']/2-x0;zz=z(o)-y0;ox,oy=o['ox'],o['oy'];f=FUNDO.get(k,max(4,min(10,a.width//4)));ay=alt(o)
        j={'tree':1,'bush':1,'pine':1,'cerej':1,'arvS':1,'pinhoN':1,'palm':1,'coqueiro':1}.get(k,2 if k in('lamp','lampP','posteP','lanterna') else 0)
        P=lambda s,px,py,zz,fu,dt=0,jj=None:inst.append([s,round(cx*16+px),round(ay*16)+py,round(zz*16),fu,dt,j if jj is None else jj])
        if k=='fount':
            w,h=a.size;p=a.load();col=Image.new('RGBA',a.size);c=col.load();bx=Image.new('RGBA',a.size);b=bx.load()
            for Y in range(-8,49):
                for X in range(-2,68):
                    x,y=X-32-ox,h-(48-Y)+oy
                    if not(0<=x<w and 0<=y<h) or not p[x,y][3]:continue
                    if (20<=X<44 and Y<7) or (27<=X<37 and Y<28):
                        if Y>=2:c[x,y]=p[x,y]
                        if Y>=14:b[x,y]=(0x4a,0xa3,0xd6,255)
                        elif Y>=9:b[x,y]=(0xa5,0x9f,0x92,255)
                    elif Y>=8:b[x,y]=p[x,y]
            bb=bx.getbbox();P(F.add(bx.crop(bb)),ox+bb[0],0,zz-.12,8,1)
            bb=col.getbbox();P(F.add(col.crop(bb)),ox+bb[0],4,zz-1.55,7)
        elif k in DEITA or (a.height<=9 and a.width>=a.height and k not in('luzinha','conchaG','coco','florC','florP','cogum1','estrelaM','caranguejo')):P(F.add(a),ox,0,zz-(.2 if k!='plot' else 0),3 if k in('plot','canteiroF') else 1,1)
        elif j==1 and k not in('palm','coqueiro','pine','pinhoN'):
            P(F.add(a),ox,oy,zz-.35,f);cop=a.crop((0,0,a.width,a.height-(9 if k!='bush' else 2)))
            for n_,z_ in((2,3),(4,5)):
                e=erode(cop,n_)
                if e.getbbox():bb=e.getbbox();P(F.add(e.crop(bb)),ox+bb[0],oy+a.height-bb[3],zz-.35+z_/16,3 if n_==2 else 2)
        else:
            bb=a.getbbox();g=luz(o,a,n)
            P(F.add(a.crop(bb),g.crop(bb) if g else None),ox+bb[0],oy+a.height-bb[3],zz-(0 if k in CASAS or o['h']>2 else .3 if o['h']==1 else .4),f)
            if lug is not None and o.get('id') and k not in('box','tree','bush','bench','rack','plot','sign'):
                dx=o['x']+o['w']/2-x0;lug.append([o['id'],round(cx+(ox+bb[0])/16,2),round(cx+(ox+bb[2])/16,2),round(ay+(oy+a.height)/16,2),round(zz,2),round(ay,2)])
    return inst
plano=lambda l:[v for i in l for v in i]
def chao(nome,u,cx=None):
    c=im(u) if isinstance(u,str) else u
    if cx:c=c.crop(cx)
    c.convert('RGB').quantize(128,dither=0).save(f'{OUT}/{nome}.png',optimize=True)
# ---- praça, quatro estações
R=[2,42,2,40]
for e in('primavera','verao','outono','inverno'):
    F=Folha(OUT);lug=[];l=pecas(F,[o for o in d[e]['objs'] if o['x']>=2 and o['x']+o['w']<=42 and o['y']>=2 and o['y']+o['h']<=40],0,0,lug=lug,fora=('tele','palm'))
    ex=dict(reg=R,inst=plano(l),lug=lug)
    if e=='primavera':ex['livre']=d['livre']
    F.grava('praca-'+e,ex);print('tri',F.tri(l));chao('praca-'+e+'-chao',d[e]['chao'],(32,32,672,640))
# ---- as ilhas, a praia e a montanha
F=Folha(OUT);todas={}
for n in('coqueiros','vulcao','flores','gelada','piratas','estrelas','ilhota'):
    r=d[n];l=pecas(F,r['objs'],r['x'],r['y'],fora=('barcaF',));todas[n]=dict(w=r['w'],h=r['h'],q=r['q'],inst=plano(l));print(n,len(l),F.tri(l),end='; ');chao('ilha-'+n,r['chao'])
F.grava('ilhas',dict(ilhas=todas),1024);print()
r=d['praia'];F=Folha(OUT);l=pecas(F,r['objs'],0,r['y'],fora=('sign',));F.grava('praia',dict(ilhas=dict(praia=dict(w=r['w'],h=r['h'],q=r['q'],inst=plano(l)))));print(F.tri(l));chao('ilha-praia',r['chao'])
# a montanha em degraus: [linha de cima, linha de baixo, altura]; as linhas do paredão viram parede em pé
DG=[[2,10,9],[12,25,6],[27,40,3],[42,60,0]];ZC={}
def deg(o):
    b=o['y']-84+o['h']
    for i,(a,c,h) in enumerate(DG):
        if b<=c+(1 if o['k']=='parede' else 0):return i
    return 3
def zm(o):
    i=deg(o);b=min(o['y']-84+o['h'],DG[i][1]);return 84+b-2*i-2
r=d['montanha'];F=Folha(OUT);ob=[o for o in r['objs'] if 1<=o['x'] and o['x']+o['w']<=43 and o['y']-84>=2 and o['y']-84+o['h']<=60 and o['k']!='cerca' and not(o['k']=='parede')]
l=pecas(F,ob,0,84,z=zm,alt=lambda o:DG[deg(o)][2],fora=('sign',));tl=[[o['x']+o['w']/2,DG[deg(o)][2],zm(o)-84] for o in r['objs'] if o['k'] in('cume','tele')]
F.grava('montanha',dict(ilhas=dict(montanha=dict(w=44,h=52,degraus=DG,inst=plano(l),marcos=tl))));print(F.tri(l),tl);chao('ilha-montanha',r['chao'])
# ---- Fundezas
r=d['fundezas'];F=Folha(OUT);import random;random.seed(7);w,h=r['w'],r['h'];ob=[o for o in r['objs'] if o['k'] not in('marco','estal')]
piso=lambda x,y:0<=x<w and 0<=y<h and ord(r['q'][y*w+x])-48 in (27,29)
oc=[(o['x']-r['x'],o['y']-r['y'],o['w'],o['h']) for o in ob]
livre=lambda x,y,m=1:piso(x,y) and all(not(a-m<=x<a+c+m and b-m<=y<b+e+m) for a,b,c,e in oc)
cg=[o for o in ob if o['k']=='cogG'][0];gz=cg['y']-r['y']+cg['h'];CEN=min(((x,y) for y in range(3,h-3) for x in range(3,w-3) if all(piso(x+a,y+b) for a in(-2,-1,0,1,2) for b in(-1,0,1,2)) and livre(x,y,2) and (y>gz+2 or abs(x-(cg['x']-r['x']+1.5))>4)),key=lambda q:abs(q[0]-w/2)+abs(q[1]-h/2-1)*1.5);print('altar',CEN)
from collections import Counter
print('piso',Counter(ord(c)-48 for c in r['q']).most_common(6))
B={}
for b in d['brilho']:B.setdefault(b['k'],[]).append(b)
al=[o for o in d.get('altar',[])]
cand=[(x,y) for y in range(h) for x in range(w)];random.shuffle(cand)
for k,m,qt in(('cogumL',2,12),('cristalE',1,16),('cogumL1',1,16),('cristalG',1,8),('luzinha',0,34)):
    n=0
    for x,y in cand:
        if n>=qt:break
        if abs(x-CEN[0])<2.6 and abs(y-CEN[1])<2.2:continue
        if livre(x,y,m):b=random.choice(B[k]);ob.append({**b,'x':r['x']+x,'y':r['y']+y});oc.append((x,y,1,1));n+=1
L=[[round(o['x']-r['x']+o['w']/2,1),round(o['y']-r['y']+o['h'],1),o['k'],o.get('c',0)] for o in ob if o['k'] in('cogumL','cogumL1','cristalE','cristalG','luzinha','cogG')]
sl=json.load(open(SP+'/leste-e-ilhas.json'));SI=Image.open(SP+'/leste-e-ilhas.png').convert('RGBA');corte=lambda n:limpa(SI.crop((sl[n][0],sl[n][1],sl[n][0]+sl[n][2],sl[n][1]+sl[n][3])))
l=pecas(F,ob,r['x'],r['y']);a=corte('altar');l.append([F.add(a),round((CEN[0]+.5)*16)-a.width//2,0,round((CEN[1]+.4)*16),14,0,0])
F.grava('fundezas',dict(ilhas=dict(fundezas=dict(w=w,h=h,q=r['q'],inst=plano(l),brilho=L,altar=[CEN[0]+.5,CEN[1]+.4]))));print(F.tri(l));chao('ilha-fundezas',r['chao'])
# ---- gente e bichos, com borda de adesivo, para não sumirem de longe
F=Folha(OUT);G={}
PC=d['cores']
def pinta(i,c):
    i=limpa(i);p=i.load();c=tuple(int(c[k:k+2],16) for k in(1,3,5))
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][:3]==(255,0,254) and p[x,y][3]:p[x,y]=(*c,255)
    return i
def poe(n,l,cx=None,borda=True):
    r=[]
    for i in l:
        bb=i.getbbox();q=i.crop(bb);r.append([F.add(q),(bb[0]-(cx if cx is not None else i.width/2)),i.height-bb[3],F.add(so_borda(q)) if borda else -1])
    G[n]=r
for n,(f,c) in enumerate([('s1','#f7b6c8'),('tm4',0),('s4',4),('f5',5),('tv1',9),('n2',7),('oF',6),('s2',8),('k3',2),('t4',5),('f3',9),('n5',0),('tv5',4),('oM',7),('bbM',0),('k8',8),('s6',2)]):
    q=d['formas'][f]['p'];c=c if isinstance(c,str) else PC[c];poe(f,[pinta(im(q[e][k]).crop((0,0,18,17)),c) for e in('ok','joy') for k in(0,1)],9)
bj=json.load(open(SP+'/bichos.json'));BI=Image.open(SP+'/bichos.png').convert('RGBA');bc=lambda n:limpa(BI.crop((bj[n][0],bj[n][1],bj[n][0]+bj[n][2],bj[n][1]+bj[n][3])))
for n in('gato0','gato2','cao0','cao3','papagaio0','papagaio2','cavalo1','coelho1'):poe(n,[bc(n)])
for n in('gaivota','pomba'):poe(n,[corte(n)])
for n in('barquinho','barco2','balao','foca'):poe(n,[corte(n)],borda=False)
poe('barca',[limpa(im(d['barca']['dia']))],borda=False);poe('cabine',[limpa(im(d['cabine']))],borda=False);poe('bike',[limpa(im(d['bike']))])
F.grava('gente',dict(quem=G));print()
# ---- casa
F=Folha(OUT);M={}
for k,v in d['moveis'].items():
    a=limpa(im(v['u']),150 if k.startswith('neon') or k in('globo0','varal0','varal1','bandeiras') else 200);bb=a.getbbox();a=a.crop(bb);M[k]=[F.add(a),a.width,a.height]
F.grava('casa',dict(moveis=M));print()
