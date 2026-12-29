import * as T from '../character/stylized/vendor/three/build/three.module.js';
import {assemblies,scaled,makeLayout,rgb,isLit,trailPose,cylinder,metallic} from './layout.js';

import {wedgeGeometry} from './primitive.js';
const clamp=(n,l,h)=>Math.max(l,Math.min(h,n));
const defaults={az:-.76,el:.355,zoom:1};
const vector=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),mat=new T.Matrix4();
const axle=new T.Vector3(1,0,0);
function instance(mesh,index,x,y,z,w,h,d,angle=0,wedge=0){
  q.setFromAxisAngle(wedge===2?new T.Vector3(0,1,0):axle,wedge===2?Math.PI:angle);
  mesh.setMatrixAt(index,mat.compose(vector.set(x,y,z),q,s.set(w,h,d)));
}
// The page's own stage colour, however the style sheet spells it.
function stageTint(canvas){
  const ctx=Object.assign(document.createElement('canvas'),{width:1,height:1}).getContext('2d');
  ctx.fillStyle=getComputedStyle(canvas.closest('.mk-stage')||document.body).backgroundColor;ctx.fillRect(0,0,1,1);
  const [r,g,b]=ctx.getImageData(0,0,1,1).data;
  return new T.Color().setRGB(r/255,g/255,b/255,T.SRGBColorSpace);
}
export class Stage {
  constructor(canvas,mini=false) {
    this.canvas=canvas;this.mini=mini;
    this.orbit={...defaults};this.scene=new T.Scene();
    this.camera=new T.PerspectiveCamera(30,1,.15,240);
    const r=this.renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
    r.setClearColor(0,0);r.shadowMap.enabled=!mini;r.shadowMap.type=T.PCFSoftShadowMap;
    this.box=new T.BoxGeometry(1,1,1);this.wedge=wedgeGeometry();
    this.round=new T.CylinderGeometry(.5,.5,1,48).rotateZ(-Math.PI/2);
    this.materials=new Map();
    const key=new T.DirectionalLight(0xfff7ee,2.1);
    key.position.set(-10,19,-12);key.castShadow=!mini;
    Object.assign(key.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:.5,far:60});
    key.shadow.camera.updateProjectionMatrix();key.shadow.mapSize.set(1024,1024);
    key.shadow.normalBias=.035;key.shadow.bias=-.00015;
    const fill=new T.DirectionalLight(0xf0f5ff,1); fill.position.set(10,8,8);
    this.scene.add(key,fill,new T.HemisphereLight(0xffffff,0xc4cdde,1.79));
    this.key=key;
    const stageColor=mini?null:stageTint(canvas);
    if(!mini) {
      this.scene.background=stageColor;
      const ground=this.ground=new T.Mesh(new T.PlaneGeometry(2500,2500),
        new T.MeshStandardMaterial({color:stageColor.clone().multiplyScalar(.74),roughness:1}));
      ground.rotation.x=-Math.PI/2;ground.position.y=-.035;ground.receiveShadow=true;
      this.scene.add(ground);
      this.lamps=[-1,1].map(()=>{
        const light=new T.SpotLight(0xffffff,0,28,.49,.55,1.3);
        this.scene.add(light,light.target);return light;
      });
      this.glow=[-1,1].map(()=>{const light=new T.PointLight(0xffffff,0,8,1.45);this.scene.add(light);return light});
      this.boost=new T.InstancedMesh(this.box,new T.MeshBasicMaterial(),12);
      this.boost.frustumCulled=false;this.boost.visible=false;this.scene.add(this.boost);
      this.bind();
      this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(canvas);
    }
    this.resize();
  }
  resize(){
    if(this.dead)return;
    const {canvas,mini}=this;
    const w=mini?canvas.width:canvas.clientWidth,h=mini?canvas.height:canvas.clientHeight;
    if(w<2||h<2)return;
    const ratio=mini?1:Math.min(2,devicePixelRatio||1);
    if(this.w===w&&this.h===h&&this.ratio===ratio)return;
    this.w=w;this.h=h;this.ratio=ratio;
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w,h,false);
    this.camera.aspect=w/h;this.draw();
  }
  bind(){
    const el=this.canvas;
    this.events=new AbortController();
    const on=(event,fn)=>el.addEventListener(event,fn,{signal:this.events.signal,passive:false});
    const pts=new Map();
    const distance=()=>{const [a,b]=pts.values();return Math.hypot(a.x-b.x,a.y-b.y)};
    let last=0;
    on('pointerdown',e=>{
      if(e.button!==0)return;
      el.setPointerCapture(e.pointerId);
      pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
      if(pts.size===2)last=distance();
    });
    on('pointermove',e=>{
      const a=pts.get(e.pointerId);if(!a)return;
      const dx=e.clientX-a.x,dy=e.clientY-a.y;
      a.x=e.clientX;a.y=e.clientY;
      if(pts.size===1)this.turn(dx*.009,dy*.006);
      else if(pts.size===2){
        const d=distance();
        if(d>1&&last>1)this.zoom(d/last);
        last=d;
      }
    });
    for(const k of ['pointerup','pointercancel','lostpointercapture'])on(k,e=>pts.delete(e.pointerId));
    on('wheel',e=>{e.preventDefault();this.zoom(Math.exp(-clamp(e.deltaY,-140,140)*.00165))});
    on('keydown',e=>{
      const f={ArrowLeft:()=>this.turn(-.15,0),ArrowRight:()=>this.turn(.15,0),
        ArrowUp:()=>this.turn(0,.12),ArrowDown:()=>this.turn(0,-.12),
        '+':()=>this.zoom(1.1),'=':()=>this.zoom(1.1),'-':()=>this.zoom(.9),Home:()=>this.reset()}[e.key];
      if(f){e.preventDefault();f()}
    });
  }
  spin(a){
    if(matchMedia('(prefers-reduced-motion: reduce)').matches){this.turn(a,0);return}
    const from=this.orbit.az,start=performance.now(),id=this.spinning=(this.spinning||0)+1;
    const step=now=>{
      if(this.dead||id!==this.spinning)return;
      const t=Math.min(1,(now-start)/480);this.orbit.az=from+a*(1-(1-t)**3);this.ask();
      if(t<1)requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  reset(){this.spinning=0;this.orbit={...defaults};this.ask()}
  rear(){this.orbit={...this.orbit,az:Math.PI-.74,el:.29};this.ask()}
  turn(dx,dy){this.orbit.az+=dx;this.orbit.el=clamp(this.orbit.el+dy,.07,1.35);this.ask()}
  zoom(f){this.orbit.zoom=clamp(this.orbit.zoom*f,.57,2.3);this.ask()}
  ask(){
    if(!this.frame&&!this.dead)this.frame=requestAnimationFrame(()=>{this.frame=0;this.draw()});
  }
  getMaterial(id){
    if(!this.materials.has(id)){
      const m=new T.MeshStandardMaterial({roughness:id===9?.22:.71,
        metalness:metallic(id)?.32:0,transparent:id===9,opacity:id===9?.77:1,depthWrite:id!==9});
      this.materials.set(id,m);
    }
    return this.materials.get(id);
  }
  clear(){
    for(const entry of this.groups||[]){
      this.scene.remove(entry.group);
      for(const mesh of entry.group.children)mesh.dispose();
    }
    this.groups=[];
  }
  show(c,m){
    if(this.dead)return;
    const shapes=assemblies(c,m), layout=makeLayout(c,m);
    this.design=c;this.layout=layout;
    if(m!==this.model){
      this.clear();
      this.model=m;
      for(const shape of shapes) {
        const group=new T.Group(),bins=new Map();
        this.scene.add(group);
        for(const row of shape.rows){
          const key=row[6]+(row[8]?100:0);if(!bins.has(key))bins.set(key,[]);
          bins.get(key).push(row);
        }
        for(const [key,rows]of bins){
          const id=key%100;
          const mesh=new T.InstancedMesh(key>=100?this.wedge:cylinder(id)?this.round:this.box,this.getMaterial(id),rows.length);
          mesh.castShadow=!this.mini;mesh.receiveShadow=!this.mini;
          rows.forEach((r,i)=>instance(mesh,i,...scaled(r),r[7],r[8]));
          mesh.instanceMatrix.needsUpdate=true;group.add(mesh);
        }
        this.groups.push({id:shape.id,group});
      }
    }
    this.groups.forEach(({group},i)=>group.position.set(...shapes[i].p));
    for(const [id,material] of this.materials){
      material.color.setHex(rgb(c,id));
      material.emissive.setHex(isLit(id,c)?rgb(c,id):0);
      material.emissiveIntensity=id===11?.32:Math.min(.7,c.beam*.21);
    }
    if(!this.mini){
      this.lamps.forEach((lamp,i)=>{
        lamp.position.set(...layout.head[i]);lamp.target.position.copy(lamp.position).add(vector.set(0,-2.5,-10));
        lamp.color.set(c.paint[6]);lamp.intensity=c.headlights?c.beam*5:0;
        const point=this.glow[i];
        point.position.set((i?1:-1)*(layout.w-.55),Math.max(.5,layout.glow[1]),0);
        point.intensity=c.underglow?c.glow*5:0;point.color.set(c.glowColor);
      });
      this.boost.material.color.set(c.boostColor);
      if(!c.nitro)this.previewBoost(false);
    }
    this.draw();
  }
  previewBoost(flag) {
    if(!this.boost)return;
    this.boost.visible=!!(flag&&this.design?.nitro);
    if(this.boost.visible&&!this.animating) {
      this.animating=true;const start=performance.now();
      const tick=now=>{
        if(this.dead)return;
        const t=(now-start)/1000;
        if(t>=this.design.duration||!this.boost.visible) {
          this.animating=false;this.boost.visible=false;this.draw();this.onEnd?.();return;
        }
        for(let i=0;i<12;i++){
          const p=trailPose(this.design,i,t),nozzle=this.layout.nozzles[i%2];
          instance(this.boost,i,...p.offset.map((x,j)=>x+nozzle[j]),...p.size);
        }
        this.boost.instanceMatrix.needsUpdate=true;
        this.draw();this.fx=requestAnimationFrame(tick);
      };
      this.fx=requestAnimationFrame(tick);
    }
    this.ask();
  }
  draw(){
    if(!this.model||this.dead)return;
    const {camera:cam,orbit:o}=this, {az,el,zoom}=o;
    const factor=Math.max(1,this.layout.l/10.8,this.layout.top/8.7);
    // the buttons take a strip at the top and the bottom of the big picture
    const bars=this.mini?[0,0]:this.w<520?[48,78]:[56,122],room=Math.max(.3,(this.h-bars[0]-bars[1])/this.h);
    const fit=Math.max((this.mini?10.7:8.4)/room,(this.mini?14.4:14.6)/cam.aspect)*factor;
    const distance=fit/Math.tan(cam.fov*Math.PI/360)/zoom;
    const cy=this.mini?this.layout.top*.34:2.85;
    cam.position.set(distance*Math.cos(el)*Math.sin(az),cy+distance*Math.sin(el),-distance*Math.cos(el)*Math.cos(az));
    cam.lookAt(0,cy,0);
    if(this.focus){const f=this.focus;cam.position.x+=f[0];cam.position.y+=f[1]-cy;cam.position.z+=f[2]}
    if(!this.mini)cam.setViewOffset(this.w,this.h,0,(bars[1]-bars[0])/2,this.w,this.h);
    cam.updateProjectionMatrix();
    this.renderer.render(this.scene,cam);
  }
  dispose(){
    this.dead=true;cancelAnimationFrame(this.frame);cancelAnimationFrame(this.fx);
    this.events?.abort();this.observer?.disconnect();this.clear();
    for(const m of this.materials.values())m.dispose();
    this.ground?.geometry.dispose();this.ground?.material.dispose();
    this.boost?.dispose();this.boost?.material.dispose();this.box.dispose();this.round.dispose();this.wedge.dispose();
    this.key.shadow.dispose();this.renderer.dispose();
  }
}
// A single small, shared WebGL context paints actual instanced model geometry.
// The resulting canvas is runtime-only, with no saved or fetched thumbnails.
export function thumbnails(w=300,h=186) {
  const buffer=document.createElement('canvas');
  buffer.width=w;buffer.height=h;
  const stage=new Stage(buffer,true);
  return {
    draw(c,m,target,look) {
      stage.orbit=look?{az:look.az,el:look.el,zoom:look.zoom}:{...defaults};
      const wheel=look?.wheel&&makeLayout(c,m).axles[0].p;stage.focus=wheel||null;
      stage.show(c,m);
      target.width=w;target.height=h;
      target.getContext('2d').drawImage(buffer,0,0);
    },
    dispose(){stage.dispose()}
  };
}
