"""Makes random maps and checks every one; see test.mjs.   python3 src/worlds/test.py [how many]"""
import sys,json,os,subprocess,tempfile; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+"/tool")
from themes import *; import kit; from bake import shape,JOIN,D
def shapes(b):
    v=[]
    for (x,y,z),(m,sh,f,ax) in b.c.items():
        if sh=='cube' and 'cross' not in B[m]: v.append([x,y,z]); continue
        if sh=='fluid': v.append([x,y,z,1]); continue
        if 'cross' in B[m]: v.append([x,y,z,2,[[4,0,4,12,12,12]]]); continue
        nb=lambda d:(lambda q:bool(q) and f!='x' and q[2]!='x' and (q[1] in JOIN or q[1]=='cube'))(b.c.get((x+D[d][0],y,z+D[d][2])))
        v.append([x,y,z,2,[list(a) for a in shape(sh,f,nb)]])
    return v
cells={}; M=[]
for t in BUILTIN:
    T=Theme(t); M.append(T.meta())
    for k in KINDS:
        for b in T.get(k): cells[b.name]=dict(c=b.centre,v=shapes(b),k=getattr(b,'kind',None),h=max(c[1] for c in b.c)+1)
for b in kit.props(): cells[b.name]=dict(c=b.centre,v=shapes(b),k=b.kind,h=max(c[1] for c in b.c)+1)
f=tempfile.mktemp('.json'); json.dump(dict(meta=M,cells=cells,size=dict(kit.SHARED)),open(f,'w')); sys.exit(subprocess.run(['node',H+'/test.mjs',f,*(sys.argv[1:] or ['200'])]).returncode)
