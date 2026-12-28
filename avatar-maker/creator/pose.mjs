// Grug Pose Maker build 21734084, adapted to the editable Avatar Maker rig.
// The original twelve pose angles, signs and limits are defined in +Z-front
// space. No secondary model or screenshot atlas is loaded.
import { T } from './scene.mjs';
const rad=Math.PI/180, V=(...args)=>new T.Vector3(...args);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const JOINTS = {
  body:  { name: 'Body',        s: [['Lean', 'x', 1, 180], ['Turn', 'y', 1, 180], ['Tilt', 'z', 1, 180]] },
  waist: { name: 'Waist',       s: [['Lean', 'x', 1, 80], ['Turn', 'y', 1, 80], ['Tilt', 'z', 1, 60]], r15: 1 },
  neck:  { name: 'Head',        s: [['Nod', 'x', 1, 70], ['Turn', 'y', 1, 90], ['Tilt', 'z', 1, 60]] },
  armR:  { name: 'Right arm',   s: [['Swing', 'x', -1, 180], ['Raise', 'z', -1, 180], ['Twist', 'y', 1, 180]] },
  armL:  { name: 'Left arm',    s: [['Swing', 'x', -1, 180], ['Raise', 'z', 1, 180], ['Twist', 'y', 1, 180]] },
  elbR:  { name: 'Right elbow', s: [['Bend', 'x', -1, 150, 0]], r15: 1 },
  elbL:  { name: 'Left elbow',  s: [['Bend', 'x', -1, 150, 0]], r15: 1 },
  legR:  { name: 'Right leg',   s: [['Swing', 'x', -1, 150], ['Raise', 'z', -1, 120], ['Twist', 'y', 1, 90]] },
  legL:  { name: 'Left leg',    s: [['Swing', 'x', -1, 150], ['Raise', 'z', 1, 120], ['Twist', 'y', 1, 90]] },
  kneR:  { name: 'Right knee',  s: [['Bend', 'x', 1, 150, 0]], r15: 1 },
  kneL:  { name: 'Left knee',   s: [['Bend', 'x', 1, 150, 0]], r15: 1 }
};
const IDS = Object.keys(JOINTS);

/* ---------- presets: degrees [x, y, z]; lift = studs off the floor ---------- */
export const POSES = [
  ['Wave', 'yellow', { armR: [0, 0, -148], elbR: [-28, 0, 0], armL: [8, 0, 10], neck: [0, -8, -8], legL: [0, 0, 5], legR: [0, 0, -5] }],
  ['Hero', 'purple', { armR: [22, 0, -42], elbR: [-88, 0, 0], armL: [22, 0, 42], elbL: [-88, 0, 0], armTwist: 1, neck: [-8, 14, 0], legL: [0, 0, 12], legR: [0, 0, -12] }],
  ['Run', 'orange', { body: [14, 0, 0], armR: [-62, 0, -6], elbR: [-85, 0, 0], armL: [55, 0, 6], elbL: [-75, 0, 0], legR: [42, 0, 0], kneR: [62, 0, 0], legL: [-72, 0, 0], kneL: [58, 0, 0], neck: [-10, 0, 0], lift: .25 }],
  ['Jump', 'blue', { armR: [-10, 0, -152], armL: [-10, 0, 152], elbR: [-18, 0, 0], elbL: [-18, 0, 0], legR: [-38, 0, -14], kneR: [92, 0, 0], legL: [12, 0, 14], kneL: [58, 0, 0], neck: [-14, 0, 0], lift: 1 }],
  ['Sit', 'green', { legR: [-90, 0, -8], legL: [-90, 0, 8], kneR: [12, 0, 0], kneL: [28, 0, 0], armR: [34, 0, -14], armL: [34, 0, 14], waist: [-8, 0, 0], neck: [4, 12, 6] }],
  ['Point', 'teal', { armR: [0, 0, -96], armL: [20, -70, 40], elbL: [-86, 0, 0], waist: [0, 0, 4], neck: [0, -38, 0], legL: [-10, 0, 8], legR: [12, 0, -8] }],
  ['Dab', 'pink', { armL: [-20, 0, 112], armR: [-118, 0, 48], elbR: [-62, 0, 0], neck: [32, -34, -10], waist: [6, -8, -8], legR: [0, 0, -14], legL: [0, 0, 14] }],
  ['Flex', 'orange', { armR: [0, 0, -92], armL: [0, 0, 92], elbR: [-112, 0, 0], elbL: [-112, 0, 0], armUp: 1, neck: [-6, -14, 0], legR: [0, 0, -10], legL: [0, 0, 10] }],
  ['Fight', 'ink', { body: [6, 34, 0], armR: [-62, 0, 12], elbR: [-104, 0, 0], armL: [-84, 0, -6], elbL: [-62, 0, 0], legR: [28, 0, -10], kneR: [26, 0, 0], legL: [-30, 0, 8], kneL: [30, 0, 0], neck: [4, -28, 0] }],
  ['Zombie', 'green', { armR: [-92, 0, 4], armL: [-80, 0, -4], elbL: [-8, 0, 0], neck: [10, 0, 22], waist: [10, 0, -6], legR: [16, 0, 0], legL: [-16, 0, 0] }],
  ['Fly', 'blue', { body: [52, 0, 0], armR: [-172, 0, -8], armL: [30, 0, 22], neck: [-44, 0, 0], legR: [6, 0, -4], legL: [16, 0, 4], kneL: [26, 0, 0], lift: 1.4 }],
  ['Stand', 'lime', { armR: [0, 0, -5], armL: [0, 0, 5] }]
];
// two arm shapes read better with the upper arm twisted so the elbow hinge faces the right way
for (const p of POSES) {
  if (p[2].armTwist) { p[2].armR[1] = 78; p[2].armL[1] = -78; delete p[2].armTwist; }
  if (p[2].armUp) { p[2].armR[1] = -90; p[2].armL[1] = 90; delete p[2].armUp; }
}
const poseFrom = o => { const r = { lift: o.lift || 0 }; for (const id of IDS) r[id] = [...(o[id] || [0, 0, 0])]; return r; };
const $=id=>document.getElementById(id);
const keys='xyz';
const jointMap={
  R6:{body:'Torso',neck:'Head',armR:'RightArm',armL:'LeftArm',legR:'RightLeg',legL:'LeftLeg'},
  R15:{body:'LowerTorso',waist:'UpperTorso',neck:'Head',armR:'RightUpperArm',armL:'LeftUpperArm',elbR:'RightLowerArm',elbL:'LeftLowerArm',legR:'RightUpperLeg',legL:'LeftUpperLeg',kneR:'RightLowerLeg',kneL:'LeftLowerLeg'}
};
export function checkedPose(p){
  if(!p||!Number.isFinite(p.lift)||p.lift<0||p.lift>3)return;
  for (const id of IDS)if(!Array.isArray(p[id])||p[id].length!==3||
    p[id].some(v=>!Number.isFinite(v)||Math.abs(v)>180))return;
  const out=poseFrom(p);
  if(POSES.some(([n])=>n===p.name))out.name=p.name;
  return out;
}
export function preset(index){return {...poseFrom(POSES[index][2]),name:POSES[index][0]}}
function mirror(p){
  const out={lift:p.lift};
  for(const id of IDS){
    const other=id.replace(/[RL]$/,s=>s==='R'?'L':'R');
    const [x,y,z]=p[other];out[id]=[x,-y,-z];
  }
  return out;
}
// Angles are applied to the existing skinned meshes. The hair, accessories,
// fitted pieces and head remain weighted to the exact same animation skeleton.
export function bindPose(scene,glb,top){
  const root=glb.scene,all=new Map(),meshes=[],rest=[];
  root.traverse(o=>{
    if(o.isBone){
      all.set((o.userData.name||o.name).replace(/[ _]/g,''),o);
      rest.push([o,o.position.clone(),o.quaternion.clone()]);
    }
    if(o.isSkinnedMesh && o.material.visible)meshes.push(o);
  });
  const rig=all.has('UpperTorso')?'R15':'R6';
  const bones=Object.fromEntries(Object.entries(jointMap[rig]).map(([id,name])=>[id,all.get(name)]));
  if(Object.values(bones).some(b=>!b))return null;
  const home=root.position.clone(),box=new T.Box3(),pt=V();
  const skeletons=new Set(meshes.map(m=>m.skeleton));
  // Three may have cached this frame while the shadow pass was off. Send
  // the new bone matrices before each sub-viewport render, too.
  function upload(){for(const skel of skeletons)skel.update()}
  // The native sleeve blends across the shoulder, whereas the block beneath
  // it turns rigidly. Continue the creator's concealed underlay inset for
  // extreme poses only. Keep the hand, exposed arm and garment itself intact.
  const liners=[];
  if(top)for(const m of meshes){
    const limb=/^Body_(Right|Left)Arm$/.exec(m.userData.name||m.name);
    if(!limb)continue;
    const a=m.geometry.getAttribute('position'),base=a.array.slice(),inset=base.slice();
    const c=limb[1]==='Right'?1.5:-1.5;
    const edge=['TShirt','Polo'].includes(top.name)?.18:-.74;
    for(let i=0;i<base.length;i+=3){
      const f=clamp((base[i+1]-edge+.03)/.115,0,1);
      inset[i]=c+(base[i]-c)*(1-.64*f)+Math.sign(c)*f*.095;
      inset[i+2]=base[i+2]*(1-.56*f);
    }
    liners.push({a,base,inset});
  }
  let tucked=false;
  function clear(covered=false){
    if(covered!==tucked){
      tucked=covered;
      for(const {a,base,inset} of liners){a.array.set(covered?inset:base);a.needsUpdate=true}
    }
    for(const [b,v,q] of rest){b.position.copy(v);b.quaternion.copy(q)}
    root.position.copy(home);root.updateMatrixWorld(true);
  }
  function bounds(){
    root.updateMatrixWorld(true);
    box.makeEmpty();
    for (const mesh of meshes){
      if(!mesh.visible)continue;
      const count=mesh.geometry.attributes.position.count;
      for(let i=0;i<count;i++)box.expandByPoint(mesh.getVertexPosition(i,pt).applyMatrix4(mesh.matrixWorld));
    }
    return box;
  }
  function place(pose,measure=true){
    const y=root.position.y;
    clear(true);
    for(const [id,b] of Object.entries(bones)){
      const [x,y,z]=pose[id];
      b.rotation.set(-x*rad,y*rad,-z*rad,'XZY');
      // Compensate for the inner shoulder and R6 outer hip pivot. Keep
      // all bind matrices, painted vertices and proportions unchanged.
      if((rig==='R6'&&/^(arm|leg)/.test(id))||(rig==='R15'&&id.startsWith('arm'))){
        const pivot=V((id.endsWith('R')?1:-1)*(id.startsWith('arm')?.5:-.5),rig==='R15'?-.21:0,0);
        b.position.add(pivot).sub(pivot.applyQuaternion(b.quaternion));
      }
    }
    if(!measure){root.position.y=y;root.updateMatrixWorld(true);upload();return}
    const box=bounds(),min=box.min,max=box.max;
    const offset=-3-min.y+pose.lift;
    root.position.y+=offset;root.updateMatrixWorld(true);upload();
    const height=max.y-min.y, radius=Math.max(Math.abs(min.x),Math.abs(max.x),Math.abs(min.z),Math.abs(max.z));
    return {centre:(min.y+max.y)/2+offset-.22*pose.lift,
      height:Math.max(6.78,(height+.45*pose.lift)*1.22),width:Math.max(5.25,radius*2.38)};
  }
  function anchor(key) {
    const b=bones[key],sign=key.endsWith('R')?1:-1;
    if(key==='neck')return b.localToWorld(V(0,1.03,-.35));
    if(key==='body')return b.localToWorld(V(0,rig==='R15'?-.05:-.42,-.52));
    if(key==='waist')return b.localToWorld(V(0,1.04,-.53));
    if(rig==='R6'){
      const arm=key.startsWith('arm');
      return b.localToWorld(V(sign*(arm?.5:-.5),arm?-1.13:-1.62,-.42));
    }
    if(key.startsWith('elb')||key.startsWith('kne')){
      const hand=all.get((sign===1?'Right':'Left')+(key.startsWith('elb')?'Hand':'Foot'));
      return hand.localToWorld(V(0,-.05,-.38));
    }
    const end=bones[(key.startsWith('arm')?'elb':'kne')+key.slice(-1)];
    return b.localToWorld(end.position.clone().multiplyScalar(.72).add(V(0,0,-.4)));
  }
  function angles(p,id){
    const b=bones[id];p[id]=[-b.rotation.x/rad,b.rotation.y/rad,-b.rotation.z/rad].map(v=>Math.round(v*10)/10);
  }
  // Aim at the dragged point in a camera-facing plane, so a horizontal drag
  // follows the viewer's left/right even after orbiting around behind the model.
  function drag(start,key,dx,dy,h){
    const p=poseFrom(start),cam=scene.camera;
    place(start,false);
    const from=anchor(key),distance=-from.clone().applyMatrix4(cam.matrixWorldInverse).z;
    const delta=V(dx,-dy,0).multiplyScalar(distance*2*Math.tan(cam.fov*rad/2)/h).applyQuaternion(cam.quaternion);
    if(key==='neck'||key==='body'||key==='waist'){
      p[key][1]=clamp(start[key][1]+dx/h*260,key==='body'?-180:-85,key==='body'?180:85);
      p[key][0]=clamp(start[key][0]+dy/h*230,-70,70);
    }else if(key.startsWith('elb')||key.startsWith('kne')){
      const dir=key.startsWith('elb')?-1:1;
      p[key][0]=dir*clamp(start[key][0]*dir+(dx-dy)/h*280,0,150);
    }else{
      const b=bones[key];
      const pivot=rig==='R6'||key.startsWith('arm')?b.localToWorld(V((key.endsWith('R')?1:-1)*(key.startsWith('arm')?.5:-.5),rig==='R15'?-.21:0,0)):b.getWorldPosition(V());
      const a=from.sub(pivot),d=a.clone().add(delta);
      if(d.length()>.04){
        const q=b.getWorldQuaternion(new T.Quaternion());
        const turn=new T.Quaternion().setFromUnitVectors(a.normalize(),d.normalize());
        b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(turn.multiply(q)));
        angles(p,key);
      }
    }
    return p;
  }
  return {place,clear,rig,anchor,drag,bones};
}

export function controls({view,read,edit,commit,photo}){
  const host=$('mkPose'),points=document.createElement('div');
  points.id='mkPoints';points.hidden=true;$('mkArea').append(points);
  let selection='armR',mode='presets',run=0,session,visible=false,lastModel,sliding=false,size='1536';
  const current=()=>read().pose||poseFrom({});
  const chosen=()=>current().name||'Custom pose';
  const on=(b,v)=>b.setAttribute('aria-pressed',String(v));
  const btn=(key,title)=>'<button type="button" class="mk-button" id="mp'+key+'">'+title+'</button>';
  const available=()=>Object.keys(jointMap[read().rig]);
  function sync(){
    if(!visible)return;
    const p=current();
    host.querySelectorAll('[data-preset]').forEach(b=>on(b,POSES[+b.dataset.preset][0]===p.name));
    points.querySelectorAll('[data-joint]').forEach(b=>on(b,b.dataset.joint===selection));
    $('mpName').textContent=chosen();
    if(mode==='joints')for(const el of host.querySelectorAll('input[type=range]')){
      const val=el.dataset.axis==='lift'?Math.round(p.lift*10):Math.round(p[selection][+el.dataset.axis]*Number(el.dataset.sign));
      el.value=val;el.nextElementSibling.value=el.dataset.axis==='lift'?(val/10).toFixed(1):val+'°';
    }
  }
  function change(value,first=true,done=true){
    if(!visible||!edit())return;
    commit(value,first);view.pose(value,done);sync();
  }
  function project(){
    if(!visible||mode!=='joints'||!view.rig||view.rig.rig!==read().rig)return;
    const cam=view.scene.camera;
    for(const b of points.children){
      const v=view.rig.anchor(b.dataset.joint).project(cam);
      b.style.left=(50+v.x*50)+'%';b.style.top=(50-v.y*50)+'%';
      b.hidden=Math.abs(v.x)>1||Math.abs(v.y)>1||Math.abs(v.z)>1;
    }
  }
  function sliders(){
    if(!available().includes(selection))selection='armR';
    const rows=JOINTS[selection].s.map(([label,key,sign,hi,lo=-hi])=>
      '<label class="mk-range"><span>'+label+'</span><input type="range" min="'+lo+'" max="'+hi+'" data-sign="'+sign+'" data-axis="'+keys.indexOf(key)+'"><output></output></label>');
    if(selection==='body')rows.push('<label class="mk-range"><span>Lift</span><input type="range" min="0" max="30" data-axis="lift"><output></output></label>');
    $('mpJoint').value=selection;
    $('mpAngles').innerHTML=rows.join('');sliding=false;sync();
  }
  function adjust(){
    const names=available();
    host.innerHTML='<div class="mp-joint-row"><label>Joint<select id="mpJoint">'+names.map(k=>'<option value="'+k+'">'+JOINTS[k].name+'</option>').join('')+
      '</select></label>'+btn('Neutral','Reset joint')+'</div><div id="mpAngles"></div>'+
      '<p class="mk-fine">Drag a dot to move a joint. Drag the background to orbit. Use the sliders for finer control.'+
      (read().rig==='R6'?' Switch to R15 to bend elbows, knees and the waist.':'')+'</p>';
    $('mpJoint').onchange=e=>{selection=e.target.value;sliders()};
    $('mpAngles').oninput=e=>{
      const i=e.target,v=poseFrom(current());
      if(i.dataset.axis==='lift')v.lift=Number(i.value)/10;
      else v[selection][+i.dataset.axis]=Number(i.value)*Number(i.dataset.sign);
      change(v,!sliding,false);sliding=true;
    };
    $('mpAngles').onchange=()=>{if(sliding)change(current(),false);sliding=false};
    $('mpNeutral').onclick=()=>{const p=poseFrom(current());p[selection]=[0,0,0];if(selection==='body')p.lift=0;change(p)};
    points.innerHTML=names.map(id=>'<button type="button" data-joint="'+id+'" title="'+JOINTS[id].name+'" aria-label="Move '+JOINTS[id].name.toLowerCase()+'"></button>').join('');
    points.hidden=false;sliders();view.repaint();
  }
  points.onpointerdown=e=>{
    const b=e.target.closest('button');if(!b||e.button!==0||session||!edit()||!view.rig||view.rig.rig!==read().rig)return;
    e.preventDefault();e.stopPropagation();view.pause();
    const key=b.dataset.joint;
    selection=key;sliders();
    b.setPointerCapture(e.pointerId);
    session={key,id:e.pointerId,x:e.clientX,y:e.clientY,at:current(),model:view.rig,changed:false};
  };
  points.onpointermove=e=>{
    const s=session;if(!s||s.id!==e.pointerId||s.model!==view.rig||!visible)return;
    const dx=e.clientX-s.x,dy=e.clientY-s.y;
    if(!s.changed&&Math.abs(dx)+Math.abs(dy)<2)return;
    const a=$('mkArea');
    change(view.rig.drag(s.at,s.key,dx,dy,a.clientHeight),!s.changed,false);
    s.changed=true;
  };
  points.onpointerup=points.onpointercancel=points.onlostpointercapture=e=>{
    if(!session||e.pointerId!==session.id)return;
    if(session.changed&&session.model===view.rig)change(current(),false);
    session=null;
  };
  points.onclick=e=>{
    const key=e.target.dataset.joint;if(!key||!visible)return;
    selection=key;sliders();if(!e.detail)$('mpAngles').querySelector('input').focus();
  };
  function cards(){
    const id=++run,active=view.rig;
    if(!visible||mode!=='presets'||!active||active.rig!==read().rig)return;
    const tiles=Array.from(host.querySelectorAll('[data-preset]'));
    if(lastModel!==active)tiles.forEach(b=>delete b.dataset.ready);
    // Render only while the user can see the panel. Reuse the actual live
    // mesh and renderer, then restore the main view in the same frame.
    let i=0;
    function next(){
      if(run!==id||view.rig!==active||!visible||document.hidden||!host.offsetWidth||mode!=='presets')return;
      if(i>=tiles.length)return;
      const b=tiles[i],index=+b.dataset.preset;
      if(!b.isConnected)return;
      if($('mkScene').getAttribute('aria-busy')==='true'||view.scene.action){
        if(!view.scene.action)setTimeout(next,120);
        return;
      }
      view.tile(preset(index),b.querySelector('canvas'));
      b.dataset.ready='true';
      i++;if(i<tiles.length)requestAnimationFrame(next);
    }
    lastModel=active;requestAnimationFrame(next);
  }
  function show(which){
    mode=which;run++;session=null;points.hidden=true;
    on($('mpPresets'),which==='presets');on($('mpAdjust'),which==='joints');
    host.scrollTop=0;
    if(mode==='joints')adjust();
    else{
      host.innerHTML='<div id="mpCards">'+POSES.map(([name,tone],i)=>
        '<button type="button" data-preset="'+i+'" class="mk-card" style="--mp-tint:var(--g-'+tone+',var(--am-acc))"><div class="mk-tile"><canvas width="180" height="180" aria-hidden="true"></canvas><i class="mk-check"></i></div><span>'+name+'</span></button>').join('')+
        '</div><p class="mk-fine">Choose a pose, then use Joints to adjust it. PNG pictures include your pose. Animated models keep their original motions.</p>';
      host.querySelectorAll('[data-preset]').forEach(b=>b.onclick=()=>{
        const restart=!!view.scene.action;change(preset(+b.dataset.preset));
        if(restart)cards();
      });
      cards();
    }
    sync();
  }
  function hide(){
    visible=false;run++;points.hidden=true;host.hidden=true;session=null;
  }
  function open(){
    visible=true;host.hidden=false;
    $('mkBar').innerHTML='<div class="mk-switch" role="group" aria-label="Pose tools"><button id="mpPresets">Presets</button><button id="mpAdjust">Joints</button></div>'+btn('Mirror','Mirror')+btn('Reset','Reset');
    $('mkSelection').innerHTML='<strong id="mpName"></strong><small>Transparent PNG</small>';
    $('mkTools').innerHTML='<select id="mpSize" aria-label="Square PNG size"><option>512</option><option>1080</option><option selected>1536</option><option>2160</option></select>'+btn('Save','Save PNG');
    const demo=window.PWA_ENV?.demo;
    $('mpSize').value=size;$('mpSize').onchange=e=>size=e.target.value;
    if(demo){
      $('mpSave').textContent='Install to save';
      $('mpSave').title='Open the Avatar Maker installation page in a new tab';
      $('mpSave').setAttribute('aria-label','Install Avatar Maker to save a transparent PNG. Opens a new tab.');
      $('mpSize').hidden=true;
    }
    $('mpPresets').onclick=()=>show('presets');$('mpAdjust').onclick=()=>show('joints');
    $('mpMirror').onclick=()=>change(mirror(current()));
    $('mpReset').onclick=()=>change(preset(11));
    $('mpSave').onclick=()=>demo?window.open('./index.html','_blank','noopener,noreferrer'):photo(Number(size));
    if(view.rig&&view.rig.rig===read().rig)change(read().pose||preset(0),false);
    show(mode);
  }
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)cards()});
  return {open,hide,project,sync,refresh(){if(!visible)return;if(mode==='presets'&&lastModel!==view.rig)cards();if(mode==='joints')adjust();sync()}};
}
