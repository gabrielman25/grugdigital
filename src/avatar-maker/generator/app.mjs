import { controls,preset,checkedPose } from './pose.mjs';
import { mountLookup,readLayer,tones } from './capture.mjs';
import * as S from './studio.mjs';
import * as O from './options.mjs';
import * as UI from './interface.mjs';
import { stage,$,toggle } from './stage.mjs';
import { racks } from './feed.mjs';

const bridge=window.AvatarSource,studio=window.GrugStudio,creator=window.__creator;
const accessState=window.AMAccess;
const report=message=>window.GRUG?.toast(message);
const fields=O.defaultFilters(),locks={};
const history=[],future=[];
let importer,poser,type='classic',tuning=false,avatar,view,rack,gear,gearParent,serial=0,active=false,
    pending=Promise.resolve(),lastGood,problem,working=false,priorStudio=null,restoring=false;
const snapshot=()=>S.clone(avatar);
const slot=()=>type==='classic'?['set','shirt','pants'][fields.classic.slot]:
    type==='wear'?(fields.wear.slot?'bottom':'top'):type;
const setStatus=message=>{const el=$('mkStatus');el.textContent=message||'';el.hidden=!message};
function remember(){
  importer?.clear();history.push(snapshot());if(history.length>30)history.shift();future.length=0;
}
function move(stack,back){
  if(!stack.length||working||!accessState.edit())return;
  importer?.clear();back.push(snapshot());const was=avatar.pose;avatar=stack.pop();
  if(type==='pose'&&!avatar.pose)type='classic';
  else if(!was&&avatar.pose&&type==='classic')type='pose';
  redraw();render();
}
function sync(){
  for(const b of document.querySelectorAll('#mkRig button'))toggle(b,b.dataset.rig===avatar.rig);
  for(const b of document.querySelectorAll('#mkTabs button'))toggle(b,b.dataset.tab===type);
  $('mkUndo').disabled=!history.length;$('mkRedo').disabled=!future.length;
  $('mkScene').style.setProperty('--shade',avatar.bg||'#fff5d9');
  if(document.activeElement!==$('mkName'))$('mkName').value=avatar.name;
  const t=avatar.shirt,p=avatar.pants;
  const label=(t?.id||t?.seed||t?.name)===(p?.id||p?.seed||p?.name)?O.outfitName(t):O.outfitName(t)+' + '+O.outfitName(p);
  const parts=[avatar.top,avatar.bottom].filter(Boolean).map(x=>O.pieceName(x.name));
  $('mkLook').textContent=O.lineTitle(t)+' · '+label;
  const layers=[!t?.empty&&'shirt',!p?.empty&&'pants'].filter(Boolean).join(' & ');
  $('mkLayers').textContent=parts.length?'3D • '+parts.join(' + '):layers?'Classic '+layers:'No classic layers';
  if(!active)return;
  if(type==='pose'){poser.sync();return}
  UI.footer(type,avatar,fields[type]||{},tuning,slot());rack.update();
}
function render(){
  if(!active)return;
  const seq=++serial,copy=snapshot();
  // Let the active outfit use the two native painters before starting another shelf image.
  rack.pause();sync();$('mkScene').setAttribute('aria-busy','true');
  const timer=setTimeout(()=>{if(seq===serial)setStatus(lastGood?'Fitting your look…':'Opening the wardrobe…')},300);
  pending=pending.catch(()=>{}).then(async()=>{
    if(seq!==serial)return;
    const model=await S.create(copy);
    if(seq!==serial||!active)return;
    await view.update(model.glb,avatar.pose,model.top);
    lastGood=copy;problem=undefined;$('mkScene').dataset.rig=copy.rig;
    setStatus('');
  }).catch(e=>{
    if(seq!==serial)return;
    console.error('Could not preview avatar',e);problem=e;
    setStatus('Could not fit this look. Try Undo or another style.');
    if(!lastGood)window.AMLaunch.fail();
  }).finally(()=>{
    clearTimeout(timer);
    if(seq===serial){
      $('mkScene').setAttribute('aria-busy','false');
      if(active&&!problem){
        if(type==='pose'&&!view.rig)setStatus('Pose controls are unavailable for this model.');
        else poser.refresh();
      }
      if(!working&&accessState.canCreate())rack.resume();
    }
  });
  return pending;
}
async function ready(){
  for(;;){const p=pending;await p;if(p===pending)break}
  if(problem)throw problem;
}
function options(){
  UI.options(type,fields[type]||{},avatar,tuning,slot());
}
function redraw(reset=false){
  if(!active)return;
  if(type!=='gear'&&gear?.parentElement===$('mkGear')){
    gear.hidden=true;gearParent.append(gear);
  }
  if(type==='pose'){
    rack.stop();$('mkShelf').hidden=true;$('mkGear').hidden=true;
    poser.open();sync();return;
  }
  poser.hide();
  UI.bar(type,fields);options();
  if(type!=='gear')$('mkShelf').hidden=false;
  rack.mount(type,fields[type]||{},reset);
  $('mkShelf').hidden=type==='gear';$('mkGear').hidden=type!=='gear';
  if(type==='gear'){
    if(gear){
      // The original accessory feed initializes when its observer sees a newly opened, hidden panel.
      $('mkGear').append(gear);gear.hidden=true;creator.setCat('acc');
    }else $('mkGear').textContent='Accessories are unavailable in this browser.';
  }
  sync();
}
function change(fn,{rebuild=false,texture=true}={}){
  if(working||!accessState.edit())return;
  remember();fn(avatar);
  if(rebuild)redraw();
  else {sync();if(tuning||type==='body')options()}
  if(texture)render();
}
function select(tab){
  if(type===tab||working||!accessState.edit())return;
  if(tab==='pose'&&!avatar.pose){remember();avatar.pose=preset(0)}
  type=tab;tuning=false;redraw();
}
async function shuffle(){
  if(working||!accessState.edit())return;
  try{
    $('mkShuffle').disabled=true;
    const fresh=fields.classic.line==='fresh';
    const current=avatar,changeId=serial;
    const r=await O.shuffle(avatar,S.nextSeed(),{locks,line:fresh?'all':fields.classic.line,randomOnly:fresh});
    if(avatar!==current||changeId!==serial||!active||working||!accessState.canCreate())return;
    change(a=>Object.assign(a,r,{name:a.name}),{rebuild:true});
  }catch(e){console.error(e);report('Could not shuffle that combination')}
  finally{$('mkShuffle').disabled=false}
}
function access(){
  if(bridge.installed)return true;
  bridge.demoBlock();return false;
}
function download(blob,name){
  if(!access())return;
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
const safe=v=>String(v||'').replace(/[^\p{L}\p{N} _-]/gu,'').trim().replace(/\s+/g,'-').slice(0,40)||'Grug';
async function png(face,size=1536){
  if(!access())return;
  try{
    await ready();
    const source=face?await S.faceImage(avatar):view.capture(size);
    let c=source;
    if(face&&source.width!==S.DECAL)c=await S.imageOf(await S.toPNG(source),S.DECAL);
    download(new Blob([await S.toPNG(c)],{type:'image/png'}),safe(avatar.name)+(face?'-face':'-avatar')+'.png');
  }catch(e){console.error(e);report('Could not save that picture')}
}
async function exportMenu(){
  if(working||!access())return;
  try{
    await ready();
    const exports=await import('./export.mjs');
    exports.open({avatar:snapshot(),view,download,safe,locks,report,begin(){working=true;rack.pause()},async finish(changed){
      try{if(changed)await render()}finally{working=false;rack.resume()}
    }});
  }catch(e){console.error(e);report('Choose a working look before exporting')}
}
function upload(kind){
  const u=document.createElement('input');u.type='file';
  u.accept=kind==='face'?'image/png,image/webp':'image/png';
  u.onchange=async()=>{
    const f=u.files[0];if(!f)return;
    try{
      if(f.size>12*1024*1024||!u.accept.split(',').includes(f.type))throw Error('Choose a PNG under 12 MB');
      if(kind==='face'){
        const pic=await S.imageOf(f,S.DECAL);change(r=>{r.face={png:pic.toDataURL()};r.width=150});
      }else{
        const pic=await S.imageOf(f);
        if(pic.width!==585||pic.height!==559)throw Error('Choose a 585 × 559 PNG template');
        const pair=await S.clothing(avatar);pair[kind]=pic;
        const d={name:f.name.replace(/\.png$/i,'').slice(0,45),shirt:pair.shirt.toDataURL(),pants:pair.pants.toDataURL()};
        change(r=>{r[kind]=d;r[kind==='shirt'?'top':'bottom']=null});
      }
    }catch(e){report(e.message||'Could not read that picture')}
  };
  u.click();
}
function fromSource(d){
  const v=studio.get(),raw=bridge.savedClothes();
  const r=O.start();
  if(raw.shirt&&raw.pants){
    r.shirt=r.pants={name:'Saved outfit',shirt:raw.shirt.toDataURL(),pants:raw.pants.toDataURL()};
  }
  r.name=v.name||'';r.head=creator.CH.head;r.headSize=v.headSize;r.skin=v.skin;
  delete r.hair;r.legacyHair={spec:S.clone(creator.CH.hair),color:v.hairColor};r.face=null;r.width=150;
  if(d?.maker?.v===1){
    const m=d.maker;
    r.rig=m.rig==='R15'?'R15':'R6';
    if(/^#[0-9a-f]{6}$/i.test(m.bg))r.bg=m.bg;
    if(Number.isFinite(m.width))r.width=Math.max(100,Math.min(220,m.width));
    for(const s of ['top','bottom'])if(S.isSlot(m[s],s))r[s]=m[s];
    if(m.hair===null||m.hair?.spec)r.hair=m.hair;
    if(r.hair===undefined&&m.legacyHair?.spec)r.legacyHair=m.legacyHair;
    if(['classic','drawn'].includes(m.face?.family)||m.face?.png?.startsWith?.('data:image/png;base64,')||Object.hasOwn(S.illustrated,m.face?.illustrated))r.face=m.face;
    r.pose=checkedPose(m.pose);
    if(m.regions&&typeof m.regions==='object'){r.regions=tones(r.skin,m.regions);r.skin=r.regions.head}
    for(const slot of ['shirt','pants']){
      const part=m[slot];
      const layer=readLayer(part,slot);
      if(layer)r[slot]=layer;
      else if(part?.id&&O.preset(part.id))r[slot]=O.preset(part.id);
      else if(part?.p&&Object.hasOwn(S.lines,part.line))r[slot]=part;
    }
  }
  return r;
}
function recipe(){
  const {rig,bg,width,top,bottom,hair,legacyHair,face,shirt,pants}=snapshot();
  const ref=d=>d?.empty||d?.imported?d:d?.id?{id:d.id}:d?.p?d:undefined;
  return {v:1,rig,bg,width,top,bottom,pose:checkedPose(avatar.pose),regions:avatar.regions?tones(avatar.skin,avatar.regions):undefined,hair,legacyHair:hair===undefined?legacyHair:undefined,face,shirt:ref(shirt),pants:ref(pants)};
}
async function restore(d){
  importer?.reset();restoring=true;
  try{
    avatar=fromSource(d);history.length=0;future.length=0;
    if(!active)display(true);
    tuning=false;type=avatar.pose&&accessState.canCreate()?'pose':'classic';redraw();await render();
  }finally{restoring=false}
}
function display(on){
  active=on;
  document.body.classList.toggle('mk-mode',on);
  $('mkRoot').hidden=!on;$('mkRename').hidden=!on;$('mkBack').hidden=on;
  if(on){view.refresh();view.repaint()}
  else {poser.hide();importer?.reset();rack.stop();view.pause();if(gear)gearParent.append(gear)}
}
async function showStudio(tab='head'){
  await pending;
  if(working||!active||!accessState.edit())return;
  display(false);
  bridge.showStudio();
  creator.setCat(tab==='face'?'eye':tab);
  priorStudio={look:studio.get(),hair:JSON.stringify(creator.CH.hair),raw:bridge.savedClothes()};
}
async function returnStudio(){
  if(active)return;
  const now=studio.get(),before=priorStudio.look;
  const fresh=fromSource(),raw=bridge.savedClothes();
  for(const key of ['name','head','headSize','skin'])avatar[key]=fresh[key];
  if(now.skin!==before.skin)delete avatar.regions;
  if(now.hairColor!==before.hairColor||JSON.stringify(creator.CH.hair)!==priorStudio.hair){
    if(creator.CH.hair?.on)avatar.hair={...S.Hair.fresh(),spec:S.clone(creator.CH.hair),style:-1,color:now.hairColor};
    else avatar.hair=null;
  }
  if(['eyes','brows','mouth','browColor'].some(k=>before[k]!==now[k]))avatar.face=null;
  if(raw.shirt!==priorStudio.raw.shirt||raw.pants!==priorStudio.raw.pants){avatar.shirt=fresh.shirt;avatar.pants=fresh.pants}
  history.length=0;future.length=0;display(true);redraw();await render();
}
function action(act,value){
  const f=fields[type];
  if(working||!accessState.edit())return;
  switch(act){
    case 'slot':
      f.slot=Number(value);if(type==='wear')f.shape='all';
      tuning=false;redraw();break;
    case 'tune':tuning=!tuning;options();sync();$('mkShelf').scrollTop=0;break;
    case 'match':{
      const m=O.match(slot()==='pants'?avatar.pants:avatar.shirt);if(!m)break;
      change(r=>{r.top=m.top;r.bottom=m.bottom});break;
    }
    case 'removeWear':change(r=>r[slot()]=null);break;
    case 'clearWear':change(r=>r.top=r.bottom=null,{rebuild:type==='classic'&&!!$('mkOptions').querySelector('.mk-imported')});break;
    case 'color':change(r=>r.hair.color=value,{rebuild:true});break;
    case 'bald':change(r=>r.hair=null,{rebuild:true});break;
    case 'head':change(r=>r.head=Number(value));break;
    case 'skin':change(r=>{r.skin=value;delete r.regions},{rebuild:true});break;
    case 'resetColors':change(r=>{delete r.regions},{rebuild:true});break;
    case 'removeClassic':
      if(['shirt','pants'].includes(value)&&avatar[value]?.imported)
        change(r=>r[value]={empty:value,name:'No '+value},{rebuild:true});
      break;
    case 'bg':change(r=>r.bg=value,{texture:false});break;
    case 'resetBody':change(r=>{delete r.regions;r.head=0;r.headSize=1.08;r.skin='#eab892'});break;
    case 'clearGear':studio.accessories.clear();break;
    case 'uploadShirt':upload('shirt');break;
    case 'uploadPants':upload('pants');break;
    case 'uploadFace':upload('face');break;
    case 'studio':showStudio(type==='classic'?'paint':type==='face'?'eye':'head');break;
    case 'cut':showStudio('hairShape');break;
    case 'sketch':bridge.sketch();break;
    case 'facePNG':png(true);break;
  }
}
function edit(el){
  const key=el.dataset.field;if(!key)return;
  const value=el.value;
  if(['line','theme','shape'].includes(key)){
    fields[type][key]=value;redraw();return;
  }
  const path=key.split('.'),entry=path.pop();
  change(r=>{
    if(key==='skin')delete r.regions;
    if(path[0]==='regions'){
      r.regions=tones(r.skin,r.regions);
      if(entry==='head')r.skin=value;
    }
    const obj=path.reduce((o,k)=>o[k],r);
    obj[entry]=key==='headSize'?Number(value)/100:(typeof obj[entry]==='number'?Number(value):value);
  },{rebuild:type==='hair'});
}
function bind(){
  // Preserve the current look, including an unfinished advanced edit, at expiry.
  addEventListener('am-access',async e=>{
    if(!e.detail.allowed){
      document.querySelector('.am-sketch.on')?.classList.remove('on');
      if(!active&&priorStudio)await returnStudio();
      poser.hide();rack.pause();
    }else if(active&&!working){if(type==='pose')redraw();rack.resume()}
  });
  $('mkRoot').addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled||working)return;
    if(b.dataset.tab)select(b.dataset.tab);
    if(b.dataset.rig&&b.dataset.rig!==avatar.rig)change(r=>r.rig=b.dataset.rig);
    if(b.dataset.do)action(b.dataset.do,b.dataset.value);
  });
  $('mkRoot').addEventListener('input',e=>{
    if(e.target.id==='mkBodyName'){
      avatar.name=e.target.value;$('mkName').value=avatar.name;$('setName').value=avatar.name;
    }
    if(e.target.type==='range'&&!e.target.hasAttribute('data-axis')){const out=e.target.parentElement.querySelector('output');if(out)out.value=e.target.value}
  });
  $('mkRoot').addEventListener('change',e=>edit(e.target));
  $('mkName').oninput=e=>{avatar.name=e.target.value;$('setName').value=avatar.name;if($('mkBodyName'))$('mkBodyName').value=avatar.name};
  $('mkName').onkeydown=e=>{if(e.key==='Enter')e.target.blur()};
  $('mkPhoto').onclick=()=>png(false);
  $('mkShuffle').onclick=shuffle;
  $('mkLocks').onclick=()=>UI.locks(locks);
  $('mkUndo').onclick=()=>move(history,future);$('mkRedo').onclick=()=>move(future,history);
  $('mkBack').onclick=returnStudio;
  window.addEventListener('keydown',e=>{
    if(!active||working||$('mkDialog').open||!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=='z'||e.target.matches?.('input,select,textarea'))return;
    e.preventDefault();if(e.shiftKey)move(future,history);else move(history,future);
  });
  window.addEventListener('click',e=>{
    if(!active||!e.target.closest('#toFinish'))return;
    e.preventDefault();e.stopImmediatePropagation();exportMenu();
  },true);
  let t;
  addEventListener('grug:studio',e=>{
    if(e.detail?.what!=='accessories'||!active||working||restoring)return;
    clearTimeout(t);t=setTimeout(()=>render(),65);
  });
}
async function init(){
  if(!bridge||!studio||!document.body.classList.contains('app')||(!bridge.installed&&!window.PWA_ENV?.demo))return;
  await Promise.all([studio.whenReady,S.loaded,creator.sheetsReady]);
  gear=$('pgAcc');gearParent=gear?.parentElement;
  UI.shell();
  view=stage();
  rack=racks(()=>avatar,(api,row)=>change(r=>api.choose(row,r),{rebuild:type==='hair'&&fields.hair.slot!==0||type==='classic'&&!!$('mkOptions').querySelector('.mk-imported')}));
  const openedFile=!!bridge.pending;
  avatar=openedFile?fromSource(bridge.pending):O.start();bridge.pending=null;
  // The landing page, normal installed launch and file handler keep their own defaults.
  if(!openedFile&&new URLSearchParams(location.search).get('pose')==='1'&&accessState.canCreate()){
    type='pose';avatar.pose=preset(0);
  }
  poser=controls({view,read:()=>avatar,photo:size=>png(false,size),
    edit:()=>active&&!working&&accessState.edit(),
    commit:(next,save)=>{if(save)remember();avatar.pose=next;$('mkUndo').disabled=!history.length;$('mkRedo').disabled=!future.length}
  });
  view.events({project:poser.project,motion(){
    if(!avatar.pose||!accessState.canCreate())return;
    remember();delete avatar.pose;
    if(type==='pose'){type='classic';tuning=false;redraw()}else sync();
  }});
  importer=mountLookup({
    read:()=>avatar,revision:()=>serial,edit:()=>active&&!working&&!restoring&&accessState.edit(),
    apply:({parts,colors})=>{
      change(r=>{
        Object.assign(r,parts);
        if(Object.keys(colors).length){
          r.regions={...tones(r.skin,r.regions),...colors};r.skin=r.regions.head;
        }
      },{rebuild:true});
      if(type==='classic'||type==='body')$('mkShelf').scrollTop=0;
    }
  });
  window.AvatarMaker={get shown(){return active},recipe,restore,ready,preview:()=>view.capture(360)};
  display(true);bind();accessState.draw();redraw();await render();await ready();
  if($('mkView').dataset.drawn==='true')window.AMLaunch.ready();
  else window.AMLaunch.fail();
}
init().catch(e=>{
  console.error('Avatar Maker could not start',e);
  active=false;document.body.classList.remove('mk-mode');
  for(const id of ['mkRoot','mkRename','mkBack'])$(id)?.remove();
  window.AMLaunch.fail();
});
