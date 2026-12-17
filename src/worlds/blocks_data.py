"""Every piece as a list of blocks, and the tiles they wear, for web/skin.js: one small file, p/blocks.txt (gzip, base64).
A block is four bytes: x, y, z and its kind. Kinds come first as whole cubes, then (after the mark) as the shapes that are not."""
import sys,os,json,gzip,base64,struct; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/tool')
import numpy as np
from themes import *; import kit
from bake import F,face_tile,K,CK,B,TILES
def build():
    tiles=[];at={};pal=[];kinds={}
    def tile(t,rot):
        if (t,rot) not in at:
            c,_=TILES[t]; c=np.rot90(c) if rot else c; at[t,rot]=len(tiles); tiles.append(np.clip(np.round(c*255),0,255).astype(np.uint8))
        return at[t,rot]
    def kindof(b,f,ax):
        d=B[b]; k=(b,f if d.get('front') else 's',ax if d.get('log') else 'y')
        if k not in kinds:
            if 'cross' in d:
                c,m=TILES[d['cross']]; key=('flat',b)
                if key not in at: at[key]=len(tiles); tiles.append(np.broadcast_to(np.clip(np.round(c[m].mean(0)*255),0,255).astype(np.uint8),(16,16,3)).copy())
                q=[at[key]]*6
            else: q=[tile(*face_tile(b,a,k[1],k[2])) for a in F]
            kinds[k]=len(pal)+1; pal.append(q+[int(round(d['emis']*100))])
        return kinds[k]
    P={}; data=bytearray()
    for b in [b for t in BUILTIN for k in KINDS for b in Theme(t).get(k)]+kit.props():
        C=[];N=[]
        for (x,y,z),(m,sh,f,ax) in sorted(b.c.items(),key=lambda q:(q[0][1],q[0][2],q[0][0])): (C if sh=='cube' and 'cross' not in B[m] else N).append((x,y,z,kindof(m,f,ax)))
        P[b.name]=[len(data)//4,len(C),len(N),b.centre[0],b.centre[1]]
        for q in C+N: data+=bytes(q)
    assert len(pal)<256 and len(tiles)<=256,(len(pal),len(tiles)); head=json.dumps(dict(pieces=P,pal=pal,tiles=len(tiles)),separators=(',',':')).encode()
    raw=struct.pack('<I',len(head))+head+np.stack(tiles).tobytes()+bytes(data); out=base64.b64encode(gzip.compress(raw,9,mtime=0)).decode(); print('blocks',len(pal),'kinds',len(tiles),'tiles',len(out)//1000,'KB'); return out
if __name__=='__main__': build()
