/* Mobile and desktop use the same controls, model, and history. No sign-in or
   network service. Only a validated recipe and saved thumbnail stay locally. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  const {cubes,grugs,mixes,forms,surfaces,samePet,finishes,title,name,colorways,fresh,validate,paint,shuffle,fits,hasGrug}=PetDesign;
  const {parts,palette,families,eyes,patterns}=PET_ASSETS;
  const {map:tiles,cols,rows}=PET_TILES;
  const icon=k=>GRUG.icon(k);
  const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const pre='grug.pet-maker.v1.';
  const load=(key,fallback)=>{
    try{return JSON.parse(localStorage.getItem(pre+key))??fallback;}catch{return fallback;}
  };
  function store(key,value){
    try{localStorage.setItem(pre+key,JSON.stringify(value));return true;}catch{return false;}
  }
  const familyOf=d=>mixes.some(x=>samePet(x.design,d))?'mix':d.type;
  let design=mixes[2].design;
  try{design=validate(load('current',null));}catch{}
  // The link holds only allowlisted design choices in its URL fragment.
  // Fragments never leave the browser in the HTTP request for the maker.
  function shareUrl(d){
    const defaults=fresh(d.type,d.id);
    const recipe={type:d.type,id:d.id};
    for(const [key,value] of Object.entries(d))if(!same(value,defaults[key]))recipe[key]=value;
    const payload=btoa(JSON.stringify(recipe)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
    const href=new URL('./',location.href);
    href.hash='pet='+payload;
    return href.href;
  }
  function readLink(){
    const match=/^#pet=([a-zA-Z0-9_-]{1,4096})$/.exec(location.hash);
    if(!match)return null;
    try {
      const raw=JSON.parse(atob(match[1].replaceAll('-','+').replaceAll('_','/')));
      return validate({...fresh(raw.type,raw.id),...raw});
    } catch{return null;}
  }
  const shared=readLink();
  if(shared)design=shared;
  const saved=[];
  const raw=load('saved',[]);
  if(Array.isArray(raw))for(const item of raw.slice(0,36)){
    try{
      if(typeof item.photo==='string'&&/^data:image\/(webp|png);base64,[a-z0-9+/=]+$/i.test(item.photo))
        saved.push({design:validate(item.design),photo:item.photo});
    }catch{}
  }
  const stage=new PetStage($('pet'),$('ground')).interactive();
  stage.fill=matchMedia('(max-width:760px)').matches ? .85 : .8;
  const panel=$('panel'),sub=$('subhead'),status=$('status');
  const prev=[],next=[];
  let tab='pets',section=familyOf(design),returnTab='pets',model=null,serial=0,busy=true;
  let editStart=null,timer=0,error=false,partChoice='',opening=null;
  const categories={body:'Body',face:'Face',coat:'Coat',extra:'Extras'};
  const touch=navigator.maxTouchPoints>0;
  // Some WebKit ports expose color inputs as plain text. Show an editable
  // hex value there. The swatches remain available with either input type.
  const nativeColor=Object.assign(document.createElement('input'),{type:'color'}).type==='color';
  $('maker').classList.toggle('hex-inputs',!nativeColor);
  const savedAt=()=>saved.findIndex(x=>same(x.design,design));
  const say=msg=>{$('live').textContent=msg;};
  const showStatus=(msg='',bad=false)=>{
    status.textContent=msg;status.hidden=!msg;status.classList.toggle('error',bad);
  };
  const setPressed=(button,yes)=>button.setAttribute('aria-pressed',String(yes));
  function syncButtons(){
    $('undo').disabled=!prev.length;$('redo').disabled=!next.length;
    const kept=savedAt()>=0;
    const keep=$('keep');
    setPressed(keep,kept);keep.disabled=busy||error;
    keep.title=kept?'Remove from saved pets':'Save this pet';
    keep.setAttribute('aria-label',keep.title);
    $('export').disabled=busy||error;
    $('current').textContent=name(design);
    $('maker').dataset.surface=design.surface;
    $('surface').querySelector('[value="'+design.surface+'"]').checked=true;
    const hint=tab==='coat'?'Tap a part to color':'Tap a part to edit';
    $('gesture').textContent=hint;
    $('instructions').textContent=hint+' · '+'Drag to turn · '+(touch?'Pinch':'Scroll')+' to zoom';
    $('pet').setAttribute('aria-busy',String(busy));
    for(const b of document.querySelectorAll('[data-file]'))b.disabled=busy||error;
    for(const b of $('tabs').querySelectorAll('button'))setPressed(b,tab===b.dataset.tab);
  }
  function hideProgress(){
    clearTimeout(timer);
    $('progress').hidden=true;$('progress-message').textContent='';
    if($('progress').contains(document.activeElement))$('pet').focus({preventScroll:true});
  }
  function begin(label){
    const call=++serial;
    clearTimeout(timer);busy=true;error=false;showStatus();syncButtons();
    $('retry').hidden=true;$('cancel').textContent='Cancel';
    $('progress').classList.remove('failed');$('progress').hidden=false;
    $('progress-message').textContent=label;
    timer=setTimeout(()=>{
      if(call!==serial)return;
      serial++;PetModel.cancel();
      failure('This took too long. Try again or pick another pet.');
    },45000);
    return call;
  }
  function failure(message){
    clearTimeout(timer);busy=false;error=true;syncButtons();
    $('progress').classList.add('failed');$('progress-message').textContent=message;
    $('retry').hidden=false;$('cancel').textContent=model?'Go back':'Start over';
    showStatus('Choose another pet or try again.',true);
  }
  function cancel(){
    if(!busy&&!error)return;
    serial++;opening=null;PetModel.cancel();hideProgress();busy=error=false;
    editStart=null;showStatus();
    // Restore the last *rendered* recipe. Discard only pending selections.
    if(model){
      design=model.design;
      const at=prev.findLastIndex(d=>same(d,design));
      if(at>=0)prev.length=at;
      drawPanel(true);syncButtons();say('Kept '+name(design));
    }else{design=mixes[2].design;section='mix';drawPanel();update();}
  }
  async function update(){
    // A link seeds the first design. Once edited (including sliders, colors or
    // undo), the saved local design must win if the visitor refreshes the tab.
    if(location.protocol.startsWith('http')&&location.hash.startsWith('#pet=')&&!same(readLink(),design)){
      try{window.history.replaceState(null,'',location.pathname+location.search);}catch{}
    }
    opening=null;
    const call=begin('Making '+name(design)+'…');
    try{
      if(design.type==='cube')PetModel.cancel();
      const made=await PetModel.build(design);
      if(call!==serial)return;
      stage.set(made);model=made;busy=false;
      hideProgress();showStatus();syncButtons();
      store('current',design);
      say(name(design)+' ready in '+surfaces[design.surface]);
      if(tab==='export')drawPanel(true);
      if(tab==='coat'&&!editStart)refreshParts();
    }catch(e){
      if(call!==serial)return;
      failure(e.message?.includes('too long')?e.message:'Couldn’t make this pet.');
    }
  }
  function refreshParts(typing=false){
    const box=$('part-colors');
    if(!box)return;
    if(typing){
      // WebKit can blur a text-like color field between pointerdown and
      // click. Update neighboring labels during input, before that next
      // tap, without replacing the live field or moving the tapped tile.
      const temp=document.createElement('template');
      temp.innerHTML=PetOptions.partPanel(design,model,partChoice);
      const next=temp.content.firstElementChild;
      for(const selector of ['.group-head','#piece','.paint-swatches','.link-part']){
        const old=box.querySelector(selector),node=next.querySelector(selector);
        if(old&&node)old.replaceWith(node);
        else if(node)box.append(node);
        else old?.remove();
      }
      return;
    }
    const active=box.contains(document.activeElement)?document.activeElement:null;
    const scroll=panel.scrollTop;
    box.outerHTML=PetOptions.partPanel(design,model,partChoice);
    panel.scrollTop=scroll;
    if(active){
      const el=[...$('part-colors').querySelectorAll('input,button,select')].find(n=>n.tagName===active.tagName&&
        Object.entries(active.dataset).every(([k,v])=>n.dataset[k]===v));
      (el||$('piece'))?.focus({preventScroll:true});
    }
  }
  function record(d){
    if(!same(d,prev.at(-1)))prev.push(d);
    if(prev.length>64)prev.shift();
    next.length=0;
  }
  function change(input,keepScroll=true){
    const d=validate(input);
    if(same(d,design)){if(error||opening)update();return;}
    record(design);
    if(d.type!==design.type||d.id!==design.id){stage.view.zoom=1;partChoice='';}
    design=d;
    drawPanel(keepScroll);update();
  }
  function history(source,target){
    if(!source.length)return;
    target.push(design);
    if(design.type!==source.at(-1).type||design.id!==source.at(-1).id)stage.view.zoom=1;
    design=source.pop();
    if(tab==='pets'&&section!=='saved'&&section!=='mix')section=familyOf(design);
    drawPanel(true);update();
  }
  function navigate(to){
    if(to==='guide'||to==='export'){
      if(tab!==to&&tab!=='guide'&&tab!=='export')returnTab=tab;
    }
    tab=to;if(!busy&&!error)showStatus();drawPanel(false);syncButtons();
    if(['guide','export'].includes(tab))sub.querySelector('button')?.focus({preventScroll:true});
  }
  function toggleSave(){
    if(!model||busy||error)return;
    const index=savedAt();
    if(index>=0)saved.splice(index,1);
    else{
      if(saved.length>=36){showStatus('Your shelf is full. Remove a saved pet to make room.',true);return;}
      const photo=stage.capture(152,.86).toDataURL('image/webp',.86);
      saved.unshift({design,photo});
    }
    if(!store('saved',saved))showStatus('Storage is off. Save a GLB to keep this pet after closing the page.',true);
    else {showStatus();say(index>=0?'Removed from saved pets':'Saved on this device');}
    if(tab==='pets')drawPanel(true);syncButtons();
  }
  const tick='<span class="tick" aria-hidden="true">'+icon('checkmark')+'</span>';
  const art=key=>{
    const i=tiles[key];
    if(i==null)return icon('cross');
    return '<i class="art" aria-hidden="true" style="background-size:'+cols*100+'% '+rows*100+'%;background-position:'+
      ((i%cols)/(cols-1)*100)+'% '+Math.floor(i/cols)/(rows-1)*100+'%"></i>';
  };
  function tile(label,key,value,selected,visual,aria){
    return '<button type="button" class="tile" data-key="'+key+'" data-value="'+value+'" aria-label="'+(aria||label)+
      '" aria-pressed="'+selected+'"><span class="picture">'+visual+tick+'</span><span>'+label+'</span></button>';
  }
  const group=(heading,extra='')=>'<div class="group-head"><h3>'+heading+'</h3>'+extra+'</div>';
  const gallery=(contents,kind='')=>'<div class="gallery '+kind+'">'+contents.join('')+'</div>';
  const available=k=>Object.keys(tiles).filter(key=>key.startsWith(k+'/')).map(key=>key.split('/')[1]);
  const chip=(key,value,label,selected)=>'<button type="button" class="choice" data-key="'+key+'" data-value="'+value+
    '" aria-pressed="'+selected+'">'+label+'</button>';
  const texts=(key,ids,labels={})=>'<div class="choices">'+ids.map(id=>chip(key,id,labels[id]||title(id),design[key]===id)).join('')+'</div>';
  const colors=(key,heading)=>{
    const entries=Object.entries(palette[key]);
    return group(heading,'<span class="g-small">'+title(design[key])+'</span>')+'<div class="chips">'+entries.map(([id,hex])=>
      '<button type="button" class="chip" title="'+title(id)+'" aria-label="'+heading+' '+id+'" aria-pressed="'+(design[key]===id)+
      '" data-key="'+key+'" data-value="'+id+'" style="background:'+hex+'">'+tick+'</button>').join('')+'</div>';
  };
  const slider=(key,label)=>{
    const value=Math.round(design[key]*100);
    return '<label class="slider">'+label+'<input type="range" min="0" max="100" value="'+value+'" data-adjust="'+key+'"><output>'+value+'</output></label>';
  };
  const options=(key,values,labels={},selected=design[key],style='short')=>gallery(values.map(id=>
    tile(labels[id]||title(id),key,id,selected===id,art(key+'/'+id))),style);
  const feed=PetGallery.create(panel,{tile,read:()=>design,busy:()=>busy||error,announce:say});
  function petPicker(){
    sub.innerHTML='<div class="subrow">'+[['cube','Cube pets',cubes.length],['psx','Grug PSX',grugs.length],['mix','Mixes',mixes.length],['saved',icon('heart')+'<span>Saved</span>',saved.length||'']].map(([id,label,count])=>
      '<button type="button" data-section="'+id+'" aria-label="'+(id==='saved'?'Saved pets':label)+'" aria-pressed="'+(section===id)+'">'+label+(count!==''?' <small>'+count+'</small>':'')+'</button>').join('')+'</div>';
    if(section==='saved'){
      const list=saved.length?gallery(saved.map(({design:d,photo},i)=>tile(name(d),'saved',i,same(d,design),'<img alt="" src="'+photo+'">'))):
        '<p>Tap the heart to keep a pet on this device.</p>';
      return list+'<button class="g-btn full" data-act="open">'+icon('folder_open')+' Open a Pet Maker GLB</button>'+
        '<p class="g-small">Saved pets stay in this browser. A GLB lets you keep a copy or edit on another device.</p>';
    }
    if(section==='mix'){
      return gallery(mixes.map(({label,design:d},i)=>tile(label,'starter',i,samePet(design,d),art('mix/'+i))))+
        '<p class="smallprint">Try a ready-made mix, then tap its features to change them.</p>';
    }
    const psx=section==='psx';
    return gallery((psx?grugs:cubes).map(id=>{
      const label=psx?families[id].title:title(id);
      return tile(label,section,id,design.type===section&&design.id===id,art(section+'/'+id));
    }))+'<p class="smallprint">'+(psx?'Grug Digital PS1 creatures. <a href="/asset-studio/#cart" target="_blank" rel="noopener">Model terms</a>':
      'Cube Pets 2.0 by <a href="https://kenney.nl/assets/cube-pets" target="_blank" rel="noopener">Kenney</a> · CC0')+'</p>';
  }
  function bodyPanel(){
    const remix='<button type="button" class="text-action" data-act="remix">Remix '+
      (design.type==='cube'?title(design.id).toLowerCase():'creature')+'</button>';
    if(design.type==='psx')return group('Build',remix)+slider('plump','Width')+slider('tall','Height')+slider('parts','Details')+
      '<p class="g-small">Grug creatures have their own ears and features. Use a cube pet to swap ears.</p>'+
      '<button class="g-btn full" data-act="cube">'+icon('cube')+' Browse cube pets</button>';
    return group('Shape',remix)+options('form',Object.keys(forms),{},design.form,'')+
      group('Ears & crests')+options('ears',['none',...available('ears')],{none:'None',bee:'Feelers',chick:'Tuft',fish:'Fin',parrot:'Crest',monkey:'Round',caterpillar:'Antennae'});
  }
  function facePanel(){
    if(design.type==='psx')return group('Expression')+texts('look',['happy','curious','alert','sleepy','calm'])+
        PetOptions.blinkPanel(design)+slider('eyes','Eye size')+colors('iris','Eye color')+group('Cheeks')+
        '<div class="choices">'+chip('cheeks','on','Rosy',design.cheeks)+chip('cheeks','off','Plain',!design.cheeks)+'</div>';
    const current=design.eyes;
    const classic=['fox','cat','chick','caterpillar','panda'];
    let selected=current;
    if(!eyes[current]&&!classic.includes(current)){
      selected=['parrot','fish','monkey','penguin'].includes(current)?'chick':'fox';
    }
    const muzzle=available('muzzle');
    const equivalent={chick:'chick',penguin:'chick',fish:'bee',caterpillar:'bee',tiger:'lion',panda:'polar',crab:'bee'};
    return group('Kenney cartoon eyes')+options('eyes',classic,{fox:'Classic',cat:'Golden',chick:'Round',caterpillar:'Small',panda:'Panda'},selected,'eyesRow')+
      group('Grug PSX eyes')+options('eyes',Object.keys(eyes),{},design.eyes,'eyesRow')+
      PetOptions.blinkPanel(design)+group('Nose & mouth')+options('muzzle',muzzle,{bee:'Smile',monkey:'Tongue',chick:'Beak',beaver:'Teeth',elephant:'Trunk'},equivalent[design.muzzle]||design.muzzle);
  }
  function coatPanel(){
    const psx=design.type==='psx';
    const theme=gallery(colorways.map((scheme,i)=>{
      const [label,a,b,c]=scheme, swatches=[palette.skin[a],palette.spot[b],palette.thing[c]];
      const chosen=psx?(design.skin===a&&design.spot===b&&design.thing===c):(design.coat===swatches[0]&&design.spot===swatches[1]&&design.trim===swatches[2]);
      return '<button class="tile" type="button" data-key="scheme" data-value="'+i+'" aria-pressed="'+chosen+'"><span class="picture scheme">'+
        swatches.map(hex=>'<i style="background:'+hex+'"></i>').join('')+tick+'</span><span>'+label+'</span></button>';
    }),'schemes');
    let s=PetOptions.partPanel(design,model,partChoice)+group('Palettes','<button class="text-action" data-act="original">Original colors</button>')+theme;
    if(!psx){
      const values=PetModel.selectedColors(design);
      s+=group('Pick your colors')+'<div class="custom">'+[['coat','Fur'],['spot','Pattern'],['trim','Trim']].map(([key,label])=>
        '<label class="tint"><i style="background:'+values[key]+'"></i>'+label+'<input type="color" data-adjust="'+key+'" value="'+values[key]+'"></label>').join('')+'</div>';
      s+=PetOptions.pawPanel(design,$('paw-options')?.open);
      const id=design.marks==='native'?(parts[design.id].marks?(design.id==='dog'||design.id==='giraffe'?'cow':design.id):'plain'):design.marks;
      s+=group('Kenney patterns')+options('marks',['plain','tiger','cow','bee','fish','hog','caterpillar','panda'],
        {tiger:'Tiger',cow:'Spots',bee:'Band',fish:'Clownfish',hog:'Ridges',caterpillar:'Shell',panda:'Patch'},id,'')+
        group('Grug patterns')+options('marks',Object.keys(patterns),{spots:'Dapple'},design.marks,'');
      if(patterns[design.marks])s+=group('Pattern placement')+texts('side',['both','left','right'],{both:'Both sides',left:'Left only',right:'Right only'});
    } else {
      s+=group('Pattern')+texts('pattern',['plain','spots','dots','stripes','patches','fade'])+
        (design.pattern==='plain'?'':slider('amount','Amount'));
    }
    if(design.surface==='plastic')s+=group('Plastic finish')+options('finish',Object.keys(finishes),{},design.finish,'');
    if(psx)s+=colors('skin','Body color')+colors('spot','Pattern color')+colors('thing','Detail color')+colors('accent','Accent');
    return s;
  }
  function extraPanel(){
    if(design.type==='psx'){
      return group('Creature mix')+'<p class="g-small">Blend in traits from a second Grug creature.</p>'+
        (design.mix==='none'?'':slider('share','Mix'))+gallery(['none',...grugs.filter(k=>k!==design.id)].map(id=>
          tile(id==='none'?'None':families[id].title,'mix',id,design.mix===id,art('psx/'+id))));
    }
    const allowed=available('extra').filter(id=>fits(design.ears,id)&&(id!=='hog'||design.muzzle==='hog'));
    return group('Tails')+options('tail',['none',...available('tail')],{cat:'Curled',fox:'Fluffy',parrot:'Feathers'})+
      group('Extras that fit')+options('extra',['none',...allowed],{bunny:'Fluff',bee:'Bee wings',tiger:'Cheeks',chick:'Wings',koala:'Forelock',lion:'Mane',
        deer:'Antlers',parrot:'Feathers',monkey:'Tuft',cow:'Horns',elephant:'Fringe',penguin:'Flippers',giraffe:'Knobs',fish:'Fins',crab:'Claws',caterpillar:'Blush',hog:'Tusks'})+
      '<p class="g-small">Try another pair of ears to fit different extras.</p>';
  }
  function exportPanel(){
    if(!model||busy)return '<p>Preparing the model…</p>';
    const dim=model.map.width;
    const source=hasGrug(design)?'Includes Grug Digital creature assets. See <a href="/asset-studio/#cart" target="_blank" rel="noopener">Grug’s model terms</a> for commercial use.':
      'Made with Kenney Cube Pets 2.0 · CC0.';
    const share=navigator.canShare&&navigator.share;
    const link=/^https?:$/.test(location.protocol);
    return '<div class="caption">'+icon('cube')+'<span><strong>'+name(design)+'</strong><span>'+
      surfaces[design.surface]+' · '+(model.index.length/3).toLocaleString('en-US')+' triangles · '+dim+' × '+dim+' texture</span></span></div>'+
      '<div class="exports"><button class="g-btn g-btn--brand" data-file="glb">'+icon('arrow_down_to_bracket')+' Download GLB</button>'+
      '<button class="g-btn" data-file="texture">'+icon('grid_fine')+' Texture PNG</button>'+
      '<button class="g-btn" data-file="photo">'+icon('image')+' Transparent picture</button>'+
      (link?'<button class="g-btn" data-act="copy">'+icon('link')+' Copy design link</button>'+
        '<input id="linkText" type="text" aria-label="Design link" readonly hidden>':'')+
      (share?'<button class="g-btn" data-file="share">'+icon('arrow_up_right')+' Share model</button>':'')+'</div>'+
      '<p class="g-small">The GLB contains the 3D pet and its texture. Reopen it here to keep editing.</p>'+
      '<button class="text-action" data-act="open">Open a Pet Maker GLB</button>'+
      '<p class="smallprint">'+(model.blink?'Includes the Blink animation.':'Static model.')+
      ' No game scripts. Check scale and materials in your game editor. '+source+'</p>';
  }
  function guidePanel(){
    return group('Make a pet')+'<p>Choose a starter or scroll for more pets, then try a new face or coat. Shuffle changes the whole pet. The smaller dice button changes one section. In Body, tap Remix to keep the species.</p>'+
      group('Change material')+'<p>Pick Roblox Plastic for a smooth finish or PSX Pixel for a textured coat. Your pet stays the same. Change the shine in Coat with Plastic selected.</p>'+
      group('Color a part')+'<p>Open Coat and tap a part of your pet or choose it from the list. A custom color stays when you change palettes. Use the palette link to reset one part or Relink all to reset all parts.</p>'+
      group('Add personality')+'<p>In Face, choose Blink or Still. For cube pets, open Paw colors in Coat to tint a whole side. A Grug pattern lets you put markings on just one side.</p>'+
      group('Look around')+'<p>Drag to turn. Pinch or scroll to zoom. Double-tap to reset. On a keyboard use the arrow keys, +, − and Home.</p>'+
      group('Keep it')+'<p>The heart saves a copy in this browser. Export a GLB to move between devices or edit it again later. Everything is made on your device.</p>'+
      '<button class="g-btn full" data-act="open">'+icon('folder_open')+' Open a Pet Maker GLB</button>'+
      group('About the models')+'<p><a href="https://kenney.nl/" target="_blank" rel="noopener">Kenney Cube Pets 2.0</a> is CC0. Grug eyes, patterns, pixel materials and PSX creatures use <a href="/asset-studio/#cart" target="_blank" rel="noopener">Grug Digital’s model terms</a>.</p>'+
      '<p class="smallprint">Experimental tool from Grug Digital. Not sponsored or endorsed by Roblox Corporation. Choose Blink or Still in Face before you export.</p>'+
      '<p><a href="https://discord.gg/3ENePvNGJy" target="_blank" rel="noopener">Discord</a> · <a href="https://polysw.itch.io/" target="_blank" rel="noopener">itch.io</a></p>';
  }
  function drawPanel(keep=false){
    const scroll=keep?panel.scrollTop:0,active=document.activeElement;
    const restore=keep&&active?.closest('.editor')&&active.dataset?{...active.dataset}:null;
    feed.close();
    if(categories[tab]){
      sub.innerHTML='<h2>'+categories[tab]+'</h2><button type="button" class="mini" data-act="roll">'+icon('dice')+' Shuffle '+categories[tab].toLowerCase()+'</button>';
    }else if(['guide','export'].includes(tab)){
      sub.innerHTML='<h2>'+(tab==='export'?'Export pet':'How it works')+'</h2><button type="button" class="mini" data-act="back">'+icon('arrow_left')+' Back</button>';
    }
    panel.innerHTML=({pets:petPicker,body:bodyPanel,face:facePanel,coat:coatPanel,extra:extraPanel,export:exportPanel,guide:guidePanel})[tab]();
    if(tab==='pets'&&section!=='saved'){
      panel.insertAdjacentHTML('beforeend',feed.markup(section));
      feed.mount(section);
    }else panel.scrollTop=scroll;
    if(restore&&Object.keys(restore).length) {
      const found=[...document.querySelectorAll('.editor button,.editor input,.editor select')].find(el=>Object.entries(restore).every(([k,v])=>el.dataset[k]===v));
      found?.focus({preventScroll:true});
    }
  }

  async function copyDesign(){
    const text=shareUrl(design),button=panel.querySelector('[data-act=copy]');
    try{
      await navigator.clipboard.writeText(text);
      if(button.isConnected)GRUG.said('Copied',{at:button});
    }catch{
      const input=$('linkText');if(!input)return;
      input.value=text;input.hidden=false;input.focus();input.select();
      showStatus('Copy the selected link to reopen this pet on another device.');
    }
  }
  function act(action){
    if(action==='more')feed.more(true);
    if(action==='link')change(PetOptions.paintPart(design,$('piece').value,null));
    if(action==='relink')change(PetOptions.relink(design));
    if(action==='copy')copyDesign();
    if(action==='clear-paws')change({...design,paws:[null,null,null,null]});
    if(action==='roll')change(shuffle(design,tab));
    if(action==='remix')change(shuffle(design,null,true));
    if(action==='back')navigate(returnTab);
    if(action==='open')$('reopen').click();
    if(action==='cube'){navigate('pets');section='cube';drawPanel();}
    if(action==='original'){
      const start=fresh(design.type,design.id),d={...design};
      for(const k of design.type==='cube'?['coat','spot','trim']:['skin','spot','thing','accent','skin2','thing2'])d[k]=start[k];
      delete d.linked;
      change(d);
    }
  }
  function select(key,value){
    if(key==='morePet'){stage.reset();change(feed.variation(Number(value)).design);return;}
    if(key==='paint'){change(PetOptions.paintPart(design,$('piece').value,value));return;}
    if(key==='cube'||key==='psx'){
      stage.reset();change({...fresh(key,value),surface:design.surface,blink:design.blink});return;
    }
    if(key==='saved'){stage.reset();change(saved[Number(value)].design);return;}
    if(key==='starter'){stage.reset();change({...mixes[Number(value)].design,surface:design.surface,blink:design.blink});return;}
    if(key==='scheme'){change(paint(design,colorways[Number(value)]));return;}
    const d={...design,[key]:['cheeks','blink'].includes(key)?value==='on':value};
    if(d.type==='psx'&&key==='skin')d.skin2=value;
    if(d.type==='psx'&&key==='thing')d.thing2=value;
    if(key==='ears'&&!fits(d.ears,d.extra))d.extra='none';
    if(key==='muzzle'&&d.extra==='hog'&&value!=='hog')d.extra='none';
    if(key==='mix'&&value!=='none'&&(d.share<.1||d.share>.9))d.share=.35;
    change(d);
  }
  async function download(kind,button){
    if(!model||busy||error)return;
    try{
      const file=PetFiles.file(model,kind==='share'?'glb':kind,()=>stage.capture(1024));
      if(kind==='share'){
        if(!navigator.canShare?.({files:[file]})){
          showStatus('This browser cannot share GLB files. Use Download GLB instead.',true);return;
        }
        await navigator.share({files:[file],title:model.name});
      }else PetFiles.save(file);
      showStatus();GRUG.said(kind==='share'?'Shared':'Ready',{at:button});
    }catch(e){
      if(e.name!=='AbortError')showStatus('Could not save this file. Try the download again.',true);
    }
  }
  async function openFile(e){
    const input=e.currentTarget,file=input.files?.[0];input.value='';
    if(!file)return;
    PetModel.cancel();opening=file;
    const call=begin('Opening pet…');
    try{
      const d=await PetFiles.reopen(file);
      if(call!==serial)return;
      opening=null;stage.reset();tab='pets';section=familyOf(d);
      if(same(d,design)){drawPanel();update();}else change(d,false);
    }catch(err){
      if(call!==serial)return;
      opening=null;cancel();showStatus(err.message||'Could not open this pet.',true);
    }
  }
  function finishEdit(){
    if(!editStart)return;
    if(!same(editStart,design))record(editStart);
    editStart=null;syncButtons();
  }
  function adjust(e){
    const input=e.target,k=input.dataset.adjust;
    if(input.id==='piece'){
      if(e.type==='change'){partChoice=input.value;refreshParts();}
      return;
    }
    if(!k)return;
    const isColor=input.getAttribute('type')==='color';
    if(isColor&&!/^#?[a-f0-9]{6}$/i.test(input.value)){
      if(e.type==='change'){
        input.value=input.defaultValue;
        showStatus('Use six digits like #8158CF for a color.',true);
      }
      return;
    }
    if(!editStart)editStart=design;
    const value=isColor?'#'+input.value.replace(/^#/,'').toLowerCase():Number(input.value)/100;
    if(isColor){
      input.parentElement.querySelector('i').style.background=value;
      if(k==='paint')input.previousElementSibling.textContent=value.toUpperCase();
    }
    else input.nextElementSibling.textContent=input.value;
    const proposed=k==='paint'?PetOptions.paintPart(design,input.dataset.piece,value):
      k==='paw'?PetOptions.pawEdit(design,input.dataset.paw,value):{...design,[k]:value};
    if(['coat','spot','trim'].includes(k))proposed.linked=true;
    if(k==='spot'&&(design.marks==='plain'||(design.marks==='native'&&!parts[design.id].marks))){
      proposed.marks='tiger';
    }
    const d=validate(proposed);
    if(!same(d,design)){design=d;update();}
    if(isColor&&!nativeColor&&e.type==='input')refreshParts(true);
    if(e.type==='change'){
      finishEdit();
      if(isColor&&nativeColor)drawPanel(true);
    }
  }
  document.querySelector('.editor').addEventListener('click',e=>{
    const button=e.target.closest('button');
    if(!button||button.disabled)return;
    const {tab:target,section:family,act:action,key,value,file}=button.dataset;
    if(target){navigate(target);return;}
    if(family){section=family;drawPanel();sub.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});return;}
    if(action)act(action);
    if(key)select(key,value);
    if(file)download(file,button);
  });
  panel.addEventListener('focusout',e=>{if(e.target.dataset.adjust)finishEdit();});
  panel.addEventListener('input',adjust);
  panel.addEventListener('change',adjust);
  $('cancel').onclick=cancel;
  $('retry').onclick=()=>opening?$('reopen').click():update();
  $('reopen').addEventListener('change',openFile);
  $('undo').onclick=()=>history(prev,next);
  $('redo').onclick=()=>history(next,prev);
  $('keep').onclick=toggleSave;
  $('guide').onclick=()=>navigate(tab==='guide'?returnTab:'guide');
  $('export').onclick=()=>navigate(tab==='export'?returnTab:'export');
  $('shuffle').onclick=()=>{
    if(!['pets','body','face','coat','extra'].includes(tab))tab='pets';
    const family=tab==='pets'&&['psx','cube'].includes(section)?section:design.type;
    section=family;stage.reset();
    const start=family===design.type?design:{...fresh(family,family==='psx'?'toad':'fox'),surface:design.surface,blink:design.blink};
    change(shuffle(start),false);
  };
  $('surface').addEventListener('change',e=>{
    if(e.target.checked)change({...design,surface:e.target.value});
  });
  $('fit').onclick=()=>stage.reset();
  $('spin').onclick=()=>stage.spin(!stage.spinning);
  stage.onSpin=on=>{
    setPressed($('spin'),on);$('spin').innerHTML=icon(on?'pause':'rotate');
    $('spin').title=on?'Pause rotation':'Auto rotate';$('spin').setAttribute('aria-label',$('spin').title);
  };
  document.addEventListener('keydown',e=>{
    if(e.target.closest('input:not([type=radio]),textarea,select')||document.documentElement.classList.contains('gm-lock'))return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){
      e.preventDefault();if(e.shiftKey)history(next,prev);else history(prev,next);
    }
    if(e.key==='Escape'&&(busy||error)){cancel();return;}
    if(e.key==='Escape'&&['guide','export'].includes(tab))navigate(returnTab);
  });
  stage.onPick=(slot,piece)=>{
    if(busy||error)return;
    if(piece&&(tab==='coat'||slot==='component'||slot==='body')){
      partChoice=piece;navigate('coat');panel.scrollTop=0;
      say(($('piece')?.selectedOptions[0]?.textContent||'Part')+' color');return;
    }
    if(slot==='psxEyes'){navigate('face');return;}
    const [target,heading]=({
      body:['coat','Palettes'],feet:['coat','Paw colors'],ears:['body','Ears & crests'],
      eyes:['face',eyes[design.eyes]?'Grug PSX eyes':'Kenney cartoon eyes'],muzzle:['face','Nose & mouth'],
      marks:['coat','Kenney patterns'],tail:['extra','Tails'],extra:['extra','Extras that fit']
    })[slot]||[];
    if(!target)return;
    navigate(target);
    if(slot==='feet'&&$('paw-options'))$('paw-options').open=true;
    const node=slot==='feet'?$('paw-options'):[...panel.querySelectorAll('h3')].find(h=>h.textContent===heading);
    if(node)panel.scrollTop+=node.getBoundingClientRect().top-panel.getBoundingClientRect().top-10;
    say(heading+' options');
  };
  const media=matchMedia('(max-width:760px)');
  media.addEventListener?.('change',e=>{stage.fill=e.matches ? .85 : .8;stage.draw();});
  window.addEventListener('hashchange',()=>{
    const d=readLink();
    if(d){tab='pets';section=familyOf(d);stage.reset();change(d,false);drawPanel(false);syncButtons();}
  });
  drawPanel();update();
})();
