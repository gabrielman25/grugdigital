/* The exact original Kimiland palette from Avatar Maker's authored collection.
 * Theme variants use native military/medieval roles, not raster recoloring. */
export const palette=Object.freeze({cream:'#fffaf0',pink:'#f986a9',soft:'#ffa3bd',blue:'#74b4ea',sky:'#92c8f8',butter:'#ffeea0',lilac:'#d3c2f8',rasp:'#ee5f8c',denim:'#5b8fcb'});
const sets=[
 {name:'Rose',camo:'kimilandRose',main:'pink',second:'cream',accent:'rasp',metal:'pink',dark:'denim',pants:'lilac',trim:'butter',gear:'rasp'},
 {name:'Sky',camo:'kimilandSky',main:'sky',second:'cream',accent:'blue',metal:'sky',dark:'denim',pants:'denim',trim:'cream',gear:'blue'},
 {name:'Lilac',camo:'kimilandLilac',main:'lilac',second:'soft',accent:'denim',metal:'lilac',dark:'rasp',pants:'sky',trim:'butter',gear:'denim'}
];
export const nativeCamoPalettes=Object.freeze({
 kimilandRose:['pink','rasp','cream','lilac','denim'].map(k=>palette[k]),
 kimilandSky:['sky','denim','cream','lilac','blue'].map(k=>palette[k]),
 kimilandLilac:['lilac','denim','soft','cream','rasp'].map(k=>palette[k])
});
export const seedHash=value=>{let a=2166136261;for(const c of String(value))a=Math.imul(a^c.charCodeAt(0),16777619);return a>>>0};
const roleName=x=>String(x||'outfit').replace(/(^|[-_\s])\w/g,m=>m.toUpperCase()).replaceAll('-',' ');
export function themedDesign(base,index=0){
 const kind=base.line==='mil'?'mil':base.line==='med'?'med':base.p?.top==='military'?'mil':base.p?.top==='medieval'?'med':null;
 if(!kind)return base;
 const s=sets[((index%sets.length)+sets.length)%sets.length],d=structuredClone(base),p=d.p;
 const get=k=>palette[s[k]];
 d.line='kimiland';d.kimilandTheme=kind==='mil'?'military':'medieval';d.kimilandColor=s.name;
 d.name='Kimiland '+s.name+' '+(base.name?roleName(base.name):roleName(kind==='mil'?base.p.mrole:base.p.drole));
 if(base.id)d.id='kimi-'+base.id+'-'+s.name.toLowerCase();
 // Preserve the native role, cut and selected structural details. Only
 // recolor native material inputs; the original artist's role shader and
 // cloth/metal/armor patterns still generate the exact UV template.
 Object.assign(p,{k_c1:s.main,k_c2:s.second,k_acc:s.accent,k_b1:s.pants,k_b2:s.second,k_s1:s.trim,k_s2:s.accent,k_s3:s.dark});
 if(kind==='mil')Object.assign(p,{line:'mil',mteam:'none',mpal:s.camo,mcolor:get('main'),mpants:get('pants'),mgear:get('gear'),mboot:get('dark'),mmud:0});
 else Object.assign(p,{line:'med',dteam:'none',dcolor:get('main'),dcolor2:get('second'),ddark:get('dark'),dband:get('trim'),dpants:get('pants'),dmetal:get('metal'),dtrim:get('trim'),dleather:get('dark'),dpatcol:get('accent'),dink:get('dark')});
 return d;
}
export function rollKimiland(engine,seed){
 const n=seedHash(seed);
 if(n%3===0)return engine.roll('kimiland',String(seed));
 return themedDesign(engine.roll(n%3===1?'mil':'med',String(seed)),Math.floor(n/3)%sets.length);
}
/* Curated roles from the existing native catalog; the ten additions are
   derived every time the wardrobe is built, not baked as new thumbnail files. */
export const themedRoles=Object.freeze([
 ['mil-infantry',0],['mil-heavy-trooper',1],['mil-medic',2],['mil-camo-bomber-jacket',0],['mil-sniper-scout',1],
 ['med-knight',0],['med-champion-in-plate',2],['med-archer',1],['med-wizard',2],['med-queen',0]
]);
export function expandKimilandCatalog(rows){
 const existing=new Set(rows.map(d=>d.id)),variants=[];
 for(const [id,i] of themedRoles){const source=rows.find(d=>d.id===id);if(!source)throw Error('Missing native Kimiland role: '+id);const d=themedDesign(source,i);d.at=100+variants.length;if(!existing.has(d.id)){variants.push(d);existing.add(d.id)}}
 const result=rows.slice(),last=result.findLastIndex(d=>d.line==='kimiland');
 result.splice(last+1,0,...variants);return result;
}
