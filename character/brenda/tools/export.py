# out/<Name>.npz -> character/brenda/roxy/3d/<Name>.bin (+ meta) ; textures -> webp
import sys,json,os; from fit import *; from PIL import Image
D3='/home/user/grugdigital/character/brenda/roxy/3d'; os.makedirs(D3,exist_ok=True)
TITLE={'TShirt':'Tee','LongSleeveTee':'Long sleeve tee','Polo':'Polo','PlaidShirt':'Plaid shirt','Sweater':'Sweater','Hoodie':'Hoodie','BikerJacket':'Biker jacket','Blazer':'Blazer','BomberJacket':'Bomber jacket','DenimJacket':'Denim jacket','PufferJacket':'Puffer jacket','TrackJacket':'Track jacket','VarsityJacket':'Varsity jacket','Jeans':'Jeans','CargoPants':'Cargo pants','CarpenterPants':'Carpenter pants','Chinos':'Chinos','Joggers':'Joggers','LeatherPants':'Leather pants','Shorts':'Shorts','SportShorts':'Sport shorts','Skirt':'Skirt'}
NAMES={'TShirt':('Icon tiles tee','#f4f4f4'),'LongSleeveTee':('Grug raglan tee','#16161a'),'Polo':('Green polo','#1f6b43'),'PlaidShirt':('Red plaid shirt','#a83232'),'Sweater':('Striped sweater','#25346b'),'Hoodie':('Purple Grug hoodie','#6b12f5'),'BikerJacket':('Black biker jacket','#1c1c20'),'Blazer':('Navy pinstripe blazer','#2b2f6b'),'BomberJacket':('Green bomber jacket','#17653f'),'DenimJacket':('Denim jacket','#3f73b8'),'PufferJacket':('Orange and black puffer','#f2701f'),'TrackJacket':('Blue track jacket','#2446dc'),'VarsityJacket':('Navy varsity jacket','#1d2a5c'),'Jeans':('Blue jeans','#27427f'),'CargoPants':('Olive cargo pants','#5d6a32'),'CarpenterPants':('Tan carpenter pants','#b08a4f'),'Chinos':('Cream chinos','#e6e0d0'),'Joggers':('Black joggers','#1a1a1e'),'LeatherPants':('Black leather pants','#17171c'),'Shorts':('Teal flower shorts','#1f8f95'),'SportShorts':('Red sport shorts','#d6382f'),'Skirt':('Plaid skirt','#7d2340')}
meta={}
for name in TOPS+JACKETS+BOTTOMS:
    z=np.load(f'{OUT}/{name}.npz'); X=z['X']; n=len(X); inv=z['inv']; T=z['T']; uv=z['uv']; lo=X.min(0); hi=X.max(0); sc=(hi-lo)
    Tw=inv[T]; ok=(Tw[:,0]!=Tw[:,1])&(Tw[:,1]!=Tw[:,2])&(Tw[:,0]!=Tw[:,2]); T=T[ok]; Tw=Tw[ok]
    e=np.sort(np.concatenate([Tw[:,[0,1]],Tw[:,[1,2]],Tw[:,[2,0]]]),1); u,c=np.unique(e,axis=0,return_counts=True); b=np.unique(u[c==1]); ed,_=cKDTree(X[b]).query(X)
    base={'top':.007,'jacket':.012,'bottom':.005}['top' if name in TOPS else 'jacket' if name in JACKETS else 'bottom']
    ulo=uv.min(0); parts=[((X-lo)/sc*65535).round().astype('<u2'), z['bt'].astype('<u2'), inv.astype('<u2'), (np.clip(uv,0,1)*65535).round().astype('<u2'), T.astype('<u2'),
        z['J'].astype('u1'), (z['w']*255).round().astype('u1'), (z['bb']*255).round().astype('u1'), np.clip(z['tgt']*4000,0,255).astype('u1'), np.clip(ed*2000,0,255).astype('u1'), np.array([1 if c[0]=='A' else 2 if c[0]=='S' else 0 for c in z['cls']]).astype('u1')]
    raw=b''.join(p.tobytes() for p in parts); open(f'{D3}/{name}.bin','wb').write(raw)
    meta[name]=dict(title=TITLE[name],name=NAMES[name][0],col=NAMES[name][1],slot='top' if name in TOPS else 'jacket' if name in JACKETS else 'bottom',n=n,v=len(inv),t=len(T),lo=[round(float(v),5) for v in lo],sc=[round(float(v),5) for v in sc],base=base,y=[round(float(X[:,1].min()),3),round(float(X[:,1].max()),3)])
json.dump(dict(pose=round(float(D),5),sliders=SL,garments=meta),open(f'{D3}/garments.json','w'),separators=(',',':'))
if 'tex' in sys.argv:
    for name in TITLE:
        im=Image.open(f'{K}textures/{name}_color.jpg').convert('RGB').resize((512,512),Image.LANCZOS); im.save(f'{D3}/{name}.webp',quality=86,method=6)
print(sum(os.path.getsize(f'{D3}/{f}') for f in os.listdir(D3)),len(os.listdir(D3)))
