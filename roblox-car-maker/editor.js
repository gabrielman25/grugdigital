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
const note=(s,time=3800)=>{
  const el=$('#message');el.textContent=s;el.hidden=false;
  clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.hidden=true,time);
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
  status(partCount(state,model).toLocaleString('en-US')+' Parts · '+bodies[state.kind].name+' · '+state.assembly);
  const target=$('[data-body="'+state.kind+'"] canvas');
  if(thumbs&&target) {
    cancelAnimationFrame(thumbFrame);
    thumbFrame=requestAnimationFrame(()=>{
      if(ready()&&target.closest('button').dataset.body===state.kind)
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
    status('Try another style');gating();
  }
}
function gatePending(){
  $('#stage').dataset.ready='false';$('#failure').hidden=true;
  status('Building vehicle…');gating();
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
  return '<label class="color">'+label+'<em></em><input type="color" data-key="'+k+'" aria-label="'+label+'"></label>';
}
function choose(k,label,values) {
  return '<label class="select">'+label+'<select data-key="'+k+'">'+values.map(x=>
    '<option>'+x+'</option>').join('')+'</select></label>';
}
function slider(k,label,unit='') {
  const [lo,hi,step]=ranges[k];
  return '<label class="slider">'+label+'<output aria-hidden="true"></output><input type="range" min="'+lo+'" max="'+hi+
    '" step="'+step+'" data-key="'+k+'" data-unit="'+unit+'" aria-label="'+label+'"></label>';
}
function toggle(k,label) {
  return '<label class="toggle">'+label+'<input role="switch" type="checkbox" data-key="'+k+'"></label>';
}
function display(k,v,unit){
  if(k==='wheelSize')return ['Small','Standard','Large'][v+1];
  if(k==='ride')return v===0?'Stock':(v>0?'+':'')+v+' blocks';
  if(k==='number')return String(v).padStart(2,'0');
  return String(v)+unit;
}
function controls(){
  $('#finishes').innerHTML=finishes.map(([label,hex],i)=>'<button title="'+label+'" aria-label="'+label+
    ' paint set" data-finish="'+i+'" style="--paint:#'+hex+'"></button>').join('');
  $('#swatches').innerHTML=[0,1,2,3,4,5].map(i=>swatch('p:'+i,slots[i])).join('');
  $('#bodyOptions').innerHTML=choose('assembly','Geometry',assemblies)+choose('kit','Body kit',kits)+choose('wheel','Rim style',wheels)+
    slider('wheelSize','Wheel size')+toggle('scoop','Hood scoop');
  $('#patterns').innerHTML=graphics.map(g=>'<button data-graphic="'+g+'"><i aria-hidden="true"></i>'+g+'</button>').join('');
  $('#racingNumber').innerHTML=slider('number','Racing number');
  $('#stripe').innerHTML=swatch('p:2','Stripe')+swatch('p:0','Body');
  $('#power').innerHTML=choose('drive','Drive wheels',driveModes)+slider('top','Top speed',' studs/s')+
    slider('accel','Acceleration',' studs/s²')+slider('braking','Braking',' studs/s²')+
    slider('steer','Steering angle','°')+slider('grip','Tire grip');
  $('#suspension').innerHTML=slider('ride','Ride height')+slider('travel','Wheel travel',' studs')+
    slider('spring','Spring rate',' Hz')+slider('damping','Damping ratio');
  $('#illumination').innerHTML=toggle('headlights','Headlights')+
    '<div class="swatches">'+swatch('p:6','Headlamps')+swatch('p:7','Tail lamps')+'</div>'+
    slider('beam','Spotlight brightness')+toggle('underglow','Underglow')+
    swatch('glowColor','Underbody color')+slider('glow','Point light brightness');
  $('#nitro').innerHTML=toggle('nitro','Enable boost')+
    choose('trail','Block effect',exhausts)+swatch('boostColor','Exhaust color')+
    slider('plume','Trail length')+slider('power','Speed increase','%')+
    slider('duration','Burn time',' s')+slider('cooldown','Recharge',' s');
  $('#styles').innerHTML=Object.entries(bodies).map(([k,b])=>'<button class="bodyChoice" data-body="'+k+
    '"><canvas aria-hidden="true" width="300" height="186"></canvas>'+b.name+'</button>').join('');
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
    if(b?.dataset.graphic)field('graphic',b.dataset.graphic);
  });
  $('#styles').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const k=b.dataset.body;
    if(k!==state.kind){const n=kept.get(k)||{...start(k),assembly:bodies[k].nativeOnly?'Native panels':state.assembly};record(n);}
    b.scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});
  });
}
function sync() {
  const f=finishes.findIndex((_,i)=>equal(colors(i),state.paint));
  $('#finishName').textContent=f<0?'Custom':finishes[f][0];
  for(const el of $all('[data-finish]'))el.setAttribute('aria-pressed',+el.dataset.finish===f);
  for(const el of $all('[data-body]'))el.setAttribute('aria-pressed',el.dataset.body===state.kind);
  $('#patterns').style.setProperty('--paint',state.paint[0]);
  $('#patterns').style.setProperty('--accent',state.paint[2]);
  for(const el of $all('[data-graphic]')){
    el.setAttribute('aria-pressed',el.dataset.graphic===state.graphic);
    el.firstChild.dataset.n=String(state.number).padStart(2,'0');
  }
  for(const el of $all('[data-key]')){
    const k=el.dataset.key,v=read(k);
    if(el.type==='checkbox')el.checked=v;
    else if(el.value!==String(v))el.value=String(v);
    if(el.type==='range'){
      const label=display(k,v,el.dataset.unit);
      el.previousElementSibling.textContent=label;el.setAttribute('aria-valuetext',label);
    }else if(el.type==='color')el.parentNode.style.setProperty('--paint',v);
    if(el.closest('#nitro')&&k!=='nitro')el.parentNode.hidden=!state.nitro;
    if(k==='glow'||k==='glowColor')el.parentNode.hidden=!state.underglow;
    if(k==='beam')el.parentNode.hidden=!state.headlights;
  }
  const mode=$('[data-key=assembly]');if(mode){mode.disabled=!!bodies[state.kind].nativeOnly;mode.title=mode.disabled?'This body is designed for native panels.':'Switch between low-Part native panels and voxel detail.';}
  $('#racingNumber').hidden=state.graphic!=='Number';
  $('#modelName').textContent=title(state);
  $('#fileTitleDetails').textContent=title(state)+' · '+bodies[state.kind].name+' · Seed '+state.seed;
  $('#clearImg').hidden=$('#decalPreview').hidden=!state.decal;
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
  $('#redoFile').onclick=()=>{$('#files').close();undo(false)};
  $('#startOver').onclick=()=>{$('#files').close();record({...start(state.kind),assembly:state.assembly})};
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||$('dialog[open]')||e.target.matches('input,select,[contenteditable]'))return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();undo(!e.shiftKey)}
  });
  $('#reset').onclick=()=>viewer?.reset();
  $('#zoomIn').onclick=()=>viewer?.zoom(1.13);
  $('#zoomOut').onclick=()=>viewer?.zoom(1/1.13);
  $('#boost').onclick=()=>{
    if(!ready()||!viewer)return;
    if(viewer.animating){viewer.previewBoost(false);return}
    boostView={...viewer.orbit};viewer.rear();viewer.zoom(.82);
    viewer.previewBoost(true);$('#boost>span').textContent='Stop boost';$('#boost').setAttribute('aria-pressed','true');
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
      note('Download requested. See How to use for Studio import and driving.');
    }catch(e){note(e.message)}
  };
  $('#glb').onclick=async()=>{
    if(!ready())return;
    $('#files').close();
    try{
      const {glb}=await import('./glb.js');
      if(!ready())return;
      save(glb(state,model),'glb','model/gltf-binary');
      note('Static preview requested. Use .rbxmx for driving.');
    }catch(e){note('Could not export the static preview.')}
  };
  $('#save').onclick=()=>{save(JSON.stringify(state,null,2),'json','application/json');$('#files').close()};
  $('#load').onclick=()=>{$('#files').close();$('#recipeFile').click()};
  $('#recipeFile').onchange=async e=>{
    const f=e.target.files[0];e.target.value='';if(!f)return;
    try{
      if(f.size>48000)throw Error();
      record(readRecipe(JSON.parse(await f.text())));note('Design opened.');
    }catch{note('Choose a valid Grug Car Maker v1 JSON design.')}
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
      note('Door image mapped to your paint colors.');
    }catch(e){note(e instanceof DOMException?'This image could not be opened. Try a standard PNG.':e.message)}
    finally{bitmap?.close()}
  };
}

function previews(){
  const host=$('#styles'), wait=new Set(), observer=new IntersectionObserver(entries=>{
    for(const e of entries)if(e.isIntersecting&&!e.target.dataset.preview){wait.add(e.target);observer.unobserve(e.target);}
    pump();
  },{root:host,rootMargin:'0px 100px'});
  let drawingThumbs=false;
  async function pump(){
    if(drawingThumbs)return;drawingThumbs=true;
    while(wait.size){
      const button=wait.values().next().value;wait.delete(button);
      const kind=button.dataset.body,c=kept.get(kind)||start(kind);
      if(kind===state.kind){button.dataset.preview='1';continue;}
      try{
        const m=await garage.build(c,false);
        if(kind!==state.kind&&(!kept.has(kind)||equal(kept.get(kind),c))){thumbs.draw(c,m,button.firstChild);button.dataset.preview='1';}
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
      $('#boost>span').textContent='Preview boost';$('#boost').setAttribute('aria-pressed','false');
      if(boostView){viewer.orbit=boostView;boostView=null;viewer.ask()}
    };
    thumbs=mod.thumbnails();
    await first;
    if(ready()&&viewer.model!==model)drawing();
    previews();
  }catch{
    previewError='3D preview requires WebGL 2. Your design can still be edited and downloaded.';
    $('#view').hidden=true;for(const el of $all('.orbit,.bodyChoice canvas'))el.hidden=true;
    $('#failure').hidden=false;$('#failure').textContent=previewError;
    await first;gating();
  }
}
window.addEventListener('pagehide',e=>{
  if(!e.persisted){garage.stop();viewer?.dispose();thumbs?.dispose()}
});
boot();
