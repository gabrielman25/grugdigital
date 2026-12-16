"""Small shared helpers: face axes, the softening kernel, PNG writing, whole-pixel rectangles."""
import numpy as np, io
from PIL import Image
F={'+x':(0,1,2,-1,1,1),'-x':(0,-1,2,1,1,1),'+y':(1,1,0,1,2,-1),'-y':(1,-1,0,1,2,1),'+z':(2,1,0,1,1,1),'-z':(2,-1,0,-1,1,1)}
def vec(a,s): v=np.zeros(3); v[a]=s; return v
def K(t,R): return np.where(np.abs(t)<R,(1-np.abs(t)/R)**2,0)*1.5/R
def CK(t,R): # integral of K
    x=np.clip(t/R,-1,1); return .5+np.sign(x)*(1-(1-np.abs(x))**3)/2
def rects(mask):
    m=mask.copy(); out=[]; H,W=m.shape
    while True:
        ys,xs=np.nonzero(m)
        if not len(ys): return out
        y,x=ys[0],xs[0]; w=1
        while x+w<W and m[y,x+w]: w+=1
        h=1
        while y+h<H and m[y+h,x:x+w].all(): h+=1
        # try the other way round and keep the larger
        h2=1
        while y+h2<H and m[y+h2,x]: h2+=1
        w2=1
        while x+w2<W and m[y:y+h2,x+w2].all(): w2+=1
        if w2*h2>w*h: w,h=w2,h2
        m[y:y+h,x:x+w]=False; out.append((x,y,w,h))
def png(a): b=io.BytesIO(); Image.fromarray(a).save(b,'PNG',compress_level=9); return b.getvalue()
