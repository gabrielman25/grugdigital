"""Import the owner's two browser generators and local Face Maker into Avatar Maker.

python3 src/avatar-maker/prepare.py <Clothing.html> <hair-embed.html> <maker/wear> <node_modules>
These are the author's pinned releases. No remote downloads, paid packs or character GLBs.
"""
from pathlib import Path
import base64,hashlib,json,re,shutil,sys,subprocess,struct
HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[1]
OUT=ROOT/'avatar-maker/engines'
FACE=ROOT/'src/roblox/face-maker'
H='4ed4b97e636eb8afcd2574f144b5ec9f0ece97a7d6f0e1e09842032190c85d29'
C='04f7bfea48123ff914750eb1fbea73726965fafa211c9db977c4d05d7d550f41'
def read(path,sha):
    b=path.read_bytes()
    assert hashlib.sha256(b).hexdigest()==sha, f'Check source version: {path.name}'
    return b.decode()
def write(f,v):
    t=OUT/f;t.parent.mkdir(parents=True,exist_ok=True)
    if isinstance(v,str):v=v.encode()
    if not t.is_file() or t.read_bytes()!=v:t.write_bytes(v)
def save(f,data):
    write(f,json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
def once(s,a,b):
    assert s.count(a)==1,a
    return s.replace(a,b)
def before(s,a,b,rep=''):
    i=s.index(a);return s[:i]+rep+s[s.index(b,i):]
def cloth(path):
    scripts=re.findall(r'<script([^>]*)>(.*?)</script>',read(path,C),re.S)
    assert len(scripts)==5
    (packs,art,worker,main,notice)=[d for attr,d in scripts]
    # Native Kimiland swatches for the existing military camo painter. No
    # original worker palette, geometry, pattern or UV construction is replaced.
    worker=once(worker,'k3={forest:["#6f7a4a"','k3={kimilandRose:["#f986a9","#ee5f8c","#fffaf0","#d3c2f8","#5b8fcb"],kimilandSky:["#92c8f8","#5b8fcb","#fffaf0","#d3c2f8","#74b4ea"],kimilandLilac:["#d3c2f8","#5b8fcb","#ffa3bd","#fffaf0","#ee5f8c"],forest:["#6f7a4a"')
    for fn,v in [('collections.json',packs),('kimi.json',art),('classic-worker.js',worker),('clothing-notices.txt',notice)]:write(fn,v)
    # Keep the generator's own worker, palette, print layers, folds, join, PS1 pass and PNG encoder.
    # Only remove its page UI, standalone storage and download actions.
    s=main[main.index('(()=>{')+6:main.index('var q2=')]
    s=before(s,'a7="clothes."','f7={Pink:', 'E2={get:(key,initial)=>initial,set:()=>{}},')
    s=before(s,'u7=JSON.parse(H("#packs")','I5=Q=>','u7=sets,')
    s=once(s,'JSON.parse(H("#kimi-art").textContent)','kimi')
    s=before(s,'F9=()=>','x4={},C9=', 'Y9=new URL("./classic-worker.js",import.meta.url),')
    s=before(s,'G=H("#view canvas")','var n1=', 'G=document.createElement("canvas"),w1=new r3(G);')
    s=once(s,'Z7?60:72','72')  # identical file for touch, mouse and offline export
    s+='var q2="",v1=false,U1=Q=>n1[Q]&&!n1[Q].none?n1[Q]:null;'
    s+=main[main.index('var S7=async'):main.index('async function U9')]
    s='// Grug Roblox Clothing Generator, original PS1 pass. Built by prepare.py.\nexport function classic(sets,kimi){\n'+s+'\n'+(HERE/'generator/classic-adapter.js').read_text()+'\n}\n'
    write('classic.mjs',s)
def datafile(f):
    name,value=json.loads('['+f.read_text().split('Clothes3D.pack(',1)[1].rsplit(')',1)[0]+']')
    assert name==f.stem
    return value
def maker(path,wear):
    source=read(path,H)
    scripts=re.findall(r'<script([^>]*)>(.*?)</script>',source,re.S)
    js={}
    for attrs,s in scripts:
        m=re.match(r'\s*/\* ===== (.+?)\.js ===== \*/',s)
        if m:js[m[1]]=s
    hair=''.join(js[n] for n in ['util','hair-engine','hair','hair-mesh'])
    write('hair.mjs',hair+'\nexport { HairGen,Hair,HairMesh };\n')
    write('kit.mjs',js['clothes3d-kit']+'\nexport { Kit3D };\n')
    look=lambda k:json.loads(js[k].split(' = ',1)[1].strip(';\n'))
    outfit=look('clothes-looks')
    # The first entries are the real authored starter wardrobe. The next pages are rolled by the PS1 maker.
    save('styles.json',[d for d in outfit['list'] if d['line'] not in ['x','kx']])
    layer=look('clothes3d-looks')
    save('pieces.json',layer['list'])
    assert (layer['tile'],layer['wide'])==(120,16)
    write('pieces.webp',base64.b64decode(layer['one'].split(',')[1],validate=True))
    names=sorted({x['name'] for x in layer['list']})
    assert len(names)==22
    joints=None
    for name in names:
        assert name.isalnum()
        body=base64.b64decode(datafile(wear/(name+'-Blocky.js')),validate=True)
        assert body[:4]==b'glTF'
        j=json.loads(body[20:20+int.from_bytes(body[12:16],'little')])
        sk=j['skins'][0]
        assert sk['name']=='R15' and len(sk['joints'])==15 and len(j['meshes'])==1
        nodes=[j['nodes'][i] for i in sk['joints']]
        if joints is None:joints=nodes
        assert nodes==joints,name
        write('garments/'+name+'.glb',body)
        write('garments/'+name+'.bin',base64.b64decode(datafile(wear/(name+'-frame.js')),validate=True))
    save('r15.json',joints)
    paint=datafile(wear/'painter.js')
    write('painter.js',paint['worker'])
    save('prints.json',paint['art'])
def libs(nm):
    for name in ('roblox-face.mjs','presets.mjs'):write(name,(FACE/name).read_bytes())
    for name in ('three','fflate'):write(name+'-LICENSE.txt',(nm/name/'LICENSE').read_bytes())
    es=nm/'.bin/esbuild'
    subprocess.run([str(es),'--bundle','--format=esm','--target=es2020','--legal-comments=inline','--minify','--outfile='+str(OUT/'tools.mjs')],cwd=nm,input=(HERE/'generator/tools.js').read_bytes(),check=True)
if __name__=='__main__':
    if len(sys.argv)!=5:raise SystemExit(__doc__)
    classic,hair,wear,nm=[Path(x).resolve() for x in sys.argv[1:]]
    cloth(classic);maker(hair,wear);libs(nm)
    print('Avatar Maker engines',len([p for p in OUT.rglob('*') if p.is_file()]),'files')
