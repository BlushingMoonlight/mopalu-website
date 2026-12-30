# Monta as folhas de desenho e as peças de cada cena, a partir do dados.json do tirar.mjs. Uso: python3 montar.py <dados.json> <sprites/> <saida/>
import json,base64,io,sys,hashlib
from PIL import Image
d=json.load(open(sys.argv[1]));SP=sys.argv[2];OUT=sys.argv[3]
im=lambda u:Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
esc=lambda c:sum(c[:3])<215
def comp(i):
    w,h=i.size;p=i.load();seen=set();best=[]
    for y in range(h):
        for x in range(w):
            if p[x,y][3]>200 and (x,y) not in seen:
                st=[(x,y)];seen.add((x,y));l=[]
                while st:
                    a,b=st.pop();l.append((a,b))
                    for u in(-1,0,1):
                        for v in(-1,0,1):
                            q=(a+u,b+v)
                            if 0<=q[0]<w and 0<=q[1]<h and q not in seen and p[q][3]>200:seen.add(q);st.append(q)
                if len(l)>len(best):best=l
    o=Image.new('RGBA',i.size);q=o.load()
    for a in best:q[a]=p[a]
    return o
def limpa(i,lim=200):
    i=i.copy();p=i.load()
    for y in range(i.height):
        for x in range(i.width):p[x,y]=(*p[x,y][:3],255) if p[x,y][3]>lim else (0,0,0,0)
    return i
def lados(i):
    w,h=i.size;p=i.load();on=lambda x,y:0<=x<w and 0<=y<h and p[x,y][3]>200
    def cor(x,y,dx,dy):
        c=p[x,y];n=0;a,b=x,y
        while esc(c) and n<4 and on(a+dx,b+dy):a+=dx;b+=dy;c=p[a,b];n+=1
        return c[:3] if not esc(c) else p[x,y][:3]
    r=[]
    for t,dx,dy in((0,0,-1),(1,-1,0),(2,1,0),(3,0,1)):
        hor=dy!=0
        for a in range(h if hor else w):
            cur=None
            for b in range((w if hor else h)+1):
                x,y=(b,a) if hor else (a,b)
                c=cor(x,y,-dx,-dy) if on(x,y) and not on(x+dx,y+dy) else None
                if cur and cur[1]==c:continue
                if cur:r.append((t,a,cur[0],b,'%02x%02x%02x'%cur[1]))
                cur=(b,c) if c else None
    return r
def erode(i,n):
    for _ in range(n):
        p=i.load();o=i.copy();q=o.load();w,h=i.size
        for y in range(h):
            for x in range(w):
                if p[x,y][3] and any(not(0<=x+a<w and 0<=y+b<h) or not p[x+a,y+b][3] for a,b in((1,0),(-1,0),(0,1),(0,-1))):q[x,y]=(0,0,0,0)
        i=o
    return i
def adesivo(i,c=(255,250,240,255)):
    o=Image.new('RGBA',(i.width+2,i.height+2));p=i.load();q=o.load()
    for y in range(o.height):
        for x in range(o.width):
            if any(0<=x-1+a<i.width and 0<=y-1+b<i.height and p[x-1+a,y-1+b][3] for a in(-1,0,1) for b in(-1,0,1)):q[x,y]=c
    o.alpha_composite(i,(1,1));return o
def so_borda(i):
    o=adesivo(i);p=i.load();q=o.load()
    for y in range(i.height):
        for x in range(i.width):
            if p[x,y][3]:q[x+1,y+1]=(255,250,240,255)
    return o
class Folha:
    def __init__(s):s.sp=[];s.ch={}
    def add(s,i,g=None):
        k=hashlib.md5(i.tobytes()+str(i.size).encode()+(g.tobytes() if g else b'')).hexdigest()
        if k not in s.ch:s.ch[k]=len(s.sp);s.sp.append((i,g,lados(i)))
        return s.ch[k]
    def grava(s,nome,extra,W=512):
        ordem=sorted(range(len(s.sp)),key=lambda i:-s.sp[i][0].height);x=y=2;hh=0;pos={}
        W=max([W]+[q[0].width+4 for q in s.sp])
        for i in ordem:
            w,h=s.sp[i][0].size
            if x+w+2>W:x=2;y+=hh+4;hh=0
            pos[i]=(x,y);x+=w+4;hh=max(hh,h)
        H=(y+hh+5)//4*4;A=Image.new('RGBA',(W,H));G=Image.new('RGBA',(W,H));tem=False
        for i in ordem:
            A.paste(s.sp[i][0],pos[i])
            if s.sp[i][1]:G.paste(s.sp[i][1],pos[i]);tem=True
        p=A.load();o=A.copy();q=o.load()
        for yy in range(H):
            for xx in range(W):
                if not p[xx,yy][3]:
                    for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                        u,v=xx+a,yy+b
                        if 0<=u<W and 0<=v<H and p[u,v][3]:q[xx,yy]=(*p[u,v][:3],1);break
        o.save(f'{OUT}/{nome}.png',optimize=True)
        if tem:G.quantize(40).save(f'{OUT}/{nome}-luz.png',optimize=True)
        cores=sorted({l[4] for q in s.sp for l in q[2]});ci={c:i for i,c in enumerate(cores)}
        J=dict(W=W,H=H,luz=tem,cores=cores,sp=[[*pos[i],*s.sp[i][0].size,[v for l in s.sp[i][2] for v in(*l[:4],ci[l[4]])]] for i in range(len(s.sp))],**extra)
        open(f'{OUT}/{nome}.json','w').write(json.dumps(J,separators=(',',':')))
        print(nome,'unicas',len(s.sp),'folha',W,H,end=' ')
    def tri(s,l):return sum(2+len(s.sp[i[0]][2])*2 for i in l)
CASAS=('house','shop','wed','post','game','deco','pet','tower')
def luz(o,a,n):
    g=Image.new('RGBA',a.size);q=g.load();p=a.load();r=n.load();c=0;k=o['k']
    if n.size==a.size:
        for y in range(a.height):
            for x in range(a.width):
                if p[x,y][3] and r[x,y][3]>200 and p[x,y][:3]!=r[x,y][:3]:q[x,y]=(*r[x,y][:3],255);c+=1
    for y in range(a.height):
        for x in range(a.width):
            R,G,B,A=p[x,y]
            if not A:continue
            az=B>195 and B>R+45 and G>170
            if k=='lamp' and (R,G,B)==(0xcf,0xd8,0xd0):q[x,y]=(255,236,170,255)
            elif k=='tower' and (az or (R>200 and G>220 and B>225)):
                q[x,y]=(255,226,122,255) if (x//6*7+y//5*13+(x//6)*(y//5))%5<2 or y>a.height-24 else (70,84,140,255)
            elif k=='house' and c<20 and az and y>14:q[x,y]=(255,226,122,255) if y>a.height*.62 else (255,212,92,255)
            elif k in('cogumL','cogumL1','luzinha','cristalE','cristalG','cogG') and not esc((R,G,B)) and (B>150 or G>200 or k in('cristalE','cristalG')) and not(k in('cogumL','cogG') and y>a.height*.62):q[x,y]=(min(255,R+20),min(255,G+20),min(255,B+20),255)
    return g if g.getbbox() else None
FUNDO=dict(house=30,shop=30,wed=30,post=30,game=30,deco=30,pet=30,tower=46,stove=13,snack=13,wc=20,stage=13,tenda=18,cave=24,feira=12,board=4,box=8,bench=7,lamp=5,rack=3,sign=3,arv=6,marco=9,tree=8,bush=8,brasa=8,
 light=34,kiosk=16,palm=6,umb=8,tele=30,chale=34,chalm=30,ski=20,obs=34,mina=20,sinos=8,pine=8,rocha=8,parede=10,
 vulcao=52,casaVidro=36,coqueiro=6,coreto=28,iglu=26,navioP=26,caveiraR=22,cupula=34,casaC=30,barBamb=16,arcoG=8,arcoF=8,redeC=3,forno=16,fonteF=24,cogG=16,cogumL=10,cristalE=8,cerej=8,arv_=8,altar=16,altarF=16,casco=26,colunaB=9,meteoro=22,pinhoN=8,bonecoN=9,canhao=9,anel=8,circuloP=10)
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
    F=Folha();lug=[];l=pecas(F,[o for o in d[e]['objs'] if o['x']>=2 and o['x']+o['w']<=42 and o['y']>=2 and o['y']+o['h']<=40],0,0,lug=lug,fora=('tele','palm'))
    ex=dict(reg=R,inst=plano(l),lug=lug)
    if e=='primavera':ex['livre']=d['livre']
    F.grava('praca-'+e,ex);print('tri',F.tri(l));chao('praca-'+e+'-chao',d[e]['chao'],(32,32,672,640))
# ---- as ilhas, a praia e a montanha
F=Folha();todas={}
for n in('coqueiros','vulcao','flores','gelada','piratas','estrelas','ilhota'):
    r=d[n];l=pecas(F,r['objs'],r['x'],r['y'],fora=('barcaF',));todas[n]=dict(w=r['w'],h=r['h'],q=r['q'],inst=plano(l));print(n,len(l),F.tri(l),end='; ');chao('ilha-'+n,r['chao'])
F.grava('ilhas',dict(ilhas=todas),1024);print()
r=d['praia'];F=Folha();l=pecas(F,r['objs'],0,r['y'],fora=('sign',));F.grava('praia',dict(ilhas=dict(praia=dict(w=r['w'],h=r['h'],q=r['q'],inst=plano(l)))));print(F.tri(l));chao('ilha-praia',r['chao'])
# a montanha em degraus: [linha de cima, linha de baixo, altura]; as linhas do paredão viram parede em pé
DG=[[2,10,9],[12,25,6],[27,40,3],[42,60,0]];ZC={}
def deg(o):
    b=o['y']-84+o['h']
    for i,(a,c,h) in enumerate(DG):
        if b<=c+(1 if o['k']=='parede' else 0):return i
    return 3
def zm(o):
    i=deg(o);b=min(o['y']-84+o['h'],DG[i][1]);return 84+b-2*i-2
r=d['montanha'];F=Folha();ob=[o for o in r['objs'] if 1<=o['x'] and o['x']+o['w']<=43 and o['y']-84>=2 and o['y']-84+o['h']<=60 and o['k']!='cerca' and not(o['k']=='parede')]
l=pecas(F,ob,0,84,z=zm,alt=lambda o:DG[deg(o)][2],fora=('sign',));tl=[[o['x']+o['w']/2,DG[deg(o)][2],zm(o)-84] for o in r['objs'] if o['k'] in('cume','tele')]
F.grava('montanha',dict(ilhas=dict(montanha=dict(w=44,h=52,degraus=DG,inst=plano(l),marcos=tl))));print(F.tri(l),tl);chao('ilha-montanha',r['chao'])
# ---- Fundezas
r=d['fundezas'];F=Folha();import random;random.seed(7);w,h=r['w'],r['h'];ob=[o for o in r['objs'] if o['k'] not in('marco','estal')]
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
F=Folha();G={}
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
F=Folha();M={}
for k,v in d['moveis'].items():
    a=limpa(im(v['u']),150 if k.startswith('neon') or k in('globo0','varal0','varal1','bandeiras') else 200);bb=a.getbbox();a=a.crop(bb);M[k]=[F.add(a),a.width,a.height]
F.grava('casa',dict(moveis=M));print()
