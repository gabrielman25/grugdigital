// Preview the exact Classic downloads on the Grug R6 model.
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
