// A bridge to GrugStudio's *existing* reply, shelf and live recipe contracts.
// No custom mesh renderer, cart, unlock flag, price, or download path.
import R from './registry.mjs';
import {modelLine,voice,expression,nativeLine} from './voice.mjs';
export {voice,expression} from './voice.mjs';
import {classify, missedObject, resolve, response, describeTag, pages, posName, makeChip} from './intent.mjs';
import {licenseURL} from './dictionary.mjs';

const own = (obj,key) => obj && Object.hasOwn(obj,key) ? obj[key] : undefined;
const short = id=>id.split(':')[1], cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const display = (arr,limit=5)=>[...new Set(arr.filter(Boolean))].slice(0,limit).join(' · ');
const ignore = new Set(['theme:medieval','theme:royal','theme:fantasy','theme:pirate','style:retro','style:classic']);

// Native search also indexes incidental scene words. A scene-only keyword
// is too weak to authorize an unrelated family of object cards.
const incidental = new WeakMap();
function nativeWord(S,word) {
  if (word.includes(' ') || !S.isWord(word)) return false;
  if (!incidental.has(S)) {
    const scenes=new Set(), objects=new Set();
    for (const k of Object.values(S.by)) {
      if (!k.ready) continue;
      const bucket=k.scene?scenes:objects;
      for (const token of (k.words||'').toString().toLowerCase().split(/[^a-z0-9]+/)) bucket.add(token);
      for (const token of (k.name||'').split(' ')) objects.add(token);
    }
    incidental.set(S,new Set([...scenes].filter(w=>!objects.has(w))));
  }
  return !incidental.get(S).has(word);
}

export function plan(studio,text,history,legacy) {
  if (!studio?.S?.by || studio.o?.onPick) return null;
  const input = studio.host.querySelector('.chat textarea');
  if (!input || /^(?:Who do you need|What kind of place)/.test(input.placeholder)) return null;
  // Preserve the native wardrobe follow-up exactly.
  if (legacy && history?.at(-1)?.catalog?.request && !/\b(?:satchels?|outfit|anime|maker|convert|without|except|not)\b/i.test(text)) return null;
  const c=classify(text,history,word=>nativeWord(studio.S,word));
  if (!c) return legacy ? null : missedObject(text,studio) || null;
  if (legacy && c.kind==='word' && !c.define && !c.omit.length && !['object:satchel','object:outfit','object:anime'].includes(c.key)) return null;
  if (c.kind==='word' && !c.define && !c.omit.length && !c.again) {
    const key = c.asset || own(R.concepts,c.key)?.asset;
    // The native scene/person, credited collections and plain unmodified
    // matches already know how to deliver these. Preserve those handlers.
    if (key && !own(R.models,key)?.[4]) return null;
    if (key && !c.key && c.ids.every(id=>id.startsWith('action:'))) return null;
  }
  return c;
}

const options=(k,field)=>{
  const opt=own(k.ctl,field)?.options;
  if (!opt || Object.hasOwn(k.fix||{},field)) return [];
  return Array.isArray(opt)?opt:Object.keys(opt);
};
function supports(k,field,value) {
  const ctl=own(k.ctl,field);
  return typeof value==='number' ? ctl?.min<=value && ctl.max>=value &&
    !Object.hasOwn(k.fix||{},field) : options(k,field).includes(value);
}

// An authored mapping wins. Otherwise use only real named choices from the
// model's controls. Never pass a prompt or user-supplied control name to roll.
function binding(k,id) {
  const authored=own(own(R.controls,k.id),id);
  if (authored) return authored;
  const [type,value]=id.split(':');
  const fields = type==='color' ? [...(k.color||[]),'color','tone','body','grip','scheme'] :
    type==='material' ? ['hard','body','metal','cloth','wrap','material','blade'] :
    type==='theme' ? ['season','theme'] : type==='style'?['style']:[];
  for (const field of fields) {
    const list=options(k,field);
    const name=list.find(s=>s===value) ||
      (type==='color' && list.find(s=>s.split(' ').includes(value)));
    if (name) return {[field]:name};
  }
}

function details(c,k) {
  const look=c.look;
  const locks={...own(R.concepts,c.selection?.target||c.key)?.locks,...look?.locks}, applied=[],missing=[];
  if(c.serving) locks.flavour=c.serving;
  const provided=new Set();
  const colors=c.ids.filter(id=>id.startsWith('color:'));
  if (look && colors.length>1) return null;
  if ((c.serving || k.id==='sproduceberries') && colors.length)
    return {problem:voice.colorUnavailable(c.word,describeTag(colors[0]),k.name)};
  const fieldFor=field=>[k.ctl[field].label||field,String(locks[field])];
  for (const id of c.ids) {
    if (!/^(?:theme|style|color|material):/.test(id)) continue;
    if (look?.signals?.includes(id) || look?.accents?.includes(id)) {
      applied.push(id);
      continue;
    }
    // Fruit color is a separate control. Never substitute the color of the
    // leaves when the berry setting does not offer the requested choice.
    const value=short(id);
    const change=look?.color==='fruitColor' && id.startsWith('color:') && supports(k,'fruitColor',value)
      ? {fruitColor:value} : binding(k,id);
    // Color must bind to the intended part (petals, not leaves). A second
    // explicit choice may not undo an earlier one or a defining shape.
    if (look && id.startsWith('color:') && !change?.[look.color]) {
      return {problem:voice.colorUnavailable(c.word,describeTag(id),k.name)};
    }
    if (change) {
      for (const [field,value] of Object.entries(change)) {
        if (provided.has(field) && locks[field]!==value) return null;
        if (look && field==='style' && locks.style!==value) return null;
        locks[field]=value;
        provided.add(field);
      }
      applied.push(id);
    } else if (!ignore.has(id)) missing.push(id);
  }
  if (look?.color==='fruitColor' && locks.season!=='summer') return null;
  if (look && missing.some(id=>['style:dormant','style:erupting','style:glowing','material:lava'].includes(id))) return null;
  for (const id of c.omit) {
    if (id.startsWith('object:') || id.startsWith('model:') || c.without?.includes(id)) continue;
    const forbidden=binding(k,id);
    if (!forbidden) return null;
    for (const [field,bad] of Object.entries(forbidden)) {
      if (locks[field]===bad) return null;
      if (locks[field]!=null) continue;
      const safe=options(k,field).find(x=>x!==bad && !c.omit.some(tag=>x.split(' ').includes(short(tag))));
      if (!safe) return null;
      locks[field]=safe;
      provided.add(field);
    }
  }
  if (!Object.entries(locks).every(([field,value])=>supports(k,field,value))) return null;
  const fields=Object.keys(locks);
  return {locks, applied, missing, explicit:fields.filter(field=>provided.has(field)).map(fieldFor),
    inferred:fields.filter(field=>!provided.has(field)).map(fieldFor)};
}

const unavailable = ()=>({say:voice.retry,mood:expression({tone:'retry'}),picks:[],chips:[]});
async function models(studio,c,request) {
  const S=studio.S,k=own(S.by,c.asset), row=own(R.models,c.asset);
  if (!k || !row || !k.ready || k.name!==row[0] || k.group!==R.groups[row[1]]) return unavailable();
  if (!row[4] || k.scene || !studio.can3d()) {
    c.closest=!!(c.closest||c.selection);
    c.say=voice.shelf(c,k.name);
    c.kind='near';
    c.suggest=k.id;
    return response(c);
  }
  const spec=details(c,k);
  if (!spec || spec.problem) {
    c.kind='conflict';
    c.say=spec?.problem||voice.mismatch(c.word,k.name);
    c.problem=c.say;
    c.chips=[makeChip(own(R.concepts,c.key)?.names?.[0]||k.name)];
    return response(c);
  }
  const {locks}=spec;
  const {key,word,asset,ids,omit,again,grammar,context,compound}=request;
  const seedKey=[k.id,word,JSON.stringify(locks),again||0].join('/');
  const requestText = k.id==='wpawnclutter' ? locks.kind||k.name : k.id==='wpawnguitar' && locks.kind==='bass'?'bass guitar':k.name;
  const base=S.parse(requestText);
  const match={k,s:1,rules:[]};
  const fresh=S.fresh({...base,kinds:[match]}, 'megan/1/'+seedKey, 3);
  if (!fresh.length) return unavailable();
  for (const item of fresh) {
    if (item.k!==k.id) return unavailable();
    Object.assign(item.locks,locks);
  }
  const bound=Object.keys(locks).length>0 || omit.length>0;
  const shelf=bound ? [] : (await studio.library(k.id)).slice(0,4);
  const result=response(c);
  const m=result.catalog.meaning;
  m.recipe={kind:'word',key,asset,word,ids,omit,again:again||0,grammar,context,compound};
  m.model=k.id;
  m.bound=bound;
  m.settings=Object.entries(locks).map(([name,value])=>[k.ctl[name].label||name,String(value)]);
  Object.assign(m.match,{explicit:spec.explicit,inferred:spec.inferred,applied:spec.applied,missing:spec.missing});
  result.say=modelLine(c,k,spec,describeTag);
  result.picks=[...fresh,...shelf];
  result.q=[requestText];
  result.tags=[{key:'catalog',say:display([k.name,...spec.applied.map(describeTag)],4)}];
  result.chips=c.related.slice(0,2).map(ref=>makeChip(R.concepts[ref].names[0]));
  if (!result.chips.length) result.chips=['Make another'];
  return result;
}

export async function answer(studio,start,log,native) {
  try {
    const c=await resolve(start);
    if (c.kind==='model') return await models(studio,c,start);
    if (c.kind==='wear') {
      const color=c.ids.find(id=>id.startsWith('color:'));
      const request='Make '+(color?short(color)+' ':'')+(c.wear==='satchel'?'Roblox satchel':'Roblox shirt and pants');
      const stock=native(request,log);
      if (!stock?.catalog) return unavailable();
      if (c.wear==='satchel') {
        Object.assign(stock.catalog.request,{q:'satchel',shape:'satchel',label:'satchel'});
        stock.say=voice.satchel(color?short(color):'');
      }
      stock.catalog.meaning=response({...c,links:[]}).catalog.meaning;
      return stock;
    }
    return response(c);
  } catch {
    return unavailable();
  }
}

const el = (tag,cls,value)=>{
  const node=document.createElement(tag);
  if (cls) node.className=cls;
  if (value!=null) node.textContent=value;
  return node;
};
const styled=new WeakSet();
function card(href,image,name,out) {
  const a=el('a','mg-result');
  a.href=href;
  const img=el('img'); img.alt='';img.decoding='async';img.src=image;
  const copy=el('span');
  copy.append(el('strong','',name),el('small','',out));
  a.append(img,copy,el('b','','Open'));
  return a;
}

// Render a receipt from the saved match and the exact settings sent to
// Studio. Keep dictionary ancestry, optional facets and color choices apart.
function receipt(more,info) {
  const m=info.match;
  if (!m) return;
  const list=values=>display((values||[]).map(describeTag),12);
  const line=(label,text)=>{
    if (!text) return;
    const p=el('p','mg-row');
    p.append(el('strong','',label),el('span','',text));
    more.append(p);
  };
  const gloss=info.definition, role=posName(gloss?.pos||'n');
  const [lemma,rank,count]=m.reading||[];
  const sense=lemma?lemma+' · '+role+' '+rank+' of '+count:'';
  if (gloss && m.profile) line('Meaning',display([sense,gloss.gloss]));
  else if (sense) line('Meaning',sense);
  else line('Your word',m.word);
  const head=describeTag(m.id||'') || m.word;
  if (m.id || m.generator || m.direct) line('Direct',display([head,describeTag(m.direct||'')]));
  line('Broader',m.inherited?.map(describeTag).join(' → '));
  line('Reading',m.chosenFor);
  if (m.via) line('Related through',describeTag(m.via));
  line('Properties',list(m.facets));
  const row=own(R.models,info.model||info.suggest);
  const backed=!!info.model && m.kind==='model';
  const target=row && cap(row[0])+' · '+R.groups[row[1]];
  if (backed) {
    const choice=m.nearby?'Closest model':'Catalog match';
    line(choice,target);
    const context=display([list(m.from),m.without?.length?'without '+list(m.without):'',m.name?m.word:'']);
    if (m.reason) line('Why this one',m.reason);
    else if (m.nearby) line('Why this one','The catalog pairs '+head+' with this substitute. There is no exact model here.');
    else if (m.rule==='catalog') line('Why this one','The model name matched your wording.');
    else if (m.rule==='concept') line('Why this one',m.nameMatch?'This name is listed for '+row[0]+'.':'The selected meaning maps to '+head+'.');
    if(m.detail && m.detail!==m.reason) line('Shape',m.detail);
    if (context) line('Selected by',context);
    const fmt=(values,n)=>display((values||[]).map(([key,val])=>key+' '+val),n);
    line('Applied request',display([list(m.applied),fmt(m.explicit,6)]));
    line('Defaults used',fmt(m.inferred,4));
    line('Unavailable',list(m.missing));
    if (info.settings?.length>4) {
      const full=el('details','mg-settings');
      full.append(el('summary','','All '+info.settings.length+' recipe settings'),el('p','',fmt(info.settings,30)));
      more.append(full);
    }
  } else {
    if (m.kind==='conflict') line('No model made',m.problem?'I did not apply any defaults.':'The request conflicts with the available settings.');
    if (m.kind==='missing') line('No model made','I found no supported catalog match.');
    if (m.kind==='near') line('Related only',target || 'A category alone cannot identify an exact model.');
    if (m.kind==='wear') line('Catalog','The wardrobe uses its own matching options.');
    if (m.requested?.length) line('Requested',list(m.requested));
  }
  if (info.omit?.length) line('Exclusions',list(info.omit));
}

export function mount(host,record,studio) {
  const info=record?.meaning;
  if (!info || host.querySelector('[data-meaning]') || !host.isConnected) return;
  const root=host.getRootNode();
  if (!styled.has(root)) {
    const style=el('link');
    style.rel='stylesheet';style.href=new URL('./answer.css',import.meta.url).href;
    root.append(style); styled.add(root);
  }
  const panel=el('div','mg-meaning');
  panel.dataset.meaning=String(R.schema);
  const terms=Array.isArray(info.tags)?info.tags.filter(k=>typeof k==='string'&&!k.startsWith('action:')):[];
  const tags=terms.map(describeTag);
  if (info.model && own(R.models,info.model)) tags.unshift(R.models[info.model][0]);
  const word=info.definition;
  if (word?.gloss && !info.match?.profile) {
    const p=el('p','mg-gloss');
    p.append(el('strong','',cap(word.word)),el('small','',posName(word.pos)),document.createTextNode(word.gloss));
    panel.append(p);
  }
  if (info.offline && info.model) panel.append(el('p','mg-gloss','The local dictionary didn’t load. This match uses the catalog tags.'));
  if (info.match || tags.length || info.grammar?.length || info.pos || word) {
    const more=el('details','mg-reason'), title=el('summary');
    const m=info.match;
    const term=m?.word||tags[0], target=info.model && own(R.models,info.model)?.[0];
    const caption=term && target && term!==target ? cap(term)+' → '+target :
      display(tags.length?tags:[term||'Word meanings'],3);
    title.append(el('span','',caption),el('b','','Why this result?'));
    more.append(title);
    receipt(more,info);
    if (info.links?.length) {
      const tools=info.links.map(url=>pages.get(url)?.name).filter(Boolean);
      if (tools.length) more.append(el('p','','I matched the request to '+tools.join(' and ')+' in Grug’s tool list.'));
    }
    if (info.grammar?.length) more.append(el('p','mg-grammar',display(info.grammar.map(([w,p])=>w+' ('+posName(p)+')'))));
    if (info.pos?.length) more.append(el('p','',display(info.pos.map(([p,n])=>n+' '+posName(p)+(n>1?' senses':' sense')))));
    if (!m && info.settings?.length) more.append(el('p','',display(info.settings.map(([key,v])=>key+' '+v),7)));
    if (!m && info.omit?.length) more.append(el('p','','Left out of the main choices — '+display(info.omit.map(describeTag))));
    if (!m && tags.length>3) more.append(el('p','',display(tags,15)));
    if (info.grammar?.length || info.pos || word || m?.reading) {
      const source=el('a','mg-source','WordNet 3.0 · license');
      source.href=licenseURL;source.target='_blank';source.rel='noopener noreferrer';
      more.append(source);
    }
    panel.append(more);
  }
  const links=el('div','mg-links');
  const suggested=own(R.models,info.suggest);
  if (suggested) {
    const [name,idx,seed]=suggested;
    links.append(card('/asset-studio/?mode=standard#item-'+info.suggest+'-'+seed,
      '/asset-studio/pics/mini/'+info.suggest+'.webp',cap(name),R.groups[idx]+' · Studio model'));
  }
  for (const href of (info.links||[]).slice(0,2)) {
    const p=pages.get(href);
    if (!p) continue;
    const out=href==='/aquarium-studio/'?'Design a tank and print its background':p.out;
    links.append(card(p.url,p.pic,p.name,(p.experimental?'Experimental · ':'')+out));
  }
  if (links.childElementCount) panel.append(links);
  const last=host.querySelector('.ln.at');
  if (last) last.after(panel); else host.prepend(panel);
  if (info.bound && studio?.chat) {
    const next=host.querySelector('.new .more2');
    // Native "make another" reparses just the short shelf title. Bound
    // choices need the complete request to keep color/shape and exclusions.
    if (next) next.onclick=()=>{
      const current=host.closest('.talk')?.lastElementChild?.contains(host);
      if (current) studio.chat.ask('Make another');
      else {
        const text=host.closest('.turn')?.querySelector('.me')?.textContent;
        if (text) studio.chat.ask(text);
      }
    };
  }
}

// The read-only Studio bundle passes through its own chat-specific replies
// when the router returns null. Decorate only this pending assistant turn.
// Use the saved record itself, so an opened chat retains the same words.
// Never intercept a user message, security dialog, preview, or cart action.
export function watchNative(studio,log) {
  const pending=studio?.host?.querySelector('.chat .talk .turn.now .ln.at .dots');
  const body=pending?.closest('.bd');
  if (!body?.face || !Array.isArray(log) || body.querySelector('.ln.at p')) return;
  const before=log.at(-1);
  const stop=()=>{ observer.disconnect();clearTimeout(limit); };
  const observer=new MutationObserver(()=>{
    if (!body.isConnected) return stop();
    const line=body.querySelector('.ln.at p');
    const current=log.at(-1);
    const error=line?.textContent==='Something broke. Try that once more?';
    if (!error && (current===before || !current?.say)) return;
    if (!error && line && line.textContent!==current.say) return stop();
    const record=error?{say:line.textContent}:current;
    const update=nativeLine(record,Math.floor(log.length/2));
    stop();
    if (!update) return;
    Object.assign(record,update);
    body.face.set(update.mood);
    // The no-card path appends the paragraph in the same tick as the
    // record. Render plain text in reduced motion, spans as in Studio otherwise.
    if (line) {
      if (line.classList.contains('say2') && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        line.replaceChildren(...update.say.split(/(?<= )/).map((word,i)=>{
          const span=el('span','',word); span.style.animationDelay=(i*45)+'ms'; return span;
        }));
      else line.textContent=update.say;
    }
  });
  const limit=setTimeout(stop,180000);
  observer.observe(body,{childList:true,subtree:true});
}
