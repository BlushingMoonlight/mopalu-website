"""Dá contorno de pedra às pedras da praia (a das poças e a do farol) e ao costão, que no mapa são retângulos lisos: muda o relevo no praia.json, o desenho no
ilha-praia.png e, para a vista da cidade, os quadros do entorno-mapa.png. Rode depois do montar.py e do entorno.py; a parte já feita ele pula. Uso: python3 cenas/ferramentas/pedras.py assets/cenas"""
import json,math,sys
from PIL import Image
B=sys.argv[1];D=json.load(open(f'{B}/praia.json'));l=D['ilhas']['praia'];w,q=l['w'],list(l['q']);im=Image.open(f'{B}/ilha-praia.png').convert('RGB');P=16
# canto [x, y] e o contorno, um quadro por letra
PEDRAS=[(1,13,['...###...','.######..','.########','#########','########.','.######..']),(34,11,['...####..','..######.','.#######.','.########','#########','#########','.########','.#######.','..######.','...####..'])]
sorte=lambda a,b=0:(lambda s:s-math.floor(s))(math.sin(a*12.9898+b*78.233)*43758.5453)
# o mapa em volta da cidade: as mesmas duas pedras, 45 quadros mais para baixo, e o costão
m=Image.open(f'{B}/entorno-mapa.png');mp=m.load();v=mp[46,50]
if mp[44,43]!=v:print('entorno-mapa.png: já está feito')
else:
    LE=[46,45,44,44,43,43,44,45,45,44,44,44,43,43,44,44,45,44,44,44,43,43,44,44,43,43,44,45]
    LD=[47,48,49,49,48,48,49,50,50,49,48,48,49,49,48,47,47,48,49,50,50,49,48,49,50,50,49,47]
    pedra={(x0+i,y0+45+j) for x0,y0,s in PEDRAS for j,z in enumerate(s) for i,c in enumerate(z) if c=='#'}|{(x,42+j) for j in range(28) for x in range(LE[j],LD[j]+1)}
    era={(x,y) for y in range(40,72) for x in range(52) if mp[x,y]==v};novo={}
    for x,y in era-pedra:
        novo[x,y]=mp[min((a for a in range(60) if (a,y) not in era|pedra and not 30<=a<=33),key=lambda a:(abs(a-x),a)),y]
    for p in pedra:mp[p]=v
    for p,c in novo.items():mp[p]=c
    m.save(f'{B}/entorno-mapa.png',optimize=True)
if q[14*w+2]!=';':sys.exit('praia: já está feita')
px=im.load();velho={(x,y) for y in range(l['h']) for x in range(w) if q[y*w+x]==';'}
novo={(x0+i,y0+j) for x0,y0,m in PEDRAS for j,s in enumerate(m) for i,c in enumerate(s) if c=='#'}
for x,y in sorted(velho-novo):  # onde a pedra saiu, volta o chão do vizinho mais perto na mesma linha
    v=min((a for a in range(w) if (a,y) not in velho|novo and q[y*w+a]!='4'),key=lambda a:(abs(a-x),a));q[y*w+x]=q[y*w+v];im.paste(im.crop((v*P,y*P,v*P+P,y*P+P)),(x*P,y*P))
for x,y in novo:q[y*w+x]=';'
for x,y in novo:
    for j in range(P):
        for i in range(P):
            X,Y=x*P+i,y*P+j;c=sorted((math.hypot(X-a,(Y-b)*1.25),a,b) for a,b in ((g*18+3+sorte(g,h)*12,h*14+2+sorte(h+9,g)*10) for g in range(X//18-1,X//18+2) for h in range(Y//14-1,Y//14+2)))
            (d,a,b),(e,*_)=c[:2];k=.86+.26*sorte(a,b)
            if Y<b-1:k*=1.1  # a luz bate em cima de cada bloco, e a fenda fica entre eles
            if e-d<1.7:k*=.66
            if sorte(X//2,Y)>.95:k*=.88
            borda=[(x-1,y)in novo or i>0,(x+1,y)in novo or i<15,(x,y-1)in novo or j>0,(x,y+1)in novo or j<14]
            if not all(borda):k=.62
            px[X,Y]=tuple(min(255,int(c*k)) for c in (156,147,141))
l['q']=''.join(q);json.dump(D,open(f'{B}/praia.json','w'),separators=(',',':'));im.quantize(256,dither=0).save(f'{B}/ilha-praia.png',optimize=True)
