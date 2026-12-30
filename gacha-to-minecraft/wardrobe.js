// Shared Character Studio wardrobe. Same IDs as /agents/minecraft/skins/outfits.json.
// The only pixel edits on either catalog garment are palette substitutions.
import {Skin,faces} from '../skins/experimental/heads/core.js'
import {drawHead,drawNeck} from '../skins/experimental/heads/head/index.js'
import {slim} from '../skins/garment-stage.mjs'
const canvas=(width,height=width)=>Object.assign(document.createElement('canvas'),{width,height})
const cache=new Map()
function asset(path,w,h=w){
 if(!cache.has(path)){
  const image=new Image()
  image.src=path
  cache.set(path,image.decode().then(()=>{
   if(image.naturalWidth!==w||image.naturalHeight!==h)throw Error('Unexpected wardrobe dimensions')
   return image
  }).catch(e=>{cache.delete(path);throw e}))
 }
 return cache.get(path)
}
const rgb=hex=>hex.match(/[\da-f]{2}/gi).map(h=>parseInt(h,16))
const light=(r,g,b)=>Math.round(.299*r+.587*g+.114*b)
const baseSkin={F:[243,197,162],B:[243,197,162],L:[140,90,62],R:[140,90,62],U:[185,144,117],D:[185,144,117]}
// Read the garment's existing material tones. Each face keeps its lighting
// relative to the front and the same ordered dark/light detail within it.
function dye(image,regions,skin){
 const p=image.data,W=image.width,skinRGB=rgb(skin)
 for(const {boxes,hex,accent,classic,part,stripe} of regions){
  const target=rgb(hex),trim=rgb(accent)
  const hist=new Uint32Array(256)
  const [x,y,w,h]=boxes.F
  let count=0
  for(let j=y;j<y+h*.68;j++)for(let k=x;k<x+w;k++){
   const a=(j*W+k)*4
   if(p[a+3]){hist[light(p[a],p[a+1],p[a+2])]++;count++}
  }
  let mid=0
  for(let sum=0;mid<255&&(sum+=hist[mid])<count*.5;mid++);
  mid=Math.max(16,Math.min(235,mid))
  for(const [f,[u,v,b,t]] of Object.entries(boxes)){
   const ref=baseSkin[f]
   for(let j=v;j<v+t;j++)for(let k=u;k<u+b;k++){
    const i=(j*W+k)*4
    if(!p[i+3])continue
    const r=p[i],g=p[i+1],blue=p[i+2],l=light(r,g,blue)
    if(classic&&(r-ref[0])**2+(g-ref[1])**2+(blue-ref[2])**2<24**2){
     for(let n=0;n<3;n++)p[i+n]=skinRGB[n]*l/217
     continue
    }
    // Retain prints, seams and highlights at their original coordinates.
    const contrast=(l-mid)/(l<mid?mid:255-mid)
    // The paired low-res Breton pixels have blended navy and white.
    // Interpolate the two original inks rather than applying a threshold.
    if(stripe){
     const blend=Math.max(0,Math.min(1,(l-51)/(classic?169:121)))
     for(let n=0;n<3;n++)p[i+n]=target[n]*(1-blend)+trim[n]*blend+Math.min(0,l-51)*.8+Math.max(0,l-216)*.3
     continue
    }
    const highlight=part!=='leg'&&mid<155&&l>172&&Math.max(r,g,blue)-Math.min(r,g,blue)<55
    for(let n=0;n<3;n++){
     const base=highlight?trim[n]:target[n]
     const tone=highlight?(l-218)/245:contrast
     p[i+n]=base+(tone<0?base:255-base)*tone*.92+(p[i+n]-l)*.09
    }
   }
  }
 }
}
function region(r,part,side,boxes,classic=false){
 const d=r.d,s=d.sides[side],arm=part==='arm'
 const main=d.jacket.id?d.jacket:d.shirt
 const role=part==='leg'?s.leg:arm&&s.arm.id?s.arm:main
 return {part,boxes,classic,stripe:part!=='leg'&&r.top==='breton-stripe',hex:role.base,accent:part==='body'&&d.jacket.id?d.shirt.base:role.trim}
}
const torso={F:[231,74,128,128],B:[427,74,128,128],R:[165,74,64,128],L:[361,74,64,128],U:[231,8,128,64],D:[231,204,128,64]}
const right={F:[217,355,64,128],B:[85,355,64,128],R:[151,355,64,128],L:[19,355,64,128],U:[217,289,64,64],D:[217,485,64,64]}
const left={F:[308,355,64,128],B:[440,355,64,128],R:[506,355,64,128],L:[374,355,64,128],U:[308,289,64,64],D:[308,485,64,64]}
export async function classic(r,original=false){
 const pair={}
 await Promise.all(['shirt','pants'].map(async k=>{
  const top=k==='shirt',id=top?r.top:r.bottom,part=top?'arm':'leg'
  const c=canvas(585,559),x=c.getContext('2d')
  x.drawImage(await asset('/character/wardrobe/'+id+'/'+k+'.webp',585,559),0,0)
  if(!original){
   const im=x.getImageData(0,0,585,559)
   const list=[region(r,part,0,left,true),region(r,part,1,right,true)]
   if(top)list.push(region(r,'body',0,torso,true))
   dye(im,list,r.d.skin);x.putImageData(im,0,0)
  }
  pair[k]=c
 }))
 return pair
}
export async function minecraft(r,size,thin,original=false){
 const [top,bottom]=await Promise.all([r.top,r.bottom].map(id=>asset('/agents/minecraft/skins/'+id+'-'+size+'.png',size)))
 const s=size/64,c=canvas(size),x=c.getContext('2d'),regions=[]
 const skin=new Skin(s,false)
 drawHead(skin,r.head);drawNeck(skin,r.head,r.neck)
 for(const name of ['body','armL','armR','legL','legR']){
  const part=name.slice(0,3)==='leg'?'leg':name==='body'?'body':'arm'
  const boxes=Object.fromEntries(Object.entries(faces(name,0,false)).map(([k,a])=>[k,a.map(n=>n*s)]))
  regions.push(region(r,part,name.endsWith('R')?1:0,boxes))
  for(const rect of Object.values(boxes))x.drawImage(part==='leg'?bottom:top,...rect,...rect)
 }
 if(!original){
  const im=x.getImageData(0,0,size,size)
  dye(im,regions,r.d.skin);x.putImageData(im,0,0)
 }
 x.globalCompositeOperation='destination-over';x.fillStyle=r.d.skin
 for(const {boxes} of regions)for(const a of Object.values(boxes))x.fillRect(...a)
 x.globalCompositeOperation='source-over'
 const head=canvas(size)
 head.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(skin.rgba()),size,size),0,0)
 x.drawImage(head,0,0)
 return thin?slim(c):c
}
