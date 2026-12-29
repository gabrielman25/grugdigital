import { palettes } from './lospec.js';
import { brightness, ramp, painted } from './paint.js';
import { preference, remember } from './preferences.js';

const key = 'grug.roblox.palettes.v1';
const hex = c => '#' + c.toString(16).padStart(6,'0');
const color = c => parseInt(c.replace('#',''),16);
const valid = v => Number.isInteger(v) && v>=0 && v<=0xffffff;
function saved() {
  try {
    return JSON.parse(preference(key) || '[]').filter(row =>
      typeof row.name === 'string' && row.name.length <= 32 && Array.isArray(row.colors) &&
      row.colors.length && row.colors.length <= 32 && row.colors.every(valid)).slice(0,16);
  } catch { return []; }
}

export function paletteDialog(opts,trigger,{styles,finish,result,source,current,apply,commercial}) {
  const d = opts.show('Color palette',
    '<div class="mp-current"><canvas width="220" height="220" aria-label="Current palette preview"></canvas>'+
    '<div><strong>Model colors</strong><p class="mp-caption"></p>'+
    '<button type="button" class="mx-link mp-reset">Original colors</button></div></div>'+
    '<div class="mp-swatches" role="group" aria-label="Select a color to edit"></div>'+
    '<div class="mp-edit"><input type="color" aria-label="Pick color"><input class="mp-hex" aria-label="Hex color" spellcheck="false" maxlength="7" autocomplete="off">'+
    '<button type="button" class="mp-sub" aria-label="Remove selected color" title="Remove color">−</button>'+
    '<button type="button" class="mp-add" aria-label="Add another color" title="Add color">+</button>'+
    '<button type="button" class="mp-store">Save…</button></div>'+
    '<form class="mp-save" hidden><input maxlength="32" placeholder="Name this palette" aria-label="Palette name" required>'+
    '<button type="submit">Save</button><button type="button" aria-label="Cancel saving">×</button></form>'+
    '<p role="status" class="mp-feedback" hidden></p>'+
    '<div class="mp-library" hidden><select aria-label="My saved palettes"></select><button type="button">Remove</button></div>'+
    '<h3>Lospec palettes</h3><div class="mp-grid"></div>'+
    '<p class="mp-tip"></p><div class="mp-actions"><button type="button" class="btn mp-cancel">Cancel</button>'+
    '<button type="button" class="btn go mp-apply">Apply palette</button></div>',
    '.mp-reset',trigger);
  d.classList.add('mx-palette-dialog');
  const q = s => d.querySelector(s);
  const group=q('.mp-swatches'), picker=q('input[type=color]'), field=q('.mp-hex');
  const name=q('.mp-save input'), form=q('.mp-save'), list=q('select'), feedback=q('.mp-feedback');
  const original=ramp(styles);
  const sample=values=>values.length<=32 ? values.slice() :
    Array.from({length:32},(_,i)=>values[Math.round(i*(values.length-1)/31)]);
  let active=0, pending=finish || null, custom=saved();
  let colors=finish?.palette?.slice() || sample(ramp(result.styles)), frame=0;
  const canvas=q('canvas'), ctx=canvas.getContext('2d');
  const notice = text=>{ feedback.textContent=text; feedback.hidden=!text; };
  const error = text=>{
    field.setAttribute('aria-invalid',String(!!text));
    q('.mp-apply').disabled=!!text;
    q('.mp-store').disabled=!!text;
    notice(text);
  };
  function render() {
    frame=0;
    if (!d.open || !current()) return;
    try {
      const output=painted(styles,pending);
      const photo=opts.snapshot({...result,styles:output},source).canvas;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(photo,0,0,canvas.width,canvas.height);
      const count=new Set(output.slice(1).map(s=>s.rgb)).size;
      q('.mp-caption').textContent=(pending?.preset ? palettes.find(p=>p.slug===pending.preset)?.name :
        !pending ? 'Original' : 'Custom')+' · '+count+(count===1?' color':' colors');
    } catch { q('.mp-caption').textContent='Preview available on the model.'; }
  }
  function edit(index,focus=false) {
    active=Math.max(0,Math.min(index,colors.length-1));
    field.value=picker.value=hex(colors[active]);
    [...group.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));
    if(focus)group.children[active]?.focus({preventScroll:true});
    error('');
  }
  function update() {
    if (!frame) frame=requestAnimationFrame(render);
    q('.mp-add').disabled=colors.length>=32;
    q('.mp-sub').disabled=colors.length<=1;
    q('.mp-tip').textContent=!pending && original.length>32 ?
      'Editing this model will map its original colors to 32 swatches.' :
      !commercial && pending ? 'Preview freely. Customized exports require a commercial license.' :
      'Swatches map from shadows to highlights. Your shape and transparency stay the same.';
    for (const b of d.querySelectorAll('[data-palette]'))
      b.setAttribute('aria-pressed',String(b.dataset.palette===pending?.preset));
  }
  function populate() {
    group.replaceChildren();
    for (const [i,c] of colors.entries()) {
      const b=document.createElement('button');
      b.type='button';
      b.style.backgroundColor=hex(c);
      b.setAttribute('aria-label','Color '+(i+1)+' '+hex(c));
      b.title=hex(c);
      b.onclick=()=>edit(i);
      group.append(b);
    }
    edit(active);
    update();
  }
  function choose(values,preset) {
    active=0;
    colors=values.slice();
    pending={palette:colors.slice(),...(preset?{preset}:{})};
    populate();
  }
  function change(c) {
    colors[active]=c;
    const b=group.children[active];
    b.style.backgroundColor=hex(c);
    b.title=hex(c);
    b.setAttribute('aria-label','Color '+(active+1)+' '+hex(c));
    pending={palette:colors.slice()};
    picker.value=hex(c);
    error('');
    update();
  }
  picker.oninput=()=>{field.value=picker.value;change(color(picker.value));};
  field.oninput=()=>{
    const v=field.value.trim();
    if(!/^#?[0-9a-f]{6}$/i.test(v)) return error('Use six digits, like #efa042.');
    change(color(v));
  };
  field.onchange=()=>{if(field.getAttribute('aria-invalid')!=='true')field.value=hex(colors[active]);};
  q('.mp-add').onclick=()=>{
    if(colors.length>=32)return;
    const a=colors[active], b=colors[active+1]??(a===0xffffff ? 0 : 0xffffff);
    const mixed=((a&0xfefefe)>>>1)+((b&0xfefefe)>>>1)+(a&b&0x010101);
    colors.splice(++active,0,mixed);
    pending={palette:colors.slice()};populate();edit(active,true);
  };
  q('.mp-sub').onclick=()=>{
    if(colors.length<=1)return;
    colors.splice(active,1);pending={palette:colors.slice()};populate();edit(active,true);
  };
  q('.mp-reset').onclick=()=>{
    active=0;pending=null;colors=sample(original);populate();list.value='';
  };
  for (const {name,author,slug,colors:swatches} of palettes) {
    const tile=document.createElement('div');
    const button=document.createElement('button');
    button.type='button';
    button.dataset.palette=slug;
    button.textContent=name;
    const bar=document.createElement('span');
    const values=swatches.split(' ').map(color);
    for(const v of values) {
      const chip=document.createElement('i');chip.style.backgroundColor=hex(v);
      bar.append(chip);
    }
    button.append(bar);
    button.onclick=()=>{list.value='';choose(values.slice().sort((a,b)=>brightness(a)-brightness(b)),slug);};
    const authorLink=document.createElement('a');
    authorLink.href='https://lospec.com/palette-list/'+slug;
    authorLink.target='_blank';
    authorLink.rel='noopener noreferrer';
    authorLink.textContent=author;
    authorLink.setAttribute('aria-label',name+' by '+author+' on Lospec, opens a new tab');
    tile.append(button,authorLink);
    q('.mp-grid').append(tile);
  }
  function options(index=-1) {
    q('.mp-library').hidden=!custom.length;
    list.replaceChildren(new Option('My palettes',''));
    custom.forEach((c,i)=>list.add(new Option(c.name,String(i))));
    list.value=index>=0 ? String(index) : '';
    q('.mp-library button').disabled=list.value==='';
  }
  q('.mp-store').onclick=()=>{
    form.hidden=false;name.value='';name.focus();
  };
  q('.mp-save button[type=button]').onclick=()=>{form.hidden=true;};
  form.onsubmit=e=>{
    e.preventDefault();
    const label=name.value.trim();
    if(!label)return notice('Enter a name for this palette.');
    if(custom.some(c=>c.name.toLowerCase()===label.toLowerCase())) return notice('That name is taken. Use a different name.');
    if(custom.length>=16)return notice('You have 16 palettes. Remove one to make space.');
    const next=custom.concat([{name:label,colors:colors.slice()}]);
    if(!remember(key,JSON.stringify(next)))return notice('Browser storage is unavailable. You can still apply these colors.');
    custom=next;options(next.length-1);form.hidden=true;notice('Saved in this browser.');
  };
  list.onchange=()=>{
    q('.mp-library button').disabled=list.value==='';
    if(list.value!=='')choose(custom[Number(list.value)].colors);
  };
  q('.mp-library button').onclick=()=>{
    if(list.value==='')return;
    const next=custom.filter((_,i)=>i!==Number(list.value));
    if(!remember(key,JSON.stringify(next)))return notice('Browser storage is unavailable.');
    custom=next;options();notice('Removed from this browser. Your current swatches are still here.');
  };
  q('.mp-cancel').onclick=()=>d.close();
  q('.mp-apply').onclick=()=>{
    if (current()) apply(pending);
    d.close();
  };
  d.addEventListener('close',()=>cancelAnimationFrame(frame),{once:true});
  options();populate();
}
