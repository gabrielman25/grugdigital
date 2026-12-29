(function(){
  'use strict';
  const C=window.GlassCore,L=window.GlassLocal,P=window.GlassPaper;
  Object.assign(window.GRUG_DATA.icons,{"ruler": ["<g> <path fill=\"currentColor\" d=\"M4.293 1.207a1 1 0 0 1 1.414 0L6.75 2.25 5 4l1 1 1.75-1.75 2 2L8 7l1 1 1.75-1.75 2 2L11 10l1 1 1.75-1.75 1.043 1.043a1 1 0 0 1 0 1.414l-3.086 3.086a1 1 0 0 1-1.414 0L1.207 5.707a1 1 0 0 1 0-1.414z\"></path> </g>", "measure distance straight level"], "printer": ["<path fill=\"currentColor\" d=\"M12 14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4h8zm-7 0h6v-1H5zm0-2h3v-1H5zm4-1v1h2v-1z\"></path> <path fill=\"currentColor\" d=\"M13 5a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2v-3a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2M11 1a1 1 0 0 1 1 1v2H4V2a1 1 0 0 1 1-1z\"></path>", "device paper document sheet technology"]});for(const n of ['ruler','printer'])for(const e of document.querySelectorAll('[data-g-icon='+n+']')){const box=document.createElement('i');box.innerHTML=GRUG.icon(n);e.replaceWith(box.firstElementChild);}
  const $=id=>document.getElementById(id), $$=(sel,root=document)=>[...root.querySelectorAll(sel)];
  const by=(key,val)=>document.querySelector('[data-'+key+'="'+val+'"]');
  const action=key=>by('action',key);
  let store,book,job,tab='count',zoom=1,noPrices=false,stripKey='',picture=null,pictureKey='',photoToken=0,doc=null,releasePaper=null;
  let oldScroll=0,oldFocus=null,loadBusy=false,history=new Map(),padDirty=false;
  const dialog=$('dialog'),body=$('dialogBody'),foot=$('dialogActions');
  const escape=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icon=n=>GRUG.icon(n);
  const field=(label,id,v='',limit=80,extra='')=>'<label class="field"><span class="mk-name">'+escape(label)+'</span><input class="g-input" id="'+id+'" autocomplete="off" maxlength="'+limit+'" value="'+escape(v)+'" '+extra+'></label>';
  const options=(obj,v)=>Object.entries(obj).map(([k,n])=>'<option value="'+escape(k)+'"'+(k===v?' selected':'')+'>'+escape(n)+'</option>').join('');
  const select=(label,id,obj,v)=>'<label class="field"><span class="mk-name">'+escape(label)+'</span><select id="'+id+'">'+options(obj,v)+'</select></label>';
  const notes=(id,val,label='Notes')=>'<label class="field"><span class="mk-name">'+escape(label)+'</span><textarea id="'+id+'" class="g-input" autocomplete="off" maxlength="1200" rows="3">'+escape(val)+'</textarea></label>';
  const chips=(obj,v,key)=>Object.entries(obj).map(([k,n])=>'<button type="button" class="chip" data-'+key+'="'+escape(k)+'" aria-pressed="'+(k===v)+'">'+escape(n)+'</button>').join('');
  const caption=s=>'<p class="note">'+escape(s)+'</p>';
  const check=(id,label,on)=>'<label class="toggle">'+escape(label)+'<input class="g-switch" type="checkbox" role="switch" id="'+id+'"'+(on?' checked':'')+'></label>';
  const iconButton=(type,label,data)=>'<button type="button" class="mini" aria-label="'+escape(label)+'" title="'+escape(label)+'" '+data+'>'+icon(type)+'</button>';
  const two=(a,b)=>'<div class="two-col">'+a+b+'</div>';
  const val=id=>$(id).value.trim();
  const choose=(key,v,root=document)=>$$('[data-'+key+']',root).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===v)));
  const countText=(n,word)=>n+' '+word+(n===1?'':'s');
  const rateAttrs='type="text" inputmode="decimal" maxlength="12" autocomplete="off" placeholder="Rate"';
  const save=()=>store.save();
  function setText(id,s){$(id).textContent=s;}
  function message(id,s=''){
    setText(id,s);$(id).hidden=!s;
  }
  function problem(e,id='pageError'){
    const msg=e instanceof Error?e.message:String(e);
    const dest=dialog.open?'dialogError':id;
    message(dest,msg);
    if(dest==='pageError')$(dest).scrollIntoView({block:'nearest'});
  }
  function guard(fn){
    return async function(...args){try{await fn.apply(this,args);}catch(e){problem(e);}};
  }
  function saved(status,warning=''){
    setText('saveLine',status==='saved'?'Saved in this browser':status==='saving'?'Saving…':'Temporary changes');
    message('storageWarning',warning);
  }
  function close(){if(dialog.open)dialog.close();}
  function error(s,id){
    message('dialogError',s);
    if(id){$(id).setAttribute('aria-invalid','true');$(id).focus();$(id).addEventListener('input',()=>$(id)?.removeAttribute('aria-invalid'),{once:true});}
    return false;
  }
  function modal(title,html,actions=[['Done',close]],focus){
    setText('dialogTitle',title);
    message('dialogError');body.innerHTML=html;foot.replaceChildren();
    for(const [name,fn,kind='g-btn--primary',id]of actions){
      const b=document.createElement('button');b.className='mk-btn'+(kind.includes('primary')?' go':'')+(kind.includes('warn')?' warn':'');
      b.type='button';b.textContent=name;if(id)b.id=id;
      b.addEventListener('click',guard(fn));foot.append(b);
    }
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    if(focus)$(focus)?.focus();else $('dialogTitle').focus?.({preventScroll:true});
  }
  function confirmDialog(title,detail,label,fn,back=close){
    modal(title,'<p>'+escape(detail)+'</p>',[['Cancel',back,''],[label,()=>{close();return fn();},'g-btn--primary','confirm']]);
  }
  function safeName(str){
    return str.trim().replace(/[^A-Za-z0-9_\-]+/g,'-').slice(0,56).replace(/^-+|-+$/g,'')||'glass-kit';
  }
  function renderJob(){
    setText('jobName',C.name(job));
    $('jobTitle').title=C.name(job);
  }
  function switchJob(id){
    activeBook(id);save();close();history.clear();padDirty=!!(job.pad.a||job.pad.b||job.pad.label);
    picture=null;pictureKey='';
    renderJob();go('count',true);
  }
  function activeBook(id){
    book.active=id;job=book.jobs.find(j=>j.id===id);
  }
  function go(next,toTop=true){
    tab=next;
    document.body.dataset.now=tab;
    for(const v of ['count','measure','quote']){$(v).hidden=v!==tab;by('tab',v).setAttribute('aria-pressed',String(v===tab));}
    for(const el of $$('[data-for]'))el.classList.toggle('off',el.dataset.for!==tab);
    message('pageError');
        if(tab==='count')renderCount();
    if(tab==='measure')renderMeasure();
    if(tab==='quote')renderQuote();
    if(toTop)document.querySelector('.mk-scroll').scrollTop=0;
  }
  const resetTab=()=>go(tab,false);
  function jobDetails(){
    modal('Job details',
      field('Job name','nameEdit',job.name,72,'placeholder="Untitled job"')+
      field('Customer','customerEdit',job.customer,88)+
      field('Service address','addressEdit',job.address,180)+
      two(field('Date','dateEdit',job.date,10,'type="date"'),field('Reference','refEdit',job.reference,26))+
      notes('noteEdit',job.notes,'Notes for the customer')+
      '',
      [['Cancel',close,''],['Save details',()=>{
        if(!val('dateEdit')||!$('dateEdit').validity.valid)return error('Choose a date.','dateEdit');
        Object.assign(job,{name:val('nameEdit'),customer:val('customerEdit'),address:val('addressEdit'),date:val('dateEdit'),reference:val('refEdit'),notes:val('noteEdit')});
        save();close();renderJob();resetTab();
      },'g-btn--primary','saveDetails']]);
  }
  function showJobs(){
    modal('Jobs',
      '<button id="makeJob" type="button" class="mk-btn go wide">'+icon('plus')+'New job</button>'+
      '<div class="list">'+book.jobs.map((j,i)=>
        '<div class="entry"><button type="button" class="job" data-job="'+i+'"><strong>'+escape(C.name(j))+(j===job?' (open now)':'')+'</strong>'+
        '<span>'+escape(j.date)+', '+countText(C.tally(C.photos(j)).total,'pane')+', '+countText(j.measures.length,'measurement')+'</span></button>'+
        iconButton('trash_can','Delete '+C.name(j),'data-delete-job="'+i+'"')+'</div>').join('')+'</div>'+
        caption('Jobs are saved in this browser only.'),
      []);
    $('makeJob').onclick=()=>{
      modal('New job',field('Job name','newJobName','',72,'placeholder="Untitled job"')+
        '',
        [['Back',showJobs,''],['Create job',()=>{
          const next=C.newJob(book.prefs,val('newJobName'));book.jobs.unshift(next);switchJob(next.id);
        },'g-btn--primary','createJob']],'newJobName');
    };
    $$('[data-job]',body).forEach(b=>b.onclick=()=>switchJob(book.jobs[+b.dataset.job].id));
    $$('[data-delete-job]',body).forEach(b=>b.onclick=()=>{
      const item=book.jobs[+b.dataset.deleteJob];
      confirmDialog('Delete this job?',C.name(item)+' and all of its local photos, counts and line items will be removed. Saved rates and categories stay available.','Delete job',()=>{
        for(const p of item.photos)store.remove(p.id);
        book.jobs=book.jobs.filter(j=>j!==item);
        if(!book.jobs.length)book.jobs.push(C.newJob(book.prefs));
        if(item===job)switchJob(book.jobs[0].id);
        else{save();showJobs();}
      },showJobs);
    });
  }
  function help(){
    modal('Help',
      '<ol class="steps"><li><b>Count</b>Add a photo and tap each pane. Tap a number to change it. Both sides count as one pane.</li>'+
      '<li><b>Measure</b>Type the sizes from your tape. Nothing is measured from the photo.</li>'+
      '<li><b>Quote</b>Type your own rates. Use 0 for work you include for free.</li>'+
      '<li><b>Send</b>Download the PDF, with or without prices.</li></ol>'+
      caption('Jobs and photos stay in this browser on this device. Up to 12 photos a job: JPEG, PNG or WebP, 25 MB and 52 megapixels each. Copies are resized to 2,048 pixels.')+
      '<p class="note">Example photo: <a href="https://commons.wikimedia.org/wiki/File:Window_shutters_-_Arlington,_MA_-_60.jpg" target="_blank" rel="noreferrer noopener">Window shutters in Arlington</a> by Daderot, CC0 1.0.</p>',[]);
  }

  // The sample is a separate practice photo. The first user image replaces it only after confirmation.
  function activePhoto(){return C.current(job);}
  function cats(){return Object.fromEntries(job.cats.map(c=>[c.id,c.name]));}
  function changes(){
    const id=activePhoto().id;
    if(!history.has(id))history.set(id,{undo:[],redo:[]});
    return history.get(id);
  }
  function editMarks(fn){
    const p=activePhoto(),h=changes();
    h.undo.push(p.marks);if(h.undo.length>100)h.undo.shift();
    h.redo=[];p.marks=p.marks.slice();fn(p.marks);
    save();drawMarks();renderTally();
  }
  function undo(from,to){
    const h=changes(),p=activePhoto();
    if(!h[from].length)return;
    h[to].push(p.marks);p.marks=h[from].pop();
    save();drawMarks();renderTally();
  }
  function addMark(x,y){
    if(!picture||loadBusy)return;
    if(activePhoto().marks.length>=500)return message('photoError','This photo has 500 marks. Add another view to continue.');
    editMarks(m=>m.push({...job.selection,x:Math.max(0,Math.min(1,x)),y:Math.max(0,Math.min(1,y))}));
  }
  function editMark(i){
    const m=activePhoto().marks[i];
    if(!m)return;
    modal('Pane '+(C.offset(job,activePhoto())+i+1),
      select('Pane type','editKind',cats(),m.cat)+select('Clean','editSide',C.MARK_OPTIONS,m.side)+
      two(check('editScreen','Screen',m.screen),check('editTrack','Track',m.track)),
      [['Remove',()=>{editMarks(list=>list.splice(i,1));close();},'warn g-btn--ghost','removeMark'],
       ['Save pane',()=>{editMarks(list=>{list[i]={...m,side:val('editSide'),cat:val('editKind'),screen:val('editSide')!=='excluded'&&$('editScreen').checked,track:val('editSide')!=='excluded'&&$('editTrack').checked};});close();},'g-btn--primary','saveMark']]);
    const toggle=()=>{for(const k of ['editScreen','editTrack'])$(k).disabled=val('editSide')==='excluded';};
    $('editSide').onchange=toggle;toggle();
  }
  function renderTally(){
    const t=C.tally(C.photos(job)),p=activePhoto(),h=changes();
    setText('paneTotal',countText(t.total,'pane'));
    setText('extraTotal',[t.screen&&countText(t.screen,'screen'),t.track&&countText(t.track,'track')].filter(Boolean).join(', '));
    for(const k of ['exterior','interior','both','excluded'])setText(k+'Total',t[k]);
    const exclude=job.selection.side==='excluded';
    $('screen').disabled=$('track').disabled=exclude;
    action('undo').disabled=!h.undo.length;action('redo').disabled=!h.redo.length;
    action('annotate').disabled=!picture||!p.marks.length;
    action('count-list').disabled=!t.total;
    setText('photoTip','');$('photoTip').hidden=true;$('photoEdit').hidden=p.id==='sample';photoStrip();
    $('paneKind').innerHTML=chips(cats(),job.selection.cat,'kind');
    choose('side',job.selection.side);
    $('screen').checked=job.selection.screen;$('track').checked=job.selection.track;
  }
  const thumbs=new Map();
  async function photoStrip(){
    const list=C.photos(job),mine=job.id;
    const key=mine+list.map(p=>p.id+p.name).join();
    const mark=()=>$$('[data-photo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.photo===activePhoto().id)));
    if(key!==stripKey){
      stripKey=key;
      $('photoStrip').innerHTML=list.map(p=>'<button type="button" class="tile" data-photo="'+escape(p.id)+'"><span class="thumb"><img alt=""></span><span class="caption">'+escape(p.id==='sample'?'Example':p.name)+'</span></button>').join('')+
        '<button type="button" class="tile" data-action="files"><span class="thumb add">'+icon('plus')+'</span><span class="caption">Add</span></button>';
    }
    mark();
    for(const p of list){
      try{
        if(!thumbs.has(p.id)){
          const im=await L.imageFor(store,p),c=document.createElement('canvas');c.width=240;c.height=200;
          const k=Math.max(240/p.w,200/p.h);c.getContext('2d').drawImage(im,(240-p.w*k)/2,(200-p.h*k)/2,p.w*k,p.h*k);
          thumbs.set(p.id,c.toDataURL('image/jpeg',.8));
        }
        if(job.id!==mine)return;
        const el=$$('[data-photo]').find(b=>b.dataset.photo===p.id)?.querySelector('img');
        if(el&&!el.src)el.src=thumbs.get(p.id);
      }catch(_){}
    }
  }
  function drawMarks(){
    const nodes=document.createDocumentFragment();
    const offset=C.offset(job,activePhoto());
    activePhoto().marks.forEach((m,i)=>{
      const el=document.createElement('button');
      el.className='pin'+(i+offset>=99?' long':'')+(m.side==='excluded'?' skipped':'');
      el.dataset.mark=i;
      el.style.left='clamp(var(--radius), '+(100*m.x)+'%, 100% - var(--radius))';
      el.style.top='clamp(var(--radius), '+(100*m.y)+'%, 100% - var(--radius))';
      el.textContent=offset+i+1;
      const label='Pane '+(offset+i+1)+', '+P.description(job,m);
      el.title=label;el.setAttribute('aria-label',label);el.onclick=()=>editMark(i);
      nodes.append(el);
    });
    $('marks').replaceChildren(nodes);
  }
  const viewport=$('viewport'),stage=$('stage'),surface=$('surface');
  function layoutPhoto(next=zoom){
    if(tab!=='count')return;
    const p=activePhoto(),ratio=p.w/p.h;
    const x=stage.offsetWidth?(viewport.scrollLeft+viewport.clientWidth/2)/stage.offsetWidth:.5;
    const y=stage.offsetHeight?(viewport.scrollTop+viewport.clientHeight/2)/stage.offsetHeight:.5;
    const box=$('photoBox'),k=Math.min(box.clientWidth/ratio,box.clientHeight),width=k*ratio,height=k;
    if(!k)return;
    zoom=Math.min(5,Math.max(1,next));
    viewport.style.overscrollBehavior=zoom===1?'auto':'contain';
    viewport.style.width=Math.round(Math.min(box.clientWidth,width*zoom))+'px';viewport.style.height=Math.round(Math.min(box.clientHeight,height*zoom))+'px';
    stage.style.width=Math.round(width*zoom)+'px';stage.style.height=Math.round(height*zoom)+'px';
    viewport.scrollLeft=zoom===1?0:Math.min(1,x)*stage.offsetWidth-viewport.clientWidth/2;
    viewport.scrollTop=zoom===1?0:Math.min(1,y)*stage.offsetHeight-viewport.clientHeight/2;
    action('fit').disabled=zoom<=1;action('zoom-in').disabled=zoom>=5;
  }
  async function showPhoto(){
    const p=activePhoto(),key=job.id+'/'+p.id;
    if(pictureKey===key&&picture){layoutPhoto();drawMarks();return;}
    const token=++photoToken;pictureKey=key;picture=null;
    $('photo').removeAttribute('src');$('marks').replaceChildren();action('annotate').disabled=true;
    message('photoError');layoutPhoto(1);
    try{
      const im=await L.imageFor(store,p);
      if(token!==photoToken||p!==activePhoto())return;
      im.id='photo';im.alt=p.id==='sample'?'Two windows with separate panes and shutters':p.name;im.draggable=false;
      $('photo').replaceWith(im);picture=im;
      layoutPhoto(1);drawMarks();renderTally();
    }catch(e){if(token===photoToken)message('photoError',e.message);}
  }
  function renderCount(){renderTally();showPhoto();}
  function pickPhoto(id){job.current=id;save();renderCount();}
  function metaPhoto(){
    const p=activePhoto();
    if(p.id==='sample')return;
    modal('Photo details',field('Photo name','editPhotoName',p.name,48)+notes('editPhotoNote',p.notes,'What to clean or avoid'),
      [['Delete photo',()=>confirmDialog('Remove this photo?',p.name+' and its marks will be deleted from the job.','Delete photo',()=>{
        job.photos=job.photos.filter(i=>i!==p);store.remove(p.id);history.delete(p.id);pickPhoto(job.photos[0]?.id||'sample');
      },metaPhoto),'warn g-btn--ghost','deletePhoto'],
      ['Save photo',()=>{p.name=val('editPhotoName')||p.name;p.notes=val('editPhotoNote');save();close();renderTally();},'g-btn--primary','savePhoto']]);
  }
  async function addPhotos(input){
    const files=[...input.files];input.value='';if(!files.length||loadBusy)return;
    if(files.length+job.photos.length>12)return message('photoError','A job holds up to 12 photos. Select fewer or start another job.');
    const receiving=job;
    loadBusy=true;
    action('files').disabled=action('camera').disabled=true;
    message('photoError');setText('photoTip','Opening your photos…');$('photoTip').hidden=false;
    try{
      const prepared=[],used=new Set(job.photos.map(p=>p.name));let next=1;
      for(const f of files){
        while(used.has('Photo '+next))next++;
        prepared.push(await L.prepare(f,next++));
        if(job!==receiving)return;
      }
      function append(){
        if(job!==receiving)return;
        for(const v of prepared){store.put(v.photo.id,v.blob);job.photos.push(v.photo);}
        job.example=C.examplePhoto();history.delete('sample');pickPhoto(prepared[0].photo.id);
      }
      if(job.example.marks.length){
        confirmDialog('Replace practice marks?',countText(job.example.marks.length,'practice mark')+' will be removed. Your job measurements and rates will stay.','Use my photos',append);
      }else append();
    }catch(e){message('photoError',e.message);}
    finally{
      loadBusy=false;action('files').disabled=action('camera').disabled=false;
      if(job===receiving)renderTally();
    }
  }
  function markList(){
    const entries=[];
    const html=C.photos(job).map(p=>{
      if(!p.marks.length)return '';
      return '<h3>'+escape(p.id==='sample'?'Example':p.name)+'</h3><div class="list">'+p.marks.map((m,i)=>{
        const pos=entries.push({p,i})-1,markNo=C.offset(job,p)+i+1;
        return '<div class="entry"><span>'+escape(markNo+'. '+P.description(job,m))+'</span>'+iconButton('pencil','Edit pane '+markNo,'data-index="'+pos+'"')+'</div>';
      }).join('')+'</div>';
    }).join('');
    modal('All marks',html);
    $$('[data-index]',body).forEach(b=>b.onclick=()=>{const {p,i}=entries[b.dataset.index];pickPhoto(p.id);editMark(i);});
  }
  function categories(){
    const draft=C.copy(job.cats);
    const used=new Set(C.photos(job).flatMap(p=>p.marks.map(m=>m.cat)));
    modal('Pane types','<div id="catRows" class="list"></div><button id="newCat" type="button" class="mk-btn wide">'+icon('plus')+'Add a type</button>',
      [['Cancel',close,''],['Save',()=>{
        pull();
        const names=new Set();
        for(const [i,c]of draft.entries()){
          if(!c.name||names.has(c.name.toLowerCase()))return error('Give each type a different name.','cat'+i);
          names.add(c.name.toLowerCase());
        }
        job.cats=draft;book.prefs.cats=C.copy(draft);
        if(!job.cats.some(c=>c.id===job.selection.cat))job.selection.cat=draft[0].id;
        for(const h of history.values())for(const key of ['undo','redo'])h[key]=h[key].filter(list=>list.every(m=>draft.some(c=>c.id===m.cat)));
        save();close();renderCount();
      },'g-btn--primary','saveCats']]);
    function pull(){draft.forEach((c,i)=>c.name=val('cat'+i));}
    function draw(){
      $('catRows').innerHTML=draft.map((c,i)=>'<div class="category"><input class="g-input" autocomplete="off" id="cat'+i+'" aria-label="Type '+(i+1)+'" maxlength="36" value="'+escape(c.name)+'">'+
        iconButton('trash_can','Remove type '+(i+1),'data-remove-cat="'+i+'"'+(used.has(c.id)||draft.length===1?' disabled':''))+'</div>').join('');
      $('newCat').disabled=draft.length>=24;
      $$('[data-remove-cat]',body).forEach(b=>b.onclick=()=>{pull();draft.splice(+b.dataset.removeCat,1);draw();});
    }
    $('newCat').onclick=()=>{pull();draft.push({id:C.id(),name:''});draw();$('cat'+(draft.length-1)).focus();};
    draw();
  }

  function renderMeasure(){
    const p=job.pad;
    $('service').innerHTML=chips(C.SERVICES,p.service,'service');
    choose('unit',p.unit);choose('shape',p.shape);choose('circle',p.circle);
    $('circleMode').hidden=p.shape!=='circle';
    $('dimB').hidden=!['triangle','rect'].includes(p.shape);
    const first=p.shape==='circle'?(p.circle==='diameter'?'Diameter':'Radius'):p.shape==='triangle'?'Base':'Length';
    setText('dimLabelA',first);
    setText('dimLabelB',p.shape==='triangle'?'Height':'Width');
    setText('sectionLabel',p.service==='other'?'Name for the quote':'Name');
        $('sectionName').value=p.label;
    for(const k of ['a','b','repeat'])$(k).value=p[k];
    action('cancel-measure').hidden=!p.editId;
    {const b=action('save-measure'),word=p.editId?'Save':'Add';b.dataset.name=word;b.title=b.ariaLabel=p.editId?'Save the change':'Add it to the job';}
    message('measureError');calcLive();
    const sum=C.totals(job);
    setText('areaTotal',displayMeasure(sum.area)+' '+p.unit+'²');
    setText('lengthTotal',displayMeasure(sum.length)+' '+p.unit);
    $('measureJob').hidden=!job.measures.length;
    $('pieces').innerHTML=job.measures.length?job.measures.map((m,i)=>{
      const r=C.measure(m);
      return '<div class="entry"><div><strong>'+escape(C.measureTitle(m))+', '+displayMeasure(r.value)+' '+r.unit+'</strong>'+
        '<span>'+escape((m.label&&m.service!=='other'?m.label+', ':'')+C.formula(m))+'</span></div><div>'+
        iconButton('pencil','Edit section '+(i+1),'data-edit-piece="'+i+'"')+
        iconButton('trash_can','Remove section '+(i+1),'data-drop-piece="'+i+'"')+'</div></div>';
    }).join(''):'';
    $$('[data-edit-piece]').forEach(b=>b.onclick=()=>{
      const item=job.measures[b.dataset.editPiece];
      function edit(){job.pad={...C.copy(item),editId:item.id};padDirty=false;save();renderMeasure();document.querySelector('.mk-scroll').scrollTop=0;$('a').focus({preventScroll:true});}
      if(padDirty)confirmDialog('Replace entered dimensions?','Unsaved dimensions in the calculator will be cleared.','Edit section',edit);
      else edit();
    });
    $$('[data-drop-piece]').forEach(b=>b.onclick=()=>{
      const m=job.measures[b.dataset.dropPiece];
      confirmDialog('Remove this section?',C.measureTitle(m)+' will be removed from this job and quote.','Remove section',()=>{
        job.measures=job.measures.filter(v=>v!==m);
        if(job.pad.editId===m.id)resetPad();
        save();renderMeasure();
      });
    });
  }
  function displayMeasure(n){return n>0&&n<.005?'<0.01':C.display(C.round2(n)/100);}
  function calcLive(){
    const p=job.pad,r=C.measure(p);
    setText('equation',p.shape==='rect'?'Length × width':p.shape==='triangle'?'Base × height ÷ 2':
      p.shape==='circle'?(p.circle==='diameter'?'π × (diameter ÷ 2)²':'π × radius²'):'Measured length');
    if(+p.repeat>1)$('equation').textContent+=' × '+p.repeat;
    drawShape(p);
    setText('calculated',(r.error?'—':displayMeasure(r.value))+' '+C.unitLabel(p.unit,C.dimension(p.shape)));
  }
  // The shape on the stage, in the proportions that were typed.
  function drawShape(p){
    const n=k=>{const v=C.number(p[k],6,1000000);return v>0?v:0;},a=n('a'),b=n('b'),W=640,H=440,say=v=>(v?displayMeasure(v):'?')+' '+p.unit;
    const label=(x,y,t,turn)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle"'+(turn?' transform="rotate(-90 '+x+' '+y+')"':'')+'>'+escape(t)+'</text>';
    const line=(x1,y1,x2,y2)=>'<path class="dim" d="M'+x1+' '+y1+'L'+x2+' '+y2+'"/>';
    let s='';
    if(p.shape==='length')s='<rect x="50" y="196" width="540" height="44" rx="22"/>'+line(50,276,590,276)+line(50,264,50,288)+line(590,264,590,288)+label(320,320,say(a));
    else if(p.shape==='circle'){
      const half=p.circle==='radius';
      s='<circle cx="320" cy="215" r="180"/>'+line(half?320:140,215,500,215)+(half?'<circle class="dot" cx="320" cy="215" r="7"/>':'')+label(half?410:320,198,say(a));
    }else{
      const q=Math.min(5,Math.max(.25,a&&b?a/b:1.5)),w=Math.min(500,340*q),h=w/q,x=(W-w)/2+24,y=(H-60-h)/2+10;
      s=(p.shape==='rect'?'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10"/>':'<path d="M'+(x+w/2)+' '+y+'L'+(x+w)+' '+(y+h)+'H'+x+'Z"/>')+
        line(x,y+h+22,x+w,y+h+22)+line(x,y+h+12,x,y+h+32)+line(x+w,y+h+12,x+w,y+h+32)+label(x+w/2,y+h+60,say(a))+
        line(x-22,y,x-22,y+h)+line(x-32,y,x-12,y)+line(x-32,y+h,x-12,y+h)+label(x-38,y+h/2,say(b),1);
    }
    $('drawing').innerHTML='<svg viewBox="0 0 '+W+' '+H+'">'+s+'</svg>';
  }
  function resetPad(){
    const {unit,service,shape,circle}=job.pad;
    job.pad={...C.blankPad(unit,service,shape),circle};padDirty=false;
  }
  function addPiece(){
    const p=job.pad, r=C.measure(p);
    if(r.error){message('measureError',r.error);$(r.field).focus();return;}
    p.label=p.label.trim();
    if(p.service==='other'&&!p.label){message('measureError','Name the service to show on the quote.');$('sectionName').focus();return;}
    const row={id:p.editId||C.id(),service:p.service,label:p.label,unit:p.unit,shape:p.shape,
      a:p.a,b:r.d===1||p.shape==='circle'?'':p.b,repeat:p.repeat,circle:p.circle};
    if(p.editId)job.measures=job.measures.map(v=>v.id===row.id?row:v);
    else job.measures.push(row);
    resetPad();save();renderMeasure();
  }
  function editPad(key,value){
    const pad=job.pad;
    if(key==='unit'){
      C.changeUnit(pad,value);job.unit=book.prefs.unit=value;
    }else{
      pad[key]=value;
      if(key==='service')pad.shape=['fence','gutter'].includes(value)?'length':'rect';
      if(key==='circle'&&pad.shape==='circle'){
        const v=C.number(pad.a,6,1000000);
        if(v!==null){pad.a=String(+(v*(value==='diameter'?2:.5)).toFixed(6));delete pad.aOriginal;}
      }
      padDirty=true;
    }
    save();renderMeasure();
  }

  function quoteStatus(){
    const q=C.quote(job),fmt=v=>C.money(v,job.currency);
    const reason=!q.lines.length?'Count panes, measure a surface or add an item.':q.overflow?'A quantity or total is too large. Reduce it before exporting.':
      q.minimum===null?'Use a minimum with up to two decimals.':
      q.lines.some(l=>l.rate.trim()&&C.cents(l.rate)===null)?'Use rates from 0 to 9,999,999.99 with up to two decimals.':
      q.missing?'Enter '+countText(q.missing,'rate')+' to finish this estimate.':'';
    message('rateStatus',reason);liveDocument();
    $('minimum').setAttribute('aria-invalid',String(q.minimum===null));
    setText('subtotal',fmt(q.subtotal));setText('grandTotal',fmt(q.total));
    $('minRow').hidden=!q.adjustment;setText('adjustment',fmt(q.adjustment));
    q.lines.forEach((l,i)=>{
      setText('amount'+i,fmt(l.amount));
      $('price'+i).setAttribute('aria-invalid',String(!!l.rate.trim() && C.cents(l.rate)===null));
    });
    return q;
  }
  const templateMatch=(a,b)=>a.label.toLowerCase()===b.label.toLowerCase()&&a.unit===b.unit;
  function remember(item){
    const list=book.prefs.templates;
    const existing=list.find(t=>templateMatch(t,item));
    if(existing)existing.rate=item.rate;
    else list.unshift({label:item.label,unit:item.unit,rate:item.rate});
    if(list.length>100)list.pop();
  }
  function changePrice(line,raw){
    if(line.type==='manual'){
      const m=job.manual.find(v=>v.id===line.id);
      m.rate=raw;
      if(m.remember&&C.cents(raw)!==null)remember(m);
    }else{
      job.rates[line.key]=raw;
      if(!raw||C.cents(raw)!==null)book.prefs.rates[line.key]=raw;
    }
    save();quoteStatus();
  }
  function renderQuote(){
    const q=C.quote(job),t=C.tally(C.photos(job));
    setText('currency',job.currency);
    setText('clientName',job.customer||job.name||'Job details');
    $('minimum').value=job.minimum;$('attach').checked=job.includePhotos;
    $('lineItems').innerHTML=q.lines.length?q.lines.map((l,i)=>{
        const title=escape(l.label);
        const nm=l.type==='manual'?'<button type="button" class="linkish" data-edit-item="'+i+'" aria-label="Edit '+title+'">'+title+icon('pencil')+'</button>':'<strong>'+title+'</strong>';
        return '<div class="quote-line"><div class="line-name">'+nm+
          '<span class="line-unit">'+escape(C.quantity(l))+'</span></div>'+
          '<input '+rateAttrs+' id="price'+i+'" aria-label="Rate for '+title+' per '+escape(l.unit)+'" class="g-input" value="'+escape(l.rate)+'">'+
          '<span id="amount'+i+'" class="line-sum">—</span></div>';
      }).join(''):
      '';
    q.lines.forEach((l,i)=>$('price'+i).oninput=e=>changePrice(l,e.target.value.trim()));
    $$('[data-edit-item]').forEach(b=>b.onclick=()=>manual(job.manual.find(m=>m.id===q.lines[+b.dataset.editItem].id)));
    quoteStatus();
  }
  function manual(item){
    const edit=!!item;
    const x=item||{label:'',qty:'1',rate:'',unit:'each',remember:true};
    const saved=book.prefs.templates;
    const list=Object.fromEntries([['','Choose an item'],...saved.map((t,i)=>[String(i),t.label+', '+t.unit])]);
    const actions=edit?[['Remove',()=>confirmDialog('Remove this item?',item.label+' will be removed from this job.','Remove',()=>{
      job.manual=job.manual.filter(m=>m!==item);save();renderQuote();
    },()=>manual(item)),'g-btn--ghost warn','removeItem']]:[['Cancel',close,'']];
    actions.push([edit?'Save item':'Add item',()=>{
      const label=val('itemName'),rate=val('itemRate'),qty=val('itemQty');
      if(!label)return error('Enter an item name.','itemName');
      if(!C.number(qty))return error('Use a quantity above 0 with up to two decimals.','itemQty');
      if(rate&&C.cents(rate)===null)return error('Enter an amount up to 9,999,999.99 or leave the rate blank.','itemRate');
      const next={id:x.id||C.id(),label,unit:val('itemUnit'),qty,rate,remember:$('remember').checked};
      if(edit)Object.assign(item,next);else job.manual.push(next);
      if(next.remember&&next.rate)remember(next);
      save();close();renderQuote();
    },'g-btn--primary','saveItem']);
    modal(edit?'Change this item':'Add an item',
      (!edit&&saved.length?select('Saved items','savedItem',list,''):'')+
      field('Item name','itemName',x.label,72,'placeholder="Service or material"')+
      two(field('Quantity','itemQty',x.qty,12,'inputmode="decimal"'),select('Unit','itemUnit',C.EACH,x.unit))+
      field('Rate per unit ('+job.currency+')','itemRate',x.rate,12,'inputmode="decimal" placeholder="Rate"')+
      check('remember','Save this item and rate for future jobs',x.remember),actions);
    if($('savedItem'))$('savedItem').onchange=()=>{
      const t=saved[+val('savedItem')];
      if(val('savedItem')!==''&&t){$('itemName').value=t.label;$('itemUnit').value=t.unit;$('itemRate').value=t.rate;}
    };
  }
  function rates(){
    const keys=[];
    function price(key,name){
      const i=keys.push(key)-1;
      return field(name,'rate'+i,job.rates[key]??'',12,'inputmode="decimal" placeholder="—"');
    }
    const surfaceRates=Object.entries(C.SERVICES).filter(([k])=>k!=='other').map(([key,label])=>
      '<div class="rate-block"><h4>'+label+'</h4>'+two(price('measure:'+key+':ft²','Per ft²'),price('measure:'+key+':m²','Per m²'))+
      two(price('measure:'+key+':ft','Per ft'),price('measure:'+key+':m','Per m'))+'</div>').join('');
    const paneRates=job.cats.map(c=>'<div class="rate-block"><h4>'+escape(c.name)+'</h4><div class="rate-grid">'+
      Object.entries(C.SIDES).map(([side,label])=>price(C.paneKey(c.id,side),label)).join('')+'</div></div>').join('');
    const saved=C.copy(book.prefs.templates);
    function drawSaved(){
      const list=$('savedRates');if(!list)return;
      list.innerHTML=saved.map((t,i)=>'<div class="entry"><strong>'+escape(t.label)+', '+escape(t.unit)+'</strong><div><span>'+escape(C.money(C.cents(t.rate),job.currency))+'</span>'+iconButton('trash_can','Forget '+t.label,'data-forget="'+i+'"')+'</div></div>').join('');
      $$('[data-forget]',list).forEach(b=>b.onclick=()=>{saved.splice(+b.dataset.forget,1);drawSaved();});
    }
    modal('My rates',
      field('Your business','business',job.business,80)+field('Phone or email','contact',job.contact,120)+
      two(select('Currency','cur',Object.fromEntries(C.CURRENCIES.map(c=>[c,c])),job.currency),field('Minimum charge','rateMin',job.minimum,12,'inputmode="decimal" placeholder="None"'))+
      
      '<h3>Per pane</h3>'+paneRates+'<h3>Extras</h3>'+two(price('screen','Per screen'),price('track','Per track'))+
      '<details class="mk-more" id="measureRates"><summary>Area &amp; length rates</summary><div class="stack">'+surfaceRates+'</div></details>'+
      (saved.length?'<details class="mk-more"><summary>Saved items</summary><div id="savedRates" class="list"></div></details>':''),
      [['Cancel',close,''],['Save rates',()=>{
        const values=keys.map((k,i)=>val('rate'+i));
        for(const [i,v] of values.entries())if(v&&C.cents(v)===null){
          const el=$('rate'+i);if(el.closest('details'))el.closest('details').open=true;
          return error('Use rates of 0 or more with up to two decimals.','rate'+i);
        }
        const minimum=val('rateMin');
        if(minimum&&C.cents(minimum)===null)return error('Check your minimum charge.','rateMin');
        const common={minimum,currency:val('cur'),business:val('business'),contact:val('contact')};
        Object.assign(job,common);Object.assign(book.prefs,common);
        book.prefs.templates=saved;
        keys.forEach((k,i)=>{job.rates[k]=book.prefs.rates[k]=values[i];});
        save();close();renderQuote();
      },'g-btn--primary','saveRates']]);
    drawSaved();
  }

  const hasWork=()=>C.rows(job).length>0||C.counted(job).length>0||!!job.notes;
  let liveTimer,liveToken=0;
  function liveDocument(){clearTimeout(liveTimer);const t=++liveToken;$('pages').classList.add('busy');action('pdf').disabled=action('print').disabled=true;liveTimer=setTimeout(guard(()=>composeLive(t)),180);}
  // The page on the stage is the real document: the same layout the PDF and the printer get.
  async function composeLive(t){
    if(tab!=='quote')return;
    const snap=C.copy(job),ready=C.quote(snap).ready,price=!noPrices&&ready;
    const result=await P.compose(snap,price,store);
    if(t!==liveToken||tab!=='quote')return;
    releasePaper?.();
    doc={...result,filename:safeName(C.name(snap))+'-'+(price?'estimate':'scope')+'.pdf'};
    releasePaper=P.preview(doc,$('pages'));
    $('print-root').replaceChildren(...$$('#pages>svg').map(s=>s.cloneNode(true)));
    $('pages').classList.remove('busy');
    action('pdf').disabled=action('print').disabled=noPrices?!hasWork():!ready;
  }
  async function printDocument(){
    try{await Promise.all($$('#print-root image').map(img=>img.decode?img.decode():Promise.resolve()));}
    catch(_){message('pageError','A photo could not load for printing. Download the PDF to keep all photos.');return;}
    window.print();
  }
  async function downloadPDF(){
    const d=doc,b=action('pdf');
    if(!d)return;
    b.disabled=true;
    try{
      const blob=await P.pdf(d);
      if(d===doc)GRUG.download(d.filename,blob);
    }finally{b.disabled=false;}
  }
  async function annotate(){
    const p=activePhoto(),filename=safeName(C.name(job))+'-'+safeName(p.name)+'-marked.jpg';
    if(!picture||!p.marks.length)return;
    const image=L.marked(picture,p,C.offset(job,p));
    GRUG.download(filename,await L.encode(image,'image/jpeg',.94));
    image.width=image.height=1;
  }
  const actions={
    help,jobs:showJobs,details:jobDetails,
    files:()=>$('photoFile').click(), camera:()=>$('cameraFile').click(),
    'photo-info':metaPhoto,
    undo:()=>undo('undo','redo'),redo:()=>undo('redo','undo'),
    'zoom-in':()=>layoutPhoto(zoom+1),fit:()=>layoutPhoto(1),
    annotate,categories,'count-list':markList,
    'cancel-measure':()=>{resetPad();save();renderMeasure();},'save-measure':addPiece,
    rates,manual:()=>manual(),print:printDocument,pdf:downloadPDF,
    plain:b=>{noPrices=!noPrices;b.setAttribute('aria-pressed',String(noPrices));liveDocument();}
  };
  function wire(){
    $('closeDialog').onclick=close;
    document.body.addEventListener('click',guard(async e=>{
      const b=e.target.closest('button');if(!b||b.disabled||b.closest('dialog,.gm-panel,#gmenu'))return;
      const d=b.dataset;
      if(d.tab||d.go){go(d.tab||d.go);return;}
      if(d.action&&actions[d.action]){message('pageError');return await actions[d.action](b);}
      if(d.side){job.selection.side=d.side;if(d.side==='excluded')job.selection.screen=job.selection.track=false;renderTally();save();return;}
      if(d.kind){job.selection.cat=d.kind;renderTally();save();return;}
      if(d.photo){if(d.photo!==activePhoto().id)pickPhoto(d.photo);return;}
      for(const k of ['unit','circle','shape','service'])if(d[k]&&d[k]!==job.pad[k])editPad(k,d[k]);
    }));
    $('photoFile').onchange=e=>addPhotos(e.target);$('cameraFile').onchange=e=>addPhotos(e.target);
    for(const k of ['screen','track'])$(k).onchange=e=>{job.selection[k]=e.target.checked;save();};
    for(const k of ['a','b','repeat','sectionName'])$(k).oninput=e=>{
      job.pad[k==='sectionName'?'label':k]=e.target.value;
      delete job.pad[k+'Original'];padDirty=true;message('measureError');save();calcLive();
    };
    $('minimum').oninput=e=>{
      const v=e.target.value.trim();job.minimum=v;
      if(!v||C.cents(v)!==null)book.prefs.minimum=v;
      save();quoteStatus();
    };
    $('attach').onchange=e=>{job.includePhotos=e.target.checked;save();};
    // A drag on a zoomed desktop image pans. Touch scrolling stays native and never adds a mark.
    let down=null, suppress=false;
    surface.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      down={x:e.clientX,y:e.clientY,sx:viewport.scrollLeft,sy:viewport.scrollTop};
      suppress=false;
      if(e.pointerType==='mouse')surface.setPointerCapture(e.pointerId);
    };
    surface.onpointermove=e=>{
      if(!down)return;
      const dx=e.clientX-down.x,dy=e.clientY-down.y;
      if(Math.hypot(dx,dy)>7)suppress=true;
      if(e.pointerType==='mouse'&&suppress&&zoom>1){
        viewport.scrollTo(down.sx-dx,down.sy-dy);
      }
    };
    surface.onpointercancel=()=>{down=null;suppress=true;};
    surface.onpointerup=()=>{down=null;};
    surface.onclick=e=>{
      if(suppress)return;
      const b=stage.getBoundingClientRect();
      if(b.width&&b.height)addMark((e.clientX-b.x)/b.width,(e.clientY-b.y)/b.height);
    };
    $('photoBox').addEventListener('wheel',e=>{e.preventDefault();layoutPhoto(zoom*Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.002));},{passive:false});
    let aimX=.5,aimY=.5;
    const aim=$('aim');
    surface.onblur=()=>{aim.hidden=true;};
    surface.onkeydown=e=>{
      const dir={'ArrowLeft':[-1,0],'ArrowRight':[1,0],'ArrowUp':[0,-1],'ArrowDown':[0,1]}[e.key];
      if(dir){
        e.preventDefault();
        const step=e.shiftKey ? .00625 : .04;
        aimX=Math.min(.989,Math.max(.011,aimX+dir[0]*step));aimY=Math.min(.989,Math.max(.011,aimY+dir[1]*step));
        aim.style.left=100*aimX+'%';aim.style.top=100*aimY+'%';aim.hidden=false;
        aim.scrollIntoView({block:'nearest',inline:'nearest'});
      }
      if(e.key==='Enter'||e.key===' '){e.preventDefault();addMark(aimX,aimY);}
    };
    document.addEventListener('keydown',e=>{
      if(dialog.open||document.documentElement.classList.contains('gm-lock'))return;
      if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
      if(tab==='count'&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
        e.preventDefault();action(e.shiftKey?'redo':'undo').click();
      }
    });
    let raf;
    window.addEventListener('resize',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>layoutPhoto());});
    }
  async function init(){
    store=await L.start(saved);
    book=store.book;activeBook(book.active);padDirty=!!(job.pad.a||job.pad.b||job.pad.label);
    wire();renderJob();go('count',false);
    $('tools').inert=false;
  }
  init().catch(()=>message('pageError','Glass Kit could not open this draft. Reload the page or try another browser.'));
})();
