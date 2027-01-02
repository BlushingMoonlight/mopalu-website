"""Junta as artes tiradas do jogo em assets/arte/. Uso: python3 montar.py <lacos> <telas> <festas> <folhas> <assets/arte> [sprites]
As quatro primeiras são as pastas de saída do lacos.mjs (com cada cenas-*.mjs) e do folhas.mjs. Sem a pasta dos sprites, a parede das formas, a vitrine e os
bichos ficam como estão."""
import sys,glob,os,json
from PIL import Image
LA,TE,FE,FO,OUT=sys.argv[1:6];SP=sys.argv[6] if len(sys.argv)>6 else None
def grava(im,n):
    im.save(f'{OUT}/{n}.webp',lossless=True,quality=100,method=6,exact=False);print(n,im.size,os.path.getsize(f'{OUT}/{n}.webp')//1024,'KB')
for f in sorted(glob.glob(LA+'/*.png')):
    n=os.path.basename(f)[:-4]
    if n.endswith('--cheio') or n in('caranguejos','farol','head','mem'):continue
    grava(Image.open(f).convert('RGB'),'lacos/'+n)
# de cada festa, o lugar que a mostra melhor
for n,q in(('natal',2),('bruxas',3),('carnaval',0),('pascoa',0)):grava(Image.open(f'{FE}/{n}-{q}.png').convert('RGB'),'lacos/f-'+n)
for f in sorted(glob.glob(TE+'/*.png')):
    n=os.path.basename(f)[:-4]
    if n.endswith('--cheio') or n in('casa-jogos','quarto'):continue
    a=Image.open(f).convert('RGB')
    grava(a.crop((0,18,160,176)) if n in('casa-comum','casa-montada') else a,'telas/'+n)
for f in sorted(glob.glob(FO+'/*.png')):grava(Image.open(f).convert('RGBA'),os.path.basename(f)[:-4])
if not SP:sys.exit()
# a parede das 52 formas, nas cores do jogo
b=Image.open(SP+'/bichinhos.png').convert('RGBA');j=json.load(open(SP+'/bichinhos.json'));ks=[k for k in j if k.endswith('-joy-0')];p=Image.new('RGBA',(13*22,4*22))
for i,k in enumerate(ks):
    x,y,w,h=j[k];p.alpha_composite(b.crop((x,y,x+w,y+h)),(i%13*22+(22-w)//2,i//13*22+20-h))
grava(p,'formas-todas')
# a vitrine: todos os móveis à venda, em 3 filas
m=Image.open(SP+'/moveis.png').convert('RGBA');j=list(json.load(open(SP+'/moveis.json')).values());import random;random.Random(7).shuffle(j)
for q in range(3):
    l=j[q::3];im=Image.new('RGBA',(sum(w+8 for _,_,w,_ in l),56));x=4
    for a,c,w,h in l:im.alpha_composite(m.crop((a,c,a+w,c+h)),(x,54-h));x+=w+8
    grava(im,f'vitrine-{q}')
g=Image.open(SP+'/bichos.png').convert('RGBA');grava(g,'bichos')
