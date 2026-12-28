import { tones,regions } from './capture.mjs';
import { icon,hydrate,$ } from './stage.mjs';
import { types,cap,slots,lineTitle,outfitName,pieceName,hairName,themes,match } from './options.mjs';
import { lines,kitList,Kit3D,Hair,CLASSIC } from './studio.mjs';

export const esc=v=>String(v??'').replace(/[&"'<>]/g,a=>({'&':'&amp;','"':'&quot;',"'":'&#39;','<':'&lt;','>':'&gt;'}[a]));
export const mark=(id,i,title,extra='')=>'<button type="button" class="mk-round" id="mk'+id+'" title="'+esc(title)+'" aria-label="'+esc(title)+'" '+extra+'>'+icon(i)+'</button>';
export const action=(act,i,title,extra='')=>'<button type="button" class="mk-button" data-do="'+act+'" '+extra+'>'+icon(i)+esc(title)+'</button>';
const pick=(key,label,opts,val,only=false)=>'<label class="mk-field '+(only?'mk-solo':'')+'"><span>'+label+'</span><select aria-label="'+label+'" data-field="'+key+'">'+Object.entries(opts).map(([k,v])=>'<option value="'+esc(k)+'" '+(String(val)===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>';
const list=(arr)=>Object.fromEntries(arr.map((v,i)=>[i,cap(v.name||v)]));
const named=(arr)=>Object.fromEntries(arr.map(v=>[v,cap(v)]));
const chips=(arr,i,act='slot')=>'<div class="mk-switch" role="group" aria-label="Choose a section">'+arr.map((label,n)=>'<button type="button" data-do="'+act+'" data-value="'+n+'" aria-pressed="'+(i===n)+'">'+esc(label)+'</button>').join('')+'</div>';
const colors=(key,label,value)=>'<label class="mk-field mk-colour"><input type="color" data-field="'+key+'" aria-label="'+label+'" value="'+esc(value)+'"/><span>'+label+'</span></label>';
const range=(key,label,value,min,max,step)=>'<label class="mk-range"><span>'+label+'</span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" data-field="'+key+'" value="'+value+'"><output>'+value+'</output></label>';
const swatch=(key,label,hex,val)=>'<button type="button" title="'+esc(label)+'" aria-label="'+esc(label)+'" class="mk-swatch" data-do="'+key+'" data-value="'+esc(hex)+'" style="--paint:'+esc(hex)+'" aria-pressed="'+(hex.toLowerCase()===val?.toLowerCase())+'">'+icon('checkmark')+'</button>';
export function shell(){
  const root=document.createElement('main');root.id='mkRoot';
  root.setAttribute('aria-label','Avatar Maker');
  root.innerHTML=
    '<div id="mkPreview"><section id="mkScene" aria-label="3D preview">'+
    '<div class="mk-stage-pattern g-pattern" aria-hidden="true" data-g-pattern="diamond"></div>'+
    '<div id="mkArea"><canvas id="mkView" role="img" tabindex="0" aria-label="3D character. Drag to turn. Scroll or pinch to zoom. Use arrows, plus or minus, Home to reset, Space for motion."></canvas></div>'+
    '<div class="mk-stage-top"><div class="mk-switch" id="mkRig" aria-label="Skeleton" role="group"><button data-rig="R6">R6</button><button data-rig="R15">R15</button></div>'+
    '<div class="mk-undo">'+mark('Undo','arrow_counterclockwise','Undo')+mark('Redo','arrow_clockwise','Redo')+'</div></div>'+
    '<div class="mk-tools">'+mark('Zoom','magnifying_glass','Zoom in')+mark('Home','expand','Fit character')+mark('Turn','rotate','Turntable','aria-pressed="false"')+mark('Photo','photo_camera','Save a transparent PNG')+'</div>'+
    '<div id="mkStatus" role="status" aria-live="polite" hidden></div>'+
    '<div class="mk-scene-foot"><div id="mkCaption"><b id="mkLook"></b><span id="mkLayers"></span></div>'+
    '<div class="mk-actions"><div class="mk-motion">'+mark('Play','play','Play motion','aria-pressed="false"')+'<select id="mkClip" aria-label="Animation"></select></div>'+
    '<button id="mkShuffle" type="button" class="mk-button">'+icon('dice')+'Shuffle</button>'+mark('Locks','sliders','Choose what changes on shuffle')+'</div></div>'+
    '</section>'+
    '<form id="mkLookup" autocomplete="off" method="post">'+
    '<div><label for="mkUsername">Roblox username</label>'+
    '<input type="text" id="mkUsername" placeholder="Optional" maxlength="20" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="go" aria-describedby="mkExplain mkImportNote">'+
    '<button type="submit" id="mkImport" class="mk-button">Import</button></div>'+
    '<small id="mkExplain">Classic shirt, pants and body colors. Hidden fabric is estimated.</small>'+
    '<small id="mkImportNote" role="status" aria-live="polite" hidden></small></form></div>'+
    '<aside id="mkCloset" aria-label="Wardrobe">'+
    '<nav id="mkTabs" aria-label="Edit avatar">'+Object.entries(types).map(([key,[ic,name,tone]])=>'<button data-tab="'+key+'" style="--tone:'+tone+';--on:'+(['classic','body'].includes(key)?'#fff':'var(--am-ink)')+'">'+icon(ic)+'<span>'+name+'</span></button>').join('')+'</nav>'+
    '<div id="mkBar"></div><div id="mkShelf"><div id="mkOptions"></div><div id="mkGrid"></div><button id="mkMore" type="button">Load more</button></div>'+
    '<div id="mkGear" hidden></div><section id="mkPose" aria-label="Pose controls" hidden></section>'+
    '<div id="mkTray"><div id="mkSelection"></div><div id="mkTools"></div></div>'+
    '</aside><dialog id="mkDialog" aria-labelledby="mkDialogTitle"></dialog>';
  document.body.append(root);
  const rename=document.createElement('label');
  rename.id='mkRename';rename.innerHTML=icon('pencil')+'<input type="text" maxlength="24" autocomplete="off" enterkeyhint="done" id="mkName" aria-label="Character name" placeholder="Name your avatar">';
  document.querySelector('.am-file').before(rename);
  const back=document.createElement('button');back.type='button';back.id='mkBack';back.hidden=true;back.className='am-act';back.innerHTML=icon('arrow_left')+'Back to generator';
  document.body.append(back);
  const band=document.querySelector('.topbar');
  const status=document.querySelector('.am-off');if(status)band.insertBefore(status,rename);
  hydrate(root);hydrate(rename);hydrate(back);
  const top=()=>document.documentElement.style.setProperty('--mk-top',Math.ceil(band.getBoundingClientRect().bottom)+'px');
  new ResizeObserver(top).observe(band);top();
}
export function bar(type,filters){
  const f=filters[type]||{};
  let left=slots[type]?chips(slots[type],f.slot):'';
  if(type==='classic')left+=pick('line','Collection',{all:'All styles',...lines,fresh:'New mixes'},f.line,true);
  if(type==='wear')left+=pick('shape','Garment',{all:'All shapes',...Object.fromEntries(kitList.filter(g=>g.kind===(f.slot?'bottom':'top')).map(g=>[g.name,g.title]))},f.shape,true);
  if(type==='face'&&f.slot===1)left+=pick('theme','Theme',{all:'All themes',...named(themes)},f.theme,true);
  if(type==='face'&&f.slot===0)left+=action('tune','sliders','Edit');
  if(type==='hair')left+=action('tune','sliders','Color');
  if(type==='body')left='<h2>Body</h2>'+action('studio','scissors','Studio tools');
  if(type==='gear')left='<h2>Accessories</h2>'+action('clearGear','trash_can','Clear');
  $('mkBar').innerHTML=left;hydrate($('mkBar'));
}
function tune(type,r,slot){
  if(type==='hair'&&r.hair){
    const h=r.hair;
    return '<div class="mk-chips">'+Hair.COLORS.map(c=>swatch('color',c,c,h.color)).join('')+'</div>'+
      '<div class="mk-flex">'+colors('hair.color','Hair',h.color)+colors('hair.color2','Tint',h.color2)+pick('hair.where','Highlight',named(Hair.WHERES),h.where,true)+'</div>';
  }
  if(type==='face'){
    const f=r.face;
    let fields=range('width','Decal size',r.width,100,220,2);
    if(f?.family==='classic'){
      fields+=pick('face.preset.eye.i','Eyes',list(CLASSIC.eyes),f.preset.eye.i)+pick('face.preset.brow.i','Brows',list(CLASSIC.brows),f.preset.brow.i)+pick('face.preset.mouth.i','Mouth',list(CLASSIC.mouths),f.preset.mouth.i);
    }else if(f?.family==='drawn'){
      fields+='<div class="mk-flex">'+colors('face.eyes.iris','Iris',f.eyes.iris)+colors('face.brows.color','Brows',f.brows.color)+colors('face.ink','Ink',f.ink)+'</div>';
      fields+=range('face.eyes.size','Eyes',Number(f.eyes.size.toFixed(2)),.65,1.38,.01);
    }
    return fields;
  }
  if(type==='wear'){
    const g=r[slot];if(!g)return '';
    const fields=slot==='top'?{t1:'Main',t2:'Accent',t3:'Trim'}:{b1:'Fabric',b2:'Trim',s1:'Shoes'};
    return '<div class="mk-flex">'+Object.entries(fields).map(([k,v])=>colors(slot+'.p.'+k,v,Kit3D.COLORS[g.p[k]]||g.p[k]||'#ffffff')).join('')+'</div>';
  }
  return '';
}
export function options(type,f,r,active,slot){
  const el=$('mkOptions');
  let html='';
  if(type==='body'){
    const o=GrugStudio.options();
    html='<label class="mk-field"><span>Name</span><input id="mkBodyName" type="text" enterkeyhint="done" maxlength="24" autocomplete="off" placeholder="Name your avatar" value="'+esc(r.name)+'"></label>'+
      '<h3>Skin tone</h3><div class="mk-chips">'+o.skins.map(s=>swatch('skin',s.name,s.hex,r.skin)).join('')+colors('skin','Custom',r.skin)+'</div>'+
      '<div class="mk-parts-title"><h3>Body colors</h3>'+action('resetColors','arrow_counterclockwise','One color')+'</div>'+
      '<div id="mkParts">'+Object.entries(tones(r.skin,r.regions)).map(([key,color])=>colors('regions.'+key,regions[key],color)).join('')+'</div>'+
      '<h3>Head</h3><div class="mk-heads">'+o.heads.map((s,i)=>'<button data-do="head" data-value="'+i+'" aria-pressed="'+(r.head===i)+'">'+esc(s)+'</button>').join('')+'</div>'+
      range('headSize','Size',Math.round(r.headSize*100),80,130,1)+
      '<h3>Background</h3><div class="mk-chips">'+[['Cream','#fff5d9'],['Sky','#e5f3ff'],['Rose','#ffe7f1'],['Mint','#dcfaf4'],['Paper','#efefef'],['White','#ffffff']].map(([n,c])=>swatch('bg',n,c,r.bg||'#fff5d9')).join('')+'</div>'+
      '<p class="mk-fine">Background colors appear only in the preview.</p>';
  }else if(type==='face'&&f.slot===2){
    html='<div class="mk-custom"><h3>Bring your own face</h3><p>Choose a transparent PNG or WebP. It stays on your device and fits a 1024 × 1024 decal.</p>'+action('uploadFace','file_image','Choose image')+action('studio','paintbrush','Studio face tools')+'</div>';
  }
  if(type==='classic'&&active)html='<div class="mk-flex">'+action('uploadShirt','shirt','Load shirt')+action('uploadPants','pants','Load pants')+action('studio','paintbrush','Paint')+'</div><p class="mk-fine">Use a 585 × 559 PNG for each template.</p>';
  if(type==='classic'){
    const imported=['shirt','pants'].filter(k=>r[k]?.imported);
    if(imported.length)html='<div class="mk-imported">'+imported.map(k=>action('removeClassic','trash_can','Remove '+k,'data-value="'+k+'"')).join('')+
      '</div><p class="mk-fine">From a Roblox preview. Hidden fabric is estimated.'+(r.top||r.bottom?' Choose Classic only to see under 3D wear.':'')+'</p>'+html;
  }
  if(active||type==='face'&&f.slot===2)html+=tune(type,r,slot);
  el.innerHTML=html;el.hidden=!html;hydrate(el);
}
export function footer(type,r,f,active,slot){
  let main='',side='',control='';
  if(type==='classic'){
    const d=slot==='pants'?r.pants:r.shirt;
    main=outfitName(d);side=lineTitle(d)+' · '+(r.top&&r.bottom?'3D set':r.top?'3D top':r.bottom?'3D bottom':'Classic');
    if(r.top||r.bottom)control+=action('clearWear','shirt','Classic only');
    else if(match(d))control+=action('match','cube','Match 3D');
    control+=mark('Tune','file_image','Load templates','data-do="tune" aria-pressed="'+active+'"');
  }else if(type==='wear'){
    const current=r[slot];
    main=current?pieceName(current.name):'Classic only';side=slot==='top'?'Top':'Bottom';
    if(current)control+=action('tune','sliders','Color')+mark('TakeOff','trash_can','Remove '+side.toLowerCase(),'data-do="removeWear"');
    if(!current&&(r.top||r.bottom))control+=action('clearWear','layers','Classic only');
  }else if(type==='hair'){
    main=hairName(r.hair);
    if(r.hair)control+=action('bald','cross','Remove');
    control+=mark('Cut','scissors','Open Studio hair tools','data-do="cut"');
  }else if(type==='face'){
    main='Face decal';side='1024 × 1024 PNG';
    if(f.slot===1)control+=action('tune','sliders','Edit');
    control+=mark('FacePNG','arrow_down_to_line','Download face decal','data-do="facePNG"');
  }else if(type==='body'){main=r.rig+' body';side=GrugStudio.options().heads[r.head];control+=action('resetBody','arrow_counterclockwise','Reset body')}
  else {main='Gear';side=Object.keys(GrugStudio.accessories.list()).length+' worn';control+=action('sketch','pencil','Make your own')}
  $('mkSelection').innerHTML='<strong>'+esc(main)+'</strong><small>'+esc(side)+'</small>';
  $('mkTools').innerHTML=control;hydrate($('mkTools'));
}
export function modal(title,contents){
  const dialog=$('mkDialog');
  dialog.onchange=dialog.oncancel=dialog.onclose=null;
  dialog.innerHTML='<div class="mk-dialog-header"><h2 id="mkDialogTitle">'+esc(title)+'</h2>'+mark('Close','cross','Close')+'</div>'+contents;
  hydrate(dialog);$('mkClose').onclick=()=>dialog.close();
  if(!dialog.open)dialog.showModal();
  return dialog;
}
export function locks(held){
  const rows=Object.entries(types).filter(([k])=>k!=='gear'&&k!=='pose').map(([k,[i,v]])=>
    '<label class="mk-lock">'+icon(i)+v+'<input type="checkbox" name="'+k+'" '+(held[k]?'checked':'')+'></label>').join('');
  const el=modal('Keep when shuffling','<p>Choose the parts to keep. The rig, pose and gear stay in place.</p>'+rows+action('done','checkmark','Done'));
  el.onchange=e=>{if(e.target.type==='checkbox')held[e.target.name]=e.target.checked};
  el.querySelector('[data-do="done"]').onclick=()=>el.close();
}
