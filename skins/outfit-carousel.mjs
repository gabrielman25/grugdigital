import {candidates,compose,slim,copy,cnv,ctx,rgba} from './garment-stage.mjs';
import {render,body} from '../minecraft-skins/posed-render.mjs';
const readImg=src=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>{const c=cnv(i.width);ctx(c).drawImage(i,0,0);resolve(c)};i.onerror=reject;i.src=src});
const layers=o=>o?{64:copy(o[64]),128:copy(o[128])}:null;
export async function readCapture(o,base){
 if(!o?.capture)return null;
 const c=o.capture;
 const [a,b]=await Promise.all([readImg(c.bare[64]),readImg(c.bare[128])]);
 return {original:{64:copy(base[64].default),128:copy(base[128].default)},bare:{64:a,128:b},top:layers(c.top),bottom:layers(c.bottom),under:!!c.under,status:{...c.status}}
}
export function selectedBase(capture,choice){
 if(!choice||!choice.generated)return null;
 const bases={};for(const n of [64,128]){const x=compose(capture,choice.shirt,choice.pants,n);bases[n]={default:x,slim:slim(x)}}return bases
}
const original={name:'Original Minecraft skin',generated:false,shirt:'original',pants:'original'};
function choices(c){
 const out=[original],p={};
 if(!c)return out;
 for(const part of ['shirt','pants']){
  const cap=c[part==='shirt'?'top':'bottom']?.[128],a=candidates(part,cap,0),b=candidates(part,cap,1),list=a.choices.slice();
  for(const x of b.choices){if(!list.some(y=>y.id===x.id)&&list.length<4)list.push(x)}
  p[part]=list;
 }
 if(p.shirt.length&&p.pants.length)for(let i=0;i<Math.min(p.shirt.length,p.pants.length);i++){const shirt=p.shirt[i],pants=p.pants[i];out.push({name:shirt.title+' & '+pants.title,generated:true,shirt,pants})}
 return out
}
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e};
let active=null;
export function cancel(){if(active)active.finish(null,true)}
export async function show({capture,base,arms,put,stillCurrent,back,onRes,size=128}){
 cancel();
 const host=document.querySelector('.deck'),strip=document.getElementById('strip');
 if(!host)return null;let current=0,target=0,items=[original],cards=[],moving=false,closed=false,results=new Map(),ready=false,gesture=null;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');
 let done;const result=new Promise(r=>done=r);const priorInert=strip.inert;
 const el=make('section');el.id='outfit-carousel';el.tabIndex=-1;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','oc-heading');
 const title=make('h2','','Your original skin');title.id='oc-heading';
 const ring=make('div','oc-ring');ring.setAttribute('aria-label','Swipe through clothing matches');
 const loading=make('div','oc-loading');loading.append(make('span','oc-loader'),make('span','','Making matching outfits…'));
 const note=make('p','oc-note','Your actual converted outfit. Swipe or use arrows for optional generated matches.');note.setAttribute('aria-live','polite');
 const controls=make('div','oc-controls'),actions=make('div','oc-actions');
 function button(text,icon,label,cls='g-btn g-btn--icon g-btn--lg'){let b=make('button',cls,text);b.type='button';if(icon){const i=make('i');i.dataset.gIcon=icon;b.prepend(i)}if(label)b.setAttribute('aria-label',label);return b}
 const prev=button('','arrow_left','Previous outfit'),next=button('','arrow_right','Next outfit'),count=make('span','oc-count','1 / 1');count.setAttribute('role','status');controls.append(prev,count,next);
 const goBack=button('','arrow_left','Back to username'),useOriginal=button('Use original',null,null,'g-btn'),nextStep=button('Next',null,'Continue with selected skin','g-btn g-btn--primary g-btn--lg');
 const res=make('div','res');res.dataset.r=size;res.setAttribute('role','group');res.setAttribute('aria-label','Skin size');
 for(const n of [64,128]){const b=button(n===64?'8x':'16x',null,null,'');b.dataset.r=n;b.setAttribute('aria-pressed',String(n===size));b.onclick=()=>{if(size!==n){size=n;onRes(size);updateRes();renderAll()}};res.append(b)}
 const fits=make('p','oc-compat',size===128?'Bedrock only':'Java and Bedrock');
 actions.append(goBack,res,useOriginal,nextStep);el.append(title,ring,loading,controls,note,actions,fits);strip.inert=true;host.append(el);window.GRUG?.hydrate(el);el.focus({preventScroll:true});
 const cleanup=()=>{closed=true;el.remove();strip.inert=priorInert;document.removeEventListener('keydown',keydown);if(active?.el===el)active=null};
 const finish=(choice,canceled=false)=>{if(closed)return;cleanup();done(canceled?null:choice)};
 active={el,finish};
 const alive=()=>!closed&&stillCurrent();
 const mod=n=>(n%items.length+items.length)%items.length;
 const off=(i,at)=>{let n=mod(i-at);return n>Math.floor(items.length/2)?n-items.length:n};
 function coords(offset){
  const a=Math.abs(offset),sign=Math.sign(offset);
  return {transform:`translate(-50%,-50%) translateX(calc(var(--step) * ${offset})) translateZ(calc(var(--depth) * ${-a})) rotateY(${-sign*(a?12+a*5:0)}deg)`,opacity:a===2?.76:1,z:10-a}
 }
 function place(card,offset,instant=false){
  const p=coords(offset);if(instant)card.slot.classList.add('oc-reposition');card.slot.dataset.offset=offset;card.slot.style.transform=p.transform;card.slot.style.opacity=p.opacity;card.slot.style.zIndex=p.z;card.b.setAttribute('aria-pressed',String(offset===0));card.b.tabIndex=offset===0?0:-1;if(instant){void card.slot.offsetWidth;card.slot.classList.remove('oc-reposition')}
 }
 function placeAll(instant=false){cards.forEach(c=>place(c,off(c.i,current),instant))}
 function skin(item){
  const key=[items.indexOf(item),size,arms].join('|');if(results.has(key))return results.get(key);
  let c=item.generated?selectedBase(capture,item)[size][arms]:base[size][arms];let s=put?.(c,arms==='slim');
  if(!s?.rgba)s={rgba:rgba(c),size};const cv=cnv(360);
  render(cv,body(s.rgba,s.size/64,arms==='slim'),{yaw:-.4,pitch:.087,at:[0,-8,0],zoom:.43,dist:90,size:360});
  results.set(key,cv);return cv
 }
 function draw(card){const c=skin(items[card.i]),g=card.c.getContext('2d');card.c.width=c.width;card.c.height=c.height;g.drawImage(c,0,0)}
 function renderAll(){for(const c of cards)draw(c)}
 function card(item,i){
  const slot=make('div','oc-slot'),b=make('button','oc-card');b.type='button';b.dataset.original=String(!item.generated);b.dataset.index=i;b.setAttribute('aria-label',(item.generated?'Generated match: ':'Original: ')+item.name);
  const badge=make('span','oc-badge',item.generated?'Generated match':'Original skin'),c=make('canvas'),t=make('span','oc-title',item.name);
  b.append(badge,c,t);slot.append(b);ring.append(slot);
  b.onclick=()=>{if(suppressClick){suppressClick=false;return}rotateTo(i)};
  b.onpointermove=e=>{if(reduced.matches||!fine.matches||e.pointerType!=='mouse')return;const r=b.getBoundingClientRect();b.style.setProperty('--rx',((.5-(e.clientY-r.top)/r.height)*9).toFixed(2)+'deg');b.style.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*10).toFixed(2)+'deg')};
  b.onpointerleave=()=>{b.style.removeProperty('--rx');b.style.removeProperty('--ry')};
  const out={slot,b,c,i};cards.push(out);draw(out);return out
 }
 function updateRes(){res.dataset.r=size;for(const b of res.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.r===size));fits.textContent=size===128?'Bedrock only':'Java and Bedrock'}
 function label(){const p=items[current];title.textContent=p.generated?'Generated match':'Your original skin';note.textContent=p.generated?'A new outfit based on your captured clothing colors, not your actual Roblox clothing.':items.length===1&&ready?'No complete clothing match was available. Your original remains ready.':'Your actual converted outfit. Swipe or use arrows for optional generated matches.';count.textContent=(current+1)+' / '+items.length;useOriginal.hidden=current===0;prev.disabled=next.disabled=!ready||items.length<2}
 function delay(ms){return new Promise(r=>setTimeout(r,ms))}
 async function rotateTo(i){
  if(!alive()||!ready||items.length<2)return;target=mod(i);if(moving)return;moving=true;nextStep.disabled=true;
  try{
   while(alive()&&target!==current){
    let delta=off(target,current),step=Math.sign(delta),nextIndex=mod(current+step),prior=current;
    if(reduced.matches){current=target;placeAll(true);label();break}
    // The wrapping rear card exits at the deepest edge. It is moved to the opposite edge only while transparent, never across the center.
    const crossing=cards.find(c=>off(c.i,prior)===-2*step&&off(c.i,nextIndex)===2*step);
    if(crossing){crossing.slot.style.opacity=0;crossing.slot.style.pointerEvents='none'}
    current=nextIndex;for(const c of cards)if(c!==crossing)place(c,off(c.i,current));
    label();if(crossing){await delay(200);if(!alive())break;place(crossing,off(crossing.i,current),true);crossing.slot.style.opacity=0;void crossing.slot.offsetWidth;crossing.slot.style.opacity=coords(off(crossing.i,current)).opacity;crossing.slot.style.pointerEvents=''}
    await delay(crossing?240:440)
   }
  }finally{moving=false;nextStep.disabled=false}
 }
 let suppressClick=false;
 ring.addEventListener('pointerdown',e=>{if(e.button!==0)return;gesture={x:e.clientX,y:e.clientY,id:e.pointerId};suppressClick=false});
 ring.addEventListener('pointerup',e=>{if(!gesture)return;const d=e.clientX-gesture.x,v=e.clientY-gesture.y;gesture=null;if(Math.abs(d)>35&&Math.abs(d)>Math.abs(v)*1.15){suppressClick=true;rotateTo((moving?target:current)+(d<0?1:-1));setTimeout(()=>suppressClick=false,250)}});
 ring.addEventListener('pointercancel',()=>gesture=null);
 function keydown(e){if(!alive())return;if(e.key==='Escape'){e.preventDefault();finish(null,true);back();return}if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotateTo((moving?target:current)+(e.key==='ArrowLeft'?-1:1))}if(e.key==='Tab'){const focusables=[...el.querySelectorAll('button:not([disabled]):not([hidden])')].filter(b=>b.tabIndex>=0);if(!focusables.length)return;const i=focusables.indexOf(document.activeElement);if(e.shiftKey&&(i===0||i<0)){e.preventDefault();focusables.at(-1).focus()}else if(!e.shiftKey&&i===focusables.length-1){e.preventDefault();focusables[0].focus()}}}
 document.addEventListener('keydown',keydown);
 prev.onclick=()=>rotateTo((moving?target:current)-1);next.onclick=()=>rotateTo((moving?target:current)+1);
 useOriginal.onclick=()=>rotateTo(0);goBack.onclick=()=>{finish(null,true);back()};nextStep.onclick=()=>{if(!alive())return;finish(items[current])};
 card(original,0);placeAll(true);label();await frame();
 // Original is visible and selectable immediately; an optional generation failure never blocks the original path.
 if(alive())try{const generated=choices(capture);if(alive()){items=generated;for(let i=1;i<items.length;i++)card(items[i],i);placeAll(true)}}catch(e){console.warn('Optional outfit matches unavailable');items=[original];for(const c of cards.slice(1))c.slot.remove();cards=cards.slice(0,1);placeAll(true)}
 if(alive()){ready=true;loading.hidden=true;label()}
 return result
}
