"""One .glb per kit: every piece its own mesh, sharing a few texture sheets."""
import numpy as np, json, struct, io
from PIL import Image
from forge import png
def themeglb(t,R,preview,gap=36,place=None):
    """place: None lays the pieces out side by side; or [(group name, [(piece, x, y, z, quarter turns)])] to write a whole map"""
    b_=bytearray(); J=dict(asset=dict(version='2.0',generator='Grug block builder'),scene=0,scenes=[dict(name=t,nodes=[])],nodes=[],meshes=[],materials=[],textures=[],images=[],samplers=[dict(magFilter=9728,minFilter=9987,wrapS=33071,wrapT=33071),dict(magFilter=9729,minFilter=9987,wrapS=33071,wrapT=33071)],accessors=[],bufferViews=[],buffers=[])
    def view(b,tg=None):
        while len(b_)%4: b_.append(0)
        v=dict(buffer=0,byteOffset=len(b_),byteLength=len(b)); 
        if tg: v['target']=tg
        b_.extend(b); J['bufferViews'].append(v); return len(J['bufferViews'])-1
    def acc(a,ty,ct,tg,mm=False):
        d=dict(bufferView=view(a.tobytes(),tg),componentType=ct,count=len(a),type=ty)
        if mm: d.update(min=a.min(0).tolist(),max=a.max(0).tolist())
        J['accessors'].append(d); return len(J['accessors'])-1
    def tex(arr,name,s):
        if preview: f=io.BytesIO(); Image.fromarray(arr).save(f,'WEBP',lossless=True,quality=80,method=4); d,mt=f.getvalue(),'image/webp'
        else: d,mt=png(arr),'image/png'
        J['images'].append(dict(bufferView=view(d),mimeType=mt,name=name)); J['textures'].append(dict(source=len(J['images'])-1,sampler=s)); return len(J['textures'])-1
    row=0; ids={}
    for kind,S in R.items():
        T=S['tex']; n=f'{t}_{kind}'; m=dict(name=n,pbrMetallicRoughness=dict(baseColorTexture=dict(index=tex(T['ALB'],n+'_ALB',0)),metallicFactor=0. if preview else 1.,roughnessFactor=.56 if preview else 1.),normalTexture=dict(index=tex(T['NOR'],n+'_NOR',1)),alphaMode='OPAQUE',doubleSided=False)
        if not preview: m['pbrMetallicRoughness']['metallicRoughnessTexture']=dict(index=tex(np.dstack([np.full_like(T['RGH'],255),T['RGH'],T['MET']]),n+'_ORM',1))
        if 'EMI' in T: m['emissiveTexture']=dict(index=tex((T['ALB'].astype(np.uint16)*T['EMI'][...,None]//255).astype(np.uint8),n+'_EMI',0)); m['emissiveFactor']=[1,1,1]
        J['materials'].append(m)
        for i,p in enumerate(S['pieces']):
            q=p['m']; J['meshes'].append(dict(name=p['name'],primitives=[dict(attributes=dict(POSITION=acc(q['V'],'VEC3',5126,34962,True),NORMAL=acc(q['N'],'VEC3',5126,34962),**({} if preview else dict(TANGENT=acc(q['T'],'VEC4',5126,34962))),TEXCOORD_0=acc(q['UV'],'VEC2',5126,34962)),indices=acc(q['I'].astype(np.uint16),'SCALAR',5123,34963),material=len(J['materials'])-1)]))
            nd=dict(mesh=len(J['meshes'])-1,name=p['name'])
            ids[p['name']]=len(J['meshes'])-1
            if place is not None: continue
            if not preview: nd['translation']=[float((i%6)*gap),0.,float((row+i//6)*gap)]
            J['nodes'].append(nd); J['scenes'][0]['nodes'].append(len(J['nodes'])-1)
        row+=(len(S['pieces'])+5)//6
    for name,L in place or []:
        kids=[]
        for n,x,y,z,r in L:
            nd=dict(mesh=ids[n],name=n,translation=[x,y,z])
            if r%4: nd['rotation']=[0.,float(np.sin(r%4*np.pi/4)),0.,float(np.cos(r%4*np.pi/4))]
            J['nodes'].append(nd); kids.append(len(J['nodes'])-1)
        J['nodes'].append(dict(name=name,children=kids)); J['scenes'][0]['nodes'].append(len(J['nodes'])-1)
    while len(b_)%4: b_.append(0)
    J['buffers']=[dict(byteLength=len(b_))]; js=json.dumps(J,separators=(',',':')).encode(); js+=b' '*(-len(js)%4)
    return struct.pack('<4sII',b'glTF',2,28+len(js)+len(b_))+struct.pack('<I4s',len(js),b'JSON')+js+struct.pack('<I4s',len(b_),b'BIN\0')+bytes(b_)
def kitglb(name,R,gap=36): return themeglb(name,R,False,gap)
def mapglb(title,th,P,L,baked):
    Z=P['zones']; G=[[] for _ in Z]
    for o in L: i=min(range(len(Z)),key=lambda k:max(Z[k]['x']-1-o['x'],o['x']-Z[k]['x']-Z[k]['w'],0)+max(Z[k]['z']-1-o['z'],o['z']-Z[k]['z']-Z[k]['h'],0)); G[i].append((o['n'] if o.get('full') else th[o['t']].name+'_'+o['n'],o['x']*15.,float(o.get('y',0)),o['z']*15.,o['r']))
    place=[(f"{i+1} {th[z['t']].name}",g) for i,(z,g) in enumerate(zip(Z,G))]
    if P.get('moving'): place.append(('Moving',[(m['name'],*m['at'],m['turn']) for m in P['moving']]))
    return themeglb(title,{f'{t}_{k}':S for t,R in baked.items() for k,S in R.items()},False,place=place)
