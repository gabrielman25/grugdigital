// Small, single-buffer GLB adapter for Grug Studio exports and Grug Clothes Kit garments.
// Keep the original meshes, textures and clip samples in their native representation.
const sizes={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
const arrays={5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
const comp=new Map(Object.entries(arrays).map(([k,v])=>[v,+k]));
const align=n=>(n+3)&~3;
export class Model{
  constructor(source){
    const u=source instanceof Uint8Array?source:new Uint8Array(source);
    const dv=new DataView(u.buffer,u.byteOffset,u.byteLength),n=dv.getUint32(12,true);
    if (dv.getUint32(0,true)!==0x46546C67||dv.getUint32(8,true)!==u.byteLength) throw Error('Bad GLB header');
    this.j=JSON.parse(new TextDecoder().decode(u.subarray(20,n+20)));
    this.parts=this.j.bufferViews.map(({byteOffset=0,byteLength,byteStride})=>{
      if(byteStride)throw Error('Expected separate vertex buffers');
      return u.subarray(28+n+byteOffset,28+n+byteOffset+byteLength);
    });
  }
  data(i,unit=false){
    const a=this.j.accessors[i],b=this.parts[a.bufferView],A=arrays[a.componentType];
    const src=new A(b.buffer,b.byteOffset+(a.byteOffset||0),a.count*sizes[a.type]);
    if(unit&&a.normalized)return Float32Array.from(src,n=>n/(a.componentType===5121?255:65535));
    return src;
  }
  view(a,target){
    const b=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
    this.parts.push(b);
    return this.j.bufferViews.push({buffer:0,byteLength:b.byteLength,...(target?{target}:{})})-1;
  }
  attr(a,type,limits=false,target=34962){
    const m=sizes[type],desc={bufferView:this.view(a,target),componentType:comp.get(a.constructor),type,count:a.length/m};
    if(!desc.componentType || !Number.isInteger(desc.count))throw Error('Invalid vertex buffer');
    if(limits){
      const min=Array(m).fill(Infinity),max=Array(m).fill(-Infinity);
      for(let i=0;i<a.length;i++){const k=i%m;min[k]=Math.min(min[k],a[i]);max[k]=Math.max(max[k],a[i]);}
      Object.assign(desc,{min,max});
    }
    return this.j.accessors.push(desc)-1;
  }
  texture(name,bytes,kind='image/png'){
    const j=this.j;
    const source=j.images.push({bufferView:this.view(bytes),mimeType:kind,name})-1;
    const sampler=this.filter??=j.samplers.push({magFilter:9729,minFilter:9987,wrapS:33071,wrapT:33071})-1;
    return {index:j.textures.push({source,sampler})-1};
  }
  material(name,tex){
    const map=(key)=>this.texture(name+'_'+key,tex[key],tex[key][0]===255?'image/jpeg':'image/png');
    const m={name,pbrMetallicRoughness:{baseColorTexture:map('color'),metallicFactor:0,roughnessFactor:.84}};
    if(tex.normal)m.normalTexture={...map('normal'),scale:.65};
    if(tex.orm)Object.assign(m.pbrMetallicRoughness,{metallicRoughnessTexture:map('orm'),metallicFactor:1,roughnessFactor:1});
    return this.j.materials.push(m)-1;
  }
  geometry(i){
    const m=this.j.meshes[i].primitives[0],a=m.attributes;
    return {p:this.data(a.POSITION,true),n:this.data(a.NORMAL,true),uv:this.data(a.TEXCOORD_0,true),idx:this.data(m.indices),
      joints:a.JOINTS_0!=null?this.data(a.JOINTS_0):null,weights:a.WEIGHTS_0!=null?this.data(a.WEIGHTS_0,true):null,mat:m.material};
  }
  writeGeometry(i,g){
    const a={POSITION:this.attr(g.p,'VEC3',true),NORMAL:this.attr(g.n,'VEC3'),TEXCOORD_0:this.attr(g.uv,'VEC2')};
    if(g.joints){a.JOINTS_0=this.attr(g.joints,'VEC4');a.WEIGHTS_0=this.attr(g.weights,'VEC4');}
    if(g.tangent)a.TANGENT=this.attr(g.tangent,'VEC4');
    const indices=this.attr(g.idx,'SCALAR',false,34963);
    this.j.meshes[i].primitives[0]={attributes:a,indices,material:g.mat};
  }
  bindMesh(name,geometry){
    const j=this.j,index=j.meshes.push({name,primitives:[]})-1;
    this.writeGeometry(index,geometry);
    j.scenes[0].nodes.push(j.nodes.push({name,mesh:index,skin:0})-1);
  }
  finish(){
    const j=this.j;
    // Compact any replaced accessors and views. Never include a hidden second copy of the model.
    const collect=(source,fn)=>{
      const map=new Map(),out=[];
      fn(id=>{if(!map.has(id)){map.set(id,out.length);out.push(source[id]);}return map.get(id);});
      return out;
    };
    j.accessors=collect(j.accessors,put=>{
      for(const m of j.meshes)for(const p of m.primitives){
        for(const k of Object.keys(p.attributes))p.attributes[k]=put(p.attributes[k]);
        p.indices=put(p.indices);
      }
      for(const a of j.animations||[])for(const s of a.samplers){s.input=put(s.input);s.output=put(s.output);}
      for(const s of j.skins||[])s.inverseBindMatrices=put(s.inverseBindMatrices);
    });
    const ordered=[];
    const mapView=new Map();
    const take=i=>{
      if(!mapView.has(i)){mapView.set(i,ordered.length);ordered.push(this.parts[i]);}
      return mapView.get(i);
    };
    for(const a of j.accessors)a.bufferView=take(a.bufferView);
    for(const im of j.images)im.bufferView=take(im.bufferView);
    let n=0;
    j.bufferViews=Array.from(mapView.keys(),i=>{const v={...j.bufferViews[i],byteOffset:n};n+=align(v.byteLength);return v;});
    j.buffers=[{byteLength:n}];
    const txt=new TextEncoder().encode(JSON.stringify(j)),len=align(txt.length),off=28+len;
    const bytes=new Uint8Array(off+n),dv=new DataView(bytes.buffer);
    const w=(i,v)=>dv.setUint32(i,v,true);
    w(0,0x46546c67);w(4,2);w(8,bytes.length);w(12,len);w(16,0x4e4f534a);
    bytes.fill(32,20,20+len);bytes.set(txt,20);w(20+len,n);w(24+len,0x004e4942);
    ordered.forEach((v,i)=>bytes.set(v,off+j.bufferViews[i].byteOffset));
    return bytes;
  }
}
export function normals(n){
  for(let i=0;i<n.length;i+=3){const k=Math.hypot(n[i],n[i+1],n[i+2])||1;n[i]/=k;n[i+1]/=k;n[i+2]/=k;}
  return n;
}
export function tangents({p,n,uv,idx}){
  const t=new Float32Array(p.length),b=new Float32Array(p.length),out=new Float32Array(p.length/3*4);
  for(let h=0;h<idx.length;h+=3){
    const i=idx[h],j=idx[h+1],k=idx[h+2],u=uv[2*j]-uv[2*i],v=uv[2*j+1]-uv[2*i+1],r=uv[2*k]-uv[2*i],s=uv[2*k+1]-uv[2*i+1],sign=Math.sign(u*s-r*v);
    for(let a=0;a<3;a++){
      const e=p[3*j+a]-p[3*i+a],f=p[3*k+a]-p[3*i+a],dt=(e*s-f*v)*sign,db=(f*u-e*r)*sign;
      t[3*i+a]+=dt;t[3*j+a]+=dt;t[3*k+a]+=dt;b[3*i+a]+=db;b[3*j+a]+=db;b[3*k+a]+=db;
    }
  }
  for(let i=0;i<p.length;i+=3){
    const x=n[i],y=n[i+1],z=n[i+2],d=x*t[i]+y*t[i+1]+z*t[i+2];
    let a=t[i]-x*d,c=t[i+1]-y*d,e=t[i+2]-z*d,l=Math.hypot(a,c,e);
    if(l<1e-8){a=Math.abs(x)<.9?0:-z;c=Math.abs(x)<.9?z:0;e=Math.abs(x)<.9?-y:x;l=Math.hypot(a,c,e)||1;}
    const h=(y*e-z*c)*b[i]+(z*a-x*e)*b[i+1]+(x*c-y*a)*b[i+2]<0?-1:1;
    out.set([a/l,c/l,e/l,h],i/3*4);
  }
  return out;
}
