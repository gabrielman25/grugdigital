import {magic} from './magic.js?v=3'
import {makeSkin,TOPS,BOTTOMS} from '../skins/feed/outfit.js'
import {render,body} from '../skins/experimental/heads/render3d.js'
import {CLOTHS,HAIRS,IRISES,SKINS} from '../skins/experimental/heads/head/index.js'
import {far} from '../skins/experimental/heads/color.js'

const $=id=>document.getElementById(id),src=$('src'),ctx=src.getContext('2d',{willReadFrequently:true})
const main=document.querySelector('main'), renderer=document.createElement('canvas')
const keys=['shirt','pants','skin','hair','eyes'],names=['Shirt','Pants','Face','Hair','Eyes']
const defaults={shirt:'#9be338',pants:'#394561',skin:'#c58860',hair:'#463126',eyes:'#56535c'}
const palettes=[CLOTHS,CLOTHS,SKINS,Object.values(HAIRS).flat(),IRISES]
let session=0,revision=0,detector,poses=[],rects=[],evidence={},selected,mode='mc',task='',anchor,step,rb,books=new Map(),book,busy=false,rotation,turnFrame
const status=t=>$('status').textContent=t
function screen(id){
 const ids=['start','subject','platform','results']
 ids.forEach((key,i)=>{
  $(key).hidden=id!==key
  const item=document.querySelectorAll('main li')[i]
  if(key===id)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')
 })
 main.scrollTop=0;status('')
 const heading=$(id).querySelector('h2')
 heading.tabIndex=-1;heading.focus({preventScroll:true})
}
function clear(){
 session++;revision++;poses=[];rects=[];selected=null;evidence={};anchor=null;task='';books.clear();book=null;stop()
 $('file').value='';$('boxes').replaceChildren();$('swatches').replaceChildren();$('evidence').replaceChildren()
 src.width=src.height=$('small').width=$('small').height=0
}
function reset(){
 clear();detector?.dispose();mode='mc';$('arms').selectedIndex=0;screen('start')
}
$('reset').onclick=reset
addEventListener('pagehide',reset)
function guide(title,hint,buttons=[]){
 $('heading').textContent=title;$('hint').textContent=hint
 for(const b of document.querySelectorAll('.actions button'))b.hidden=!buttons.includes(b.id)
 src.classList.toggle('pick',!!task)
}
function mark(b,el){
 const r=src.getBoundingClientRect(),f=$('boxes').getBoundingClientRect()
 Object.assign(el.style,{left:r.left-f.left+b.x*r.width/src.width+'px',top:r.top-f.top+b.y*r.height/src.height+'px',width:b.w*r.width/src.width+'px',height:b.h*r.height/src.height+'px'})
 $('boxes').append(el)
}
function draw(){
 $('boxes').replaceChildren()
 if(task||$('subject').hidden)return
 rects.forEach((r,i)=>{
  const b=document.createElement('button')
  b.innerHTML='<span>Use '+(i+1)+'</span>';b.onclick=()=>choose(i)
  mark(r,b)
 })
}
new ResizeObserver(draw).observe(src)
function offer(){
 task='';draw()
 if(poses.length>1)guide('Choose one person','Select one highlighted person. If they overlap, crop to just one.',['crop','retry'])
 else guide('Find one character','Crop around one figure or tap its colors in order.',['crop','retry','manual'])
}
async function detect(){
 const id=++session;task='';poses=[];rects=[];selected=null;anchor=null;evidence={}
 screen('subject');draw()
 guide('Finding people…','Running the pose model on your device.',['crop'])
 try{
  detector=await import('./detect.js?v=2')
  if(session!==id)return
  const list=await detector.find(src)
  if(session!==id)return
  poses=list;rects=poses.map(p=>detector.bounds(src,p))
  if(list.length===1)await choose(0)
  else offer()
 }catch{if(id===session){offer();status('Detection unavailable. Retry or pick colors by hand.')}}
}
async function choose(i){
 const id=++session
 selected=rects[i];if(books.has(selected)){evidence=books.get(selected).evidence;finish();return}
 task='sampling';$('boxes').replaceChildren()
 mark(selected,document.createElement('i'))
 guide('Matching the outfit…','Checking face, hair, clothing and visible limbs.')
 try{
  const result=await detector.sample(src,poses[i],poses.filter((_,k)=>k!==i),()=>id===session)
  if(id!==session)return
  if(!result?.shirt&&!result?.skin&&!result?.pants)throw Error()
  evidence=result;finish()
 }catch{
  if(id!==session)return
  task='';guide('Try a closer view','The colors were unclear. Crop or pick colors on the selected figure.',['manual','crop','retry','undo'])
 }
}
async function open(file,key){
 clear();const id=session;screen('start');status('Opening locally…')
 try{
  if(key)file=await (await fetch(key==='game'?'ben.webp':'duo.webp')).blob()
  if(!file||!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>25e6)throw Error()
  const b=await createImageBitmap(file)
  if(session!==id){b.close();return}
  const w=key==='solo'?b.width/2:b.width,h=b.height,scale=Math.min(1,1600/Math.max(w,h))
  src.width=w*scale;src.height=h*scale
  ctx.drawImage(b,0,0,w,h,0,0,src.width,src.height);b.close();$('file').value=''
  if(key==='game'){screen('subject');manual()}else detect()
 }catch{if(id===session){$('file').value='';status('Choose a valid PNG, JPEG or WebP up to 25 MB.')}}
}
$('file').onchange=e=>{if(e.target.files[0])open(e.target.files[0])}
$('drop').onclick=e=>{if(e.target!==$('file'))$('file').click()}
$('drop').ondragover=e=>{e.preventDefault();$('drop').classList.add('over')}
$('drop').ondragleave=()=>$('drop').classList.remove('over')
$('drop').ondrop=e=>{e.preventDefault();$('drop').classList.remove('over');open(e.dataTransfer.files[0])}
for(const key of ['solo','pair','game'])$(key).onclick=()=>open(null,key)
$('back').onclick=()=>{
 revision++;screen('subject');evidence={};selected=null
 if(poses.length>1)offer()
 else{task='';draw();guide('Use another area','Crop to isolate a subject, or pick visible colors.',['crop','retry','manual'])}
}
$('retry').onclick=detect
$('undo').onclick=()=>{anchor=null;selected=null;offer()}
$('crop').onclick=()=>{
 session++;task='crop';anchor=null;draw()
 guide('Crop to one figure','Drag a box from one corner to the other.',['undo'])
}
function manual(){
 session++;task='pick';step=0;evidence={};anchor=null
 if(!selected)selected={...(rects[0]||{x:0,y:0,w:src.width,h:src.height})}
 draw();mark(selected,document.createElement('i'));next()
}
$('manual').onclick=manual
function next(){
 if(step===keys.length){finish();return}
 guide('Tap the '+names[step].toLowerCase()+' color','Use one character. Skip anything hidden or unclear. '+(step+1)+' of 5',['skip','undo'])
}
$('skip').onclick=()=>{if(step===4&&!Object.keys(evidence).length)return status('Pick at least one color. Start over to choose another area.');step++;next()}
function point(e){
 const r=src.getBoundingClientRect()
 return {x:Math.max(0,Math.min(src.width-1,Math.floor((e.clientX-r.left)*src.width/r.width))),y:Math.max(0,Math.min(src.height-1,Math.floor((e.clientY-r.top)*src.height/r.height)))}
}
function box(p){return{x:Math.min(p.x,anchor.x),y:Math.min(p.y,anchor.y),w:Math.abs(p.x-anchor.x),h:Math.abs(p.y-anchor.y)}}
src.onpointerdown=e=>{
 if(!['pick','crop'].includes(task))return
 src.setPointerCapture(e.pointerId);anchor=point(e)
}
src.onpointermove=e=>{if(task==='crop'&&anchor){draw();mark(box(point(e)),document.createElement('i'))}}
src.onpointercancel=()=>{anchor=null;draw()}
src.onpointerup=e=>{
 if(!anchor)return
 const p=point(e),b=box(p);anchor=null;status('')
 if(task==='crop'){
  if(Math.min(b.w,b.h)<30){draw();return status('Drag a larger box.')}
  const data=ctx.getImageData(b.x,b.y,b.w,b.h)
  src.width=b.w;src.height=b.h;ctx.putImageData(data,0,0);detect()
 }else if(task==='pick'){
  const {x,y,w,h}=selected
  if(p.x<x||p.y<y||p.x>x+w||p.y>y+h)return status('Tap inside the selected area.')
  if(poses.length>1&&rects.some(q=>(q.x!==selected.x||q.y!==selected.y)&&p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h))return status('Avoid overlapping figures or crop first.')
  const rgba=ctx.getImageData(p.x,p.y,1,1).data
  if(rgba[3]<220)return status('Tap an opaque spot.')
  evidence[keys[step]]='#'+[...rgba.slice(0,3)].map(v=>v.toString(16).padStart(2,'0')).join('')
  step++;next()
 }
}
function finish(){
 task=''
 if(!books.has(selected))books.set(selected,{evidence,mc:{items:[],at:-1},rb:{items:[],at:-1}})
 book=books.get(selected);screen('platform')
 const {x,y,w,h}=selected,c=$('small')
 c.width=180;c.height=Math.min(520,Math.round(180*h/w))
 c.getContext('2d').drawImage(src,x,y,w,h,0,0,c.width,c.height)
 $('evidence').replaceChildren()
 keys.forEach((k,i)=>{
  if(!evidence[k])return
  const chip=document.createElement('span'),color=document.createElement('i')
  color.style.background=evidence[k];chip.title=evidence[k]
  chip.append(color,names[i]);$('evidence').append(chip)
 })
 const {sleeves,legs}=evidence
 $('estimate').textContent=[sleeves?(sleeves==='bare'?'Likely short sleeves':'Likely long sleeves'):'Sleeves uncertain',legs?(legs==='bare'?'Likely shorts':'Likely pants'):'Legs uncertain','Missing colors use defaults'].join(' · ')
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
 const d=book.evidence,kind=i%3,variant=Math.floor(i/3)
 const long=d.sleeves?d.sleeves==='covered':kind===2,shorts=d.legs?d.legs==='bare':kind===1
 const colors={...defaults}
 keys.forEach((k,j)=>{
  const v=d[k]
  if(v)colors[k]=kind===1&&j<2?[...palettes[j]].sort((a,b)=>far(a,v)-far(b,v))[0]:v
 })
 const top=(long?['longtee','sweater','hoodie','varsity','turtle','bomber']:['tee','tee','polo','hawaii','polo','tee'])[i%6]
 const bottom=shorts?'shorts':['jeans','track','cargo','joggers','slacks','jeans'][i%6]
 const hair=['short','violet04','curls','fade','violet01','waves','crop','braids','spikes','bun','long'][i%11]
 const eyes=['tall','classic','round','big','almond','calm'][Math.floor(i/2)%6]
 const accent=['#fff9ea',colors.pants,'#262626',colors.hair][variant%4]
 const pat=['plain','stripes','plain','pin','check','band','dots','wide','plaid','zigzag'][i%10]
 const native={top:{kind:top,pat,seed:i+1,psize:1+variant%2,C:{body:colors.shirt,rib:variant%2?accent:colors.shirt,sleeve:colors.shirt,p2:accent,p3:colors.pants}},
 bottom:{kind:bottom,stripe:kind!==0,len:shorts?5+variant%2:0,C:{pants:colors.pants,side:kind===1?accent:colors.shirt}},
 head:{skin:colors.skin,hairC:colors.hair,iris:colors.eyes,hair,eyes,hseed:i+3,glasses:d.frames&&kind===2?'square':'none'}}
 const classic={long,shorts,variant,Shirt:['Crew','Stripes','Varsity'][kind],Pants:['Denim','Track','Cargo'][kind]}
 const title=mode==='mc'?TOPS[top].name+' · '+BOTTOMS[bottom].name+(native.head.glasses!=='none'?' · Glasses':''):classic.Shirt+' · '+classic.Pants+(shorts?' shorts':' pants')
 return {i,colors,native,classic,title,angle:clampAngle,slim:current()?.slim||false,cache:{}}
}
// Retain compressed, immutable PNGs for each preview and both of its exports.
// Only the active look needs a decoded texture during rotation.
async function generate(r,slim,n){
 const key=mode==='mc'?(slim?'slim':'classic'):'r6'
 if(r.cache[key])return r.cache[key]
 const preview=canvas()
 let files,flat=false
 if(mode==='mc'){
  const skin=size=>{
   const c=canvas(size),data=new Uint8ClampedArray(makeSkin(r.native,{size,slim}).rgba())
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
 $('note').textContent=mc?'64 × 64 for Java or Bedrock. HD for compatible Bedrock imports. Match the arm width when importing.':'585 × 559 Classic PNGs. Upload separately in Roblox Creator Hub. Fees and moderation may apply. Head and skin are preview only.'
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
 a.download='Grug-'+(r.i+1)+'-'+name+'.png'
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
