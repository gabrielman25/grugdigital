// Public native names are matched before this module. Only a reviewed
// WordNet subtree or an existing explicit concept can propose a substitute.
import R from './registry.mjs';
import {pathFor} from './taxonomy.mjs';

const meanings = new Map();
for (const [key,entry] of Object.entries(R.concepts))
  for (const [role,read] of Object.entries(entry.readings||{}))
    meanings.set(read[3],{key,role});

const owns = (obj,key)=>Object.hasOwn(obj,key)?obj[key]:undefined;
const roleOf = key=>{
  const path=pathFor(key);
  return path.includes('category:fruit')?'fruit':path.includes('category:plant')?'plant':null;
};

export function family(id,initial) {
  const extra=R.branches[id];
  return extra ? R.categoryKeys[extra[0]] : initial;
}

// When the meanings are fruit and the plant bearing it, a bare noun usually
// asks for the fruit. Keep unrelated first readings and explicit POS intact.
export function choose(senses,context,number) {
  const candidates=senses.map((row,rank)=>{
    const known=meanings.get(row.id);
    const category=family(row.id,row.category), role=known?.role||roleOf(category);
    return {...row,rank,category,role,known};
  });
  const explicit=candidates.find(s=>s.id===number);
  if (explicit) return explicit;
  const first=candidates[0];
  if (!first || !first.role && !context) return first;
  const plant=candidates.find(x=>x.role==='plant');
  const fruit=candidates.find(x=>x.role==='fruit');
  if (context==='plant' && plant) return plant;
  if (fruit && (context==='fruit' || context==='packaged' || first.role==='plant')) return fruit;
  return first;
}

export function reading(entry,context) {
  const all=entry?.readings;
  if (!all) return;
  return all[context==='plant'?'plant':'fruit'] || all.plant;
}

// A reviewed category is allowed to lend a generator. Incidental words
// in scenes, grocery branding, or an arbitrary member of a broad group
// never enter this list. A more specific family beats a distant root.
export function substitute(c,entry,distance,category) {
  if (c.define || entry?.wear || entry?.pages || c.asset) return;
  const path=pathFor(category);
  const categoryId=path.find(key=>R.categories[key].fallback);
  const rule=R.categories[categoryId];
  if (!rule) return;
  if (c.context==='packaged') {
    const dest=path.find(id=>R.categories[id].packaged);
    if (!dest) return;
    const target=R.categories[dest].packaged;
    return {target,via:dest,reason:'The fresh berries model is packaged produce. It cannot make individual loose berries.'};
  }
  if (entry?.asset && !distance) return;
  const precise=distance && entry?.asset && R.models[entry.asset]?.[4] &&
    !entry.closest && (!['object:tree','object:flower'].includes(c.key) || categoryId===entry.category);
  if (precise) return {target:c.key,via:categoryId,reason:'The selected meaning is a kind of '+entry.names[0]+'. This is the closest available shape.'};
  const dest=owns(R.concepts,rule.fallback);
  if (!dest || !R.models[dest.asset]?.[4]) return;
  return {target:rule.fallback,via:categoryId,reason:rule.reason};
}
