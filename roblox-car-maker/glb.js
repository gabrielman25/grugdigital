// Static glTF 2.0 proof. One shared cube primitive per material. Metric scale
// follows Asset Studio's world calibration. No scene props or physics boxes.
import {BoxGeometry,Color} from '../character/stylized/vendor/three/build/three.module.js';
import {assemblies,visualNames,rgb,isLit,scaled} from './layout.js';
import {studsPerMeter,DEFAULT_SCALE} from '../asset-studio/voxel/world.js';
import {title} from './recipe.js';
export function glb(c,m) {
  const unit=1/studsPerMeter(DEFAULT_SCALE);
  const meters=row=>row.map(x=>x*unit);
  const cube=new BoxGeometry(1,1,1);
  const data=[cube.attributes.position.array,cube.attributes.normal.array,cube.index.array];
  const binSize=data.reduce((sum,buffer)=>sum+buffer.byteLength,0);
  let offset=0;
  const doc={
    asset:{version:'2.0',generator:'Grug Roblox Car Maker'},scene:0,
    scenes:[{name:title(c),nodes:[]}],nodes:[],materials:[],meshes:[],
    accessors:[
      {bufferView:0,componentType:5126,count:24,type:'VEC3',min:[-.5,-.5,-.5],max:[.5,.5,.5]},
      {bufferView:1,componentType:5126,count:24,type:'VEC3'},
      {bufferView:2,componentType:5123,count:36,type:'SCALAR'}
    ],
    buffers:[{byteLength:binSize}],
    bufferViews:data.map((a,i)=>{
      const byteOffset=offset;offset+=a.byteLength;
      return {buffer:0,byteOffset,byteLength:a.byteLength,target:i===2?34963:34962};
    })
  };
  const map=new Map();
  for(const {id,p,rows}of assemblies(c,m)){
    const group={name:id,translation:meters(p),children:[]};
    doc.scenes[0].nodes.push(doc.nodes.length);doc.nodes.push(group);
    for(const row of rows){
      const k=row[6];
      if(!map.has(k)) {
        const index=doc.materials.length,name=visualNames[k];
        const linear=new Color(rgb(c,k)).toArray();
        const material={name,pbrMetallicRoughness:{baseColorFactor:[...linear,k===9?.77:1],metallicFactor:k===12?.32:0,roughnessFactor:k===9?.22:.71}};
        if(k===9)material.alphaMode='BLEND';
        if(isLit(k,c))material.emissiveFactor=linear.map(x=>x*.32);
        doc.materials.push(material);
        doc.meshes.push({name,primitives:[{attributes:{POSITION:0,NORMAL:1},indices:2,material:index}]});
        map.set(k,index);
      }
      const values=meters(scaled(row));
      group.children.push(doc.nodes.length);
      doc.nodes.push({mesh:map.get(k),translation:values.slice(0,3),scale:values.slice(3)});
    }
  }
  const text=new TextEncoder().encode(JSON.stringify(doc));
  const size=(text.length+3)&~3;
  const out=new Uint8Array(28+size+binSize),v=new DataView(out.buffer);
  [0x46546c67,2,out.length,size,0x4e4f534a].forEach((a,i)=>v.setUint32(i*4,a,true));
  out.fill(32,20,20+size);out.set(text,20);
  v.setUint32(20+size,binSize,true);v.setUint32(24+size,0x004e4942,true);
  offset=28+size;
  for(const a of data){
    out.set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength),offset);offset+=a.byteLength;
  }
  cube.dispose();
  return out;
}
