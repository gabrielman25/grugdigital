/* A same-origin, local-only recipe handoff. No asset bytes, commercial codes,
   visitor tracking, remote data or prompt text are stored. */
const KEY='grug.catalog.handoff.v1',LIMIT=16,AGE=7*86400000;
const ROUTES={wearables:'/roblox-classic-clothing/',skins:'/minecraft-skins/'};
export function cleanRecipe(row){return JSON.parse(JSON.stringify(row,(k,v)=>k==='preview'||k==='__savedState'||k==='__savedId'||k==='index'?undefined:v))}
function read(){try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(a)?a.filter(r=>r&&Date.now()-r.at<AGE&&ROUTES[r.route]):[]}catch{return []}}
export function recipeURL(route,row,state){
 const path=ROUTES[route];if(!path)throw Error('Unknown catalog');
 const params=new URLSearchParams();
 for(const k of ['kind','line','source','color','mode','style','size','seed','q'])if(typeof state[k]==='string')params.set(k,state[k]);
 if(state.slim)params.set('slim','1');
 const item={id:crypto.randomUUID(),route,at:Date.now(),row:cleanRecipe(row),state:{...state}};
 let exact=false;
 try{
   const current=read(),json=JSON.stringify([item,...current].slice(0,LIMIT));
   if(JSON.stringify(item).length<60000){localStorage.setItem(KEY,json);params.set('recipe',item.id);exact=true}
 }catch{}
 return {url:path+'?'+params,exact};
}
export function readRecipe(url){
 const token=url.searchParams.get('recipe');if(!token||!/^[-a-f0-9]{36}$/i.test(token))return null;
 const item=read().find(x=>x.id===token&&ROUTES[x.route]===url.pathname);
 if(!item||!item.row||typeof item.row.title!=='string'||!item.state)return null;
 if(item.route==='skins'&&!(item.row.o||item.row.pack&&Array.isArray(item.row.members)))return null;
 if(item.route==='wearables'&&!(item.row.d&&item.row.slot||item.row.kind&&item.row.design))return null;
 return structuredClone(item);
}
export function firstRecipe(series,recipe){
 if(!recipe)return series;
 return Promise.resolve(series).then(source=>{
  const first=cleanRecipe(recipe.row);let offset=0,rows=[first],ended=false,pruned=0;
  const same=r=>(r.key||r.seed)===(first.key||first.seed)&&r.slot===first.slot&&r.kind===first.kind&&!!r.pack===!!first.pack;
  return {get length(){return ended?rows.length:undefined},prune(n){while(pruned<Math.min(n,rows.length))delete rows[pruned++];source.prune?.(Math.max(0,offset-8))},async item(n){
   if(rows[n])return rows[n];while(rows.length<=n&&!ended){const r=await source.item(offset++);if(!r){ended=true;break}if(same(r))continue;rows.push(r)}return rows[n]||null;
  }};
 });
}
