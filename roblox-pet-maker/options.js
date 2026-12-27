/* Optional controls for features that actually exist on the selected animal. */
(() => {
  'use strict';
  const pawNames=['Front left','Front right','Back left','Back right'];
  function pawPanel(d,open){
    const count=PET_ASSETS.parts[d.id].feet?.count||0;
    if(!count)return '';
    const tint=PetModel.selectedColors(d).trim;
    const color=(label,code,ids)=>{
      const values=ids.map(i=>d.paws[i]||tint);
      const sample=values.every(x=>x===values[0])?values[0]:
        'linear-gradient(90deg,'+values[0]+' 50%,'+values[1]+' 50%)';
      return '<label class="tint"><i style="background:'+sample+'"></i>'+label+
        '<input type="color" data-adjust="paw" data-paw="'+code+
        '" aria-label="Paw color, '+label+'" value="'+values[0]+'"></label>';
    };
    const changed=d.paws.filter(Boolean).length;
    const pair=count===4?color('Both left','left',[0,2])+color('Both right','right',[1,3]):'';
    const picked=pawNames.slice(0,count).map((label,i)=>color(label,i,[i])).join('');
    return '<details id="paw-options"'+(open?' open':'')+'><summary>Paw colors'+
      (changed?' · '+changed+' changed':'')+'</summary><div class="paw-grid">'+pair+picked+'</div>'+
      '<button class="text-action" data-act="clear-paws">Reset paws</button></details>';
  }
  function pawEdit(d,code,color){
    const paws=d.paws.slice();
    const indexes=code==='left'?[0,2]:code==='right'?[1,3]:[Number(code)];
    for(const i of indexes)paws[i]=color;
    return {...d,paws};
  }
  function blinkPanel(d){
    const button=on=>'<button type="button" class="choice" data-key="blink" data-value="'+
      (on?'on':'off')+'" aria-pressed="'+(on===d.blink)+'">'+(on?'Blink':'Still')+'</button>';
    const info=d.blink?(matchMedia('(prefers-reduced-motion: reduce)').matches
      ?'Reduced motion pauses blinking here. The GLB includes the Blink animation.'
      :'The eyes blink here and in the GLB. Pictures show open eyes.'):'The GLB will have no animation.';
    return '<div class="group-head"><h3>Eye animation</h3></div><div class="choices">'+
      button(true)+button(false)+'</div><p class="g-small">'+info+'</p>';
  }
  const isPaw=key=>/^paw[0-3]$/.test(key);
  const custom=(d,key)=>isPaw(key)?d.paws[Number(key[3])]:d.inks?.[key];
  const paintPart=(d,key,hex)=>isPaw(key)?pawEdit(d,key[3],hex):PetDesign.recolor(d,key,hex);
  function relink(d){
    const out={...d};delete out.inks;
    if(out.type==='cube')out.paws=[null,null,null,null];
    return out;
  }
  const priority=k=>/^(?:p_)?body$/.test(k)?0:/^(?:p_)?head$/.test(k)?1:/^pattern$/.test(k)?2:
    /pincer|arm/.test(k)?3:/ear|paw|foot|leg|tail/.test(k)?4:5;
  function partPanel(d,model,selected){
    const list=model?.design.type===d.type&&model.design.id===d.id?model.paint.slice():[];
    if(!list.length)return '<div id="part-colors"></div>';
    list.sort((a,b)=>priority(a.key)-priority(b.key)||a.label.localeCompare(b.label,'en'));
    const item=list.find(x=>x.key===selected)||list[0];
    const {key,label}=item,changed=custom(d,key),hex=changed||item.value;
    const count=Object.keys(d.inks||{}).length+(d.paws?.filter(Boolean).length||0);
    const choices=list.map(p=>'<option value="'+p.key+'"'+(p===item?' selected':'')+'>'+p.label+
      (custom(d,p.key)?' · custom':'')+'</option>').join('');
    const {skin,thing}=PET_ASSETS.palette;
    const swatches=[['Coral',skin.coral],['Lemon',skin.lemon],['Mint',skin.mint],['Sky',skin.sky],
      ['Violet',skin.violet],['Pink',skin.pink],['Snow',skin.snow],['Ink',thing.charcoal]];
    return '<section id="part-colors" aria-label="Part colors"><div class="group-head"><h3>Part colors</h3>'+
      (count?'<button class="text-action" data-act="relink">Relink all ('+count+')</button>':'<span class="g-small">Tap a part on your pet</span>')+
      '</div><div class="paint-row"><select id="piece" aria-label="Choose a part">'+choices+'</select>'+
      '<label class="tint"><i style="background:'+hex+'"></i><span>'+hex.toUpperCase()+'</span>'+
      '<input type="color" aria-label="Color for '+label.toLowerCase()+'" data-adjust="paint" data-piece="'+key+'" value="'+hex+'"></label></div>'+
      '<div class="paint-swatches">'+swatches.map(([name,value])=>
        '<button data-key="paint" data-value="'+value+'" aria-label="'+name+' for '+label.toLowerCase()+
        '" aria-pressed="'+(changed===value)+'" title="'+name+'"><i style="background:'+value+'"></i></button>').join('')+'</div>'+
      (changed?'<button class="text-action link-part" data-act="link">Use palette color for '+label.toLowerCase()+'</button>':'')+'</section>';
  }
  window.PetOptions={pawPanel,pawEdit,blinkPanel,partPanel,paintPart,relink};
})();
