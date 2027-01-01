// Local-only exports. No model or drawing is sent to a server. Generate one body at a time.
// File contents enter the ZIP in short blocks so a large collection need not retain all its JS buffers.
import { Zip, ZipPassThrough, ZipDeflate, strToU8 } from '../engines/tools.mjs';
import { assemble } from './rig.mjs';
import { Model } from './binary.mjs';
import * as S from './studio.mjs';
import * as O from './options.mjs';

const json=v=>JSON.stringify(v,null,2)+'\n';
export const cancelled=()=>new DOMException('Export stopped','AbortError');
const nextFrame=()=>new Promise(resolve=>setTimeout(resolve,0));
export function check(task){
  if(task?.stopped)throw cancelled();
}
const packStream=writer=>{
  const chunks=[],names=new Set();
  let error,closed=false,bytes=0;
  const zip=new Zip((err,b,done)=>{
    if(err){error=err;return}
    if(b.length){chunks.push(b);bytes+=b.length}
    if(done)closed=true;
  });
  // The shared ZIP directory contains only the entry headers. Release bytes of completed files.
  async function drain(){
    if(error)throw error;
    if(!chunks.length)return;
    const block=new Blob(chunks);
    chunks.length=0;
    if(writer)await writer.write(block);
    else parts.push(block);
  }
  const parts=[];
  async function add(name,data,task){
    check(task);
    if(names.has(name)||name.startsWith('/')||name.split('/').includes('..'))throw Error('Unexpected archive path');
    names.add(name);
    const raw=typeof data==='string'?strToU8(data):data;
    if(!(raw instanceof Uint8Array))throw Error('Missing export data');
    const entry=name.endsWith('.png')?new ZipPassThrough(name):new ZipDeflate(name,{level:3});
    entry.mtime=new Date(2026,0,1);
    zip.add(entry);
    const step=512*1024;
    for(let i=0;i<raw.length;i+=step){
      check(task);entry.push(raw.subarray(i,i+step),i+step>=raw.length);
      if(i&&i%(step*4)===0){await drain();await nextFrame()}
    }
    if(!raw.length)entry.push(raw,true);
    await drain();
  }
  async function finish(){
    zip.end();await drain();
    if(!closed)throw Error('ZIP could not be finalized');
    if(writer)await writer.close();
    return {bytes,files:names.size,blob:writer?null:new Blob(parts,{type:'application/zip'})};
  }
  return {add,finish,cancel:async()=>{try{zip.terminate()}catch{};if(writer)await writer.abort().catch(()=>{})}};
};

export function describe(r){
  return {
    name:r.name,rig:r.rig,skin:r.skin,head:window.GrugStudio.options().heads[r.head],
    hair:O.hairName(r.hair),face:O.faceName(r.face),collection:O.lineTitle(r.shirt),
    shirt:O.outfitName(r.shirt),pants:O.outfitName(r.pants),
    top:r.top?.name||null,bottom:r.bottom?.name||null
  };
}
/* unlocked with the jam kit's free code (src/jam-kit): its license goes in the README */
function jamTerms(){
  let code='';try{code=JSON.parse(localStorage.getItem('grug.packshack.license.v1')).code}catch{}
  const jam=globalThis.PackCodes?.jam;return jam&&String(code).startsWith('JAM')?['','LICENSE: the jam kit',jam.terms,'The image: https://grugdigital.com/static/pack-shack/jam/'+jam.image,'Any other project needs the commercial license: https://polysw.itch.io/pack-shack-license']:[];
}
function instructions(rigs,clothed){
  return ['Grug Avatar Maker','https://grugdigital.com/avatar-maker/','',
    'Open a GLB in Blender, Godot or another glTF 2.0 tool. The units correspond to studs. Up is +Y and forward is -Z.',
    'The Classic model wears the flat shirt and pants. Each original template is 585 × 559. The face decal is 1024 × 1024.',
    ...(clothed?['The 3D model has separate fitted meshes on the same armature. Look for Outfit_ in the scene. Its original clothing color, normal and material maps are embedded.']:[]),
    ...(rigs.includes('R6')?['','R6 in Roblox Studio',
      'Import the Studio R6 Classic GLB with 3D Importer. Use one stud per unit and turn off Merge Meshes. Keep the original part names.',
      'Use a copy of the model. Select it in a test place and run the supplied R6-setup.lua in the Command Bar. It replaces existing joints on the selection.',
      'The R6 setup script is only for the rigid Studio Classic file.']:[]),
    ...(rigs.includes('R15')?['','R15 uses the Grug Clothes Kit skeleton and motions adapted from the R6 set. Use the skinned GLB directly in your 3D tools.']:[]),
    '','Fitted meshes and GLB clips may require setup in your target engine. These exports do not include Roblox Marketplace cages or published animations.',
    ...jamTerms(),
    '','Model tools, original faces and clothing by Grug Digital.',
    'Animation source — Quaternius, Universal Animation Library, CC0.',
    'Your own uploads retain their existing terms. See manifest.json for the included files and clip names.',''].join('\n');
}

export async function oneGLB(r,task){
  check(task);
  const m=await S.create(r,{size:1024,resolution:4});check(task);
  return new Blob([m.glb],{type:'model/gltf-binary'});
}
export async function collection({rows,label,mode,task,update,writer,seed}){
  if(!window.AvatarSource?.installed)throw Error('Open the installed app to export');
  const out=packStream(writer),rigs=mode==='both'?['R6','R15']:[mode],root=label+'/';
  if(!rows.length||!rigs.every(k=>k==='R6'||k==='R15'))throw Error('Choose a body type');
  const info={generator:'Grug Avatar Maker',version:1,count:rows.length,rigs,seed,animationSource:'Quaternius Universal Animation Library (CC0)',
    files:{shirt:[585,559],pants:[585,559],face:[1024,1024]},characters:[]};
  const add=(path,data)=>out.add(root+path,data,task);
  try{
    let anyWear=false;
    for(const [i,row] of rows.entries()){
      check(task);
      const r=row.r,wear=!!(r.top||r.bottom),name=row.name,folder=rows.length===1?'':name+'/';
      anyWear||=wear;
      const put=(file,data)=>add(folder+file,data);
      update(i,rows.length,'Building '+name);
      await nextFrame();
      const templates=row.templates?{shirt:await S.imageOf(row.templates[0]),pants:await S.imageOf(row.templates[1])}:null;
      const classic=await S.prepareLook({...r,top:null,bottom:null},{size:1024,resolution:4,templates,batch:rows.length>1});
      check(task);
      const meta={...describe(r),name,folder,seed:row.seed,files:[],rigs};
      delete meta.rig;
      const file=async(path,b)=>{meta.files.push(path);await put(path,b)};
      await file('Shirt.png',row.templates?.[0]||await S.toPNG(classic.shirt));
      await file('Pants.png',row.templates?.[1]||await S.toPNG(classic.pants));
      const face=classic.face||S.canvas(S.DECAL);
      const square=face.width===S.DECAL&&face.height===S.DECAL?face:await S.imageOf(await S.toPNG(face),S.DECAL);
      await file('Face.png',await S.toPNG(square));
      for(const rig of rigs){
        const glb=assemble(classic.raw,{...classic,rig});
        const j=new Model(glb).j;
        if(j.skins[0].joints.length!==(rig==='R15'?15:7)||!j.animations?.length)throw Error('Incomplete animation rig');
        info.clips??=j.animations.map(c=>c.name);
        await file(name+'-'+rig+'-Classic.glb',glb);
        if(rig==='R6')await file('Studio/'+name+'-R6-Classic.glb',S.studioBody(classic));
      }
      if(wear){
        check(task);
        update(i,rows.length,'Fitting '+name);
        await nextFrame();
        const dressed=await S.prepareLook(r,{size:1024,resolution:4,templates,batch:rows.length>1});
        for(const rig of rigs){
          check(task);
          const data=assemble(dressed.raw,{...dressed,rig});
          await file(name+'-'+rig+'-3D.glb',data);
        }
      }
      info.characters.push(meta);
      update(i+1,rows.length,'Packed '+name,true);await nextFrame();
    }
    if(rigs.includes('R6'))await add('R6-setup.lua',window.AvatarSource.script());
    await add('README.txt',instructions(rigs,anyWear));
    await add('manifest.json',json(info));check(task);
    return await out.finish();
  }catch(e){await out.cancel();throw e}
}
