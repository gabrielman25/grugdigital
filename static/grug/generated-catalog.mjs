import {createDeck,createSaved} from './swipe-deck.mjs';
import {readRecipe,firstRecipe} from './catalog-handoff.mjs';
/* Virtualized, lazy catalog shell. A small rolling window keeps infinite
   generation bounded; assets/rendering/exports come from original engines. */
export const $ = (s,r=document)=>r.querySelector(s);
export const canvas=(w,h=w)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
export const cn=(v)=>String(v??'').replace(/[-_]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
export const safe=(t)=>String(t||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,80)||'grug';
export function seedNumber(s){let a=2166136261;for (const c of String(s))a=Math.imul(a^c.charCodeAt(0),16777619);return a>>>0}
export const freshSeed=()=>String(crypto.getRandomValues(new Uint32Array(1))[0]);
export function saveBlob(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500)}
export const png=(c)=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('PNG encoding failed')),'image/png'));
export function fromPixels(data,w,h=w){const c=canvas(w,h);c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(data.buffer,data.byteOffset,data.byteLength),w,h),0,0);return c}
export function text(el,v){el.textContent=String(v??'')}
export function options(el,values,selected){el.replaceChildren(...values.map(([key,label])=>Object.assign(document.createElement('option'),{value:key,textContent:label,selected:key===selected})))}
export function dialog(title,bodyClass='gc-detail'){const d=document.createElement('dialog');d.className='gc-dialog';d.innerHTML='<div class="gc-dialog-head"><h2></h2><button type="button" class="gc-close" aria-label="Close">×</button></div><div class="'+bodyClass+'"></div>';text($('h2',d),title);$('.gc-close',d).onclick=()=>d.close();document.body.append(d);d.addEventListener('close',()=>{d.remove();document.dispatchEvent(new Event('catalog-dialog-close'))},{once:true});d.showModal();return {d,body:d.lastElementChild};}
export function formField(parent,label,values,selected){const wrap=document.createElement('label'),caption=document.createElement('span'),s=document.createElement('select');text(caption,label);options(s,values,selected);wrap.append(caption,s);parent.append(wrap);return s}
export function orbit(target,draw,initial=-.45){let yaw=initial,drag=null,frame=0;
 const render=()=>{frame=0;draw(yaw)};
 const nudge=()=>{if(!frame)frame=requestAnimationFrame(render)};
 target.tabIndex=0;target.setAttribute('aria-label','Rotate preview by dragging or arrow keys');
 target.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:yaw};target.setPointerCapture(e.pointerId)};
 target.onpointermove=e=>{if(drag?.id!==e.pointerId)return;yaw=drag.y+(e.clientX-drag.x)*.012;nudge()};
 target.onpointerup=target.onpointercancel=()=>{drag=null};
 target.onkeydown=e=>{if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;e.preventDefault();yaw=e.key==='Home'?initial:yaw+(e.key==='ArrowLeft'?.3:-.3);nudge()};
 return {draw:nudge,reset(){yaw=initial;nudge()},dispose(){cancelAnimationFrame(frame);target.onpointerdown=target.onpointermove=target.onpointerup=target.onpointercancel=target.onkeydown=null}};
}
export function mountCatalog(api){
 const grid=$('#gcGrid'),status=$('#gcStatus'),sentinel=$('#gcMore'),search=$('#gcSearch'),seed=$('#gcSeed'),filters=$('#gcFilters');
 const param=new URL(location.href);const mobile=$('#gcMobileFilters'),sidebar=$('.gc-sidebar');mobile.onclick=()=>{const on=!sidebar.hasAttribute('data-mobile-open');sidebar.toggleAttribute('data-mobile-open',on);mobile.setAttribute('aria-expanded',String(on));mobile.textContent=on?'Hide filters':'Filters';schedule()};
 let handoff=readRecipe(param),firstReset=true;
 let state={...api.defaults,seed:param.searchParams.get('seed')?.slice(0,48)||'grug-2027'};
 for(const group of api.groups)if(group.items.some(([v])=>v===param.searchParams.get(group.key)))state[group.key]=param.searchParams.get(group.key);
 state.q=param.searchParams.get('q')?.slice(0,80)||'';
 if(handoff){for(const group of api.groups)if(group.items.some(([v])=>v===handoff.state[group.key]))state[group.key]=handoff.state[group.key];state.seed=String(handoff.state.seed||state.seed).slice(0,48);state.q=String(handoff.state.q||'').slice(0,80)}
 if(document.body.dataset.catalog==='skins')state.slim=handoff?.state.slim===true||param.searchParams.get('slim')==='1';
 if(seed)seed.value=state.seed;search.value=state.q;
 let view=!handoff&&['browse','saved'].includes(param.searchParams.get('view'))?param.searchParams.get('view'):'discover';
 const saved=createSaved(api.storageKey||'grug.minecraft.saved.v1'),viewbar=document.createElement('div');viewbar.className='gc-viewbar';viewbar.innerHTML='<div class="gc-viewtabs" role="group" aria-label="Catalog view"><button data-view="discover" type="button">Discover</button><button data-view="browse" type="button">Browse All</button><button data-view="saved" type="button">Saved <span>0</span></button></div>';
 const host=document.createElement('div');host.id='gcDeck';const chips=document.createElement('div');chips.className='gc-chips';chips.setAttribute('role','group');chips.setAttribute('aria-label','Categories');$('#gcCompactFilters').before(viewbar,chips);grid.before(host);
 const updateCount=()=>text(viewbar.querySelector('[data-view=saved] span'),saved.count);
 const deck=createDeck({api,host,saved,onCount:updateCount,onError:v=>text(status,v)});
 for(const b of viewbar.querySelectorAll('button'))b.onclick=()=>{if(view!==b.dataset.view){view=b.dataset.view;reset()}};
 document.addEventListener('catalog-save-error',e=>text(status,e.detail));
 let life=0,total=36,series,scheduled=0,rowHeight=260,cols=4,pumping=false,items=new Map(),pending=new Set(),visible=new Set(),exhausted=false,drawn=new Set(),lastStart=-1,lastEnd=-1;
 const pageCache=new Map(),CACHE=80,cacheKey=(index)=>JSON.stringify([view,state,index,view==='saved'?life:0]);
 const remember=(key,value)=>{pageCache.delete(key);pageCache.set(key,value);while(pageCache.size>CACHE){const old=pageCache.get(pageCache.keys().next().value);if(old?.row?.preview===old?.preview)delete old.row.preview;if(old?.preview?.close)old.preview.close();else if(old?.preview instanceof HTMLCanvasElement)old.preview.width=old.preview.height=1;pageCache.delete(pageCache.keys().next().value)}};
 const lazy=new IntersectionObserver(entries=>{
   for(const e of entries){const c=e.target;if(!items.has(c.index)||items.get(c.index)!==c)continue;if(e.isIntersecting){visible.add(c);if(!c.done)pending.add(c)}else{visible.delete(c);pending.delete(c)}}pump();
 },{rootMargin:'420px 0px'});
 const extend=()=>{if(exhausted||view!=='browse')return;total+=36;layout()};
 const observer=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)&&!exhausted)extend()},{rootMargin:'300px 0px'});
 observer.observe(sentinel);sentinel.onclick=extend;
 function label(){
  const a=api.groups.filter(g=>!g.toolbar&&(!g.when||g.when(state))).flatMap(g=>g.items.filter(([v])=>v===state[g.key]).map(x=>x[1]));
  text($('#gcResultTitle'),view==='saved'?'Saved designs':state.q?'Results for “'+state.q+'”':a.filter(x=>!/^all/i.test(x)).join(' · ')||api.name);
  text($('#gcCount'),view==='saved'?saved.count+' saved':view==='discover'?'':drawn.size?drawn.size+' ready · Keep scrolling':'Generated as you browse');
 }
 function controls(){
  filters.replaceChildren();const compact=$('#gcCompactFilters');compact?.replaceChildren();chips.replaceChildren();for(const g of api.groups){if(g.when&&!g.when(state))continue;if(g.toolbar){for(const b of document.querySelectorAll(g.toolbar+' [data-resolution]')){const v=b.dataset.resolution;b.setAttribute('aria-pressed',String(state[g.key]===v));b.onclick=()=>{if(state[g.key]!==v){state[g.key]=v;reset()}}}continue}const box=document.createElement('div'),h=document.createElement('h2'),list=document.createElement('div');h.textContent=g.name;list.className='gc-filter';for(const [key,name] of g.items){const b=document.createElement('button');b.type='button';b.dataset.filter=g.key;b.dataset.value=key;b.setAttribute('aria-pressed',String(state[g.key]===key));if(g.pictures)b.append(Object.assign(document.createElement('img'),{src:api.pictures+g.key+'-'+key+'.webp',alt:'',width:40,height:40,decoding:'async'}));if(g.key==='color'){b.title=name;b.setAttribute('aria-label',name);b.dataset.swatch=key;b.style.setProperty('--dot',key)}
    b.append(Object.assign(document.createElement('span'),{textContent:name}));const pick=()=>{if(state[g.key]!==key){state[g.key]=key;reset()}};b.onclick=pick;list.append(b);
    if(g.pictures){const chip=b.cloneNode(true);chip.onclick=pick;chips.append(chip)}}
   if(g.pictures)requestAnimationFrame(()=>{const on=chips.querySelector('[aria-pressed=true]');if(on)chips.scrollLeft=on.offsetLeft-chips.offsetLeft-20});box.append(h,list);filters.append(box);
   if(compact){const control=document.createElement('label'),value=document.createElement('span'),sel=document.createElement('select');control.className='gc-market-choice';value.textContent=g.items.find(([k])=>k===state[g.key])?.[1]||g.name;sel.setAttribute('aria-label',g.name);options(sel,g.items.map(([k,v])=>[k,v]),state[g.key]);sel.onchange=()=>{if(state[g.key]!==sel.value){state[g.key]=sel.value;reset()}};control.append(value);control.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>');control.append(sel);compact.append(control)}
  }
 }

 function updateURL(){const url=new URL(location.href);if(!firstReset||!handoff)url.searchParams.delete('recipe');if(document.body.dataset.catalog==='skins'){if(state.slim)url.searchParams.set('slim','1');else url.searchParams.delete('slim')}for(const g of api.groups){if(g.include&&!g.include(state))url.searchParams.delete(g.key);else url.searchParams.set(g.key,state[g.key])}url.searchParams.set('seed',state.seed);if(view==='discover')url.searchParams.delete('view');else url.searchParams.set('view',view);if(state.q)url.searchParams.set('q',state.q);else url.searchParams.delete('q');history.replaceState(history.state,'',url)}
 function reset(){
  life++;deck.stop();for(const c of items.values())lazy.unobserve(c);items.clear();pending.clear();visible.clear();grid.replaceChildren();grid.style.paddingBlock='0';total=36;drawn.clear();lastStart=lastEnd=-1;exhausted=false;status.textContent='';
  // Saved rows carry their original resolution and recipe, never the currently selected filter seed.
  const savedRows=view==='saved'?saved.rows().filter(r=>!state.q||r.title.toLowerCase().includes(state.q.toLowerCase())||(r.terms||'').includes(state.q.toLowerCase())):null;
  series=view==='saved'?Promise.resolve({length:savedRows.length,item:i=>savedRows[i]||null}):null;
  controls();api.controls?.(state,view,changes=>{Object.assign(state,changes);reset()});label();updateCount();updateURL();const initial=firstReset?handoff:null;firstReset=false;handoff=null;for(const b of viewbar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(view===b.dataset.view));
  grid.hidden=view==='discover';sentinel.parentElement.hidden=view==='discover'||view==='saved';host.hidden=view!=='discover';document.body.dataset.catalogView=view;
  if(view==='discover'){const ticket=life;series=Promise.resolve(firstRecipe(api.series({...state}),initial));if(pumping){setTimeout(function start(){if(ticket!==life)return;if(pumping){setTimeout(start,25);return}deck.start(state,series)},25)}else deck.start(state,series);return}
  if(view==='saved'){total=savedRows.length;exhausted=true;if(!total){grid.innerHTML='<div class="gc-empty">No saved designs. Like a design in Discover to save it here.</div>';return}}
  else series=Promise.resolve(api.series({...state}));
  if(window.scrollY>grid.getBoundingClientRect().top+window.scrollY-180)window.scrollTo({top:0});layout()
 }
 function card(index){
  const c=document.createElement('article');c.className='gc-card';c.index=index;c.dataset.index=index;c.innerHTML='<button class="gc-tile" type="button" aria-label="Open preview"><canvas width="1" height="1"></canvas><span class="gc-placeholder">Preparing preview</span><span class="gc-card-tag" hidden></span></button><div class="gc-card-info"><h3 class="gc-title">Generating…</h3><p class="gc-sub">Original Grug generator</p><div class="gc-card-actions"><button type="button" class="g-btn g-btn--primary gc-download" disabled>Download PNG</button><button class="g-btn gc-open" type="button" aria-label="Open details" disabled>View</button></div></div>';
  c.querySelector('.gc-tile').onclick=()=>open(c);c.querySelector('.gc-open').onclick=()=>open(c);
  c.querySelector('.gc-download').onclick=()=>download(c);
  if(view==='saved'){const b=document.createElement('button');b.className='g-btn gc-remove';b.type='button';b.textContent='Remove';b.disabled=true;b.onclick=()=>{if(c.row?.__savedId){saved.remove(c.row.__savedId);reset()}};$('.gc-card-actions',c).append(b)}
  items.set(index,c);
  // Rehydrate a returning thumbnail before it can paint a placeholder. Touch
  // the existing bounded LRU so nearby, frequently seen rows stay available.
  const key=cacheKey(index),hit=pageCache.get(key);
  if(hit){pageCache.delete(key);pageCache.set(key,hit);show(c,hit)}
  else lazy.observe(c);
  return c;
 }
 async function open(c){if(c.retry){c.retry=false;pending.add(c);pump();return}if(c.row)try{await api.detail(c.row,{...(c.row.__savedState||state)})}catch(e){text(status,e.message||'Could not show this asset.')}}
 async function download(c){if(!c.row)return;const b=$('.gc-download',c);b.disabled=true;try{await api.download(c.row,{...(c.row.__savedState||state)});text(status,'')}catch(e){text(status,e.message||'Could not download this PNG.')}finally{if(c.isConnected)b.disabled=false}}
 function show(c,v){const {row,preview}=v;c.row=row;const t=$('.gc-tile',c),cvs=$('canvas',c);cvs.width=preview.width;cvs.height=preview.height;cvs.getContext('2d').drawImage(preview,0,0);t.style.setProperty('--gc-tile',row.background||'#e4e8eb');t.setAttribute('aria-label','Preview '+row.title);$('.gc-open',c).setAttribute('aria-label','View '+row.title);$('.gc-download',c).setAttribute('aria-label','Download '+row.title+' '+(api.buttonLabel?.(row)||'Download PNG').replace(/^Download\s*/i,''));text($('.gc-title',c),row.title);text($('.gc-sub',c),row.sub);const tag=$('.gc-card-tag',c);text(tag,row.tag);tag.hidden=!row.tag;c.dataset.ready='true';c.dataset.pack=String(!!row.pack);delete c.dataset.loading;c.done=true;text($('.gc-download',c),api.buttonLabel?.(row)||'Download PNG');$('.gc-download',c).disabled=false;$('.gc-open',c).disabled=false;if($('.gc-remove',c))$('.gc-remove',c).disabled=false;api.cardActions?.(c,row);drawn.add(c.index);label()}
 async function pump(){
  if(pumping||view==='discover'||document.hidden||document.querySelector('dialog[open]'))return;pumping=true;await deck.wait();
  try{
   while(view!=='discover'&&pending.size&&!document.hidden&&!document.querySelector('dialog[open]')){
    const c=[...pending].sort((a,b)=>Math.abs(a.getBoundingClientRect().top-innerHeight*.35)-Math.abs(b.getBoundingClientRect().top-innerHeight*.35))[0];pending.delete(c);
    if(!visible.has(c)||!c.isConnected||c.done)continue;const ticket=life,key=cacheKey(c.index);c.dataset.loading='true';
    try{
      let data=pageCache.get(key);
      if(!data){const src=await series,row=await src.item(c.index);if(ticket!==life||!c.isConnected)continue;
       if(!row){exhausted=true;sentinel.hidden=true;const end=src.length??c.index;total=Math.max(0,Math.min(total,end));if(end===0){grid.innerHTML='<div class="gc-empty"><b>No matching designs.</b><br>Try a collection, garment, hairstyle or shorter keyword.</div>';grid.style.paddingBlock='0';items.clear();text(status,'No matching designs');return}layout();continue}
       row.index=c.index;const preview=await api.preview(row,{...(row.__savedState||state)});if(ticket!==life){preview.close?.();continue}data={row,preview};remember(key,data);
      }
      // A fast round trip can replace the edge node while generation is
      // in flight. Commit once to the current tile, or leave it in cache.
      const target=items.get(c.index);
      if(ticket!==life||!target?.isConnected||target.done)continue;
      pending.delete(target);show(target,data);
    }catch(e){if(ticket!==life||!c.isConnected)continue;console.warn('Catalog generation:',e);c.retry=true;delete c.dataset.loading;text($('.gc-title',c),'Retry preview');text($('.gc-sub',c),'Tap to try again');text($('.gc-placeholder',c),'Retry');}
    await new Promise(r=>setTimeout(r,0));
   }
  }finally{pumping=false;if(pending.size&&!document.hidden&&!document.querySelector('dialog[open]'))setTimeout(pump,10)}
 }
 function layout(){
  scheduled=0;if(view==='discover'||exhausted&&total===0)return;
  const spec=getComputedStyle(grid),n=spec.gridTemplateColumns.split(' ').filter(x=>x&&x!=='none').length;cols=Math.max(1,n||cols);
  const sample=grid.querySelector('.gc-card');if(sample?.offsetHeight)rowHeight=sample.getBoundingClientRect().height+(parseFloat(spec.rowGap)||0);
  else{const width=(grid.clientWidth-(cols-1)*(parseFloat(spec.columnGap)||0))/cols;rowHeight=Math.max(180,width+89+(parseFloat(spec.rowGap)||0))}
  const top=grid.getBoundingClientRect().top,first=Math.max(0,Math.floor(-top/rowHeight)-3),last=Math.min(Math.ceil(total/cols),Math.max(first+6,Math.ceil((innerHeight-top)/rowHeight)+4)),start=first*cols,end=Math.min(total,last*cols);
  for(const [i,c] of items)if(i<start||i>=end){lazy.unobserve(c);visible.delete(c);pending.delete(c);c.remove();items.delete(i)}
  if(lastStart!==start||lastEnd!==end){
   // Keep every overlapping canvas (and focus) attached to its original
   // parent. Only the new leading/trailing rows enter the DOM on scroll.
   let next=null;
   for(let i=end-1;i>=start;i--){
    let c=items.get(i);
    if(!c){c=card(i);grid.insertBefore(c,next)}
    next=c;
   }
   lastStart=start;lastEnd=end;
  }
  grid.style.paddingTop=(first*rowHeight)+'px';grid.style.paddingBottom=(Math.max(0,Math.ceil(total/cols)-last)*rowHeight)+'px';
 }
 function schedule(){if(!scheduled)scheduled=requestAnimationFrame(layout)}
 let delay;search.oninput=()=>{clearTimeout(delay);delay=setTimeout(()=>{state.q=search.value.trim().slice(0,80);reset()},260)};
 if(seed)seed.onchange=()=>{state.seed=seed.value.trim().slice(0,48)||'grug-2027';seed.value=state.seed;reset()};
 $('#gcShuffle').onclick=()=>{state.seed=freshSeed();if(seed)seed.value=state.seed;if(view==='saved')view='discover';reset()};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});document.addEventListener('visibilitychange',pump);document.addEventListener('catalog-dialog-close',pump);
 document.addEventListener('catalog-row-update',e=>{const row=e.detail.row;if(row.__savedState)saved.update(row,row.__savedState)});reset();return {refresh:reset};
}
