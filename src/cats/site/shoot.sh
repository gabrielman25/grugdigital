#!/bin/sh
# lets the Studio itself take the shelf pictures: shoot.sh <site copy with the cats in>
cd "$(dirname "$0")/.." && for id in ${2:-$(node -e 'import("./site/adapter.js").then(A=>console.log(A.ids.join(" ")))')}; do
node site/studio.mjs "$1" desk "(async()=>{const l=await S.library('cat$id'),o=[];for(const e of l){const x={k:e.k,seed:e.seed,p:e.p};await S.small(x,{full:true});o.push([x.pic.toDataURL('image/png'),x.tris])}return o})()" /tmp/shot-$id.json && python3 - $id <<'P'
import sys,json,base64,io,os
from PIL import Image
id=sys.argv[1];o=json.load(open(f'/tmp/shot-{id}.json'));im=[Image.open(io.BytesIO(base64.b64decode(a.split(',')[1]))).convert('RGBA') for a,_ in o]
w,h=im[0].size;s=Image.new('RGBA',(w*6,h*2))
for i,a in enumerate(im):s.paste(a,(i%6*w,i//6*h))
s.save(f'site/files/cat{id}.webp',quality=88,method=6)
rows={'house':[0,1,2,6]}.get(id,[0]);m=Image.new('RGBA',(124*len(rows),100))
for i,r in enumerate(rows):m.paste(im[r].resize((124,99),Image.LANCZOS),(124*i,0))
m.save(f'site/files/mini-cat{id}.webp',quality=88,method=6)
f='site/files/weights.json';W=json.load(open(f)) if os.path.exists(f) else {};W['cat'+id]=[t for _,t in o];json.dump(W,open(f,'w'));print(id,(w,h),W['cat'+id])
P
done
