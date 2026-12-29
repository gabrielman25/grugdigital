// Positive-area coplanar surface checks and deterministic sub-cell panel
// setbacks. Shared by generation and QA. Opposite-facing contact faces
// (a deliberate butt joint) are not z-fighting candidates.
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0), sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=a=>{const d=Math.hypot(...a);return a.map(v=>v/d)};
const BOX=[[-.5,-.5,-.5],[.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[-.5,.5,.5],[.5,.5,.5]];
const BF=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
const WEDGE=[[-.5,-.5,-.5],[.5,-.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[-.5,.5,.5],[.5,.5,.5]];
const WF=[[0,2,3,1],[2,4,5,3],[0,4,2],[1,3,5],[0,1,5,4]];
const EPS=1e-5;
function rotate(row,v,back=false){
 if(row[8]===2)return [-v[0],v[1],-v[2]];
 const t=(row[7]||0)*(back?-1:1),c=Math.cos(t),s=Math.sin(t);
 return [v[0],c*v[1]-s*v[2],s*v[1]+c*v[2]];
}
export function solidFaces(row,index){
 const shape=row[8]?WEDGE:BOX,faces=row[8]?WF:BF;
 const transform=p=>rotate(row,p.map((n,k)=>n*row[k+3])).map((n,k)=>n+row[k]);
 const inside=transform(row[8]?[0,-.2,.2]:[0,0,0]);
 const pts=shape.map(transform);
 return faces.map(f=>{
   const p=f.map(i=>pts[i]);let n=unit(cross(sub(p[1],p[0]),sub(p[2],p[0])));
   if(dot(n,sub(inside,p[0]))>0)n=n.map(n=>-n);
   const axis=Math.abs(n[1])>.9?[1,0,0]:[0,1,0],u=unit(cross(n,axis)),v=cross(n,u);
   const poly=p.map(t=>[dot(t,u),dot(t,v)]);
   const nLocal=rotate(row,n,true);
   const area=Math.abs(poly.reduce((acc,a,j)=>{const b=poly[(j+1)%poly.length];return acc+a[0]*b[1]-a[1]*b[0]},0))/2;
   return {index,n,nLocal,d:dot(n,p[0]),poly,area};
 });
}
function overlap(a,b){
 for(const p of [a,b]){
   for(let i=0;i<p.length;i++){
     const x=p[i],y=p[(i+1)%p.length],k=[y[1]-x[1],x[0]-y[0]],L=Math.hypot(...k);
     if(L<EPS)continue;
     const axis=k.map(v=>v/L),A=a.map(t=>dot(t,axis)),B=b.map(t=>dot(t,axis));
     if(Math.min(Math.max(...A),Math.max(...B))-Math.max(Math.min(...A),Math.min(...B))<=EPS)return false;
   }
 }
 return true;
}
export function coplanarConflicts(rows){
 const groups=new Map(),hits=[];
 rows.forEach((row,i)=>{
   for(const f of solidFaces(row,i)){
     const key=[...f.n,f.d].map(n=>Math.round(n*1e5)).join(',');
     const list=groups.get(key)||[];
     for(const old of list)if(old.index!==i&&overlap(old.poly,f.poly))hits.push([old,f]);
     list.push(f);groups.set(key,list);
   }
 });
 return hits;
}
export function resolveSeams(input){
 const rows=input.map(r=>r.slice());
 let before=coplanarConflicts(rows).length,pass=0;
 for(;pass<18;pass++){
   const overlaps=coplanarConflicts(rows);
   if(!overlaps.length)return {rows,before,passes:pass,remaining:0};
   // Inset the smaller face, preserving the opposite face position for axis-
   // aligned Parts. Each distinct face receives at least a .03-cell setback
   // (~.008 studs), not a vanishing floating-point epsilon.
   const selected=new Map();
   for(const [a,b] of overlaps){
     const f=a.area<b.area?a:b,key=f.index+':'+f.nLocal.map(n=>Math.round(n*1000)).join(',');
     selected.set(key,f);
   }
   for(const f of selected.values()){
     const r=rows[f.index], local=f.nLocal,ax=local.findIndex(v=>Math.abs(v)>.999999);
     const amount=Math.min(.035,Math.min(...r.slice(3,6))*.17);
     if(ax>=0&&r[ax+3]>amount*2&&!r[8]){
       r[ax+3]-=amount;
       for(let i=0;i<3;i++)r[i]-=f.n[i]*amount/2;
     }else{
       for(let i=0;i<3;i++)r[i]-=f.n[i]*amount;
     }
   }
 }
 return {rows,before,passes:pass,remaining:coplanarConflicts(rows).length};
}
// Test actual solid volume against sampled cylindrical rubber wheel surface.
// Wheel pair and chassis retain original layout; this covers neutral pose,
// and optional caller-supplied suspension offset (in cell units).
export function containsSolid(row,point,tol=.002){
 const p=rotate(row,sub(point,row),true).map((n,i)=>n/row[i+3]);
 if(p.some(v=>Math.abs(v)>.5-tol))return false;
 return !row[8]||p[1]<p[2]-tol;
}
