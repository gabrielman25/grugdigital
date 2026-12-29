// Loaded only on the Roblox Marketplace vehicle shelf. These are editable
// blueprints, deliberately separate from Studio inventory and checkout.
import {bodies,designURL,nextSeed,start,title} from './recipe.js';
import {workshop} from './queue.js';
import {thumbnails} from './scene.js';

function el(type,cls,copy) {
  const n=document.createElement(type);
  n.className=cls;if(copy)n.textContent=copy;
  return n;
}
export function displayVehicles(host,kind,signal) {
  if(signal.aborted||!host.isConnected)return;
  const actions=el('div','vg-actions'),heading=el('div','vg-heading');
  const sub=el('p','','Low-Part native vehicles. Open a build to customize and download it in Car Maker.');
  const random=el('button','vg-shuffle','Shuffle builds');
  const feed=el('div','vg-grid');feed.setAttribute('role','list');
  heading.append(el('h2','',kind?bodies[kind].name+' builds':'Vehicles'),sub);
  actions.append(heading,random);host.replaceChildren(actions,feed);
  const pool=workshop(12),all=kind?[kind]:Object.keys(bodies);
  let painter,epoch=0,observer;
  try{painter=thumbnails(380,300)}catch{ /* Links still work when WebGL is unavailable. */ }
  function fill(){
    observer?.disconnect();
    const next=++epoch;
    feed.replaceChildren();
    const pending=[];
    let running=false;
    async function work(){
      if(running)return;
      running=true;
      while(pending.length&&!signal.aborted&&next===epoch){
        const [button,c,canvas,label]=pending.shift();
        if(!button.isConnected)continue;
        try{
          const m=await pool.build(c,false);
          if(next!==epoch||signal.aborted||!button.isConnected)return;
          painter.draw(c,m,canvas);
          button.dataset.built='true';
          label.textContent=m.count.toLocaleString('en-US')+' visible Parts';
        }catch{
          label.textContent='Open in editor';
        }
        await new Promise(requestAnimationFrame);
      }
      running=false;
    }
    if(painter)observer=new IntersectionObserver(entries=>{
      for(const e of entries)if(e.isIntersecting){
        const tile=e.target;
        observer.unobserve(tile);
        pending.push([tile,...tile.job]);
      }
      work();
    },{rootMargin:'90px'});
    const used=new Set();
    for(let n=0;n<12;n++){
      let seed;
      do{seed=nextSeed()}while(used.has(seed)||seed===27);
      used.add(seed);
      const c=start(all[n%all.length],seed),name=title(c);
      const row=el('div','vg-entry');row.setAttribute('role','listitem');
      const tile=el('a','vg-car'),frame=el('div','vg-photo');
      tile.href=designURL(c);
      tile.setAttribute('aria-label','Edit '+name+' '+bodies[c.kind].name+' in Car Maker');
      const canvas=el('canvas','');canvas.width=380;canvas.height=300;
      canvas.setAttribute('aria-hidden','true');
      frame.style.setProperty('--tone',c.paint[0]);
      const label=el('span','vg-parts',painter?'Generating…':'Open in editor');
      frame.append(canvas,label);
      tile.append(frame,el('strong','',name),el('span','vg-model',bodies[c.kind].name),el('span','vg-open','Edit in Car Maker'));
      tile.job=[c,canvas,label];
      row.append(tile);feed.append(row);observer?.observe(tile);
    }
  }
  random.onclick=fill;
  signal.addEventListener('abort',()=>{
    observer?.disconnect();random.onclick=null;pool.stop();painter?.dispose();
  },{once:true});
  fill();
}
