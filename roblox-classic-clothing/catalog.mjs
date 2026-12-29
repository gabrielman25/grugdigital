import {$,canvas,cn,safe,seedNumber,saveBlob,png,fromPixels,text,dialog,orbit,mountCatalog} from '/static/grug/generated-catalog.mjs';
import {requireCatalogLicense,installCatalogLicense} from '/static/grug/catalog-license.mjs';
import * as T from '/avatar-maker/engines/tools.mjs';
import {rollKimiland} from '/avatar-maker/creator/kimiland-variants.mjs';

const BASE='/avatar-maker/',ROOT=BASE+'engines/',W=585,H=559;
const lines={street:'Streetwear',grug:'Grug',kimiland:'Kimiland',mil:'Military',med:'Medieval'};
const GRAY='#ababab', BACKGROUND='#e3e4e6';
const json=async path=>{const r=await fetch(path);if(!r.ok)throw Error('Original wardrobe unavailable');return r.json()};
const stock=Promise.all([json(ROOT+'catalog.json'),json(BASE+'starter/first.json')]);
const faces=json(BASE+'illustrated/index.json');
let enginePromise;
async function engine(){return enginePromise??=Promise.all([import(ROOT+'classic.mjs'),json(ROOT+'collections.json'),json(ROOT+'kimi.json')]).then(([m,a,b])=>m.classic(a,b)).catch(e=>{enginePromise=null;throw e})}
function label(d,slot){
 const what=d.p?.[slot==='shirt'?'top':'bottom'];
 if(!what||what==='none')return null;
 const title=cn(what).replace(/^Kimi /,'');
 const name=d.name?cn(d.name):title;
 return {title:d.name?name+' · '+title:title,sub:lines[d.line]+(d.kimilandTheme?' · '+cn(d.kimilandTheme):'')+' · '+(slot==='shirt'?'Classic shirt':'Classic pants'),tag:d.id?'Studio design':'Generated',terms:[name,title,what,d.line,lines[d.line],d.kimilandTheme,d.p?.pat,d.p?.bpat,d.p?.t1,d.p?.b1,slot].filter(Boolean).join(' ').toLowerCase(),background:BACKGROUND,d,slot,key:d.id||d.line+'-'+d.seed};
}
function okay(row,q){return !q||q.toLowerCase().split(/\s+/).every(x=>row.terms.includes(x))}
const first=['kimi-sky-rush','grug-works-in-my-cave','kimi-velour-set','street-mix-1','kimi-letterman','grug-bomber','med-knight','street-mix-7','grug-keyboard','mil-medic','kimi-argyle','street-mix-6','kimi-track-star','grug-layers','mil-infantry','med-archer'];
async function series(s){
 const [catalog,ready]=await stock;
 let ordered=[...new Set([...first,...ready,...catalog.map(d=>d.id)])].map(id=>catalog.find(d=>d.id===id)).filter(Boolean);
 const base=seedNumber(s.seed);
 // Keep the familiar welcome collection on its default seed. A shuffle
 // changes the first visible designs, not just something far down the feed.
 if(s.seed!=='grug-2027'){const shift=base%ordered.length;ordered=ordered.slice(shift).concat(ordered.slice(0,shift))}
 const known=ordered.filter(d=>s.line==='all'||d.line===s.line).map(d=>label(d,s.slot)).filter(d=>d&&okay(d,s.q));
 const rows=s.source==='generated'?[]:s.source==='studio'||s.q?known.slice():known.slice(0,16);
 let knownAt=s.source==='generated'?known.length:rows.length,next=0,ended=s.source==='studio',pruned=0;
 const ids=Object.keys(lines),wanted=s.line==='all'?ids:[s.line];
 return {get length(){return ended?rows.length:undefined},prune(i){while(pruned<Math.min(i,rows.length))delete rows[pruned++]},async item(i){
   if(rows[i])return rows[i];if(ended)return null;
   const m=await engine();
   // Recipe metadata is fast; avoid painting a thousand unmatched assets.
   let attempts=0;while(rows.length<=i&&attempts++<1200){
    if(s.source==='all'&&knownAt<known.length&&rows.length%3===0){rows.push(known[knownAt++]);continue}
    const n=next++,line=wanted[n%wanted.length],seed=String((base+Math.imul(n+1,2719))>>>0),d=line==='kimiland'?rollKimiland(m,seed):m.roll(line,seed),r=label(d,s.slot);
    if(r&&okay(r,s.q))rows.push(r);
   }
   if(rows[i])return rows[i];ended=true;return null;
 }};
}
const images=new Map();
async function art(row){
 const key=row.key+'|'+row.slot;
 if(images.has(key)){const p=images.get(key);images.delete(key);images.set(key,p);return p}
 const job=(async()=>{
  const [,starters]=await stock;
  if(row.d.id&&starters.includes(row.d.id)){
   // Existing first-party original PNG, used by Avatar Maker itself.
   // Never duplicate or generate separate thumbnail files.
   const response=await fetch(BASE+'starter/'+encodeURIComponent(row.d.id)+'-'+row.slot+'.png');
   if(response.ok){const blob=await response.blob(),bitmap=await createImageBitmap(blob);try{if(bitmap.width!==W||bitmap.height!==H)throw Error('Invalid source dimensions');const c=canvas(W,H);c.getContext('2d').drawImage(bitmap,0,0);return {c,blob}}finally{bitmap.close()}}
  }
  const pair=await (await engine()).sew(row.d),pixels=pair[row.slot];
  if(pixels.length!==W*H*4)throw Error('Expected a 585 × 559 Classic template');
  const c=fromPixels(pixels,W,H);return {c,blob:await png(c)};
 })();
 images.set(key,job);job.catch(()=>images.delete(key));while(images.size>10)images.delete(images.keys().next().value);return job;
}
const torso={F:[231,74,128,128],B:[427,74,128,128],R:[165,74,64,128],L:[361,74,64,128],U:[231,8,128,64],D:[231,204,128,64]};
const right={F:[217,355,64,128],B:[85,355,64,128],R:[151,355,64,128],L:[19,355,64,128],U:[217,289,64,64],D:[217,485,64,64]};
const left={F:[308,355,64,128],B:[440,355,64,128],R:[506,355,64,128],L:[374,355,64,128],U:[308,289,64,64],D:[308,485,64,64]};
// Render real 3D R6-proportioned mannequin sections using exactly the same
// panel rectangles as Avatar Maker's own capture.mjs. No downloadable models.
const boxFaces=[
 ['F',[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[0,0,1]],
 ['B',[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[0,0,-1]],
 ['L',[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[1,0,0]],
 ['R',[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[-1,0,0]],
 ['U',[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[0,1,0]],
 ['D',[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[0,-1,0]]
];
function geom(rect,size,x,y,scale=1){
 const pos=[],uv=[],nrm=[],ix=[];for(const [id,vs,n] of boxFaces){const start=pos.length/3,[a,b,w,h]=rect[id];vs.forEach((v,i)=>{pos.push(v[0]*size[0]*scale/2+x,v[1]*size[1]*scale/2+y,v[2]*size[2]*scale/2);nrm.push(...n);uv.push((a+.5+(i===1||i===2?w-1:0))/W,1-(b+.5+(i<2?h-1:0))/H)});ix.push(start,start+1,start+2,start,start+2,start+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);return g
}
// Avatar Maker's own Classic rounded R6 head mesh, with the original 512 × 332 head UV.
function roundHeadGeo(H){
  const g = { p:[], n:[], t:[], i:[] }, S = 16, R = H.r * 1.04, h = H.y1 - H.y0, b = Math.min(0.32, h * 0.26), ARC = 5;
  const prof = [];   // [radius, y, normal radial, normal y] from the top centre to the bottom centre
  prof.push([0, H.y1 + 0.02, 0, 1], [(R - b) * 0.55, H.y1 + 0.015, 0.05, 1]);
  for (let k = 0; k <= ARC; k++) { const a = Math.PI / 2 * (1 - k / ARC); prof.push([R - b + b * Math.cos(a), H.y1 - b + b * Math.sin(a), Math.cos(a), Math.sin(a)]); }
  for (let k = 0; k <= ARC; k++) { const a = -Math.PI / 2 * k / ARC; prof.push([R - b + b * Math.cos(a), H.y0 + b + b * Math.sin(a), Math.cos(a), Math.sin(a)]); }
  prof.push([(R - b) * 0.55, H.y0 - 0.015, 0.05, -1], [0, H.y0 - 0.02, 0, -1]);
  prof.splice(3, 0, prof[2].slice());   // the rim of the flat top is there twice: once for the top's map, once for the side wrap
  const cols = S + 1;
  prof.forEach(([r, y, nr, ny], pi) => { const l = Math.hypot(nr, ny) || 1;
    for (let s = 0; s <= S; s++) { const u = s / S, th = (u - 0.5) * Math.PI * 2, x = Math.sin(th), z = Math.cos(th);
      g.p.push(x * r, y, z * r); g.n.push(x * nr / l, ny / l, z * nr / l); if (pi <= 2) { const Rc = R - b; g.t.push((0.5 + 0.5*x*r/Rc) * 168/512, (164 + (0.5 + 0.5*z*r/Rc) * 168) / 332); } else g.t.push(u, Math.min(0.995, Math.max(0.005, (H.y1 - y) / h)) * 164/332); } });
  for (let j = 0; j < prof.length - 1; j++) for (let s = 0; s < S; s++) { const a = j * cols + s, b2 = a + 1, c = a + cols, d = c + 1; g.i.push(a, c, d, a, d, b2); }
  return g;
}
function nativeHead(){const g=roundHeadGeo({y0:4,y1:5.25,r:.625}),o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(g.p,3));o.setAttribute('normal',new T.Float32BufferAttribute(g.n,3));o.setAttribute('uv',new T.Float32BufferAttribute(g.t.map((v,i)=>i%2?1-v:v),2));o.setIndex(g.i);return o}
const faceCache=new Map();
async function faceAtlas(row){
 const list=Object.values(await faces),name=list[seedNumber(row.key+'|'+row.slot)%list.length];if(faceCache.has(name))return faceCache.get(name);
 // Same source PNG and chroma-separation as the existing Avatar Maker portrait().
 // No generated faces or hair. Recolor only skin, leaving the authored line art intact.
 const job=(async()=>{const response=await fetch(BASE+'illustrated/'+name+'.png');if(!response.ok)throw Error('Original illustrated face unavailable');const bmp=await createImageBitmap(await response.blob());
  const source=canvas(512,332),x=source.getContext('2d',{willReadFrequently:true});x.drawImage(bmp,0,0);bmp.close();const bg=x.getImageData(0,0,1,1).data,pic=x.getImageData(160,-20,192,192),p=pic.data;
  for(let k=0;k<p.length;k+=4){if(!p[k+3])continue;let alpha=0;for(let c=0;c<3;c++){const diff=p[k+c]-bg[c];alpha=Math.max(alpha,Math.abs(diff)/(diff>0?255-bg[c]:bg[c]||1))}if(!alpha){p[k+3]=0;continue}for(let c=0;c<3;c++)p[k+c]=bg[c]+(p[k+c]-bg[c])/alpha;p[k+3]=Math.round(255*alpha)}
  const decal=canvas(192);decal.getContext('2d').putImageData(pic,0,0);const result=canvas(512,332),ctx=result.getContext('2d');ctx.fillStyle=GRAY;ctx.fillRect(0,0,512,332);ctx.save();ctx.beginPath();ctx.rect(0,0,512,164);ctx.clip();ctx.drawImage(decal,160,-20);ctx.restore();return result})();
 faceCache.set(name,job);job.catch(()=>faceCache.delete(name));return job
}
const defaultYaw=slot=>slot==='shirt'?-.55:.55;
let painter;
function renderGarment(c,face,slot,yaw=defaultYaw(slot),px=300,key=''){
 if(!painter){const cv=canvas(px),renderer=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;painter={cv,renderer}}
 const {renderer,cv}=painter;renderer.setSize(px,px,false);const scene=new T.Scene(),cam=new T.OrthographicCamera(-2.95,2.95,2.95,-2.95,.1,70);
 // Source classic UV atlas, composited over neutral gray. Only the selected garment is applied.
 const colored=canvas(W,H),ctx=colored.getContext('2d');ctx.fillStyle=GRAY;ctx.fillRect(0,0,W,H);ctx.drawImage(c,0,0);
 const map=new T.CanvasTexture(colored);map.colorSpace=T.SRGBColorSpace;const faceMap=new T.CanvasTexture(face);faceMap.colorSpace=T.SRGBColorSpace;
 const surface=new T.MeshStandardMaterial({map,roughness:1}),base=new T.MeshStandardMaterial({color:GRAY,roughness:1}),head=new T.MeshStandardMaterial({map:faceMap,roughness:1});
 scene.add(new T.HemisphereLight(0xffffff,0xa6a6a6,1.25));const light=new T.DirectionalLight(0xffffff,1.9);light.position.set(-4,6,7);scene.add(light);const fill=new T.DirectionalLight(0xffffff,.5);fill.position.set(5,3,1);scene.add(fill);
 // Exact R6 proportions from Avatar Maker PARTS (unadorned block body, no stud accessories).
 const pieces=[[torso,[2,2,1],0,3,true],[right,[1,2,1],-1.51,3,slot==='shirt'],[left,[1,2,1],1.51,3,slot==='shirt'],[right,[1,2,1],-.505,1,slot==='pants'],[left,[1,2,1],.505,1,slot==='pants']];
 const poses=[[.04,.04,0,0,-.055,.055],[.26,-.18,-.25,.24,-.13,.06],[-.18,.26,.25,-.18,-.06,.13],[.04,.20,-.13,.18,-.26,.055],[-.26,.04,.2,-.15,-.055,.25],[.17,-.22,-.2,.18,-.145,.15]];
 const pose=poses[seedNumber(key)%poses.length];for(let i=0;i<pieces.length;i++){
  const [rect,size,x,y,clothed]=pieces[i],mesh=new T.Mesh(geom(rect,size,x,y,.995),clothed?surface:base);
  if(i){const group=new T.Group(),pivot=new T.Vector3(x,y+size[1]/2-.12,0);group.position.copy(pivot);mesh.position.copy(pivot).multiplyScalar(-1);group.add(mesh);group.rotation.x=pose[i-1];if(i<3)group.rotation.z=pose[i+3];scene.add(group)}else scene.add(mesh);
 }
 scene.add(new T.Mesh(nativeHead(),head));
 const targetY=2.62;cam.position.set(Math.sin(yaw)*7,targetY+Math.tan(.14)*7,Math.cos(yaw)*7);cam.lookAt(0,targetY,0);renderer.render(scene,cam);
 const out=canvas(px);out.getContext('2d').drawImage(cv,0,0);scene.traverse(o=>o.geometry?.dispose());surface.dispose();base.dispose();head.dispose();map.dispose();faceMap.dispose();return out
}
installCatalogLicense();
async function download(row){if(!await requireCatalogLicense())return;const a=await art(row);if(!await requireCatalogLicense())return;saveBlob(a.blob,'grug-'+safe(row.title)+'-'+safe(row.key)+'-'+row.slot+'.png')}
async function detail(row){
 const {d,body}=dialog(row.title);body.innerHTML='<div class="gc-view"><canvas width="420" height="420"></canvas><small>Drag to rotate</small></div><section class="gc-info"><p></p><img class="gc-atlas" alt="Actual Roblox Classic clothing UV template"><p>585 × 559 PNG · Original transparent Roblox template. In Roblox Studio or Creator Dashboard, upload to the matching Classic Shirt or Pants type.</p><div class="gc-detail-actions"><button class="g-btn" data-reset>Reset view</button><button class="g-btn g-btn--primary" data-export>Download PNG</button></div></section>';
 $('.gc-view',body).style.setProperty('--gc-tile',row.background);text($('.gc-info p',body),row.sub+' · Seed '+row.d.seed);
 const [a,face]=await Promise.all([art(row),faceAtlas(row)]);if(!d.open)return;const cvs=$('.gc-view canvas',body),image=$('img',body),url=URL.createObjectURL(a.blob);image.src=url;
 const update=y=>{if(!d.open)return;const p=renderGarment(a.c,face,row.slot,y,420,row.key);cvs.getContext('2d').clearRect(0,0,420,420);cvs.getContext('2d').drawImage(p,0,0)};
 const o=orbit(cvs,update,defaultYaw(row.slot));o.draw();$('[data-reset]',body).onclick=o.reset;const b=$('[data-export]',body);b.onclick=async()=>{b.disabled=true;try{await download(row)}finally{b.disabled=false}};
 d.addEventListener('close',()=>{URL.revokeObjectURL(url);o.dispose()},{once:true});
}
export const clothingAPI={name:'Classic clothing',defaults:{slot:'shirt',line:'all',source:'all'},groups:[
 {key:'slot',name:'Clothing',items:[['shirt','Classic shirts'],['pants','Classic pants']]},
 {key:'line',name:'Collections',items:[['all','All collections'],['street','Streetwear','#4fd8c4'],['grug','Grug','#9be338'],['kimiland','Kimiland','#ff8fc2'],['mil','Military','#7b8551'],['med','Medieval','#d8ad54']]},
 {key:'source',name:'Browse',items:[['all','Studio + generated'],['studio','Studio designs'],['generated','Generated only']]}
 ],series,preview:async (row,state)=>{const [a,f]=await Promise.all([art(row),faceAtlas(row)]);return renderGarment(a.c,f,row.slot,defaultYaw(row.slot),state?.previewSize||300,row.key)},detail,download};
addEventListener('pagehide',()=>{enginePromise?.then(m=>m.dispose()).catch(()=>{});painter?.renderer.dispose()});
