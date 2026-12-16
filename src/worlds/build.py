"""Writes /agents/worlds/ from src/worlds/.   python3 src/worlds/build.py [--kits]
Without --kits it refreshes the page, the guide, the tool and the skill. --kits also rebuilds every theme's download (about four
minutes). Read src/worlds/README.md first."""
import os,sys,shutil,subprocess,zipfile,re
S=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(S)); O=R+'/agents/worlds'; sys.path.insert(0,S+'/tool')
def pack(path,files):
    with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for a,n in sorted(files,key=lambda q:q[1]): i=zipfile.ZipInfo(n,(2026,12,16,0,0,0)); i.compress_type=zipfile.ZIP_DEFLATED; i.external_attr=0o644<<16; z.writestr(i,open(a,'rb').read())
os.makedirs(O+'/kits',exist_ok=True); shutil.copy(S+'/GUIDE.md',O+'/claude.md')
T=[(os.path.join(d,f),os.path.relpath(os.path.join(d,f),S+'/tool')) for d,_,fs in os.walk(S+'/tool') if '__pycache__' not in d for f in fs]; pack(O+'/tool.zip',T+[(S+'/GUIDE.md','GUIDE.md')])
pack(O+'/block-worlds.zip',[(S+'/skill/block-worlds/SKILL.md','block-worlds/SKILL.md')])
themes=re.search(r"ABOUT=dict\((.*?)\)\n",open(S+'/tool/themes.py').read(),re.S).group(1); themes=re.findall(r"(\w+)='([^']*)'",themes)
if '--kits' in sys.argv:
    K=S+'/.kits'; W=[sys.executable,S+'/tool/world.py']; subprocess.run(W+['kit',','.join(t for t,_ in themes),'--obstacles','--out',K],check=True); subprocess.run(W+['kit','moving','--out',K],check=True); subprocess.run(W+['room','all','--out',K],check=True)
    for f in os.listdir(K):
        if f.endswith('.glb'): pack(f'{O}/kits/{f[:-4]}.zip',[(f'{K}/{f}',f),(S+'/tool/Credits.txt','Credits.txt')])
    shutil.rmtree(K)
g='\n'.join(f'    <a href="/agents/worlds/kits/{t}.zip" download title="{a}"><img loading="lazy" src="/static/worlds/block-worlds-{t.lower()}-zone.webp" width="480" height="360" alt="A walled {t.lower()} zone built from blocks: {a}"><span>{t}<small>.glb</small></span></a>' for t,a in themes)
old=open(O+'/index.html').read() if os.path.exists(O+'/index.html') else ''; h=open(S+'/page/index.html').read().replace('<!--THEMES-->','\n'+g+'\n  '); seo=re.search(r'<!-- seo:.*?<!-- /seo -->',old,re.S); h=re.sub(r'<!-- seo:.*?<!-- /seo -->',lambda m:seo.group(0),h,flags=re.S) if seo else h; open(O+'/index.html','w').write(h)
print({f:os.path.getsize(O+'/'+f) for f in os.listdir(O) if os.path.isfile(O+'/'+f)},len(os.listdir(O+'/kits')),'kits')
