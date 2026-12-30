import {makeSkin, TOPS, BOTTOMS} from '../skins/feed/outfit.js'
import {HAIR, EYES, CLOTHS, HAIRS, SKINS, IRISES} from '../skins/experimental/heads/head/index.js'
import {cuts} from '../skins/experimental/heads/head/female-hair.js'
import {far} from '../skins/experimental/heads/color.js'
import {render,body} from '../skins/experimental/heads/render3d.js'
const $=s=>document.getElementById(s), src=$('src'), ctx=src.getContext('2d',{willReadFrequently:true})
const initial={shirt:'#9be338',pants:'#3e4862',skin:'#d79a6b',hair:'#4e3222',eyes:'#54505c'}
const palette={shirt:CLOTHS,pants:CLOTHS,skin:SKINS,hair:Object.values(HAIRS).flat(),eyes:IRISES}
const colors={}, origin={}, pins={}
let mode='mc', angle=-.34, action='', start, epoch=0, detector, poses=[], rb, drawID=0, mc, templates, frame, selected

const hex=a=>'#'+a.map(v=>v.toString(16).padStart(2,'0')).join('')
const say=t=>$('status').textContent=t
const options={mc:{Shirt:'tee',Pants:'jeans',Hair:'short',Eyes:'tall',Arms:'Classic'},rb:{Shirt:'Crew',Pants:'Denim'}}
const catalogs={mc:{Shirt:Object.fromEntries(Object.entries(TOPS).filter(([,v])=>v.set==='street')),Pants:Object.fromEntries(Object.entries(BOTTOMS).filter(([,v])=>v.set==='street')),Hair:{...HAIR,...Object.fromEntries(cuts.map(v=>[v.id,v]))},Eyes:EYES,Arms:['Classic','Slim']},rb:{Shirt:['Crew','Stripes','Varsity'],Pants:['Denim','Track','Cargo']}}
function styles(){
 const root=$('styles');root.replaceChildren()
 for(const [key,list] of Object.entries(catalogs[mode])){
  const label=document.createElement('label'),s=document.createElement('select')
  const thumb=document.createElement('canvas');thumb.width=thumb.height=60;thumb.dataset.part=key;label.append(thumb,key,s);root.append(label)
  for(const [id,v] of Object.entries(list))s.add(new Option(v.name||v,Array.isArray(list)?v:id))
  s.value=options[mode][key]
  s.onchange=()=>{options[mode][key]=s.value;build()}
 }
}
function paint(size){
 const {Shirt,Pants,Hair,Eyes,Arms}=options.mc
 const {shirt,pants,skin,hair,eyes}=colors
 return makeSkin({top:{kind:Shirt,C:{body:shirt,sleeve:shirt,rib:shirt}},bottom:{kind:Pants,C:{pants,side:shirt}},head:{hair:Hair,eyes:Eyes,hairC:hair,iris:eyes,skin}},{size,slim:Arms==='Slim'}).rgba()
}
function pictures(){
 const canvas=mode==='mc'?$('view'):$('rview')
 if(!canvas.width)return
 for(const c of $('styles').querySelectorAll('canvas')){
  const [x,y,w]={Shirt:[.38,.29,.24],Pants:[.38,.61,.24],Hair:[.37,.01,.26],Eyes:[.388,.08,.205],Arms:[.25,.25,.29]}[c.dataset.part]
  const g=c.getContext('2d');g.clearRect(0,0,60,60)
  g.drawImage(canvas,x*canvas.width,y*canvas.height,w*canvas.width,w*canvas.height,0,0,60,60)
 }
}
function spin(){
 cancelAnimationFrame(frame)
 frame=requestAnimationFrame(()=>{
 if(mode==='mc')render($('view'),mc,{yaw:angle,pitch:.14,at:[0,-8,0],zoom:.37,dist:90,size:340})
 else rb?.turn(angle)
 pictures()
 })
}
async function build(){
 const id=++drawID
 const block=v=>$('first').disabled=$('second').disabled=v
 block(true)
 try{
 if(mode==='mc'){
  mc=body(paint(64),1,options.mc.Arms==='Slim')
  $('info').textContent='64 × 64 for Java or Bedrock. HD 128 × 128 for compatible Bedrock imports. Match the arm width when importing.'
 }else{
  $('info').textContent='Preparing Classic templates and R6…'
  rb=await import('./outfit.js')
  if(id!==drawID)return
  templates=await rb.make(colors,options.rb);if(id!==drawID)return
  block(false)
  const ok=await rb.show($('rview'),colors,templates,angle)
  if(id!==drawID)return
  $('info').textContent=(ok?'R6 preview · Skin and hair are preview only. Eyes use the fixed Grug face. ':'3D unavailable. Templates ready. ')+ '585 × 559 PNGs. Upload separately as Classic Shirt and Pants in Roblox Creator Hub. Rules, fees and moderation may apply. Nothing is published here.'
 }
 block(false);spin()
 }catch(e){if(id===drawID)$('info').textContent='Could not render this design. Try another style or select the mode again.'}
}
function switchTo(m){
 mode=m
 for(const k of ['mc','rb'])$(k).setAttribute('aria-pressed',m===k)
 $('view').hidden=m!=='mc';$('rview').hidden=m==='mc'
 $('first').textContent=m==='mc'?'64 × 64 PNG':'Shirt PNG'
 $('second').textContent=m==='mc'?'128 × 128 PNG':'Pants PNG'
 styles();build()
}
for(const k of ['mc','rb'])$(k).onclick=()=>switchTo(k)
for(const [i,key] of ['first','second'].entries())$(key).onclick=()=>{
 const a=document.createElement('a'),size=i?128:64,slot=i?'pants':'shirt'
 let c
 if(mode==='mc'){
 c=document.createElement('canvas');c.width=c.height=size
 c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(paint(size)),size,size),0,0)
 a.download='Grug-'+options.mc.Arms+'-'+size+'.png'
 }else{c=templates[slot];a.download='Grug-'+slot+'.png'}
 a.href=c.toDataURL('image/png');a.click()
}
let rotate
$('stage').onpointerdown=e=>{rotate=e.clientX;$('stage').setPointerCapture(e.pointerId)}
$('stage').onpointermove=e=>{if(rotate!=null){angle+=(e.clientX-rotate)*.016;rotate=e.clientX;spin()}}
$('stage').onlostpointercapture=()=>rotate=null
function set(k,v,type='Edited'){
 colors[k]=v;origin[k]=type;const row=$(k)
 row.querySelector('input').value=v;row.querySelector('small').textContent=type
 const chips=row.lastElementChild;chips.replaceChildren()
 const alt=[...new Set(palette[k])].sort((a,b)=>far(a,v)-far(b,v)).filter(a=>a!==v).slice(0,3)
 for(const shade of alt){
  const btn=document.createElement('button');btn.title='Use '+shade;btn.setAttribute('aria-label',k+' '+shade);btn.style.background=shade
  btn.onclick=()=>{set(k,shade);build()};chips.append(btn)
 }
 const t=document.createElement('small');t.textContent=v;chips.append(t)
}
for(const k in initial){
 const row=document.createElement('div');row.id=k
 const name=k[0].toUpperCase()+k.slice(1)
 row.innerHTML='<div class="line"><input type="color" aria-label="'+name+'"><strong>'+name+'<small></small></strong><button>Pick</button></div><div class="chips"></div>'
 $('colors').append(row)
 row.querySelector('input').onchange=e=>{set(k,e.target.value);build()}
 row.querySelector('button').onclick=()=>{
 if(src.hidden){tab('source');return say('Choose an image first, or edit a color directly.')}
 epoch++;action=k;poses=[];marks();say('Tap the '+k+' color on the image. Pick a spot away from edges and glare.')
 tab('source')
 }
}
function marks(){
 const m=$('marks');m.replaceChildren()
 if(src.hidden)return
 const rect=src.getBoundingClientRect(),offset=m.getBoundingClientRect()
 const place=(el,p)=>{
 el.style.left=rect.left-offset.left+p.x*rect.width/src.width+'px'
 el.style.top=rect.top-offset.top+p.y*rect.height/src.height+'px';m.append(el)
 }
 poses.forEach((p,i)=>{
 const b=document.createElement('button');b.textContent='Use '+(i+1)
 b.onclick=()=>match(p,poses.filter(q=>q!==p))
 place(b,{x:Math.max(.13*src.width,Math.min(.87*src.width,(p[11].x+p[12].x)/2)),y:Math.max(.1*src.height,Math.min(.9*src.height,p[11].y))})
 })
 if(selected&&!poses.length&&!action){const tag=document.createElement('i');tag.className='region';tag.textContent='Selected';place(tag,selected)}
 for(const [k,p] of Object.entries(pins)){const el=document.createElement('i');el.style.background=colors[k];place(el,p)}
}
new ResizeObserver(marks).observe(src)
async function detect(){
 if(src.hidden)return
 const n=++epoch;selected=null;poses=[];action='';marks()
 say('Loading the local pose model… You can also use Pick.')
 try{
 detector=await import('./detect.js')
 if(n!==epoch)return
 const list=await detector.find(src)
 if(n!==epoch)return
 poses=list;marks()
 say(list.length?'Choose the figure to sample. Crop first if subjects overlap.':'No clear pose. Crop closer and retry Detect, or use Pick beside each color.')
 }catch{if(n===epoch)say('Detection unavailable. Retry Detect or use Pick.')}
}
async function match(p,others){
 const n=++epoch;poses=[];selected={x:p[11].x*.5+p[12].x*.5,y:p[11].y};marks()
 say('Separating hair, face and clothing on this device…')
 try{
 const data=await detector.sample(src,p,others,()=>n===epoch)
 if(n!==epoch)return
 let count=0
 for(const k in initial)if(!['Edited','Picked'].includes(origin[k])){
 set(k,data[k]||initial[k],data[k]?'Detected':'Starter');if(data[k])count++
 }
 say(count+' colors detected. '+(data.eyeError?'Eyes unavailable. Retry Detect or use Pick.':'Edits kept. Check starter colors and styles.'))
 build()
 }catch{if(n===epoch)say('Color detection failed. Retry Detect or use Pick.')}
}
function clear(){
 epoch++;selected=null;start=null;poses=[];action='';src.width=src.height=0;src.hidden=true;$('empty').hidden=false
 for(const k in initial){delete pins[k];set(k,initial[k],'Starter')}
 $('file').value='';marks();$('retry').disabled=$('crop').disabled=true
}
function reset(){
 tab('source')
 clear();detector?.dispose();Object.assign(options.mc,{Shirt:'tee',Pants:'jeans',Hair:'short',Eyes:'tall',Arms:'Classic'})
 Object.assign(options.rb,{Shirt:'Crew',Pants:'Denim'});angle=-.34;switchTo('mc');say('Use an image you have permission to use. Nothing is uploaded.')
}
$('reset').onclick=reset
addEventListener('pagehide',()=>{clear();detector?.dispose()})
addEventListener('pageshow',e=>{if(e.persisted)reset()})
async function load(file,example){
 clear();build();const n=epoch
 say('Opening image locally…')
 try{
 if(example)file=await (await fetch(example==='game'?'ben.webp':'duo.webp')).blob()
 if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25000000)throw Error()
 const b=await createImageBitmap(file);$('file').value=''
 if(epoch!==n){b.close();return}
 const w=example==='solo'?b.width/2:b.width,h=b.height,f=Math.min(1,1600/Math.max(w,h))
 src.width=w*f;src.height=h*f;ctx.drawImage(b,0,0,w,h,0,0,src.width,src.height);b.close()
 src.hidden=false;$('empty').hidden=true;$('retry').disabled=$('crop').disabled=false
 if(example==='game')say('Guided mode. Use Pick on the striped shirt, tan pants and brown hair. Detect is optional.')
 else detect()
 }catch{if(n===epoch)say('Use a PNG, JPEG or WebP under 25 MB.')}
}
$('empty').onclick=$('open').onclick=()=>$('file').click()
$('empty').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('file').click()}}
$('file').onchange=e=>{if(e.target.files[0])load(e.target.files[0])}
for(const k of ['game','solo','pair'])$(k).onclick=()=>load(null,k)
$('picture').ondragover=e=>e.preventDefault()
$('picture').ondrop=e=>{e.preventDefault();load(e.dataTransfer.files[0])}
$('retry').onclick=detect
$('crop').onclick=()=>{epoch++;action='crop';poses=[];marks();say('Drag a rectangle around one figure. Use Detect or Pick after cropping.')}
function point(e){
 const r=src.getBoundingClientRect()
 return {x:Math.max(0,Math.min(src.width-1,Math.floor((e.clientX-r.left)*src.width/r.width))),y:Math.max(0,Math.min(src.height-1,Math.floor((e.clientY-r.top)*src.height/r.height)))}
}
src.onpointerdown=e=>{
 if(!action)return
 start=point(e);src.setPointerCapture(e.pointerId)
}
src.onpointermove=e=>{
 if(!start||action!=='crop')return
 const p=point(e);marks()
 const i=document.createElement('i'),r=src.getBoundingClientRect(),m=$('marks').getBoundingClientRect()
 i.className='box'
 Object.assign(i.style,{left:r.left-m.left+Math.min(p.x,start.x)*r.width/src.width+'px',top:r.top-m.top+Math.min(p.y,start.y)*r.height/src.height+'px',width:Math.abs(p.x-start.x)*r.width/src.width+'px',height:Math.abs(p.y-start.y)*r.height/src.height+'px'})
 $('marks').append(i)
}
src.onpointercancel=()=>{start=null;marks()}
src.onpointerup=e=>{
 if(!start||!action)return
 const p=point(e),a=start;start=null
 if(action==='crop'){
 const w=Math.abs(p.x-a.x),h=Math.abs(p.y-a.y)
 if(Math.min(w,h)<24){marks();return say('Drag a larger crop.')}
 const img=ctx.getImageData(Math.min(p.x,a.x),Math.min(p.y,a.y),w,h)
 selected=null;src.width=w;src.height=h;ctx.putImageData(img,0,0)
 for(const k in pins)delete pins[k]
 say('Cropped. Use Detect or Pick. Choose the original image again to start over.')
 }else{
 const v=ctx.getImageData(p.x,p.y,1,1).data
 if(v[3]<220)return say('Pick an opaque spot.')
 pins[action]=p;set(action,hex([...v].slice(0,3)),'Picked');build()
 say('Picked '+action+'. Choose another color or edit the preview.')
 }
 action='';marks()
}
function tab(key){
 document.querySelector('main').dataset.tab=key
 for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.tab===key)
 $(key).scrollTop=0
}
for(const b of $('tabs').children)b.onclick=()=>tab(b.dataset.tab)
$('help').append(document.querySelector('details'))
const narrow=matchMedia('(max-width:950px)')
function layout(){
 const modes=document.querySelector('.modes')
 if(narrow.matches)$('phone').append(modes,$('stage'),$('downloads'))
 else{$('design').prepend(modes,$('stage'));$('info').before($('downloads'))}
 marks()
}
narrow.onchange=layout;layout()
reset()
