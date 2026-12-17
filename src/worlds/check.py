"""Compares the placements written in 'Build in Studio.luau' with those in map.glb. Reads both as data; runs neither.
   python3 src/worlds/check.py <a folder made by world.py map>"""
import json,re,struct,sys,math
D=sys.argv[1]; b=open(D+'/map.glb','rb').read(); n=struct.unpack('<I',b[12:16])[0]; G=json.loads(b[20:20+n]); s=open(D+'/Build in Studio.luau').read()
names=re.findall(r'"([^"]+)"',re.search(r'local NAMES = \{(.*?)\}',s).group(1)); mids=[tuple(map(float,m.split(','))) for m in re.findall(r'\{([^{}]+)\}',re.search(r'local MID = \{(.*?)\} --',s).group(1))]
assert len(names)==len(mids)==len(set(names)); box={}
for m in G['meshes']: a=G['accessors'][m['primitives'][0]['attributes']['POSITION']]; box[m['name']]=[(p+q)/2 for p,q in zip(a['min'],a['max'])]
off=sum(max(abs(a-b) for a,b in zip(m,box[k]))>.01 for k,m in zip(names,mids))
L=sorted((names[int(q[0])-1],round(float(q[1])*7.5,2)+0.,float(q[4])+0. if len(q)>4 else 0.,round(float(q[2])*7.5,2)+0.,int(q[3])) for z in re.findall(r'data="([^"]*)"',s) for q in (p.split(',') for p in z.split(';')))
M={i for g in G['nodes'] if g.get('name')=='Moving' for i in g['children']}; K=sorted((g['name'],*(round(v,2)+0. for v in g['translation']),round(2*math.atan2(g.get('rotation',[0,0,0,1])[1],g.get('rotation',[0,0,0,1])[3])/(math.pi/2))%4) for i,g in enumerate(G['nodes']) if 'mesh' in g and i not in M)
print(D,len(L),'placements in the script,',len(K),'in map.glb, same:',L==K,'; wrong middles:',off); sys.exit(L!=K or off>0)
