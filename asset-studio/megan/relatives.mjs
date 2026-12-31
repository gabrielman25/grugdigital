// Local semantic retrieval. The compiler records connections, not answers.
// A model's presence in the graph authorizes neither a purchase nor a download.
import R from './registry.mjs';
import {inventory, forms, normalize} from './dictionary.mjs';
import {pathFor, propertiesFor, modelCategories} from './taxonomy.mjs';

const own=(obj,key)=>Object.hasOwn(obj,key)?obj[key]:undefined;
const unique=x=>[...new Set(x)];
const label=s=>s?.split(':').at(-1).replace(/-/g,' ');
const nouns=new Set([5,6,8,13,14,15,17,18,20,25,27]); // WordNet noun lexicographer files
const mentions=(text,word)=>(' '+text+' ').includes(' '+word+' ');
const opposite=(key,others)=>R.conflicts.some(pair=>pair.includes(key) && pair.some(x=>x!==key && others.includes(x)));
const signal=(p,id)=>p.signals?.includes(id) || p.accents?.includes(id);
const attr=id=>/^(?:material|style|theme|color):/.test(id);

function route(nodes, roots, depth=0) {
  const chain=new Map();
  const queue=roots.map(root=>[root,depth]);
  for (const [key,d] of queue) {
    const n=nodes[key];
    if (!n || chain.has(key)) continue;
    chain.set(key,d);
    for (const up of n[1]) queue.push([up,d+1]);
  }
  return chain;
}

function directory(data) {
  const terms=new Map(), members=new Map(), models=new Map();
  const post=(word,item)=>{
    for (const variant of forms(normalize(word))) {
      if (!variant || variant.length<2) continue;
      if (!terms.has(variant)) terms.set(variant,[]);
      const hits=terms.get(variant);
      if (!hits.some(hit=>hit.asset===item.asset && hit.target===item.target &&
            hit.axis===item.axis && hit.value===item.value && hit.weight>=item.weight)) hits.push(item);
    }
  };
  for (const [asset,[heads,words,axis,values,edges]] of Object.entries(data.models)) {
    const row=own(R.models,asset);
    if (!row) throw Error('Stale catalog index');
    const title=normalize(row[0]);
    const profiles=Object.entries(R.profiles).filter(([,p])=>p.asset===asset);
    const categories=unique(modelCategories(asset).flatMap(pathFor));
    const context=normalize([title,words,R.groups[row[1]],...heads].join(' '));
    const model={asset,title,profiles,categories,context,axis,values,order:row[3],
      domains:unique(edges.map(([id])=>data.nodes[id][3]))};
    models.set(asset,model);
    post(title,{asset,weight:5});
    post(R.groups[row[1]],{asset,weight:2,department:true});
    for (const id of categories) post(label(id),{asset,weight:2,department:true});
    for (const term of heads) post(term,{asset,weight:3});
    for (const word of words.split(' ')) post(word,{asset,weight:1});
    for (const value of values) post(value,{asset,weight:2,axis,value});
    for (const [code,p] of profiles) {
      for (const w of p.words||[]) post(w,{asset,weight:2,code});
      for (const id of p.signals||[]) for (const w of R.tags[id]||[]) post(w,{asset,weight:2,code});
    }
    for (const [id,weight] of edges) {
      const n=data.nodes[id];
      for (const name of [n[0],...n[4]]) post(name,{asset,weight:Math.min(3,weight)});
      for (const [parent,dist] of route(data.nodes,[id])) {
        if (!members.has(parent)) members.set(parent,[]);
        members.get(parent).push({asset,id,weight,dist});
      }
    }
  }
  for (const [target,entry] of Object.entries(R.concepts)) {
    if (!models.has(entry.asset)) continue;
    const ref=R.rootIds[entry.sense];
    for (const term of entry.names) post(term,{asset:entry.asset,target,weight:5});
    if (ref!==undefined) {
      const node=data.nodes[ref];
      if (!node) continue;
      for (const term of [node[0],...node[4]]) post(term,{asset:entry.asset,target,weight:4});
      for (const hit of members.get(ref)||[])
        if (hit.id===ref && hit.asset===entry.asset) hit.target=target;
    }
  }
  return {terms,members,models,nodes:data.nodes,frequency:data.frequency};
}
let loaded;
export async function index() {
  return loaded ||= directory(await inventory());
}

// A complete part of speech or a user's explicit sense is decisive. A
// category, a habitat or a word in the surrounding phrase can break a tie.
// Otherwise prefer the first concrete reading. Edible forms precede their
// crops, living animals precede their food meanings, unless context says so.
export function interpret(c,group,db,anchor) {
  const senses=group.senses.map((s,i)=>({...s,rank:i}));
  if (group.pos!=='n') return senses[0];
  const context=normalize(c.context||'');
  const choices=senses.filter(s=>nouns.has(s.domain));
  if (!choices.length) return senses[0];
  const fixed=choices.find(s=>s.id===anchor);
  const domains=new Set(choices.map(s=>s.domain));
  const explicit=c.ids.filter(id=>id.startsWith('category:') || id.startsWith('habitat:'));
  for (const s of choices) {
    const path=pathFor(s.category);
    const scope=[...path,...propertiesFor(path)];
    const trail=route(db.nodes,s.nodes||[],s.depth);
    const words=[...trail.keys()].slice(0,4).flatMap(k=>[db.nodes[k][0],...db.nodes[k][4]]);
    const cues=unique([...scope.filter(x=>explicit.includes(x) || mentions(context,label(x))).map(label),
      ...words.filter(w=>w.length>2 && mentions(context,w))]);
    // A contextual descriptor may name a descendant or the department
    // directly, even when it is absent from the chosen dictionary label.
    for (const tok of context.split(' ')) {
      if (tok.length<3) continue;
      const hits=db.terms.get(tok)||[];
      if (hits.some(hit=>hit.weight>=3 && db.models.get(hit.asset).categories.some(id=>path.includes(id)))) cues.push(tok);
    }
    s.cues=unique(cues);
    s.utility=100*s.cues.length-s.rank;
    // Prefer a renderable object over a place or a person sharing its name.
    if ([14,15,18].includes(s.domain) && choices.some(x=>[5,6,13,17,20].includes(x.domain))) s.utility-=20;
    if (s.id===anchor) s.utility+=30;
    if (domains.has(20) && s.domain===13) s.utility+=12;
    if (domains.has(13) && s.domain===5) s.utility+=16;
    if (s.domain===20 && explicit.some(k=>pathFor(k).includes('category:plant'))) s.utility+=40;
    if (s.domain===13 && c.ids.includes('style:packaged')) s.utility+=40;
    if (c.omit.some(k=>scope.includes(k))) s.utility-=200;
    s.family=label(path[0]) || words.find(w=>w!==c.word && w.length>2);
  }
  choices.sort((a,b)=>b.utility-a.utility || a.rank-b.rank);
  const best=choices[0];
  // Animal and artifact readings are incompatible shapes. Do not collapse
  // them to the first string match. The continuation carries a sense id.
  if (!fixed && !best.cues.length && domains.has(5) && domains.has(6) && !c.omit.length) {
    const options=[5,6].map(domain=>choices.find(s=>s.domain===domain));
    if (options.every(s=>s.family) && options[0].family!==options[1].family) return {options};
  }
  return best;
}

function optionsFor(model,c,hints,term,profile) {
  const colors=c.ids.filter(x=>x.startsWith('color:'));
  const picks=[];
  for (const [key,p] of model.profiles) {
    const avoid=c.omit.some(id=>signal(p,id)) || c.ids.some(id=>p.avoid?.includes(id) || opposite(id,p.signals||[]));
    if (avoid) continue;
    // A requested color takes precedence over a fixed, conflicting accent.
    if (colors.length && p.accents?.length && !colors.some(id=>p.accents.includes(id))) continue;
    const from=c.ids.filter(id=>signal(p,id)), without=c.omit.filter(id=>p.excludes?.includes(id));
    const inferred=hints.filter(id=>signal(p,id) && !opposite(id,c.ids));
    // If a requested color conflicts with a fixed accent, prefer the
    // finish on this same mesh that omits the conflicting effect.
    const quiet=colors.length && model.profiles.some(([,alt])=>alt.accents?.length &&
      !colors.some(id=>alt.accents.includes(id)) && hints.some(id=>signal(alt,id) && p.excludes?.includes(id)));
    const named=term && p.words?.includes(term);
    if (!(from.length || without.length || inferred.length || named || quiet || profile===key || p.default)) continue;
    const tint='color:'+p.locks[p.color];
    const fit=from.length*18 + without.length*16 + (named?8:0) + (profile===key?6:0)
      + inferred.length*5 + (hints.includes(tint)?4:0) + (p.default?1:0);
    picks.push({profile:key,look:p,fit,from,without,inferred});
  }
  return picks.sort((a,b)=>b.fit-a.fit)[0];
}

const evidenceNames={
  name:'Catalog name', alias:'Catalog alias', sense:'Same meaning', ancestor:'Broader object',
  kin:'Shared family', gloss:'Definition clue', option:'Native option', keyword:'Catalog description',
  category:'Shared category', group:'Catalog group'
};
export const level=id=>evidenceNames[id]||'Related shape';

// Evidence levels intentionally have room for context and ties. A weak
// word in a scene or a generic WordNet root cannot nominate an object.
export function retrieve(c,sense,db,gloss,hints) {
  const source=normalize(c.word), requested=own(R.concepts,c.key);
  const family=pathFor(sense?.category || requested?.category);
  const context=normalize(c.context||'').split(' ').filter(w=>w.length>=3);
  const candidates=new Map(), base=c.asset||requested?.asset;
  const explicit=c.ids.filter(attr), wanted=c.ids.find(x=>x.startsWith('color:'));
  const tint=wanted||hints.find(x=>x.startsWith('color:'));
  const packageMode=explicit.includes('style:packaged');
  // Proper names within a definition are usually context, not ingredients.
  const evidence=normalize((gloss||'').replace(/\b[A-Z][A-Za-z-]*\b/g,' '));
  const put=(match,rule,score,clue,extra={})=>{
    const {asset,target,axis,value,code}=match;
    const model=db.models.get(asset);
    if (!model || c.omit.includes('model:'+asset) ||
        c.omit.some(id=>id===target || R.concepts[id]?.asset===asset || model.categories.includes(id))) return;
    const hit=own(R.concepts,target);
    const common=family.find(id=>model.categories.includes(id));
    const look=optionsFor(model,c,hints,clue,code);
    const recipe=hit?.locks||{};
    const genuine=rule==='name'||rule==='alias'||rule==='sense';
    let bonus=common?10-Math.min(8,family.indexOf(common)*3):0;
    if (sense && model.domains.includes(sense.domain)) bonus+=6;
    if (rule==='gloss' && !common && !model.domains.includes(sense?.domain) &&
        !(sense?.domain===13 && model.domains.includes(20)) && !code) bonus-=130;
    if (look) bonus+=Math.min(14,look.fit);
    if (tint && look?.look) bonus+=look.look.locks[look.look.color]===label(tint)?7:4;
    if (target && Object.keys(recipe).length) bonus+=3;
    if (model.axis==='flavour' && packageMode) bonus+=75;
    if (model.axis==='flavour' && !packageMode) bonus-=5;
    if (axis==='flavour' && !packageMode && ![13,20].includes(sense?.domain)) return;
    if (rule==='gloss' && axis && !code) bonus-=32;
    for (const tag of c.ids) if (model.categories.includes(tag)) bonus+=10;
    for (const w of context) if (mentions(model.context,w)) bonus+=5;
    // Prefer a generic model when only a broad category fits. A named
    // ingredient, supported finish, noun relation or explicit trait wins first.
    const spec={...recipe};
    if (axis && !look?.look?.locks?.[axis] && axis===model.axis && model.values.includes(value))
      spec[axis]=value;
    if (packageMode && model.axis==='flavour') {
      const v=model.values.find(x=>forms(normalize(x)).includes(source));
      if (v) spec[model.axis]=v;
    }
    const scoreWithContext=score+bonus;
    const candidate={asset,target,rule,clue,via:extra.via,depth:extra.depth,score:scoreWithContext,
      exact:genuine,locks:spec,order:model.order,label:hit?.label||R.models[asset][0],
      ...(look||{})};
    if (axis && spec[axis]) candidate.option=[axis,spec[axis]];
    const old=candidates.get(asset);
    if (!old || scoreWithContext>old.score) candidates.set(asset,candidate);
  };

  if (base) put({asset:base,target:c.key},c.key?'alias':'name',900,source);
  const hitsFor=word=>unique(forms(word).flatMap(w=>db.terms.get(w)||[]));
  const originalHits=hitsFor(source);
  for (const match of originalHits) {
    if (match.weight===5 && (!base || match.asset===base)) put(match,'name',850,source);
    // An exact food option is better evidence than a secondary ingredient
    // in its definition. Retain the real container and disclose the setting.
    else if (match.axis && (match.axis==='kind' || match.axis==='drink' ||
        match.axis==='flavour' && (packageMode || sense?.domain===13 && !c.ids.includes('style:loose'))))
      put(match,'option',packageMode?830:605,source);
    else if (match.weight===3) put(match,'keyword',490,source);
    else if (match.weight===1 && originalHits.length<=60) put(match,'keyword',315,source);
    else if (match.code || match.axis) put(match,'option',450,source);
  }
  // Readings that have no noun sense need a real native name. A word used as
  // a descriptor by itself isn't an instruction to select a random prop.
  if (sense?.domain && nouns.has(sense.domain)) {
    let narrower=false;
    for (const [parent,up] of route(db.nodes,sense.nodes||[],sense.depth)) {
      const [term,,count,domain]=db.nodes[parent];
      const cohort=db.members.get(parent)||[];
      if (!nouns.has(domain) || count>16000 || cohort.length>280) continue;
      for (const hit of cohort) {
        const down=hit.dist, span=up+down;
        const via=family.find(x=>label(x)===term);
        if (!span && hit.weight===4) {
          put(hit,'sense',770,term,{via,depth:0});
        } else if (!down && hit.weight>=3) {
          // A remote generic ancestor should not outrank a sibling in
          // a more specific branch with an actual available model.
          const points=narrower && up>1 ? 435 : 690;
          put(hit,'ancestor',points-Math.min(55,6*up),term,{via,depth:up});
        } else {
          // An immediate sibling in a small family (e.g. two fruits) is
          // stronger than an incidental part mentioned in a long definition.
          const close=count<=260 && span<=4 && hit.weight>=3 && cohort.length<=30;
          const points=close ? 566 : count<=1500 ? 408 : 255;
          const cost=span*5 + Math.floor(Math.log2(count+1)*3) - hit.weight*4;
          put(hit,'kin',points-cost,term,{via,depth:span});
        }
      }
      if (count<=260 && cohort.some(h=>h.weight>=3 && h.dist<=2)) narrower=true;
    }
  }

  if (evidence && (nouns.has(sense?.domain) || c.create)) {
    const tokens=evidence.split(' ').slice(0,66);
    const seen=new Set();
    for (let i=0;i<tokens.length;i++) {
      for (let width=Math.min(4,tokens.length-i);width>0;width--) {
        const term=tokens.slice(i,i+width).join(' ');
        if (term.length<3 || seen.has(term) || term===source) continue;
        seen.add(term);
        const root=forms(term).find(x=>Object.hasOwn(db.frequency,x));
        const hits=hitsFor(term);
        if (!hits.length || hits.length>95) continue;
        const df=root?db.frequency[root]:null;
        const cue=c.ids.some(id=>R.tags[id]?.includes(term)) || hints.some(id=>R.tags[id]?.includes(term));
        if (width===1 && !cue && (!df || df>1050)) continue;
        if (width>1 && !root && !hits.some(h=>h.weight>=4 || h.axis)) continue;
        if (c.omit.some(x=>R.tags[x]?.includes(term))) continue;
        const focus=Math.max(0,24-Math.floor(2*Math.log2((df||1)+1))) +
          9*(width-1) - Math.min(i,24) - Math.floor(3*Math.log2(hits.length));
        for (const hit of hits) {
          const model=db.models.get(hit.asset);
          const affinity=model.domains.includes(sense?.domain) || family.some(k=>model.categories.includes(k));
          const rich=hit.weight>=4 || hit.code || hit.department || hit.axis;
          let value=rich?482:hit.weight===3?436:287;
          if (hit.code && cue) value+=48;
          if (cue && model.values.some(v=>normalize(v)===term)) value+=15;
          if (hit.department) value-=22;
          if (affinity) value+=23;
          if (hit.weight===5) value+=12;
          if (i>0 && /^(of|from|with|like|contains|containing|using|for|resembling)$/.test(tokens[i-1])) value+=7;
          // A tool's marketing keywords alone are low-confidence evidence.
          if (!rich && !affinity && (hits.length>15 || (df||0)>400)) continue;
          put(hit,'gloss',value+focus,term);
        }
      }
    }
  }

  for (const model of db.models.values()) {
    const via=family.find(id=>model.categories.includes(id));
    const contextMatch=c.ids.find(id=>id.startsWith('category:') && model.categories.includes(id));
    if (via || contextMatch && (sense || c.key)) {
      const tag=via||contextMatch;
      put(model,'category',220-12*Math.max(0,family.indexOf(tag)),label(tag),{via:tag});
    } else if (source && forms(normalize(R.groups[R.models[model.asset][1]])).includes(source)) {
      put(model,'group',200,source);
    }
  }
  const pick=[...candidates.values()].sort((a,b)=>b.score-a.score || a.order-b.order)[0];
  if (!pick) return;
  pick.tier=level(pick.rule);
  return pick;
}
