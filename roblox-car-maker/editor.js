import {
  VERSION,bodies,start,variantFromURL,nextSeed,readRecipe,slots,finishes,colors,ranges,
  wheels,kits,graphics,driveModes,exhausts,assemblies,keyOf,title
} from './recipe.js';
import {workshop} from './queue.js';
import {modelXML,partCount} from './native.js';

const $=selector=>document.querySelector(selector);
const $all=selector=>Array.from(document.querySelectorAll(selector));
const garage=workshop(18),past=[],future=[],kept=new Map();
let state=variantFromURL(location.href),model=null,viewer,thumbs,previewError,token=0,editGroup='',boostView;
let messageTimer,paintFrame,thumbFrame,bake,holdTimer;
const panel=$('.fields'), exportBtn=$('#download');
const said=(s,at)=>GRUG.said(s,{at});
const note=(s,where='#message')=>{
  const el=$(where);el.textContent=s;el.hidden=!s;
  clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.hidden=true,9000);
};
const read=k=>k.startsWith('p:')?state.paint[+k.slice(2)]:state[k];
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const ready=()=>!!model&&model.key===keyOf(state);
const name=()=>('Grug-'+title(state)).replaceAll(' ','-');
function status(s){if($('#metric').textContent!==s)$('#metric').textContent=s}
function gating() {
  const ok=ready();
  exportBtn.disabled=$('#glb').disabled=!ok;
  $('#boost').disabled=!ok||!viewer||!state.nitro;
  $('#undo').disabled=!past.length;
  $('#redo').disabled=$('#redoFile').disabled=!future.length;
}
function drawing() {
  const l=$('#stage');
  if(!ready())return;
  if(viewer)viewer.show(state,model);
  l.dataset.ready='true';
  l.dataset.builds=garage.stats.builds;
  l.dataset.parts=partCount(state,model);
  $('#waiting').hidden=true;
  $('#failure').hidden=!previewError;
  if(previewError)$('#failure').textContent=previewError;
  status(partCount(state,model).toLocaleString('en-US')+' parts');
  pictures();
  const target=$('[data-body="'+state.kind+'"] canvas');
  if(thumbs&&target) {
    cancelAnimationFrame(thumbFrame);
    thumbFrame=requestAnimationFrame(()=>{
      if(ready()&&target.closest('button').dataset.body===state.kind&&$('#cars').hidden===false)
        thumbs.draw(state,model,target);
    });
  }
  gating();
}
async function build() {
  const key=keyOf(state);
  if(ready()) {
    clearTimeout(holdTimer);
    cancelAnimationFrame(paintFrame);paintFrame=requestAnimationFrame(drawing);
    gating();return;
  }
  gatePending();
  if(key===bake)return;
  const id=++token;
  bake=key;
  try{
    const m=await garage.build(state);
    if(id!==token)return;
    bake=null;
    if(key!==keyOf(state))return;
    model=m;clearTimeout(holdTimer);drawing();
  }catch(e){
    if(id!==token)return;
    bake=null;clearTimeout(holdTimer);
    $('#waiting').hidden=true;$('#failure').hidden=false;
    $('#failure').textContent='Couldn’t build this design. '+e.message;
    status('');gating();
  }
}
function gatePending(){
  $('#stage').dataset.ready='false';$('#failure').hidden=true;
  status('');gating();
  clearTimeout(holdTimer);holdTimer=setTimeout(()=>{if(!ready())$('#waiting').hidden=false},150);
}
function record(next,group=''){
  if(equal(next,state))return;
  if(!group||editGroup!==group) {
    past.push(state);if(past.length>45)past.shift();
  }
  future.length=0;editGroup=group;
  apply(next);
}
function apply(next) {
  if(viewer?.animating&&keyOf(next)!==keyOf(state))viewer.previewBoost(false);
  state=next;kept.set(state.kind,state);sync();build();
}
function undo(back=true){
  const a=back?past:future,b=back?future:past;
  if(!a.length)return;
  b.push(state);editGroup='';apply(a.pop());
}
function field(key,val,group=''){
  const next={...state};
  if(key.startsWith('p:')){
    next.paint=state.paint.slice();next.paint[+key.slice(2)]=val;
  }else next[key]=val;
  if(key==='graphic'&&val==='Number')next.decal=null;
  record(next,group);
}

function swatch(k,label) {
  return '<div><label for="k-'+k+'">'+label+'</label><input id="k-'+k+'" type="color" data-key="'+k+'" aria-label="'+label+' color"></div>';
}
function choose(k,label,values,names=values,kind='fill') {
  return '<div><span class="mk-name">'+label+'</span><select data-seg="'+kind+'" data-key="'+k+'" aria-label="'+label+'">'+values.map((x,i)=>
    '<option value="'+x+'" data-short="'+names[i]+'">'+x+'</option>').join('')+'</select></div>';
}
function tiles(k,values,names=values) {
  return values.map((x,i)=>'<button type="button" class="tile" data-pick="'+k+'" data-value="'+x+'"><span class="thumb"><canvas aria-hidden="true"></canvas></span><span class="caption">'+names[i]+'</span></button>').join('');
}
function slider(k,label,unit='') {
  const [lo,hi,step]=ranges[k];
  return '<div class="mk-slide"><label for="k-'+k+'">'+label+'</label><output aria-hidden="true"></output><input id="k-'+k+'" type="range" min="'+lo+'" max="'+hi+
    '" step="'+step+'" data-key="'+k+'" data-unit="'+unit+'"></div>';
}
function toggle(k,label) {
  return '<label class="mk-switch">'+label+'<input role="switch" class="g-switch" type="checkbox" data-key="'+k+'"></label>';
}
// The small pictures are this very car with one thing changed, drawn by the same renderer as the big one.
const looks={kit:{az:Math.PI-.8,el:.42,zoom:.9},wheel:{az:-1.35,el:.12,zoom:2.7,wheel:true},graphic:{az:-.8,el:.62,zoom:1.08}};
let picturing=0;
async function pictures(){
  if(!thumbs||!ready())return;
  const id=++picturing;
  await new Promise(done=>setTimeout(done,140));
  if(id!==picturing||!ready())return;
  if(!$('#style').hidden)for(const b of $all('[data-finish]')){
    const c={...state,paint:colors(+b.dataset.finish)},key=JSON.stringify([keyOf(c),c.headlights]),el=b.querySelector('canvas');
    if(el.dataset.key!==key){thumbs.draw(c,model,el);el.dataset.key=key;}
  }
  for(const b of $all('[data-pick]')){
    if(b.closest('[role=tabpanel]').hidden)continue;
    const k=b.dataset.pick,c={...state,[k]:b.dataset.value},el=b.querySelector('canvas');
    if(k==='graphic')c.decal=null;
    const key=JSON.stringify([keyOf(c),c.paint]);
    if(el.dataset.key===key)continue;
    try{const m=await garage.build(c,false);if(id!==picturing)return;thumbs.draw(c,m,el,looks[k]);el.dataset.key=key;}catch{}
    await new Promise(requestAnimationFrame);
    if(id!==picturing)return;
  }
}
function display(k,v,unit){
  if(k==='wheelSize')return ['Small','Standard','Large'][v+1];
  if(k==='ride')return v===0?'Stock':v>0?'+'+v:'−'+-v;
  if(k==='number')return String(v).padStart(2,'0');
  return String(v)+unit;
}
function controls(){
  $('#finishes').innerHTML=finishes.map(([label],i)=>'<button type="button" class="tile" title="'+label+'" aria-label="'+label+
    ' paint" data-finish="'+i+'"><span class="thumb"><canvas aria-hidden="true"></canvas></span></button>').join('');
  $('#swatches').innerHTML=['Body','Trim','Stripe','Windows','Tires','Rims'].map((x,i)=>swatch('p:'+i,x)).join('');
  $('#patterns').innerHTML=tiles('graphic',graphics,['None','Stripes','Sweep','Checkers','Number']);
  $('#racingNumber').innerHTML=slider('number','Number');
  $('#parts').innerHTML='<div><span class="mk-name">Body kit</span><div class="mk-tiles two">'+tiles('kit',kits,['Plain','Lip','Wing','Roof rails'])+
    '</div></div><div><span class="mk-name">Wheels</span><div class="mk-tiles four">'+tiles('wheel',wheels,['Spokes','Cross','Disc','Trail'])+'</div></div>'+
    slider('wheelSize','Wheel size')+slider('ride','How high it sits')+toggle('scoop','Hood scoop')+choose('assembly','Built from',assemblies,['Smooth panels','Blocks']);
  $('#power').innerHTML=slider('top','Top speed')+slider('accel','Speeds up')+slider('braking','Brakes')+
    slider('steer','Turning','°')+slider('grip','Grip')+choose('drive','Powered wheels',driveModes);
  $('#suspension').innerHTML=slider('travel','Wheel bounce')+slider('spring','Spring strength')+slider('damping','Settles');
  $('#illumination').innerHTML=toggle('headlights','Headlights')+slider('beam','Headlight brightness')+
    toggle('underglow','Underglow')+slider('glow','Glow brightness')+
    '<div class="mk-dots three">'+swatch('p:6','Headlights')+swatch('p:7','Tail lights')+swatch('glowColor','Underglow')+'</div>';
  $('#nitro').innerHTML=toggle('nitro','Boost')+'<div class="boostRow">'+swatch('boostColor','Color')+choose('trail','Trail',exhausts)+'</div>'+
    slider('plume','Trail length')+slider('power','Extra speed','%')+slider('duration','Lasts',' s')+slider('cooldown','Recharges',' s');
  $('#styles').innerHTML=Object.entries(bodies).map(([k,b])=>'<button type="button" class="tile bodyChoice" data-body="'+k+
    '"><span class="thumb"><canvas aria-hidden="true" width="300" height="200"></canvas></span><span class="caption">'+b.name+'</span></button>').join('');
  for(const el of panel.querySelectorAll('select[data-seg]'))MK.seg(el);
  panel.addEventListener('input',e=>{
    const el=e.target,k=el.dataset.key;
    if(!k)return;
    const val=el.type==='checkbox'?el.checked:el.type==='range'?Number(el.value):el.value;
    field(k,val,k);
  });
  panel.addEventListener('change',()=>editGroup='');
  panel.addEventListener('focusout',()=>editGroup='');
  panel.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if(b?.dataset.finish)record({...state,paint:colors(+b.dataset.finish)});
    if(b?.dataset.pick)field(b.dataset.pick,b.dataset.value);
  });
  $('#styles').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const k=b.dataset.body;
    if(k!==state.kind){const n=kept.get(k)||{...start(k),assembly:bodies[k].nativeOnly?'Native panels':state.assembly};record(n);}
  });
}
function sync() {
  const f=finishes.findIndex((_,i)=>equal(colors(i),state.paint));
  $('#finishName').textContent=f<0?'Custom':finishes[f][0];
  for(const el of $all('[data-finish]'))el.setAttribute('aria-pressed',+el.dataset.finish===f);
  for(const el of $all('[data-body]'))el.setAttribute('aria-pressed',el.dataset.body===state.kind);
  for(const el of $all('[data-pick]'))el.setAttribute('aria-pressed',el.dataset.value===state[el.dataset.pick]);
  for(const el of $all('[data-key]')){
    const k=el.dataset.key,v=read(k);
    if(el.type==='checkbox')el.checked=v;
    else if(el.value!==String(v))el.value=String(v);
    if(el.type==='range'){
      const label=display(k,v,el.dataset.unit);
      el.previousElementSibling.textContent=label;el.setAttribute('aria-valuetext',label);
    }else if(el.type==='color')el.parentNode.style.setProperty('--paint',v);
    if(el.closest('#nitro')&&k!=='nitro')el.closest('.boostRow,.mk-slide').hidden=!state.nitro;
    if(k==='glow')el.parentNode.hidden=!state.underglow;
    if(k==='beam')el.parentNode.hidden=!state.headlights;
  }
  const mode=$('[data-key=assembly]');if(mode){mode.disabled=!!bodies[state.kind].nativeOnly;mode.parentNode.hidden=mode.disabled;}
  $('#racingNumber').hidden=state.graphic!=='Number';
  $('#modelName').textContent=title(state);
  $('#fileTitleDetails').textContent=title(state)+' · '+bodies[state.kind].name+' · Seed '+state.seed;
  $('#clearImg').hidden=$('#decal').hidden=!state.decal;
  $('#chooseImg span').textContent=state.decal?'Change it':'Your picture on the doors';
  if(state.decal){
    const ctx=$('#decal').getContext('2d');ctx.clearRect(0,0,16,8);
    Array.from(state.decal).forEach((n,i)=>{
      if(+n){ctx.fillStyle=state.paint[+n-1];ctx.fillRect(i%16,i>>4,1,1)}
    });
  }
  gating();
}
function tab(button,focus=false) {
  for(const el of $all('[role=tab]')) {
    const active=el===button;
    el.setAttribute('aria-selected',active);el.tabIndex=active?0:-1;
    document.getElementById(el.getAttribute('aria-controls')).hidden=!active;
  }
  if(focus)button.focus();
  panel.scrollTop=0;
  pictures();
}
function connect(){
  const tabs=$all('[role=tab]');
  tabs.forEach((el,i)=>{
    el.onclick=()=>tab(el);
    el.onkeydown=e=>{
      if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
        e.preventDefault();
        tab(tabs[e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowLeft'?-1:1)+tabs.length)%tabs.length],true);
      }
    };
  });
  $('#roll').onclick=()=>{
    const n={...start(state.kind,nextSeed()),assembly:state.assembly};
    if(state.decal){n.decal=state.decal;if(n.graphic==='Number')n.graphic='None'}
    record(n);
  };
  $('#undo').onclick=()=>undo();
  $('#redo').onclick=()=>undo(false);
  $('#startOver').onclick=()=>{record({...start(state.kind),assembly:state.assembly})};
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||$('dialog[open]')||e.target.matches('input,select,[contenteditable]'))return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo(!e.shiftKey)}
  });
  $('#reset').onclick=()=>viewer?.reset();
  $('#around').onclick=()=>viewer?.spin(Math.PI/2);
  $('#zoomIn').onclick=()=>viewer?.zoom(1.13);
  $('#zoomOut').onclick=()=>viewer?.zoom(1/1.13);
  $('#boost').onclick=()=>{
    if(!ready()||!viewer)return;
    if(viewer.animating){viewer.previewBoost(false);return}
    boostView={...viewer.orbit};viewer.rear();viewer.zoom(.82);
    viewer.previewBoost(true);$('#boost').setAttribute('aria-pressed','true');
  };
  for(const b of $all('[data-dialog]'))b.onclick=()=>document.getElementById(b.dataset.dialog).showModal();
  for(const b of $all('dialog .close,dialog [data-close]'))b.onclick=()=>b.closest('dialog').close();
  for(const d of $all('dialog'))d.addEventListener('click',e=>{
    if(e.target!==d)return;
    const b=d.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
  });
}
function save(bytes,ext,type,file=name()){
  const a=document.createElement('a'),url=URL.createObjectURL(new Blob([bytes],{type}));
  a.href=url;a.download=file+'.'+ext;document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),45000);
}
function files(){
  exportBtn.onclick=()=>{
    if(!ready())return;
    try{
      const xml=modelXML(state,model);
      save(xml,'rbxmx','application/xml');
      $('#guide').showModal();
    }catch(e){note(e.message)}
  };
  $('#glb').onclick=async()=>{
    if(!ready())return;
    try{
      const {glb}=await import('./glb.js');
      if(!ready())return;
      save(glb(state,model),'glb','model/gltf-binary');
      said('Saved',$('#glb'));
    }catch(e){note('That model could not be made. Try again.')}
  };
  $('#save').onclick=()=>{save(JSON.stringify(state,null,2),'json','application/json');said('Saved',$('#save'))};
  $('#load').onclick=()=>$('#recipeFile').click();
  $('#recipeFile').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    try{
      if(f.size>48000)throw Error();
      record(readRecipe(JSON.parse(await f.text())));note('');
    }catch{note('Choose a car you saved here.')}
  };
  $('#clearImg').onclick=()=>field('decal',null);
  $('#chooseImg').onclick=()=>$('#imgFile').click();
  $('#imgFile').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    let bitmap;
    try{
      if(!['image/webp','image/png','image/jpeg'].includes(f.type)||f.size>8*1024*1024)
        throw Error('Choose a PNG, WebP or JPEG under 8 MB.');
      bitmap=await createImageBitmap(f);
      if(bitmap.width*bitmap.height>33554432)throw Error('Choose an image under 32 megapixels.');
      const ratio=Math.min(16/bitmap.width,8/bitmap.height);
      const w=Math.max(1,Math.round(bitmap.width*ratio)),h=Math.max(1,Math.round(bitmap.height*ratio));
      const temp=document.createElement('canvas');temp.width=16;temp.height=8;
      const ctx=temp.getContext('2d',{willReadFrequently:true});
      ctx.imageSmoothingEnabled=false;ctx.drawImage(bitmap,(16-w)>>1,(8-h)>>1,w,h);
      const {data}=ctx.getImageData(0,0,16,8);
      const palette=state.paint.map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)));
      let decal='';
      for(let i=0;i<128;i++){
        if(data[4*i+3]<128){decal+='0';continue}
        const d=palette.map(rgb=>rgb.reduce((sum,v,j)=>sum+(v-data[4*i+j])**2,0));
        decal+=d.indexOf(Math.min(...d))+1;
      }
      if(!/[1-8]/.test(decal))throw Error('The decal is transparent at this scale. Try a bolder image.');
      record({...state,decal,graphic:state.graphic==='Number'?'None':state.graphic});
      note('','#doorSays');
    }catch(e){note(e instanceof DOMException?'That picture could not be opened. Try a PNG.':e.message,'#doorSays')}
    finally{bitmap?.close()}
  };
}

function previews(){
  const host=$('#styles'), wait=new Set(), observer=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting&&!e.target.dataset.preview){wait.add(e.target);observer.unobserve(e.target);}
    pump();
  },{root:panel,rootMargin:'120px 0px'});
  let drawingThumbs=false;
  async function pump(){
    if(drawingThumbs)return;drawingThumbs=true;
    while(wait.size){
      const button=wait.values().next().value;wait.delete(button);
      const kind=button.dataset.body,c=kept.get(kind)||start(kind);
      if(kind===state.kind){button.dataset.preview='1';continue;}
      try{
        const m=await garage.build(c,false);
        if(kind!==state.kind&&(!kept.has(kind)||equal(kept.get(kind),c))){thumbs.draw(c,m,button.querySelector('canvas'));button.dataset.preview='1';}
      }catch{button.title='Select to build this vehicle.';}
      await new Promise(requestAnimationFrame);
    }
    drawingThumbs=false;
  }
  for(const button of host.querySelectorAll('button'))observer.observe(button);
  window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
}
async function boot(){
  controls();connect();files();kept.set(state.kind,state);sync();
  const scene=import('./scene.js'),first=build();
  try{
    const mod=await scene;
    viewer=new mod.Stage($('#view'));
    viewer.onEnd=()=>{
      $('#boost').setAttribute('aria-pressed','false');
      if(boostView){viewer.orbit=boostView;boostView=null;viewer.ask()}
    };
    thumbs=mod.thumbnails();
    await first;
    if(ready()&&viewer.model!==model)drawing();
    previews();pictures();
  }catch{
    previewError='The picture needs WebGL 2. You can still change and download your car.';
    $('#view').hidden=true;for(const el of $all('.tile canvas'))el.hidden=true;
    $('#failure').hidden=false;$('#failure').textContent=previewError;
    await first;gating();
  }
}
window.addEventListener('pagehide',e=>{
  if(!e.persisted){garage.stop();viewer?.dispose();thumbs?.dispose()}
});
boot();
