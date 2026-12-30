import {makeSkin,TOPS,BOTTOMS} from '../skins/feed/outfit.js'
import {render,body} from '../skins/experimental/heads/render3d.js'
import {CLOTHS,HAIRS,IRISES,SKINS} from '../skins/experimental/heads/head/index.js'
import {far} from '../skins/experimental/heads/color.js'

const $=id=>document.getElementById(id),src=$('src'),ctx=src.getContext('2d',{willReadFrequently:true})
const main=document.querySelector('main'), renderer=document.createElement('canvas')
const keys=['shirt','pants','skin','hair','eyes'],names=['Shirt','Pants','Face','Hair','Eyes']
const defaults={shirt:'#9be338',pants:'#394561',skin:'#c58860',hair:'#463126',eyes:'#56535c'}
const palettes=[CLOTHS,CLOTHS,SKINS,Object.values(HAIRS).flat(),IRISES]
let session=0,revision=0,detector,poses=[],rects=[],evidence={},selected,mode='mc',task='',anchor,step,rb,rows=[]
const status=t=>$('status').textContent=t
function screen(id){
 const ids=['start','subject','results']
 ids.forEach((key,i)=>{
  $(key).hidden=id!==key
  const item=document.querySelectorAll('main li')[i]
  if(key===id)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current')
 })
 main.scrollTop=0;status('')
}
function clear(){
 session++;revision++;poses=[];rects=[];selected=null;evidence={};anchor=null;task='';rows=[]
 $('file').value='';$('boxes').replaceChildren();$('cards').replaceChildren();$('evidence').replaceChildren()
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
 selected=rects[i];task='sampling';$('boxes').replaceChildren()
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
 if(!selected)selected=rects[0]||{x:0,y:0,w:src.width,h:src.height}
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
  if(poses.length>1&&rects.some(q=>q!==selected&&p.x>=q.x&&p.x<=q.x+q.w&&p.y>=q.y&&p.y<=q.y+q.h))return status('Avoid overlapping figures or crop first.')
  const rgba=ctx.getImageData(p.x,p.y,1,1).data
  if(rgba[3]<220)return status('Tap an opaque spot.')
  evidence[keys[step]]='#'+[...rgba.slice(0,3)].map(v=>v.toString(16).padStart(2,'0')).join('')
  step++;next()
 }
}
function finish(){
 task='';screen('results')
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
 show()
}
function recipe(i){
 const d=evidence,long=d.sleeves?d.sleeves==='covered':i===2,shorts=d.legs?d.legs==='bare':i===1
 const colors={...defaults}
 keys.forEach((k,j)=>{
  const v=d[k]
  if(!v)return
  colors[k]=i===1&&j<2?[...palettes[j]].sort((a,b)=>far(a,v)-far(b,v))[0]:v
 })
 const top=(long?['longtee','sweater','hoodie']:['tee','tee','polo'])[i]
 const bottom=shorts?'shorts':['jeans','track','cargo'][i]
 const native={top:{kind:top,pat:i===1?'stripes':'plain',C:{body:colors.shirt,rib:colors.shirt,sleeve:colors.shirt,p2:'#fff9ea'}},
 bottom:{kind:bottom,stripe:i!==0,C:{pants:colors.pants,side:i===1?'#fff9ea':colors.shirt}},
 head:{skin:colors.skin,hairC:colors.hair,iris:colors.eyes,hair:['short','violet04','curls'][i],glasses:d.frames&&i===2?'square':'none'}}
 const classic={long,shorts,Shirt:['Crew','Stripes','Varsity'][i],Pants:['Denim','Track','Cargo'][i]}
 const title=mode==='mc'?TOPS[top].name+' · '+BOTTOMS[bottom].name+(native.head.glasses!=='none'?' · Glasses':''):classic.Shirt+' · '+classic.Pants+(shorts?' shorts':' pants')
 return {colors,native,classic,title}
}
function pixels(r,size){
 return makeSkin(r.native,{size,slim:$('arms').selectedIndex===1}).rgba()
}
function save(r,j){
 let canvas,name
 if(mode==='mc'){
  const size=j?128:64
  canvas=document.createElement('canvas');canvas.width=canvas.height=size
  canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels(r,size)),size,size),0,0)
  name=$('arms').value+'-'+size
 }else{name=j?'pants':'shirt';canvas=r.pair[name]}
 const a=document.createElement('a');a.download='Grug-'+(r.i+1)+'-'+name+'.png';a.href=canvas.toDataURL('image/png');a.click()
}
function drawLook(r){
 if(mode==='mc')render(r.canvas,r.mesh,{yaw:r.angle,pitch:.14,at:[0,-8,0],zoom:.36,dist:90,size:innerWidth<800?250:320})
 else{
 const g=r.canvas.getContext('2d');g.clearRect(0,0,360,360);g.drawImage(renderer,0,0)
 }
}
// The R6 cards share one WebGL surface. Copy a frame into each canvas so a
// mobile device does not need a separate 3D context for every option.
function rotate(r){
 let start,queued=false
 const rev=revision
 const turn=()=>{
  if(queued||rev!==revision)return
  queued=true
  requestAnimationFrame(async()=>{
   queued=false
   if(rev!==revision)return
   if(mode==='mc'||await rb.show(renderer,r.colors,r.pair,r.angle)){
    if(rev===revision)drawLook(r)
   }
  })
 }
 const c=r.canvas
 c.tabIndex=0;c.setAttribute('role','button')
 c.setAttribute('aria-label','Rotate look '+(r.i+1))
 c.onpointerdown=e=>{start={x:e.clientX,angle:r.angle,moved:false};c.setPointerCapture(e.pointerId)}
 c.onpointermove=e=>{
  if(!start||e.pointerType==='touch')return
  const dx=e.clientX-start.x
  if(Math.abs(dx)>4)start.moved=true
  if(start.moved){r.angle=start.angle+dx*.017;turn()}
 }
 c.onpointercancel=()=>start=null
 c.onpointerup=e=>{
  if(start&&!start.moved&&Math.abs(e.clientX-start.x)<7){r.angle+=Math.PI/2;turn()}
  start=null
 }
 c.onkeydown=e=>{if(['Enter',' ','ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();r.angle+=(e.key==='ArrowLeft'?-1:1)*Math.PI/2;turn()
 }}
}
function card(i){
 const el=document.createElement('article'),r={...recipe(i),i,angle:[-.31,.20,-.23][i]}
 el.innerHTML='<div class="stage"><canvas width="360" height="360"></canvas></div><h3>'+['Everyday','Sport','Street'][i]+'</h3><p></p><div class="buttons"></div>'
 r.canvas=el.querySelector('canvas')
 el.querySelector('p').textContent=r.title
 const labels=mode==='mc'?['64 × 64 PNG','128 × 128 PNG']:['Shirt PNG','Pants PNG']
 r.btns=labels.map((label,j)=>{
 const b=document.createElement('button');b.textContent=label;b.disabled=true;b.onclick=()=>save(r,j)
 el.lastElementChild.append(b);return b
 })
 $('cards').append(el);return r
}
const tick=()=>new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)))
async function show(){
 const n=++revision,mc=mode==='mc'
 for(const k of ['mc','rb'])$(k).setAttribute('aria-pressed',k===mode)
 $('armLabel').hidden=!mc
 $('note').textContent=mc?'64 × 64 for Java or Bedrock. HD for compatible Bedrock imports. Match your arm width.':'585 × 559 Classic PNGs. Upload separately in Roblox Creator Hub. Fees and moderation may apply. Head and skin are preview only.'
 $('cards').replaceChildren();$('cards').scrollLeft=0
 rows=[0,1,2].map(card)
 let missing=false
 try{
 for(const r of rows){
  if(n!==revision)return
  status('Creating look '+(r.i+1)+' of 3…');await tick()
  if(n!==revision)return
  if(mc){
   r.mesh=body(pixels(r,64),1,$('arms').selectedIndex===1);drawLook(r)
  }else{
   rb=await import('./outfit.js?v=2')
   if(n!==revision)return
   r.pair=await rb.make(r.colors,r.classic)
   if(n!==revision)return
   const ok=await rb.show(renderer,r.colors,r.pair,r.angle)
   if(n!==revision)return
   if(ok)drawLook(r)
   else{
    missing=true
    const g=r.canvas.getContext('2d')
    g.drawImage(r.pair.shirt,0,0,585,559,0,5,180,172);g.drawImage(r.pair.pants,0,0,585,559,180,175,180,172)
   }
  }
  r.btns.forEach(b=>b.disabled=false)
 }
 if(!missing)rows.forEach(rotate)
 status(missing?'3D unavailable. Templates shown. Tap the mode to retry.':innerWidth<800?'Swipe for more looks. Tap to turn. Colors depend on lighting.':'Drag to turn. Colors reflect the lighting in your image. Styles are suggestions.')
 }catch{if(n===revision)status('Generation failed. Tap the output mode to retry.')}
}
for(const k of ['mc','rb'])$(k).onclick=()=>{mode=k;show()}
$('arms').onchange=show
reset()
