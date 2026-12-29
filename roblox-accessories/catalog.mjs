import {$,canvas,cn,safe,seedNumber,saveBlob,text,dialog,orbit,formField,mountCatalog} from '/static/grug/generated-catalog.mjs';
import {requireCatalogLicense,installCatalogLicense} from '/static/grug/catalog-license.mjs';
import * as E from './engine.mjs';
installCatalogLicense();
const override=new Map(),kinds=E.groups.map(x=>x[0]);
function remember(k,v){override.delete(k);override.set(k,structuredClone(v));while(override.size>48)override.delete(override.keys().next().value)}
const labels=Object.fromEntries(E.groups),colors=['black','white','gray','red','orange','yellow','brown','green','teal','blue','purple','pink'];
async function series(state){
 const choose=state.kind==='all'?kinds:[state.kind],count=new Map(),rows=[],q=state.q.toLowerCase().split(/\s+/).filter(Boolean),seed=state.seed;let cursor=0,done=false,pruned=0;
 return {get length(){return done?rows.length:undefined},prune(i){while(pruned<Math.min(i,rows.length))delete rows[pruned++]},async item(i){
  if(rows[i])return rows[i];if(done)return null;
  let tries=0;while(rows.length<=i&&tries++<1500){
   const k=choose[cursor++%choose.length],n=count.get(k)||0;count.set(k,n+1);
   if(k==='faces'&&n>=47){if(choose.length===1){done=true;break}continue}
   const key=seed+'-'+k+'-'+n,r=await E.describe(k,key,n);if(!r){if(choose.length===1){done=true;break}continue}
   if(override.has(r.key)){r.design=structuredClone(override.get(r.key));r.colors=E.colorFields(k,r.design).map(f=>f.value)}
   if(state.color!=='all'&&!r.colors.some(v=>E.colorFamily(v)===state.color))continue;
   if(q.length&&!q.every(v=>r.terms.includes(v)))continue;
   r.index=rows.length;rows.push(r);
  }
  if(!rows[i])done=true;return rows[i]||null
 }};
}
async function preview(row,state){const it=await E.buildItem(row);try{const c=E.render(it,{px:state?.previewSize||300});row.preview=c;return c}finally{E.drop(it)}}
function updateCard(row,it){const p=E.render(it,{px:row.preview?.width||300});if(row.preview){const g=row.preview.getContext('2d');g.clearRect(0,0,row.preview.width,row.preview.height);g.drawImage(p,0,0,row.preview.width,row.preview.height)}const c=document.querySelector('#gcGrid [data-index="'+row.index+'"] .gc-tile canvas');if(c){c.width=p.width;c.height=p.height;c.getContext('2d').drawImage(p,0,0)}}
async function download(row,design=row.design,item=null){
 if(!await requireCatalogLicense())return;
 const own=!item,it=item||await E.buildItem(row,design);try{const f=await E.modelFile(it);if(!await requireCatalogLicense())return;saveBlob(f.blob,'grug-'+safe(row.title)+'-'+safe(row.seed)+'.'+f.ext)}finally{if(own)E.drop(it)}
}
async function detail(row){
 const {d,body}=dialog(row.title);body.classList.add('gc-accessory-detail');body.innerHTML='<div class="gc-accessory-preview"><div class="gc-view"><canvas width="420" height="420"></canvas><span class="ga-busy" role="status">Preparing preview</span><small>Drag to rotate · Arrow keys</small></div><div class="ga-preview-controls"><button type="button" class="g-btn" data-full>Full figure</button><button type="button" class="g-btn" data-reset>Reset view</button></div></div><section class="gc-info"><p class="ga-meta"></p><div class="ga-colors"></div><p class="ga-note"></p><div class="gc-detail-actions"><button class="g-btn" data-restore>Reset colors</button><button class="g-btn g-btn--primary" data-export>Download '+(row.kind==='faces'?'PNG':'GLB')+'</button></div></section>';
 const cvs=$('.gc-view canvas',body),ctx=cvs.getContext('2d'),busy=$('.ga-busy',body),holder=$('.ga-colors',body),note=$('.ga-note',body),meta=$('.ga-meta',body),exportBtn=$('[data-export]',body);$('.gc-view',body).style.setProperty('--gc-tile',row.background);const native=structuredClone(row.design);let design=structuredClone(row.design),it=null,yaw=E.defaultYaw(row.kind),full=false,timer=0,version=0,pending=false,building=false,changed=false;
 const draw=y=>{yaw=y;if(it&&d.open){const p=E.render(it,{yaw,px:420,full});ctx.clearRect(0,0,420,420);ctx.drawImage(p,0,0)}};
 const o=orbit(cvs,draw,yaw);$('[data-reset]',body).onclick=o.reset;$('[data-full]',body).onclick=e=>{full=!full;e.target.textContent=full?'Focus accessory':'Full figure';draw(yaw)};
 function fields(){holder.replaceChildren();const f=E.colorFields(row.kind,design);if(!f.length){text(holder,'Original illustrated artwork · no recolor');$('[data-restore]',body).hidden=true;return}const h=document.createElement('h3');h.textContent='Colors';holder.append(h);const grid=document.createElement('div');grid.className='ga-color-grid';for(const field of f){const label=document.createElement('label'),v=document.createElement('span'),input=document.createElement('input');input.type='color';input.value=field.value;input.dataset.path=JSON.stringify(field.path);input.setAttribute('aria-label',field.label);v.textContent=field.label;label.append(input,v);grid.append(label);input.oninput=()=>{E.setColor(design,field.path,input.value);changed=true;if(E.isHair(row.kind)&&it&&!building){E.recolorHair(it,design);draw(yaw);commit()}else schedule()};input.onchange=()=>{if(!E.isHair(row.kind))schedule()}}holder.append(grid);
 if(E.isHair(row.kind)){const f=document.createElement('label');f.className='ga-select';const label=document.createElement('span');label.textContent='Highlights';const select=document.createElement('select');for(const x of E.Hair.WHERES){const op=new Option(cn(x),x,x===design.where,x===design.where);select.add(op)}select.onchange=()=>{design.where=select.value;changed=true;schedule()};f.append(label,select);holder.append(f)}
 }
 function reflectFields(){for(const f of E.colorFields(row.kind,design)){const input=Array.from(holder.querySelectorAll('input[type=color]')).find(x=>x.dataset.path===JSON.stringify(f.path));if(input&&input.value!==f.value)input.value=f.value}}
 function commit(){if(!it||!changed)return;row.design=structuredClone(it.d);row.colors=E.colorFields(row.kind,row.design).map(f=>f.value);remember(row.key,row.design);updateCard(row,it);document.dispatchEvent(new CustomEvent("catalog-row-update",{detail:{row}}))}
 async function rebuild(){if(!d.open)return;if(building){pending=true;return}building=true;const ticket=++version;exportBtn.disabled=true;busy.hidden=false;text(busy,'Building accessory…');const copy=structuredClone(design);let completed=false;try{const next=await E.buildItem(row,copy);if(!d.open||ticket!==version){E.drop(next);return}E.drop(it);it=next;if(!pending)design=structuredClone(it.d);text(meta,row.sub+(row.kind==='faces'?' · 1024×1024 transparent decal':' · '+it.tris.toLocaleString()+' triangles'));text(note,row.kind==='faces'?'Original Grug face decal PNG.':E.isWear(row.kind)?'Native fitted R15 garment GLB with skin joints and native textures. Import and fit to your rig; UGC publication is not automatic.':'Fitted standalone GLB mesh with embedded texture, positioned for a classic R6 rig. Import and attach to your rig; UGC publication is not automatic.');draw(yaw);commit();completed=true;if(!pending)reflectFields()}catch(err){text(busy,err.message||'Could not generate this accessory');return}finally{building=false;exportBtn.disabled=!completed||pending;if(completed)busy.hidden=true;if(pending&&d.open){pending=false;rebuild()}}}
 function schedule(){clearTimeout(timer);version++;pending=building;exportBtn.disabled=true;busy.hidden=false;text(busy,'Updating colors…');timer=setTimeout(rebuild,160)}
 fields();$('[data-restore]',body).onclick=()=>{design=structuredClone(native);changed=true;fields();schedule()};exportBtn.onclick=async()=>{if(!it||building)return;exportBtn.disabled=true;try{await download(row,it.d,it)}finally{if(d.open)exportBtn.disabled=false}};d.addEventListener('close',()=>{clearTimeout(timer);version++;o.dispose();E.drop(it);it=null},{once:true});await rebuild();
}
export const accessoryAPI={name:'Roblox accessories',defaults:{kind:'all',color:'all'},groups:[{key:'kind',name:'Categories',items:[['all','All accessories'],...E.groups]},{key:'color',name:'Colors',items:[['all','All colors'],...colors.map(c=>[c,cn(c)])]}],series,preview,detail,download:row=>download(row),buttonLabel:row=>row.kind==='faces'?'Download PNG':'Download GLB'};
addEventListener('pagehide',()=>E.dispose());
