import {sketchCanvas,loadSketches} from './sketch-face.mjs';
import { layer,tailored } from './capture.mjs';
import { Hair,HairGen,HairMesh } from '../engines/hair.mjs';
import { Kit3D } from '../engines/kit.mjs';
import { drawFace,randomFace,CLASSIC,DECAL } from '../engines/roblox-face.mjs';
import { assemble } from './rig.mjs';
import { normals } from './binary.mjs';

export { Hair, HairMesh, HairGen, Kit3D, randomFace, CLASSIC, DECAL };
export const clone=x=>structuredClone(x);
export const lines={street:'Street',grug:'Grug',kimiland:'Kimiland',mil:'Military',med:'Medieval'};
import {palette,rollKimiland} from './kimiland-variants.mjs';
export {palette};
export const nextSeed=()=>crypto.getRandomValues(new Uint32Array(1))[0]>>>1;
export function dice(seed){
  let a=seed|0;
  return n=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),a|1);t^=t+Math.imul(t^(t>>>7),t|61);return Math.floor(((t^(t>>>14))>>>0)*n/4294967296)};
}
const url=(path)=>new URL('../'+path,import.meta.url);
const read=async path=>{const res=await fetch(url(path));if(!res.ok)throw Error('Missing file '+path);return res};
const engineJSON=async file=>(await read('engines/'+file+'.json')).json();
const bytes=async path=>new Uint8Array(await (await read(path)).arrayBuffer());
export const from64=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
export const toPNG=async c=>new Uint8Array(await (await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('Could not encode image')),'image/png'))).arrayBuffer());
export function canvas(w,h=w){
  const c=document.createElement('canvas');c.width=w;c.height=h;return c;
}
export async function imageOf(b,w,h=w){
  const bitmap=await createImageBitmap(b instanceof Blob?b:new Blob([b],{type:'image/png'}));
  const c=canvas(w||bitmap.width,h||bitmap.height),x=c.getContext('2d');
  const k=Math.min(c.width/bitmap.width,c.height/bitmap.height);
  const sw=bitmap.width*k,sh=bitmap.height*k;
  x.drawImage(bitmap,(c.width-sw)/2,(c.height-sh)/2,sw,sh);bitmap.close();return c;
}
export function pixels(data,w=585,h=559){
  const c=canvas(w,h),x=c.getContext('2d');
  x.putImageData(new ImageData(new Uint8ClampedArray(data.buffer,data.byteOffset,data.byteLength),w,h),0,0);
  return c;
}
export function decal(face,size=DECAL){
  if(face?.sketch===1)return sketchCanvas(face,size);
  const d=drawFace(face,{size});
  return pixels(d.data,d.size,d.size);
}
function lru(n){
  const cache=new Map();
  return function(k,make){
    let promise=cache.get(k);
    if(!promise){promise=Promise.resolve().then(make);promise.catch(()=>{if(cache.get(k)===promise)cache.delete(k)})}
    cache.delete(k);cache.set(k,promise);
    if(cache.size>n)cache.delete(cache.keys().next().value);
    return promise;
  };
}
export const kitList=Kit3D.GARMENTS;
export const isSlot=(d,slot)=>!!d&&kitList.some(g=>g.kind===slot&&g.name===d.name);
const sources=Promise.all([engineJSON('catalog'),engineJSON('pieces'),engineJSON('r15'),read('starter/first.json').then(r=>r.json()),read('illustrated/index.json').then(r=>r.json())]);
export let catalog,pieces,skeleton,starters,illustrated;
export const loaded=Promise.all([sources,loadSketches()]).then(([v])=>v).then(v=>{[catalog,pieces,skeleton,starters,illustrated]=v});
let maker;
async function classic(){
  if(!maker)maker=Promise.all([import('../engines/classic.mjs'),engineJSON('collections'),engineJSON('kimi')])
    .then(([m,a,b])=>m.classic(a,b)).catch(e=>{maker=null;throw e});
  return maker;
}
export async function roll(line,seed){const engine=await classic();return line==='kimiland'?rollKimiland(engine,seed):engine.roll(line,String(seed))}
const cachePair=lru(8),cacheModel=lru(8),cacheClothes=lru(7),cacheFace=lru(2);
export async function classicPair(d){
  await loaded;
  return cachePair(JSON.stringify(d),async()=>{
    if(d?.imported||d?.empty)return layer(d);
    if(d?.shirt&&d?.pants){
      const decode=s=>imageOf(from64(s.split(',')[1]),585,559);
      return {shirt:await decode(d.shirt),pants:await decode(d.pants)};
    }
    const original=d?.id&&catalog.find(r=>r.id===d.id);
    if(original&&starters.includes(d.id)&&JSON.stringify(original.p)===JSON.stringify(d.p)){
      const [shirt,pants]=await Promise.all(['shirt','pants'].map(async slot=>imageOf(await (await read('starter/'+d.id+'-'+slot+'.png')).blob())));
      return {shirt,pants};
    }
    const pair=await (await classic()).sew(d);
    return {shirt:pixels(pair.shirt),pants:pixels(pair.pants)};
  });
}
export async function clothing(r){
  const [a,b]=await Promise.all([classicPair(r.shirt),classicPair(r.pants)]);
  return {shirt:a.shirt,pants:b.pants};
}
// Each job owns its result. Interactive jobs take precedence over thumbnails.
function paintQueue(){
  const jobs=[],frames=new Set(),images=new Set();let worker=null,prints,id=0,running=false,painted=0;
  function release(){
    worker?.terminate();worker=null;frames.clear();images.clear();painted=0;
  }
  // The source worker can return a valid bitmap after its WebGL context has been lost.
  // All native garment frames have seams and folds. A uniform tangent map means no surface was baked.
  const detail=normal=>{
    if(!normal)return false;
    const probe=canvas(64),x=probe.getContext('2d',{willReadFrequently:true});
    x.imageSmoothingEnabled=false;x.drawImage(normal,0,0,64,64);
    const v=x.getImageData(0,0,64,64).data;
    for(let i=4;i<v.length;i+=4)if(v[i]!==v[0]||v[i+1]!==v[1])return true;
    return false;
  };
  const encode=async bitmap=>{
    const c=canvas(bitmap.width,bitmap.height);
    c.getContext('2d').drawImage(bitmap,0,0);bitmap.close();
    try{return await toPNG(c)}finally{c.width=1;c.height=1}
  };
  const paint=async({name,p},size)=>{
    if(painted>=8)release();
    worker??=new Worker(url('engines/painter.js'));
    if(!frames.has(name)){
      const buf=(await bytes('engines/garments/'+name+'.bin')).buffer;
      worker.postMessage({frame:name,buf},[buf]);frames.add(name);
    }
    for(const pic of p.pics||[]){
      if(images.has(pic.img))continue;
      prints??=await engineJSON('prints');
      if(!Object.hasOwn(prints,pic.img))throw Error('Print missing from the Grug kit');
      const bmp=await createImageBitmap(new Blob([from64(prints[pic.img])],{type:'image/png'}));
      worker.postMessage({pic:pic.img,c:bmp},[bmp]);images.add(pic.img);
    }
    const m=await new Promise((accept,reject)=>{
      const timer=setTimeout(()=>reject(Error('The clothes painter timed out')),90000);
      worker.onerror=e=>{clearTimeout(timer);reject(Error(e.message||'The clothes painter stopped'))};
      worker.onmessage=({data})=>{clearTimeout(timer);data.err?reject(Error(data.err)):accept(data)};
      worker.postMessage({id:++id,name,look:p,opt:{size}});
    });
    if(!detail(m.normal)){
      for(const img of [m.color,m.normal,m.orm])img?.close();
      throw Error('The 3D painter could not render the garment detail.');
    }
    painted++;
    const color=await encode(m.color);
    if(size<400){m.normal?.close();m.orm?.close();return {color}}
    const [normal,orm]=await Promise.all([encode(m.normal),encode(m.orm)]);
    return {color,normal,orm};
  };
  const pump=async()=>{
    if(running)return;
    running=true;
    while(jobs.length){
      const job=jobs.shift();
      for(let attempt=0;attempt<2;attempt++){
        try{job.accept(await paint(job.item,job.size));break}
        catch(e){
          release();
          if(attempt===1)job.reject(e);
          else console.warn('Restarting the garment painter',e.message);
        }
      }
    }
    running=false;
  };
  return (item,size)=>new Promise((accept,reject)=>{
    jobs[size<400?'push':'unshift']({item,size,accept,reject});pump();
  });
}
const paint=paintQueue();
const rack=read('starter/rack/index.json').then(r=>r.json()).catch(()=>({}));
async function quick(item,size,p){
  if(size!==512)return;
  const raw=pieces.findIndex(d=>d.name===item.name&&d.i===item.i);
  const key=item.ready||raw;
  const filename=(await rack)[key];
  if(!filename)return;
  let expected;
  if(item.ready){
    const d=catalog.find(d=>d.id===item.ready.replace(/-(top|bottom)$/,''));
    if(!d)return;
    expected=matchPiece(item.name,d,Kit3D.garment(item.name).kind).p;
  } else if(raw>=0)expected=resolvePiece(pieces[raw]).p;
  if(JSON.stringify(p)!==JSON.stringify(expected))return;
  const file=await read('starter/rack/'+filename);
  return {color:await toPNG(await imageOf(await file.blob()))};
}
export function resolvePiece(entry){
  const g=Kit3D.garment(entry.name);
  if(!g)throw Error('Unknown item');
  return {...entry,p:clone({...g.base,...entry.p})};
}
export async function piece(item,size){
  if(!item)return null;
  const {name,p}=resolvePiece(item);
  if(!kitList.some(x=>x.name===name))throw Error('Unknown clothes');
  const model=cacheModel(name,()=>bytes('engines/garments/'+name+'.glb'));
  const tex=cacheClothes(JSON.stringify([name,p,size]),async()=>await quick(item,size,p)||paint({name,p},size));
  return {name,model:await model,tex:await tex};
}
export function matchPiece(name,design,slot){
  const item=resolvePiece({name,i:0});
  if(design.line!=='kimiland')return item;
  const q=item.p,d=design.p,base=palette[d.k_c1]||palette.pink;
  q.t1=base;q.t2=palette[d.k_c2]||palette.cream;q.t3=palette[d.k_acc]||palette.sky;q.t4=palette.cream;
  q.b1=palette[d.k_b1]||palette.sky;q.b2=palette[d.k_b2]||palette.cream;
  q.s1=palette.cream;q.s2=base;q.s3=palette.cream;
  q.wear=0;q.decals=0;q.pics=[];
  if(slot==='bottom'&&q.b1===base)q.b2=palette.cream;
  item.line='kimiland';
  return item;
}
export function hairShape(h,scale=1,level=1){
  if(!h?.spec?.on)return null;
  const d=HairMesh.data(h,HairGen.LADDER[level]);
  if(!d)return null;
  const p=Float32Array.from(d.p,(v,i)=>i%3===1?(v-4)*scale+1:-v*scale);
  const n=normals(Float32Array.from(d.n,(v,i)=>i%3===1?v:-v));
  const idx=d.p.length/3>65535?new Uint32Array(d.i):new Uint16Array(d.i);
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
    const u=p[b]-p[a],v=p[b+1]-p[a+1],w=p[b+2]-p[a+2],s=p[c]-p[a],t=p[c+1]-p[a+1],z=p[c+2]-p[a+2];
    if((v*z-w*t)*n[a]+(w*s-u*z)*n[a+1]+(u*t-v*s)*n[a+2]<0)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];
  }
  return {p,n,idx,uv:Float32Array.from(d.uv),picture:HairMesh.picture(d.color,d.color2)};
}
export function makeHair(i,color,color2,where='none'){
  const h=Hair.fresh();Hair.pickStyle(h,i);if(color)h.color=color;if(color2)h.color2=color2;h.where=where;return h;
}
// The native PNG in the free General 1 file uses the same face projection as Studio.
// Keep its original atlas for matching skins. Isolate just the drawing for decals and other skin colors.
export async function portrait(name,size=DECAL){
  await loaded;
  if(!Object.hasOwn(illustrated,name))throw Error('Unknown Grug face');
  const bmp=await createImageBitmap(await (await read('illustrated/'+illustrated[name]+'.png')).blob());
  const a=canvas(512,332),x=a.getContext('2d',{willReadFrequently:true});
  x.drawImage(bmp,0,0);bmp.close();
  const {data:bg}=x.getImageData(0,0,1,1);
  const pic=x.getImageData(160,-20,192,192),p=pic.data;
  for(let k=0;k<p.length;k+=4){
    if(!p[k+3])continue;
    let alpha=0;
    for(let c=0;c<3;c++){
      const diff=p[k+c]-bg[c];
      alpha=Math.max(alpha,Math.abs(diff)/(diff>0?255-bg[c]:bg[c]||1));
    }
    if(alpha===0){p[k+3]=0;continue}
    for(let c=0;c<3;c++)p[k+c]=bg[c]+(p[k+c]-bg[c])/alpha;
    p[k+3]=Math.round(255*alpha);
  }
  const decal=canvas(192),f=canvas(size),ctx=f.getContext('2d');
  decal.getContext('2d').putImageData(pic,0,0);
  ctx.imageSmoothingQuality='high';ctx.drawImage(decal,0,0,size,size);
  f.original=a;f.skin='#'+[...bg.slice(0,3)].map(i=>i.toString(16).padStart(2,'0')).join('');
  return f;
}
export function faceImage(r){
  if(!r.face)return Promise.resolve(window.__creator.legacyFace());
  return cacheFace(JSON.stringify([r.face,r.width]),async()=>{
    const f=r.face.illustrated?await portrait(r.face.illustrated):r.face.png?await imageOf(from64(r.face.png.split(',')[1]),DECAL):decal(r.face);
    f.faceW=r.width||150;return f;
  });
}
export async function prepareLook(r,{size=512,resolution=size>=1024?4:2,templates,batch=false}={}){
  await loaded;
  // Keep the original PS1 and garment render passes from competing for peak GPU memory.
  const suit=templates||await clothing(r);
  const [top,bottom]=await Promise.all([piece(r.top,size),piece(r.bottom,size)]);
  const c=window.__creator,s=window.GrugStudio,base=window.AvatarSource;
  const arg={name:r.name,skin:r.skin,head:r.head,headSize:r.headSize};
  const cut=r.hair===undefined?r.legacyHair:r.hair;
  if(cut!==undefined)arg.hairColor=cut?.color||'#1b1b1f';
  const direct=batch&&r.hair!==undefined&&r.face;
  if(!direct){
    if(cut){
      if(JSON.stringify(cut.spec)!==JSON.stringify(c.CH.hair)||r.headSize!==c.CH.headSize){
        c.CH.hair=clone(cut.spec);c.hairTouch(true);
      }
    }else if(r.hair===null){
      c.CH.hair=Hair.fresh().spec;c.CH.hair.on=false;c.hairTouch(true);
    }
    await s.set(arg);
  }
  const face=await faceImage(r);
  const hair=hairShape(r.hair,r.headSize);
  if(hair)hair.tex={color:await toPNG(hair.picture)};
  const orig=window.hairExport,restore=direct?base.batchLook(r):null;
  let raw;
  try{
    if(r.hair!==undefined)window.hairExport=()=>null;
    base.dress(suit.shirt,suit.pants,face,top,resolution,bottom,tailored(suit,r,top,bottom));
    raw=new Uint8Array(await (await window.buildCharacterGLB()).arrayBuffer());
  }finally{base.releaseAtlas();window.hairExport=orig;restore?.()}
  return {raw,hair,top,bottom,face,...suit,rig:r.rig,skeleton};
}
export async function create(r,opts){
  const prepared=await prepareLook(r,opts);
  return {...prepared,glb:assemble(prepared.raw,prepared)};
}
export function studioBody(prepared){
  return assemble(prepared.raw,{rig:'R6',rigid:true,hair:prepared.hair});
}
