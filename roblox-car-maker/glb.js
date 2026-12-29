// Static glTF 2.0 proof. Shared cube and axle-aligned cylinder primitives. Metric scale
// follows Asset Studio's world calibration. No scene props or physics boxes.
import {BoxGeometry,CylinderGeometry,Color} from '../character/stylized/vendor/three/build/three.module.js';
import {assemblies,visualNames,rgb,isLit,scaled,cylinder,metallic} from './layout.js';
import {studsPerMeter,DEFAULT_SCALE} from '../asset-studio/voxel/world.js';
import {wedgeGeometry} from './primitive.js';
import {title} from './recipe.js';
export function glb(c,m) {
  const unit=1/studsPerMeter(DEFAULT_SCALE);
  // Normalize sub-nanometer trigonometric rounding across JS engines.
  const clean=x=>Number(x.toFixed(10)),meters=row=>row.map(x=>clean(x*unit));
  const cube=new BoxGeometry(1,1,1);
  const wheel=new CylinderGeometry(.5,.5,1,48).rotateZ(-Math.PI/2);
  const wedge=wedgeGeometry();
  const data=[cube,wheel,wedge].flatMap(g=>[g.attributes.position.array,g.attributes.normal.array,g.index.array]);
  const binSize=data.reduce((sum,buffer)=>sum+buffer.byteLength,0);
  let offset=0;
  const doc={
    asset:{version:'2.0',generator:'Grug Roblox Car Maker'},scene:0,
    scenes:[{name:title(c),nodes:[]}],nodes:[],materials:[],meshes:[],
    accessors:[cube,wheel,wedge].flatMap((g,i)=>[
      {bufferView:3*i,componentType:5126,count:g.attributes.position.count,type:'VEC3',min:[-.5,-.5,-.5],max:[.5,.5,.5]},
      {bufferView:3*i+1,componentType:5126,count:g.attributes.normal.count,type:'VEC3'},
      {bufferView:3*i+2,componentType:5123,count:g.index.count,type:'SCALAR'}
    ]),
    buffers:[{byteLength:binSize}],
    bufferViews:data.map((a,i)=>{
      const byteOffset=offset;offset+=a.byteLength;
      return {buffer:0,byteOffset,byteLength:a.byteLength,target:i%3===2?34963:34962};
    })
  };
  const map=new Map();
  for(const {id,p,rows}of assemblies(c,m)){
    const group={name:id,translation:meters(p),children:[]};
    doc.scenes[0].nodes.push(doc.nodes.length);doc.nodes.push(group);
    for(const row of rows){
      const k=row[6],key=k+(row[8]?100:0);
      if(!map.has(key)) {
        const index=doc.materials.length,name=visualNames[k];
        const linear=new Color(rgb(c,k)).toArray();
        const material={name,pbrMetallicRoughness:{baseColorFactor:[...linear,k===9?.77:1],metallicFactor:metallic(k)?.32:0,roughnessFactor:k===9?.22:.71}};
        if(k===9)material.alphaMode='BLEND';
        if(isLit(k,c))material.emissiveFactor=linear.map(x=>x*.32);
        doc.materials.push(material);
        const start=row[8]?6:cylinder(k)?3:0;
        doc.meshes.push({name,primitives:[{attributes:{POSITION:start,NORMAL:start+1},indices:start+2,material:index}]});
        map.set(key,index);
      }
      const values=meters(scaled(row));
      group.children.push(doc.nodes.length);
      const node={mesh:map.get(key),translation:values.slice(0,3),scale:values.slice(3)};
      if(row[8]===2)node.rotation=[0,1,0,0];else if(row[7])node.rotation=[clean(Math.sin(row[7]/2)),0,0,clean(Math.cos(row[7]/2))];
      doc.nodes.push(node);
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
  cube.dispose();wheel.dispose();wedge.dispose();
  return out;
}
