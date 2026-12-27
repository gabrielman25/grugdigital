import { Model, normals, tangents } from './binary.mjs';
import { Quaternion, Vector3 } from '../engines/tools.mjs';
const add=(p,q)=>p.map((a,i)=>a+q[i]), sub=(p,q)=>p.map((a,i)=>a-q[i]);
const origin=[0,0,0], turn=([x,y,z])=>[-x,y,-z];
const r6=['HumanoidRootPart','Torso','Head','Right Arm','Left Arm','Right Leg','Left Leg'];
const transfer={LowerTorso:1,UpperTorso:1,Head:2,LeftUpperArm:4,LeftLowerArm:4,LeftHand:4,LeftUpperLeg:6,LeftLowerLeg:6,LeftFoot:6,RightUpperArm:3,RightLowerArm:3,RightHand:3,RightUpperLeg:5,RightLowerLeg:5,RightFoot:5};
const center=['LowerTorso','UpperTorso','Head','RightUpperArm','LeftUpperArm','RightUpperLeg','LeftUpperLeg'];
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const normalized=q=>new Quaternion().fromArray(q).normalize();
function absolute(nodes){
  const world=[],parents=[];
  nodes.forEach((n,i)=>(n.children||[]).forEach(j=>parents[j]=i));
  for(let i=0;i<nodes.length;i++)world.push(add(nodes[i].translation||origin,world[parents[i]]||origin));
  return {world,parents};
}
function skin(g,rig,pivots){
  const matrices=new Float32Array(pivots.length*16);
  pivots.forEach(([x,y,z],i)=>matrices.set([1,0,0,0,0,1,0,0,0,0,1,0,-x,-y,-z,1],i*16));
  g.j.skins=[{name:rig,joints:pivots.map((p,i)=>i+(rig==='R15'?1:0)),skeleton:rig==='R15'?1:0,inverseBindMatrices:g.attr(matrices,'MAT4',false,null)}];
}
// Subdivide only triangles crossing a bend. This preserves every authored face UV and the complete block silhouette.
// Linear weight bands can then flex with the actual R15 arm, hand, leg, foot and waist joints.
function split(d,levels){
  const pts=[],idx=[];
  for(let i=0;i<d.p.length/3;i++)pts.push([...d.p.subarray(i*3,i*3+3),...d.n.subarray(i*3,i*3+3),...d.uv.subarray(i*2,i*2+2)]);
  let tris=Array.from(d.idx);
  for(const y of levels){
    const next=[],cache=new Map();
    const cut=(a,b)=>{
      if(a>b)[a,b]=[b,a];
      const key=a+':'+b;
      if(!cache.has(key)){
        const A=pts[a],B=pts[b],f=(y-A[1])/(B[1]-A[1]);
        const p=A.map((x,k)=>x+(B[k]-x)*f);p[1]=y;
        cache.set(key,pts.push(p)-1);
      }
      return cache.get(key);
    };
    for(let t=0;t<tris.length;t+=3){
      const f=tris.slice(t,t+3),ys=f.map(i=>pts[i][1]);
      if(Math.min(...ys)>=y-1e-6||Math.max(...ys)<=y+1e-6){next.push(...f);continue;}
      const left=[],right=[];
      for(let k=0;k<3;k++){
        const a=f[k],b=f[(k+1)%3],u=pts[a][1]-y,v=pts[b][1]-y;
        if(u<=1e-6)left.push(a);
        if(u>=-1e-6)right.push(a);
        if((u>1e-6&&v< -1e-6)||(v>1e-6&&u< -1e-6)){const a0=cut(a,b);left.push(a0);right.push(a0);}
      }
      for(const poly of [left,right])for(let i=1;i<poly.length-1;i++)next.push(poly[0],poly[i],poly[i+1]);
    }
    tris=next;
  }
  d.p=Float32Array.from(pts.flatMap(v=>v.slice(0,3)));d.n=normals(Float32Array.from(pts.flatMap(v=>v.slice(3,6))));
  d.uv=Float32Array.from(pts.flatMap(v=>v.slice(6)));d.idx=pts.length<65536?new Uint16Array(tris):new Uint32Array(tris);
}
function underlay(d,index,top,bottom){
  // The source garments narrow at the inner sleeves and waistband. Only inset hidden sections.
  // Leave hands, feet, head, the original template UVs and all texture-only looks untouched.
  if(index<1||index>6||index===2)return;
  const arm=index===3||index===4,leg=index===5||index===6;
  if((arm&&!top)||(leg&&!bottom)||(index===1&&!top&&!bottom))return;
  const edge=arm?(['Polo','TShirt'].includes(top.name)?.18:-.74):
    leg?(['Shorts','SportShorts','Skirt'].includes(bottom.name)?-2:-2.65):-1;
  if(arm||leg)split(d,[edge+.085,edge-.03]);
  if(index===1&&bottom)split(d,[-.69,-.54,-.44]);
  for(let k=0;k<d.p.length;k+=3){
    const x=d.p[k],y=d.p[k+1],z=d.p[k+2],c=arm?1.5*(index===3?1:-1):leg?.5*(index===5?1:-1):0;
    const w=arm||leg?smooth(edge-.03,edge+.085,y):Math.max(top?1:0,bottom?2.35*(1-smooth(-.65,-.44,y)):0);
    d.p[k]=x-(x-c)*(arm?.16:leg?.087:.047)*w;
    d.p[k+2]=z-z*(arm?.14:leg?.085:.055)*w;
    if(arm)d.p[k+1]=y-.045*smooth(.22,1,y);
  }
}
function bind(d,index,r15){
  const cuts=[];
  let main=index;
  if(r15){
    main=r15.id[center[index]];
    if(index===1)cuts.push([r15.piv[main][1],r15.id.LowerTorso,.15]);
    if(index>2){
      const arm=index<5,side=index%2?'Right':'Left';
      for(const end of (arm?['LowerArm','Hand']:['LowerLeg','Foot'])){
        const j=r15.id[side+end];cuts.push([r15.piv[j][1],j,end.startsWith('Lower')?.16:.09]);
      }
    }
    if(cuts.length)split(d,cuts.flatMap(([y,j,k])=>[y+k,y,y-k]));
  }
  const cnt=d.p.length/3;
  d.joints=new Uint8Array(cnt*4);d.weights=new Float32Array(cnt*4);
  for(let v=0;v<cnt;v++){
    const pos=d.p[v*3+1];let first=main,second=0,w=0;
    for(const [y,to,k] of cuts){
      if(pos>=y+k)break;
      if(pos<=y-k)first=to;
      else {second=to;w=1-smooth(y-k,y+k,pos);break;}
    }
    if(w>=1-1e-6){first=second;w=0}
    if(w<=1e-6)w=0;
    d.joints[v*4]=first;d.weights[v*4]=1-w;
    if(w>0){d.joints[v*4+1]=second;d.weights[v*4+1]=w;}
  }
}
function retarget(g,old,r15){
  // Quaternius clips supplied with Grug Studio. Preserve the original root path and timings.
  // Each shoulder/hip rotation is distributed across its own authored R15 chain.
  const {piv,id}=r15;
  for(const clip of g.j.animations){
    const source=clip.samplers,channels=clip.channels;
    const lookup=(n,k)=>source[channels.find(c=>c.target.node===n&&c.target.path===k).sampler];
    const output=[],samplers=[];
    for(let i=1;i<=6;i++){
      const dest=i===1?id.LowerTorso:id[center[i]],parent=i===1?origin:piv[i===2||i===3||i===4?id.UpperTorso:id.LowerTorso];
      const t=lookup(i,'translation'),q=lookup(i,'rotation'),tr=g.data(t.output),ro=g.data(q.output),len=tr.length/3;
      const pos=new Float32Array(tr.length),rot=new Float32Array(ro.length),bend=new Float32Array(ro.length),end=new Float32Array(ro.length);
      const offset=new Vector3(...sub(piv[dest],old[i]));
      for(let f=0;f<len;f++){
        const a=normalized(ro.subarray(4*f,4*f+4));
        const p=add([...tr.subarray(3*f,3*f+3)],offset.clone().applyQuaternion(a).toArray());
        pos.set(sub(p,parent),3*f);
        if(i>2){
          // Hinge signs differ for a knee and an elbow. The opposing rotations preserve the source limb's final direction.
          const arm=i<=4,pitch=Math.asin(Math.min(1,Math.abs(2*(a.x*a.w+a.y*a.z))));
          const angle=(arm?1:-1)*Math.min(.62,pitch*(arm?.52:.46));
          const hinge=v=>new Quaternion(Math.sin(v/2),0,0,Math.cos(v/2));
          a.multiply(hinge(-angle*.64));
          bend.set(hinge(angle).toArray(),f*4);end.set(hinge(-angle*.36).toArray(),f*4);
        }
        rot.set(a.toArray(),4*f);
      }
      const push=(joint,path,data,input)=>{
        const sampler=samplers.push({input,output:g.attr(data,path==='translation'?'VEC3':'VEC4',false,null),interpolation:'LINEAR'})-1;
        output.push({sampler,target:{node:joint+1,path}});
      };
      push(dest,'translation',pos,t.input);push(dest,'rotation',rot,q.input);
      if(i>2){
        const side=i%2?'Right':'Left',arm=i<5;
        push(id[side+(arm?'LowerArm':'LowerLeg')],'rotation',bend,q.input);
        push(id[side+(arm?'Hand':'Foot')],'rotation',end,q.input);
      }
    }
    clip.samplers=samplers;clip.channels=output;
  }
}
function garment(part,r15,hem){
  const model=new Model(part.model),d=model.geometry(0),j=model.j;
  if(j.skins?.[0].name!=='R15')throw Error('Expected the Grug clothes rig');
  const map=j.skins[0].joints.map(k=>r15?r15.id[j.nodes[k].name]:transfer[j.nodes[k].name]);
  const count=d.p.length/3,J=new Uint8Array(count*4),W=new Float32Array(count*4);
  d.p=d.p.slice();d.n=d.n.slice();d.uv=Float32Array.from(d.uv);
  for(let v=0;v<count;v++){
    const k=v*3,a=v*4;
    d.p[k]*=-1;d.p[k+2]*=-1;d.n[k]*=-1;d.n[k+2]*=-1;
    if(hem!=null){
      const tuck=.1*smooth(hem-.06,hem+.08,d.p[k+1]);
      d.p[k]-=Math.sign(d.p[k])*tuck*Math.min(1,Math.abs(d.p[k])/.4);
      d.p[k+2]-=Math.sign(d.p[k+2])*tuck*Math.min(1,Math.abs(d.p[k+2])/.25);
    }
    let num=0,total=0;
    for(let h=0;h<4;h++){
      const w=d.weights[a+h];if(w<=0)continue;
      const bone=map[d.joints[a+h]];
      let z=0;while(z<num&&J[a+z]!==bone)z++;
      if(z===num){J[a+num]=bone;num++;}
      W[a+z]+=w;total+=w;
    }
    if(!total)throw Error('Unweighted garment point');
    for(let h=0;h<num;h++)W[a+h]/=total;
  }
  d.joints=J;d.weights=W;normals(d.n);
  if(part.tex.normal)d.tangent=tangents(d);
  return d;
}
export function assemble(raw,{rig='R6',skeleton,top,bottom,hair,rigid=false}){
  const g=new Model(raw),j=g.j,src=j.nodes;
  if(src.slice(0,7).map(n=>n.name).join()!==r6.join())throw Error('Expected the Grug R6 body');
  const {world,parents}=absolute(src);
  let r15=null;
  if(rig==='R15'){
    if(skeleton?.length!==15)throw Error('Missing Grug clothes skeleton');
    const nodes=skeleton.map(n=>({...n,translation:turn(n.translation)}));
    const piv=absolute(nodes).world,id=Object.fromEntries(nodes.map((n,i)=>[n.name,i]));
    r15={piv,id};
    j.nodes=[{name:'HumanoidRootPart',children:[1]},...nodes.map(n=>({...n,...(n.children?{children:n.children.map(k=>k+1)}:{})}))];
    retarget(g,world,r15);
  } else if(!rigid)j.nodes=src.slice(0,7).map(({mesh,children,...n},i)=>({...n,...(i<2?{children:children.filter(c=>c<7)}:{})}));
  if(!rigid){
    j.scenes[0].nodes=[0];
    skin(g,rig,r15?r15.piv:world.slice(0,7));
    src.forEach((node,i)=>{
      if(node.mesh===undefined)return;
      const d=g.geometry(node.mesh),index=i<7?i:parents[i];
      d.p=Float32Array.from(d.p,(v,k)=>v+world[i][k%3]);
      if(i<7)underlay(d,index,top,bottom);
      bind(d,index,r15);
      if(j.materials[d.mat].normalTexture)d.tangent=tangents(d);
      g.writeGeometry(node.mesh,d);
      const name=(i<7?'Body_':'Accessory_')+node.name.replace(/\s/g,'');
      j.scenes[0].nodes.push(j.nodes.push({name,mesh:node.mesh,skin:0})-1);
    });
  }
  const append=(name,d,base)=>{
    if(rigid){
      const parent=base===2?2:1,mesh=j.meshes.push({name,primitives:[]})-1;
      d.p=Float32Array.from(d.p,(v,k)=>v-world[parent][k%3]);
      d.joints=null;d.weights=null;g.writeGeometry(mesh,d);
      (j.nodes[parent].children??=[]).push(j.nodes.push({name,mesh})-1);
    }else g.bindMesh(name,d);
  };
  if(hair){
    const d={p:hair.p,n:hair.n,uv:hair.uv,idx:hair.idx,mat:g.material('Hair',hair.tex)};
    bind(d,2,r15);append('Hair',d,2);
  }
  let hem;
  for(const part of [top,bottom]){
    if(!part)continue;
    if(rigid)throw Error('Rigid R6 is exported with classic clothing');
    const d=garment(part,r15,part===bottom?hem:null);
    if(part===top){hem=Infinity;for(let k=1;k<d.p.length;k+=3)hem=Math.min(hem,d.p[k]);}
    d.mat=g.material('Cloth_'+part.name,part.tex);
    append('Outfit_'+part.name,d,1);
  }
  j.asset.generator='Grug Avatar Maker';
  j.asset.extras={units:'1 unit = 1 stud. Y up, front -Z.',rig,source:'Grug Digital',motion:'Quaternius Universal Animation Library, CC0. '+(r15?'Retargeted from Grug R6 to the Grug Clothes Kit R15 skeleton.':'Grug R6 adaptation.'),outfit:[top,bottom].filter(Boolean).map(a=>a.name)};
  return g.finish();
}
