import { photo,$,toggle } from './stage.mjs';
import { listing } from './options.mjs';
import { nextSeed } from './studio.mjs';

// Like Hair Maker, keep every filter's last scroll position. Only active rows get real thumbnails.
// A small rolling window can move in either direction without retaining every generated bitmap.
export function racks(read,wear){
  const shelf=$('mkShelf'),grid=$('mkGrid'),more=$('mkMore'),pages=new Map();
  const nudge=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  let page,key,source,life=0,working=false,rowHeight=0,cols=4,shift=0,high=0,frames=0;
  const MAX=168,STEP=24;
  const queue=new Set(),visible=new Set();
  let paused=false;
  const button=n=>{
    const b=document.createElement('button');
    b.type='button';b.className='mk-card';b.dataset.index=n;b.title='Preparing preview';
    b.setAttribute('aria-label','Preparing preview');b.setAttribute('aria-busy','true');
    b.innerHTML='<div class="mk-tile"><img alt="" draggable="false"><i class="mk-check"></i></div><span></span>';
    b.onclick=()=>{
      if(b.retry){b.retry=false;queue.add(b);pump();return}
      if(b.row)wear(source,b.row);
    };
    return b;
  };
  const mark=b=>{if(b.row)toggle(b,source.selected(b.row,read()))};
  const update=()=>[...grid.children].forEach(mark);
  const pump=async()=>{
    if(working)return;
    working=true;
    try{
      while(!paused&&queue.size){
        const focus=shelf.getBoundingClientRect(),ys=focus.y,ye=focus.bottom;
        const cost=b=>{const r=b.getBoundingClientRect();return r.bottom<ys?ys-r.bottom+focus.height:r.y>ye?r.y-ye+focus.height:r.y-ys};
        const b=[...queue].sort((a,b)=>cost(a)-cost(b))[0];
        queue.delete(b);
        if(!b.isConnected||!visible.has(b)||b.done)continue;
        const order=life,idx=Number(b.dataset.index),api=source;
        try{
          const row=await api.item(idx);
          if(order!==life||!b.isConnected)continue;
          b.row=row;
          b.querySelector('span').textContent=row.title;
          b.title=(row.sub?row.sub+' · ':'')+row.title;
          b.setAttribute('aria-label',b.title);mark(b);
          const pic=page.cache.get(idx)||await photo(api.type,row.d,api.slot);
          if(order!==life||!b.isConnected)continue;
          if(!pic)throw Error('Thumbnail unavailable');
          page.cache.set(idx,pic);
          if(page.cache.size>96)page.cache.delete(page.cache.keys().next().value);
          b.querySelector('img').src=pic;b.dataset.ready='true';
          b.removeAttribute('aria-busy');b.done=true;
          if(++frames%3===0)await nudge();
        }catch(err){
          if(order!==life)continue;
          console.error('Wardrobe preview',err);b.querySelector('span').textContent='Retry';
          b.title='Retry preview';b.retry=true;b.setAttribute('aria-label','Retry preview');b.removeAttribute('aria-busy');
        }
      }
    }finally{working=false}
  };
  const lazy=new IntersectionObserver(entries=>{
    for(const e of entries){
      const b=e.target;
      if(!e.isIntersecting){visible.delete(b);queue.delete(b)}
      else if(b.isConnected&&!b.done){visible.add(b);queue.add(b)}
    }
    pump();
  },{root:shelf,rootMargin:'240px 0px'});
  function measure(){
    const a=grid.children[0];if(!a)return;
    const style=getComputedStyle(grid);
    cols=style.gridTemplateColumns.split(' ').length||4;
    if(!a.clientHeight)return;
    rowHeight=a.getBoundingClientRect().height+(parseFloat(style.rowGap)||0);
    grid.style.paddingTop=(Math.floor(shift/cols)*rowHeight)+'px';
    grid.style.paddingBottom=((Math.ceil(page.count/cols)-Math.ceil(high/cols))*rowHeight)+'px';
  }
  function windowed(start,end){
    // Align virtual pages to a full grid row, including five-column desktop layouts.
    const width=getComputedStyle(grid).gridTemplateColumns.split(' ').length||cols;
    start=Math.floor(start/width)*width;
    if(end-start>MAX){
      if(end===page.count)start+=width;
      else end=start+MAX;
    }
    for(const b of [...grid.children]){
      if(+b.dataset.index<start||+b.dataset.index>=end){
        lazy.unobserve(b);queue.delete(b);visible.delete(b);b.remove();
      }
    }
    let old=grid.children[0]?+grid.children[0].dataset.index:start;
    for(let i=old-1;i>=start;i--){const b=button(i);grid.prepend(b);lazy.observe(b)}
    for(let i=start+grid.children.length;i<end;i++){const b=button(i);grid.append(b);lazy.observe(b)}
    shift=start;high=end;measure();
  }
  function sync(){
    if(!page||!rowHeight||!grid.clientWidth)return;
    const row=Math.floor(Math.max(0,shelf.scrollTop-$('mkOptions').offsetHeight)/rowHeight);
    if(row*cols<shift+STEP&&shift>0||row*cols>high-2*STEP&&high<page.count){
      const start=Math.max(0,Math.min(page.count-MAX,Math.floor((row*cols-MAX/2)/STEP)*STEP));
      windowed(start,Math.min(start+MAX,page.count));
    }
    // Fast flings can reach the newly added bottom before the intersection observer
    // has a chance to see the sentinel leave. Check the remaining distance as well.
    if(shelf.scrollHeight-shelf.clientHeight-shelf.scrollTop<410)grow();
  }
  const grow=()=>{
    if(!page||page.count>=source.limit||page.count-high>=STEP)return;
    page.count=Math.min(source.limit,page.count+STEP);
    windowed(Math.max(0,page.count-MAX),page.count);
    more.hidden=page.count>=source.limit;
  };
  const next=new IntersectionObserver(entries=>{
    if(entries.some(e=>e.isIntersecting)&&more.isConnected&&!more.hidden)grow();
  },{root:shelf,rootMargin:'0px 0px 600px 0px'});
  shelf.addEventListener('scroll',sync,{passive:true});
  new ResizeObserver(()=>{
    if(!page)return;
    measure();
    if(shift%cols)windowed(shift,high);
    sync();
  }).observe(grid);
  more.onclick=grow;
  function stop(){
    ++life;
    if(page){page.top=shelf.scrollTop;page.shift=shift}
    lazy.disconnect();next.disconnect();queue.clear();visible.clear();
    page=null;source=null;shift=high=0;rowHeight=0;
    grid.replaceChildren();grid.style.padding='0';more.hidden=true;grid.hidden=true;
  }
  function mount(type,f,reset=false){
    stop();
    if(type==='body'||type==='gear'||type==='face'&&f.slot===2){shelf.scrollTop=0;return}
    const r=read();
    key=type+'|'+JSON.stringify(f);
    if(reset)pages.delete(key);
    const previous=pages.get(key);
    page=previous||{top:0,count:STEP,shift:0,cache:new Map(),seed:nextSeed()};
    if(type==='hair')page.cache.clear();
    pages.delete(key);pages.set(key,page);
    while(pages.size>9)pages.delete(pages.keys().next().value);
    source=listing(type,f,r,page.seed);
    page.count=Math.min(page.count,source.limit);
    grid.hidden=false;grid.dataset.kind=type;
    windowed(page.shift,Math.min(page.shift+MAX,page.count));
    more.hidden=page.count>=source.limit;
    next.observe(more);
    shelf.scrollTop=page.top;sync();
  }
  // Defer new thumbnails while the main view or exporter is using the clothes painters.
  return {mount,update,stop,pause(){paused=true},resume(){paused=false;pump()}};
}
