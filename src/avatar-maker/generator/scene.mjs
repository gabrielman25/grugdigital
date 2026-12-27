import * as T from '../engines/tools.mjs';
import { GLTFLoader } from '../engines/tools.mjs';
export {T};
export const loadBytes=(data)=>new GLTFLoader().parseAsync(data,'');
export function sceneKit(canvas,{exporting=false,shadow=true}={}) {
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:exporting,powerPreference:'high-performance'});
  renderer.outputColorSpace=T.SRGBColorSpace;
  renderer.shadowMap.enabled=shadow;
  renderer.shadowMap.type=T.PCFSoftShadowMap;
  renderer.setClearColor(0,0);
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(23,1,.12,160);
  const sky=new T.HemisphereLight(0xfffcf7,0xe7e4e6,1.83);
  scene.add(sky);
  function sun(x,y,z,c,p) {
    const o=new T.DirectionalLight(c,p);o.position.set(x,y,z);scene.add(o);return o;
  }
  const key=sun(-4,10,7,0xfffcf8,2.06);
  key.castShadow=shadow;
  key.shadow.mapSize.set(exporting?2048:1024,exporting?2048:1024);
  key.shadow.bias=-.0005;key.shadow.normalBias=.018;
  Object.assign(key.shadow.camera,{left:-5,right:5,top:5,bottom:-5,near:.5,far:26});key.shadow.camera.updateProjectionMatrix();
  sun(9,3,6,0xf3f6ff,.88);
  sun(1,5,-7,0xfff8ec,1.32);
  const floor=new T.Mesh(new T.PlaneGeometry(70,70),new T.ShadowMaterial({color:0x33251c,opacity:.17}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-3.02;floor.receiveShadow=true;floor.visible=shadow;scene.add(floor);
  const turn=new T.Group();scene.add(turn);
  let active,mixer,action,wrap;
  const drop=()=>{
    if(!active)return;
    mixer.stopAllAction();mixer.uncacheRoot(active.scene);
    turn.remove(active.scene);
    const done=new Set();
    active.scene.traverse(m=>{
      if(!m.isMesh)return;
      m.geometry.dispose();
      for(const mat of [m.material].flat()){
        for (const t of Object.values(mat))if(t&&t.isTexture&&!done.has(t)){done.add(t);t.image?.close?.();t.dispose()}
        mat.dispose();
      }
      if(m.skeleton&&!done.has(m.skeleton)){done.add(m.skeleton);m.skeleton.dispose()}
    });
    active=null;mixer=null;action=null;
  };
  function show(glb) {
    drop();active=glb;
    glb.scene.traverse(m=>{
      if(!m.isMesh)return;
      m.castShadow=!m.name.includes('HumanoidRootPart');m.receiveShadow=false;
      m.frustumCulled=false;
      if(m.name.includes('HumanoidRootPart'))m.material.visible=false;
      if(m.material.map)m.material.map.anisotropy=4;
    });
    turn.add(glb.scene);mixer=new T.AnimationMixer(glb.scene);
  }
  function clip(name,t=0){
    if(!active)return;
    mixer.stopAllAction();
    const anim=active.animations.find(k=>k.name===name);
    action=anim?mixer.clipAction(anim).reset().play():null;
    mixer.setTime(t);
  }
  function clothes(on=true) {
    active?.scene.traverse(m=>{if (m.isMesh&&/^(Outfit_|Wear)/.test(m.name))m.visible=on});
  }
  function frame({yaw=-21,pitch=10,height=6.98,centre=-.22,x=0,ground=true}={}) {
    turn.rotation.y=Math.PI;
    const dist=height*.5/Math.tan(camera.fov*Math.PI/360),a=pitch*Math.PI/180;
    const p=-yaw*Math.PI/180,cs=Math.cos(p),sn=Math.sin(p),z=dist*Math.cos(a);
    camera.position.set(x*cs+z*sn,centre+dist*Math.sin(a),z*cs-x*sn);
    camera.lookAt(x*cs,centre,-x*sn);
    floor.visible=shadow&&ground;
  }
  function size(w,h,scale=1){
    renderer.setPixelRatio(scale);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  function render(){renderer.render(scene,camera)}
  const step=dt=>mixer?.update(dt);
  return {renderer,scene,camera,turn,floor,show,drop,clip,frame,size,render,step,clothes,get mixer(){return mixer},get active(){return active},get action(){return action}};
}
