/* Grug Home Studio: editing layer on the supplied Grug Game Template.
 * Source scene data is mode-independent. Model data is loaded from first-party
 * Asset Studio generators on demand, not copied into this project.
 */
window.HOUSE=(()=>{
'use strict';
const $h=s=>document.querySelector('#house '+s), q=(s,a=document)=>a.querySelector(s), clone=v=>JSON.parse(JSON.stringify(v));
const BASE=16, STOREY=4, LIMIT=32, MAX_STORIES=4, MAX_OBJECTS=120, MAX_HD_BLOCKS=8000, SAVE='grug-home-project-v1', DEFAULT_DENSITY=26.38;
const floorY=l=>BASE+l*STOREY, uid=()=>crypto.randomUUID(), clampH=(x,a,b)=>Math.max(a,Math.min(b,x)), snap=x=>Math.round(x*2)/2;
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255), hex=c=>'#'+c.toString(16).padStart(6,'0'), rgba=h=>parseInt(h.slice(1),16);
const MATERIALS=[
 {id:'oak',label:'Oak planks',block:5,color:'#b99059'},
 {id:'brick',label:'Red brick',block:45,color:'#af6550'},
 {id:'stone',label:'Stone',block:1,color:'#9b9b9b'},
 {id:'cobble',label:'Cobblestone',block:4,color:'#9c9a94'},
 {id:'white',label:'White marble',name:'white_marble',color:'#e6e2d9'},
 {id:'blue',label:'Blue paving',name:'sky_marble',color:'#85b8dc'},
 {id:'dark',label:'Dark paving',name:'dark_paving',color:'#64656e'},
 {id:'sand',label:'Sandstone',block:24,color:'#e2c99c'},
 {id:'solid',label:'Solid plaster',color:'#e9d3a9'}
];
const material=id=>MATERIALS.find(m=>m.id===id)||MATERIALS[0];
const wall=(x1,z1,x2,z2,level=0,mat='brick')=>({id:uid(),type:'wall',x1,z1,x2,z2,level,height:3,thickness:1,mat});
const slab=(x1,z1,x2,z2,level=0,mat='oak',type='floor')=>({id:uid(),type,x1,z1,x2,z2,level,mat,thickness:1});
const starter=()=>({version:1,name:'My block home',levels:1,structures:[
 slab(-5,-4,5,4),
 wall(-5,-4,5,-4),wall(-5,-4,-5,4),wall(4,-4,4,4),
 wall(-5,3,-1,3),wall(1,3,5,3),wall(1,-4,1,0,0,'white')
],objects:[]});
let scene=starter(), past=[],future=[],level=0, modeH='hd', editing=true, tool='select', chosen=null, active=null, pointer=null, selection=null, wallView='cutaway', materialId='oak', roofVisible=false, density=DEFAULT_DENSITY, colorLimit=8, solid=true;
let greedyBlocks,studsFactor=6.859, app, catalog=[], category='Furniture', variantOffset=0, loadingCatalog=false, catalogVersion=0, assetsReady, readyFlag=false, voxelModule, busyVox=0, blockedVox=0, errorVox=0;
const fitFactor=()=>Math.max(1,.8/(innerWidth/innerHeight));let lastFit=fitFactor();
const cameraState={x:0,z:0,y:BASE+.4,yaw:.75,pitch:-.77,distance:Math.min(46,21*lastFit)}, models=new Map(), thumbs=new Map(), voxelCache=new Map(), materials=new Map();
let whiteTex, cubeMesh, dynamicWorkers=new Set(), catalogObserver, loadingCount=0;
const SURFACE=/table|cupboard|counter|cabinet|dresser|nightstand|shelf|plinth|sideboard|desk/i;
const GROUPS=['Furniture','Kitchen and bathroom','Fixtures','Lights','Doors','Outdoors','Leafy plants','Flowers','Electronics','Computers','Game room','Arcade','Posters and frames','Household','Pottery','Aquariums','Toys','Food','Drinks','Desk globes','Art supplies','Sewing and knitting','Model kits','Stained glass'];
function status(t){const a=$h('.alert');if(!a)return;a.textContent=t;a.classList.add('show');clearTimeout(status.timer);status.timer=setTimeout(()=>a.classList.remove('show'),4500)}
function persist(){try{localStorage.setItem(SAVE,JSON.stringify(scene))}catch{}}
function snapshot(){past.push(clone(scene));if(past.length>60)past.shift();future=[]}
function mutate(f){snapshot();f();refresh();persist()}
function undo(){if(!past.length)return;future.push(clone(scene));scene=past.pop();selectedReset();refresh();persist()}
function redo(){if(!future.length)return;past.push(clone(scene));scene=future.pop();selectedReset();refresh();persist()}
function selectedReset(){selection=null;level=clampH(level,0,scene.levels-1);cameraState.y=floorY(level)+.25}
function keyFor(o){return JSON.stringify([o.kind,o.seed,o.params])}
function variantFor(o){return {...o,kind:o.kind,seed:o.seed,params:o.params}}
function modelRecord(o){return models.get(keyFor(o))}
function bounds(o){const a=modelRecord(o)?.source;if(!a)return null;const dims=a.max.map((x,i)=>x-a.min[i]),c=Math.abs(Math.cos(o.yaw)),s=Math.abs(Math.sin(o.yaw));return {w:(dims[0]*c+dims[2]*s)*o.scale,h:dims[1]*o.scale,d:(dims[2]*c+dims[0]*s)*o.scale}}
function pos(o,visited=new Set()){if(visited.has(o.id))return [o.x,floorY(o.level),o.z];visited.add(o.id);const p=scene.objects.find(x=>x.id===o.parent),b=p&&bounds(p);if(p&&b){const [x,y,z]=pos(p,visited),c=Math.cos(p.yaw),s=Math.sin(p.yaw);return [x+(o.ox*c+o.oz*s)*p.scale,y+b.h+.015,z+(-o.ox*s+o.oz*c)*p.scale]}return [o.x,floorY(o.level)+o.lift,o.z]}
function objBox(o){let b=bounds(o);if(!b)return null;let [x,y,z]=pos(o);return [x-b.w/2,y,z-b.d/2,x+b.w/2,y+b.h,z+b.d/2]}
function structureBounds(a){
 const x0=Math.min(a.x1,a.x2),z0=Math.min(a.z1,a.z2),x1=Math.max(a.x1,a.x2),z1=Math.max(a.z1,a.z2),t=a.thickness||1,y=floorY(a.level);
 if(a.type==='wall')return [x0,y,z0,x1===x0?x0+t:x1,y+a.height,z1===z0?z0+t:z1];
 const bottom=a.type==='roof'?y+3:y-t;return [x0,bottom,z0,x1,bottom+t,z1]
}
function structureBox(a){const [x0,y0,z0,x1,y1,z1]=structureBounds(a);return{x:(x0+x1)/2,y:(y0+y1)/2,z:(z0+z1)/2,w:x1-x0,h:y1-y0,d:z1-z0,yaw:0}}
const nativeOwned=new Map();let nativeStyles=new Map(),gridDirty=true;
const cellKey=(x,y,z)=>x+','+y+','+z;
function blockCells(a){const [x0,y0,z0,x1,y1,z1]=structureBounds(a),cells=[];
 for(let y=y0;y<y1;y++)for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++)cells.push({x,y,z});
 return cells
}
function cellCount(a){const b=structureBounds(a);return Math.max(0,b[3]-b[0])*Math.max(0,b[4]-b[1])*Math.max(0,b[5]-b[2])}
function totalCells(list=scene.structures){return list.reduce((n,a)=>n+cellCount(a),0)}
function nativeId(a){const m=material(a.mat);return m.block??ID_OF[m.name||'white_plaster']??STONE}
function compileCells(all=true){const cells=new Map();
 for(const a of scene.structures){if(!all&&!visStructure(a))continue;
 const id=nativeId(a),color=a.color||material(a.mat).color,solid=modeH==='roblox'||a.mat==='solid';
 for(const {x,y,z} of blockCells(a)){cells.set(cellKey(x,y,z),{x,y,z,id,owner:a.id,color,solid,tint:solid||a.color?color:null})}}
 return cells
}
function blockStyle(x,y,z){if(x<-LIMIT||x>LIMIT+3||z<-LIMIT||z>LIMIT+3||y<BASE-3||y>BASE+STOREY*MAX_STORIES+3)return null;const a=nativeStyles.get(cellKey(x,y,z));return a?{solid:a.solid,color:a.tint}:null}
function syncGrid(){if(!readyFlag||!W||!gridDirty)return;const desired=compileCells(false),changed=new Map();let waiting=false;const touch=(x,z)=>changed.set((x>>4)+','+(z>>4),[x,z]);
 // Publish new material lookup before the template remeshes; the original
 // meshSection still emits only exposed cube faces.
 for(const [key,old] of nativeOwned){
  if(desired.has(key))continue;const chunk=getC(old.x>>4,old.z>>4);if(!chunk||chunk.state<2){waiting=true;continue}
  setBlock(old.x,old.y,old.z,old.original,old.meta,0);markDirty(old.x,old.y,old.z);touch(old.x,old.z);nativeOwned.delete(key)
 }
 for(const [key,c] of desired){const chunk=getC(c.x>>4,c.z>>4);if(!chunk||chunk.state<2){waiting=true;continue}
  const styleKey=[c.id,c.solid,c.tint].join('|');let old=nativeOwned.get(key);
  if(!old){old={x:c.x,y:c.y,z:c.z,original:getB(c.x,c.y,c.z),meta:getM(c.x,c.y,c.z),styleKey:null};nativeOwned.set(key,old)}
  if(getB(c.x,c.y,c.z)!==c.id){setBlock(c.x,c.y,c.z,c.id,0,0);touch(c.x,c.z)}
  if(old.styleKey!==styleKey){old.styleKey=styleKey;markDirty(c.x,c.y,c.z);touch(c.x,c.z)}
 }
 nativeStyles=desired;gridDirty=waiting;
 // Native player edit path: relight and remesh dirty nearby chunks before
 // the distant scenery budget. No additional mesh pipeline.
 if(changed.size){flushLight();for(const [x,z] of changed.values())meshNear(x,z)}
}
function requestGrid(){gridDirty=true;syncGrid()}
let mergedKey='',mergedCache=[];
function mergedStructures(){const key=JSON.stringify(scene.structures);if(key===mergedKey)return mergedCache;
 if(!greedyBlocks)throw Error('Waiting for the shared Roblox export engine.');
 const cells=compileCells(true);if(!cells.size){mergedKey=key;mergedCache=[];return mergedCache}
 let min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity],styles=[0],ids=new Map();
 for(const a of cells.values()){const p=[a.x,a.y,a.z];for(let i=0;i<3;i++){min[i]=Math.min(min[i],p[i]);max[i]=Math.max(max[i],p[i]+1)}if(!ids.has(a.color)){ids.set(a.color,styles.length);styles.push(rgba(a.color))}}
 const dims=max.map((x,i)=>x-min[i]),grid=new Uint32Array(dims[0]*dims[1]*dims[2]);
 for(const a of cells.values())grid[(a.x-min[0])+dims[0]*((a.y-min[1])+dims[1]*(a.z-min[2]))]=ids.get(a.color);
 const runs=greedyBlocks(grid,dims),out=[];for(let i=0;i<runs.length;i+=7){const [x,y,z,w,h,d,style]=runs.subarray(i,i+7);out.push({x:min[0]+x+w/2,y:min[1]+y+h/2,z:min[2]+z+d/2,w,h,d,color:styles[style],yaw:0})}mergedKey=key;mergedCache=out;return out
}
function visStructure(a){if(!editing)return true;if(a.level>level)return false;if(a.type==='roof'&&!roofVisible&&a.level===level)return false;if(a.type==='wall'&&a.level===level){if(wallView==='down')return false;if(wallView==='cutaway'){const b=structureBox(a),sideX=Math.sin(cameraState.yaw),sideZ=Math.cos(cameraState.yaw);if((b.x-cameraState.x)*sideX+(b.z-cameraState.z)*sideZ>1.2)return false}}return true}
function visObject(o){return !editing||o.level<=level}
function selected(){return scene.objects.find(o=>o.id===selection)||scene.structures.find(x=>x.id===selection)}
function removeObject(id){const o=scene.objects.find(x=>x.id===id);if(!o)return;const children=scene.objects.filter(x=>x.parent===id);for(const c of children){let [x,y,z]=pos(c);Object.assign(c,{x,z,parent:null,lift:0})}scene.objects=scene.objects.filter(x=>x.id!==id)}
function remove(){if(!selected())return;mutate(()=>{if(scene.objects.some(o=>o.id===selection))removeObject(selection);else scene.structures=scene.structures.filter(x=>x.id!==selection);selection=null})}
function duplicate(){const o=scene.objects.find(o=>o.id===selection);if(!o)return;mutate(()=>{let [x,y,z]=pos(o);const copy={...clone(o),id:uid(),parent:null,x:snap(x+.6),z:snap(z+.6),lift:0};scene.objects.push(copy);selection=copy.id})}
function setTool(t){tool=t;chosen=null;active=null;$h('.tipline').textContent={select:'Click to select. Drag to move.',wall:'Drag a wall along the grid. Release to place.',floor:'Drag a rectangle to create a floor.',roof:'Drag a rectangle to create a roof.',erase:'Click a wall, floor or object to remove it.',pan:'Drag to pan the camera.',orbit:'Drag to orbit the house.',place:'Click a floor or a table surface to place.'}[t];refresh()}
function setLevel(n){level=clampH(n,0,scene.levels-1);cameraState.y=floorY(level)+.25;selection=null;refresh()}
function addLevel(){const copies=scene.structures.filter(a=>a.type==='floor'&&a.level===scene.levels-1);if(totalCells()+totalCells(copies)>MAX_HD_BLOCKS)return status('Block budget reached. Build the next story in smaller sections.');if(scene.levels>=MAX_STORIES)return status('Four storeys maximum in this preview.');mutate(()=>{const old=scene.levels;scene.levels++;scene.structures.push(...scene.structures.filter(a=>a.type==='floor'&&a.level===old-1).map(a=>({...a,id:uid(),level:old})));level=old;cameraState.y=floorY(level)+.25})}
function refresh(){if(!$h('.name'))return;
 $h('.name').textContent=scene.name;
 $h('.levels').textContent='Floor '+(level+1)+' / '+scene.levels;
 $h('[data-action=leveldown]').disabled=level===0;$h('[data-action=levelup]').disabled=level>=scene.levels-1;$h('[data-action=addlevel]').disabled=scene.levels>=MAX_STORIES;
 $h('[data-action=undo]').disabled=!past.length;$h('[data-action=redo]').disabled=!future.length;
 for(const b of document.querySelectorAll('#house [data-tool]'))b.setAttribute('aria-pressed',String(tool===b.dataset.tool));
 for(const b of document.querySelectorAll('#house [data-mode]'))b.setAttribute('aria-pressed',String(modeH===b.dataset.mode));
 const o=selected(), isObj=!!o?.kind; $h('.selected-name').textContent=o?(o.label||({floor:'Floor',wall:'Wall',roof:'Roof'}[o.type])):'Nothing selected';
 $h('.object-fields').hidden=!isObj;$h('.structure-fields').hidden=!o||isObj;$h('.delete').disabled=!o;$h('.duplicate').disabled=!isObj;
 if(isObj){$h('#hScale').value=o.scale;$h('#hRotate').value=Math.round(o.yaw*180/Math.PI);$h('#hLift').value=o.lift||0;$h('#hTint').value=o.tint||'#ffffff';$h('.surface-status').textContent=o.parent?'On '+(scene.objects.find(x=>x.id===o.parent)?.label||'surface'):'On floor';if(o.parent)$h('#hLift').disabled=true;else $h('#hLift').disabled=false}
 else if(o){$h('#hMaterial').value=o.mat;$h('#hHeight').value=o.height||3;$h('#hThickness').value=o.thickness;$h('#hWallColor').value=o.color||material(o.mat).color;$h('#hHeight').parentElement.hidden=o.type!=='wall'}
 $h('.roblox-settings').hidden=modeH!=='roblox';$h('.part-status').hidden=modeH!=='roblox';$h('.export').textContent=modeH==='roblox'?'Export Roblox .rbxmx':'Export Roblox…';
 $h('.export').disabled=busyVox>0;
 for(const o of scene.objects) ensureModel(o).then(()=>{if(modeH==='roblox')ensureVox(o)}).catch(()=>{});
 requestGrid();updateCount();
}
function updateCount(){if(!$h('.part-status'))return;let count=(greedyBlocks?mergedStructures().length:scene.structures.length)+1,waiting=0,limited=0,failed=0;
 for(const o of scene.objects){let a=voxelCache.get(voxKey(o));if(a?.result){count+=a.result.partCount+1;if(a.result.limited)limited++}else if(a?.error)failed++;else waiting++}
 $h('.part-status').textContent=modeH==='roblox'?(waiting?'Converting '+waiting+' objects…':failed?'Some assets could not convert; retry or reduce density':limited?'Grid limit: lower density to export':count.toLocaleString()+' Parts'+(count>12000?' · over 12,000 Part limit':count>2500?' · performance warning':'')):'';
 $h('.export').disabled=modeH==='roblox'&&(waiting>0||limited>0||failed>0||count>12000);
}
const needCanvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function textureFromPixels(p,w,h,tone,alpha=1){let c=needCanvas(w,h),ctx=c.getContext('2d'),d=ctx.createImageData(w,h);
 for(let i=0;i<d.data.length;i+=4){for(let a=0;a<3;a++)d.data[i+a]=p[i+a]*tone[a];d.data[i+3]=p[i+3]*alpha}
 ctx.putImageData(d,0,0);return LOBBY.texture(c,true)}
function solidTexture(color){let c=needCanvas(2,2),ctx=c.getContext('2d');ctx.fillStyle=color;ctx.fillRect(0,0,2,2);return LOBBY.texture(c,false)}
function initCube(){if(cubeMesh!==undefined)return;whiteTex=solidTexture('#ffffff');cubeMesh=cubesMesh([{x:0,y:0,z:0,w:1,h:1,d:1}])}
const facesH=[
 [[1,0,0],[[1,0,0],[1,0,1],[1,1,1],[1,1,0]]],
 [[-1,0,0],[[0,0,1],[0,0,0],[0,1,0],[0,1,1]]],
 [[0,1,0],[[0,1,0],[1,1,0],[1,1,1],[0,1,1]]],
 [[0,-1,0],[[0,0,1],[1,0,1],[1,0,0],[0,0,0]]],
 [[0,0,1],[[1,0,1],[0,0,1],[0,1,1],[1,1,1]]],
 [[0,0,-1],[[0,0,0],[1,0,0],[1,1,0],[0,1,0]]]
];
function cubesMesh(boxes,tiled=false){const P=[],N=[],T=[],I=[];
 for(const b of boxes){for(const [n,cs] of facesH){const off=P.length/3, w=n[0]?b.d:b.w,h=n[1]?b.d:b.h;
  cs.forEach(([x,y,z],i)=>{P.push(b.x+(x-.5)*b.w,b.y+(y-.5)*b.h,b.z+(z-.5)*b.d);N.push(...n);T.push((i===1||i===2?1:0)*(tiled?w:1),(i>=2?1:0)*(tiled?h:1))});I.push(off,off+2,off+1,off,off+3,off+2)}}
 return GFX.mesh({P,N,T,I},[.5,.5])}
function renderMesh(id,tex,x,y,z,yaw,sx,sy,sz,ex,ey,ez,tint=[1,1,1]){const r=GFX.add(id,tex);if(r<0)return;const c=Math.cos(yaw),n=Math.sin(yaw),m=m4id();m[0]=c*sx;m[2]=-n*sx;m[5]=sy;m[8]=n*sz;m[10]=c*sz;m[12]=x-ex;m[13]=y-ey;m[14]=z-ez;GFX.matrix(r,m);GFX.I[r+16]=tint[0];GFX.I[r+17]=tint[1];GFX.I[r+18]=tint[2];GFX.lampsAt(x,y,z,2);GFX.light(r,15,0)}
function draw(partial,ex,ey,ez){if(!readyFlag)return;initCube();
 for(const o of scene.objects){if(!visObject(o))continue;let a=modelRecord(o);if(!a?.source)continue;const [x,y,z]=pos(o),b=bounds(o);if(!GFX.seen(x-ex,y+b.h/2-ey,z-ez,Math.max(b.w,b.h,b.d)))continue;
  let entries=modeH==='roblox'?voxelCache.get(voxKey(o))?.meshes:a.meshes;if(!entries)continue;
  let colors=rgb(o.tint||'#ffffff');for(let m of entries)renderMesh(m.mesh,m.tex,x,y,z,o.yaw,o.scale,o.scale,o.scale,ex,ey,ez,colors);
  if(editing&&o.id===selection){for(const side of [-1,1]){renderMesh(cubeMesh,whiteTex,x+side*(b.w/2+.035),y+.025,z,0,.045,.025,b.d+.1,ex,ey,ez,[.55,.91,.16]);renderMesh(cubeMesh,whiteTex,x,y+.025,z+side*(b.d/2+.035),0,b.w+.1,.025,.045,ex,ey,ez,[.55,.91,.16])}}
 }

}
function camera(){camState.third=false;const c=cameraState,cp=Math.cos(c.pitch);return{x:c.x+Math.sin(c.yaw)*cp*c.distance,y:c.y-Math.sin(c.pitch)*c.distance,z:c.z+Math.cos(c.yaw)*cp*c.distance,yaw:c.yaw,pitch:c.pitch}}
function ray(x,y){const c=camera();const t=Math.tan(opts.fov*Math.PI/360),a=(x/innerWidth*2-1)*t*innerWidth/innerHeight,b=(1-y/innerHeight*2)*t,sy=Math.sin(c.yaw),cy=Math.cos(c.yaw),sp=Math.sin(c.pitch),cp=Math.cos(c.pitch);return{c,dir:[-sy*cp+cy*a+sy*sp*b,sp+cp*b,-cy*cp-sy*a+cy*sp*b]}}
function plane(x,y,h=floorY(level)){const {c,dir}=ray(x,y),t=(h-c.y)/dir[1];if(t<0||!Number.isFinite(t))return null;return{x:clampH(c.x+dir[0]*t,-LIMIT,LIMIT),z:clampH(c.z+dir[2]*t,-LIMIT,LIMIT),y:h,t}}
function hit(x,y,skip){const {c,dir}=ray(x,y),len=Math.hypot(...dir),d=dir.map(v=>v/len);let best=null;
 const block=raycast(c.x,c.y,c.z,...d,100);if(block){const owner=nativeStyles.get(cellKey(block.x,block.y,block.z))?.owner,record=scene.structures.find(a=>a.id===owner);if(record)best={item:record,dist:block.d}}
 for(const o of scene.objects){if(o.id===skip||!visObject(o)||o.level!==level)continue;const b=objBox(o);if(!b)continue;const h=rayBox(c.x,c.y,c.z,...d,...b);if(h&&h[0]<(best?.dist??Infinity))best={item:o,dist:h[0]}}
 return best?.item
}
function placement(x,y,skip){const item=hit(x,y,skip);if(item?.kind&&SURFACE.test(item.label)){const b=bounds(item),[px,py,pz]=pos(item);if(b){const p=plane(x,y,py+b.h);if(!p)return null;if(p&&Math.abs(p.x-px)<b.w/2&&Math.abs(p.z-pz)<b.d/2){
  const c=Math.cos(item.yaw),s=Math.sin(item.yaw);return {...p,parent:item.id,ox:((p.x-px)*c-(p.z-pz)*s)/item.scale,oz:((p.x-px)*s+(p.z-pz)*c)/item.scale}}}}
 const p=plane(x,y);return p&&{...p,parent:null,ox:0,oz:0}
}
function collisions(out,x0,y0,z0,x1,y1,z1){const add=b=>{if(b&&b[0]<x1&&b[3]>x0&&b[1]<y1&&b[4]>y0&&b[2]<z1&&b[5]>z0)out.push(...b)};

 for(const o of scene.objects)add(objBox(o))}
function choose(it){chosen=it;tool='place';active=null;$h('.tipline').textContent='Click the lot or a table surface to place '+it.label;refresh()}
const touchesH=new Map();let pinch=null;
function pointerDown(e){if(!editing)return;if(e.pointerType==='touch'){touchesH.set(e.pointerId,[e.clientX,e.clientY]);if(touchesH.size===2){const a=[...touchesH.values()];pinch={distance:Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1]),zoom:cameraState.distance};if(active?.moved&&active.before)scene=active.before;active=null;return}}e.preventDefault();pointer={x:e.clientX,y:e.clientY,id:e.pointerId};const kind=e.button===1||e.shiftKey?'pan':e.button===2?'orbit':tool;const p=plane(e.clientX,e.clientY);active={kind,x:e.clientX,y:e.clientY,p,cam:{...cameraState},before:null};e.currentTarget.setPointerCapture(e.pointerId);
 if(kind==='select'){const item=hit(e.clientX,e.clientY);selection=item?.id||null;refresh();if(item?.kind){active.kind='move';active.item=item;active.before=clone(scene)}}
 if(kind==='erase'){selection=hit(e.clientX,e.clientY)?.id||null;remove();active=null}
 if(kind==='place'&&chosen){const p=placement(e.clientX,e.clientY);if(!p)return;if(scene.objects.length>=MAX_OBJECTS)return status('Object limit reached.');const o={...clone(chosen),id:uid(),level,x:snap(p.x),z:snap(p.z),yaw:0,scale:1,lift:0,parent:p.parent||null,ox:p.ox,oz:p.oz,tint:'#ffffff'};mutate(()=>{scene.objects.push(o);selection=o.id});active=null;setTool('select')}
}
function isDescendant(id,ancestor){let seen=new Set();while(id&&!seen.has(id)){if(id===ancestor)return true;seen.add(id);id=scene.objects.find(o=>o.id===id)?.parent}return false}
function pointerMove(e){if(e.pointerType==='touch'&&touchesH.has(e.pointerId)){touchesH.set(e.pointerId,[e.clientX,e.clientY]);if(pinch&&touchesH.size===2){const a=[...touchesH.values()],d=Math.hypot(a[1][0]-a[0][0],a[1][1]-a[0][1]);cameraState.distance=clampH(pinch.zoom*pinch.distance/Math.max(d,5),5,50);return}}if(!active)return;let dx=e.clientX-active.x,dy=e.clientY-active.y,c=active.cam;
 if(active.kind==='pan'){const k=c.distance*.0019;gridDirty=true;cameraState.x=clampH(c.x+(Math.cos(c.yaw)*-dx+Math.sin(c.yaw)*dy)*k,-LIMIT,LIMIT);cameraState.z=clampH(c.z+(-Math.sin(c.yaw)*-dx+Math.cos(c.yaw)*dy)*k,-LIMIT,LIMIT)}
 else if(active.kind==='orbit'){cameraState.yaw=c.yaw-dx*.006;gridDirty=true;cameraState.pitch=clampH(c.pitch-dy*.005,-1.48,-.12)}
 else if(active.kind==='move'&&Math.hypot(dx,dy)>4){let p=placement(e.clientX,e.clientY,active.item.id);if(p&&p.parent!==active.item.id&&!isDescendant(p.parent,active.item.id)){Object.assign(active.item,{x:snap(p.x),z:snap(p.z),parent:p.parent||null,ox:p.ox,oz:p.oz,lift:0});active.moved=true}}
 else if(['wall','floor','roof'].includes(active.kind)&&active.p){let p=plane(e.clientX,e.clientY);if(!p)return;let x1=Math.round(active.p.x),z1=Math.round(active.p.z),x2=Math.round(p.x),z2=Math.round(p.z);
 if(active.kind==='wall'){x1=Math.round(x1);x2=Math.round(x2);z1=Math.round(z1);z2=Math.round(z2);if(Math.abs(x2-x1)>Math.abs(z2-z1))z2=z1;else x2=x1;active.draft=wall(x1,z1,x2,z2,level,materialId)}
 else active.draft=slab(x1,z1,x2,z2,level,materialId,active.kind);$h('.tipline').textContent=active.kind==='wall'?Math.hypot(x2-x1,z2-z1)+' blocks long · release to place':Math.abs(x2-x1)+' × '+Math.abs(z2-z1)+' blocks · release to place'}
}
function pointerUp(e){if(e?.pointerType==='touch'){touchesH.delete(e.pointerId);if(pinch){if(touchesH.size===0)pinch=null;return}}if(active?.draft){let a=active.draft;if((a.type==='wall'&&Math.hypot(a.x2-a.x1,a.z2-a.z1)>=.5)||(a.type!=='wall'&&Math.abs(a.x2-a.x1)>=.5&&Math.abs(a.z2-a.z1)>=.5)){if(scene.structures.length>=400||totalCells()+cellCount(a)>MAX_HD_BLOCKS){status('Build is at the 8,000 HD block budget. Remove some blocks before placing more.')}else mutate(()=>{scene.structures.push(a);selection=a.id})}}
 if(active?.moved){past.push(active.before);future=[];persist();refresh()}active=null;pointer=null;}
function setPlay(on){editing=!on;requestGrid();document.documentElement.classList.toggle('house-edit',editing);q('#house').classList.toggle('play',on);$h('.playbutton').textContent=on?'Back to Build':'Play';$h('.tipline').textContent=on?'WASD to walk • drag camera • Space to jump • Esc to build':'Click to select. Drag to move.';
 if(on){const p=scene.structures.find(a=>a.type==='floor'&&a.level===level);LOBBY.toSpot(p?(p.x1+p.x2)/2:0,floorY(level)+.03,p?(p.z1+p.z2)/2:0);P.pitch=-.15;P.yaw=0;LOBBY.CAM.target=6;LOBBY.CAM.dist=6}
 else{document.exitPointerLock?.();input.f=input.b=input.l=input.r=0;input.jump=false;refresh()}}
function toggleMode(m){if(m===modeH)return;modeH=m;$h('.tipline').textContent=m==='roblox'?'Roblox Parts · same home, same edits. Switch back at any time.':'HD · original Grug models and Minecraft-style wall materials.';refresh();if(m==='roblox')for(const o of scene.objects)ensureVox(o)}
async function initAssets(){
 if(assetsReady)return assetsReady;assetsReady=(async()=>{if(!window.GrugStudio)throw Error('Asset Studio did not load');const host=document.createElement('div');host.hidden=true;host.setAttribute('aria-hidden','true');document.body.append(host);
 // The supplied template has a lexical UI variable called screen. The
 // existing Asset Studio constructor reads browser screen.width on touch
 // devices. Provide the actual Screen only for its synchronous constructor
 // and immediately restore the template's UI state.
 const priorScreen=screen;try{screen=window.screen;app=GrugStudio.mount(host,{threads:2,base:new URL('/asset-studio/',location.href).href,hash:false,license:'/static/pack-shack/',home:'/'});}finally{screen=priorScreen}
 // This is a consumer of the public mounted generator. Do not run its storefront in a hidden view.
 app.enter=()=>{};host.style.cssText='position:fixed!important;left:-10000px!important;top:0!important;width:200px!important;height:200px!important;overflow:hidden!important;visibility:hidden!important;pointer-events:none!important;';host.setAttribute('inert','');await new Promise((res,rej)=>{let i=0;let t=setInterval(()=>{if(app.S&&app.threads&&app.draw){clearInterval(t);res()}else if(++i>300){clearInterval(t);rej(Error('Asset Studio took too long to load.'))}},80)});
 catalog=app.S.kinds.filter(k=>GROUPS.includes(k.group)&&k.ready&&!k.scene);
 voxelModule=await import('/asset-studio/voxel/capture.js');const world=await import('/asset-studio/voxel/world.js');studsFactor=world.studsPerMeter(100);greedyBlocks=(await import('/asset-studio/voxel/blocks.js')).greedy;density=world.densityValue(density);return app})();return assetsReady
}
async function ensureModel(o){const key=keyFor(o);let cached=models.get(key);if(cached)return cached.promise;
 const entry={};models.set(key,entry);entry.promise=(async()=>{await initAssets();loadingCount++;
 try{const kind=app.S.by[o.kind];if(!kind||!catalog.some(k=>k.id===o.kind))throw Error('Unknown home decor recipe');
 let it={k:o.kind,seed:o.seed,p:clone(o.params)};
 const native=await app.work(it,'make',{wide:true,prio:18,q:{quick:false}}).done, view=app.draw.load(native);
 try{view.root.updateMatrixWorld(true);let meshes=[];view.root.traverseVisible(m=>{if(m.isMesh)meshes.push(m)});const source=voxelModule.capture(meshes,{kind:o.kind,seed:o.seed,name:o.label,group:kind.group,toon:!!view.toon});entry.source=source;
 const pivot=source.min.map((v,i)=>i===1?v:(v+source.max[i])/2);
 let texMap=new Map();entry.meshes=source.parts.filter(p=>!source.materials[p.material].outline).map(p=>{let m=source.materials[p.material],k=p.material,tex=texMap.get(k);
  if(!tex){let t=source.textures[m.texture],color=m.tone.slice(0,3).map(c=>m.linearTone?Math.pow(Math.max(0,c),1/2.2):c);tex=t?textureFromPixels(t.data,t.width,t.height,color,m.tone[3]??1):solidTexture('#'+color.map(c=>Math.round(clampH(c,0,1)*255).toString(16).padStart(2,'0')).join(''));texMap.set(k,tex)}
  const P=Array.from(p.pos,(v,i)=>v-pivot[i%3]),T=p.uv?.length?Array.from(p.uv):null;
  if(T&&m.flip)for(let i=1;i<T.length;i+=2)T[i]=1-T[i];
  return{mesh:GFX.mesh({P,N:p.nrm,T,I:p.idx},[.5,.5]),tex};
 })
 let c=needCanvas(160,115);app.draw.shot(view,c,160,115);entry.thumb=c;thumbs.set(key,c);return entry;
 }finally{app.draw.drop(view)}
 }catch(err){entry.error=err.message;models.delete(key);status('Could not load '+o.label+': '+err.message);throw err}finally{loadingCount--}})();return entry.promise
}
function voxKey(o){return keyFor(o)+'|'+density+'|'+colorLimit+'|'+solid}
let voxelQueue=Promise.resolve();
function ensureVox(o){const key=voxKey(o),requestedDensity=density,requestedColors=colorLimit,requestedSolid=solid;let entry=voxelCache.get(key);if(entry)return entry.promise;
 entry={};voxelCache.set(key,entry);
 busyVox++;updateCount();entry.promise=voxelQueue.catch(()=>{}).then(async()=>{try{let a=await ensureModel(o),source=a.source;const w=new Worker('/asset-studio/voxel/worker.js',{type:'module'});dynamicWorkers.add(w);
 const result=await new Promise((res,rej)=>{const timer=setTimeout(()=>rej(Error('Voxelization timed out.')),120000);w.onmessage=e=>{if(e.data.error){clearTimeout(timer);rej(Error(e.data.error))}if(e.data.result){clearTimeout(timer);res(e.data.result)}};w.onerror=e=>{clearTimeout(timer);rej(Error(e.message))};w.postMessage({action:'convert',source,density:requestedDensity,solid:requestedSolid,limit:requestedColors,revision:1})}).finally(()=>{w.terminate();dynamicWorkers.delete(w)});
 const pivot=source.min.map((v,i)=>i===1?v:(v+source.max[i])/2),groups=new Map();
 for(let i=0;i<result.parts.length;i+=7){let p=result.parts.subarray(i,i+7),style=result.styles[p[6]],color=hex(style.rgb);if(!groups.has(color))groups.set(color,[]);
 const b={x:result.origin[0]+(p[0]+p[3]/2)*result.pitch-pivot[0],y:result.origin[1]+(p[1]+p[4]/2)*result.pitch-pivot[1],z:result.origin[2]+(p[2]+p[5]/2)*result.pitch-pivot[2],w:p[3]*result.pitch,h:p[4]*result.pitch,d:p[5]*result.pitch,style};groups.get(color).push(b)}
 entry.boxes=[...groups.values()].flat();entry.meshes=[...groups].map(([color,boxes])=>({mesh:cubesMesh(boxes),tex:solidTexture(color)}));entry.result=result;
 return entry;
 }catch(err){entry.error=err.message;status(o.label+': '+err.message);return entry}finally{busyVox--;updateCount()}});voxelQueue=entry.promise;return entry.promise
}
const entitlementCache=new Map();
function nativeFree(it){const key=JSON.stringify([it.k,it.seed,it.p]);if(entitlementCache.has(key))return entitlementCache.get(key);let free=false;try{const ctx=Object.create(app);ctx.main=document.createElement('div');ctx.main.innerHTML='<p class="cost"></p><div class="get" hidden></div>';ctx.cost({it});free=!ctx.main.querySelector('.get').hidden&&ctx.main.querySelector('.cost').dataset.free==='true'}catch{} entitlementCache.set(key,free);return free}
async function generateThumb(it,canvas,button,ver){if(ver!==catalogVersion)return;
 const key=keyFor(it);if(thumbs.has(key)){canvas.getContext('2d').drawImage(thumbs.get(key),0,0,canvas.width,canvas.height);button.disabled=false;return}
 try{const native=await app.work({k:it.kind,seed:it.seed,p:clone(it.params)},'make',{prio:-2,q:{quick:true}}).done;
 if(ver!==catalogVersion)return;const v=app.draw.load(native);try{app.draw.shot(v,canvas,canvas.width,canvas.height);thumbs.set(key,canvas);if(thumbs.size>120)thumbs.delete(thumbs.keys().next().value);button.disabled=false}finally{app.draw.drop(v)}
 }catch(e){button.disabled=false;button.querySelector('span').textContent=it.label+' · preview unavailable'}
}
async function loadMore(){if(loadingCatalog)return;loadingCatalog=true;let ver=catalogVersion;
 try{await initAssets();const search=$h('.search').value.trim().toLowerCase(),kinds=catalog.filter(k=>(category==='All'||k.group===category)&&(!search||[k.name,k.label,k.words].join(' ').toLowerCase().includes(search)));if(!kinds.length){$h('.catalog').textContent='No matching items';return}
 const strip=$h('.catalog');const round=Math.floor(variantOffset/kinds.length),start=variantOffset%kinds.length;let jobs=[];
 for(let j=0;j<Math.min(8,kinds.length-start);j++){const k=kinds[start+j];let rows=await app.library(k.id);if(ver!==catalogVersion)return;
 if(!rows.length)continue;const ordered=rows.slice().sort((a,b)=>Number(nativeFree(b))-Number(nativeFree(a)));let row=ordered[round%ordered.length],it={kind:k.id,seed:row.seed,params:clone(row.p),label:k.name||k.label,group:k.group};if(round>=rows.length){let seed='home'+round.toString(36);let fresh={k:k.id,seed};let rolled=await app.work(fresh,'roll',{prio:-2,q:{locks:{}}}).done;it.seed=seed;it.params=rolled}
 let b=document.createElement('button');b.className='item';b.dataset.kind=k.id;b.dataset.seed=it.seed;b.disabled=false;let canvas=needCanvas(160,115),c=canvas.getContext('2d');c.fillStyle='#dce5f2';c.fillRect(0,0,160,115);c.fillStyle='#344052';c.textAlign='center';c.font='12px Arial';c.fillText('Generating…',80,60);
 let label=document.createElement('span');label.textContent=it.label;let badge=document.createElement('small');badge.className='entitlement';badge.textContent=nativeFree({k:it.kind,seed:it.seed,p:it.params})?'Free':'License';b.append(canvas,label,badge);b.onclick=()=>choose(it);strip.append(b);jobs.push([it,canvas,b]);
 }
 variantOffset+=Math.min(8,kinds.length-start);
 // Native worker pool handles two visible thumbnails at once; no static gallery images.
 for(let i=0;i<jobs.length;i+=2){if(ver!==catalogVersion)break;await Promise.all(jobs.slice(i,i+2).map(args=>generateThumb(...args,ver)))}
 }catch(err){status(err.message)}finally{loadingCatalog=false;if(ver!==catalogVersion)loadMore();else if($h('.catalog').childElementCount&&$h('.catalog').scrollWidth<=$h('.catalog').clientWidth+20) setTimeout(loadMore,100)}
}
function resetCatalog(){catalogVersion++;variantOffset=0;$h('.catalog').replaceChildren();for(const b of document.querySelectorAll('#house [data-cat]'))b.setAttribute('aria-pressed',String(b.dataset.cat===category));loadMore()}
async function sampleHome(){await initAssets();if(scene.objects.length&&!confirm('Replace this home with a furnished example? You can undo.'))return;const next=starter(),chooseRecipe=async(kind,x,z,yaw=0)=>{const k=catalog.find(v=>v.id===kind),rows=await app.library(kind),r=rows.find(nativeFree)||rows[0];if(!k||!r)return null;return {kind,seed:r.seed,params:clone(r.p),label:k.name||k.label,group:k.group,id:uid(),level:0,x,z,yaw,scale:1,lift:0,parent:null,ox:0,oz:0,tint:'#ffffff'}};
 const specs=[['dtable',-2.5,1.4,0],['sofa',-3,-2.4,0],['armchair',-1.4,-1.5,Math.PI/2],['coffeetable',-2.8,-.5,0],['bookshelf',3.7,-2.8,Math.PI],['fdesklamp',-2.5,1.4,0],['ffloorlamp',-4.1,-2.6,0]];
 const list=await Promise.all(specs.map(a=>chooseRecipe(...a)));next.objects=list.filter(Boolean);const table=next.objects.find(o=>o.kind==='dtable'),lamp=next.objects.find(o=>o.kind==='fdesklamp');if(table&&lamp)Object.assign(lamp,{parent:table.id,ox:.15,oz:0});
 mutate(()=>{scene=next;selectedReset();cameraState.distance=20});status('Generating actual Asset Studio furniture…')}
function saveFile(filename,text,type){const url=URL.createObjectURL(new Blob([text],{type})),a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)}
function validateProject(p){if(!p||p.version!==1||!Array.isArray(p.structures)||!Array.isArray(p.objects)||p.structures.length>400||p.objects.length>MAX_OBJECTS||!Number.isInteger(p.levels)||p.levels<1||p.levels>MAX_STORIES)throw Error('Invalid Grug Home project');
 const num=(v,min,max)=>Number.isFinite(v)&&v>=min&&v<=max, ids=new Set();for(const a of [...p.structures,...p.objects]){if(typeof a.id!=='string'||ids.has(a.id)||!Number.isInteger(a.level)||a.level<0||a.level>=p.levels)throw Error('Invalid item record');ids.add(a.id)}
 for(const a of p.structures){if(!['floor','roof','wall'].includes(a.type)||![a.x1,a.x2,a.z1,a.z2].every(v=>Number.isInteger(v)&&num(v,-LIMIT,LIMIT))||!Number.isInteger(a.thickness)||!num(a.thickness,1,3)||!MATERIALS.some(m=>m.id===a.mat)||(a.color!==undefined&&!/^#[0-9a-f]{6}$/i.test(a.color))||(a.type==='wall'&&(!Number.isInteger(a.height)||!num(a.height,1,3)||(a.x1!==a.x2&&a.z1!==a.z2)||(a.x1===a.x2&&a.z1===a.z2)))||(a.type!=='wall'&&(a.x1===a.x2||a.z1===a.z2)))throw Error('Invalid structure geometry')}
 for(const o of p.objects){if(typeof o.kind!=='string'||typeof o.seed!=='string'||!o.params||!num(o.x,-LIMIT,LIMIT)||!num(o.z,-LIMIT,LIMIT)||!num(o.yaw,-20,20)||!num(o.scale,.15,5)||!num(o.lift,0,3)||!/^#[0-9a-f]{6}$/i.test(o.tint||'#ffffff')||!catalog.some(k=>k.id===o.kind))throw Error('Invalid decor recipe');if(o.parent&&(!ids.has(o.parent)||o.parent===o.id||!num(o.ox,-64,64)||!num(o.oz,-64,64)))throw Error('Invalid support');let chain=new Set([o.id]),a=o;while(a.parent){if(chain.has(a.parent))throw Error('Circular support');chain.add(a.parent);a=p.objects.find(x=>x.id===a.parent);if(!a)throw Error('Invalid support')}}
 if(totalCells(p.structures)>MAX_HD_BLOCKS)throw Error('Project exceeds the 8,000 HD block budget.');return {...p,name:String(p.name||'My block home').slice(0,100)}
}
async function openProject(file){try{if(file.size>2e6)throw Error('Project file is too large.');await initAssets();let obj=validateProject(JSON.parse(await file.text()));mutate(()=>{scene=obj;selectedReset()});status('Project loaded')}catch(e){status(e.message)}}
const escapeXML=s=>String(s).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[v]));
function xmlForBuild(){let count=0,id=0;const SCALE=studsFactor, xyz=(x,y,z)=>'<X>'+x.toFixed(6)+'</X><Y>'+y.toFixed(6)+'</Y><Z>'+z.toFixed(6)+'</Z>',rot=yaw=>{const c=Math.cos(yaw),s=Math.sin(yaw);return '<R00>'+c+'</R00><R01>0</R01><R02>'+s+'</R02><R10>0</R10><R11>1</R11><R12>0</R12><R20>'+(-s)+'</R20><R21>0</R21><R22>'+c+'</R22>'};
 const part=(name,x,y,z,w,h,d,yaw,color,alpha,collision)=>{if([w,h,d].some(n=>!Number.isFinite(n)||n*SCALE<.001||n*SCALE>2048))throw Error('A Part is outside Roblox size limits. Adjust object scale.');count++;return '<Item class="Part" referent="RBX'+(++id)+'"><Properties><string name="Name">'+escapeXML(name)+'</string><bool name="Anchored">true</bool><bool name="CanCollide">'+collision+'</bool><bool name="CanTouch">false</bool><bool name="CanQuery">'+collision+'</bool><bool name="CastShadow">false</bool><token name="shape">1</token><token name="Material">'+(alpha===255?2310:272)+'</token><Color3uint8 name="Color3uint8">'+(4278190080+color)+'</Color3uint8><float name="Transparency">'+(1-alpha/255)+'</float><Vector3 name="size">'+xyz(w*SCALE,h*SCALE,d*SCALE)+'</Vector3><CoordinateFrame name="CFrame">'+xyz(x*SCALE,(y-BASE)*SCALE,z*SCALE)+rot(yaw)+'</CoordinateFrame>'+['Top','Bottom','Left','Right','Front','Back'].map(d=>'<token name="'+d+'Surface">0</token>').join('')+'</Properties></Item>\n'};
 const group=(name,children)=>'<Item class="Model" referent="RBX'+(++id)+'"><Properties><string name="Name">'+escapeXML(name)+'</string></Properties>'+children+'</Item>\n';
 let list=[],minX=-6,maxX=6,minZ=-6,maxZ=6,minY=BASE;
 for(const a of mergedStructures()){minY=Math.min(minY,a.y-a.h/2);minX=Math.min(minX,a.x-a.w/2);maxX=Math.max(maxX,a.x+a.w/2);minZ=Math.min(minZ,a.z-a.d/2);maxZ=Math.max(maxZ,a.z+a.d/2);list.push(part('Structure blocks',a.x,a.y,a.z,a.w,a.h,a.d,0,a.color,255,true))}
 for(const o of scene.objects){const e=voxelCache.get(voxKey(o));if(!e?.result||e.result.limited)throw Error('Wait for complete model conversion or lower density.');const [x,y,z]=pos(o),c=Math.cos(o.yaw),s=Math.sin(o.yaw),t=rgb(o.tint||'#ffffff');let children=[];
  for(const b of e.boxes){const col=rgb(hex(b.style.rgb)).map((n,i)=>Math.round(n*t[i]*255));let color=(col[0]<<16)+(col[1]<<8)+col[2];children.push(part(o.label,x+(b.x*c+b.z*s)*o.scale,y+b.y*o.scale,z+(-b.x*s+b.z*c)*o.scale,b.w*o.scale,b.h*o.scale,b.d*o.scale,o.yaw,color,b.style.alpha??255,false))}
  const a=modelRecord(o).source, dims=a.max.map((n,i)=>(n-a.min[i])*o.scale);children.push(part('Collision',x,y+dims[1]/2,z,dims[0],dims[1],dims[2],o.yaw,0,0,true));list.push(group(o.label,children.join('')));const d=bounds(o);minX=Math.min(minX,x-d.w/2);maxX=Math.max(maxX,x+d.w/2);minZ=Math.min(minZ,z-d.d/2);maxZ=Math.max(maxZ,z+d.d/2)}
 list.unshift(part('Baseplate',(minX+maxX)/2,minY-.15,(minZ+maxZ)/2,maxX-minX+4,.3,maxZ-minZ+4,0,0x8ca96f,255,true));
 if(count>12000)throw Error('Build exceeds 12,000 Parts. Choose a coarser resolution.');return {count,xml:'<roblox version="4"><!-- Grug Home Studio · editable native Parts only; no uploaded meshes. -->'+group(scene.name,list.join(''))+'</roblox>'}
}
async function allowed(){if(!scene.objects.length)return 'structure';await initAssets();if(await app.license.open().catch(()=>null))return 'commercial';
 for(const o of scene.objects){await app.library(o.kind);if(!nativeFree({k:o.kind,seed:o.seed,p:o.params}))return null}return 'free'}
async function exportBuild(){if(modeH!=='roblox'){toggleMode('roblox');status('Switching to Roblox Parts. Export after all models finish.');return}
 const access=await allowed();if(!access){status('Commercial license required for one or more decor recipes. Open Asset Studio to activate.');$h('.license-link').hidden=false;return}
 try{const {xml,count}=xmlForBuild();saveFile(scene.name.replace(/[^a-z0-9]/gi,'-')+'.rbxmx',xml,'application/xml');status((access==='free'?'Free non-commercial assets · ':'')+count.toLocaleString()+' editable Parts exported. Drag the downloaded .rbxmx into Roblox Studio.')}catch(e){status(e.message)}}
function ui(){
 const host=document.createElement('div');host.id='house';host.innerHTML='<div class="stage-input" aria-label="3D house editing area"></div><header class="top"><div class="brand"><a href="/" aria-label="Grug Digital"><img src="/static/grug/logo-lockup.svg" alt="Grug Digital"></a> Home Studio <small>Experimental</small></div><div class="row"><button class="playbutton primary">Play</button><span class="edit-only row"><button data-mode="hd" aria-pressed="true">HD</button><button data-mode="roblox" aria-pressed="false">Roblox Parts</button></span></div><div class="row edit-only"><button data-action="undo">Undo</button><button data-action="redo">Redo</button><button data-action="save">Save</button><button data-action="open">Open</button><button data-action="new">New</button><input type="file" accept=".grughome,.json" hidden id="hFile"><button class="export primary">Export Roblox…</button></div></header>'+
 '<div class="mobile-tabs"><button class="mobile-build">Build tools</button><button class="mobile-inspect">Inspect</button></div><aside class="tools"><b>Build</b><button data-tool="select">Select / Move</button><button data-tool="wall">Walls</button><button data-tool="floor">Floors</button><button data-tool="roof">Roof</button><button data-tool="erase">Erase</button><b>Wall / Floor</b><select id="hBuildMaterial">'+MATERIALS.map(m=>'<option value="'+m.id+'">'+m.label+'</option>').join('')+'</select><b>Stories</b><div class="row"><button data-action="leveldown" aria-label="Previous story">−</button><span class="levels">Floor 1 / 1</span><button data-action="levelup" aria-label="Next story">+</button></div><button data-action="addlevel">Add story</button><select id="hWalls" aria-label="Wall visibility"><option value="cutaway">Cutaway</option><option value="up">Walls up</option><option value="down">Walls down</option></select><label><input type="checkbox" id="hRoof"> Show roof</label></aside>'+
 '<aside class="inspector"><b class="selected-name">Nothing selected</b><div class="object-fields" hidden><label>Color <input type="color" id="hTint" value="#ffffff"></label><label>Scale <input type="range" min=".15" max="5" step=".05" id="hScale"></label><label>Rotate <input type="range" min="-180" max="180" step="15" id="hRotate"></label><label>Lift <input type="range" min="0" max="3" step=".05" id="hLift"></label><span class="surface-status badge"></span></div><div class="structure-fields" hidden><label>Material <select id="hMaterial">'+MATERIALS.map(m=>'<option value="'+m.id+'">'+m.label+'</option>').join('')+'</select></label><label>Color <input type="color" id="hWallColor" value="#b99059"></label><label>Height (blocks) <input type="range" min="1" max="3" step="1" id="hHeight"></label><label>Thickness (blocks) <input type="range" min="1" max="3" step="1" id="hThickness"></label></div><div class="row"><button class="duplicate" disabled>Copy</button><button class="delete" disabled>Delete</button></div><div class="roblox-settings" hidden><b>Roblox voxel settings</b><label>Density <input type="number" id="hDensity" value="26.38" min="1" max="96" step=".01" style="width:66px"></label><label>Colors <select id="hPalette"><option>8</option><option>16</option><option>32</option><option>64</option><option value="0">Exact</option></select></label><label><input id="hSolid" type="checkbox" checked> Solid interior</label><button class="applyvox">Apply voxel settings</button></div><span class="part-status badge" hidden></span><a class="license-link" href="/asset-studio/?mode=roblox#cart" target="_blank" hidden>Activate existing license</a></aside>'+
 '<div class="tipline">Click to select. Drag to move.</div><div class="canvas-controls"><button data-tool="pan">Pan</button><button data-tool="orbit">Orbit</button><button data-action="zoomout" aria-label="Zoom out">−</button><button data-action="zoomin" aria-label="Zoom in">+</button><button data-action="resetcam">Reset</button></div><section class="dock"><div class="docktop"><div class="row"><b class="name">My block home</b><button data-action="rename">Rename</button><button data-action="demo">Sample home</button><span class="badge">Build & Buy</span></div><div class="row"><input class="search" placeholder="Search decor" aria-label="Search decor" maxlength="70" style="border:2px solid;border-radius:7px;padding:7px;width:150px"><button class="more">More →</button></div></div><div class="cats">'+['All',...GROUPS].map(x=>'<button data-cat="'+x+'">'+x+'</button>').join('')+'</div><div class="catalog" aria-label="Generated Asset Studio decor"></div></section><div role="status" class="alert"></div>';
 document.body.append(host);document.documentElement.classList.add('house-edit');new ResizeObserver(()=>host.style.setProperty('--dock-h',q('#house .dock').offsetHeight+'px')).observe(q('#house .dock'));new ResizeObserver(()=>host.style.setProperty('--top-end',q('#house .top').getBoundingClientRect().bottom+'px')).observe(q('#house .top'));window.addEventListener('resize',()=>{const factor=fitFactor();if(factor!==lastFit){cameraState.distance=clampH(cameraState.distance*factor/lastFit,5,50);lastFit=factor}});
 const stage=$h('.stage-input');stage.addEventListener('pointerdown',pointerDown);stage.addEventListener('pointermove',pointerMove);stage.addEventListener('pointerup',pointerUp);stage.addEventListener('pointercancel',pointerUp);stage.addEventListener('contextmenu',e=>e.preventDefault());stage.addEventListener('wheel',e=>{e.preventDefault();cameraState.distance=clampH(cameraState.distance*Math.exp(e.deltaY*.001),5,50)},{passive:false});
 host.addEventListener('click',event=>{const b=event.target.closest('button');if(!b)return;const a=b.dataset.action;if(b.dataset.tool){setTool(b.dataset.tool);q('#house').classList.remove('open-tools','open-inspector')}if(b.classList.contains('mobile-build')){q('#house').classList.toggle('open-tools');q('#house').classList.remove('open-inspector')}if(b.classList.contains('mobile-inspect')){q('#house').classList.toggle('open-inspector');q('#house').classList.remove('open-tools')}if(b.dataset.mode)toggleMode(b.dataset.mode);if(b.dataset.cat){category=b.dataset.cat;resetCatalog()}
 const actions={undo,redo,demo:()=>sampleHome().catch(e=>status(e.message)),leveldown:()=>setLevel(level-1),levelup:()=>setLevel(level+1),addlevel:()=>addLevel(),zoomout:()=>cameraState.distance=clampH(cameraState.distance*1.2,5,50),zoomin:()=>cameraState.distance=clampH(cameraState.distance/1.2,5,50),resetcam:()=>Object.assign(cameraState,{x:0,z:0,y:floorY(level)+.25,yaw:.75,pitch:-.77,distance:Math.min(46,21*fitFactor())}),save:()=>saveFile(scene.name+'.grughome',JSON.stringify(scene,null,2),'application/json'),open:()=>$h('#hFile').click(),new:()=>{if(confirm('Start a new home? You can undo this.'))mutate(()=>{scene=starter();selectedReset()})},rename:()=>{let n=prompt('Project name',scene.name);if(n?.trim())mutate(()=>scene.name=n.trim().slice(0,100))}};
 if(actions[a])actions[a]();if(b.classList.contains('playbutton'))setPlay(editing);if(b.classList.contains('duplicate'))duplicate();if(b.classList.contains('delete'))remove();if(b.classList.contains('export'))exportBuild();if(b.classList.contains('more')){loadMore();$h('.catalog').scrollBy({left:500,behavior:'smooth'})}if(b.classList.contains('applyvox')){density=clampH(+$h('#hDensity').value,1,96);colorLimit=+$h('#hPalette').value;solid=$h('#hSolid').checked;refresh()}
 });
 $h('#hFile').onchange=e=>{if(e.target.files[0])openProject(e.target.files[0]);e.target.value=''};
 $h('#hBuildMaterial').onchange=e=>materialId=e.target.value;$h('#hWalls').onchange=e=>{wallView=e.target.value;requestGrid()};$h('#hRoof').onchange=e=>{roofVisible=e.target.checked;requestGrid()};
 const bind=(id,field,parse)=>{const structural=['height','thickness'].includes(field);let el=$h(id),old=null;el.onfocus=()=>old=clone(scene);el.oninput=()=>{const o=selected();if(o){if(!old)old=clone(scene);if(!structural){o[field]=parse(el.value);if(!o.kind)requestGrid()}}};el.onchange=()=>{if(old){if(structural&&selected()){selected()[field]=parse(el.value);if(totalCells()>MAX_HD_BLOCKS){scene=old;old=null;refresh();status('8,000 HD block budget reached.');return}}past.push(old);future=[];old=null;persist();refresh()}}};
 bind('#hTint','tint',v=>v);bind('#hScale','scale',Number);bind('#hRotate','yaw',v=>Number(v)*Math.PI/180);bind('#hLift','lift',Number);bind('#hMaterial','mat',v=>v);bind('#hWallColor','color',v=>v);bind('#hHeight','height',Number);bind('#hThickness','thickness',Number);
 let timer;$h('.search').oninput=()=>{clearTimeout(timer);timer=setTimeout(resetCatalog,250)};$h('.catalog').onscroll=()=>{const a=$h('.catalog');if(a.scrollLeft+a.clientWidth>a.scrollWidth-260)loadMore()};
 window.addEventListener('keydown',e=>{if(!editing){if(e.key==='Escape'){setPlay(false);e.preventDefault();e.stopImmediatePropagation()}return}if(e.target.closest('input,select,textarea')){e.stopImmediatePropagation();return}const k=e.key.toLowerCase();if(e.ctrlKey&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(e.ctrlKey&&k==='y'){e.preventDefault();redo()}else if(k==='delete')remove();else if(k==='escape')setTool('select');else if(k==='r'&&selected()?.kind)mutate(()=>selected().yaw=(selected().yaw+Math.PI/2)%(Math.PI*2));else if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){gridDirty=true;cameraState.x+=(['d','arrowright'].includes(k)?1:['a','arrowleft'].includes(k)?-1:0);cameraState.z+=(['s','arrowdown'].includes(k)?1:['w','arrowup'].includes(k)?-1:0)}e.stopImmediatePropagation()},true)
}
async function ready(){initCube();ui();readyFlag=true;requestGrid();opts.fov=52;try{await initAssets();const saved=localStorage.getItem(SAVE);if(saved){try{scene=validateProject(JSON.parse(saved))}catch{status('The earlier prototype save is not aligned to the original block grid. Starting with a fresh lot.')}}await resetCatalog()}catch(err){status('Decor catalog: '+err.message)}refresh()}
return {ready,draw,camera,editing:()=>editing,collisions,syncGrid,blockStyle,
 // QA inspection: no license or download controls are bypassed.
 inspect:()=>({scene:clone(scene),mode:modeH,editing,level,selection,tool,models:[...models.values()].filter(m=>m.source).length,voxel:[...voxelCache.values()].map(e=>e.result?{partCount:e.result.partCount,limited:e.result.limited}:e.error||'pending'),camera:{...cameraState},busyVox,assetState:{S:!!app?.S,draw:!!app?.draw,light:!!app?.light,kinds:catalog.length,loadingCatalog,loadingCount}}),
 ...(/^(127\.0\.0\.1|localhost)$/.test(location.hostname)?{test:()=>({plane,hit,placement,xmlForBuild,validateProject,allowed,nativeFree,blockCells,compileCells,mergedStructures,structureBounds})}:{})
};
})();
