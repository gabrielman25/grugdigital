// One versioned design describes a Garage card, an editor session and an export.
import {Seeded} from './grug-geometry.js';
import {cellStuds, DEFAULT_DENSITY, DEFAULT_SCALE} from '../asset-studio/voxel/world.js';
export const UNIT=cellStuds(DEFAULT_DENSITY,DEFAULT_SCALE);
export const VERSION=1;
export const defaultBody='sport';
export const defaultSeed=27;
export const assemblies=['Native panels','Voxel detail'];
export const bodies={
  sport:{name:'Sports coupe',model:'Comet',length:74,width:34,nose:13,belt:15,roof:25,start:-22,a:-9,b:8,end:25,axle:23,r:7,taper:.23,paint:0,top:122,accel:42},
  sedan:{name:'Sedan',model:'Metro',length:78,width:34,nose:15,belt:17,roof:28,start:-23,a:-13,b:13,end:25,axle:24,r:7,taper:.19,paint:1,top:92,accel:30},
  pickup:{name:'Pickup',model:'Ridge',length:86,width:38,nose:20,belt:21,roof:34,start:-23,a:-15,b:6,end:10,axle:27,r:9,taper:.125,paint:2,top:84,accel:27},
  hatch:{name:'Hatchback',model:'Pip',length:64,width:32,nose:15,belt:17,roof:28,start:-22,a:-10,b:19,end:27,axle:19,r:7,taper:.18,paint:3,top:88,accel:32},
  suv:{name:'SUV',model:'Summit',length:82,width:38,nose:19,belt:20,roof:33,start:-25,a:-14,b:27,end:35,axle:26,r:9,taper:.14,paint:4,top:96,accel:29},
  classic:{name:'Muscle car',model:'Vipertrail',length:80,width:36,nose:16,belt:17,roof:26,start:-18,a:-9,b:12,end:26,axle:25,r:8,taper:.16,paint:5,top:114,accel:40},
  wagon:{name:'Station wagon',model:'Wayfarer',length:84,width:34,nose:15,belt:17,roof:30,start:-27,a:-15,b:30,end:38,axle:27,r:7,taper:.14,paint:9,top:88,accel:28,nativeOnly:true},
  van:{name:'Delivery van',model:'Cargo',length:86,width:38,nose:20,belt:25,roof:38,start:-34,a:-28,b:36,end:40,axle:27,r:9,taper:.06,paint:7,top:74,accel:24,nativeOnly:true},
  roadster:{name:'Roadster',model:'Sunbeam',length:68,width:32,nose:12,belt:15,roof:24,start:-20,a:-10,b:8,end:20,axle:23,r:7,taper:.22,paint:8,top:116,accel:42,nativeOnly:true},
  buggy:{name:'Off-road buggy',model:'Dune',length:70,width:36,nose:13,belt:17,roof:31,start:-17,a:-8,b:11,end:20,axle:23,r:9,taper:.12,paint:3,top:84,accel:34,nativeOnly:true},
  flatbed:{name:'Flatbed truck',model:'Hauler',length:88,width:40,nose:22,belt:23,roof:35,start:-33,a:-25,b:-5,end:3,axle:29,r:9,taper:.07,paint:4,top:76,accel:23,nativeOnly:true}
};
export const slots=['Body','Trim','Stripe','Windows','Tires','Rims','Headlamps','Tail lamps'];
export const finishes=[
  ['Chili','eb3b32','661d2b','fff2d1','34475b','171d2a','bbc6ca','fff5c1','ff493f'],
  ['Marina','387be3','153368','ecf3fa','304862','192432','bcc9d8','fafff3','fc5d55'],
  ['Harvest','e69a39','7c3f29','fff1d5','374957','252731','999fa6','fff0b7','f04233'],
  ['Mint','6ad4ba','126563','ffefe3','2c4a57','182430','f8e6af','fffbef','eb414f'],
  ['Pine','328473','173941','ffe39e','365065','1a2027','c6c3ad','fff1c3','f54e45'],
  ['Aubergine','9253c9','4b316b','f7c85d','354762','191b29','d0b9dd','fff2bf','ff5e52'],
  ['Graphite','3f485b','1b2534','f4cd38','617c8a','141924','b3c1c7','fff5dc','fe5041'],
  ['Porcelain','edf0ed','354e66','ee5a38','3d586f','181e2b','d4b896','ffffdf','ef4139'],
  ['Peach','ff8c99','8b384e','ffecb7','535670','272133','e0b8cc','fff4cf','ef4655'],
  ['Ocean','139bc1','164361','ebed56','355777','191c2a','c4e1ea','fff3d3','ff5849']
];
export const colors=i=>finishes[i].slice(1).map(x=>'#'+x);
export const ranges={
  ride:[-2,3,1], travel:[.45,1.4,.05], spring:[2.2,4.8,.1], damping:[.5,1.3,.05],
  accel:[14,72,1], top:[38,180,1], braking:[28,110,1], steer:[16,40,1], grip:[3,14,.5],
  power:[10,65,5], duration:[1,5,.25], cooldown:[3,16,1], plume:[2,10,1],
  beam:[0,5,.25], glow:[0,4,.25], wheelSize:[-1,1,1], number:[0,99,1]
};
export const graphics=['None','Twin stripes','Side sweep','Checkers','Number'];
export const wheels=['Five spokes','Cross','Disc','Trail'];
export const kits=['Stock','Lip','Wing','Roof rails'];
export const exhausts=['Blocks','Sparks','Flame'];
export const driveModes=['Rear','Front','All'];
export function seedNumber(n) {
  return Number.isSafeInteger(+n)&&+n>=1&&+n<=999999 ? +n : defaultSeed;
}
export function start(kind=defaultBody,seed=defaultSeed) {
  if(typeof kind!=='string'||!Object.hasOwn(bodies,kind))kind=defaultBody;
  seed=seedNumber(seed);
  const b=bodies[kind],rand=new Seeded('grug/v1/'+kind+'/'+seed),original=seed===defaultSeed,
    tall=b.r===9, fast=kind==='sport'||kind==='classic';
  const paint=colors(original?b.paint:rand.int(0,finishes.length-1));
  const choose=(value,options)=>original?value:rand.pick(options);
  const led=choose(tall?'#ffa252':'#61ddff',['#ff8632','#53ffe2','#f380ff','#629eff','#caff53']);
  return {version:VERSION,kind,seed,paint,assembly:'Native panels',
    wheel:choose(tall?'Trail':'Five spokes',wheels),wheelSize:choose(0,[-1,0,0,1]),
    kit:choose(tall?'Roof rails':fast?'Wing':'Stock',tall?['Roof rails','Stock']:['Stock','Lip','Wing']),
    graphic:choose(fast?'Twin stripes':tall?'Side sweep':'None',graphics),
    number:rand.int(1,99),scoop:choose(kind==='classic',fast?[true,false]:[false]),
    decal:null, nitro:true, trail:choose('Blocks',exhausts), boostColor:led,glowColor:led,
    ride:choose(0,[-1,0,0,1]),travel:tall?1.1:.75,spring:tall?2.8:3.4,damping:.9,
    top:b.top,accel:b.accel,braking:68,steer:tall?27:32,grip:8,
    drive:tall?'All':fast?'Rear':'Front',power:35,duration:2.5,cooldown:7,plume:6,
    beam:2,glow:tall?0:1.25,headlights:true,underglow:!tall
  };
}
export function validHex(s){return typeof s==='string'&&/^#[a-f0-9]{6}$/i.test(s)}
export function readRecipe(value) {
  const bad=()=>{throw Error('Choose a valid Grug Car Maker v1 design file.')};
  if(!value||value.version!==VERSION||typeof value.kind!=='string'||!Object.hasOwn(bodies,value.kind)||seedNumber(value.seed)!==value.seed)bad();
  const out=start(value.kind,value.seed);
  const opts={assembly:assemblies,wheel:wheels,kit:kits,graphic:graphics,trail:exhausts,drive:driveModes};
  for(const key of Object.keys(out)) {
    const v=key==='assembly'&&value[key]===undefined?(bodies[value.kind].nativeOnly?'Native panels':'Voxel detail'):value[key];
    if(key==='paint') {
      if(!Array.isArray(v)||v.length!==8||!v.every(validHex))bad();
    } else if(key==='decal') {
      if(v!==null && (typeof v!=='string'||!/^[0-8]{128}$/.test(v)))bad();
    } else if(Object.hasOwn(opts,key)){if(!opts[key].includes(v))bad()}
    else if(Object.hasOwn(ranges,key)){
      const [min,max,step]=ranges[key],steps=(v-min)/step;
      if(!Number.isFinite(v)||v<min||v>max||Math.abs(steps-Math.round(steps))>.001)bad();
    } else if(key.endsWith('Color')){if(!validHex(v))bad()}
    else if(typeof v!==typeof out[key])bad();
    out[key]=v;
  }
  if(bodies[out.kind].nativeOnly&&out.assembly!=='Native panels')bad();
  return out;
}
export const keyOf=c=>JSON.stringify([c.version,c.kind,c.seed,c.assembly??(bodies[c.kind]?.nativeOnly?'Native panels':'Voxel detail'),c.ride,c.travel,c.steer,c.wheel,c.wheelSize,c.kit,c.graphic,
  c.graphic==='Number'?c.number:0,c.scoop,c.decal]);
export const title=c=>bodies[c.kind].model+' '+String(c.seed).padStart(3,'0');
export const designURL=c=>'/roblox-car-maker/?body='+c.kind+'&seed='+c.seed+(c.assembly==='Voxel detail'?'&assembly=voxel':'');
export function variantFromURL(input) {
  const p=new URL(input).searchParams,c=start(p.get('body'),p.get('seed'));
  if(p.get('assembly')==='voxel'&&!bodies[c.kind].nativeOnly)c.assembly='Voxel detail';return c;
}
export function nextSeed() {
  const v=new Uint32Array(1);
  globalThis.crypto.getRandomValues(v);
  return 1+v[0]%999999;
}
