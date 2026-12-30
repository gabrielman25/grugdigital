import { $,canvas,dialog,formField,freshSeed,orbit,png,safe,saveBlob,seedNumber } from '/static/grug/generated-catalog.mjs';
import { portraits } from './face-ids.mjs';
import { drawHead,headLUT } from './face-head.mjs';
import { loadSketches,sketchCanvas,sketchFace,sketchNames,totalSketches } from '/avatar-maker/creator/sketch-face.mjs';

const skin='#f3c49a', pack='https://polysw.itch.io/face-maker-for-roblox';
const portraitById=new Map(portraits.map(p=>[p.decal,p]));
const groups={'Varied Anime':'anime','Female':'female','Male':'male','Original':'original'};
const target=(r)=>portraitById.get(r.faceID);
const lookup=new Map();
const tone=['#ffdec3',skin,'#d79062','#a4603d','#643c31','#efc232'];
const title=s=>s[0].toUpperCase()+s.slice(1);
const labels={eye:'eyes',brow:'brows',mouth:'mouths'};
const query=s=>s.toLowerCase().trim().split(/\s+/).filter(Boolean);
const matches=(words,value)=>words.every(w=>value.includes(w));
const sketchRow=n=>{
 const design=sketchFace(n),key='sketch-'+design.seed;
 const [eye,brow,mouth]=Object.entries(labels).map(([k,g])=>sketchNames[g][design.preset[k].i]);
 return {key,kind:'faces',faceSource:'sketch',title:title(eye),sub:'Sketch · Free PNG',design,seed:design.seed,
  terms:['sketch mix hand drawn doodle custom illustrated face free png',eye,brow,mouth].join(' ').toLowerCase(),colors:[],background:'#e8e5f0'};
};
function idRow(p){
 return {key:'portrait-'+p.decal,kind:'faces',faceSource:'published',faceID:p.decal,seed:p.decal,
  title:p.name,sub:p.group+' · Free IDs',colors:[],background:'#e3e8ed',
  terms:[p.texture,p.decal,p.name,p.group,'roblox id texture decal illustrated face'].join(' ').toLowerCase()};
}
// Published portraits and user-drawn mixes use separate, noninterchangeable recipe types.
// The old whole Avatar Maker portraits keep their original licensed download path.
export function series(state,legacy){
 const words=query(state.q||''),group=state.collection||'all',full=state.ids==='0';
 const terms=['sketch mix hand drawn doodle custom illustrated face free png',...Object.values(sketchNames).flat()].join(' ').toLowerCase();
 const mixes=full&&(group==='all'||group==='sketch')&&matches(words,terms);
 const existing=full&&(group==='all'||group==='studio');
 const fixed=portraits.filter(p=>group==='all'||groups[p.group]===group).map(idRow).filter(r=>matches(words,r.terms));
 const catalog=[],start=seedNumber(state.seed)%totalSketches;
 let pruned=0;
 let published=0,hand=0,old=0,turn=0,oldSeries,oldDone=!existing,done=false;
 // 2719 is coprime to 45 × 18 × 12, so a roll never repeats within the deck.
 const nextSketch=()=>{
  while(hand<totalSketches){
   const r=sketchRow((start+2719*hand++)%totalSketches);
   if(matches(words,r.terms))return r;
  }
 };
 const order=full?['sketch','published','studio','published']:['published'];
 let chain=Promise.resolve();
 async function fetchRow(i){
  while(catalog.length<=i&&!done){
   if((!mixes||hand>=totalSketches)&&published>=fixed.length&&oldDone){done=true;break}
   const k=order[turn++%order.length];let r;
   if(k==='published'&&published<fixed.length)r=fixed[published++];
   if(k==='sketch'&&mixes&&hand<totalSketches)r=nextSketch();
   if(k==='studio'&&!oldDone){
    oldSeries??=await legacy();
    r=await oldSeries.item(old++);if(!r)oldDone=true;
   }
   if(r){r.index=catalog.length;catalog.push(r)}
  }
  return catalog[i]||null;
 }
 return {get length(){return done?catalog.length:undefined},prune(i){while(pruned<Math.min(i,catalog.length))delete catalog[pruned++]},item(i){return chain=chain.catch(()=>{}).then(()=>fetchRow(i))}};
}
function head(face,n,yaw=0,color=skin,out=canvas(n)){
 if(!lookup.has(n))lookup.set(n,headLUT(n,{room:1.22}));
 const rgba=drawHead(lookup.get(n),face,color,yaw);
 out.getContext('2d').putImageData(new ImageData(rgba,n,n),0,0);
 return out;
}
function pixels(image,size){
 const c=canvas(size),ctx=c.getContext('2d');ctx.imageSmoothingQuality='high';
 ctx.drawImage(image,0,0,size,size);return {size,data:ctx.getImageData(0,0,size,size).data};
}
async function facePicture(p){
 const im=new Image();im.src=p.src;await im.decode();return pixels(im,im.naturalWidth);
}
export async function preview(row,state){
 const p=target(row);
 let face;
 if(p)face=await facePicture(p);
 else{await loadSketches();face=pixels(sketchCanvas(row.design,384),384)}
 return head(face,state?.previewSize?420:256,-.06);
}
export function cardActions(c,row){
 if(!target(row))return;
 c.dataset.portrait='true';
 const p=target(row);
 for(const [key,label,cls] of [['texture','Texture ID','.gc-download'],['decal','Decal ID','.gc-open']]){
  const b=$(cls,c);b.textContent=label;b.title='Copy '+label+' · '+p[key];
  b.setAttribute('aria-label','Copy '+row.title+' '+label+' '+p[key]);
  b.onclick=()=>copyID(b,p[key],label);
 }
}
async function copyID(btn,id,label){
 let done=false;clearTimeout(btn._timer);
 try{await navigator.clipboard.writeText(id);done=true}catch{}
 if(!done){
  const i=document.createElement('input');i.value=id;i.readOnly=true;i.setAttribute('aria-label','Roblox ID');
  i.className='ff-manual';btn.after(i);i.focus();i.select();
  try{done=document.execCommand('copy')}catch{}
  if(done){i.remove();btn.focus({preventScroll:true})}
  else{i.onblur=()=>i.remove()}
 }
 btn.textContent=done?'Copied!':'Select ID';
 btn.setAttribute('aria-live','polite');
 btn._timer=setTimeout(()=>{btn.textContent=label},1650);
}
export async function download(row){
 if(target(row))return detail(row);
 await loadSketches();
 return saveBlob(await png(sketchCanvas(row.design)),'grug-'+safe(row.key)+'.png');
}
let rig;
export async function tryR6(index=0){
 const panel=$('#ffR6'),host=$('#r6-try');
 if(!panel.open)panel.showModal();
 try{
  rig??=new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src='/roblox-faces/r6-showcase.js';s.onload=resolve;s.onerror=()=>{rig=null;s.remove();reject(Error('R6 could not load.'))};document.body.append(s);
  });
  await rig;
  host.shadowRoot.querySelectorAll('#tiles button')[index]?.click();
  $('#ffLoading').hidden=true;
 }catch{$('#ffLoading').textContent='R6 is unavailable. You can still preview and copy IDs in the catalog.'}
}
export async function detail(row){
 const p=target(row);if(!p)await loadSketches();
 const face=p?await facePicture(p):null;
 const {d,body}=dialog(p?p.name:'Mix a face');
 d.classList.add('ff-details');
 body.innerHTML='<section class="ff-stage"><canvas width="420" height="420"></canvas><small>Drag to rotate · Arrow keys</small><div class="ff-tones" role="group" aria-label="Preview skin tone"></div></section><section class="ff-form"></section>';
 const c=$('canvas',body),form=$('.ff-form',body);
 let custom=structuredClone(row.design),current=face,shade=skin,flat=null,angle=-.06,edit=0;
 const draw=y=>{angle=y;if(current)head(current,420,y,shade,c)};
 const swivel=orbit(c,draw,angle);
 d.addEventListener('close',()=>swivel.dispose(),{once:true});
 for(const col of tone){
  const b=document.createElement('button');b.type='button';b.style.setProperty('--tone',col);
  b.setAttribute('aria-label','Preview skin tone '+col);b.setAttribute('aria-pressed',String(shade===col));
  b.onclick=()=>{shade=col;for(const a of $('.ff-tones',body).children)a.setAttribute('aria-pressed',String(a===b));draw(angle)};
  $('.ff-tones',body).append(b);
 }
 if(p){
  form.innerHTML='<p class="ff-intro">Free to use in Roblox. Copy the texture ID for an image, or the decal ID when a decal is required.</p>';
  for(const [key,label] of [['texture','Copy texture ID'],['decal','Copy decal ID']]){
   const line=document.createElement('div');line.className='ff-line';
   const code=document.createElement('code');code.textContent=p[key];
   const btn=document.createElement('button');btn.type='button';btn.className='g-btn g-btn--primary';btn.textContent=label;
   btn.onclick=()=>copyID(btn,p[key],label);line.append(code,btn);form.append(line);
  }
  if(p.group==='Varied Anime'){
   const b=document.createElement('button');b.type='button';b.className='g-btn ff-rig';b.textContent='Try on R6';b.onclick=()=>tryR6(portraits.indexOf(p));form.append(b);
  }
  const store=document.createElement('a');store.className='ff-store';store.href='https://create.roblox.com/store/asset/'+p.decal;store.rel='noopener noreferrer';store.target='_blank';store.textContent='View on Roblox';form.append(store);
  if(p.group!=='Original'){
   const a=document.createElement('a');a.className='ff-pack';a.href=pack;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Optional $1 pack · 36 original 1024 × 1024 PNGs';form.append(a);
  }
  draw(angle);return;
 }
 form.innerHTML='<p class="ff-intro">Mix hand-drawn pieces. Your free transparent PNG has no Roblox ID until you upload it.</p><div class="ff-selects"></div><div class="ff-buttons"><button class="g-btn" data-undo disabled>Undo</button><button class="g-btn" data-roll>Randomize</button><button class="g-btn g-btn--primary" data-png>Save PNG</button></div><div class="ff-local"><button class="g-btn" data-file>Use my image</button><input hidden type="file" accept="image/png,image/webp"><small>PNG or WebP · Stays on this device</small></div><span class="ff-alert" role="status"></span>';
 const fields={},history=[],undo=$('[data-undo]',form);
 function remember(){
  history.push({custom:structuredClone(custom),flat});
  if(history.length>20)history.shift();undo.disabled=false;
 }
 function repaint(){
  for(const [k,s] of Object.entries(fields))s.value=String(custom.preset[k].i);
  const source=flat||sketchCanvas(custom,512);
  current=pixels(source,512);draw(angle);
  $('.ff-selects',form).hidden=!!flat;
  $('.ff-alert',form).textContent=flat?'Previewing your image. Randomize returns to sketches.':'';
 }
 for(const [k,g] of Object.entries(labels)){
  const s=formField($('.ff-selects',form),title(g==='mouths'?'mouth':g),sketchNames[g].map((name,i)=>[String(i),title(name)]),String(custom.preset[k].i));fields[k]=s;
  s.onchange=()=>{++edit;remember();custom.preset[k].i=Number(s.value);repaint()};
 }
 $('[data-roll]',form).onclick=()=>{++edit;remember();custom=sketchFace((custom.seed+1+Number(freshSeed())%(totalSketches-1))%totalSketches);flat=null;repaint()};
 undo.onclick=()=>{++edit;({custom,flat}=history.pop());undo.disabled=!history.length;repaint()};
 $('[data-png]',form).onclick=async()=>saveBlob(await png(flat||sketchCanvas(custom,1024)),'grug-custom-face.png');
 const local=$('input[type=file]',form);
 $('[data-file]',form).onclick=()=>local.click();
 local.onchange=async()=>{
  const [file]=local.files;local.value='';if(!file)return;const id=++edit;
  try{
   if(!['image/png','image/webp'].includes(file.type)||file.size>16*1024*1024)throw Error();
   const image=await createImageBitmap(file);
   try{
    if(!d.open||edit!==id)return;
    remember();flat=canvas(1024);const f=1024/Math.max(image.width,image.height);
    flat.getContext('2d').drawImage(image,(1024-image.width*f)/2,(1024-image.height*f)/2,image.width*f,image.height*f);repaint();
   }finally{image.close()}
  }catch{if(edit===id)$('.ff-alert',form).textContent='Choose a PNG or WebP under 16 MB.'}
 };
 repaint();
}
export const faceAPI={series,preview,download,detail};

export const newSketch=n=>detail(sketchRow(n));
