/* One model pipeline for live preview, photos, and GLB. All three paths receive
   the same positions, UVs, normals, material and single sRGB texture atlas. */
(() => {
  'use strict';
  const {parts,ramps,eyes,patterns,families}=PET_ASSETS;
  const {forms,validate,name}=PetDesign;
  const base64 = text => Uint8Array.from(atob(text),c=>c.charCodeAt(0));
  const samples=ramps.map(base64);
  const sourceCache=new Map(), imageCache=new Map();
  const canvas=(width,height=width)=>Object.assign(document.createElement('canvas'),{width,height});
  const color = hex => hex.match(/[a-f0-9]{2}/gi).map(n=>parseInt(n,16));
  const rgbHex = rgb => '#'+Array.from(rgb,x=>x.toString(16).padStart(2,'0')).join('');
  // The source sheets use 1-channel masks and 4-channel eye islands.
  // Keep these CPU bytes available to both browsers and Studio workers.
  function unpack(src,channels,size){
    if(imageCache.has(src))return imageCache.get(src);
    const bytes=base64(src),pixels=new Uint8Array(size*channels);
    let offset=0;
    for(let i=0;i<bytes.length;){
      const flag=bytes[i++],n=(flag&127)+1;
      if(flag&128){
        const end=offset+n*channels;
        while(offset<end)for(let c=0;c<channels;c++)pixels[offset++]=bytes[i+c];
        i+=channels;
      }else{
        const len=n*channels;
        pixels.set(bytes.subarray(i,i+len),offset);
        offset+=len;i+=len;
      }
    }
    if(offset!==pixels.length)throw Error('The pet texture could not be read.');
    imageCache.set(src,pixels);
    return pixels;
  }
  function part(id,slot){
    const key=id+'/'+slot;
    if(sourceCache.has(key)) return sourceCache.get(key);
    const {i,v,main,legs}=parts[id][slot],vertices=[];
    const view=new DataView(base64(v).buffer), indices=new Uint16Array(base64(i).buffer);
    for(let j=0;j<view.byteLength;j+=11){
      const xyz=[0,2,4].map(o=>view.getInt16(j+o,true)/10000);
      const normal=[6,7,8].map(o=>view.getInt8(j+o)/127);
      vertices.push({xyz,normal,cell:view.getUint8(j+9),tone:view.getUint8(j+10)/2});
    }
    const out={vertices,indices,main,legs:legs?base64(legs):null};
    sourceCache.set(key,out);
    return out;
  }
  function selectedColors(d){
    const start=parts[d.id].body.main;
    const sample=key=>rgbHex(samples[key].subarray(192,195));
    const mark=d.marks==='native'?d.id:d.marks;
    const detail=parts[mark]?.marks?.main;
    const tip=parts[d.ears]?.ears?.main;
    return {coat:d.coat||sample(start),spot:d.spot||sample(detail??31),trim:d.trim||sample(tip??26)};
  }

  // Atlas: six projected coat tiles, the original Kenney ramps, tinted ramps
  // and (when selected) the Grug eye islands. Pixels use glTF's top-left origin.
  function atlas(d){
    const data=new Uint8ClampedArray(512*512*4);
    const {coat,spot,trim}=selectedColors(d);
    const stain=color(spot),body=part(d.id,'body');
    const mask=patterns[d.marks]?unpack(patterns[d.marks],1,384*256):null;
    const tints=[coat,spot,trim,...d.paws.map(hex=>hex||trim)].map(color);
    const bodyRamp=samples[body.main];
    const tones=body.vertices.filter(v=>v.cell===body.main).map(v=>v.tone);
    const lo=Math.min(...tones), hi=Math.max(...tones);
    const bands=samples.slice();
    for (const tint of tints) {
      const ramp=new Uint8ClampedArray(384);
      for (let y=0;y<128;y++) for(let c=0;c<3;c++){
        const ref=samples[17][y*3+c], mid=samples[17][64*3+c];
        ramp[y*3+c]=tint[c]*ref/mid;
      }
      bands.push(ramp);
    }
    // The lower left quarter keeps 8 texels of separation per source ramp.
    for(let b=0;b<bands.length;b++){
      const x=(b%32)*8, y0=b>=32?384:256;
      for(let y=0;y<128;y++)for(let k=0;k<8;k++){
        const i=((y+y0)*512+x+k)*4;
        for(let c=0;c<3;c++)data[i+c]=bands[b][y*3+c];
        data[i+3]=255;
      }
    }
    for(let y=0;y<256;y++) for(let x=0;x<384;x++){
      const axis=Math.floor(x/128), sign=y>=128?-1:1;
      const h=axis===1?sign:Math.min(1,Math.max(-1,((axis===0?x:y)%128-63.5)/60));
      const v=Math.min(127,Math.round(lo+(1-h)*.5*(hi-lo)));
      const ramp=d.coat?bands[32]:bodyRamp;
      // Kenney calls +X the pet's left. Only mask the Grug coat paint.
      // No source shape or eye is mirrored, and native markings stay intact.
      const left=axis===0?sign>0:axis===1?y%128>=64:x%128>=64;
      const visible=d.side==='both'||(d.side==='left')===left;
      const m=mask&&visible?mask[y*384+x]/255:0;
      const i=(y*512+x)*4;
      for(let c=0;c<3;c++) data[i+c]=ramp[v*3+c]*(1-m)+stain[c]*(1.05+h*.055)*m;
      data[i+3]=255;
    }
    const pixel=d.surface==='pixel';
    if(pixel)PetMaterials.pixelCube(data,d.id);
    if(eyes[d.eyes]){
      const source=unpack(eyes[d.eyes][d.surface],4,256*256);
      for(let y=0;y<256;y++)data.set(source.subarray(y*1024,y*1024+1024),((256+y)*512+256)*4);
    }
    if(typeof document==='undefined')return {width:512,height:512,data};
    const map=canvas(512),ctx=map.getContext('2d');
    const pixels=ctx.createImageData(512,512);
    pixels.data.set(data);ctx.putImageData(pixels,0,0);
    return map;
  }

  // Pick a cube-projection tile per triangle, using its geometric normal.
  function normalOf(a,b,c){
    const u=b.map((x,i)=>x-a[i]), v=c.map((x,i)=>x-a[i]);
    return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  }
  function tileOf(n){
    const abs=n.map(Math.abs), axis=abs.indexOf(Math.max(...abs));
    return n[axis]<0?axis+3:axis;
  }
  function project(xyz,tile){
    const p=[xyz[0],xyz[1]-.80625,xyz[2]], a=tile%3;
    const r=Math.max(...p.map(Math.abs));
    return [(a*128+64+60*p[(a+1)%3]/r)/512,
      ((tile>=3?192:64)+60*p[(a+2)%3]/r)/512];
  }
  function bandFor(d,slot,source,cell,main) {
    const base=parts[d.id].body.main;
    const same=source===d.id, primary=cell===main;
    const link=d.coat?32:base;
    if(slot==='marks'&&d.spot&&primary) return 33;
    if(slot==='ears'){
      if(primary&&(d.coat||!same)) return link;
      if(d.trim&&(!primary||['dog','bee','chick','pig','panda','caterpillar','penguin','parrot'].includes(source))) return 34;
    }
    if(slot==='tail'){
      if(primary&&(d.coat||!same)) return link;
      if(d.trim&&!primary) return 34;
    }
    if(slot==='extra'&&d.trim&&primary) return 34;
    if(slot==='feet'&&d.trim&&(!primary||cell!==base||['beaver','bunny','dog','elephant','hog','monkey','polar'].includes(d.id)))return 34;
    if(slot==='feet'&&d.coat&&cell===base)return 32;
    if(slot==='muzzle'&&cell===parts[source].body.main&&![31,17].includes(cell)&&(d.coat||!same))return link;
    return cell;
  }
  function builder(){
    const p=[],n=[],uv=[],idx=[],seen=new Map(),groups=[],eyeIds=[];
    const group=key=>groups.push({key,start:idx.length/3});
    function tri(a,b,c) {
      const cross=normalOf(a.xyz,b.xyz,c.xyz);
      const area=Math.hypot(...cross);
      if(area<1e-10)return; // coincident source triangles add no visible surface
      for(const vertex of [a,b,c]){
        const {xyz,normal,tex}=vertex;
        const len=Math.hypot(...normal);
        const good=len>1e-5?normal.map(x=>x/len):cross.map(x=>x/area);
        const eye=vertex.eye||(groups.at(-1)?.key==='eyes'?(xyz[0]>=0?1:2):0);
        const key=[...xyz,...good,...tex,eye].map(x=>Math.round(x*1e6)).join(',');
        if(!seen.has(key)){
          seen.set(key,p.length/3);
          p.push(...xyz);n.push(...good);uv.push(...tex);eyeIds.push(eye);
        }
        idx.push(seen.get(key));
      }
    }
    function end(d,map) {
      if(!p.length||p.length/3>65535)throw Error('Unexpected pet size.');
      let floor=Infinity;
      for(let j=1;j<p.length;j+=3)floor=Math.min(floor,p[j]);
      for(let j=1;j<p.length;j+=3)p[j]-=floor;
      return PetMaterials.apply({p:Float32Array.from(p),n:Float32Array.from(n),uv:Float32Array.from(uv),
        index:Uint16Array.from(idx),groups,design:d,name:name(d),map,eyeIds:Uint8Array.from(eyeIds)});
    }
    return {tri,end,group};
  }
  function grugEyes(target,id,scale){
    const mesh=new Float32Array(base64(eyes[id].mesh).buffer);
    const lo=[Infinity,Infinity,Infinity],hi=lo.map(v=>-v);
    for(let i=0;i<mesh.length;i+=8) for(let j=0;j<3;j++){
      const v=j===0?Math.abs(mesh[i]):mesh[i+j];
      lo[j]=Math.min(lo[j],v);hi[j]=Math.max(hi[j],v);
    }
    const k=.32/(hi[1]-lo[1]);
    const tri=[];
    for(let i=0;i<mesh.length;i+=8){
      const xyz=Array.from(mesh.slice(i,i+3));
      const sign=Math.sign(xyz[0]);
      xyz[0]=sign*((Math.abs(xyz[0])-(lo[0]+hi[0])/2)*k+.257);
      xyz[1]=(xyz[1]-(lo[1]+hi[1])/2)*k+.972;
      xyz[2]=(xyz[2]-(lo[2]+hi[2])/2)*k+.629;
      tri.push({xyz:xyz.map((v,j)=>v*scale[j]),
        normal:Array.from(mesh.slice(i+3,i+6),(v,j)=>v/scale[j]),
        tex:[(256+mesh[i+6])/512,(256+mesh[i+7])/512]});
      if(tri.length===3){target.tri(...tri);tri.length=0;}
    }
  }
  async function cube(d,only){
    const target=builder(), scale=forms[d.form], map=atlas(d);
    const slots={body:d.id,feet:d.id,ears:d.ears,marks:d.marks==='native'?d.id:d.marks,
      muzzle:d.muzzle,eyes:d.eyes,tail:d.tail,extra:d.extra};
    for(const [slot,id] of Object.entries(slots)){
      if(only && slot!==only)continue;
      target.group(slot);
      if(slot==='eyes'&&eyes[id]){grugEyes(target,id,scale);continue;}
      if(!parts[id]?.[slot]) continue;
      const {vertices,indices,main,legs}=part(id,slot);
      for(let j=0;j<indices.length;j+=3){
        const src=[vertices[indices[j]],vertices[indices[j+1]],vertices[indices[j+2]]];
        const projected=slot==='body'&&src[0].cell===main;
        const tile=projected ? tileOf(normalOf(...src.map(v=>v.xyz))) : 0;
        const vs=src.map(({xyz,normal,cell,tone})=>{
          const leg=legs?.[j/3];
          const b=leg!==undefined&&d.paws[leg]?35+leg:bandFor(d,slot,id,cell,main);
          const tex=projected?project(xyz,tile):
            [((b%32)*8+4)/512,((b>=32?384:256)+Math.max(.5,Math.min(127.5,tone)))/512];
          const point=xyz.slice();
          if(slot==='eyes'&&id!==d.id){
            point[2]=.64+(xyz[2]-.63);
            if(['pig','hog','cow','tiger','lion','fox','dog'].includes(d.muzzle)) point[1]+=.043;
          }
          return {xyz:point.map((v,i)=>v*scale[i]),normal:normal.map((v,i)=>v/scale[i]),tex};
        });
        target.tri(...vs);
      }
    }
    return target.end(d,map);
  }

  // Keep the full procedural build off the main thread, including on phones.
  // The standalone preview embeds the same two-output worker as a Blob.
  let worker, workerUrl, next=0, active=null, queued=null;
  const cache=new Map();
  function releaseWorkerUrl(){
    if(workerUrl){URL.revokeObjectURL(workerUrl);workerUrl=null;}
  }
  function failWorker(){
    releaseWorkerUrl();
    worker?.terminate();worker=null;
    complete(null,Error('The Grug model library could not load. Try a cube pet.'));
  }
  function start(job){
    active=job;
    // Some file viewers reject workers synchronously. Release the pending
    // request in that case so picking a different creature can start again.
    try{send(job);}catch{failWorker();}
  }
  function send(job){
    if(!worker){
      const inline=document.querySelector('#psx-worker');
      const url=inline?URL.createObjectURL(new Blob([inline.textContent],{type:'text/javascript'})):'creatures.js';
      // WebKit can still be reading the Blob when the constructor returns.
      if(inline)workerUrl=url;
      worker=new Worker(url);
      worker.onmessage=({data})=>{
        releaseWorkerUrl();
        if(!active||data.id!==active.n||(!data.err&&!data.r))return;
        if(data.err)complete(null,Error('This creature could not load. Try another pet.'));
        else complete(data.r);
      };
      worker.onerror=worker.onmessageerror=failWorker;
    }
    worker.postMessage({id:job.n,op:'make',q:job.request});
  }
  function complete(data,err){
    const job=active;
    active=null;
    if(job){
      if(err)job.reject(err);
      else {cache.set(job.key,data);if(cache.size>6)cache.delete(cache.keys().next().value);job.resolve(data);}
    }
    if(queued){const recent=queued;queued=null;start(recent);}
  }
  function generate(request){
    const key=JSON.stringify(request);
    if(cache.has(key))return Promise.resolve(cache.get(key));
    return new Promise((resolve,reject)=>{
      const job={n:++next,key,request,resolve,reject};
      if(active){
        if(queued)queued.reject(new DOMException('New selection','AbortError'));
        queued=job;
      }else start(job);
    });
  }
  async function psx(d){
    // Material and finish never reach the shape generator or its cache key.
    const {id,seed,type,finish,surface,blink,...params}=d;
    const result=await generate({prop:'monster/'+id,seed,params});
    const {pos,nrm,uv,idx}=result.prims[0],side=surface==='pixel'?result.S:result.S*2;
    const map=canvas(side);
    const ctx=map.getContext('2d'),pixels=ctx.createImageData(side,side);
    pixels.data.set(surface==='pixel'?result.px:result.smooth);
    ctx.putImageData(pixels,0,0);
    const target=builder(), bounds=extent(pos);
    const k=1.94/Math.max(...bounds.size);
    for(let i=0;i<idx.length;i+=3){
      target.tri(...[idx[i],idx[i+1],idx[i+2]].map(j=>({
        eye:result.eyeParts[i/3],xyz:[pos[j*3]*k,pos[j*3+1]*k,pos[j*3+2]*k],
        normal:Array.from(nrm.slice(j*3,j*3+3)),
        tex:Array.from(uv.slice(j*2,j*2+2),x=>Math.min(1,Math.max(0,x)))
      })));
    }
    return target.end(d,map);
  }
  function extent(p){
    const min=[Infinity,Infinity,Infinity],max=min.map(v=>-v);
    for(let i=0;i<p.length;i++){
      const j=i%3;min[j]=Math.min(min[j],p[i]);max[j]=Math.max(max[j],p[i]);
    }
    return {min,max,size:max.map((v,i)=>v-min[i]),center:max.map((v,i)=>(v+min[i])*.5)};
  }
  async function build(raw,only){
    const d=validate(raw);
    return d.type==='psx'?psx(d):cube(d,only);
  }
  window.PetModel={build,extent,selectedColors,canvas,base64};
})();
