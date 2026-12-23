# reference/roxy-library zips (unpacked) -> character/brenda/roxy/2d
import json,sys,os,glob; from PIL import Image
D='/home/user/grugdigital/character/brenda/roxy/2d'; os.makedirs(D,exist_ok=True)
F=D+'/list.json'; have={i['id']:i for i in (json.load(open(F)) if os.path.exists(F) else [])}; order=list(have)
for root in sys.argv[1:]:
    lj=glob.glob(root+'/**/list.json',recursive=True)
    for l in lj:
        J=json.load(open(l)); J=J if isinstance(J,list) else J.get('items',[])
        for i in J:
            p=os.path.join(os.path.dirname(l),i['id'],i['part']+'.png')
            if not os.path.exists(p): print('missing',p); continue
            im=Image.open(p).convert('RGBA'); assert im.size==(585,559),(p,im.size)
            im.save(f"{D}/{i['id']}.webp",lossless=True,quality=100,method=3,exact=False)
            if i['id'] not in have: order.append(i['id'])
            have[i['id']]={k:v for k,v in i.items() if v is not None}
json.dump([have[k] for k in order],open(F,'w'),separators=(',',':')); print(len(order),sum(os.path.getsize(D+'/'+f) for f in os.listdir(D))//1024,'KB')
