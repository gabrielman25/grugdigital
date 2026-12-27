/* Two surface treatments of the same asset. The Grug worker supplies
   original PSX paint and an undithered paint from the same creature. Cubes
   retain Kenney's mapped components, colors, pattern projection and eyes. */
(() => {
  'use strict';
  const grain=Object.fromEntries(Object.entries(PET_ASSETS.grains).map(([key,s])=>
    [key,Uint8Array.from(atob(s),c=>c.charCodeAt(0))]));
  const response=id=>{
    if(['parrot','chick','penguin'].includes(id))return grain.feather;
    if(['polar','bunny','koala','panda'].includes(id))return grain.wool;
    if(['pig','elephant','fish','crab','caterpillar'].includes(id))return grain.skin;
    return grain.fur;
  };

  // Paint 16 actual texels per projected face. Keep Grug's eye islands at
  // their native density and the legacy UV map stable for editable GLBs.
  // Apply the same 5-bit RGB, sRGB transfer and ordered dither as the source
  // PSX generator. PET_PAINT and the material fields come from bake.cjs.
  function pixelCube(base,id){
    const S=64,col=new Uint8Array(S*S*4),lit=new Uint8Array(S*S*3);
    const emi=new Uint8Array(S*S*3),feel=response(id);
    for(let y=0;y<S;y++)for(let x=0;x<S;x++){
      const k=(y*S+x),src=((y*8+4)*512+x*8+4)*4;
      if(!base[src+3])continue;
      col.set(base.subarray(src,src+4),k*4);
      let tone=1;
      if(x<48&&y<32){
        const face=(y>=16?3:0)+Math.floor(x/16);
        tone=feel[256*face+16*(y%16)+x%16]/192;
      }
      // Encode the response of Grug's fur, feather, wool or skin shader
      // in its light channel. The source ramp already includes its shading.
      lit[k*3]=255;
      lit[k*3+1]=Math.max(0,Math.min(255,Math.round((1.28+(tone-1)/.75)*127.5)));
    }
    const pixels=PET_PAINT({S,col,lit,emi},{}).px;
    // Expand each authentic low-resolution texel to an aligned 8px square.
    // Copy whole RGBA words so this is identical on either byte order.
    const input=new Uint32Array(pixels.buffer,pixels.byteOffset,pixels.length/4);
    const output=new Uint32Array(base.buffer,base.byteOffset,base.length/4);
    for(let y=0;y<512;y++)for(let x=0;x<512;x++){
      output[y*512+x]=input[(y>>3)*S+(x>>3)];
    }
  }

  // Smooth only coincident source normals that face similar directions.
  // No vertex moves. A hard cube corner stays hard. Face seams remain split
  // in the UVs and the original triangle and index buffers stay intact.
  function smoothNormals(p,n){
    const sets=new Map(),out=n.slice();
    for(let i=0;i<p.length;i+=3){
      const key=Math.round(1e5*p[i])+','+Math.round(1e5*p[i+1])+','+Math.round(1e5*p[i+2]);
      if(!sets.has(key))sets.set(key,[]);
      sets.get(key).push(i);
    }
    for(const group of sets.values()){
      if(group.length<2)continue;
      for(const i of group){
        let x=0,y=0,z=0;
        for(const j of group){
          const dot=n[i]*n[j]+n[i+1]*n[j+1]+n[i+2]*n[j+2];
          if(dot<.46)continue;
          x+=n[j];y+=n[j+1];z+=n[j+2];
        }
        const len=Math.hypot(x,y,z);
        if(len>1e-6){out[i]=x/len;out[i+1]=y/len;out[i+2]=z/len;}
      }
    }
    return out;
  }
  // A single morph target squeezes each eye about its own vertical center.
  // The source positions are immutable. No ear, face, body or foot moves.
  function blinkTarget(p,eyeIds){
    const low=[0,Infinity,Infinity],high=[0,-Infinity,-Infinity];
    const affected=[],delta=new Float32Array(p.length);
    for(let v=0;v<eyeIds.length;v++){
      const eye=eyeIds[v];if(!eye)continue;
      const j=3*v+1;affected.push(j);
      low[eye]=Math.min(low[eye],p[j]);high[eye]=Math.max(high[eye],p[j]);
    }
    if(!affected.length)return null;
    for(const j of affected){
      const id=eyeIds[(j-1)/3],pivot=(low[id]+high[id])*.5;
      delta[j]=(pivot-p[j])*.88;
    }
    return {delta,affected,times:[0,1.28,1.37,1.41,1.54,3.6],values:[0,0,1,1,0,0]};
  }
  function apply(model){
    const {surface,finish}=model.design;
    model.nearest=surface==='pixel';
    model.material=model.nearest?{roughness:1,metalness:0}:PetDesign.finishes[finish];
    if(!model.nearest)model.n=smoothNormals(model.p,model.n);
    model.blink=model.design.blink?blinkTarget(model.p,model.eyeIds):null;
    return model;
  }
  window.PetMaterials={pixelCube,apply};
})();
