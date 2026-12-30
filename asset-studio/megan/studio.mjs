// A bridge to GrugStudio's *existing* reply, shelf and live recipe contracts.
// No custom mesh renderer, cart, unlock flag, price, or download path.
import R from './registry.mjs';
import {classify, resolve, response, describeTag, pages, posName, makeChip} from './intent.mjs';
import {licenseURL} from './dictionary.mjs';

const own = (obj,key) => obj && Object.hasOwn(obj,key) ? obj[key] : undefined;
const short = id=>id.split(':')[1], cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const display = (arr,limit=5)=>[...new Set(arr.filter(Boolean))].slice(0,limit).join(' · ');
const ignore = new Set(['theme:medieval','theme:royal','theme:fantasy','theme:pirate','style:retro','style:classic']);

export function plan(studio,text,history,legacy) {
  if (!studio?.S?.by || studio.o?.onPick) return null;
  const input = studio.host.querySelector('.chat textarea');
  if (!input || /^(?:Who do you need|What kind of place)/.test(input.placeholder)) return null;
  // Preserve the native wardrobe follow-up exactly.
  if (legacy && history?.at(-1)?.catalog?.request && !/\b(?:satchels?|outfit|anime|maker|convert|without|except|not)\b/i.test(text)) return null;
  const c=classify(text,history,word=>!word.includes(' ')&&studio.S.isWord(word));
  if (!c) return null;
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
  const locks={...own(R.concepts,c.key)?.locks}, applied=[],missing=[];
  for (const id of c.ids) {
    if (!/^(?:theme|style|color|material):/.test(id)) continue;
    const change=binding(k,id);
    if (change) { Object.assign(locks,change); applied.push(id); }
    else if (!ignore.has(id)) missing.push(id);
  }
  for (const id of c.omit) {
    if (id.startsWith('object:') || id.startsWith('model:')) continue;
    const forbidden=binding(k,id);
    if (!forbidden) return null;
    for (const [field,bad] of Object.entries(forbidden)) {
      if (locks[field]===bad) return null;
      if (locks[field]!=null) continue;
      const safe=options(k,field).find(x=>x!==bad && !c.omit.some(tag=>x.split(' ').includes(short(tag))));
      if (!safe) return null;
      locks[field]=safe;
    }
  }
  if (!Object.entries(locks).every(([field,value])=>supports(k,field,value))) return null;
  return {locks,applied,missing};
}

const fail = msg=>({say:msg,picks:[],chips:[]});
const unavailable = ()=>fail('I can’t use this recipe right now. Try the original catalog or ask again.');
function planText(c,k,{locks,applied,missing}) {
  const key=c.key, name=c.label||k.name;
  let say;
  if (key==='object:throne') {
    const look=c.ids.includes('theme:medieval')?'For a medieval seat I’ll':'I’ll';
    say='I don’t have a throne. '+look+' use a tall '+(locks.hard?locks.hard+' ':'')+'chair with a ladder back.';
  } else if (key==='object:dagger') {
    say='There’s no dagger here. I’ll use the shortest arming sword as a stand-in.';
  } else if (key==='object:watch') {
    say='I can make a wristwatch prop from Pawn shop. There’s no dedicated wearable watch maker here.';
  } else if (key==='object:bass-instrument') {
    say='For a music stage, I’ll use the bass setting on the guitar model.';
  } else if (c.closest) {
    say='I don’t have that exact model. I’ll use the '+name+' as a stand-in.';
  } else {
    const related=c.definition && c.definition.word!==name && !c.ids.includes('action:define');
    say=related ? 'I matched “'+c.definition.word+'” to the '+name+' in '+k.group+'.' :
      'I’ll make variations of the '+name+' from '+k.group+'.';
  }
  const parts=applied.filter(id=>id.startsWith('color:') || id.startsWith('material:')&&key!=='object:throne');
  if (parts.length) say+=' I’ll use '+parts.map(describeTag).join(' and ')+'.';
  if (c.omit.length) say+=' I’ve excluded '+c.omit.map(describeTag).join(' and ')+' from the main choices.';
  if (missing.length) say+=' There’s no '+missing.map(describeTag).join(' or ')+' setting here.';
  return say;
}

async function models(studio,c,request) {
  const S=studio.S,k=own(S.by,c.asset), row=own(R.models,c.asset);
  if (!k || !row || !k.ready || k.name!==row[0] || k.group!==R.groups[row[1]]) return unavailable();
  if (!row[4] || k.scene || !studio.can3d()) {
    c.say='You can open the '+k.name+' on the Studio shelf.';
    c.suggest=k.id;
    return response(c);
  }
  const spec=details(c,k);
  if (!spec) return fail('I can’t keep those settings together on the '+k.name+'. I haven’t made a substitute.');
  const {locks}=spec;
  const {key,word,asset,ids,omit,again,grammar}=request;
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
  m.recipe={kind:'word',key,asset,word,ids,omit,again:again||0,grammar};
  m.model=k.id;
  m.bound=bound;
  m.settings=Object.entries(locks).map(([name,value])=>[k.ctl[name].label||name,String(value)]);
  result.say=planText(c,k,spec);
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
        stock.say='I’ll use the satchel shape from Roblox bags'+(color?' with '+short(color)+' in its palette.':'.');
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
  if (word?.gloss) {
    const p=el('p','mg-gloss');
    p.append(el('strong','',cap(word.word)),el('small','',posName(word.pos)),document.createTextNode(word.gloss));
    panel.append(p);
  }
  if (info.offline) panel.append(el('p','mg-gloss','The local dictionary didn’t load. I’ll use the catalog tags I have.'));
  if (tags.length || info.grammar?.length || info.pos || word) {
    const more=el('details','mg-reason'), title=el('summary');
    title.append(el('span','',display(tags.length?tags:['Word meanings'],6)),el('b','','Why?'));
    more.append(title);
    if (info.links?.length) {
      const tools=info.links.map(url=>pages.get(url)?.name).filter(Boolean);
      if (tools.length) more.append(el('p','','I matched the request to '+tools.join(' and ')+' in Grug’s tool list.'));
    }
    if (info.grammar?.length) more.append(el('p','',display(info.grammar.map(([w,p])=>w+' ('+posName(p)+')'))));
    if (info.pos?.length) more.append(el('p','',display(info.pos.map(([p,n])=>n+' '+posName(p)+(n>1?' senses':' sense')))));
    if (info.settings?.length) more.append(el('p','',display(info.settings.map(([key,v])=>key+' '+v),7)));
    if (info.omit?.length) more.append(el('p','','Left out of the main choices — '+display(info.omit.map(describeTag))));
    if (tags.length>6) more.append(el('p','',display(tags,15)));
    if (info.grammar?.length || info.pos || word) {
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
