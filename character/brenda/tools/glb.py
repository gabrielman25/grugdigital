import json,struct,numpy as np
CT={5120:np.int8,5121:np.uint8,5122:np.int16,5123:np.uint16,5125:np.uint32,5126:np.float32}; NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
class G:
    def __init__(s,p):
        b=open(p,'rb').read(); l=struct.unpack('<I',b[12:16])[0]; s.j=json.loads(b[20:20+l]); s.b=b[28+l:]
    def raw(s,bv,off,ct,cnt,nc):
        v=s.j['bufferViews'][bv]; o=v.get('byteOffset',0)+off; d=np.dtype(CT[ct]); st=v.get('byteStride',0)
        if st and st!=d.itemsize*nc: return np.stack([np.frombuffer(s.b,d,nc,o+i*st) for i in range(cnt)])
        return np.frombuffer(s.b,d,cnt*nc,o).reshape(cnt,nc)
    def acc(s,i):
        a=s.j['accessors'][i]; nc=NC[a['type']]
        out=s.raw(a['bufferView'],a.get('byteOffset',0),a['componentType'],a['count'],nc).copy() if 'bufferView' in a else np.zeros((a['count'],nc),CT[a['componentType']])
        if 'sparse' in a:
            sp=a['sparse']; ix=s.raw(sp['indices']['bufferView'],sp['indices'].get('byteOffset',0),sp['indices']['componentType'],sp['count'],1)[:,0]
            out[ix]=s.raw(sp['values']['bufferView'],sp['values'].get('byteOffset',0),a['componentType'],sp['count'],nc)
        if a.get('normalized'): out=out.astype(np.float64)/np.iinfo(CT[a['componentType']]).max
        return out
    def prim(s,m=0,k=0):
        q=s.j['meshes'][m]['primitives'][k]; d={a:s.acc(i) for a,i in q['attributes'].items()}; d['idx']=s.acc(q['indices']).reshape(-1,3).astype(int)
        d['targets']=[{a:s.acc(i) for a,i in t.items()} for t in q.get('targets',[])]; return d
    def worlds(s):
        n=s.j['nodes']; W=[None]*len(n); par={c:i for i,x in enumerate(n) for c in x.get('children',[])}
        def loc(x):
            M=np.eye(4)
            if 'matrix' in x: return np.array(x['matrix']).reshape(4,4).T
            q=x.get('rotation',[0,0,0,1]); X,Y,Z,w=q
            R=np.array([[1-2*(Y*Y+Z*Z),2*(X*Y-Z*w),2*(X*Z+Y*w)],[2*(X*Y+Z*w),1-2*(X*X+Z*Z),2*(Y*Z-X*w)],[2*(X*Z-Y*w),2*(Y*Z+X*w),1-2*(X*X+Y*Y)]])
            M[:3,:3]=R*np.array(x.get('scale',[1,1,1])); M[:3,3]=x.get('translation',[0,0,0]); return M
        def get(i):
            if W[i] is None: W[i]=(get(par[i]) if i in par else np.eye(4))@loc(n[i])
            return W[i]
        for i in range(len(n)): get(i)
        return W
