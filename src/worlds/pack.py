"""Builds the whole pack: one kit per theme, the shared hazards, and one previewer that shows them all and makes maps.
   python3 src/worlds/pack.py <folder> [theme ...]      needs esbuild and three (npm i) in $WEB for the previewer's script"""
import sys,os,json,gzip,base64,re,pickle,shutil,time
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/tool')
from multiprocessing import Pool
from world import bake,groups; from themes import Theme,BUILTIN; from glb import themeglb,kitglb; import kit, tags, blocks_data
O=os.path.abspath(sys.argv[1]); C=O+'/.baked'; P=O+'/Block_Built_Worlds'
def one(t):
    t0=time.time(); R=bake([('Props',kit.props())]) if t=='Props' else bake(groups(Theme(t))); pickle.dump(R,open(f'{C}/{t}.pkl','wb')); return f"{t}: {sum(len(S['pieces']) for S in R.values())} pieces, {len(R)} sheets, {time.time()-t0:.0f}s"
def write(t):
    R=pickle.load(open(f'{C}/{t}.pkl','rb')); open(f"{P}/Kits/{t if t!='Props' else 'Hazards_and_Markers'}.glb",'wb').write(kitglb(t,R,gap=60)); z=themeglb(t,R,True)
    return t,base64.b64encode(gzip.compress(z,9,mtime=0)).decode(),[dict(name=p['name'],cat=t,size=p['size'],n=p['n'],tris=p['m']['tris'],mid=p['mid'],lo=p['lo'],hi=p['hi']) for S in R.values() for p in S['pieces']],len(R)
def icons():
    # only the brand kit's own icons, and only the ones the page names
    W=H+'/web/'; e,st,b=(open(W+f).read() for f in ('edit.html','start.js','blue.js')); use=set(re.findall(r'data-i="(\w+)"',e+st))|set(re.findall(r"\['#\w+', '(\w+)'\]",b))|set(re.findall(r"'\w+', '\w+', '(\w+)'\]",st))|{'arrow_left','trash_can','cube'}
    k=open(H+'/../brand/GrugDigital-BrandKit-v3.html').read(); k=k[k.index('window.GRUG_DATA = {"')+19:]; D=json.JSONDecoder().raw_decode(k)[0]['icons']; return {n:D[n][0] for n in sorted(use) if n.islower()}
def html(js,font,L,M,packs,title,hosted=None,thumbs=None,edit=False):
    J=lambda i,v:f'<script type="application/json" id="{i}">'+json.dumps(v,separators=(',',':'))+'</script>\n'
    h=open(H+'/web/page.html').read().replace('/*FONT*/','/* DigitalDisco font by jeti */'+font).replace('/*TITLE*/',title).replace('<!--META-->','<meta name="claude:search" content="3D previewer and map generator for Block Built Worlds: zones, rooms and obstacle courses in twenty themes for Roblox.">')
    if edit: h=h.replace('<!--EDITCSS-->','<link rel="stylesheet" href="/static/grug/grug.css">\n<link rel="icon" href="/static/grug/logo-tile.svg">\n<style>'+open(H+'/web/edit.css').read()+'</style>').replace('<html lang="en">','<html lang="en" data-g-theme="light" data-g-accent="blue">').replace('<body>','<body class="g-root" data-s="start">').replace('<!--EDIT-->',open(H+'/web/edit.html').read()+J('groups',tags.GROUPS)+J('words',{t:q['words'] for t,q in tags.themes().items()})+J('icons',icons()))
    else: h=h.replace('<!--EDITCSS-->','').replace('<!--EDIT-->\n','')
    css='<style id="sheets">'+''.join(f'.s{k}{{background-image:url({u})}}' for k,u in (thumbs or {}).items())+'</style>\n'
    return h.replace('<!--DATA-->','<meta name="blocks" content="1">\n'+css+J('list',[{q:m[q] for q in ('name','cat','k','size','n','s')+(('g','t','f','y','lo','hi') if edit else ()) if q in m} for m in L])+J('meta0',M)+('' if hosted else '\n'.join(f'<script type="text/plain" id="t{k}">{v}</script>' for k,v in packs.items()))).replace('<!--JS-->','<script>'+js.replace('</script','<\\/script')+'</script>')
def font():
    k=open('/mnt/user-data/uploads/44e68883-grug-lobby-template.html',errors='replace').read(); return re.search(r"@font-face\{font-family:'DigitalDisco';src:url\([^)]*\) format\('truetype'\);font-weight:400 900;font-display:block\}",k).group(0).replace('400 900','100 900')
if __name__=='__main__':
    os.makedirs(C,exist_ok=True); T=sys.argv[2:] or BUILTIN+['Props']
    with Pool(2) as pool:
        if '--no-bake' not in T:
            for r in pool.imap(one,T): print(r,flush=True)
        shutil.rmtree(P,ignore_errors=True); os.makedirs(P+'/Kits'); A=O+'/art'; shutil.rmtree(A,ignore_errors=True); os.makedirs(A+'/p'); L=[]; packs={}; notes=[]
        for i,(t,z,ps,n) in enumerate(pool.imap(write,BUILTIN+['Props'])): k='x' if t=='Props' else str(i); packs[k]=z; L+=[dict(m,k=k) for m in ps]
    TH={}; packs['blocks']=blocks_data.build(); packs['solid']=base64.b64encode(gzip.compress(json.dumps({b.name:kit.solid(b) for L_ in [[b for t in BUILTIN for k in kit.KINDS for b in Theme(t).get(k)],kit.props()] for b in L_},separators=(',',':')).encode(),9,mtime=0)).decode(); print('solid shapes',len(packs['solid'])//1000,'KB')
    if os.path.isdir(O+'/thumbs'):
        from PIL import Image; import io
        for k in [k for k in packs if k not in('solid','blocks')]:
            ms=[m for m in L if m['k']==k and not re.search(r'_(90|180|270)$',m['name']) and os.path.exists(f"{O}/thumbs/{m['name']}.png")]; S=Image.new('RGBA',(1152,1152),(0,0,0,0)); assert len(ms)<=81
            for i,m in enumerate(ms): m['s']=i; S.paste(Image.open(f"{O}/thumbs/{m['name']}.png").convert('RGBA').resize((128,128),Image.LANCZOS),(i%9*128,i//9*128))
            f=io.BytesIO(); S.save(f,'WEBP',quality=70,method=6); TH[k]=f.getvalue()
    D={}
    for t in BUILTIN+['Props']:
        for kd in (kit.KINDS if t!='Props' else ('Props',)):
            for b in (Theme(t).get(kd) if t!='Props' else kit.props()): q=tags.describe(b,t,kd); D[b.name]=q or {}
    for m in L:
        q=D[m['name']]; b=D.get(re.sub(r'_(90|180|270)$','',m['name'])) or {}; m.update({k:round(v,3) if isinstance(v,float) else v for k,v in q.items()}); m.update({k:b[k] for k in('f','y') if k in b}); m['lo']=[round(v,2) for v in m['lo']]; m['hi']=[round(v,2) for v in m['hi']]
    M=[Theme(t).meta() for t in BUILTIN]; js=open(os.environ.get('WEB','/home/claude/web')+'/viewer.min.js').read(); F=font(); title='Block Built Worlds'
    full=html(js,F,L,M,packs,title,None,{k:'data:image/webp;base64,'+base64.b64encode(v).decode() for k,v in TH.items()}); open(P+'/Preview.html','w').write(full)
    open(A+'/index.html','w').write(html(js,F,L,M,packs,title,True,{k:f'p/s{k}.webp' for k in TH})); [open(f'{A}/p/{k}.txt','w').write(v) for k,v in packs.items()]; [open(f'{A}/p/s{k}.webp','wb').write(v) for k,v in TH.items()]
    EP=O+'/editor'; shutil.rmtree(EP,ignore_errors=True); shutil.copytree(A,EP); shutil.copy(H+'/tool/Credits.txt',EP); e=html(js,F,L,M,packs,'Map Maker',True,{k:f'p/s{k}.webp' for k in TH},True); open(EP+'/index.html','w').write(re.sub('<meta name="claude:search"[^>]*>','<meta name="description" content="Make Roblox maps by dragging blocky models onto themed zones."><meta name="robots" content="noindex">',e))
    open(H+'/tool/viewer.html','w').write(open(H+'/web/page.html').read().replace('/*FONT*/','/* DigitalDisco font by jeti */'+F).replace('<!--META-->\n','').replace('<!--EDITCSS-->','').replace('<!--EDIT-->\n','').replace('<!--JS-->','<script>'+js.replace('</script','<\\/script')+'</script>'))
    json.dump(L,open(O+'/rows.json','w')); print(len(L),'pieces',round(len(full)/1e6,1),'MB preview',sum(os.path.getsize(f'{P}/Kits/{f}') for f in os.listdir(P+'/Kits'))//10**6,'MB kits')
