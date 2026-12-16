"""What a layout is written out as: a Roblox build script, a top view, a still of single pieces, and a 3D preview page."""
import numpy as np, json, gzip, base64, os
from PIL import Image, ImageDraw
from blocks import B,TILES
HERE=os.path.dirname(os.path.abspath(__file__))
HIGH=dict(slab=.5,carpet=.06,plate=.06,snow=.12,trap=.2,fluid=.9,stairs=.75)
_small={}
def face(b,side,n):
    k=(b,side,n)
    if k not in _small: d=B[b]; t=TILES[d.get(side) or d.get('side') or d['cross']]; c=np.where(t[1][...,None],t[0],-1) if 'cross' in d else t[0]; _small[k]=(np.asarray(Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).resize((n,n),Image.BOX if 'cross' not in d else 0)),np.asarray(Image.fromarray((t[1]*255).astype(np.uint8)).resize((n,n),0))>127)
    return _small[k]
def top_view(th,P,L):
    """straight down, one picture for the whole map, shaded by height"""
    by={b.name:b for t in th for q in t.built.values() for b in q}; X=[o['x'] for o in L]; Z=[o['z'] for o in L]; x0,z0=min(X)-1.5,min(Z)-1.5; W=int((max(X)+1.5-x0)*5)+1; H=int((max(Z)+1.5-z0)*5)+1; n=4 if max(W,H)*4<=2400 else 3 if max(W,H)*3<=2400 else 2 if max(W,H)*2<=3000 else 1
    img=np.full((H*n,W*n,3),(191,208,235),np.float32); hi=np.zeros((H*n,W*n),np.float32); tile={}
    for o in L:
        nm=th[o['t']].name+'_'+o['n']
        if nm not in tile:
            b=by[nm]; R=int(np.ceil(max(b.centre)))+1; S=2*R*n; a=np.zeros((S,S,3),np.float32); h=np.zeros((S,S),np.float32); ox,oz=int(round((R-b.centre[0])*n)),int(round((R-b.centre[1])*n))
            for (x,y,z),v in sorted(b.c.items(),key=lambda q:q[0][1]):
                if 'cross' in B[v[0]] and n<3: continue
                f,m=face(v[0],'top',n); i,j=oz+z*n,ox+x*n
                if v[1] in('fence','wall','torch','pane'): m=np.zeros_like(m); m[n//4:max(n//4+1,n-n//4),n//4:max(n//4+1,n-n//4)]=1
                if i<0 or j<0 or i+n>S or j+n>S: continue
                a[i:i+n,j:j+n][m]=f[m]; h[i:i+n,j:j+n][m]=y+HIGH.get(v[1],1)
            tile[nm]=[(np.rot90(a,k),np.rot90(h,k)) for k in range(4)]
        a,h=tile[nm][o['r']%4]; S=a.shape[0]; i=int(round(((o['z']-z0)*5)*n-S/2)); j=int(round(((o['x']-x0)*5)*n-S/2)); h=h+(h>0)*o.get('y',0)/3; s=hi[i:i+S,j:j+S]; q=h[:s.shape[0],:s.shape[1]]; m=q>s; img[i:i+S,j:j+S][m]=a[:s.shape[0],:s.shape[1]][m]; s[m]=q[m]
    lit=np.ones_like(hi); d=hi-np.roll(hi,(1,1),(0,1)); lit+=np.clip(d,-3,3)*.06; sh=np.zeros_like(hi)
    for k in range(1,9): sh=np.maximum(sh,np.clip(np.roll(hi,(k*n//1,k*n//1),(0,1))-hi-k*1.1,0,1)*(np.roll(hi,(k*n,k*n),(0,1))<19.5))
    lit*=1-.28*sh; lit[hi<=0]=1; return Image.fromarray(np.clip(img*(lit*(.92+.004*np.minimum(hi,20)))[...,None] if 0 else img*lit[...,None],0,255).astype(np.uint8))
def stills(bs,n=9,cols=8):
    """each piece seen from its front and a little above, the way old games drew them"""
    pics=[]
    for b in bs:
        C=sorted(b.c.items(),key=lambda q:(q[0][2],q[0][1],q[0][0])); xs,ys,zs=zip(*[c for c,_ in C]); x0,z0=min(xs),min(zs); W=(max(xs)-x0+1)*n; k=n*2//3; H=(max(ys)+1)*n+(max(zs)-z0+1)*k; im=np.full((H,W,3),(191,208,235),np.uint8)
        for (x,y,z),v in C:
            h=max(1,int(round(n*HIGH.get(v[1],1)))); up=n//2 if v[1] in('slab_t',) else 0; h=n//2 if v[1]=='slab_t' else h; bot=H-(max(zs)-z0-(z-z0))*k-y*n-up; j=(x-x0)*n; w=n; thin=v[1] in('fence','wall','torch','pane'); e=n//4 if thin else 0
            f,m=face(v[0],'side',n); 
            if v[0] in('jack_o_lantern','furnace','lit_furnace','chest'): f,m=face(v[0],'front',n)
            t,_=face(v[0],'top',n); s=slice(j+e,j+w-e); sl=im[max(0,bot-h):bot,s]; ff=f[n-h:n,e:w-e][-sl.shape[0]:]; mm=m[n-h:n,e:w-e][-sl.shape[0]:]; sl[mm]=(ff*.82)[mm]
            if 'cross' not in B[v[0]]: a0=bot-h-k; T=np.asarray(Image.fromarray(t).resize((n,k),0))[:,e:w-e]; a0>=0 and im[a0:a0+k,s].__setitem__(slice(None),T)
        pics.append((b.name,Image.fromarray(im)))
    heads=[os.path.commonprefix([q for q,_ in pics]).rsplit('_',1)[0]+'_'] if len(pics)>1 else [];cw=max(110,max(i.width for _,i in pics)+14); rows=[pics[i:i+cols] for i in range(0,len(pics),cols)]; hs=[max(i.height for _,i in r)+26 for r in rows]; S=Image.new('RGB',(cw*min(cols,len(pics)),sum(hs)),(191,208,235)); d=ImageDraw.Draw(S); y=0
    for r,h in zip(rows,hs):
        for k,(nm,i) in enumerate(r): S.paste(i,(k*cw+(cw-i.width)//2,y+h-i.height-4)); d.text((k*cw+6,y+4),nm[max((len(q) for q in heads if nm.startswith(q)),default=0):][:max(8,cw//6-1)],fill=(20,30,50))
        y+=h
    return S
def preview(title,th,P,L,baked,path):
    from glb import themeglb
    used=lambda o:o if o.get('full') else o; T=[t.name for t in th]; src='\n'.join(f'<script type="text/plain" id="tb{k}">'+base64.b64encode(gzip.compress(themeglb(t.name,baked[t.name],True),6,mtime=0)).decode()+'</script>' for k,t in enumerate(th))
    g=lambda o: {**{k:o[k] for k in ('t','n','x','z','r')},'y':o.get('y',0),'src':'b'}
    plan=dict(title=title,out=[g(o) for o in P['out']]+[dict(t=0,n=m['name'],full=1,src='b',x=m['at'][0]/15,z=m['at'][2]/15,y=m['at'][1],r=m['turn']) for m in P.get('moving',[])],border=[{k:o[k] for k in ('t','n','x','z','r','b')} for o in P['border']],zones=P['zones'],cells=P['cells'],gates=P['gates'],tiles=P['tiles'])
    lst=[dict(name=p['name'],cat=t.name,k=f'b{k}',size=p['size'],n=p['n']) for k,t in enumerate(th) for S in baked[t.name].values() for p in S['pieces']]; J=lambda i,v:f'<script type="application/json" id="{i}">'+json.dumps(v,separators=(',',':'))+'</script>\n'
    open(path,'w').write(open(HERE+'/viewer.html').read().replace('/*TITLE*/',title).replace('<!--DATA-->',J('list',lst)+J('interior',[])+J('plan',plan)+src))
def luau(title,th,P,L,baked,moving):
    from rooms import SIZE,RIDE
    mid={p['name']:p['mid'] for R in baked.values() for S in R.values() for p in S['pieces']}; names=[];ix={}
    def idx(n):
        if n not in ix: ix[n]=len(names)+1; names.append(n)
        return ix[n]
    f=lambda v:f'{round(v,3):g}'; zones=P['zones']
    def home(o):
        best=0;bd=1e9
        for i,z in enumerate(zones): d=max(z['x']-1-o['x'],o['x']-z['x']-z['w'],0)+max(z['z']-1-o['z'],o['z']-z['z']-z['h'],0); (bd,best)=min((bd,best),(d,i))
        return best
    G=[[] for _ in zones]
    for o in L: G[home(o)].append(f"{idx(th[o['t']].name+'_'+o['n'])},{f(o['x']*2)},{f(o['z']*2)},{o['r']%4}"+(f",{f(o['y'])}" if o.get('y') else ''))
    M=[]
    for m in moving or []:
        q=m['motion']; s=SIZE.get(m['name'].replace('Props_','Props/') if m['name'].startswith('Props_') else m['name'].split('_',m['name'].count('_')-1)[-1]) or next((v for k,v in SIZE.items() if m['name'].endswith('_'+k)),(1,1,1)); ride=any(m['name'].endswith(k.split('/')[-1]) for k in RIDE)
        t=f"{{n={idx(m['name'])},at={{{','.join(map(f,m['at']))}}},r={m['turn']%4},h={f(s[2]*3)}"
        if q: t+=f",k='{q['k']}',T={f(q['T'])},ph={f(q['ph'])}"+(f",d={{{','.join(f(v*3) for v in q['d'])}}}" if 'd' in q else '')+(f",a={q['a']}" if 'a' in q else '')+(f",R={f(q['r']*3)}" if 'r' in q else '')+(f",sp={f(q['sp'])}" if 'sp' in q else '')+(",p={"+','.join(f"{{{f(a*3)},{f(b*3)}}}" for a,b in q['p'])+"}" if 'p' in q else '')+(',ride=true' if ride else ',hurts=true')
        M.append(t+'}')
    s=open(HERE+'/build.luau').read(); J=lambda v:'"'+v+'"'
    return s.replace('%TITLE%',title).replace('%KITS%',', '.join(t.name for t in th)).replace('%NAMES%','{'+','.join(J(n) for n in names)+'}').replace('%MID%','{'+','.join('{'+','.join(map(f,mid[n]))+'}' for n in names)+'}').replace('%ZONES%','{\n'+''.join(f'\t{{name="{i+1} {th[z["t"]].name}", data="{";".join(g)}"}},\n' for i,(z,g) in enumerate(zip(zones,G)))+'}').replace('%MOVERS%','{'+(',\n\t'.join(M))+'}')
