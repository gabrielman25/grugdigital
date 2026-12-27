/* Core glTF 2.0 writer for the single textured mesh shown in the editor.
   The recipe in extras also lets Pet Maker reopen its own downloads offline. */
(() => {
  'use strict';
  const {extent,base64}=PetModel;
  // All model canvases use sRGB. WebKit's encoder adds an iCCP profile,
  // which triggers IMAGE_FEATURES_UNSUPPORTED in the Khronos validator.
  // Retain the original image data and CRCs, including indexed transparency.
  function png(canvas){
    const encoded=base64(canvas.toDataURL('image/png').split(',')[1]);
    const view=new DataView(encoded.buffer,encoded.byteOffset,encoded.byteLength);
    let dest=8;
    for(let pos=8;pos<encoded.length;){
      const end=pos+12+view.getUint32(pos);
      const tag=String.fromCharCode(...encoded.subarray(pos+4,pos+8));
      if(['IHDR','PLTE','tRNS','IDAT','IEND'].includes(tag)){
        if(pos!==dest)encoded.copyWithin(dest,pos,end);
        dest+=end-pos;
      }
      pos=end;
    }
    return encoded.subarray(0,dest);
  }
  const magic=0x46546c67,jsonTag=0x4e4f534a,binTag=0x004e4942;
  const align=x=>(x+3)&~3;
  function glb(model,encodedTexture){
    const {p,n,uv,index,map,name,material,design}=model;
    const parts=[],views=[],accessors=[];
    let length=0;
    function append(array,target){
      const bytes=new Uint8Array(array.buffer,array.byteOffset,array.byteLength);
      const info={buffer:0,byteOffset:length,byteLength:bytes.byteLength};
      if(target)info.target=target;
      views.push(info);
      parts.push({bytes,offset:length});length+=align(bytes.byteLength);
      return views.length-1;
    }
    function add(array,type,components,bounds){
      const indices=array instanceof Uint16Array;
      const entry={bufferView:append(array,indices?34963:34962),componentType:indices?5123:5126,
        count:array.length/components,type};
      if(bounds) { entry.min=bounds.min;entry.max=bounds.max; }
      return accessors.push(entry)-1;
    }
    const attributes={POSITION:add(p,'VEC3',3,extent(p)),NORMAL:add(n,'VEC3',3),TEXCOORD_0:add(uv,'VEC2',2)};
    const primitive={attributes,indices:add(index,'SCALAR',1),material:0};
    // Every animation value is a morph weight. Exact same timing and
    // relative positions as the preview. Static export simply omits them.
    const mesh={name,primitives:[primitive]};
    const motion={};
    if(model.blink){
      const {delta,times,values}=model.blink;
      primitive.targets=[{POSITION:add(delta,'VEC3',3,extent(delta))}];
      mesh.weights=[0];mesh.extras={targetNames:['Blink']};
      const keys=(array,bounds)=>{
        const cast=Float32Array.from(array);
        const info={bufferView:append(cast),componentType:5126,count:cast.length,type:'SCALAR'};
        if(bounds){info.min=[Math.min(...cast)];info.max=[Math.max(...cast)];}
        return accessors.push(info)-1;
      };
      motion.animations=[{name:'Blink',channels:[{sampler:0,target:{node:0,path:'weights'}}],
        samplers:[{input:keys(times,true),output:keys(values,false),interpolation:'LINEAR'}]}];
    }
    const textureView=append(encodedTexture||png(map)),filter=model.nearest?9728:9729;
    const source=PetDesign.hasGrug(design)?(design.type==='psx'?'Grug Digital PS1 creatures':
      'Kenney Cube Pets 2.0 (CC0) + Grug Digital PS1 features'):'Kenney Cube Pets 2.0 (CC0)';
    const doc={
      asset:{version:'2.0',generator:'Grug Digital Pet Maker',extras:{source}},
      scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name,extras:{petMaker:1,design}}],
      meshes:[mesh],...motion,
      materials:[{name:model.nearest?'PSX Pixel':'Plastic',doubleSided:true,
        extras:{surface:design.surface,finish:model.nearest?'matte':design.finish},pbrMetallicRoughness:{
        baseColorTexture:{index:0},roughnessFactor:material.roughness,metallicFactor:material.metalness
      }}],
      samplers:[{magFilter:filter,minFilter:filter,wrapS:33071,wrapT:33071}],
      textures:[{sampler:0,source:0}],images:[{bufferView:textureView,mimeType:'image/png',name:'Coat'}],
      buffers:[{byteLength:length}],bufferViews:views,accessors
    };
    const json=new TextEncoder().encode(JSON.stringify(doc)), header=align(json.byteLength);
    const binOffset=28+header, bytes=new Uint8Array(binOffset+length), view=new DataView(bytes.buffer);
    const word=(i,value)=>view.setUint32(i,value,true);
    word(0,magic);word(4,2);word(8,bytes.length);
    word(12,header);word(16,jsonTag);bytes.fill(32,20,20+header);bytes.set(json,20);
    word(20+header,length);word(24+header,binTag);
    for(const {offset,bytes:chunk} of parts)bytes.set(chunk,binOffset+offset);
    return bytes;
  }
  async function reopen(file){
    // Read only our small JSON recipe. Never load arbitrary geometry or URIs.
    const error='Choose a GLB you saved in this Pet Maker.';
    if(!file||file.size<28||file.size>8*1024*1024)throw Error(error);
    const header=new DataView(await file.slice(0,20).arrayBuffer());
    const word=offset=>header.getUint32(offset,true),size=word(12);
    if(word(0)!==magic||word(4)!==2||word(8)!==file.size||word(16)!==jsonTag||
       size>65536||size+28>file.size)throw Error(error);
    let data;
    try{data=JSON.parse(await file.slice(20,20+size).text());}catch{throw Error(error);}
    const extras=data?.nodes?.[0]?.extras;
    if(extras?.petMaker!==1)throw Error(error);
    return PetDesign.validate(extras.design);
  }
  function save(file){
    const url=URL.createObjectURL(file);
    const a=Object.assign(document.createElement('a'),{download:file.name,href:url});
    document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  function file(model,kind,photo) {
    const mix=PetDesign.mixes.find(x=>x.label===model.name);
    const filename='pet-'+(model.design.type==='psx'?'psx-':'')+
      (mix?mix.label.toLowerCase():model.design.id)+'-'+model.design.surface;
    if(kind==='glb')return new File([glb(model)],filename+'.glb',{type:'model/gltf-binary'});
    return new File([png(kind==='texture'?model.map:photo())],filename+'-'+kind+'.png',{type:'image/png'});
  }
  window.PetFiles={glb,png,save,file,reopen};
})();
