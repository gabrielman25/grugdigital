(function(){
  'use strict';
  const C=window.GlassCore,L=window.GlassLocal,P=window.GlassPaper;
  const $=id=>document.getElementById(id), $$=(sel,root=document)=>[...root.querySelectorAll(sel)];
  const by=(key,val)=>document.querySelector('[data-'+key+'="'+val+'"]');
  const action=key=>by('action',key);
  let store,book,job,tab='count',zoom=1,picture=null,pictureKey='',photoToken=0,doc=null,releasePaper=null;
  let oldScroll=0,oldFocus=null,loadBusy=false,history=new Map(),padDirty=false;
  const dialog=$('dialog'),body=$('dialogBody'),foot=$('dialogActions');
  const escape=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const icon=n=>GRUG.icon(n);
  const field=(label,id,v='',limit=80,extra='')=>'<label class="field"><span class="g-field-label">'+escape(label)+'</span><input class="g-input" id="'+id+'" autocomplete="off" maxlength="'+limit+'" value="'+escape(v)+'" '+extra+'></label>';
  const options=(obj,v)=>Object.entries(obj).map(([k,n])=>'<option value="'+escape(k)+'"'+(k===v?' selected':'')+'>'+escape(n)+'</option>').join('');
  const select=(label,id,obj,v)=>'<label class="field"><span class="g-field-label">'+escape(label)+'</span><select class="g-input" id="'+id+'">'+options(obj,v)+'</select></label>';
  const notes=(id,val,label='Notes')=>'<label class="field"><span class="g-field-label">'+escape(label)+'</span><textarea id="'+id+'" class="g-input" autocomplete="off" maxlength="1200" rows="3">'+escape(val)+'</textarea></label>';
  const caption=s=>'<p class="quiet">'+escape(s)+'</p>';
  const check=(id,label,on)=>'<label class="check-line"><input type="checkbox" id="'+id+'"'+(on?' checked':'')+'>'+escape(label)+'</label>';
  const iconButton=(type,label,data)=>'<button class="plain" aria-label="'+escape(label)+'" title="'+escape(label)+'" '+data+'>'+icon(type)+'</button>';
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
    const dest=dialog.open?'dialogError':!$('paper').hidden?'printError':id;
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
      const b=document.createElement('button');b.className='g-btn '+kind;
      b.type='button';b.textContent=name;if(id)b.id=id;
      b.addEventListener('click',guard(fn));foot.append(b);
    }
    if(!dialog.open)dialog.showModal();
    body.scrollTop=0;
    if(focus)$(focus)?.focus();else $('closeDialog').focus({preventScroll:true});
  }
  function confirmDialog(title,detail,label,fn,back=close){
    modal(title,'<p>'+escape(detail)+'</p>',[['Cancel',back,''],[label,()=>{close();return fn();},'g-btn--primary','confirm']]);
  }
  function safeName(str){
    return str.trim().replace(/[^A-Za-z0-9_\-]+/g,'-').slice(0,56).replace(/^-+|-+$/g,'')||'glass-kit';
  }
  function renderJob(){
    setText('jobName',C.name(job));
    $('jobTitle').title=C.name(job)+' · Edit details';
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
    for(const v of ['count','measure','quote']){
      $(v).hidden=v!==tab;
      if(v===tab)by('tab',v).setAttribute('aria-current','page');
      else by('tab',v).removeAttribute('aria-current');
    }
    message('pageError');
    $('scopeLink').hidden=tab==='quote';
    if(tab==='count')renderCount();
    if(tab==='measure')renderMeasure();
    if(tab==='quote')renderQuote();
    if(toTop)window.scrollTo({top:0,left:0,behavior:'instant'});
  }
  const resetTab=()=>go(tab,false);
  function jobDetails(){
    modal('Job details',
      field('Job name','nameEdit',job.name,72,'placeholder="Untitled job"')+
      field('Customer','customerEdit',job.customer,88)+
      field('Service address','addressEdit',job.address,180)+
      two(field('Date','dateEdit',job.date,10,'type="date"'),field('Reference','refEdit',job.reference,26))+
      notes('noteEdit',job.notes,'Notes for the customer')+
      caption('These details appear on the estimate and scope sheet.'),
      [['Cancel',close,''],['Save details',()=>{
        if(!val('dateEdit')||!$('dateEdit').validity.valid)return error('Choose a date.','dateEdit');
        Object.assign(job,{name:val('nameEdit'),customer:val('customerEdit'),address:val('addressEdit'),date:val('dateEdit'),reference:val('refEdit'),notes:val('noteEdit')});
        save();close();renderJob();resetTab();
      },'g-btn--primary','saveDetails']]);
  }
  function showJobs(){
    modal('Jobs',
      '<button id="makeJob" class="g-btn g-btn--primary new-job">'+icon('plus')+'New job</button>'+
      '<div class="list">'+book.jobs.map((j,i)=>
        '<div class="entry"><button class="plain job" data-job="'+i+'"><strong>'+escape(C.name(j))+(j===job?' · Current':'')+'</strong>'+
        '<span class="quiet">'+escape(j.date)+' · '+countText(C.tally(C.photos(j)).total,'pane')+' · '+countText(j.measures.length,'measurement')+'</span></button>'+
        iconButton('trash_can','Delete '+C.name(j),'data-delete-job="'+i+'"')+'</div>').join('')+'</div>'+
        caption('Drafts are saved only in this browser. Clearing its site data removes them. Download your scope or estimate before leaving a shared device.'),
      [['Edit current job',jobDetails,'']]);
    $('makeJob').onclick=()=>{
      modal('New job',field('Job name','newJobName','',72,'placeholder="Untitled job"')+
        caption('Starts empty with your saved rates and categories. Your other jobs stay here.'),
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
    modal('Using Glass Kit',
      '<h3>Count by hand</h3><p>Choose a photo and tap each pane. Set the side and extras for the next tap. Both sides count as one pane and two service sides. Exclude keeps a visible mark with no charge or extras. When views overlap, leave panes you already counted unmarked. Tap a number to edit it, or choose Undo.</p>'+
      '<p>Use the zoom buttons to reach small panes. Drag the zoomed photo to move around. With a keyboard, focus the photo, aim with the arrow keys and press Enter.</p>'+
      '<h3>Measure on site</h3><p>Use your tape or measuring wheel. Enter actual lengths or dimensions in feet or meters. No measurements come from the photo.</p>'+
      '<h3>Make a quote</h3><p>Give each item your own rate. Enter 0 for included work. Minimum charge applies once to the whole job. The estimate preview offers print and PDF. A scope sheet leaves out prices.</p>'+
      '<h3>Local drafts</h3><p>Open Jobs to switch or delete drafts. Photos and details stay in this browser on this device. Anyone with access to this browser profile can open them. Copies are resized to 2,048 pixels on the longest side. Originals stay on your device.</p>'+
      caption('Choose JPEG, PNG or WebP up to 25 MB and 52 megapixels. Up to 12 photos per job. Download a copy before clearing site data.')+
      '<p class="quiet">The practice photo is <a href="https://commons.wikimedia.org/wiki/File:Window_shutters_-_Arlington,_MA_-_60.jpg" target="_blank" rel="noreferrer noopener">Window shutters in Arlington</a> by Daderot, CC0 1.0.</p>');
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
    setText('extraTotal',countText(t.screen,'screen')+' · '+countText(t.track,'track'));
    for(const k of ['exterior','interior','both','excluded'])setText(k+'Total',t[k]);
    $('faceCount').hidden=!t.total;
    setText('faceCount',countText(t.included,'pane')+' to clean · '+countText(t.faces,'side'));
    const exclude=job.selection.side==='excluded';
    $('screen').disabled=$('track').disabled=exclude;
    setText('nextTip',exclude?'Excluded panes stay marked and do not add a charge.':'Each tap adds one pane and any checked extras.');
    action('undo').disabled=!h.undo.length;action('redo').disabled=!h.redo.length;
    action('annotate').disabled=!picture||!p.marks.length;
    action('count-list').disabled=!t.total;
    setText('photoTip',p.id==='sample'&&p.marks.length?'Your first photo replaces these practice marks.':
      p.id==='sample'?'Tap a mark to edit it. Zoom in for small panes.':
      countText(p.marks.length,'pane')+' in this view. Tap a mark to edit it.');
    $('sampleLabel').hidden=p.id!=='sample';$('photoChooser').hidden=p.id==='sample';
    if(p.id!=='sample'){
      const pos=job.photos.indexOf(p);
      setText('photoName',(pos+1)+' / '+job.photos.length+' · '+p.name);
      action('prev-photo').disabled=pos<=0;action('next-photo').disabled=pos>=job.photos.length-1;
    }
    $('paneKind').innerHTML=options(cats(),job.selection.cat);
    choose('side',job.selection.side);
    $('screen').checked=job.selection.screen;$('track').checked=job.selection.track;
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
      const label='Pane '+(offset+i+1)+' · '+P.description(job,m);
      el.title=label;el.setAttribute('aria-label',label);el.onclick=()=>editMark(i);
      nodes.append(el);
    });
    $('marks').replaceChildren(nodes);
  }
  const viewport=$('viewport'),stage=$('stage'),surface=$('surface');
  function layoutPhoto(next=zoom){
    if(tab!=='count'||!viewport.clientWidth)return;
    const p=activePhoto(),ratio=p.w/p.h;
    const x=stage.offsetWidth?(viewport.scrollLeft+viewport.clientWidth/2)/stage.offsetWidth:.5;
    const y=stage.offsetHeight?(viewport.scrollTop+viewport.clientHeight/2)/stage.offsetHeight:.5;
    const maxH=Math.max(255,Math.min(490,window.innerHeight*.56));
    const width=Math.min(viewport.clientWidth,maxH*ratio),height=width/ratio;
    zoom=Math.min(5,Math.max(1,next));
    viewport.style.overscrollBehavior=zoom===1?'auto':'contain';
    viewport.style.height=Math.max(48,Math.round(height))+'px';
    stage.style.width=Math.round(width*zoom)+'px';stage.style.height=Math.round(height*zoom)+'px';
    viewport.scrollLeft=zoom===1?0:Math.min(1,x)*stage.offsetWidth-viewport.clientWidth/2;
    viewport.scrollTop=zoom===1?0:Math.min(1,y)*stage.offsetHeight-viewport.clientHeight/2;
    action('zoom-out').disabled=zoom<=1;action('zoom-in').disabled=zoom>=5;
    setText('zoomText',zoom+'×');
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
  function nextPhoto(d){const next=job.photos[job.photos.indexOf(activePhoto())+d];if(next)pickPhoto(next.id);}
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
    message('photoError');setText('photoTip','Preparing photos on this device…');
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
      return '<h3>'+escape(p.name)+'</h3><div class="list">'+p.marks.map((m,i)=>{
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
    modal('Pane categories','<div id="catRows" class="stack"></div><button id="newCat" class="g-btn">'+icon('plus')+'Add category</button>'+
      caption('Renaming a category keeps its rates and marks. You can remove unused categories. Future jobs start with this list.'),
      [['Cancel',close,''],['Save categories',()=>{
        pull();
        const names=new Set();
        for(const [i,c]of draft.entries()){
          if(!c.name||names.has(c.name.toLowerCase()))return error('Give each category a different name.','cat'+i);
          names.add(c.name.toLowerCase());
        }
        job.cats=draft;book.prefs.cats=C.copy(draft);
        if(!job.cats.some(c=>c.id===job.selection.cat))job.selection.cat=draft[0].id;
        for(const h of history.values())for(const key of ['undo','redo'])h[key]=h[key].filter(list=>list.every(m=>draft.some(c=>c.id===m.cat)));
        save();close();renderCount();
      },'g-btn--primary','saveCats']]);
    function pull(){draft.forEach((c,i)=>c.name=val('cat'+i));}
    function draw(){
      $('catRows').innerHTML=draft.map((c,i)=>'<div class="category"><input class="g-input" autocomplete="off" id="cat'+i+'" aria-label="Category '+(i+1)+'" maxlength="36" value="'+escape(c.name)+'">'+
        iconButton('trash_can','Remove category '+(i+1),'data-remove-cat="'+i+'"'+(used.has(c.id)||draft.length===1?' disabled':''))+'</div>').join('');
      $('newCat').disabled=draft.length>=24;
      $$('[data-remove-cat]',body).forEach(b=>b.onclick=()=>{pull();draft.splice(+b.dataset.removeCat,1);draw();});
    }
    $('newCat').onclick=()=>{pull();draft.push({id:C.id(),name:''});draw();$('cat'+(draft.length-1)).focus();};
    draw();
  }

  function renderMeasure(){
    const p=job.pad;
    $('service').innerHTML=options(C.SERVICES,p.service);
    choose('unit',p.unit);choose('shape',p.shape);choose('circle',p.circle);
    $('circleMode').hidden=p.shape!=='circle';
    $('dimB').hidden=!['triangle','rect'].includes(p.shape);
    const first=p.shape==='circle'?(p.circle==='diameter'?'Diameter':'Radius'):p.shape==='triangle'?'Base':'Length';
    setText('dimLabelA',first+' ('+p.unit+')');
    setText('dimLabelB',(p.shape==='triangle'?'Height':'Width')+' ('+p.unit+')');
    setText('sectionLabel',p.service==='other'?'Service name':'Section name (optional)');
    $('sectionName').placeholder=p.service==='other'?'Service to quote':'Front of house';
    $('sectionName').value=p.label;
    for(const k of ['a','b','repeat'])$(k).value=p[k];
    $('cancelMeasure').hidden=!p.editId;
    $('saveMeasure').innerHTML=p.editId?'Save changes':icon('plus')+'Add to job';
    setText('measureTitle',p.editId?'Edit section':'Area & length');
    message('measureError');calcLive();
    const sum=C.totals(job);
    setText('areaTotal',displayMeasure(sum.area)+' '+p.unit+'²');
    setText('lengthTotal',displayMeasure(sum.length)+' '+p.unit);
    $('pieces').innerHTML=job.measures.length?job.measures.map((m,i)=>{
      const r=C.measure(m);
      return '<div class="entry"><div><strong>'+escape(C.measureTitle(m))+' · '+displayMeasure(r.value)+' '+r.unit+'</strong>'+
        '<span class="quiet">'+escape((m.label&&m.service!=='other'?m.label+' · ':'')+C.formula(m))+'</span></div><div>'+
        iconButton('pencil','Edit section '+(i+1),'data-edit-piece="'+i+'"')+
        iconButton('trash_can','Remove section '+(i+1),'data-drop-piece="'+i+'"')+'</div></div>';
    }).join(''):'<p class="empty">Add a section to include it in your totals and quote.</p>';
    $$('[data-edit-piece]').forEach(b=>b.onclick=()=>{
      const item=job.measures[b.dataset.editPiece];
      function edit(){job.pad={...C.copy(item),editId:item.id};padDirty=false;save();renderMeasure();$('measureTitle').scrollIntoView({block:'start'});$('a').focus({preventScroll:true});}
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
    setText('calculated',(r.error?'—':displayMeasure(r.value))+' '+C.unitLabel(p.unit,C.dimension(p.shape)));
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
    GRUG.said(p.editId?'Saved':'Added',{at:$('saveMeasure')});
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
    const reason=!q.lines.length?'Add work to prepare an estimate.':q.overflow?'A quantity or total is too large. Reduce it before exporting.':
      q.minimum===null?'Use a minimum with up to two decimals.':
      q.lines.some(l=>l.rate.trim()&&C.cents(l.rate)===null)?'Use rates from 0 to 9,999,999.99 with up to two decimals.':
      q.missing?'Enter '+countText(q.missing,'rate')+' to finish this estimate.':'';
    setText('rateStatus',reason);$('estimate').disabled=!q.ready;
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
    $('quotePanes').hidden=!t.total;
    setText('quotePanes',C.summary(t)+'\n'+C.work(t));
    setText('currency',job.currency);
    setText('clientName',job.customer||job.name||'Add customer details');
    setText('clientAddress',job.address||job.date);
    $('minimum').value=job.minimum;$('attach').checked=job.includePhotos;
    $('lineItems').innerHTML=q.lines.length?'<div class="quote-line column-head"><span>Work</span><span>Rate</span><span>Amount</span></div>'+
      q.lines.map((l,i)=>{
        const title=escape(l.label);
        const nm=l.type==='manual'?'<button class="plain link" data-edit-item="'+i+'" aria-label="Edit '+title+'">'+title+icon('pencil')+'</button>':'<strong>'+title+'</strong>';
        return '<div class="quote-line"><div class="line-name">'+nm+
          '<span class="line-unit">'+escape(C.quantity(l))+'</span></div>'+
          '<input '+rateAttrs+' id="price'+i+'" aria-label="Rate for '+title+' per '+escape(l.unit)+'" class="g-input" value="'+escape(l.rate)+'">'+
          '<span id="amount'+i+'" class="line-sum">—</span></div>';
      }).join(''):
      '<p class="empty"><button data-go="count" class="plain link">Count panes</button>, <button data-go="measure" class="plain link">measure a surface</button> or add a line item below.</p>';
    q.lines.forEach((l,i)=>$('price'+i).oninput=e=>changePrice(l,e.target.value.trim()));
    $$('[data-edit-item]').forEach(b=>b.onclick=()=>manual(job.manual.find(m=>m.id===q.lines[+b.dataset.editItem].id)));
    $('priceTip').textContent=q.lines.length?'Enter your own rates. Use 0 for included work. Changes apply here and to future jobs.':'Save your usual prices in My rates, or enter them as you go.';
    quoteStatus();
  }
  function manual(item){
    const edit=!!item;
    const x=item||{label:'',qty:'1',rate:'',unit:'each',remember:true};
    const saved=book.prefs.templates;
    const list=Object.fromEntries([['','Choose an item'],...saved.map((t,i)=>[String(i),t.label+' · '+t.unit])]);
    const actions=edit?[['Remove',()=>confirmDialog('Remove line item?',item.label+' will be removed from this job.','Remove',()=>{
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
    modal(edit?'Edit line item':'Add line item',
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
      list.innerHTML=saved.map((t,i)=>'<div class="entry"><strong>'+escape(t.label)+' · '+escape(t.unit)+'</strong><div>'+
        '<span>'+escape(C.money(C.cents(t.rate),job.currency))+'</span>'+iconButton('trash_can','Forget '+t.label,'data-forget="'+i+'"')+'</div></div>').join('');
      $$('[data-forget]',list).forEach(b=>b.onclick=()=>{saved.splice(+b.dataset.forget,1);drawSaved();});
    }
    modal('My rates',
      caption('Set your own prices here or on each quote. These changes apply to this job and future jobs. Other saved jobs keep their prices.')+
      field('Your business','business',job.business,80)+field('Phone or email','contact',job.contact,120)+
      two(select('Currency','cur',Object.fromEntries(C.CURRENCIES.map(c=>[c,c])),job.currency),field('Minimum charge','rateMin',job.minimum,12,'inputmode="decimal" placeholder="None"'))+
      caption('Changing currency changes the label only. Enter rates in that currency.')+
      '<h3>Per pane</h3>'+paneRates+'<h3>Extras</h3>'+two(price('screen','Per screen'),price('track','Per track'))+
      '<details id="measureRates"><summary>Area &amp; length rates</summary><div class="stack">'+surfaceRates+'</div></details>'+
      (saved.length?'<details><summary>Saved line items</summary><div id="savedRates" class="list"></div></details>':''),
      [['Cancel',close,''],['Save rates',()=>{
        const values=keys.map((k,i)=>val('rate'+i));
        for(const [i,v] of values.entries())if(v&&C.cents(v)===null){
          const el=$('rate'+i);if(el.closest('details'))el.closest('details').open=true;
          return error('Use nonnegative rates with up to two decimals.','rate'+i);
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

  async function showDocument(price,button){
    if(!price&&!C.rows(job).length&&!C.counted(job).length&&!job.notes){
      modal('Scope sheet','<p>Add a photo, count panes, measure a section or enter a line item to make a scope sheet.</p>');return;
    }
    const snap=C.copy(job);
    if(price&&!C.quote(snap).ready)return;
    const previous=button.textContent,old=document.activeElement;
    button.disabled=true;button.textContent='Preparing…';
    try{
      const result=await P.compose(snap,price,store);
      if(job.id!==snap.id||dialog.open||doc||!result.pages.length)return;
      doc={...result,filename:safeName(C.name(snap))+'-'+(price?'estimate':'scope')+'.pdf'};
      releasePaper=P.preview(doc,$('pages'));
      oldScroll=window.scrollY;oldFocus=old;
      $('app').hidden=true;$('paper').hidden=false;message('printError');
      window.scrollTo(0,0);$('downloadPDF').focus({preventScroll:true});
      // On a busy phone, allow photo decoding to finish before opening the system print panel.
      const active=doc, print=action('print');
      print.disabled=true;
      try{
        await Promise.all($('#pages image').map(img=>img.decode?img.decode():Promise.resolve()));
      }catch(_){
        if(doc===active)message('printError','A photo could not load for printing. Download the PDF to keep all photos.');
      }finally{if(doc===active)print.disabled=false;}
    }finally{
      button.disabled=price&&!C.quote(job).ready;
      button.innerHTML=button===action('estimate')?icon('file_plus')+'Preview estimate':button===$('scopeLink')?icon('file_plus')+'Scope sheet':escape(previous);
    }
  }
  function closePaper(){
    if(!doc)return;
    releasePaper?.();releasePaper=doc=null;
    $('paper').hidden=true;$('app').hidden=false;
    if(tab==='count')layoutPhoto();
    window.scrollTo(0,oldScroll);
    oldFocus?.focus({preventScroll:true});
  }
  async function downloadPDF(){
    const d=doc,b=$('downloadPDF');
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
    'photo-info':metaPhoto,'prev-photo':()=>nextPhoto(-1),'next-photo':()=>nextPhoto(1),
    undo:()=>undo('undo','redo'),redo:()=>undo('redo','undo'),
    'zoom-in':()=>layoutPhoto(zoom+1),'zoom-out':()=>layoutPhoto(zoom-1),fit:()=>layoutPhoto(1),
    annotate,categories,'count-list':markList,
    'cancel-measure':()=>{resetPad();save();renderMeasure();},'save-measure':addPiece,
    rates,manual:()=>manual(),estimate:b=>showDocument(true,b),scope:b=>showDocument(false,b),
    'close-paper':closePaper,print:()=>window.print(),pdf:downloadPDF
  };
  function wire(){
    $('closeDialog').onclick=close;
    for(const parent of [$('app'),$('paper')])parent.addEventListener('click',guard(async e=>{
      const b=e.target.closest('button');if(!b||b.disabled)return;
      const d=b.dataset;
      if(d.tab||d.go){go(d.tab||d.go);return;}
      if(d.action&&actions[d.action]){message('pageError');return await actions[d.action](b);}
      if(d.side){job.selection.side=d.side;if(d.side==='excluded')job.selection.screen=job.selection.track=false;renderTally();save();return;}
      for(const k of ['unit','circle','shape'])if(d[k]&&d[k]!==job.pad[k])editPad(k,d[k]);
    }));
    $('photoFile').onchange=e=>addPhotos(e.target);$('cameraFile').onchange=e=>addPhotos(e.target);
    $('paneKind').onchange=e=>{job.selection.cat=e.target.value;save();};
    for(const k of ['screen','track'])$(k).onchange=e=>{job.selection[k]=e.target.checked;save();};
    $('service').onchange=e=>editPad('service',e.target.value);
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
      if(doc){if(e.key==='Escape')closePaper();return;}
      if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
      if(tab==='count'&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
        e.preventDefault();action(e.shiftKey?'redo':'undo').click();
      }
    });
    let raf;
    window.addEventListener('resize',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>layoutPhoto());});
    const favicon=GRUG.logo('tile','light',{cls:false}).replace(/#9BE338/gi,'#A5E2FF');
    document.querySelector('link[rel="icon"]').href='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(favicon);
  }
  async function init(){
    store=await L.start(saved);
    book=store.book;activeBook(book.active);padDirty=!!(job.pad.a||job.pad.b||job.pad.label);
    wire();renderJob();go('count',false);
    $('tools').inert=false;
  }
  init().catch(()=>message('pageError','Glass Kit could not open this draft. Reload the page or try another browser.'));
})();
