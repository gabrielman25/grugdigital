/* Native generator adapter: exact R6 fit, materials and export coordinate
   convention from agents/accessories/gen.js and src/character/accessories.js.
   Only the selected item is built. No image/model library, hidden editor or paid pack. */
import {canvas,png,seedNumber} from '/static/grug/generated-catalog.mjs';
import {Hair,HairGen,HairMesh} from '/avatar-maker/engines/hair.mjs';
import {Kit3D} from '/avatar-maker/engines/kit.mjs';
import {Model} from '/avatar-maker/creator/binary.mjs';
import {piece,portrait,loaded,illustrated,resolvePiece} from '/avatar-maker/creator/studio.mjs';
export {Hair,Kit3D,resolvePiece};
const BASE='/character/acc/',K=22,KH=16.5,Y0=149.4,HC=[0,4.625,0],EYE_Y=4.8,HS=1,HR=.625;
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(Error('Could not load '+src));document.head.append(s)});
let GE,J,R,scene,dummy,stand,headGeo,readyPromise;
export const ready=()=>readyPromise??=(async()=>{window.GRUG_ASSETS=BASE;await script(BASE+'three.min.js');if(THREE.ColorManagement)THREE.ColorManagement.enabled=false;await script(BASE+'patterns.js');await script(BASE+'eyewear.js');await script(BASE+'jewelry.js');GE=window.GrugEyewear;J=window.GrugJewelry;await J.ready();R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setClearColor(0,0);R.setSize(300,300,false);scene=new THREE.Scene();scene.add(new THREE.AmbientLight(0xffffff,1.65));const sun=new THREE.DirectionalLight(0xffffff,1.5);sun.position.set(-.5,.9,1);scene.add(sun);buildDummy();buildStand();return true})().catch(e=>{readyPromise=null;throw e});
const CAM={eyewear:[4.60,1.18,-.5],earrings:[4.42,.79,-1.05],sound:[4.78,1.36,-.6],necklaces:[3.85,1.12,-.30],purses:[2.65,2.35,.40],back:[2.9,2.85,Math.PI-.6],hair:[4.6,1.7,-.48],fringe:[4.6,1.55,-.48],extras:[4.65,1.78,-.70],faces:[4.62,.98,-.18],tops:[2.62,3.04,-.55],bottoms:[2.62,3.04,.55]};
export const groups=[['eyewear','Glasses & goggles'],['earrings','Earrings'],['necklaces','Necklaces'],['sound','Headphones'],['purses','Bags'],['back','Swords'],['hair','Hair styles'],['fringe','Hair fringes'],['extras','Hair extras'],['faces','Illustrated faces'],['tops','3D tops'],['bottoms','3D bottoms']];
export const nameOfKind=Object.fromEntries(groups);
const GEAR=new Set(groups.slice(0,6).map(a=>a[0])),HAIRS=new Set(['hair','fringe','extras']);
const pngBytes=async c=>new Uint8Array(await (await png(c)).arrayBuffer());
function roundBox(w, h, d, r, n) {   // a box with rounded edges, as points and corners
  const g = new THREE.BoxGeometry(w, h, d, n, n, n), p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3(), hx = w/2 - r, hy = h/2 - r, hz = d/2 - r;
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.set(Math.max(-hx, Math.min(hx, v.x)), Math.max(-hy, Math.min(hy, v.y)), Math.max(-hz, Math.min(hz, v.z))); v.sub(c); if (v.lengthSq() > 1e-9) v.setLength(r); v.add(c); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return g;
}
const PARTS = [[-1, 2, -.5, 1, 4, .5], [1, 2, -.5, 2, 4, .5], [-2, 2, -.5, -1, 4, .5], [-1, 0, -.5, 0, 2, .5], [0, 0, -.5, 1, 2, .5]];   // torso, arms, legs

function buildDummy() {
  dummy = new THREE.Group(); const mat = new THREE.MeshLambertMaterial({ color: 0x777777 });
  { const b = .2, prof = [[0, 4]], arc = (cx, cy, a0, a1) => { for (let k = 0; k <= 6; k++) { const a = a0 + (a1 - a0)*k/6; prof.push([cx + Math.cos(a)*b, cy + Math.sin(a)*b]); } };
    arc(HR - b, 4 + b, -Math.PI/2, 0); arc(HR - b, 5.25 - b, 0, Math.PI/2); prof.push([0, 5.25]);   // a cylinder with its top and bottom edges rounded
    headGeo = new THREE.LatheGeometry(prof.map(p => new THREE.Vector2(p[0], p[1])), 40); headGeo.computeVertexNormals(); }
  const head = new THREE.Mesh(headGeo, mat); head.position.y = 4; head.scale.setScalar(HS); head.geometry = headGeo.clone().translate(0, -4, 0); dummy.add(head);
  for (const [x0, y0, z0, x1, y1, z1] of PARTS) { const m = new THREE.Mesh(roundBox(x1 - x0 - .02, y1 - y0 - .02, z1 - z0, .06, 3), mat); m.position.set((x0 + x1)/2, (y0 + y1)/2, (z0 + z1)/2); dummy.add(m); }
  scene.add(dummy);
}
// front and back surfaces of the body over a grid (the old avatar's world, cm): see field() in src/character/accessories.js
function field() {   // a blocky torso: 2 studs wide and 1 deep, flat front and back; above its top the same surfaces carry on up
  const in_ = x => Math.abs(x) <= K + .01, F = { front: x => in_(x) ? .5*K : 0, back: x => in_(x) ? -.5*K : 0, halfW: () => K, neckY: Y0 + .7, zc: 0, hz: 11.4 };
  return F;
}
function buildStand() {
  const hg = new THREE.Group(), root = new THREE.Group(); root.add(hg);
  hg.position.set(0, Y0 + (HC[1] - 4)*HS*K, 0); hg.scale.setScalar(HS*K/KH);
  const g = headGeo.clone().translate(-HC[0], -HC[1], -HC[2]).scale(KH, KH, KH), head = new THREE.Mesh(g, new THREE.MeshBasicMaterial()); head.name = 'head'; hg.add(head);
  const earY = (-.625 + 1.25*.38)*KH, sideX = HR*KH;
  for (const sx of [1, -1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(1, 5, 2.4), new THREE.MeshBasicMaterial()); e.name = 'ear'; e.position.set(sx*(sideX + .1), earY, -.6); hg.add(e); }
  const face = new THREE.Mesh(new THREE.BoxGeometry(2, 10, 1), new THREE.MeshBasicMaterial()); face.name = 'face'; face.visible = false; face.position.set(0, (EYE_Y - HC[1])*KH + .6, 0); hg.add(face);
  root.updateMatrixWorld(true);
  const sandy = { object3d: root, n3: { headGroup: hg, headMesh: head, faceMesh: face, hairMesh: null }, __jfield: field(), __ruffle: null };
  const hm = GE.headModel(sandy); hm.skin = hm; stand = { sandy, hm };
}

const STARTERS = [
  ['Classic glasses', { shape: 'rect', build: 0.3, bridgeH: 0.48, frame: '#16161a', finish: 'gloss', tint: '#e8f2ff', dark: 0.06, lensW: 7.0, lensH: 5.4, round: 0.45 }],
  ['Aviator goggles', { shape: 'round', build: 0.85, finish: 'gloss', frame: '#2b2b30', rimT: 0.85, lensW: 6.6, lensH: 7.1, strap: '#6b4428', tint: '#ffb347', dark: 0.45, tilt: 0.5 }],
  ['Ski goggles', { shape: 'visor', build: 0.9, frame: '#f4f4f2', finish: 'gloss', rimT: 0.9, wrap: 0.7, lensW: 8.1, lensH: 6.6, strap: '#d62f2f', strapPattern: 'stripes', strap2: '#f4f4f2', tint: '#ffb347', dark: 0.8, mirror: 0.85, env: 'sunset' }],
  ['Bold shades', { shape: 'trap', build: 0.5, taper: 0.5, frame: '#16161a', finish: 'gloss', tint: '#2e3136', dark: 0.9, glare: 0.6 }],
  ['Wire rounds', { shape: 'round', build: 0.03, finish: 'metal', frame: '#d4af37', rimT: 0.14, lensW: 6.4, lensH: 6.8, pads: true, tint: '#f2f6f8', dark: 0.05 }],
  ['Steampunk', { shape: 'octa', build: 0.82, finish: 'metal', frame: '#9c6b30', rimT: 0.9, round: 0.2, lensW: 6.4, lensH: 7.1, strap: '#4a2c1a', gasket: '#2a160c', tint: '#e89a2c', dark: 0.6, tilt: 0.9 }],
  ['Swim goggles', { shape: 'oval', build: 0.7, finish: 'crystal', frame: '#4fd8e0', rimT: 0.6, lensW: 6.0, lensH: 4.9, gap: 1.2, strap: '#2b62d9', gasket: '#4fd8e0', tint: '#2b62d9', dark: 0.5, mirror: 0.7, env: 'rainbow' }],
  ['Aviator shades', { shape: 'aviator', build: 0.04, finish: 'metal', frame: '#d4af37', rimT: 0.16, bridge: 'double', pads: true, lensW: 7.6, lensH: 7.1, tint: '#3f5a3a', dark: 0.8, mirror: 0.85, env: 'sunset' }],
  ['Party hearts', { shape: 'heart', build: 0.4, frame: '#ff6fb0', finish: 'gloss', rimT: 0.42, lensW: 7.4, lensH: 7.3, tint: '#ff6fb0', dark: 0.62 }],
  ['Kitty shades', { shape: 'cat', build: 0.34, frame: '#1d1d22', finish: 'gloss', rimT: 0.42, lensW: 7.4, lensH: 6.9, tint: '#ff8fc2', dark: 0.6 }],
  ['Sport visor', { shape: 'visor', build: 0.3, wrap: 0.85, lift: 0.4, frame: '#16161a', finish: 'matte', lensW: 7.8, lensH: 5.6, tint: '#2b5fae', dark: 0.8, mirror: 0.9, env: 'ocean' }],
  ['Rose-tinted', { shape: 'hex', build: 0.06, finish: 'metal', frame: '#e0a68f', rimT: 0.16, round: 0.4, lensW: 6.8, lensH: 6.3, pads: true, tint: '#ff7aa8', dark: 0.38, grad: 0.35, tint2: '#ff4f8b' }],
  ['Cat-eye shades', { shape: 'cateye', build: 0.45, lift: 0.5, frame: '#d62f2f', finish: 'gloss', tint: '#3a3d42', dark: 0.82, grad: 0.7, tint2: '#3a3d42' }],
  ['Browline', { shape: 'rect', rim: 'half', build: 0.4, frame: '#16161a', finish: 'matte', lensW: 7.0, lensH: 5.6, tint: '#e8f2ff', dark: 0.06 }],
  ['Bifocal readers', { shape: 'rect', build: 0.22, frame: '#6b4428', pattern: 'tortoise', frame2: '#c98a2b', tint: '#eef5e6', dark: 0.05, bifocal: 'moon', lensH: 5.9 }],
];
export async function describe(kind,seed,n){
 await ready();let design,name,sub=nameOfKind[kind];
 if(GEAR.has(kind)){
  if(kind==='eyewear'){const starter=n<STARTERS.length?STARTERS[n]:null;design=GE.validate(starter?starter[1]:GE.random(seed)).d;name=starter?starter[0]:GE.nameFor(design,seed);sub=GE.classify(design)==='shades'?'Sunglasses':label(GE.classify(design))}
  else{const d=J.random(kind,seed);design=J.validate(kind,d.d||d,(d.d||d).brand).d;name=J.nameFor(kind,design,seed)}
 }else if(HAIRS.has(kind)){
  design=Hair.fresh();const rnd=seedNumber(seed);if(kind==='hair'){if(n<Hair.STYLES.length){Hair.pickStyle(design,n);name=Hair.STYLES[n].name}else{Hair.random(design,null,rnd);name=(Hair.STYLES[design.style]?.name||'Custom hair')+' · Mix '+(n-Hair.STYLES.length+1)}}
  else if(kind==='fringe'){Hair.pickStyle(design,Math.max(0,Hair.STYLES.findIndex(s=>s.name==='Long & straight')));const at=n%Hair.FRINGES.length;Hair.pickFringe(design,at);name=Hair.FRINGES[at].name+' fringe'}
  else{Hair.pickStyle(design,Math.max(0,Hair.STYLES.findIndex(s=>s.name==='Buzz')));const ex=Hair.EXTRAS[n%Hair.EXTRAS.length];if(!Hair.has(design.spec,ex.id))Hair.toggleExtra(design,ex.id);name=ex.name}
  design.spec.on=true;design.color=Hair.COLORS[rnd%Hair.COLORS.length];design.color2=Hair.COLORS[(rnd>>>8)%Hair.COLORS.length];design.where=kind==='hair'&&n<Hair.STYLES.length?'none':Hair.WHERES[(rnd>>>16)%Hair.WHERES.length];
  sub=kind==='hair'?'Hair model':kind==='fringe'?'Complete hair with fringe':'Complete hair with extra';
 }else if(kind==='faces'){
  await loaded;const names=Object.keys(illustrated);if(n>=names.length)return null;name=names[n];design={illustrated:name};sub='Illustrated face decal';
 }else{
  const list=Kit3D.GARMENTS.filter(g=>g.kind===(kind==='tops'?'top':'bottom')),g=list[n%list.length];design={name:g.name,...(n<list.length?{i:0}:{}),p:n<list.length?structuredClone(g.base):Kit3D.randomLook(g.name,seedNumber(seed),{})};name=g.title+(n<list.length?'':' · Style '+(Math.floor(n/list.length)+1));sub=kind==='tops'?'3D top · fitted R15':'3D bottom · fitted R15';
 }
 const colors=colorFields(kind,design).map(f=>f.value),tags=kind==='eyewear'?GE.tagsFor(design):GEAR.has(kind)?J.tagsFor(kind,design):[],terms=[name,sub,kind,...tags,...colors.map(c=>colorFamily(c)),...Object.values(design).filter(v=>typeof v==='string')].join(' ').toLowerCase();
 return {kind,seed,key:kind+'-'+seed,title:name,sub,design,terms,colors,background:'#e3e4e6'};
}
// Read actual native colors, including jewelry's nested beads and charms. No decor is fabricated.
const isHex=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
const label=k=>String(k).replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_/g,' ').replace(/^./,x=>x.toUpperCase());
const colorLabels={frame:'Frame',frame2:'Frame accent',tint:'Lens tint',tint2:'Lens gradient',strap:'Strap',strap2:'Strap accent',gasket:'Gasket',metal:'Metal',cordCol:'Cord / chain',cord2:'Cord accent',colA:'Main color',colB:'Secondary color',colC:'Accent',patCol:'Pattern',t1:'Main fabric',t2:'Secondary fabric',t3:'Trim',t4:'Accent',b1:'Main fabric',b2:'Secondary fabric',s1:'Shoe main',s2:'Shoe accent',s3:'Shoe trim',color:'Hair color',color2:'Hair highlight'};
const palette=Kit3D.COLORS;
function paletteHex(k){const c=palette[k];return isHex(c)?c:Array.isArray(c)&&c.length>=3?'#'+c.slice(0,3).map(v=>Math.round(v<=1?v*255:v).toString(16).padStart(2,'0')).join(''):null}
export const colorFamily=h=>{if(!isHex(h))return '';let r=parseInt(h.slice(1,3),16)/255,g=parseInt(h.slice(3,5),16)/255,b=parseInt(h.slice(5,7),16)/255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;if(max<.21)return 'black';if(min>.8)return 'white';if(d<.105)return 'gray';let hue=(max===r?(g-b)/d:max===g?(b-r)/d+2:(r-g)/d+4)*60;if(hue<0)hue+=360;return hue<16||hue>=345?'red':hue<46?(max<.62?'brown':'orange'):hue<70?'yellow':hue<165?'green':hue<205?'teal':hue<260?'blue':hue<305?'purple':'pink'};
export function colorFields(kind,d){
 if(kind==='faces')return [];
 if(kind==='eyewear'){const keys=['frame','tint'];if(d.pattern!=='solid')keys.push('frame2');if(d.build>=.66){keys.push('strap','gasket');if(d.strapPattern!=='plain')keys.push('strap2')}if(d.grad>0)keys.push('tint2');if(isHex(d.tintB))keys.push('tintB');if(d.logo!=='none')keys.push('logoColor');return keys.filter(k=>isHex(d[k])).map(k=>({path:[k],label:colorLabels[k]||label(k),value:d[k]}))}
 if(HAIRS.has(kind))return ['color','color2'].map(k=>({path:[k],label:colorLabels[k],value:d[k]}));
 if(kind==='tops'||kind==='bottoms'){const keys=kind==='tops'?['t1','t2','t3','t4']:['b1','b2','s1','s2','s3'];return keys.map(k=>({path:['p',k],label:colorLabels[k],value:isHex(d.p[k])?d.p[k]:paletteHex(d.p[k])||'#aaaaaa'}))}
 const out=[];function walk(o,path=[]){if(!o||typeof o!=='object')return;for(const [k,v] of Object.entries(o)){const p=[...path,k];if(isHex(v)){const prefix=path.includes('seq')||path.includes('items')?`Piece ${Number(path[path.length-1])+1} · `:'';out.push({path:p,label:prefix+(colorLabels[k]||label(k)),value:v})}else if(v&&typeof v==='object')walk(v,p)}}walk(d);return out.slice(0,20)
}
export function setColor(d,path,value){const p=path.slice();const key=p.pop();let t=d;for(const k of p)t=t[k];t[key]=value;}
export function normalize(kind,d){if(kind==='eyewear')return GE.validate(d).d;if(GEAR.has(kind))return J.validate(kind,d,d.brand).d;return d}
const geometry=(p,n,uv,idx)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(uv),2));g.setIndex(new THREE.BufferAttribute(new Uint32Array(idx),1));g.computeBoundingBox();return g};
function finishItem(kind,seed,d,name,frame,g,texture,blend=false,mask=false){
 const mesh=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:texture,side:THREE.DoubleSide,transparent:blend,alphaTest:mask ? .4 : 0}));mesh.name=name;return {kind,seed,d,name,frame,mesh,canvas:texture.userData.canvas||texture.image,blend,mask,tris:g.index.count/3};
}
async function builtGear(kind,seed,d,name){
 let b;if(kind==='eyewear')b=GE.build(d,stand.hm,{seed});else{J.init({sandy:stand.sandy,hm:stand.hm,env:null});b=J.build(kind,d)}
 const frame=kind==='eyewear'||b.frame==='head'?'head':'body',grp=GE.bakeSingle(b.root,1024),src=grp.children.find(o=>o.isMesh);if(!src)throw Error('Native generator returned no mesh');const g=src.geometry,P=g.attributes.position;
 for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);if(frame==='head'){x=(HC[0]+x/KH)*HS;y=4+(HC[1]+y/KH-4)*HS;z=(HC[2]+z/KH)*HS}else{x/=K;y=4+(y-Y0)/K;z/=K}P.setXYZ(i,x,y,z)}P.needsUpdate=true;g.computeBoundingBox();const m=src.material,it=finishItem(kind,seed,d,name,frame,g,m.map,!!m.transparent,m.alphaTest>0);m.dispose();try{b.dispose&&b.dispose()}catch{}return it
}
function builtHair(kind,seed,d,name){const h=HairMesh.data(d,HairGen.LADDER[1]),c=HairMesh.picture(h.color,h.color2),t=new THREE.CanvasTexture(c);t.userData.canvas=c;const g=geometry(h.p,h.n,h.uv,h.i);return finishItem(kind,seed,d,name,'head',g,t)}
export function recolorHair(it,d){const L=Hair.layer(d)[0],c=HairMesh.picture(d.color,L?L.color:d.color);it.mesh.material.map.image=c;it.mesh.material.map.userData.canvas=c;it.mesh.material.map.needsUpdate=true;it.canvas=c;it.d=structuredClone(d);return it}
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
function faceHeadGeometry(){const o=roundHeadGeo({y0:4,y1:5.25,r:.625});return geometry(o.p,o.n,o.t.map((v,i)=>i%2?1-v:v),o.i)}
async function faceItem(kind,seed,d,name){const face=await portrait(d.illustrated,1024),c=canvas(512,332),ctx=c.getContext('2d');ctx.fillStyle='#777777';ctx.fillRect(0,0,512,332);ctx.save();ctx.beginPath();ctx.rect(0,0,512,164);ctx.clip();ctx.drawImage(face,160,-20,192,192);ctx.restore();const t=new THREE.CanvasTexture(c);t.userData.canvas=c;const it=finishItem(kind,seed,d,name,'head',faceHeadGeometry(),t);it.decal=face;return it}
async function texture(bytes){const bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'})),c=canvas(bitmap.width,bitmap.height);c.getContext('2d').drawImage(bitmap,0,0);bitmap.close();const t=new THREE.CanvasTexture(c);t.flipY=false;t.userData.canvas=c;return t}
async function fittedWear(kind,seed,d,name){const part=await piece(d,512),m=new Model(part.model),g=m.geometry(0),p=Float32Array.from(g.p,(v,i)=>i%3===1?v+3:v),geo=geometry(p,g.n,g.uv,g.idx),map=await texture(part.tex.color),it=finishItem(kind,seed,d,name,'body',geo,map);it.part=part;return it}
export async function buildItem(row,d=row.design){await ready();const k=row.kind,design=normalize(k,structuredClone(d));if(GEAR.has(k))return builtGear(k,row.seed,design,row.title);if(HAIRS.has(k))return builtHair(k,row.seed,design,row.title);if(k==='faces')return faceItem(k,row.seed,design,row.title);return fittedWear(k,row.seed,design,row.title)}
export function drop(it){if(!it)return;it.mesh.geometry.dispose();it.mesh.material.map?.dispose();it.mesh.material.dispose()}
// Keep the native pose around actual joints, never distort the worn item.
function pose(it){const p=[[.04,.04,0,0,.05,-.05],[.19,-.17,-.17,.17,.06,-.13],[-.18,.19,.16,-.19,.15,-.06],[.04,.18,-.1,.15,.06,-.23],[-.19,.04,.16,-.12,.23,-.055]];const r=p[seedNumber(it.seed)%p.length];for(let i=0;i<dummy.children.length;i++){const m=dummy.children[i];if(i===0){m.visible=it.kind!=='faces';continue}const box=PARTS[i-1],[x0,y0,z0,x1,y1,z1]=box,home=new THREE.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),pivot=new THREE.Vector3(home.x,y1-.1,home.z);m.position.copy(home);m.rotation.set(0,0,0);m.visible=true;if(i===1)continue;const covered=it.kind==='tops'&&i<=3||it.kind==='bottoms'&&i>=4;if(!covered){const a=r[i-2],z=i<4?r[i+2]:0;m.rotation.set(a,0,z);m.position.copy(home.sub(pivot).applyEuler(m.rotation).add(pivot))}}}
export function defaultYaw(kind){return CAM[kind][2]}
export function render(it,{yaw=defaultYaw(it.kind),px=300,full=false}={}){
 let [ly,half]=full?[2.62,3.05]:CAM[it.kind],tx=0;const bounds=it.mesh.geometry.boundingBox;if(!full&&bounds){if(it.kind==='earrings'){tx=.59;ly=(bounds.min.y+bounds.max.y)/2;half=Math.max(.38,Math.min(.8,(bounds.max.y-bounds.min.y)*.82+.17))}else if(it.kind==='necklaces'){ly=(bounds.min.y+bounds.max.y)/2;half=Math.max(.82,(bounds.max.x-bounds.min.x)*.68,(bounds.max.y-bounds.min.y)*.8)}}const cam=new THREE.OrthographicCamera(-half,half,half,-half,.1,60);R.setSize(px,px,false);pose(it);scene.add(it.mesh);cam.position.set(tx+Math.sin(-yaw)*20,ly+2.9,Math.cos(yaw)*20);cam.lookAt(tx,ly,0);R.render(scene,cam);scene.remove(it.mesh);const c=canvas(px);c.getContext('2d').drawImage(R.domElement,0,0);return c
}
export function isHair(kind){return HAIRS.has(kind)}
export function isWear(kind){return kind==='tops'||kind==='bottoms'}
// The native standalone exporter below writes the fitted mesh in Roblox studs,
// about HumanoidRootPart, facing -Z. Preserve the exact painted texture and UVs.
export async function fittedGLB(it) {
  const g = it.mesh.geometry, P0 = g.attributes.position.array, N0 = g.attributes.normal.array, U0 = g.attributes.uv.array, n = P0.length/3, P = new Float32Array(n*3), N = new Float32Array(n*3), U = new Float32Array(n*2), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) { const q = [-P0[i*3], P0[i*3 + 1] - 3, -P0[i*3 + 2]]; P.set(q, i*3); N.set([-N0[i*3], N0[i*3 + 1], -N0[i*3 + 2]], i*3); U[i*2] = U0[i*2]; U[i*2 + 1] = 1 - U0[i*2 + 1]; for (let c = 0; c < 3; c++) { lo[c] = Math.min(lo[c], q[c]); hi[c] = Math.max(hi[c], q[c]); } }
  const I = Uint32Array.from(g.index.array), png = await pngBytes(it.canvas), chunks = [], views = []; let len = 0;
  const view = (a, target) => { const b = new Uint8Array(a.buffer, a.byteOffset, a.byteLength), pad = (4 - len % 4) % 4; if (pad) { chunks.push(new Uint8Array(pad)); len += pad; } views.push(Object.assign({ buffer: 0, byteOffset: len, byteLength: b.byteLength }, target ? { target } : {})); chunks.push(b); len += b.byteLength; return views.length - 1; };
  const j = { asset: { version: '2.0', generator: 'Grug Accessory Generator' , extras: { units: '1 unit = 1 stud. Placed for a classic Roblox R6 character (cylinder head 1.25 studs across): the origin is its HumanoidRootPart (3 studs up), it faces -Z.', wornOn: it.frame === 'head' ? 'Head' : 'Torso', kind: it.kind } },
    scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: it.name, mesh: 0 }],
    meshes: [{ name: it.name, primitives: [{ attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 }] }],
    accessors: [{ bufferView: view(P, 34962), componentType: 5126, count: n, type: 'VEC3', min: lo, max: hi }, { bufferView: view(N, 34962), componentType: 5126, count: n, type: 'VEC3' }, { bufferView: view(U, 34962), componentType: 5126, count: n, type: 'VEC2' }, { bufferView: view(I, 34963), componentType: 5125, count: I.length, type: 'SCALAR' }],
    images: [{ bufferView: view(png), mimeType: 'image/png' }], samplers: [{ magFilter: 9729, minFilter: 9729, wrapS: 33071, wrapT: 33071 }], textures: [{ source: 0, sampler: 0 }],
    materials: [Object.assign({ name: it.name, doubleSided: true, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: .6 } }, it.blend ? { alphaMode: 'BLEND' } : it.mask ? { alphaMode: 'MASK', alphaCutoff: .4 } : {})],
    bufferViews: views, buffers: [{ byteLength: len }] };
  const js = new TextEncoder().encode(JSON.stringify(j)), jp = (4 - js.length % 4) % 4, bp = (4 - len % 4) % 4, total = 28 + js.length + jp + len + bp, out = new Uint8Array(total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546C67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true); dv.setUint32(12, js.length + jp, true); dv.setUint32(16, 0x4E4F534A, true); out.set(js, 20); out.fill(32, 20 + js.length, 20 + js.length + jp);
  let o = 20 + js.length + jp; dv.setUint32(o, len + bp, true); dv.setUint32(o + 4, 0x004E4942, true); o += 8; for (const c of chunks) { out.set(c, o); o += c.byteLength; } return out;
}


export async function modelFile(it,format='glb'){
 if(it.kind==='faces')return {blob:await png(it.decal),ext:'png'};
 if(it.part){const part=await piece(it.d,1024),m=new Model(part.model),j=m.j;j.materials=[];j.images=[];j.textures=[];j.samplers=[];j.meshes[0].primitives[0].material=m.material(it.name,part.tex);j.asset.extras={...(j.asset.extras||{}),fittedRig:'R15',kind:it.kind};return {blob:new Blob([m.finish()],{type:'model/gltf-binary'}),ext:'glb'}}
 return {blob:new Blob([await fittedGLB(it)],{type:'model/gltf-binary'}),ext:'glb'};
}
export function dispose(){R?.dispose()}
