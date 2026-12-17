"""Builds out of blocks. One block per grid cell, standard shapes only, each face a whole tile cropped exactly as the shape crops it.
The soft edge is the kit's: a face bends near an edge where the structure turns a corner, and nowhere else."""
import numpy as np
from blocks import B,TILES
from forge import F,K,CK,png,vec,rects
TEX=1024; BLOCK=3.0; PX=BLOCK/16; R=2.5
def opp(d): return {'n':'s','s':'n','e':'w','w':'e'}[d]
D={'n':(0,0,-1),'s':(0,0,1),'e':(1,0,0),'w':(-1,0,0)}
def quads(f):   # which quarters of a stair's raised half are there. f: 'n' straight, 'nw' outer corner, 'in_nw' inner corner; the side named is the high one
    Q=[]
    for x,e in ((0,'w'),(8,'e')):
        for z,n in ((0,'n'),(8,'s')):
            if f.startswith('in_'): on=(n in f[3:]) or (e in f[3:])
            elif len(f)==2: on=(n in f) and (e in f)
            else: on=f in (n,e)
            if on: Q.append((x,z))
    return Q
def side(d,t): return dict(n=(0,0,0,16,16,t),s=(0,0,16-t,16,16,16),w=(0,0,0,t,16,16),e=(16-t,0,0,16,16,16))[d]
def shape(sh,f,nb):
    """boxes in sixteenths of a block; nb(d): does this block join its neighbour on side d"""
    if sh=='cube': return [(0,0,0,16,16,16)]
    if sh=='slab': return [(0,0,0,16,8,16)]
    if sh=='slab_t': return [(0,8,0,16,16,16)]
    if sh in('stairs','stairs_t'):
        a,b=((0,8),(8,16)) if sh=='stairs' else ((8,16),(0,8)); return [(0,a[0],0,16,a[1],16)]+[(x,b[0],z,x+8,b[1],z+8) for x,z in quads(f)]
    if sh=='fence':
        o=[(6,0,6,10,16,10)]
        for d in 'nsew':
            if nb(d):
                for y0,y1 in ((6,9),(12,15)): o.append({'n':(7,y0,0,9,y1,6),'s':(7,y0,10,9,y1,16),'w':(0,y0,7,6,y1,9),'e':(10,y0,7,16,y1,9)}[d])
        return o
    if sh=='wall':
        o=[(4,0,4,12,16,12)]
        for d in 'nsew':
            if nb(d): o.append({'n':(5,0,0,11,14,4),'s':(5,0,12,11,14,16),'w':(0,0,5,4,14,11),'e':(12,0,5,16,14,11)}[d])
        return o
    if sh=='gate': return [(0,5,7,2,16,9),(14,5,7,16,16,9),(2,6,7,14,9,9),(2,12,7,14,15,9),(6,9,7,10,12,9)]
    if sh=='trap': return [(0,0,0,16,3,16)] if f=='b' else [(0,13,0,16,16,16)] if f=='t' else [side(f,3)]
    if sh=='door': return [side(f,3)]
    if sh=='carpet': return [(0,0,0,16,1,16)]
    if sh=='plate': return [(1,0,1,15,1,15)]
    if sh=='snow': return [(0,0,0,16,2,16)]
    if sh=='cactus': return [(1,0,1,15,16,15)]
    if sh=='fluid': return [(0,0,0,16,14,16)]
    if sh=='torch': return [(7,0,7,9,10,9)]
    if sh=='farm': return [(0,0,0,16,15,16)]
    if sh=='pane': return [(0,0,7,16,16,9)] if f in 'xns' else [(7,0,0,9,16,16)]
    if sh=='pot': return [(5,0,5,11,6,11)]
    raise KeyError(sh)
JOIN={'fence','wall','gate'}
class Build:
    def __init__(s,name,cat): s.name=name;s.cat=cat;s.c={};s.rng=np.random.default_rng(sum(map(ord,name)))
    def put(s,x,y,z,b,sh='cube',f='s',axis='y',keep=False):
        x,y,z=int(x),int(y),int(z)
        if (x,y,z) in s.c:
            if keep: return s
            raise ValueError(f'{s.name}: two blocks in cell {(x,y,z)}')
        assert b in B,b
        if b.startswith('rail') and 'cross' in B[b]: sh='rail'
        if 'cross' in B[b] and sh=='cube': sh='crop' if b.startswith('wheat') else 'cross'
        s.c[x,y,z]=(b,sh,f,axis); return s
    def fill(s,x0,y0,z0,x1,y1,z1,b,sh='cube',f='s',axis='y',keep=False):
        for x in range(x0,x1+1):
            for y in range(y0,y1+1):
                for z in range(z0,z1+1): s.put(x,y,z,b,sh,f,axis,keep)
        return s
    def rm(s,x,y,z): s.c.pop((x,y,z),None); return s
    def has(s,x,y,z): return (x,y,z) in s.c
def face_tile(b,f,fr,axis,nbchest=None):
    """the tile on one face and how far it is turned; logs turn with their axis"""
    d=B[b]; n='xyz'.index(f[1]); a='xyz'.index(axis)
    if d.get('log') and a!=1:
        if n==a: return d['top'],0
        t=F[f][2]; return d['side'],int(t==a)   # bark runs along the log
    if d.get('front') and f=={'s':'+z','n':'-z','e':'+x','w':'-x'}.get(fr): return d['front'],0
    return d['top' if f=='+y' else 'bottom' if f=='-y' else 'side'],0

_T=dict(n='w',w='s',s='e',e='n')
def turned(b,r):
    """the same piece facing another way, r quarter turns counter-clockwise from above. The blocks turn, the textures do not:
    sand, planks and grass keep running the same way as on the pieces next to it"""
    import copy
    n=getattr(b,'n',5) or 5; o=copy.copy(b); o.name=f'{b.name}_{r*90}'
    def cell(c,v):
        (x,y,z),(m,sh,f,ax)=c,v
        for _ in range(r):
            x,z=z,n-1-x
            p,g=('in_',f[3:]) if f.startswith('in_') else ('',f)
            if g in('n','e','s','w','ne','nw','se','sw'): f=p+''.join(sorted((_T[q] for q in g),key='nsew'.index))
            elif sh=='pane': f={'x':'z','z':'x'}.get(f,f)
            ax={'x':'z','z':'x'}.get(ax,ax)
        return (x,y,z),(m,sh,f,ax)
    cx,cz=b.centre
    for _ in range(r): cx,cz=cz,n-cx
    o.centre=(cx,cz); o.c=dict(cell(c,v) for c,v in b.c.items()); o.ghost=dict(cell(c,v) for c,v in getattr(b,'ghost',{}).items()); o.edges=None; o.turn=r
    if r%2 and hasattr(b,'w'): o.w,o.d=b.d,b.w
    return o
def every_way(b,sides):
    """the turned copies a piece needs. sides: what its north, east, south and west are; None if it only has a front"""
    out=[]; seen={tuple(sides)} if sides else set(); e=list(sides or ())
    for r in (1,2,3):
        if sides:
            e=e[1:]+e[:1]
            if tuple(e) in seen: continue
            seen.add(tuple(e))
        out.append(turned(b,r))
    return out
