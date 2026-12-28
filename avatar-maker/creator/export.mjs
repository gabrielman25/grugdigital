import { $,icon,hydrate } from './stage.mjs';
import { esc,modal } from './interface.mjs';
import { sceneKit,loadBytes } from './scene.mjs';
import { collection,check,oneGLB } from './package.mjs';
import * as S from './studio.mjs';
import * as O from './options.mjs';

const button=(key,glyph,text,more)=>'<button type="button" data-get="'+key+'" class="mk-download">'+icon(glyph)+'<span>'+esc(text)+'<small>'+esc(more)+'</small></span>'+icon('arrow_right')+'</button>';
const action=(key,text,primary=false)=>'<button type="button" class="mk-button'+(primary?' mk-primary':'')+'" data-get="'+key+'">'+esc(text)+'</button>';
const choices=(name,caption,options,value)=>'<label class="mk-field"><span>'+caption+'</span><select id="mkBatch'+name+'">'+Object.entries(options).map(([id,n])=>'<option value="'+esc(id)+'"'+(id===value?' selected':'')+'>'+esc(n)+'</option>').join('')+'</select></label>';
const textField=(name,caption,value,extra='maxlength="32"')=>'<label class="mk-field"><span>'+caption+'</span><input id="mkBatch'+name+'" value="'+esc(value)+'" '+extra+'></label>';
const frame=()=>new Promise(ok=>setTimeout(ok,0));
const colors=['#ffdfec','#dcedff','#e9e1ff','#fff1c4','#d9faed'];
let theater;
async function preview(row,task){
  const {glb,shirt,pants}=await S.create(row.r,{size:512,resolution:1,batch:true});check(task);
  // Preserve the exact reviewed Classic art. A large batch would otherwise paint each pair twice.
  row.templates=await Promise.all([shirt,pants].map(S.toPNG));
  if(theater?.renderer.getContext().isContextLost()){theater.renderer.dispose();theater=null}
  theater??=sceneKit(S.canvas(272),{exporting:true,shadow:false});
  const scene=theater;
  scene.size(272,288);scene.show(await loadBytes(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.length)));
  try{
    scene.clip('Idle_Loop',.25);scene.frame({yaw:-17,height:7.16,pitch:7});scene.render();
    if(scene.renderer.getContext().isContextLost())throw Error('The preview renderer stopped. Please retry this look.');
    return scene.renderer.domElement.toDataURL('image/webp',.96);
  }finally{scene.drop()}
}
const labels={R6:'R6',R15:'R15',both:'R6 + R15'};
const options={mixed:'2D + 3D mix',both:'3D sets',classic:'Classic only'};
function validRig(s){return Object.hasOwn(labels,s)?s:'R6'}
const details='The ZIP includes animated GLBs, shirt, pants and a face decal. R6 also includes a rigid Classic file and setup script for Studio.';
export function open(ctx){
  if(!window.AvatarSource?.installed){window.AvatarSource?.demoBlock();return}
  const {avatar:r,view,download,safe,locks,report,begin,finish}=ctx;
  let dialog,active,error,rows=[],count=6,prefix=safe(r.name),seed=S.nextSeed(),line=r.shirt?.line||'all',
      style='mixed',mode=r.rig;
  const locked=Object.keys(locks).filter(k=>locks[k]).map(k=>O.types[k][1]);
  const on=(key,fn)=>{const b=dialog.querySelector('[data-get="'+key+'"]');if(b)b.onclick=fn};
  const show=(title,markup)=>{
    dialog=modal(title,markup);dialog.scrollTop=0;
    dialog.oncancel=e=>{if(active){e.preventDefault();stop()}};
    dialog.onclose=()=>{if(active)active.stopped=true};
    return dialog;
  };
  const stop=()=>{
    if(!active)return;
    active.stopped=true;
    if($('mkProgressText'))$('mkProgressText').textContent='Stopping after this item…';
  };
  const update=(i,n,msg,complete=false)=>{
    if(!$('mkProgressText')||active?.stopped)return;
    $('mkCount').max=n;$('mkCount').value=i;
    $('mkProgressText').textContent=msg+ (n>1?' · '+Math.min(n,complete?i:i+1)+' of '+n:'');
  };
  const busy=(caption,body='')=>{
    show(caption,'<p id="mkProgressText" role="status" aria-live="polite">Getting ready…</p><progress id="mkCount" max="1" value="0" aria-label="Progress"></progress>'+body+action('cancel','Cancel'));
    $('mkClose').onclick=stop;on('cancel',stop);
  };
  const run=async(task,done,back=menu,changed=true)=>{
    if(active)return;
    active={stopped:false};begin();error=null;
    let value;
    try{value=await task(active);check(active)}
    catch(e){error=e;if(e?.name!=='AbortError')console.error('Avatar export',e)}
    finally{
      try{await finish(changed)}catch(e){error=error||e}
      active=null;
    }
    if(!dialog.open)return;
    if(error){
      if(error.name==='AbortError'){back();return}
      show('Could not finish','<p class="mk-alert" role="alert">'+esc(error.message||'Please try a smaller pack.')+'</p>'+action('back','Go back'));
      on('back',back);
    }else done(value);
  };
  const save=(blob,name)=>{
    if(blob)download(blob,name);
    dialog.close();report(name+' is ready');
  };
  async function single(kind){
    if(active)return;
    const name=safe(r.name);
    busy(kind==='zip'?'Building your ZIP':'Preparing your file');
    await run(async task=>{
      if(kind==='glb'){
        update(0,1,'Building the '+r.rig+' model');
        return [await oneGLB(r,task),name+'-'+r.rig+'.glb'];
      }
      if(kind==='zip'){
        const result=await collection({rows:[{name,r}],label:name,mode:r.rig,task,update});
        return [result.blob,name+'-'+r.rig+'.zip'];
      }
      let texture;
      if(kind==='avatar')texture=view.capture(1536);
      else if(kind==='face'){
        texture=await S.faceImage(r);
        if(texture.width!==S.DECAL||texture.height!==S.DECAL)texture=await S.imageOf(await S.toPNG(texture),S.DECAL);
      }else texture=(await S.clothing(r))[kind];
      if(!texture)throw Error('Choose a face or upload a decal first.');
      return [new Blob([await S.toPNG(texture)],{type:'image/png'}),name+'-'+kind+'.png'];
    },([blob,file])=>save(blob,file),menu,false);
  }
  function menu(){
    show('Export '+(r.name||'avatar'),
      button('glb','cube',r.rig+' model · GLB',(r.top||r.bottom?'Fitted 3D clothing':'Classic clothing')+' · 27 animations')+
      button('zip','folder_zip','Complete avatar · ZIP','Model, templates and face'+(r.rig==='R6'?', plus Studio files':''))+
      (window.AMAccess.canCreate()?button('pack','people','Create a character pack','Preview and export 2–40 looks'):'')+
      '<h3>PNG files</h3><div class="mk-links">'+action('shirt','Shirt')+action('pants','Pants')+action('face','Face')+action('avatar','Portrait')+'</div>');
    for(const key of ['glb','zip','shirt','pants','face','avatar'])on(key,()=>single(key));
    on('pack',settings);
  }
  function settings(){
    if(!window.AMAccess.edit())return;
    show('Create a pack',
      '<div class="mk-pack-fields">'+textField('Prefix','Pack name',prefix,'type="text" maxlength="28" required')+
      textField('Count','Characters',count,'type="number" inputmode="numeric" min="2" max="40" step="1" required')+
      choices('Line','Collection',{all:'All styles',...S.lines},line)+
      choices('Rig','Rig',labels,mode)+
      choices('Style','Clothing',options,style)+
      textField('Seed','Seed',seed,'type="number" inputmode="numeric" min="0" max="2147483647" step="1" required')+'</div>'+
      (locked.length?'<p class="mk-alert">Kept on every character from your shuffle locks · '+esc(locked.join(', '))+'</p>':'')+
      '<p>Review every look before saving. Select a character to shuffle just that one.</p>'+
      '<div class="mk-links">'+action('back','Back')+action('review','Preview pack',true)+'</div>');
    on('back',menu);
    if(locks.classic)$('mkBatchLine').disabled=true;
    if(locks.wear)$('mkBatchStyle').disabled=true;
    on('review',()=>{
      for(const input of dialog.querySelectorAll('input'))if(!input.reportValidity())return;
      count=Number($('mkBatchCount').value);prefix=safe($('mkBatchPrefix').value);mode=validRig($('mkBatchRig').value);
      seed=Number($('mkBatchSeed').value);line=$('mkBatchLine').value;style=$('mkBatchStyle').value;
      rows=[];buildReview();
    });
  }
  const lookAt=async(i,take=0)=>{
    const n=(seed+Math.imul(17881,i)+Math.imul(312737,take))&0x7fffffff;
    const rig=mode==='both'?'R6':mode;
    const base=await O.shuffle({...r,rig},n,{line,style,locks,collection:true,index:i,variation:take,start:seed});
    const name=prefix+'-'+O.ordinal(i);base.name=name;
    return {r:base,name,seed:n,take};
  };
  const grid=()=>'<div class="mk-pack-grid" id="mkPackGrid" data-count="'+count+'"></div>';
  const tile=(row,i,waiting)=>{
    const b=document.createElement('button');
    b.type='button';b.style.background=colors[i%colors.length];b.className='mk-preview-button';
    b.disabled=!!waiting;b.dataset.number=i;
    b.title='Shuffle '+row.name+' · '+O.outfitName(row.r.shirt);
    b.setAttribute('aria-label',b.title);
    b.innerHTML='<img alt="" src="'+row.shot+'"><span>'+O.ordinal(i)+' · '+(row.r.top||row.r.bottom?'3D':'Classic')+'</span>';
    if(!waiting)b.onclick=()=>reroll(i);
    return b;
  };
  function buildReview(){
    if(!window.AMAccess.edit())return;
    busy('Preview pack',grid());
    run(async task=>{
      for(let i=0;i<count;i++){
        check(task);
        if(!window.AMAccess.canCreate())throw Error('Creation is locked. Unlock it to generate more looks.');
        update(i,count,'Fitting '+prefix+'-'+O.ordinal(i));
        const row=await lookAt(i);check(task);
        row.shot=await preview(row,task);check(task);
        rows.push(row);const g=$('mkPackGrid');g.append(tile(row,i,true));
        if(g.scrollHeight>g.clientHeight)g.scrollTop=g.scrollHeight;
        await frame();
      }
    },review,settings);
  }
  function reroll(i){
    if(active||!window.AMAccess.edit())return;
    const top=dialog.scrollTop,pos=$('mkPackGrid').scrollTop;
    const old=rows[i];
    const b=$('mkPackGrid').children[i];
    b.setAttribute('aria-busy','true');b.lastElementChild.textContent='Fitting…';
    for(const q of dialog.querySelectorAll('button'))q.disabled=true;
    run(async task=>{
      const row=await lookAt(i,old.take+1);check(task);
      row.shot=await preview(row,task);return row;
    },v=>{rows[i]=v;review();dialog.scrollTop=top;$('mkPackGrid').scrollTop=pos;$('mkPackGrid').children[i].focus({preventScroll:true})},review);
  }
  function review(){
    const disk=typeof window.showSaveFilePicker==='function';
    show(prefix+' · '+rows.length+' looks',
      '<p>'+esc(labels[mode])+' · Select a look to shuffle it.</p>'+grid()+
      '<p class="mk-fine">'+details+'</p>'+
      (disk?'<label class="mk-write"><input type="checkbox" id="mkDisk" '+(rows.length>12?'checked':'')+'>Save directly to a file for lower memory use</label>':'')+
      '<div class="mk-links">'+action('edit','Settings')+action('submit','Export ZIP',true)+'</div>');
    const g=$('mkPackGrid');rows.forEach((row,i)=>g.append(tile(row,i,false)));
    on('edit',settings);on('submit',pack);
  }
  async function pack(){
    if(active)return;
    let writer;
    const label=prefix+'-'+count+'-'+(mode==='both'?'R6-R15':mode),filename=label+'.zip';
    if($('mkDisk')?.checked){
      try{
        const file=await window.showSaveFilePicker({suggestedName:filename,types:[{description:'ZIP archive',accept:{'application/zip':['.zip']}}]});
        writer=await file.createWritable();
      }catch(e){
        if(e.name!=='AbortError'){report('Choose another folder or clear direct save to download.');$('mkDisk').checked=false}
        return;
      }
    }
    busy('Building your pack','<p>Keep this window open while the high-resolution textures are prepared.</p>');
    run(task=>collection({rows,label,mode,task,update,writer,seed}),q=>save(q.blob,filename),review);
  }
  menu();
}
