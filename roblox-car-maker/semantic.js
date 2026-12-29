// Experimental native-panel assembly. Same exact source recipe, profile,
// wheel rows, world scale, and native mechanics. No meshes or asset uploads.
// This deliberately replaces the small coachwork voxel steps with larger
// panels. Baseline remains available and no production source is modified.
import {bodies,readRecipe,UNIT} from './recipe.js';
import {resolveSeams} from './seams.js';
const PAINT=1,TRIM=2,STRIPE=3,TINT=4,TIRE=5,RIM=6,GLASS=9,HEAD=10,TAIL=11,ALLOY=12;
const limits=r=>r.slice(0,3).map((v,i)=>[v-r[i+3]/2,v+r[i+3]/2]);
function bound(rows) {
  if(!rows.length)return null;
  const lims=rows.map(limits);
  return [0,1,2].map(i=>[Math.min(...lims.map(l=>l[i][0])),Math.max(...lims.map(l=>l[i][1]))]);
}
export function panelize(recipe,source) {
  const c=readRecipe(recipe), b=bodies[c.kind], {length,width,nose,belt,roof,start,a,b:back,end,axle,r,taper}=b;
  const w=width/2,l=length/2, base=source.body.base, truck=['pickup','flatbed'].includes(c.kind),flatbed=c.kind==='flatbed',van=c.kind==='van',roadster=c.kind==='roadster',buggy=c.kind==='buggy',open=roadster||buggy,boxy=truck||['suv','van'].includes(c.kind),sport=['sport','roadster','buggy'].includes(c.kind),classic=c.kind==='classic', rows=[];
  const add=(x,y,z,W,H,D,id,angle=0,wedge=false)=>{if(W>.01&&H>.01&&D>.01)rows.push([x,y,z,W,H,D,id,angle,wedge||0]);};
  const box=(x0,x1,y0,y1,z0,z1,id)=>add((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,id);
  const side=(s,x0,x1,...v)=>box(s>0?x0:-x1,s>0?x1:-x0,...v);
  const wedge=(x0,x1,y0,y1,z0,z1,id,reverse=false)=>add((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,z1-z0,id,0,reverse?2:1);
  // Same native profile and axles. Low central spine, open cabin, independent
  // exterior panels around wheel wells. Front/rear deck and fender roof
  // material bands are native cuboids, not collections of sampled voxels.
  const axisY=r-c.ride, tireR=source.radius, upperAxis=axisY+c.travel/UNIT;
  const hw=source.wheel.width/2, yaw=Math.min(c.steer*Math.PI/180,Math.atan2(tireR,hw));
  const sweepX=hw*Math.cos(yaw)+tireR*Math.sin(yaw);
  const clearX=w-hw+1-sweepX-.45;
  const cut=Math.hypot(tireR,hw)+1.35, archTop=Math.ceil(upperAxis+tireR+1.4), inner=Math.min(w-8,clearX), low=base+1, doorTop=belt+.5;
  const neutralTop=Math.ceil(axisY+tireR+1.4);
  const frontDeck=Math.max(nose-.5,neutralTop+.7), rearDeck=truck?(flatbed?archTop+1.5:belt-.3):Math.max(belt-.5,neutralTop+.7);
  box(-inner,inner,base,low,-l+1,l-1,TRIM);
  box(-inner,inner,low,frontDeck-.65,-l+1,start+1,PAINT);
  // Flush single hood panel spanning the original fender top.
  box(-inner,inner,frontDeck-.65,frontDeck,-l+1,start+1,PAINT);
  box(-inner,inner,low,truck?base+6:rearDeck-.6,end-1,l-1,PAINT);
  if(!truck)box(-inner,inner,rearDeck-.6,rearDeck,end-1,l-1,PAINT);
  box(-inner,inner,low,low+1,start+1,end-1,TRIM);
  for(const s of [-1,1]){
    const x0=inner,x1=w;
    // Separate front, center and rear body panels leave the rotating wheel
    // sweep clear. Sloped fender trim spans the arch instead of tiny steps.
    side(s,x0,x1,low,frontDeck,-l+1,-axle-cut,PAINT);
    side(s,x0,x1,low,doorTop,-axle+cut,axle-cut,PAINT);
    side(s,x0,x1,low,rearDeck,axle+cut,l-1,PAINT);
    // Flat and diagonal sections capture the original rounded arch without
    // encroaching on the cylinder's exact clearance envelope.
    for(const k of [-axle,axle]){
      const top=k<0?frontDeck:rearDeck,capTop=archTop+.7;
      side(s,x0,x1,archTop-.15,capTop,k-cut*.56,k+cut*.56,PAINT);
      // The small inner fender wall connects the low hood to the high
      // localized wheel cap, leaving the original low central bonnet intact.
      side(s,x0-.55,x0,Math.min(top,archTop),capTop,k-cut*.56,k+cut*.56,PAINT);
      for(const t of [-1,1]){
        const z0=k+t*cut*.56,z1=k+t*cut*.99,y0=archTop+.15,y1=upperAxis+cut*.55;
        const ang=Math.atan2(-(y1-y0),z1-z0);
        add(s*((x0+x1)/2+.025),(y0+y1)/2,(z0+z1)/2,x1-x0+.05,1.05,Math.hypot(y1-y0,z1-z0),boxy?TRIM:PAINT,ang);
      }
    }
    side(s,w-1,w+.3,base-.25,base+1.25,-axle+cut,axle-cut,TRIM);
    // Front and rear ends keep the original widths, plus thin fascia paint.
    // Flush front/rear deck panel closes the arch caps.
    // Original mirror positions, hardware, door handle, seats.
    const mirror=start+5, mirrorY=Math.max(belt,upperAxis+Math.sqrt(Math.max(0,(tireR+.65)**2-(mirror+axle)**2))+.25);
    side(s,w-2,w+2,mirrorY,mirrorY+1,mirror,mirror+2,TRIM);
    side(s,w+1,w+4,mirrorY,mirrorY+2,mirror-1,mirror+2,PAINT);
    side(s,w+1,w+4,mirrorY,mirrorY+2,mirror+2,mirror+3,TINT);
    const handle=truck?1:8;
    side(s,w,w+.16,belt-2,belt-1,handle,handle+3,ALLOY);
    const seatZ=source.body.seatZ??1;
    side(s,2,10,low+1,low+2.5,seatZ-3,seatZ+5,TRIM);
    side(s,2,10,low+2.5,low+9,seatZ+4,seatZ+6,TIRE);
    side(s,3,9,low+9,low+11,seatZ+4,seatZ+6,TRIM);
  }
  // A wide native windshield and backlight each span the exact roof profile
  // slope. The transparent side trapezoids use one rectangle + two wedges.
  const cabinRoof=Math.max(roof,upperAxis+tireR+3.3), cabBase=Math.max(belt+1,upperAxis+tireR+.65);
  const cw=w*(1-taper), pane=.8, roofBase=cabinRoof-1.0;
  if(frontDeck<cabBase)box(-inner,inner,frontDeck-.03,cabBase,start,start+1.5,PAINT);
  for(const s of [-1,1])side(s,cw-.6,w,doorTop,cabBase,Math.max(start,-axle+cut),Math.min(end-1,axle-cut),PAINT);
  if(!open)box(-cw,cw,roofBase,cabinRoof,a,back,PAINT);
  const windshield=(z0,z1)=>{
    const dy=roofBase-cabBase,dz=z1-z0,angle=Math.atan2(-dy,dz);
    add(0,(roofBase+cabBase)/2,(z0+z1)/2,cw*2,pane,Math.hypot(dy,dz),GLASS,angle);
  };
  windshield(start,a);
  if(!open&&!van)windshield(end-1,back);
  if(van){
    box(-cw,cw,cabBase,roofBase,back,l-1,PAINT);
    // Full-height rear cargo bulkhead seals the intentional body step at the tail.
    // Start behind the rear wheel envelope, preserving suspension clearance.
    box(-w+1,w-1,rearDeck-.02,cabBase,Math.max(axle+cut,end),l-1,PAINT);
    for(const s of [-1,1])side(s,cw-.7,cw,cabBase,roofBase,a+14,back,PAINT);
  }
  for(const s of [-1,1]){
    // Same taper as source; side panes use a single center rectangle and
    // native triangular prism end pieces. Pillars remain visibly painted.
    const edge=s*cw;
    if(!open)box(edge-pane/2,edge+pane/2,cabBase,roofBase,a,van?a+13:back,GLASS);
    const f=[edge-pane/2,edge+pane/2,cabBase,roofBase,start,a];
    const q=[edge-pane/2,edge+pane/2,cabBase,roofBase,back,end-1];
    if(!open){wedge(...f,GLASS,false);wedge(...q,van?PAINT:GLASS,true);}
    for(const z of open?[start]:[start,end-1]){
      const upper=z===start?a:back,dy=roofBase-cabBase,dz=upper-z;
      add(edge,(cabBase+roofBase)/2,(upper+z)/2,1.15,1.15,Math.hypot(dy,dz),PAINT,Math.atan2(-dy,dz));
    }
    if(!open&&!sport&&!classic&&!truck&&!van)box(edge-.6,edge+.6,cabBase,roofBase,-.5,.5,PAINT);
    if(buggy){
      add(edge,(cabBase+roofBase)/2,back,1.3,roofBase-cabBase,1.3,TRIM);
      add(edge,roofBase,a+(back-a)/2,1.3,1.3,back-a,TRIM);
      add(edge,(cabBase+roofBase)/2,back+5,1.2,1.2,Math.hypot(roofBase-cabBase,10),TRIM,Math.atan2(roofBase-cabBase,10));
    }
    if(roadster)side(s,cw-2,cw-.3,belt+1,belt+5,back-1,back+1,TRIM);
  }
  if(buggy)box(-cw,cw,roofBase-.6,roofBase+.6,back-.6,back+.6,TRIM);
  if(roadster)box(-cw,cw,roofBase-.4,roofBase+.4,a-.55,a+.55,PAINT);
  // Preserve original fascia dimensions from the genuine voxel output;
  // one headlamp and rear lamp per side, no tiny light voxels.
  const lampRows=source.body.rows;
  for(const s of [-1,1]){
    for(const id of [HEAD,TAIL]){
      let selected=lampRows.filter(q=>q[6]===id&&Math.sign(q[0])===s);
      if(id===HEAD&&sport)selected=selected.filter(q=>q[1]>base+4);
      const B=bound(selected);if(!B)continue;
      const [x,y,z]=B;
      // One shallow lamp lens on one backing block, not a fragmented frame.
      if(id===HEAD){box(x[0]-.5,x[1]+.5,y[0]-.5,y[1]+.5,-l-.8,-l+.15,TRIM);box(x[0],x[1],y[0],y[1],-l-1.15,-l-.8,id);}
      else{box(x[0]-.5,x[1]+.5,y[0]-.5,y[1]+.5,l-.15,l+.8,TRIM);box(x[0],x[1],y[0],y[1],l+.8,l+1.15,id);}
      // Frame is body colored on the simplified model. The lamp remains
      // the single native solid component at the original source position.
    }
  }
  const lamps=source.body.lamps-1, rear=source.body.tail-1;
  box(-w+1,w-1,base,base+2,-l-2,-l+.1,boxy||classic?ALLOY:TRIM);
  box(-w+1,w-1,base,base+2,l-.1,l+2,boxy||classic?ALLOY:TRIM);
  box(-w+1,w-1,base+2,frontDeck-.65,-l,-l+1,PAINT);
  box(-w+1,w-1,frontDeck-.65,frontDeck,-l,-l+1,PAINT);
  box(-w+1,w-1,base+2,truck?belt:rearDeck,l-1,l,PAINT);
  const grille=boxy?w-10:w-11;
  box(-grille,grille,base+2,lamps+.5,-l-1.25,-l-.1,TIRE);
  if(boxy||classic)box(-grille,grille,lamps-1,lamps,-l-1.5,-l-1.25,ALLOY);
  box(-3,3,base+2,base+4,l,l+1,RIM);
  for(const s of [-1,1]){
    side(s,7,10,base+.05,base+1.95,l+1.8,l+2.5,ALLOY);
  }
  // Actual recipe graphics and kit. Twinned native stripes on the original
  // hood/roof/rear deck, color slots still independent.
  if(c.graphic==='Twin stripes'){
    for(const s of [-1,1]){
      side(s,1,4,frontDeck+.01,frontDeck+.15,-l+1,start,STRIPE);
      if(!open)side(s,1,4,cabinRoof+.01,cabinRoof+.15,a,back,STRIPE);
      if(!truck)side(s,1,4,rearDeck+.01,rearDeck+.15,end,l-1,STRIPE);
      side(s,1,4,lamps,frontDeck,-l-.08,-l,STRIPE);
      if(!truck)side(s,1,4,rear+1,rearDeck,l,l+.08,STRIPE);
    }
  }else if(c.graphic==='Side sweep'){
    for(const s of [-1,1])side(s,w,w+.06,base+3,base+5,-axle+cut,axle-cut,STRIPE);
  }else if(!c.decal&&(c.graphic==='Checkers'||c.graphic==='Number')){
    // Preserve original graphic cell geometry, not generated bitmap art.
    for(const q of lampRows.filter(q=>q[6]===STRIPE)) {
      const [x,y,z,W,H,D]=q;
      if(Math.abs(x)>w-2)add(Math.sign(x)*(w+.07),y,z,.12,H,D,STRIPE);
    }
  }
  if(c.decal){
    const doors=truck?-6:0;
    const pixels=c.decal.split('').map(Number), rowsUsed=new Uint8Array(128);
    for(let v=0;v<8;v++)for(let u=0;u<16;u++){
      const i=v*16+u,id=pixels[i];
      if(!id||rowsUsed[i])continue;
      let W=1,H=1;while(u+W<16&&pixels[i+W]===id&&!rowsUsed[i+W])W++;
      outer:while(v+H<8){for(let a=0;a<W;a++)if(pixels[i+H*16+a]!==id||rowsUsed[i+H*16+a])break outer;H++;}
      for(let b=0;b<H;b++)for(let a=0;a<W;a++)rowsUsed[i+b*16+a]=1;
      for(const s of [-1,1]){
        const z=s<0?doors-8+u+W/2:doors+8-u-W/2;
        // Same 16x8 authored grid at normal physical scale; preserve palette.
        add(s*(w+.15),belt-1-v-H/2,z,.1,H,W,id);
      }
    }
  }
  if(c.kit==='Wing'){
    const wingY=Math.max(belt+4,archTop+1.15);
    for(const s of [-1,1])side(s,8,10,truck?base+6:belt-2,wingY+1,l-6,l-4,TRIM);
    box(-w,w,wingY,wingY+2,l-7,l-3,TRIM);
  }else if(c.kit==='Lip')box(-w+2,w-2,belt-1,belt+2,l-3,l,TRIM);
  if(c.kit==='Roof rails'&&!open)for(const s of [-1,1])side(s,cw-2,cw-1,cabinRoof,cabinRoof+2,a+2,back-2,TRIM);
  if(c.scoop){box(-6,6,nose-1,belt+2,-l+7,-l+13,TRIM);box(-5,5,belt,belt+1,-l+7,-l+8,TIRE);}
  if(flatbed){
    box(-w,w,archTop+.8,archTop+1.8,end,l-1,TIRE);
    for(const s of [-1,1])side(s,w-1,w,archTop+1.8,archTop+2.2,end,l-1,TRIM);
  }else if(truck){
    box(-inner,inner,base+6,base+7,end,l-1,TIRE);
    for(const s of [-1,1]){
      // Bed sides and wheel tubs close the visible wheel intrusions.
      side(s,w-2,w,Math.max(base+7,archTop+1.65),Math.max(belt,archTop+2),end,l-1,PAINT);
      side(s,w-8,w-2,archTop+.65,archTop+1.65,axle-cut,axle+cut,TRIM);
      side(s,w-8,w-7.2,base+7,archTop+.65,axle-cut,axle+cut,TRIM);
      side(s,w-8,w-2,base+7,archTop+.65,axle-cut,axle-cut+.8,TRIM);
      side(s,w-8,w-2,base+7,archTop+.65,axle+cut-.8,axle+cut,TRIM);
      side(s,w-2,w,Math.max(belt,archTop+2),Math.max(belt+1,archTop+3),end,l-1,TRIM);
    }
    box(-w+2,w-2,base+7,belt,l-2,l-1,PAINT);
  }
  const seams=resolveSeams(rows);
  if(seams.remaining)throw Error('Unable to separate overlapping native surfaces.');
  const count=seams.rows.length+4*source.wheel.rows.length;
  return {...source,body:{...source.body,rows:seams.rows},count,semantic:true,sourceCount:source.count,seamReport:{before:seams.before,remaining:seams.remaining,passes:seams.passes}};
}
