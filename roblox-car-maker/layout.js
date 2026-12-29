import {bodies,keyOf,UNIT as u} from './recipe.js';
export const slot=[-1,0,1,2,3,4,5,6,7,3,6,7,5,4,5,3,1,5];
export const visualNames=['','Body','Trim','Graphic','Insert','Rubber','Accent','Accent','Accent',
  'Glass','Headlamp','Tail lamp','Rim','Tire','Wheel rim','Inset','Hubcap','Spoke'];
export const cylinder=id=>id>=13&&id<=16;
export const metallic=id=>id===12||id===14||id===17;
export const isLit=(id,c)=>id===10?c.headlights&&c.beam>0:id===11;
export const scaled=row=>row.slice(0,6).map(x=>x*u);
export function makeLayout(c,m) {
  if(!m||keyOf(c)!==m.key) throw Error('Wait for this design to finish building.');
  const b=bodies[c.kind], delta=(c.ride+c.wheelSize)*u,
    r=m.radius*u, w=b.width*u/2, l=b.length*u/2, y=(m.body.base+1.65)*u+delta;
  const axles=[-1,1].flatMap(end=>[-1,1].map(side=>({
    id:(end<0?'Front':'Rear')+(side<0?'Left':'Right'),front:end<0,
    p:[side*(w-(m.wheel.width/2-1)*u),r,end*b.axle*u],steer:end<0,
    motor:c.drive==='All'||(c.drive==='Front')===(end<0)
  })));
  const head=[-1,1].map(s=>[s*m.body.lampX*u,delta+m.body.lamps*u,-l-u*1.2]);
  const nozzles=[-1,1].map(s=>[s*8.5*u,delta+(m.body.base+1)*u,l+2*u]);
  return {
    delta,r,w,l,y,axles,head,nozzles,root:[0,y,0],
    chassis:[(b.width-4)*u,3.2*u,(b.length-4)*u],
    seat:[-6*u,delta+m.body.seat*u-.08,(m.body.seatZ??1)*u],
    glow:[0,y-1.9*u,0],top:delta+(b.roof+2)*u
  };
}
export function assemblies(c,m){
  const layout=makeLayout(c,m);
  return [{id:'Body',p:[0,layout.delta,0],rows:m.body.rows},
    ...layout.axles.map(a=>({...a,rows:a.p[0]<0?m.wheel.left:m.wheel.rows}))];
}
export function rgb(c,id){return parseInt(c.paint[slot[id]].slice(1),16)}
export function trailPose(c,i,t) {
  const life=((t*1.6+(i>>1)/6)%1+1)%1,side=i%2?1:-1,k=(i>>1)%3;
  const spark=c.trail==='Sparks',flame=c.trail==='Flame';
  const reach=c.plume*.85,drift=spark?.9:flame?.15:.35, scale=(1-life*.68)*(spark?.19:flame?.64:.49);
  return {offset:[Math.sin(i*11.73)*life*drift,Math.cos(i*7.28)*life*drift+life*life*.45,.2+reach*life],
    size:[scale,scale,scale*(flame?3:spark?1.8:1)],side,k};
}
