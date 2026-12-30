# O que o montar.py e o entorno.py usam em comum: limpar o desenho, achar os lados dele e juntar tudo numa folha.
import json,base64,io,hashlib
from PIL import Image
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
    def __init__(s,saida):s.sp=[];s.ch={};s.saida=saida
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
        o.save(f'{s.saida}/{nome}.png',optimize=True)
        if tem:G.quantize(40).save(f'{s.saida}/{nome}-luz.png',optimize=True)
        cores=sorted({l[4] for q in s.sp for l in q[2]});ci={c:i for i,c in enumerate(cores)}
        J=dict(W=W,H=H,luz=tem,cores=cores,sp=[[*pos[i],*s.sp[i][0].size,[v for l in s.sp[i][2] for v in(*l[:4],ci[l[4]])]] for i in range(len(s.sp))],**extra)
        open(f'{s.saida}/{nome}.json','w').write(json.dumps(J,separators=(',',':')))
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
