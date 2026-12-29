/* Locally saved, reproducible recipes. No network or checkout activity. */
const clean=row=>JSON.parse(JSON.stringify(row,(k,v)=>k==='preview'||k==='__savedState'||k==='index'?undefined:v));
const copy=v=>JSON.parse(JSON.stringify(v));
const assetKey=(row,state)=>JSON.stringify([row.slot||row.kind||'skin',row.key||row.seed,row.pack||false,state.size||'']);
const feel=n=>window.GrugPhone?.feel?.(n);   // haptics, phones only (phone-app.js)
export function createSaved(key){
 let list=[];try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))list=raw.filter(x=>x?.id&&x?.row&&x?.state).slice(0,300)}catch{}
 const PICS=key+'.pics';let pics={};try{pics=JSON.parse(localStorage.getItem(PICS)||'{}')||{}}catch{}
 const changed=()=>{try{localStorage.setItem(key,JSON.stringify(list))}catch(e){document.dispatchEvent(new CustomEvent('catalog-save-error',{detail:'Saved in this session only; browser storage is full.'}))}};
 return {
  get count(){return list.length},
  /* The shelf's little pictures: only the newest 24, beside the recipes so a full browser never costs a saved design. */
  pic(id){return pics[id]},
  setPic(id,url){pics[id]=url;const keep=new Set(list.slice(0,24).map(x=>x.id));for(const k in pics)if(!keep.has(k))delete pics[k];try{localStorage.setItem(PICS,JSON.stringify(pics))}catch{}},
  rows(){return list.map(x=>({...copy(x.row),__savedState:copy(x.state),__savedId:x.id}))},
  get(row,state){return list.find(x=>x.id===assetKey(row,state))},
  put(row,state){const id=assetKey(row,state),prior=list.find(x=>x.id===id);if(!prior&&list.length>=300)return {full:true};list=[{id,row:clean(row),state:copy(state)},...list.filter(x=>x.id!==id)];changed();return {prior,id}},
  remove(id){list=list.filter(x=>x.id!==id);changed()},
  restore(prior,id){list=list.filter(x=>x.id!==id);if(prior)list.unshift(prior);changed()},
  update(row,state){const prior=this.get(row,state);if(prior)this.put(row,state)}
 };
}
/* Flat tints of the brand colours, all about as light as each other so a quick run of swipes never flashes. */
const TINTS=['#d9f0b0','#ffe7a3','#ffd0e4','#bfeee6','#c9d2fb','#dccbff','#ffd0bf'];
const PLAIN='#e3e4e6',near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
/* What the design is made of: its main colours, and the tint it stands out against best. */
function look(v){
 if(v.look)return v.look;
 const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(v.preview,0,0,32,32);
 const px=g.getImageData(0,0,32,32).data,bins=new Map();
 for(let i=0;i<px.length;i+=4){if(px[i+3]<200)continue;const q=[px[i],px[i+1],px[i+2]],hi=Math.max(...q),lo=Math.min(...q);if(hi-lo<16&&hi>70&&hi<225)continue;const k=q.map(x=>x>>5).join();const b=bins.get(k)||{n:0,s:[0,0,0]};b.n++;q.forEach((x,j)=>b.s[j]+=x);bins.set(k,b)}
 const dots=[];for(const b of [...bins.values()].sort((a,b)=>b.n-a.n)){const q=b.s.map(x=>Math.round(x/b.n));if(b.n>3&&dots.every(d=>near(d,q)>58))dots.push(q);if(dots.length===4)break}
 let tile=v.row.background||PLAIN;
 if(tile===PLAIN){let h=0;for(const ch of String(v.row.key||v.row.seed))h=h*31+ch.charCodeAt(0)>>>0;tile=TINTS.map(t=>[t,dots.length?Math.min(...dots.map(d=>near(d,rgb(t)))):0]).sort((a,b)=>b[1]-a[1])[h%3][0]}
 /* A close-up runs off the edges of its picture, so it has to run off the edges of the card too. */
 let edge=0;for(let y=0;y<32;y++)edge+=(px[y*128+3]>200)+(px[y*128+127]>200);
 return v.look={tile,close:edge>8,dots:dots.map(d=>'rgb('+d.join()+')')};
}
export function picture(v,size=132){const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),p=v.preview,k=Math.min(size/p.width,size/p.height);g.fillStyle=look(v).tile;g.fillRect(0,0,size,size);g.drawImage(p,(size-p.width*k)/2,(size-p.height*k)/2,p.width*k,p.height*k);return c.toDataURL('image/webp',.82)}
export function createDeck({api,host,saved,onCount,onError}){
 const act=(cls,data,icon,label,extra='')=>'<button type="button" class="gc-act '+cls+'" '+data+' '+extra+'><span class="gc-act-face"><i data-g-icon="'+icon+'" aria-hidden="true"></i></span><span class="gc-act-name">'+label+'</span></button>';
 host.innerHTML='<section class="gc-deck" aria-label="Discover one design at a time"><div class="gc-deck-stage"><div class="gc-deck-pile">'
  +'<div class="gc-deck-under" data-under="2" aria-hidden="true"><canvas width="1" height="1"></canvas></div><div class="gc-deck-under" data-under="1" aria-hidden="true"><canvas width="1" height="1"></canvas></div>'
  +'<div class="gc-deck-card" tabindex="0" aria-label="Swipe left to skip or right to like"><div class="gc-deck-media"><canvas width="1" height="1"></canvas><span class="gc-deck-loading" role="status">Preparing preview…</span><span class="gc-deck-mark" data-mark="like" aria-hidden="true"><i data-g-icon="heart"></i></span><span class="gc-deck-mark" data-mark="skip" aria-hidden="true"><i data-g-icon="cross"></i></span></div>'
  +'<div class="gc-deck-meta"><div class="gc-deck-words"><h3></h3><p></p></div><span class="gc-deck-dots" aria-hidden="true"></span><button type="button" data-detail class="g-btn"><i data-g-icon="magic_wand" aria-hidden="true"></i> Customize</button></div></div></div>'
  +'<div class="gc-deck-actions">'+act('gc-deck-undo','data-undo','arrow_uturn_up_left','Undo','aria-label="Undo last choice"')+act('gc-deck-skip','data-skip','cross','Skip','aria-keyshortcuts="ArrowLeft"')+act('gc-deck-like','data-like','heart','Like','aria-keyshortcuts="ArrowRight"')+act('gc-deck-get','data-download','arrow_down_to_line','Download')+'</div></div>'
  +'<aside class="gc-shelf" aria-label="Designs you liked"><div class="gc-shelf-head"><h2>Your likes</h2><span></span></div><div class="gc-shelf-grid"></div><button type="button" class="g-btn gc-shelf-all">See all</button></aside>'
  +'<div class="gc-deck-note"><span data-progress aria-live="polite">Preparing the first design</span><span data-buffer></span></div></section>';
 window.GRUG?.hydrate(host);if(!window.GRUG)document.addEventListener('DOMContentLoaded',()=>window.GRUG?.hydrate(host),{once:true});
 const $=s=>host.querySelector(s),card=$('.gc-deck-card'),stage=$('.gc-deck-stage'),pile=$('.gc-deck-pile'),media=$('.gc-deck-media'),canvas=$('.gc-deck-card canvas'),ctx=()=>canvas.getContext('2d'),loading=$('.gc-deck-loading'),btns=[ $('[data-skip]'),$('[data-like]'),$('[data-detail]'),$('[data-download]') ];
 let epoch=0,index=0,state,src,busy=null,cache=new Map(),active=false,history=[],drag=null,failed=false,finished=false,end=Infinity,timer=0,idle=0,requested=0;
 const calm=matchMedia('(prefers-reduced-motion: reduce)');let arrive=null;
 /* The deck is exactly as tall as what is left of the screen, whatever stands above it. */
 function fit(){if(active)document.body.style.setProperty('--gc-top',Math.round(host.getBoundingClientRect().top+scrollY)+'px')}
 new ResizeObserver(fit).observe(document.querySelector('.gc-main'));addEventListener('resize',fit);
 function under(){for(const n of [1,2]){const el=$('[data-under="'+n+'"]'),v=cache.get(index+n),c=el.querySelector('canvas');el.hidden=!v;if(!v||el.look===v)continue;el.look=v;c.width=v.preview.width;c.height=v.preview.height;c.getContext('2d').drawImage(v.preview,0,0);el.style.setProperty('--gc-tile',look(v).tile);el.toggleAttribute('data-close',look(v).close)}}
 function shelf(fresh){const grid=$('.gc-shelf-grid'),rows=saved.rows().slice(0,12);$('.gc-shelf-head span').textContent=saved.count||'';$('.gc-shelf-all').disabled=!saved.count;
  grid.replaceChildren(...Array.from({length:Math.max(12,rows.length)},(_,i)=>{const row=rows[i];if(!row){const e=document.createElement('span');e.className='gc-shelf-slot';return e}
   const b=document.createElement('button'),pic=saved.pic(row.__savedId);b.type='button';b.className='gc-shelf-pic';b.title=row.title;b.setAttribute('aria-label','Open '+row.title);if(pic){const m=document.createElement('img');m.src=pic;m.alt='';b.append(m)}else{b.innerHTML='<i data-g-icon="heart"></i>'}
   b.onclick=async()=>{try{await api.detail(row,{...row.__savedState})}catch(e){onError?.(e.message)}};
   if(i===0&&fresh&&!calm.matches)b.animate([{transform:'scale(.6)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:300,easing:'cubic-bezier(.2,.9,.3,1.2)'});return b}));window.GRUG?.hydrate(grid)}
 $('.gc-shelf-all').onclick=()=>document.querySelector('.gc-viewtabs [data-view=saved]')?.click();
 /* The card that was decided on leaves as a copy, so the next one is ready to swipe at once. */
 function leave(like,from){if(calm.matches)return;const g=card.cloneNode(true),c=g.querySelector('canvas');c.width=canvas.width;c.height=canvas.height;c.getContext('2d').drawImage(canvas,0,0);g.removeAttribute('tabindex');g.setAttribute('aria-hidden','true');g.inert=true;g.classList.add('gc-deck-ghost');g.dataset.decision=like?'like':'skip';g.style.setProperty('--gc-pull',1);
  for(const old of pile.querySelectorAll('.gc-deck-ghost'))if(pile.querySelectorAll('.gc-deck-ghost').length>1)old.remove();
  pile.append(g);const d=like?1:-1;g.animate([{transform:'translateX('+from+'px) rotate('+turn(from)+'deg)'},{transform:'translateX('+d*(stage.clientWidth/2+card.offsetWidth)+'px) rotate('+d*18+'deg)'}],{duration:400,easing:'cubic-bezier(.35,.1,.5,1)',fill:'forwards'}).finished.finally(()=>g.remove())}
 const turn=dx=>Math.max(-14,Math.min(14,dx*.045));
 function rest(){card.style.removeProperty('transform');pile.style.setProperty('--gc-pull',0);host.style.setProperty('--gc-pull',0);delete host.dataset.pull;card.removeAttribute('data-decision');card.removeAttribute('data-drag-feedback')}
 function close(v){if(!v?.preview)return;const p=v.preview;if(v.row?.preview===p)delete v.row.preview;if(p.close)p.close();else if(p instanceof HTMLCanvasElement){p.width=p.height=1}}
 function clear(){for(const v of cache.values())close(v);cache.clear()}
 function buttons(on){for(const b of btns)b.disabled=!on;$('[data-undo]').disabled=!history.length}
 function buffer(){under();let n=0;for(let i=index+1;i<=index+4;i++)if(cache.has(i))n++;$('[data-buffer]').textContent=finished?'End of results':n?n+' ready next':'Preparing next…';host.dataset.buffer=n;host.dataset.cacheCount=cache.size}
 function show(){
  if(!active)return;const v=cache.get(index);requested=performance.now();
  rest();buttons(!!v);const way=arrive;arrive=null;
  if(v){const p=v.preview;canvas.width=p.width;canvas.height=p.height;ctx().drawImage(p,0,0);const l=look(v);media.toggleAttribute('data-close',l.close);host.style.setProperty('--gc-tile',l.tile);$('.gc-deck-dots').replaceChildren(...l.dots.map(c=>{const e=document.createElement('i');e.style.background=c;return e}));loading.hidden=true;card.dataset.ready='true';card.dataset.index=index;card.dataset.asset=v.row.key||v.row.seed;card.dataset.pack=String(!!v.row.pack);$('h3').textContent=v.row.title;$('p').textContent=v.row.sub;const dl=$('[data-download]');const kind=api.buttonLabel?.(v.row)||'Download PNG';dl.setAttribute('aria-label',kind);dl.title=kind;dl.querySelector('.gc-act-name').textContent=kind.replace(/^Download\s*/i,'');$('[data-progress]').textContent='Swipe or use ← / → · '+(index+1);host.dataset.lastPaintMs=(performance.now()-requested).toFixed(2);
   if(!calm.matches)card.animate([{transform:way?'translateX('+way*card.offsetWidth*1.1+'px) rotate('+way*12+'deg)':'translateY(22px) scale(.94)'},{transform:'none'}],{duration:way?340:260,easing:'cubic-bezier(.2,.8,.3,1)'});
   host.dispatchEvent(new CustomEvent('deck-ready',{detail:{index,key:card.dataset.asset,cached:true}}));
  }else{delete card.dataset.ready;delete card.dataset.asset;card.dataset.index=index;canvas.width=canvas.height=1;$('.gc-deck-dots').replaceChildren();loading.hidden=false;loading.textContent=failed?'Could not load. Tap to retry.':finished?'No more matching designs.':'Preparing preview…';$('h3').textContent='';$('p').textContent='';$('[data-progress]').textContent=finished?'Change filters to discover more.':'Preparing design '+(index+1)}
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
 function decide(like,from=0){
  const v=current();if(!active||!v)return;
  let result;if(like){result=saved.put(v.row,state);if(result.full){onError?.('Saved collection is full (300 designs). Remove one before saving another.');return}}
  if(from)feel(like?'double':'leave');leave(like,from);const id=result?.id;if(id)saved.setPic(id,picture(v));
  history.push({index,like,prior:result?.prior,id:result?.id});if(history.length>1)history.shift();index++;failed=false;finished=index>=end;const floor=index-1;Promise.resolve(src).then(s=>s.prune?.(floor));
  for(const [i,old] of cache)if(i<index-1||i>index+4){close(old);cache.delete(i)}
  onCount();shelf(like);show()
 }
 $('[data-skip]').onclick=()=>decide(false);$('[data-like]').onclick=()=>decide(true);
 $('[data-undo]').onclick=()=>{const h=history.pop();if(!h)return;if(h.id)saved.restore(h.prior,h.id);index=h.index;failed=false;finished=false;arrive=h.like?1:-1;onCount();shelf();show()};
 $('[data-detail]').onclick=async()=>{const v=current();if(v)try{await api.detail(v.row,{...state})}catch(e){onError?.(e.message)}};
 $('[data-download]').onclick=async e=>{const v=current(),b=e.currentTarget;if(!v)return;b.disabled=true;try{await api.download(v.row,{...state})}catch(e){onError?.(e.message)}finally{if(current()===v)b.disabled=false}};
 loading.onclick=()=>{failed=false;show()};card.onpointerdown=e=>{if(!current()||e.button!==0||e.target.closest('button'))return;card.getAnimations().forEach(a=>a.finish());drag={id:e.pointerId,x:e.clientX,y:e.clientY};card.setPointerCapture(e.pointerId)};
 card.onpointermove=e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dy)>Math.abs(dx)*1.2&&Math.abs(dy)>12){drag=null;rest();return}drag.dx=dx;drag.speed=(e.clientX-(drag.lx??drag.x))/Math.max(1,e.timeStamp-(drag.lt??e.timeStamp-16));drag.lx=e.clientX;drag.lt=e.timeStamp;const past=Math.abs(dx)>=80;if(past!==!!drag.past){drag.past=past;feel(past?'edge':'tick')}
  card.style.transform='translateX('+dx+'px) rotate('+turn(dx)+'deg)';const pull=Math.min(1,Math.abs(dx)/110);pile.style.setProperty('--gc-pull',pull);host.style.setProperty('--gc-pull',pull);card.toggleAttribute('data-drag-feedback',Math.abs(dx)>8);card.dataset.decision=host.dataset.pull=dx>0?'like':'skip'};
 card.onpointerup=e=>{if(drag?.id!==e.pointerId)return;const dx=e.clientX-drag.x,flick=Math.abs(drag.speed||0)>.55&&Math.abs(dx)>24&&Math.sign(drag.speed)===Math.sign(dx),still=Math.abs(dx)<5&&Math.abs(e.clientY-drag.y)<5;drag=null;
  if(Math.abs(dx)>=80||flick){decide(dx>0,dx);if(calm.matches)rest();return}
  const back=card.style.transform;rest();if(back&&!calm.matches)card.animate([{transform:back},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.9,.3,1.25)'});
  if(still&&current())$('[data-detail]').click()};
 card.onpointercancel=()=>{drag=null;rest()};
 addEventListener('keydown',e=>{if(!active||e.defaultPrevented||document.querySelector('dialog[open]')||e.target.closest('input,select,textarea,button,a,[contenteditable]'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();decide(e.key==='ArrowRight')}});
 document.addEventListener('catalog-dialog-close',()=>{if(active){const v=current();if(v?.row.preview&&v.row.preview!==v.preview){close(v);v.preview=v.row.preview}show()}});
 document.addEventListener('catalog-row-update',e=>{const v=current();if(active&&v?.row===e.detail.row){saved.update(v.row,state);show();onCount()}});
 document.addEventListener('visibilitychange',schedule);
 return {start(s,series){epoch++;clearTimeout(timer);timer=0;if(idle){cancelIdleCallback(idle);idle=0}clear();index=0;history=[];state={...s};src=series;active=true;end=Infinity;failed=finished=false;host.hidden=false;fit();shelf();show()},stop(){epoch++;active=false;clearTimeout(timer);timer=0;if(idle){cancelIdleCallback(idle);idle=0}clear();host.hidden=true;drag=null},wait:()=>busy||Promise.resolve(),get active(){return active}};
}
