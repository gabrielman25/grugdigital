import { bindPose } from './pose.mjs';
import { sceneKit,loadBytes,T } from './scene.mjs';
import { orbit } from './orbit.mjs';
import { canvas,hairShape,classicPair,piece,imageOf,decal,portrait,catalog,starters } from './studio.mjs';
import { Model } from './binary.mjs';

export const icon=n=>'<i data-g-icon="'+n+'" aria-hidden="true"></i>';
export const hydrate=el=>window.GRUG?.hydrate(el);
export const $=id=>document.getElementById(id);
export function toggle(button,on){button.setAttribute('aria-pressed',String(!!on))}
export function buttonName(btn,label,mark){
  btn.title=label;btn.setAttribute('aria-label',label);
  if(mark){btn.innerHTML=icon(mark);hydrate(btn)}
}
const human=name=>name.replace(/_Loop$/,'').replace('Fwd','forward').replaceAll('_',' ');
const order=['Idle_Loop','Walk_Loop','Jump','Dance_Loop','Jog_Fwd_Loop','Sprint_Loop'];
const weight=n=>order.includes(n)?order.indexOf(n):50;
export function stage(){
  const view=$('mkView'),clip=$('mkClip'),play=$('mkPlay'),rot=$('mkTurn');
  const scene=sceneKit(view),area=$('mkArea');
  let moving=false,playing=false,last=0,raf,base=6.76,centre=-.24,fitWidth=5.2,pose='Idle_Loop';
  let rig,custom,framing,hooks={};
  function restoreMotion(){
    if(!custom)return;
    rig?.clear();custom=framing=null;hooks.motion?.();
    if(clip.querySelector('[value="posed"]'))clip.querySelector('[value="posed"]').remove();
  }
  const repaint=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(draw)};
  const spin=v=>{moving=v;toggle(rot,v);repaint()};
  const setPlay=v=>{
    if(v&&custom)restoreMotion();
    if(v&&!pose){pose=clip.value='Idle_Loop';scene.clip(pose)}
    playing=v;toggle(play,v);buttonName(play,v?'Pause motion':'Play motion',v?'pause':'play');repaint();
  };
  const nav=orbit({area,view,zoomButton:$('mkZoom'),resetButton:$('mkHome'),repaint,mode:()=>'live',stop:()=>spin(false),play:()=>setPlay(!playing)});
  play.onclick=()=>setPlay(!playing);
  rot.onclick=()=>spin(!moving);
  clip.onchange=()=>{
    if(clip.value==='posed')return;
    const next=clip.value;restoreMotion();pose=next;clip.value=next;scene.clip(pose);setPlay(!!pose);
  };
  function refresh(){
    const w=view.clientWidth,h=view.clientHeight;
    if(!w||!h)return;
    scene.size(w,h,Math.min(window.devicePixelRatio||1,2,1950/Math.max(w,h)));
    repaint();
  }
  function paint(){
    const {yaw,pitch,zoom,x,y}=nav.current;
    const h=framing?Math.max(framing.height,framing.width/scene.camera.aspect):Math.max(base,fitWidth/scene.camera.aspect);
    scene.frame({yaw,pitch,height:h/zoom,centre:(framing?.centre??centre)+h*y,x:x*h,ground:!custom&&pitch>0});
    scene.render();hooks.project?.();
  }
  function draw(t){
    raf=0;if(!view.isConnected||!view.clientWidth||document.hidden)return;
    const dt=Math.min(.06,(t-(last||t))/1000);last=t;
    if(playing)scene.step(dt);
    const live=nav.animate(dt,moving);
    paint();if(live||playing||moving)repaint();
  }
  new ResizeObserver(refresh).observe(view);
  document.addEventListener('visibilitychange',()=>{last=0;repaint()});
  view.addEventListener('webglcontextrestored',refresh);
  nav.refresh();refresh();
  async function update(bytes,savedPose,top){
    const glb=await loadBytes(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
    const t=scene.action?.time||0;
    scene.show(glb);rig=bindPose(scene,glb,top);
    glb.scene.updateMatrixWorld(true);
    const bounds=new T.Box3();
    glb.scene.traverse(m=>{
      if(!m.isMesh||!m.material.visible)return;
      m.geometry.computeBoundingBox();
      bounds.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
    });
    const span=bounds.getSize(new T.Vector3());
    centre=bounds.getCenter(new T.Vector3()).y;
    base=Math.max(6.75,span.y*1.21);
    fitWidth=Math.max(5.15,span.x*1.23);
    const names=glb.animations.map(c=>c.name).sort((a,b)=>weight(a)-weight(b));
    if(!clip.children.length){
      clip.append(new Option('Rest pose',''));
      names.forEach(n=>clip.append(new Option(human(n),n)));
      clip.value=pose;
    }
    if(savedPose&&rig)applyPose(savedPose);
    else {
      if(custom){custom=framing=null;clip.querySelector('[value="posed"]')?.remove();pose=clip.value='Idle_Loop'}
      scene.clip(pose,t);
    }
    refresh();paint();
    view.dataset.joints=String(glb.scene.children.find(m=>m.skeleton)?.skeleton.bones.length||0);
    view.dataset.triangles=String(scene.renderer.info.render.triangles);
    view.dataset.motion=String(names.length);view.dataset.drawn='true';
  }
  function applyPose(next,measure=true){
    if(!rig)return;
    if(!custom||scene.action){
      setPlay(false);spin(false);scene.clip('');pose='';
      if(!clip.querySelector('[value="posed"]'))clip.append(new Option('My pose','posed'));
      clip.value='posed';
    }
    custom=next;const metrics=rig.place(next,measure||!framing);
    if(metrics)framing=metrics;
    repaint();
  }
  function tile(next,canvas){
    if(!rig||!custom||scene.action)return;
    const r=scene.renderer,ratio=r.getPixelRatio(),size=Math.min(canvas.width,view.width,view.height);
    const prior=scene.camera.aspect,shadow=r.shadowMap.autoUpdate;
    try{
      const f=rig.place(next);
      r.shadowMap.autoUpdate=false;
      r.setViewport(0,0,size/ratio,size/ratio);
      scene.camera.aspect=1;scene.camera.updateProjectionMatrix();
      scene.frame({yaw:-18,pitch:7,height:Math.max(f.height,f.width),centre:f.centre,ground:false});
      scene.render();
      const x=canvas.getContext('2d');
      x.clearRect(0,0,canvas.width,canvas.height);
      x.drawImage(view,0,view.height-size,size,size,0,0,canvas.width,canvas.height);
    }finally{
      r.shadowMap.autoUpdate=shadow;
      rig.place(custom);
      r.setViewport(0,0,view.width/ratio,view.height/ratio);
      scene.camera.aspect=prior;scene.camera.updateProjectionMatrix();paint();
    }
  }
  function capture(size=512){
    const out=canvas(size);
    scene.size(size,size,1);paint();
    out.getContext('2d').drawImage(view,0,0,size,size);
    refresh();return out;
  }
  return {scene,update,pose:applyPose,tile,get rig(){return rig},events(o){hooks=o},capture,nav,repaint,refresh,pause:()=>{spin(false);setPlay(false)}};
}

// A single extra WebGL context draws all 3D rack thumbnails, then releases each mesh.
let thumb,rack;
function thumbnail(d,map,kind){
  if(!thumb){thumb=sceneKit(canvas(212),{shadow:false});thumb.size(212,212)}
  const geom=new T.BufferGeometry();
  const attr=(key,arr,n)=>geom.setAttribute(key,new T.Float32BufferAttribute(arr,n));
  attr('position',d.p,3);attr('normal',d.n,3);attr('uv',d.uv,2);
  geom.setIndex(new T.Uint32BufferAttribute(d.idx,1));geom.computeBoundingBox();
  const tex=new T.CanvasTexture(map);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;
  const mat=new T.MeshStandardMaterial({map:tex,roughness:.9,side:T.DoubleSide});
  const mesh=new T.Mesh(geom,mat);
  if(kind==='wear')mesh.rotation.y=Math.PI;
  thumb.turn.add(mesh);
  const box=geom.boundingBox,span=box.getSize(new T.Vector3()),mid=box.getCenter(new T.Vector3());
  mesh.position.x=kind==='wear'?mid.x:-mid.x;mesh.position.z=kind==='wear'?mid.z:-mid.z;
  thumb.frame({yaw:-21,pitch:12,height:Math.max(span.x*1.21,span.y*1.28,span.z*1.12),centre:mid.y});
  thumb.render();
  const out=thumb.renderer.domElement.toDataURL('image/webp',.93);
  thumb.turn.remove(mesh);geom.dispose();mat.dispose();tex.dispose();
  return out;
}
export function front({shirt,pants},slot){
  const out=canvas(270),x=out.getContext('2d');
  x.imageSmoothingEnabled=false;
  const body=(c,dx,dy)=>x.drawImage(c,231,74,128,128,dx,dy,128,128);
  const limbs=(c,dx,dy,gap)=>{x.drawImage(c,217,355,64,128,dx,dy,64,128);x.drawImage(c,308,355,64,128,dx+64+gap,dy,64,128)};
  if(slot!=='shirt')body(pants,71,7);
  if(slot!=='pants'){
    const y=slot==='shirt'?71:7;
    body(shirt,71,y);limbs(shirt,7,y,128);
  }
  if(slot!=='shirt')limbs(pants,71,135,0);
  return out.toDataURL('image/webp',.94);
}
let flat;
async function flatPreview(d,slot){
  const n=d.id&&!starters.includes(d.id)?catalog.findIndex(p=>p.id===d.id):-1;
  // The ten Kimiland additions have no cells in the original preview sheet.
  if(n<0||d.kimilandTheme)return front(await classicPair(d),slot);
  if(flat?.slot!==slot){
    flat?.image?.close();
    const res=await fetch(new URL('../engines/classic-'+slot+'.webp',import.meta.url));
    if(!res.ok)return front(await classicPair(d),slot);
    flat={slot,image:await createImageBitmap(await res.blob())};
  }
  const c=canvas(192);
  c.getContext('2d').drawImage(flat.image,(n%12)*192,Math.floor(n/12)*192,192,192,0,0,192,192);
  return c.toDataURL('image/webp',.95);
}
export async function photo(kind,d,slot){
  if(kind==='classic')return flatPreview(d,slot);
  if(kind==='hair'){
    const h=hairShape(d,1,7);
    return thumbnail(h,h.picture,'hair');
  }
  if(kind==='face')return (d.illustrated?await portrait(d.illustrated,192):decal(d,192)).toDataURL('image/webp',.95);
  if(kind==='wear'){
    if(d.at!=null&&d.at>=0&&d.at<88){
      rack??=fetch(new URL('../engines/pieces.webp',import.meta.url)).then(r=>r.blob()).then(b=>createImageBitmap(b));
      const c=canvas(120);
      c.getContext('2d').drawImage(await rack,(d.at%16)*120,Math.floor(d.at/16)*120,120,120,0,0,120,120);
      return c.toDataURL('image/webp',.94);
    }
    const p=await piece(d,192);
    return thumbnail(new Model(p.model).geometry(0),await imageOf(p.tex.color),kind);
  }
}
