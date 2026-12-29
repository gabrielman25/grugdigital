/* Locally saved, reproducible recipes. No network or checkout activity. */
const clean=row=>JSON.parse(JSON.stringify(row,(k,v)=>k==='preview'||k==='__savedState'||k==='index'?undefined:v));
const copy=v=>JSON.parse(JSON.stringify(v));
const assetKey=(row,state)=>JSON.stringify([row.slot||row.kind||'skin',row.key||row.seed,row.pack||false,state.size||'']);
export function createSaved(key){
 let list=[];try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))list=raw.filter(x=>x?.id&&x?.row&&x?.state).slice(0,300)}catch{}
 const changed=()=>{try{localStorage.setItem(key,JSON.stringify(list))}catch(e){document.dispatchEvent(new CustomEvent('catalog-save-error',{detail:'Saved in this session only; browser storage is full.'}))}};
 return {
  get count(){return list.length},
  rows(){return list.map(x=>({...copy(x.row),__savedState:copy(x.state),__savedId:x.id}))},
  get(row,state){return list.find(x=>x.id===assetKey(row,state))},
  put(row,state){const id=assetKey(row,state),prior=list.find(x=>x.id===id);if(!prior&&list.length>=300)return {full:true};list=[{id,row:clean(row),state:copy(state)},...list.filter(x=>x.id!==id)];changed();return {prior,id}},
  remove(id){list=list.filter(x=>x.id!==id);changed()},
  restore(prior,id){list=list.filter(x=>x.id!==id);if(prior)list.unshift(prior);changed()},
  update(row,state){const prior=this.get(row,state);if(prior)this.put(row,state)}
 };
}
export function createDeck({api,host,saved,onCount,onError}){
 host.innerHTML='<section class="gc-deck" aria-label="Discover one design at a time"><div class="gc-deck-stage"><div class="gc-deck-card" tabindex="0" aria-label="Swipe left to skip or right to save"><div class="gc-deck-media"><canvas width="1" height="1"></canvas><span class="gc-deck-loading" role="status">Preparing preview…</span><span class="gc-deck-mark" data-mark="like" aria-hidden="true"><i data-g-icon="heart"></i> Like</span><span class="gc-deck-mark" data-mark="skip" aria-hidden="true"><i data-g-icon="cross"></i> Skip</span></div><div class="gc-deck-meta"><h3></h3><p></p><div class="gc-deck-tools"><button type="button" data-detail class="g-btn"><i data-g-icon="eye" aria-hidden="true"></i> View / Customize</button><button type="button" data-download class="g-btn"><i data-g-icon="arrow_down_to_line" aria-hidden="true"></i><span>Download</span></button></div></div></div></div><div class="gc-deck-actions"><button type="button" class="g-btn gc-deck-skip g-btn--danger" data-skip aria-keyshortcuts="ArrowLeft"><i data-g-icon="cross" aria-hidden="true"></i><span>Skip</span></button><button type="button" class="g-btn gc-deck-undo" data-undo aria-label="Undo last choice" title="Undo last choice"><i data-g-icon="arrow_uturn_up_left" aria-hidden="true"></i></button><button type="button" class="g-btn gc-deck-like g-btn--brand" data-like aria-keyshortcuts="ArrowRight"><i data-g-icon="heart" aria-hidden="true"></i><span>Like</span></button></div><div class="gc-deck-note"><span data-progress aria-live="polite">Preparing the first design</span><span data-buffer></span></div></section>';
 window.GRUG?.hydrate(host);if(!window.GRUG)document.addEventListener('DOMContentLoaded',()=>window.GRUG?.hydrate(host),{once:true});
 const $=s=>host.querySelector(s),card=$('.gc-deck-card'),media=$('.gc-deck-media'),canvas=$('canvas'),ctx=()=>canvas.getContext('2d'),loading=$('.gc-deck-loading'),btns=[ $('[data-skip]'),$('[data-like]'),$('[data-detail]'),$('[data-download]') ];
 let epoch=0,index=0,state,src,busy=null,cache=new Map(),active=false,history=[],drag=null,failed=false,finished=false,end=Infinity,timer=0,idle=0,requested=0;
 function close(v){if(!v?.preview)return;const p=v.preview;if(v.row?.preview===p)delete v.row.preview;if(p.close)p.close();else if(p instanceof HTMLCanvasElement){p.width=p.height=1}}
 function clear(){for(const v of cache.values())close(v);cache.clear()}
 function buttons(on){for(const b of btns)b.disabled=!on;$('[data-undo]').disabled=!history.length}
 function buffer(){let n=0;for(let i=index+1;i<=index+4;i++)if(cache.has(i))n++;$('[data-buffer]').textContent=finished?'End of results':n?n+' ready next':'Preparing next…';host.dataset.buffer=n;host.dataset.cacheCount=cache.size}
 function show(){
  if(!active)return;const v=cache.get(index);requested=performance.now();
  card.style.removeProperty('transform');card.removeAttribute('data-decision');card.removeAttribute('data-drag-feedback');buttons(!!v);
  if(v){const p=v.preview;canvas.width=p.width;canvas.height=p.height;ctx().drawImage(p,0,0);media.style.setProperty('--gc-tile',v.row.background||'#e3e4e6');loading.hidden=true;card.dataset.ready='true';card.dataset.index=index;card.dataset.asset=v.row.key||v.row.seed;card.dataset.pack=String(!!v.row.pack);$('h3').textContent=v.row.title;$('p').textContent=v.row.sub;const dl=$('[data-download]');dl.querySelector('span').textContent=api.buttonLabel?.(v.row)||'Download PNG';$('[data-progress]').textContent='Swipe or use ← / → · '+(index+1);host.dataset.lastPaintMs=(performance.now()-requested).toFixed(2);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)media.animate([{opacity:.84,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:150,easing:'ease-out'});
   host.dispatchEvent(new CustomEvent('deck-ready',{detail:{index,key:card.dataset.asset,cached:true}}));
  }else{delete card.dataset.ready;delete card.dataset.asset;card.dataset.index=index;canvas.width=canvas.height=1;loading.hidden=false;loading.textContent=failed?'Could not load. Tap to retry.':finished?'No more matching designs.':'Preparing preview…';$('h3').textContent='';$('p').textContent='';$('[data-progress]').textContent=finished?'Change filters to discover more.':'Preparing design '+(index+1)}
  buffer();schedule()
 }
 function schedule(){if(timer||idle||busy||!active||failed||finished||index>=end||document.hidden||document.querySelector('dialog[open]'))return;
  // A single in-flight job; foreground current card always wins.
  if(![index,index+1,index+2,index+3,index+4].some(n=>n<end&&!cache.has(n)))return;if(cache.has(index)&&typeof requestIdleCallback==='function'){timer=setTimeout(()=>{timer=0;idle=requestIdleCallback(()=>{idle=0;pump()},{timeout:450})},45)}else timer=setTimeout(()=>{timer=0;pump()},0);
 }
 async function pump(){
  if(busy||!active||failed||finished||document.hidden||document.querySelector('dialog[open]'))return;
  const next=[index,index+1,index+2,index+3,index+4].find(n=>n<end&&!cache.has(n));if(next===undefined){buffer();return}
  const token=epoch,snapshot={...state,previewSize:420},source=src;let job;
  job=(async()=>{let preview;try{
   const row=await (await source).item(next);if(token!==epoch||!active)return;
   if(!row){end=next;if(next===index){finished=true;show()}return}
   const start=performance.now();preview=await api.preview(row,snapshot);
   if(token!==epoch||!active){close({preview});return}
   cache.set(next,{row,preview});host.dataset.lastBuildMs=(performance.now()-start).toFixed(2);
   for(const [i,v] of cache)if(i<index-1||i>index+4){close(v);cache.delete(i)}
   if(next===index){show()}else buffer();
  }catch(e){if(token===epoch&&active){if(next===index){failed=true;show();onError?.(e.message||'Could not generate preview.')}else{failed=true;$('[data-buffer]').textContent='Next preview unavailable';}}}
  finally{if(busy===job){busy=null;if(active)schedule()}}})();busy=job;
 }
 function current(){return cache.get(index)}
 function decide(like){
  const v=current();if(!active||!v)return;
  let result;if(like){result=saved.put(v.row,state);if(result.full){onError?.('Saved collection is full (300 designs). Remove one before saving another.');return}}
  history.push({index,prior:result?.prior,id:result?.id});if(history.length>1)history.shift();index++;failed=false;finished=index>=end;const floor=index-1;Promise.resolve(src).then(s=>s.prune?.(floor));
  for(const [i,old] of cache)if(i<index-1||i>index+4){close(old);cache.delete(i)}
  onCount();show()
 }
 $('[data-skip]').onclick=()=>decide(false);$('[data-like]').onclick=()=>decide(true);
 $('[data-undo]').onclick=()=>{const h=history.pop();if(!h)return;if(h.id)saved.restore(h.prior,h.id);index=h.index;failed=false;finished=false;onCount();show()};
 $('[data-detail]').onclick=async()=>{const v=current();if(v)try{await api.detail(v.row,{...state})}catch(e){onError?.(e.message)}};
 $('[data-download]').onclick=async e=>{const v=current(),b=e.currentTarget;if(!v)return;b.disabled=true;try{await api.download(v.row,{...state})}catch(e){onError?.(e.message)}finally{if(current()===v)b.disabled=false}};
 loading.onclick=()=>{failed=false;show()};card.onpointerdown=e=>{if(!current()||e.button!==0||e.target.closest('button'))return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};card.setPointerCapture(e.pointerId)};
 card.onpointermove=e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dy)>Math.abs(dx)*1.2&&Math.abs(dy)>12){drag=null;card.style.removeProperty('transform');card.removeAttribute('data-drag-feedback');return}card.style.transform='translateX('+Math.max(-140,Math.min(140,dx))+'px) rotate('+Math.max(-9,Math.min(9,dx*.035))+'deg)';card.toggleAttribute('data-drag-feedback',Math.abs(dx)>25);card.dataset.decision=dx>0?'like':'skip'};
 card.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x;drag=null;card.style.removeProperty('transform');card.removeAttribute('data-drag-feedback');if(Math.abs(dx)>=65)decide(dx>0)};
 card.onpointercancel=()=>{drag=null;card.style.removeProperty('transform');card.removeAttribute('data-drag-feedback')};
 addEventListener('keydown',e=>{if(!active||e.defaultPrevented||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea,button,a,[contenteditable]'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();decide(e.key==='ArrowRight')}});
 document.addEventListener('catalog-dialog-close',()=>{if(active){const v=current();if(v?.row.preview&&v.row.preview!==v.preview){close(v);v.preview=v.row.preview}show()}});
 document.addEventListener('catalog-row-update',e=>{const v=current();if(active&&v?.row===e.detail.row){saved.update(v.row,state);show();onCount()}});
 document.addEventListener('visibilitychange',schedule);
 return {start(s,series){epoch++;clearTimeout(timer);timer=0;if(idle){cancelIdleCallback(idle);idle=0}clear();index=0;history=[];state={...s};src=series;active=true;end=Infinity;failed=finished=false;host.hidden=false;show()},stop(){epoch++;active=false;clearTimeout(timer);timer=0;if(idle){cancelIdleCallback(idle);idle=0}clear();host.hidden=true;drag=null},wait:()=>busy||Promise.resolve(),get active(){return active}};
}
