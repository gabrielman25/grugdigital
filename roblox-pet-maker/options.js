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
  window.PetOptions={pawPanel,pawEdit,blinkPanel};
})();
