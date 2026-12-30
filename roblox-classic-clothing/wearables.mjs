import {mountCatalog,$,freshSeed,options} from '/static/grug/generated-catalog.mjs';
import {readRecipe} from '/static/grug/catalog-handoff.mjs';
import {clothingAPI} from './catalog.mjs';

const ACCESSORY_GROUPS=[['eyewear','Glasses & goggles'],['earrings','Earrings'],['necklaces','Necklaces'],['sound','Headphones'],['purses','Bags'],['back','Swords'],['hair','Hair styles'],['fringe','Hair fringes'],['extras','Hair extras'],['faces','Illustrated faces'],['tops','3D tops'],['bottoms','3D bottoms']];
let accessories,faceModule,faces;
const getFaces=()=>faceModule??=import('./illustrated.mjs').then(m=>faces=m).catch(e=>{faceModule=null;throw e});
const faceGroups=[['all','All faces'],['anime','Varied Anime'],['female','Female'],['male','Male'],['original','Original'],['sketch','Hand-drawn mixes'],['studio','Studio portraits']];
const faceOnly=s=>s.kind==='faces';
const ff=$('#ffPanel'), ids=$('#ffIDs'), group=$('#ffGroup'), search=$('#gcSearch'), hint=$('#ffHint');
const oldHint=search.placeholder;
const run=fn=>getFaces().then(fn).catch(()=>$('#gcStatus').textContent='The face preview could not load. Try again.');
const rig=$('#ffR6');
$('button',rig).onclick=()=>rig.close();rig.addEventListener('close',()=>document.dispatchEvent(new Event('catalog-dialog-close')));
$('#ffTry').onclick=()=>run(m=>m.tryR6());
function controls(state,view,set){
 ff.hidden=!faceOnly(state)||view==='saved';
 search.placeholder=ff.hidden?oldHint:'Face name or ID';
 if(ff.hidden)return;
 ids.checked=state.ids==='1';
 hint.textContent=ids.checked?'Click either ID to copy':'Includes free sketch PNGs';
 options(group,ids.checked?faceGroups.slice(0,5):faceGroups,state.collection);
 ids.onchange=()=>set({ids:ids.checked?'1':'0',collection:'all'});
 group.onchange=()=>set({collection:group.value});
 $('#ffNew').onclick=()=>run(m=>m.newSketch(Number(freshSeed())));
}

const getAccessories=()=>accessories??=import('/roblox-accessories/catalog.mjs').then(m=>m.accessoryAPI).catch(e=>{accessories=null;throw e});
const garment=k=>k==='shirt'||k==='pants';
const native=row=>row.faceSource?getFaces().then(m=>m.faceAPI):row.slot?Promise.resolve(clothingAPI):getAccessories();
async function series(state){
 const selected=state.kind==='all'?['shirt','pants',...ACCESSORY_GROUPS.map(x=>x[0])]:state.kind==='accessories'?ACCESSORY_GROUPS.map(x=>x[0]):[state.kind];
 const stores=new Map(),positions=new Map(),ended=new Set(),rows=[];let cursor=0,pruned=0;
 async function source(k){
  if(!stores.has(k)){
   const s={...state,kind:k,slot:k,line:state.kind==='all'?'all':state.line,source:state.kind==='all'?'all':state.source,color:state.kind==='all'?'all':state.color};
   if(k==='faces'&&(state.kind==='faces'||s.color==='all')){
    if(state.kind!=='faces'){s.ids='0';s.collection='all'}
    if(s.ids==='1'&&['studio','sketch'].includes(s.collection))s.collection='all';
    stores.set(k,(await getFaces()).series(s,async()=>(await getAccessories()).series({...s,color:'all'})));
   }else{
    const api=garment(k)?clothingAPI:await getAccessories();
    stores.set(k,await api.series(s));
   }
  }
  return stores.get(k)
 }
 return {get length(){return ended.size===selected.length?rows.length:undefined},prune(i){while(pruned<Math.min(i,rows.length))delete rows[pruned++];for(const [k,s] of stores)s.prune?.(Math.max(0,(positions.get(k)||0)-2))},async item(i){
   while(rows.length<=i&&ended.size<selected.length){
    const k=selected[cursor++%selected.length];if(ended.has(k))continue;
    const n=positions.get(k)||0;const item=await (await source(k)).item(n);positions.set(k,n+1);
    if(!item){ended.add(k);continue}
    item.index=rows.length;rows.push(item);
   }return rows[i]||null;
 }};
}
const url=new URL(location.href);
// Exact saved Avatar Maker portraits from Megan don't have published IDs.
const requested=readRecipe(url);
if(requested?.row.kind==='faces'&&!requested.row.faceID){url.searchParams.set('ids','0');history.replaceState(history.state,'',url)}
if(!url.searchParams.has('kind')&&['shirt','pants'].includes(url.searchParams.get('slot'))){url.searchParams.set('kind',url.searchParams.get('slot'));history.replaceState(history.state,'',url)}
mountCatalog({name:'Roblox wearables',pictures:'/roblox-classic-clothing/pics/',storageKey:'grug.wearables.saved.v1',defaults:{kind:'all',line:'all',source:'all',color:'all',ids:'1',collection:'all'},controls,
 cardActions:(card,row)=>{if(row.faceSource)faces?.cardActions(card,row)},
 groups:[
 {key:'ids',items:[['1','Roblox IDs only'],['0','All faces']],when:()=>false,include:faceOnly},
 {key:'collection',items:faceGroups,when:()=>false,include:faceOnly},
 {key:'kind',pictures:true,name:'Categories',items:[['all','All wearables'],['shirt','Classic shirts'],['pants','Classic pants'],['accessories','All accessories'],...ACCESSORY_GROUPS]},
 {...clothingAPI.groups[1],when:s=>garment(s.kind)},
 {...clothingAPI.groups[2],when:s=>garment(s.kind)},
 {key:'color',name:'Colors',when:s=>s.kind!=='all'&&s.kind!=='faces'&&!garment(s.kind),items:[['all','All colors'],...['black','white','gray','red','orange','yellow','brown','green','teal','blue','purple','pink'].map(c=>[c,c[0].toUpperCase()+c.slice(1)])]}
 ],series,
 preview:async(row,state)=>{const a=await native(row);return a.preview(row,state)},
 detail:async(row,state)=>{const a=await native(row);return a.detail(row,state)},
 download:async(row,state)=>{const a=await native(row);return a.download(row,state)},
 buttonLabel:row=>row.faceSource==='published'?'Copy IDs':row.faceSource==='sketch'?'Free PNG':row.slot||row.kind==='faces'?'Download PNG':'Download GLB'
});
