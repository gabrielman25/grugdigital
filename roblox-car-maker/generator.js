// Pocket Racer, extended from Asset Studio's shelf generator. Units are its
// original 74-step profile, with a full-size vehicle using Studio's cell pitch.
// Forward is Roblox -Z. We keep the wheels in their own rotating local frames.
import {roundedProfile,extrudeProfile,smoothstep,Seeded} from './grug-geometry.js';
import {raster,merge} from '../asset-studio/voxel/raster.js';
import {RECORD, WARN_PARTS} from '../asset-studio/voxel/blocks.js';
import {bodies,keyOf,readRecipe} from './recipe.js';
import {slot} from './layout.js';
import {panelize} from './semantic.js';

const PAINT=1,TRIM=2,STRIPE=3,TINT=4,TIRE=5,RIM=6,
  GLASS=9,HEAD_GLASS=10,TAIL_GLASS=11,ALLOY=12;

// An injective eight-color palette makes the merged box layout independent
// of the chosen paint. Equal-looking body and trim remain separately editable.
const keys=[0xd32d19,0x4d2a2f,0xf3dbbd,0x4a73ac,0x181818,0xabadab,0xffefce,0xfa3942];
function sample(mesh,dims,transform) {
  const pos=Float32Array.from(mesh.p);
  for(let i=0;i<pos.length;i+=3) pos.set(transform(pos[i],pos[i+1],pos[i+2]),i);
  const span=Math.max(...dims);
  return raster({min:[0,0,0],max:dims,span,parts:[{idx:mesh.i,pos,uv:mesh.u,material:PAINT}],
    materials:[null,{tone:[1,1,1,1],texture:-1,solid:true,cut:0}],textures:[]},span,true);
}
function pack(raw,origin) {
  const {colors,materials}=raw;
  for(let i=0;i<colors.length;i++)colors[i]=materials[i]?0xff000000+keys[slot[materials[i]]]:0;
  const v=merge(raw,8),rows=[];
  for(let i=0;i<v.parts.length;i+=RECORD){
    const p=v.parts;
    rows.push([p[i]+p[i+3]/2-origin[0],p[i+1]+p[i+4]/2-origin[1],p[i+2]+p[i+5]/2-origin[2],
      p[i+3],p[i+4],p[i+5],v.styles[p[i+6]].material]);
  }
  return {rows,cells:v.count};
}
// Unit cylinders run along X in both Roblox and Three. The tire, not a
// second hidden collider, rolls on the road. The outward face has a small
// set of massless trim pieces sharing the real tire's physical rotation.
function makeWheel(c,r) {
  const width=bodies[c.kind].r===9?7:6, face=width/2, d=2*r;
  const disc=c.wheel==='Disc',trail=c.wheel==='Trail';
  const rim=r*(trail?.55:disc?.73:.68), ring=trail?.86:.64;
  const rows=[[0,0,0,width,d,d,13],[face+.09,0,0,.18,rim*2,rim*2,14]];
  if(!disc){
    const inner=rim-ring;
    rows.push([face+.21,0,0,.13,inner*2,inner*2,15]);
    const n=trail?6:c.wheel==='Cross'?4:5;
    for(let j=0;j<n;j++){
      const a=j*Math.PI*2/n,center=(inner+.6)/2;
      rows.push([face+.32,center*Math.cos(a),center*Math.sin(a),
        .17,inner-.5,trail?1.25:.92,17,a]);
    }
  }
  const cap=r*(disc?.49:.32);
  rows.push([face+(disc?.23:.43),0,0,.21,cap,cap,16]);
  return {width,rows,left:rows.map(([x,...rest])=>[-x,...rest]),cells:0};
}
const digits=[
  '7555557','2622227','7117447','7117117','5557111',
  '7447117','7447557','7111122','7557557','7557117'
];
function lettering(c,u,v) {
  if(c.decal)return Number(c.decal[v*16+u]);
  if(c.graphic!=='Number'||v>=7)return 0;
  const pos=u-1, a=pos>=8?1:0, col=Math.floor((pos-a*8)/2);
  const digit=String(c.number).padStart(2,'0')[a];
  return col>=0&&col<3&&(Number(digits[+digit][v])&(4>>col))?STRIPE:0;
}

function coachwork(c,b) {
  const sport=['sport','roadster','buggy'].includes(c.kind),truck=['pickup','flatbed'].includes(c.kind),boxy=truck||['suv','van'].includes(c.kind),classic=c.kind==='classic';
  const {length,width,nose,belt,roof,start,a,b:back,end,r,taper,axle}=b;
  const w=width/2,l=length/2,base=boxy?7:5, W=width+12,H=roof+6,D=length+8, X=W/2,Z=D/2;
  const roll=new Seeded(c.kind+'-'+c.seed),pillar=roll.int(0,3),split=c.kind!=='sport'&&!classic&&!truck;
  const corner=boxy?1.6:classic?2:4;
  // Same rounded side-profile, beveled extrusion and cabin taper as the
  // shelf generator. The new longitudinal controls retain the original axles.
  const profile=[[-l,base,2],[l,base,2],[l,belt-(sport?2:0),boxy?1.5:3],
    [end,belt+1,corner],[back,roof,corner],[a,roof,corner],[start,belt+1,corner],[-l,nose,boxy?1.5:3]];
  const mesh=extrudeProfile(roundedProfile(profile,{segs:2}),width,{bevel:2.2,segs:1})
    .move(0,0,-w).deform(([x,y,z])=>[x,y,z*(1-taper*smoothstep(belt,roof+1,y))]);
  const shell=sample(mesh,[W,H,D],(x,y,z)=>[z+X,y,x+Z]);
  const grid=shell.materials,original=grid.slice(),plane=W*H;
  const valid=(x,y,z)=>x>=-X&&x<X&&y>=0&&y<H&&z>=-Z&&z<Z;
  const at=(x,y,z)=>x+X+y*W+(z+Z)*plane;
  function set(x,y,z,m) {if(valid(x,y,z))grid[at(x,y,z)]=m}
  function box(x0,x1,y0,y1,z0,z1,m) {
    for(let z=z0;z<z1;z++)for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++) set(x,y,z,m);
  }
  function side(sign,x0,x1,...args) {box(sign>0?x0:-x1,sign>0?x1:-x0,...args)}
  const low=base+2,bed=truck?end+2:l+1,doorZ=truck?-6:0;
  const cut=r+1.55;
  for(let z=-l-1;z<=l;z++)for(let y=base-1;y<=roof;y++)for(let x=-w-1;x<=w;x++){
    const i=at(x,y,z);
    if(!original[i])continue;
    const A=Math.abs(x+.5),dist=Math.hypot(Math.abs(z+.5)-axle,y+.5-r);
    // Open arches through both flanks. Keep space for suspension compression.
    if(A>w-8 && dist<cut) {grid[i]=0;continue}
    if(truck&&z>=bed&&z<l-2&&y>=base+6&&A<w-2){
      grid[i]=y===base+6||z===bed||z===l-3?TIRE:0;continue;
    }
    let id=PAINT;
    const widthAt=w*(1-taper*smoothstep(belt,roof+1,y+.5));
    const outer=A>widthAt-1.8;
    if(y>belt&&y<roof-1) {
      const slope=(y+.5-belt-1)/(roof-belt-1);
      const frontZ=start+(a-start)*slope,rearZ=end+(back-end)*slope;
      const edge=z<frontZ+1.8||z>rearZ-2.8;
      if(outer) {
        if(!edge && !(split&&z>=pillar&&z<=pillar+1))id=GLASS;
      } else id=edge?GLASS:0;
    } else if(y>=low&&y<=belt&&z>start&&z<end-1&&A<w-2) {
      // Leave the footwell open for the real VehicleSeat and driver.
      id=0;
    } else if(y<base+1||(y===base+1&&A>=w-1)) id=TRIM;
    else if(A>=w-1&&dist<cut+1.05&&boxy)id=TRIM;
    if(id===PAINT&&c.graphic==='Twin stripes'&&A>=1&&A<4&&
        (!original[i+W]||!original[i+plane]||!original[i-plane]||z===-l||z===l-1))id=STRIPE;
    if(A>w-1.25&&id===PAINT&&y>=base+1&&y<belt-1) {
      if(c.graphic==='Side sweep' && Math.abs(y-(base+2+Math.floor((z+l)/18)))<1.5)id=STRIPE;
      if(c.graphic==='Checkers' && y<base+6 && (((z+l>>1)+(y-base-1>>1))%2===0))id=STRIPE;
    }
    if(A>=w-1&&id&&Math.abs(z+.5-doorZ)<8&&y>=belt-9&&y<belt-1) {
      const u=x<0?z-doorZ+8:7-z+doorZ,v=belt-2-y;
      const mark=lettering(c,u,v);
      if(mark)id=mark;
    }
    grid[i]=id;
  }

  // Close the upper surface of the wheel wells on lower hood profiles.
  // The tire remains separate and can rotate under a raised painted fender.
  for(const k of [-axle,axle])for(let z=k-r-1;z<=k+r;z++){
    const rise=Math.sqrt(Math.max(0,cut**2-(z+.5-k)**2));
    const line=Math.ceil(r+rise-.5);
    for(const sign of [-1,1]){
      side(sign,w-8,w,line,line+1,z,z+1,PAINT);
      if(boxy)side(sign,w-1,w,line,line+1,z,z+1,TRIM);
      if(line>=belt)side(sign,w-8,w-7,belt-1,line,z,z+1,PAINT);
    }
  }
  // Grille, headlamps, fascia and rear diffuser use the actual profile bounds.
  const lamps=boxy?nose-4:sport?nose-2:nose-3, rear=belt-(sport?5:4),lampWidth=classic?4:boxy?6:7;
  const frontStyle=roll.int(0,2);
  box(-w+2,w-2,base,base+2,-l-1,-l+2,TRIM);
  box(-w+2,w-2,base,base+2,l-2,l+1,TRIM);
  box(-w+3,w-3,base+2,lamps+1,-l-1,-l+1,TIRE);
  const grille=boxy?w-10:w-11;
  for(let y=base+3;y<=lamps;y+=2)box(-grille,grille,y,y+1,-l-1,-l,boxy?ALLOY:TRIM);
  if((!sport&&frontStyle===1)||classic)box(-1,1,base+2,lamps+1,-l-1,-l,ALLOY);
  if(sport) {
    box(-w+1,w-1,base-1,base,-l-2,-l+2,TIRE);
    box(-7,7,lamps-1,lamps+2,-l-1,-l,PAINT);
    box(-5,5,base+1,lamps-1,-l-1,-l,TIRE);
    if(c.graphic==='Twin stripes')for(const sign of [-1,1])
      side(sign,1,4,lamps-1,lamps+2,-l-1,-l,STRIPE);
  } else if(classic||boxy) {
    box(-w+1,w-1,base,base+2,-l-2,-l,ALLOY);
    box(-w+1,w-1,base,base+2,l,l+2,ALLOY);
    box(-5,5,base,base+2,-l-2,-l-1,TIRE);
  } else {
    box(-5,5,lamps+1,lamps+2,-l-1,-l,ALLOY);
    box(-3,3,base+1,base+3,-l-1,-l,RIM);
  }
  box(-4,4,base+2,base+4,l-1,l+1,TRIM);
  box(-3,3,base+2,base+4,l,l+1,RIM);
  for(const sign of [-1,1]){
    const outer=w-2,inner=outer-lampWidth;
    side(sign,inner-1,outer+1,lamps-1,lamps+(boxy?4:3),-l-1,-l+2,TRIM);
    side(sign,inner,outer,lamps,lamps+(boxy?3:2),-l-1,-l+1,HEAD_GLASS);
    if(frontStyle===2||sport)side(sign,outer-2,outer,lamps+1,lamps+3,-l-1,-l+1,HEAD_GLASS);
    if(classic){
      side(sign,inner-4,inner-1,lamps,lamps+2,-l-1,-l+1,HEAD_GLASS);
      for(let k=0;k<3;k++)side(sign,w-1,w,base+3,base+6,10+k*2,11+k*2,TRIM);
    }
    if(sport) {
      side(sign,w-1,w,base+1,base+4,8,12,TIRE);
      side(sign,w-1,w,base+4,base+6,10,12,TRIM);
      side(sign,w-5,w-1,base+1,base+3,-l-1,-l,TRIM);
      side(sign,w-4,w-2,base+1,base+2,-l-1,-l,HEAD_GLASS);
    }
    side(sign,inner-2,outer+1,rear-1,rear+3,l-2,l+1,TRIM);
    side(sign,inner-1,outer,rear,rear+2,l-1,l+1,TAIL_GLASS);
    if(truck)side(sign,outer-2,outer,base+3,rear+2,l-2,l+1,TAIL_GLASS);
    side(sign,7,10,base,base+2,l,l+2,ALLOY);
    side(sign,8,9,base,base+1,l+1,l+2,TIRE);
    // Mirrors, rocker panels and door hardware.
    const mirror=start+5;
    side(sign,w-2,w+2,belt,belt+1,mirror,mirror+2,TRIM);
    side(sign,w+1,w+4,belt,belt+2,mirror-1,mirror+2,PAINT);
    side(sign,w+1,w+4,belt,belt+2,mirror+2,mirror+3,TINT);
    side(sign,w-1,w+1,base-1,base+1,-axle+r+2,axle-r-2,TRIM);
    for(const z of split?[pillar-4,12]:[truck?1:8])side(sign,w-1,w,belt-2,belt-1,z,z+3,ALLOY);
    // Low seats with a separate headrest. The invisible driver's seat is on the left.
    side(sign,2,10,low-1,low+1,-2,6,TRIM);
    side(sign,2,10,low+1,low+8,5,7,TIRE);
    side(sign,3,9,low+8,low+11,5,7,TRIM);
    if(c.kit==='Roof rails')side(sign,w-7,w-6,roof,roof+2,a+2,back-2,TRIM);
    // Pickup wings mount on the bed floor; there is no trunk lid below them.
    if(c.kit==='Wing')side(sign,8,10,truck?base+6:belt-2,belt+5,l-6,l-4,TRIM);
  }
  if(c.kit==='Wing')box(-w,w,belt+4,belt+6,l-7,l-3,TRIM);
  if(c.kit==='Lip')box(-w+2,w-2,belt-1,belt+2,l-3,l,TRIM);
  if(c.scoop){
    box(-6,6,nose-1,belt+2,-l+7,-l+13,TRIM);
    box(-5,5,belt,belt+1,-l+7,-l+8,TIRE);
  }
  if(truck) {
    for(const sign of [-1,1]) {
      side(sign,w-8,w-7,base+6,r+r+2,axle-8,axle+8,TRIM);
      side(sign,w-8,w-2,r+r+1,r+r+2,axle-8,axle+8,TRIM);
      for(const z of [axle-8,axle+7])side(sign,w-8,w-2,base+6,r+r+1,z,z+1,TRIM);
      side(sign,w-6,w-2,r+r+2,r+r+3,axle-5,axle+5,PAINT);
      side(sign,w-2,w,belt-1,belt+1,bed,l-1,TRIM);
    }
    box(-w+2,w-2,base+6,base+7,bed,l-2,TIRE);
    for(let x=-w+4;x<w-2;x+=4)box(x,x+1,base+7,base+8,bed,l-2,TRIM);
    box(-3,3,belt-3,belt-2,l-1,l+1,TRIM);
  }
  return {...pack(shell,[X,0,Z]),lamps:lamps+1,lampX:w-2-lampWidth/2,base,seat:low+1,tail:rear+1};
}

export function generateVoxel(input) {
  const c=readRecipe(input),b=bodies[c.kind],radius=b.r+c.wheelSize;
  const body=coachwork(c,b),wheel=makeWheel(c,radius);
  if(c.kind==='flatbed'||c.kind==='van')body.seatZ=c.kind==='flatbed'?-12:-10;
  const count=body.rows.length+4*wheel.rows.length;
  if(count+22>WARN_PARTS)throw Error('This design exceeds the vehicle Part budget. Try a simpler graphic.');
  return {key:keyOf(c),body,wheel,radius,count,cells:body.cells};
}

export function generate(input){const c=readRecipe(input),source=generateVoxel(c);return c.assembly==='Native panels'?panelize(c,source):source;}
