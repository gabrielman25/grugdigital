import {mountCatalog} from '/static/grug/generated-catalog.mjs';
import {clothingAPI} from './catalog.mjs';

const ACCESSORY_GROUPS=[['eyewear','Glasses & goggles'],['earrings','Earrings'],['necklaces','Necklaces'],['sound','Headphones'],['purses','Bags'],['back','Swords'],['hair','Hair styles'],['fringe','Hair fringes'],['extras','Hair extras'],['faces','Illustrated faces'],['tops','3D tops'],['bottoms','3D bottoms']];
let accessories;
const getAccessories=()=>accessories??=import('/roblox-accessories/catalog.mjs').then(m=>m.accessoryAPI).catch(e=>{accessories=null;throw e});
const garment=k=>k==='shirt'||k==='pants';
const native=row=>row.slot?Promise.resolve(clothingAPI):getAccessories();
async function series(state){
 const selected=state.kind==='all'?['shirt','pants',...ACCESSORY_GROUPS.map(x=>x[0])]:state.kind==='accessories'?ACCESSORY_GROUPS.map(x=>x[0]):[state.kind];
 const stores=new Map(),positions=new Map(),ended=new Set(),rows=[];let cursor=0,pruned=0;
 async function source(k){if(!stores.has(k)){const api=garment(k)?clothingAPI:await getAccessories();stores.set(k,await api.series({...state,kind:k,slot:k,line:state.kind==='all'?'all':state.line,source:state.kind==='all'?'all':state.source,color:state.kind==='all'?'all':state.color}))}return stores.get(k)}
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
if(!url.searchParams.has('kind')&&['shirt','pants'].includes(url.searchParams.get('slot'))){url.searchParams.set('kind',url.searchParams.get('slot'));history.replaceState(history.state,'',url)}
mountCatalog({name:'Roblox wearables',pictures:'/roblox-classic-clothing/pics/',storageKey:'grug.wearables.saved.v1',defaults:{kind:'all',line:'all',source:'all',color:'all'},groups:[
 {key:'kind',pictures:true,name:'Categories',items:[['all','All wearables'],['shirt','Classic shirts'],['pants','Classic pants'],['accessories','All accessories'],...ACCESSORY_GROUPS]},
 {...clothingAPI.groups[1],when:s=>garment(s.kind)},
 {...clothingAPI.groups[2],when:s=>garment(s.kind)},
 {key:'color',name:'Colors',when:s=>s.kind!=='all'&&!garment(s.kind),items:[['all','All colors'],...['black','white','gray','red','orange','yellow','brown','green','teal','blue','purple','pink'].map(c=>[c,c[0].toUpperCase()+c.slice(1)])]}
 ],series,
 preview:async(row,state)=>{const a=await native(row);return a.preview(row,state)},
 detail:async(row,state)=>{const a=await native(row);return a.detail(row,state)},
 download:async(row,state)=>{const a=await native(row);return a.download(row,state)},
 buttonLabel:row=>row.slot||row.kind==='faces'?'Download PNG':'Download GLB'
});
