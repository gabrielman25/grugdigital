import {magic} from './magic.js?v=3'
import {makeSkin,TOPS,BOTTOMS} from '../skins/feed/outfit.js'
import {render,body} from '../skins/experimental/heads/render3d.js'
import {read,demo,palette,design} from './club.js'
const $=id=>document.getElementById(id)
const main=document.querySelector('main'),renderer=document.createElement('canvas')
const keys=['shirt','pants','skin','hair','eyes'],names=['Top','Pants','Skin','Hair','Eyes']
let revision=0,mode='mc',rb,book,busy=false,rotation,turnFrame
const status=t=>$('status').textContent=t
function screen(id){
 const ids=['start','platform','results']
 ids.forEach((key,i)=>{
  $(key).hidden=id!==key
  const item=document.querySelectorAll('main li')[i]
  if(key===id)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')
 })
 main.scrollTop=0;status('')
 const heading=$(id).querySelector('h2')
 heading.tabIndex=-1;if(id!=="start"||document.activeElement!==document.body)heading.focus({preventScroll:true})
}

function reset(){
 stop();book=null;$('code').value='';$('error').textContent=''
 $('swatches').replaceChildren();$('evidence').replaceChildren()
 $('small').width=100;$('estimate').textContent='';$('style').textContent=''
 screen('start')
}
$('reset').onclick=$('back').onclick=reset
window.addEventListener('pagehide',reset)
$('code').oninput=()=>{$('error').textContent=''}
$('convert').onclick=()=>start($('code').value)
$('demo').onclick=()=>start(demo())
function start(text){
 let d
 try{d=read(text)}catch(e){$('error').textContent=e.message;$('code').focus();return}
 $('code').value=''
 book={d,mc:{items:[],at:-1},rb:{items:[],at:-1}}
 screen('platform')
 const evidence=palette(d),x=$('small').getContext('2d')
 $('evidence').replaceChildren()
 keys.forEach((k,i)=>{
  if(k==='hair'&&!d.hair.some(h=>h.id))return
  const chip=document.createElement('span'),color=document.createElement('i')
  x.fillStyle=color.style.background=evidence[k];chip.title=evidence[k]
  x.fillRect(10+i*16,16+Math.abs(2-i)*8,16,68-Math.abs(2-i)*16)
  chip.append(color,names[i]);$('evidence').append(chip)
 })
 const pair=k=>[...new Set(d.sides.map(s=>s[k].id))].join('/')
 $('estimate').textContent=['Shirt '+d.shirt.id,d.jacket.id?'Jacket '+d.jacket.id:'','Sleeves '+pair('arm'),'Pants '+pair('leg'),d.hat.id?'Hat '+d.hat.id:'',d.frames.id?'Glasses '+d.frames.id:''].filter(Boolean).join(' · ')
}
const av=$('avatar'),px=$('px'),g=av.getContext('2d')
const canvas=(width=360,height=width)=>Object.assign(document.createElement('canvas'),{width,height})
const png=c=>new Promise((resolve,reject)=>c.toBlob(b=>b?resolve(b):reject(Error('PNG')),'image/png'))
const current=()=>book[mode].items[book[mode].at]
const clampAngle=-.31
function stop(){
 revision++;busy=false;rotation=null;cancelAnimationFrame(turnFrame)
 av.getAnimations().forEach(a=>a.cancel());av.style.clipPath=''
 g.clearRect(0,0,360,360);px.getContext('2d').clearRect(0,0,360,360)
}

function recipe(i){
 const {colors,classic,sides}=design(book.d,i),n=sides[0].native
 const title=mode==='mc'?TOPS[n.top.kind].name+' · '+BOTTOMS[n.bottom.kind].name:classic.Shirt+' · '+classic.Pants+(sides[0].short?' shorts':' pants')
 return {i,colors,classic,sides,title,angle:clampAngle,slim:current()?.slim||false,cache:{}}
}
// Keep the generator's shading, clothing and gloves on each limb, including its overlay.
function skinData(r,size,slim){
 const draw=o=>new Uint8ClampedArray(makeSkin(o,{size,slim}).rgba())
 const data=draw(r.sides[0].native),s=size/64
 function copy(src,x,y){
  for(let j=y*s;j<(y+16)*s;j++){
   const start=(j*size+x*s)*4
   data.set(src.subarray(start,start+16*s*4),start)
  }
 }
 r.sides.forEach(({native,len,sleeve},i)=>{
  const arm=draw({...native,top:{...native.top,kind:len?'longtee':'tank',C:{...native.top.C,body:sleeve}}})
  if(i){copy(arm,40,16);copy(arm,40,32);const leg=draw(native);copy(leg,0,16);copy(leg,0,32)}
  else{copy(arm,32,48);copy(arm,48,48)}
 })
 return data
}
async function generate(r,slim,n){
 const key=mode==='mc'?(slim?'slim':'classic'):'r6'
 if(r.cache[key])return r.cache[key]
 const preview=canvas()
 let files,flat=false
 if(mode==='mc'){
  const skin=size=>{
   const c=canvas(size),data=skinData(r,size,slim)
   c.getContext('2d').putImageData(new ImageData(data,size,size),0,0)
   if(size===64)render(preview,body(data,1,slim),{yaw:clampAngle,pitch:.14,at:[0,-8,0],zoom:.36,dist:90,size:360})
   return c
  }
  files=[skin(64),skin(128)]
 }else{
  rb=await import('./outfit.js?v=3')
  if(n!==revision)return
  const pair=await rb.make(r.colors,r.classic)
  if(n!==revision)return
  files=[pair.shirt,pair.pants]
  flat=!await rb.show(renderer,r.colors,pair,clampAngle)
  const x=preview.getContext('2d')
  if(!flat)x.drawImage(renderer,0,0)
  else{
   x.drawImage(pair.shirt,0,0,585,559,0,4,180,172)
   x.drawImage(pair.pants,0,0,585,559,180,177,180,172)
  }
 }
 const [image,first,second]=await Promise.all([preview,...files].map(png))
 return r.cache[key]={image,files:[first,second],flat}
}
function copy(image){
 g.clearRect(0,0,360,360);g.drawImage(image,0,0,360,360)
}
function source(){
 const c=$('small'),k=Math.min(300/c.width,300/c.height)
 g.clearRect(0,0,360,360)
 g.drawImage(c,(360-c.width*k)/2,(360-c.height*k)/2,c.width*k,c.height*k)
}
function controls(){
 const {at,items}=book[mode],r=items[at]
 $('studio').setAttribute('aria-busy',String(busy))
 $('prev').disabled=busy||at<1
 $('next').disabled=busy||at>=items.length-1
 $('again').disabled=busy
 $('first').disabled=$('second').disabled=$('arms').disabled=busy||!r
 $('avatar').setAttribute('aria-disabled',String(busy||!r||r.output.flat))
 $('counter').textContent=r?'Look '+(at+1)+' of '+items.length:'First look'
 $('style').textContent=r?.title||''
 $('arms').selectedIndex=r?.slim?1:0
 $('swatches').replaceChildren()
 if(!r)return
 for(const k of keys){
  const sw=document.createElement('span')
  sw.style.background=r.colors[k];sw.title=k+' '+r.colors[k];sw.setAttribute('role','img');sw.setAttribute('aria-label',sw.title)
  $('swatches').append(sw)
 }
}
async function present(at,slim){
 if(busy)return
 const h=book[mode],fresh=at===h.items.length
 if(at<0||at>h.items.length)return
 const n=++revision,active=()=>n===revision
 const r=fresh?recipe(at):h.items[at]
 const width=slim??r.slim
 busy=true;rotation=null;cancelAnimationFrame(turnFrame)
 controls();status(fresh?'Creating your look…':'Restoring look…')
 try{
  if(fresh&&!h.items.length)source()
  const data=await generate(r,width,n)
  if(!active())return
  const image=await createImageBitmap(data.image)
  try{
   if(!active())return
   if(fresh)await magic(av,image,px,active)
   else copy(image)
  }finally{image.close()}
  if(!active())return
  r.output=data;r.slim=width;r.angle=clampAngle
  if(fresh)h.items.push(r)
  h.at=at
  status(data.flat?'3D unavailable. Showing the downloadable templates.':'')
 }catch{
  if(active())status('Could not open this look. Try again or change platform.')
 }finally{
  if(active()){busy=false;controls()}
 }
}
function enter(k){
 stop();mode=k
 const mc=k==='mc',h=book[k]
 $('title').textContent=mc?'Minecraft skin':'Roblox outfit'
 $('armLabel').hidden=!mc
 $('studio').classList.toggle('r6',!mc)
 $('first').textContent=mc?'64 × 64 PNG':'Shirt PNG'
 $('second').textContent=mc?'128 × 128 PNG':'Pants PNG'
 $('note').textContent=mc?'64 × 64 for Java or Bedrock. HD for compatible Bedrock imports. Match the arm width when importing.':'585 × 559 Classic PNGs. Upload separately in Roblox Creator Hub. Fees and moderation may apply. Head and skin are preview only. Accessories may be omitted.'
 screen('results');present(Math.max(0,h.at))
}
for(const k of ['mc','rb'])$(k).onclick=()=>enter(k)
$('return').onclick=()=>{stop();screen('platform')}
$('prev').onclick=()=>present(book[mode].at-1)
$('next').onclick=()=>present(book[mode].at+1)
$('again').onclick=()=>present(book[mode].items.length)
$('arms').onchange=()=>present(book.mc.at,$('arms').selectedIndex===1)
for(const [j,id] of ['first','second'].entries())$(id).onclick=()=>{
 const r=current(),a=document.createElement('a')
 const name=mode==='mc'?(r.slim?'Slim':'Classic')+'-'+(j?128:64):j?'pants':'shirt'
 a.download='Grug-Club-'+(r.i+1)+'-'+name+'.png'
 a.href=URL.createObjectURL(r.output.files[j]);a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
function rotate(angle){
 if(busy||!current()||current().output.flat)return
 const r=current(),n=revision
 r.angle=angle
 cancelAnimationFrame(turnFrame)
 turnFrame=requestAnimationFrame(async()=>{
  const valid=()=>revision===n&&r.angle===angle
  if(!valid())return
  if(!rotation||rotation.item!==r){
   const images=await Promise.all(r.output.files.map(b=>createImageBitmap(b)))
   if(!valid()){images.forEach(i=>i.close());return}
   if(mode==='mc'){
    const c=canvas(64),x=c.getContext('2d')
    x.drawImage(images[0],0,0)
    rotation={item:r,mesh:body(x.getImageData(0,0,64,64).data,1,r.slim)}
   }else{
    const ok=await rb.show(renderer,r.colors,{shirt:images[0],pants:images[1]},angle)
    if(valid()&&ok)rotation={item:r}
   }
   images.forEach(i=>i.close())
  }
  if(!valid()||!rotation)return
  if(mode==='mc')render(av,rotation.mesh,{yaw:angle,pitch:.14,at:[0,-8,0],zoom:.36,dist:90,size:360})
  else{rb.turn(angle);copy(renderer)}
 })
}
let drag
av.onpointerdown=e=>{
 if(busy||!current())return
 drag={x:e.clientX,a:current().angle};av.setPointerCapture(e.pointerId)
}
av.onpointermove=e=>{if(drag)rotate(drag.a+(e.clientX-drag.x)*.017)}
av.onpointerup=e=>{if(drag&&Math.abs(e.clientX-drag.x)<4)rotate(drag.a+Math.PI/2);drag=null}
av.onpointercancel=()=>drag=null
av.onkeydown=e=>{
 if(!busy&&current()&&['Enter',' ','ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault();rotate(current().angle+(e.key==='ArrowLeft'?-1:1)*Math.PI/2)
 }
}
reset()
