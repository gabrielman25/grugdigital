// Classic UV coordinates from Grug Avatar Maker creator/capture.mjs.
// The clothing is drawn here. No pixels from pack clothing or the source image enter exports.
import {layer} from '../avatar-maker/creator/capture.mjs'
const torso={F:[231,74,128,128],B:[427,74,128,128],R:[165,74,64,128],L:[361,74,64,128],U:[231,8,128,64],D:[231,204,128,64]}
const right={F:[217,355,64,128],B:[85,355,64,128],R:[151,355,64,128],L:[19,355,64,128],U:[217,289,64,64],D:[217,485,64,64]}
const left={F:[308,355,64,128],B:[440,355,64,128],R:[506,355,64,128],L:[374,355,64,128],U:[308,289,64,64],D:[308,485,64,64]}
export async function make(colors,styles){
 const pair=await layer({})
 for(const [kind,c] of Object.entries(pair)){
 const variant=styles.variant||0
 const g=c.getContext('2d'),top=kind==='shirt',style=top?styles.Shirt:styles.Pants
 for(const part of top?[torso,right,left]:[right,left]){
 for(const [f,[x,y,w,h]] of Object.entries(part)){
 const limb=styles.sides[part===right?1:0]
 const arm=part!==torso,side=h===128,front=f==='F'
 if(top&&arm&&(!limb.len||f==='D'))continue
 const end=top&&arm&&side?(limb.len===10?111:49):h
 g.save();g.translate(x,y);g.beginPath();g.rect(0,0,w,end);g.clip()
 function rect(color,a,b,width,height){g.fillStyle=color;g.fillRect(a,b,width,height)}
 const light='#ffffff44',dark='#00000036',ivory=colors.trim
 rect(top?(arm?limb.sleeve:colors.shirt):limb.leg,0,0,w,h)

 if(side){
 const grad=g.createLinearGradient(0,0,w,0)
 for(const [k,v] of [[0,dark],[.06,'#00000009'],[.21,'#ffffff16'],[.67,'#00000000'],[.96,'#00000011'],[1,dark]])grad.addColorStop(k,v)
 rect(grad,0,0,w,h)
 for(let i=0;i<end;i+=3)rect('#ffffff0b',0,i,w,1)
 if(top){
 if(style==='Stripes')for(let j=21;j<end-12;j+=20)rect(ivory,0,j,w,7)
 if(variant){
  const accent=variant%2?colors.pants:ivory
  const line=3+variant%6
  if(Math.floor(variant/2)%2){
   rect(accent,0,17+variant%12,w,line)
   rect(accent,0,22+variant%12+line,w,2)
  }else{
   rect(accent,0,end-17,w,line)
   if(front&&!arm)rect(accent,23,30,10+variant%14,6)
  }
 }
 if(front&&!arm){
 if(colors.inner!==colors.shirt)rect(colors.inner,48,0,32,88)
 if(style==='Varsity'){
 rect(dark,61,0,6,h);rect(light,61,0,2,h)
 for(let j=30;j<117;j+=18){rect(ivory,62,j,5,5);rect(dark,63,j+4,4,2)}
 }else if(style==='Crew'){rect(dark,83,32,28,28);rect(light,83,32,28,3);rect(colors[kind],85,37,24,21)}
 g.beginPath();g.arc(64,0,24,0,Math.PI);g.strokeStyle=dark;g.lineWidth=8;g.stroke()
 g.beginPath();g.arc(64,0,20,0,Math.PI);g.globalCompositeOperation='destination-out';g.fill();g.globalCompositeOperation='source-over'
 }
 if(!arm&&colors.scarf)rect(colors.scarf,0,0,w,14)
 if(!arm&&colors.waist)rect(colors.waist,0,113,w,15)
 rect(dark,0,end-9,w,9);rect(light,0,end-10,w,1)
 if(style==='Varsity')rect(ivory,0,end-6,w,2)
 }else{
 rect(dark,0,0,w,9);rect(light,0,8,w,2)
 if(variant){
  if(f==='R'||f==='L')rect(colors.shirt,16+variant%22,9,4+variant%7,89)
  if(front)rect(variant%2?ivory:colors.shirt,8,22+variant%18,12+variant%10,4)
 }
 rect('#00000022',0,87,w,8)
 if(f==='B'||(style==='Cargo'&&(f==='L'||f==='R'))){
 const y=f==='B'?15:38;rect(dark,11,y,42,33);rect(light,11,y,42,5)
 for(let x=13;x<52;x+=4)rect(light,x,y+29,2,1)
 }
 if(style==='Track'&&(f==='L'||f==='R'))for(let x of [24,34])rect(ivory,x,0,5,98)
 if(front){rect(dark,0,12,3,73);rect(light,4,12,1,73);rect(light,6,64,41,2)}
 rect(limb.shoe,0,99,w,29);rect(ivory,0,120,w,8)
 if(front)for(let i=0;i<3;i++)rect(ivory,19,102+i*5,26,2)
 }
  if(!top&&limb.short){g.clearRect(0,52,w,47);if(limb.sock)rect(limb.sock,0,73,w,26);rect(dark,0,46,w,6);rect(light,0,45,w,1)}
 }else if(!top&&f==='D')rect(limb.shoe,0,0,w,h)
 g.restore()
 }
 }
 }
 return pair
}
let kit,init,serial=0
const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
async function setup(c){
 const {T,sceneKit,loadBytes}=await import('../avatar-maker/creator/scene.mjs')
 const model=await loadBytes(await (await fetch('../packs/grug-characters-general-1/files/main/01-ben/Ben.glb')).arrayBuffer())
 kit=sceneKit(c,{exporting:true,shadow:false});kit.size(360,360);kit.show(model)
 const maps=new Map()
 model.scene.traverse(o=>{
 if(!o.isMesh||!o.material.map||maps.has(o.material))return
 const mat=o.material,original=mat.map.image
 const canvas=surface(original.width,original.height),tex=new T.CanvasTexture(canvas)
 tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;mat.map=tex;mat.normalMap=null;mat.needsUpdate=true
 maps.set(mat,{original,canvas})
 })
 return maps
}
export async function show(c,colors,pair,angle){
 const id=++serial
 try{
 const maps=await(init??=setup(c))
 if(id!==serial)return false
 for(const [mat,{original,canvas}] of maps){
 const g=canvas.getContext('2d')
 g.fillStyle=colors.skin;g.fillRect(0,0,canvas.width,canvas.height)
 if(mat.name.startsWith('Face')){
 g.drawImage(original,0,0)
 const image=g.getImageData(0,0,512,396),p=image.data,base=p.slice(0,3)
 for(let j=0;j<p.length;j+=4){
 const weight=Math.min(1,p[j]/base[0],p[j+1]/base[1],p[j+2]/base[2])
 for(let k=0;k<3;k++)p[j+k]=weight*parseInt(colors.skin.slice(1+2*k,3+2*k),16)
 }
 g.putImageData(image,0,0);g.fillStyle=colors.hair;g.fillRect(0,332,64,64)
 }else if(mat.name==='Shirt'||mat.name==='Pants'){
 g.drawImage(pair[mat.name.toLowerCase()],0,0)
 g.fillStyle=mat.name==='Shirt'?colors.shirt:colors.pants;g.fillRect(0,559,128,64)
 }
 mat.map.needsUpdate=true
 }
 turn(angle);return true
 }catch{init=null;return false}
}
export function turn(angle){if(kit){kit.frame({yaw:angle*57.3,height:6.65,centre:-.26,pitch:7});kit.render()}}
