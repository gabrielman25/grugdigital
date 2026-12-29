import * as T from '../character/stylized/vendor/three/build/three.module.js';
// Roblox WedgePart: flat lower face, vertical back (+Z),
// sloping face from low front (-Z) to high back (+Z).
export function wedgeGeometry(){
 const V=[[-.5,-.5,-.5],[.5,-.5,-.5],[-.5,-.5,.5],[.5,-.5,.5],[-.5,.5,.5],[.5,.5,.5]];
 const faces=[[0,2,3],[0,3,1],[2,4,5],[2,5,3],[0,4,2],[1,3,5],[0,1,5],[0,5,4]];
 // Set outward normals by checking against a point inside this prism.
 const p=[],idx=[];
 for(const tri of faces){
   const [a,b,c]=tri.map(i=>new T.Vector3(...V[i]));
   if(b.clone().sub(a).cross(c.clone().sub(a)).dot(new T.Vector3(0,-.2,.2).sub(a))>0)tri.reverse();
   for(const i of tri){idx.push(idx.length);p.push(...V[i]);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
