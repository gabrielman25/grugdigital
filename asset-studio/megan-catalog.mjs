/* Native catalog extension for the browser-local Megan assistant.
   This is a deterministic intent router, not a remote language model. The
   catalog generators themselves remain lazy imports and the only export path. */
import {cleanRecipe,recipeURL} from '/static/grug/catalog-handoff.mjs';
const kinds=[
 ['faces',/\b(?:illustrated face|face decal|roblox face|face texture|drawn face)\b/,'illustrated face'],
 ['eyewear',/\b(?:eyewear|glasses|goggles|sunglasses|shades)\b/,'glasses'],
 ['earrings',/\b(?:earring|earrings)\b/,'earrings'],
 ['necklaces',/\b(?:necklace|necklaces|pendant|choker|chain necklace)\b/,'necklace'],
 ['sound',/\b(?:headphones?|earbuds?|earmuffs?|headset)\b/,'headphones'],
 ['purses',/\b(?:handbag|handbags|purse|purses|shoulder bag|backpack|satchels?|bag accessory)\b/,'bag'],
 ['back',/\b(?:back sword|hip sword|wearable sword|sword accessory)\b/,'sword accessory'],
 ['fringe',/\b(?:hair fringe|fringes?|bangs)\b/,'hair fringe'],
 ['extras',/\b(?:hair extra|hair extras|hair add-on|hair extension)\b/,'hair extra'],
 ['hair',/\b(?:hair|hairstyle|hairstyles)\b/,'hair style']
];
const garmentTop=/\b(?:shirts?|tees?|t-shirts?|hoodies?|hoodie|sweaters?|jackets?|blazers?|vests?|tops?|armor|armour|tunic)\b/;
const garmentBottom=/\b(?:pants|trousers|jeans|skirts?|shorts|joggers|bottoms?)\b/;
const colors={black:'ink',white:'white',gray:'stone',grey:'stone',red:'red',orange:'orange',yellow:'lemon',brown:'brown',green:'forest',teal:'teal',blue:'sky',purple:'lilac',pink:'pink',cream:'cream'};
const colorWords=new RegExp('\\b('+Object.keys(colors).join('|')+')\\b','i');
const clean=t=>String(t||'').toLowerCase().replace(/[×]/g,'x').replace(/[^\p{L}\p{N}#\-\s]/gu,' ').replace(/\s+/g,' ').trim();
const seed=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]);
const colorOf=t=>{const hex=t.match(/#[0-9a-f]{6}\b/i)?.[0];return hex||t.match(colorWords)?.[1]?.replace('grey','gray')||null};
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);
const identity=r=>r.key||r.seed||'';
const choiceLabel={shirt:'Classic Roblox shirt',pants:'Classic Roblox pants',tops:'fitted 3D top',bottoms:'fitted 3D bottom'};
function priorRecipe(log){const last=Array.isArray(log)?log.at(-1):null;return last?.catalog?.request||null}
export function recognize(input,log=[]){
 const t=clean(input),prior=priorRecipe(log);if(!t)return null;
 // Do not turn a scene, a full person or an existing tool request into a clothing asset.
 if(/\b(?:converter|convert my|avatar username| roblox username|cursor|proximity prompt|chat ui|inventory ui|how to|tutorial|what is|what are|why|where can)\b/.test(t))return null;
 const explicit= /\b(?:roblox|r6|r15|classic clothing|classic shirt|classic pants|kimiland|wearables?|ugc|3d clothing|3d wearable|illustrated face)\b/.test(t);
 const action=/\b(?:make|create|generate|design|give me|show me|i want|i need|find)\b/.test(t);
 const person=/\b(?:character|avatar|person|man|woman|npc|boy|girl|room|scene|shop|shopkeeper|house)\b.*\b(?:wearing|with|in a|full|holding)\b/.test(t);
 const sk=/\bskin(?:s| pack| packs)?\b/.test(t);
 if(sk&&(/\b(?:minecraft|skin pack|skins pack|x8|x16|128x128|64x64|128 x 128|64 x 64|alex|steve|fantasy skin|medieval skin|military skin)\b/.test(t)||/\b(?:skin pack|skin packs)\b/.test(t))){
   const mode=/\b(?:pack|packs|bundle|collection of skins|four skins|4 skins)\b/.test(t)?'packs':'singles';
   return {route:'skins',kind:'skin',mode,style:/\b(?:fantasy|medieval|knight|wizard)\b/.test(t)?'medieval':/\b(?:military|soldier|army)\b/.test(t)?'military':/\b(?:streetwear|street|y2k|casual|pastel)\b/.test(t)?'street':'all',size:/\b(?:128\s*x\s*128|128|x16|hd skin)\b/.test(t)?'128':'64',slim:/\b(?:slim|alex|3px arms)\b/.test(t),color:colorOf(t),q:/\b(?:winter|snow|beanie)\b/.test(t)&&mode==='packs'?'winter':/\b(?:pastel|critter|animal)\b/.test(t)&&mode==='packs'?'pastel':'',label:mode==='packs'?'4-skin Minecraft pack':'Minecraft skin'};
 }
 if(!person||/\b(?:individual|clothing|accessory|decal|wearable)\b/.test(t)){
  const found=kinds.find(([k,re])=>re.test(t));
  if(found&&(explicit||action||t.split(' ').length<=5)&&(!/\b(?:desk|table|decor|room|scene|object|prop)\b/.test(t)||explicit)){
   const [kind,,label]=found,q=kind==='eyewear'?/\bgoggles\b/.test(t)?'goggles':/\b(?:sunglasses|shades)\b/.test(t)?'sunglasses':'':kind==='hair'?/\b(?:curly|braid|braided|ponytail|bob|buns|long|short)\b/.exec(t)?.[0]||'':'';
   return {route:'wearables',kind,label,q,color:kind==='faces'?null:colorOf(t)};
  }
  if((explicit||action||t.split(' ').length<=4)&&(garmentTop.test(t)||garmentBottom.test(t))&&!/\b(?:rack|closet|store|shop|printer|hanger|model of)\b/.test(t)){
   const bottom=garmentBottom.test(t)&&(!garmentTop.test(t)||/\b(?:pants|trousers|bottoms|jeans|skirt|shorts)\b/.test(t)),three=/\b(?:3d|mesh|layered|ug[c]|fitted)\b/.test(t);
   const pair=!three&&garmentTop.test(t)&&garmentBottom.test(t)&&/\b(?:and|plus|with|matching|set)\b/.test(t),kind=three?(bottom?'bottoms':'tops'):(pair?'shirt':bottom?'pants':'shirt'),line=/\bkimiland\b/.test(t)?'kimiland':/\b(?:military|army|soldier|camo|tactical)\b/.test(t)?'mil':/\b(?:medieval|fantasy|knight|wizard|armor|armour)\b/.test(t)?'med':/\b(?:grug digital|grug clothing|grug shirt)\b/.test(t)?'grug':/\b(?:streetwear|street|y2k|casual)\b/.test(t)?'street':'all';
   const theme=line==='kimiland'?/\b(?:military|army|soldier|camo|tactical)\b/.test(t)?'military':/\b(?:medieval|fantasy|knight|wizard|armor|armour)\b/.test(t)?'medieval':'':'';
   const sub=bottom?/\b(?:jeans|cargo|joggers|skirt|shorts|chinos|leather)\b/.exec(t)?.[0]:/\b(?:hoodie|sweater|bomber|varsity|biker|blazer|jacket|polo|tunic|vest)\b/.exec(t)?.[0];
   return {route:'wearables',kind,line,theme,pair,shape:sub||'',q:theme||(pair?'':sub)||'',color:colorOf(t),label:pair?'Classic Roblox shirt and pants set':choiceLabel[kind]};
  }
 }
 // Only an immediate, explicit catalog follow-up inherits the previous recipe.
 if(prior&&/^(?:another(?: one)?|make another|try another|new one|randomize|randomise|make (?:it|them) (?:[a-z]+|#[0-9a-f]{6})|(?:change|switch) (?:it )?to .+|(?:x8|x16|128\s*x\s*128|64\s*x\s*64|slim arms|classic arms|pink|blue|red|green)(?: instead)?)$/.test(t)){
  const r={...prior};if(/^(?:another|make another|try another|new one|randomi[sz]e)/.test(t))r.ordinal=((r.ordinal||0)+1)%20;const color=colorOf(t);if(color&&r.kind!=='faces')r.color=color;
  if(r.route==='skins'){if(/\b(?:x16|128)\b/.test(t))r.size='128';if(/\b(?:x8|64)\b/.test(t))r.size='64';if(/\bslim\b/.test(t))r.slim=true;if(/\bclassic arms\b/.test(t))r.slim=false}
  return r;
 }
 return null;
}
export const suggestions=['Make a Kimiland shirt','Make pink Roblox glasses','Make a Minecraft skin pack'];
export function reply(text,log){
 const request=recognize(text,log);if(!request)return null;
 const qualifier=[request.color,request.line==='kimiland'?'Kimiland':'',request.theme,request.route==='skins'?(request.size==='128'?'128 × 128':'64 × 64'):''].filter(Boolean).join(' ');
 const describe=[qualifier,request.label].filter(Boolean).join(' '),plural=['eyewear','earrings','sound','pants'].includes(request.kind);
 const article=plural?'':/^[aeiou]/i.test(describe)?'an ':'a ';
 const skin=request.route==='skins';
 const description=skin?(request.mode==='packs'?'A coordinated four-skin pack':'A Minecraft '+(request.style==='medieval'?'fantasy ':request.style==='military'?'military ':'')+'skin')+', '+request.size+' × '+request.size+(request.slim?' with Slim arms.':' with Classic arms.') :article+describe;
 const say=words?.voice.wear(description,skin,!!priorRecipe(log)) || ('A little wardrobe excursion! '+(skin?description:'I’ll look for '+description+'.'));
 return {say,picks:[],chips:['Make another'],mood:words?.expression({kind:'wear'})||'cheerful',catalog:{version:1,request,seed:seed(),recipe:null}};
}
let modules={};
const load=(k,path,prop)=>modules[k]??=import(path).then(m=>m[prop]).catch(e=>{delete modules[k];throw e});
function adapter(r){return r.route==='skins'?load('skin','/minecraft-skins/catalog.mjs','skinAPI'):['shirt','pants'].includes(r.kind)?load('classic','/roblox-classic-clothing/catalog.mjs','clothingAPI'):load('acc','/roblox-accessories/catalog.mjs','accessoryAPI')}
let kit;
const nativeColors=()=>kit??=import('/avatar-maker/engines/kit.mjs').then(m=>m.Kit3D.COLORS);
const accessColor=async value=>value?.startsWith('#')?value:(await nativeColors())[colors[value]||'pink'];
function similar(row,color){
 if(!color)return true;
 const p=row.d?.p||{},v=[p.t1,p.b1,p.k_c1,p.k_b1,p.mcolor,p.mgear,p.dcolor,p.dmetal,row.d?.kimilandColor].filter(Boolean).join(' ').toLowerCase();
 const terms={pink:['pink','rose','rasp','soft'],blue:['blue','sky','denim','navy'],purple:['purple','lilac','violet'],gray:['gray','grey','stone','charcoal'],white:['cream','white'],cream:['cream','white'],black:['ink','black'],green:['mint','forest','olive','green'],red:['red','rasp','wine'],yellow:['yellow','butter','lemon'],brown:['brown','tan'],orange:['orange','rust'],teal:['teal','mint']};
 return (terms[color]||[color]).some(x=>v.includes(x));
}
async function nativeClassicColor(row,r){
 const d=structuredClone(row.d),p=d.p,col=r.color;if(!col)return row;
 const hex=await accessColor(col),slot=row.slot;
 if(d.line==='kimiland'&&!d.kimilandTheme){
  const authored={pink:'pink',red:'rasp',blue:'sky',purple:'lilac',yellow:'butter',white:'cream',cream:'cream'};
  const value=authored[col];if(!value)return row; // never leave the actual Kimiland palette
  p[slot==='shirt'?'k_c1':'k_b1']=value;
 }else if(d.kimilandTheme){return row} // themed native recipes retain exact authored coordinated palettes
 else if(p.top==='military'){p[slot==='shirt'?'mgear':'mpants']=hex;}
 else if(p.top==='medieval'){p[slot==='shirt'?'dcolor':'dpants']=hex;}
 else p[slot==='shirt'?'t1':'b1']=hex;
 delete d.id;d.name=cap(col.startsWith('#')?'Custom':col)+' '+(d.name||row.title);return {...row,d,title:d.name,sub:row.sub,key:row.key+'-color-'+hex.slice(1)};
}
async function kimilandWear(record,r){
 // Use the identical coordinated fitted piece mapping of the live Avatar Maker.
 // The theme is a source collection, not a claim that an armored 3D mesh exists.
 const [S,O,E]=await Promise.all([import('/avatar-maker/creator/studio.mjs'),import('/avatar-maker/creator/options.mjs'),import('/roblox-accessories/engine.mjs')]);await S.loaded;
 const slot=r.kind==='tops'?'top':'bottom',candidates=[];
 for(const d of S.catalog){
  if(d.line!=='kimiland'||r.theme&&d.kimilandTheme!==r.theme)continue;
  const fit=O.match(d),design=fit?.[slot];if(!design)continue;
  const name=O.pieceName(design.name),cols=E.colorFields(r.kind,design).map(f=>f.value);
  if(r.color&&(!r.color.startsWith('#')?!similar({d},r.color)&&!cols.some(v=>E.colorFamily(v)===r.color):!cols.includes(r.color)))continue;
  if(r.shape&&!name.toLowerCase().includes(r.shape.toLowerCase()))continue;
  const sub='Kimiland · '+(d.kimilandTheme?d.kimilandTheme+'-inspired · ':'')+'Fitted R15 '+slot;
  candidates.push({kind:r.kind,seed:record.seed,key:r.kind+'-'+d.id,title:d.name+' · '+name,sub,design,terms:[d.name,name,sub].join(' ').toLowerCase(),colors:cols,background:'#e3e4e6'});
 }
 return candidates.length?candidates[((Number(record.seed)>>>0)+(Number(r.ordinal)||0))%candidates.length]:null;
}
function skinColor(row,r){
 // Existing native skin catalog title colors. Set only the native clothing
 // main-fabric channel and leave the original pattern, face and secondaries.
 const palette={red:'#c22f35',orange:'#f4622b',yellow:'#f8d12f',green:'#2fa04c',teal:'#20b2a0',blue:'#2f6fe0',purple:'#5a2be0',pink:'#ee3f86',brown:'#7a4e2e',cream:'#f2f0ea',white:'#f2f0ea',black:'#26262c',gray:'#8d8b85'};
 const col=r.color,hex=col?.startsWith('#')?col:palette[col];if(!hex)return row;
 const copy=structuredClone(row),apply=o=>{if(o?.top?.C)o.top.C.body=hex};
 if(copy.pack){for(const m of copy.members){apply(m.o);m.title=cap(col.startsWith('#')?'Custom':col)+' '+m.title.replace(/^\S+ /,'')}}
 else apply(copy.o);
 copy.title=cap(col.startsWith('#')?'Custom':col)+' '+(copy.pack?'coordinated skin pack':copy.title.replace(/^\S+ /,''));
 copy.key=(copy.key||copy.seed)+'-color-'+hex.slice(1);return copy;
}
const resolving=new WeakMap();
function resolve(record){if(resolving.has(record))return resolving.get(record);const job=resolveNative(record).finally(()=>resolving.delete(record));resolving.set(record,job);return job}
async function resolveNative(record){
 const r=record.request,api=await adapter(r);
 if(record.recipe?.row&&record.recipe?.state)return {api,row:cleanRecipe(record.recipe.row),state:{...record.recipe.state}};
 let state={seed:record.seed,q:r.q||'',kind:r.kind,line:r.line||'all',source:r.theme?'studio':'all',color:'all',slot:r.kind,mode:r.mode||'all',style:r.style||'all',size:r.size||'64',slim:!!r.slim};
 let row,notice='',offset=Math.min(20,Math.max(0,Number(r.ordinal)||0));
 if(r.route==='skins'){
  row=await (await api.series(state)).item(0);if(!row&&state.q){state.q='';row=await(await api.series(state)).item(0)}
  if(row&&r.color)row=skinColor(row,r);
  if(row)row={...row,sub:row.sub+' · '+state.size+' × '+state.size+(state.slim?' · Slim arms':' · Classic arms')};
 }else if(['shirt','pants'].includes(r.kind)){
  let series=await api.series(state);row=await series.item(offset)||await series.item(0);
  if(!row&&state.q&&!r.theme){state.q='';series=await api.series(state);row=await series.item(0)}
  if(r.pair&&row?.d?.p?.bottom==='none'){for(let i=1;i<=15;i++){const t=await series.item(i);if(!t)break;if(t.d?.p?.bottom&&t.d.p.bottom!=='none'){row=t;break}}}
  if(r.pair&&(!row?.d?.p?.bottom||row.d.p.bottom==='none'))row=null;
  if(row&&r.color&&!similar(row,r.color)){
    let hit;for(let i=1;i<=12;i++){const t=await series.item(i);if(!t)break;if(similar(t,r.color)){hit=t;break}}
    if(hit)row=hit;else row=await nativeClassicColor(row,r);
  }
  if(row&&r.theme&&!row.d?.kimilandTheme){row=null} // never pass off Y2K as the themed expansion
 }else if(r.line==='kimiland'&&['tops','bottoms'].includes(r.kind)){
  row=await kimilandWear(record,r);state.q='';state.line='all';state.source='all';
 }else{
  // Native accessory catalog uses its exact generator's color taxonomy.
  if(r.color&&!r.color.startsWith('#'))state.color=r.color==='cream'?'white':r.color;
  let source=await api.series(state);row=await source.item(offset)||await source.item(0);
  if(r.kind==='purses'&&r.shape==='satchel'){
    if(row?.design?.shape!=='satchel')throw Error('No satchel in this palette. Try a different color.');
  }else if(!row&&state.q){state.q='';source=await api.series(state);row=await source.item(0)}
  if(row&&r.color?.startsWith('#')){
    const E=await import('/roblox-accessories/engine.mjs'),fields=E.colorFields(row.kind,row.design);
    if(fields.length){row=structuredClone(row);E.setColor(row.design,fields[0].path,r.color);row.key+='-color-'+r.color.slice(1);row.colors=E.colorFields(row.kind,row.design).map(f=>f.value)}
  }
  if(row&&r.kind==='faces')notice='Original illustrated face decal';
 }
 if(!row)throw Error(r.theme?'No matching Kimiland themed design in the current wardrobe. Try a Kimiland Y2K shirt or a Military / Medieval shirt.':'No matching native design. Try a simpler garment name or a different color.');
 record.recipe={row:cleanRecipe(row),state:{...state},notice};return {api,row,state};
}
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text!=null)node.textContent=text;return node};
let shadowStyles=new WeakSet(),modalStyle=false,queue=[],busy=false;
function styles(host){
 const root=host.getRootNode();if(!shadowStyles.has(root)){shadowStyles.add(root);const link=el('link');link.rel='stylesheet';link.href='/asset-studio/megan-catalog.css';root.append(link)}
 if(!modalStyle){modalStyle=true;const link=el('link');link.rel='stylesheet';link.href='/asset-studio/megan-catalog-license.css';document.head.append(link)}
}
function enqueue(job,urgent=false){if(job.queued||job.running||job.ready||!job.card.isConnected)return;job.queued=true;urgent?queue.unshift(job):queue.push(job);pump()}
async function pump(){if(busy)return;busy=true;try{while(queue.length){const job=queue.shift();job.queued=false;if(!job.card.isConnected||job.ready)continue;job.running=true;try{await job.run()}catch(e){if(job.card.isConnected)job.error(e)}finally{job.running=false}await new Promise(r=>setTimeout(r,0));}}finally{busy=false}}
function mountOne(host,record,persist,resolver=resolve){
 if(!record||record.version!==1||!record.request)return;
 styles(host);const card=el('article','mg-catalog-card');card.setAttribute('aria-label','Native catalog design');card.dataset.ready='false';
 const media=el('div','mg-catalog-media'),canvas=el('canvas');canvas.width=canvas.height=1;canvas.setAttribute('aria-label','Generated model preview');const wait=el('button','mg-catalog-wait','Preparing the native preview…');wait.type='button';media.append(canvas,wait);
 const info=el('div','mg-catalog-info'),title=el('h3','',record.recipe?.row.title||record.request.label),sub=el('p',''),actions=el('div','mg-catalog-actions');
 const open=el('a','mg-catalog-open','View / Customize'),download=el('button','mg-catalog-download','Download');download.type='button';download.disabled=true;open.setAttribute('aria-disabled','true');
 const status=el('p','mg-catalog-status','');status.setAttribute('role','status');actions.append(open,download);info.append(title,sub,actions,status);card.append(media,info);host.append(card);
 let current;
 open.onclick=e=>{if(!current){e.preventDefault();return}const link=recipeURL(record.request.route,current.row,current.state);open.href=link.url;if(!link.exact)status.textContent='Browser storage unavailable; opening the matching catalog filters.'};
 download.onclick=async()=>{if(!current)return;download.disabled=true;status.textContent='';try{await current.api.download(current.row,current.state)}catch(e){status.textContent=e.message||'Download unavailable.'}finally{download.disabled=false}};
 const job={card,queued:false,running:false,ready:false,error(e){wait.hidden=false;wait.textContent='Try preview again';status.textContent=e.message||'Could not make this design';download.disabled=true;open.setAttribute('aria-disabled','true')},async run(){
   wait.textContent='Preparing the native preview…';status.textContent='';
   current=await resolver(record);persist?.();if(!card.isConnected)return;
   const {api,row,state}=current,p=await api.preview(row,{...state,previewSize:420});
   try{if(!card.isConnected)return;canvas.width=p.width;canvas.height=p.height;canvas.getContext('2d').drawImage(p,0,0);media.style.background=row.background||'#e3e4e6';canvas.setAttribute('aria-label',row.title+' native preview');title.textContent=row.title;sub.textContent=row.sub;wait.hidden=true;card.dataset.ready='true';card.dataset.recipe=identity(row);card.dataset.route=record.request.route;card.dataset.format=api.buttonLabel?.(row)||'Download PNG';open.removeAttribute('aria-disabled');const link=recipeURL(record.request.route,row,state);open.href=link.url;download.textContent=api.buttonLabel?.(row)||'Download PNG';download.disabled=false;job.ready=true;
    // The existing Megan chat rail gets a tiny runtime image just as standard model results do. Never ship PNG thumbnails.
    const thumb=el('canvas');thumb.width=thumb.height=64;const tx=thumb.getContext('2d');tx.fillStyle=row.background||'#e3e4e6';tx.fillRect(0,0,64,64);const scale=64/Math.max(canvas.width,canvas.height),w=canvas.width*scale,h=canvas.height*scale;tx.drawImage(canvas,(64-w)/2,(64-h)/2,w,h);persist?.(thumb.toDataURL('image/webp',.72));}
   finally{if(row.preview===p)delete row.preview;if(p.close)p.close();else if(p instanceof HTMLCanvasElement){p.width=p.height=1}}
 }};
 wait.onclick=()=>enqueue(job,true);
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();enqueue(job,true)}},{rootMargin:'200px'});
 observer.observe(card);
}
export function mount(host,record,persist){
 if(record?.meaning)loadWords().then(m=>m?.mount(host,record,studio));
 if(!record||record.version!==1||!record.request||host.querySelector('.mg-catalog-card'))return;
 mountOne(host,record,persist);
 if(record.request.pair){
  const second=record.secondary??={version:1,request:{...record.request,kind:'pants',pair:false,label:'Matching Classic pants'},seed:record.seed,recipe:null};
  mountOne(host,second,persist,async rec=>{
    if(rec.recipe)return resolve(rec);
    const primary=await resolve(record),d=structuredClone(primary.row.d);
    if(!d?.p?.bottom||d.p.bottom==='none')throw Error('This source outfit has no matching pants.');
    const row={...cleanRecipe(primary.row),d,slot:'pants',title:(d.name||primary.row.title)+' · '+String(d.p.bottom).replace(/^kimi /,'').replace(/\b\w/g,c=>c.toUpperCase()),sub:primary.row.sub.replace('Classic shirt','Classic pants')};
    const state={...primary.state,kind:'pants',slot:'pants',q:record.request.theme||''};rec.recipe={row:cleanRecipe(row),state};return {api:primary.api,row,state};
  });
 }
}
// The Studio bundle owns conversation, 3D, cards and checkout. Its synchronous
// router accepts null (pass through) or an answer/promise. Start the extension
// only when the chat opens. A failed import leaves the original router intact.
let studio, words, loading;
function loadWords(){
 return loading??=import('./megan/studio.mjs').then(m=>words=m).catch(()=>{loading=null;return null});
}
export function connect(instance){
 studio=instance;
 if(/^#ask(?:-|$)/.test(location.hash))loadWords();
 const host=studio?.host;
 host?.addEventListener('focusin',event=>{
   if(!words&&event.target.matches('.chat textarea'))loadWords();
 });
 // Click and Enter both submit this native form. On a cold connection the
 // synchronous router must not treat a pending import as a negative match.
 // Resume the original submit at most once, only for the same draft + chat.
 const waiting=new WeakSet();
 host?.addEventListener('submit',event=>{
   const form=event.target, field=form.querySelector('.chat textarea');
   if(words || !field?.value.trim() || !form.closest('.chat'))return;
   event.preventDefault();
   event.stopImmediatePropagation();
   if(waiting.has(form))return;
   waiting.add(form);
   const draft=field.value, chat=studio.chat?.open, url=location.href;
   form.setAttribute('aria-busy','true');
   loadWords().then(ready=>{
     waiting.delete(form);
     form.removeAttribute('aria-busy');
     if(!form.isConnected || field.value!==draft || studio.chat?.open!==chat || location.href!==url)return;
     if(ready)form.requestSubmit();
     else {
       field.setCustomValidity('Oh dear, my word map didn’t open. Your question is still here. Please reload and try again.');
       field.reportValidity();
       field.setCustomValidity('');
     }
   });
 },true);
}
function route(text,log){
 const legacy=recognize(text,log);
 return words?.plan(studio,text,log,legacy);
}
window.GrugCatalogMegan={
 reply(text,log){
   const start=route(text,log);
   if(start)return words.answer(studio,start,log,reply);
   const catalog=reply(text,log);
   if(!catalog)words?.watchNative(studio,log);
   return catalog;
 },
 mount,
 recognize(text,log){return recognize(text,log)||(!words&&!!loading)||route(text,log)},
 get suggestions(){
   loadWords();
   return [...suggestions,'Make a medieval wooden throne','Define a satchel','Find Sims 4 décor'];
 }
};
