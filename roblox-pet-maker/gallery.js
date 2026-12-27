/* Infinite, deterministic variations of genuine Pet Maker recipes.
   One reusable preview, a small thumbnail LRU and a window of live rows.
   All other results can be reconstructed from the section and index. */
(() => {
  'use strict';
  const D=PetDesign,cols=4,page=24;
  function random(seed){
    let u=seed>>>0;
    return ()=>{
      u=u+0x6d2b79f5|0;
      let v=Math.imul(u^u>>>15,1|u);
      v=v+Math.imul(v^v>>>7,61|v)^v;
      return ((v^v>>>14)>>>0)/4294967296;
    };
  }
  function recipe(section,index,surface,blink){
    const psx=section==='psx',mix=section==='mix',pool=psx?D.grugs:mix?D.mixes:D.cubes;
    const cycle=Math.floor(index/pool.length),ordinal=index%pool.length;
    const seed=psx?0x6571a4:mix?0x916ac3:0xa167fc;
    // Each cycle is a permutation, so one species cannot crowd out others.
    const order=pool.map((_,j)=>j),choose=random(seed^Math.imul(cycle+1,7919));
    for(let j=order.length-1;j>0;j--){
      const k=Math.floor(choose()*(j+1));
      [order[j],order[k]]=[order[k],order[j]];
    }
    const id=order[ordinal],entry=pool[id],rng=random(seed+Math.imul(index+1,104729));
    const start=mix?entry.design:D.fresh(section,entry);
    const variation=D.shuffle(start,mix?'coat':null,true,rng);
    // Rotate across every real colorway before a species repeats one.
    const scheme=D.colorways[(id*7+cycle*5+seed)%D.colorways.length];
    const colored=D.paint(variation,scheme);
    if(!psx){
      // The same colorway first returns with a different silhouette. Rotate
      // through the authored finishes and eye pieces on subsequent passes.
      const pass=Math.floor(cycle/D.colorways.length);
      colored.form=Object.keys(D.forms)[(pass+id+cycle%12)%4];
      colored.finish=Object.keys(D.finishes)[(Math.floor(pass/4)+id+cycle%12)%4];
      if(pass>=4){
        colored.eyes=D.eyeChoices[D.rollEyes(rng())]||colored.id;
        // Add a second real Grug trim variation to very deep pages.
        const trims=Object.values(PET_ASSETS.palette.thing);
        colored.trim=trims[(trims.indexOf(colored.trim)+Math.floor(pass/4))%trims.length];
      }
    }
    const design=D.validate({...colored,surface,blink});
    const pet=mix?entry.label:D.name(design);
    return {design,label:scheme[0]+' '+pet};
  }

  function create(panel,{tile,read,busy,announce}){
    const sections=Object.fromEntries(['cube','psx','mix'].map(k=>[k,{total:page,scroll:0}]));
    const cache=new Map();
    let root=null,section=null,state=null,unit=1,lastWidth=0;
    let frame=0,wake=0,rendering=false,thumb=null,activeKey=null;
    const rows=new Map();
    const fallback='<button class="g-btn more-pets" type="button" data-act="more">Load more pets</button>';
    const markup=kind=>'<div class="group-head"><h3>More '+({cube:'cube pets',psx:'PSX pets',mix:'mixes'})[kind]+
      '</h3></div><div class="feed" aria-label="Generated pets"></div>'+fallback;
    const variation=i=>recipe(section,i,read().surface,read().blink);
    function close(){
      if(root&&state)state.scroll=panel.scrollTop;
      cancelAnimationFrame(frame);clearTimeout(wake);frame=wake=0;
      root=null;state=null;section=null;rows.clear();
    }
    function size(){
      const sample=panel.querySelector('.gallery'),style=getComputedStyle(sample);
      lastWidth=root.clientWidth;
      const gap=parseFloat(style.columnGap),tile=(lastWidth-gap*(cols-1))/cols;
      const font=parseFloat(getComputedStyle(sample.querySelector('.tile>span:last-child')).fontSize);
      unit=Math.ceil(tile+font*2.35+parseFloat(style.rowGap)+7);
      root.style.height=Math.ceil(state.total/cols)*unit+'px';
    }
    function mount(kind,forceTop=false){
      if(!sections[kind]||!panel.querySelector('.feed'))return;
      section=kind;state=sections[kind];root=panel.querySelector('.feed');
      size();
      if(forceTop)state.scroll=0;
      panel.scrollTop=state.scroll;
      draw(false);
    }
    function near(){
      if(!root)return [];
      const box=panel.getBoundingClientRect(),pad=unit*.55;
      return [...root.querySelectorAll('[data-preview]')].map(node=>{
        const b=node.getBoundingClientRect();
        const visible=b.bottom>box.top&&b.top<box.bottom;
        return {node,distance:Math.abs((b.top+b.bottom-box.top-box.bottom)/2)+(visible?0:unit*2),
          close:b.bottom>box.top-pad&&b.top<box.bottom+pad};
      }).filter(x=>x.close).sort((a,b)=>a.distance-b.distance);
    }
    function photo(node,url){
      node.classList.remove('feed-pending');node.removeAttribute('data-preview');
      const img=document.createElement('img');img.alt='';img.src=url;node.prepend(img);
    }
    function cachePhoto(key,url){
      cache.delete(key);cache.set(key,url);
      if(cache.size>60)cache.delete(cache.keys().next().value);
      for(const n of root?.querySelectorAll('[data-preview]')||[])if(n.dataset.preview===key)photo(n,url);
    }
    function schedule(ms=24){
      if(!root||rendering||wake||document.hidden)return;
      wake=setTimeout(()=>{wake=0;produce();},ms);
    }
    async function produce(){
      if(rendering||!root||document.hidden)return;
      const next=near()[0]?.node;
      if(!next)return;
      if(busy()){schedule(120);return;}
      const key=next.dataset.preview;
      if(cache.has(key)){photo(next,cache.get(key));schedule();return;}
      const row=Number(next.closest('button').dataset.value),d=variation(row).design;
      rendering=true;activeKey=key;
      try{
        const model=await PetModel.build(d,null,true);
        if(!thumb)thumb=new PetStage(PetModel.canvas(160));
        thumb.fill=.87;thumb.set(model);
        // Read on the same frame. No hidden animation or extra WebGL
        // context per item. Capture the exact mesh, finish and UVs.
        cachePhoto(key,thumb.surface.toDataURL('image/webp',.85));
      }catch(e){
        if(e.name!=='AbortError'&&next.isConnected){
          next.classList.remove('feed-pending');next.removeAttribute('data-preview');
          const text=document.createElement('small');text.textContent='Tap to retry';next.prepend(text);
        }
      }finally{rendering=false;activeKey=null;schedule(40);}
    }
    function makeRow(r){
      const el=document.createElement('div'),buttons=[];
      el.className='gallery feed-row';el.style.top=(r*unit)+'px';
      for(let j=0;j<cols;j++){
        const i=r*cols+j,{design,label}=variation(i);
        const chosen=JSON.stringify(design)===JSON.stringify(read());
        buttons.push(tile(label,'morePet',i,chosen,'',label+' · pet '+(i+1)));
      }
      el.innerHTML=buttons.join('');
      for(const button of el.children){
        const key=section+'/'+button.dataset.value+'/'+read().surface;
        const pic=button.querySelector('.picture');
        if(cache.has(key)){
          const url=cache.get(key);cache.delete(key);cache.set(key,url);photo(pic,url);
        }else{pic.classList.add('feed-pending');pic.dataset.preview=key;}
      }
      return el;
    }
    function more(focus){
      if(!root)return;
      const start=state.total;state.total+=page;size();
      if(focus){
        panel.scrollTop+=root.getBoundingClientRect().top-panel.getBoundingClientRect().top+start/cols*unit;
        draw(false);root.querySelector('[data-value="'+start+'"]')?.focus({preventScroll:true});
        announce('Loaded '+page+' more pets.');
      }
    }
    function draw(append=true){
      frame=0;if(!root)return;
      if(root.clientWidth!==lastWidth)size();
      const b=panel.getBoundingClientRect(),feed=root.getBoundingClientRect();
      const from=b.top-feed.top,to=b.bottom-feed.top;
      if(append&&root.nextElementSibling!==document.activeElement&&feed.bottom<=b.bottom+Math.max(160,unit*1.4))more(false);
      const start=Math.max(0,Math.floor(from/unit)-2);
      const end=Math.min(state.total/cols,Math.ceil(to/unit)+2);
      for(const [r,node] of rows){
        if((r<start||r>=end)&&!node.contains(document.activeElement)){node.remove();rows.delete(r);}
        else node.style.top=r*unit+'px';
      }
      // Insert in reading order, without tearing down focused or visible tiles.
      for(let r=start;r<end;r++){
        if(rows.has(r))continue;
        const el=makeRow(r);
        const after=[...rows.keys()].filter(v=>v>r).sort((a,b)=>a-b)[0];
        root.insertBefore(el,rows.get(after)||null);rows.set(r,el);
      }
      state.scroll=panel.scrollTop;
      if(activeKey&&!busy()&&![...root.querySelectorAll('[data-preview]')].some(n=>n.dataset.preview===activeKey)){
        PetModel.cancel(true);
      }
      schedule();
    }
    const scroll=()=>{if(root&&!frame)frame=requestAnimationFrame(()=>draw());};
    panel.addEventListener('scroll',scroll,{passive:true});
    new ResizeObserver(scroll).observe(panel);
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden)PetModel.cancel(true);else scroll();
    });
    return {close,markup,mount,more,variation};
  }
  window.PetGallery={create,recipe};
})();
