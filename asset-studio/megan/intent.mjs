// Ordered rules, shared by the full Studio conversation and the phone finder.
// A null decision belongs to the original conversation (including its scene,
// people, cart and follow-up handlers). Do not send the prompt to a service.
import R from './registry.mjs';
import {voice,finderLine,expression,dialogue,explain} from './voice.mjs';
export {voice,expression,dialogue,portraits} from './voice.mjs';
import {index,interpret,retrieve} from './relatives.mjs';
import {normalize as clean, forms, lookup, definition} from './dictionary.mjs';
import {pathFor, propertiesFor, modelCategories} from './taxonomy.mjs';

const aliases = new Map(), native = new Map(), tags = new Map();
export const pages = new Map(R.pages.map(p => [p.url,p]));
const has = (t, s) => (' '+t+' ').includes(' '+s+' ');
const distinctNative = (id, asset) => !!(id && asset && R.concepts[id]?.asset && R.concepts[id].asset!==asset);
const tagLabel = key => R.tags[key]?.[0] || key.split(':')[1]?.replace(/-/g,' ');
const unique = a => [...new Set(a)];
const access = (obj,key) => Object.hasOwn(obj,key) ? obj[key] : null;
const firstName = key => access(R.concepts,key)?.names?.[0];
for (const [id, concept] of Object.entries(R.concepts)) {
  for (const name of concept.names) aliases.set(clean(name),id);
}
for (const [id, row] of Object.entries(R.models)) {
  const name = clean(row[0]);
  if (!native.has(name)) native.set(name,id); // canonical shelf order resolves equal labels
}
for (const [id, phrases] of Object.entries(R.tags)) {
  for (const phrase of phrases) tags.set(clean(phrase),id);
}

const loose = /^(?:a|an|the|in|on|my|for|of|some|with|and|to|that|from|as|please|me|you|i|need|want|like|can|could|would|give|id|do|this|3d|ps1|poly|low|style|looking|game|item|asset|assets|models|one|it|color|colour|made|using|use|shaped|something|is|are|there|where|how|thanks)$/;
const social = /^(?:(?:hey |hi |hello )?megan )?(?:hi+|hey+|hello|yo|sup|hiya|good|thanks?|thank you|sorry|great(?: job)?$|nice|awesome|wow|yes|no|yeah|sure|nope|cool|love|help|ok(?:ay)?|perfect|how are|who|why|are you|what can|what do|is this|what is this|what are you|you|i love|surprise|random|anything|something|something else|another|again|start|new chat|forget|reset|clear|switch|add|remove|put|delete|save|download|show me (?:more|others|similar)|more|others|make (?:it|them|another)|change|try another|the (?:first|second|third|last)|first|second|third|last|all|both|same|different|what about|how about)\b/;
const protectedFlow = /\b(?:suicidal|suicide|kill myself|killing myself|end my life|self harm|hurt myself|want to die|license|licence|licensing|price|cost|how much|buy|commercial|cart|checkout|charged|payment|coupon|download|free|zip|cheaper|refund|first one|second one|third one|previous|randomize|randomise)\b/;
const negative = /\b(?:without|except|but not|not|no|never|exclude|excluding|avoid|dont (?:use|want|include|make)|do not (?:use|want|include|make))\b/;
const findIntent = /\b(?:open|page|link|maker|makers|where|tool|site|app|converter|convert|take me|go to|bring me|navigate|editor|builder|studio|catalog|creator|website|how (?:can|do)|browse)\b/;
const makeIntent = /\b(?:make|create|design|generate|give me|show me|build|craft|model|i want|i need|id like|find|render|draw|looking for)\b/;
const definitionAsk = /^(?:(?:please|can you|could you|megan|tell me) )*(?:define|what is|whats|what are|what does|what do|meaning of|definition of|the meaning of|the definition of) (?:the (?:definition|meaning) of )?(?:(?:a|an|the|word) )*(.+?)(?: mean)?(?: please)?$/;

function split(t) {
  // A negative clause lasts through its list, up to a comma or contrast.
  const yes = [], no = [];
  for (const part of t.replace(/[,:;.]/g,' but ').split(/\b(?:but|instead of|rather than|instead|except)\b/)) {
    const p = clean(part);
    const hit = negative.exec(p);
    if (!hit) yes.push(p);
    else {
      yes.push(p.slice(0,hit.index));
      no.push(p.slice(hit.index+hit[0].length).trim());
    }
  }
  return {yes:clean(yes.join(' ')), no:clean(no.join(' '))};
}

// Longest span first, then the rightmost head, then a curated sense before
// an equal catalog label. Never search inside a bigger word.
function phrase(words, map, end, max=5) {
  for (let count=Math.min(max,end); count>0; count--) {
    const input = words.slice(end-count,end).join(' ');
    for (const spelling of forms(input)) {
      if (map.has(spelling)) return {count, start:end-count, end, spelling, value:map.get(spelling)};
    }
  }
  return null;
}

function extract(text) {
  const words = text.split(' ').filter(Boolean), ids=[], rest=[];
  for (let end=words.length; end>0;) {
    const hit = phrase(words,tags,end);
    if (hit) { ids.push(hit.value); end = hit.start; }
    else {
      const w = words[--end];
      if (!loose.test(w)) rest.unshift(w);
    }
  }
  return {ids:unique(ids.reverse()), rest};
}

function term(text) {
  const words = text.split(' ').filter(Boolean);
  let top;
  for (let end=words.length;end>0;end--) {
    const a = phrase(words,aliases,end), b = phrase(words,native,end,8);
    // An attested shelf label beats a shorter or inflected alias. When
    // both spellings are literal, prefer a newly available exact native item
    // to an older alias for a different item. Keep settings for the same recipe.
    const literal = b && b.spelling===words.slice(b.start,end).join(' ');
    const hit = b && (!a || b.count>a.count || b.count===a.count && literal && (a.spelling!==b.spelling || distinctNative(a.value,b.value)))
      ? {...b, asset:b.value} : a;
    if (!hit || top && top.count>=hit.count) continue;
    if (hit.count===1 && end<words.length && tags.has(hit.spelling) &&
        !loose.test(words[end]) && !tags.has(words[end])) continue;
    top = hit;
  }
  if (!top) return {word:'',...extract(text)};
  const other = words.slice(0,top.start).concat(words.slice(top.end)).join(' ');
  const match = extract(other);
  return {...match, word:top.spelling, key:top.asset ? null : top.value, asset:top.asset};
}

// Finder names and aliases outrank its looser search words. All words must
// match when using those looser terms. Competing platforms stay separate.
function routes(text, nav, labels) {
  const words = text.split(' ').filter(w => !loose.test(w) && !/^(?:make|create|studio|maker|tool|page|go|open|show|browse|find|custom|creator|please|link|visit|convert|converter|editor|build)$/.test(w));
  const candidates = [];
  for (const page of R.pages) {
    const names = [...(page.aliases||[]),page.name].map(clean);
    const name = names.filter(s => (nav || s.split(' ').length>1) && has(text,s)).sort((a,b)=>b.length-a.length)[0];
    const platforms = page.platforms||[];
    if (['roblox','minecraft'].some(p=>labels.includes('platform:'+p) && !platforms.includes(p)
          && !names.some(n=>has(n,p)))) continue;
    let score = name ? 100 + name.length : 0;
    if (!score && nav && words.length) {
      const keys = clean([page.name, ...page.words, ...page.tags, ...platforms].join(' ')).split(' ');
      const important = words.filter(w=>!/^(?:roblox|minecraft|game|mc|for|3d|to|studio|maker|the|all|help|models|app)$/.test(w));
      if (important.length && words.every(w=>forms(w).some(x=>keys.includes(x))))
        score = important.reduce((n,w)=>n+(has(clean(page.name),w)?8:3),0);
    }
    if (score) candidates.push({score,url:page.url});
  }
  candidates.sort((a,b)=>b.score-a.score || (a.url<b.url?-1:a.url>b.url?1:0));
  return candidates.filter(c=>c.score===candidates[0].score).slice(0,2).map(c=>c.url);
}

function guide(urls, say, tags=[], chips=[]) {
  const links = urls.filter(url=>pages.has(url));
  return {kind:'page',links,say:voice.guide(pages.get(links[0])?.name,say),tags, chips};
}
function destination(t,labels,nav) {
  const hasTag = s=>labels.includes(s);
  if (hasTag('platform:vrchat')) return guide(['/photo-to-minecraft/'],
    'I can match colors from a screenshot for a Minecraft skin or Roblox outfit. I can’t read a VRChat avatar file or upload to VRChat.',labels);
  if (hasTag('platform:gacha')) {
    const other = /\bgacha (?:life|world|2)\b/.test(t);
    return guide(['/gacha-to-minecraft/'], (other?'Only Gacha Club offline codes work here. ':'')+
      'Use a Gacha Club offline code to make a Minecraft skin or a Roblox Classic outfit.',labels);
  }
  if (/\b(?:photo|picture|image|screenshot|selfie)\b/.test(t) && /\b(?:skin|outfit|avatar|minecraft|roblox|convert|converter)\b/.test(t))
    return guide(['/photo-to-minecraft/'],'Match colors from a picture to make a Minecraft skin or a Roblox outfit.',labels);
  if (hasTag('platform:sims')) {
    const room = /\b(?:flatpack|room|sofa|furniture|furnishings)\b/.test(t);
    return room ? guide(['/grug-flatpack/','/sims-4-grug-decor-studio/'],
      'Flatpack has room sets and floor décor. Décor Studio starts with your own model.',labels)
      : guide(['/sims-4-grug-decor-studio/','/grug-flatpack/'],
      'Décor Studio turns your model into a decoration. Flatpack has ready-made room sets.',labels);
  }
  if (hasTag('platform:minecraft') && hasTag('platform:roblox') && /\b(?:username|convert|to minecraft|from roblox|skin)\b/.test(t)) {
    if (/\bminecraft.*(?:to|into) roblox\b/.test(t))
      return guide(['/avatar-maker/'],'The skin converter goes from Roblox to Minecraft. You can build a Roblox character here.',labels);
    return guide(['/skins/'],'Start with a Roblox avatar to make a Minecraft skin.',labels);
  }
  const entry=access(R.concepts,term(t).key);
  if (entry?.pages && entry.note && !entry.asset && !entry.wear)
    return guide(entry.pages,entry.note,labels);
  if (hasTag('platform:minecraft') && !/\bskins?\b/.test(t) && !nav) nav = true;
  const links = routes(t,nav,labels);
  if (links.length && (nav || links[0]!=='/asset-studio/')) return guide(links,null,labels);
  return null;
}

function traits(c) {
  return [...(c.key?[c.key]:[]),...c.ids.filter(x=>!x.startsWith('action:'))];
}
// Keep conversation and tool dispatch separate from physical object ranking.
function stripLead(input) {
  let t=input.replace(/ please$/,'');
  const lead=/^(?:hey|megan|please|can|could|would|you|id|i|like|want|need|make|create|generate|show|give|design|find|build|draw|render|craft|model|me|of|a|an|the|3d|some) /;
  // Some object names start with a command word. Stop when the remaining
  // phrase is a literal catalog name, even after a conversational lead-in.
  while (lead.test(t) && !native.has(t) && !aliases.has(t)) t=t.replace(lead,'');
  return t;
}
const loosePart=/^(?:a|an|the|it|these|those|this|my|some)$/;
function pass(text, log) {
  const last = log?.at(-1)?.catalog?.meaning;
  const t = clean(text);
  if (!t || t.length>400 || (protectedFlow.test(t) && !(last?.recipe && /^randomi[sz]e$/.test(t)))) return;
  const greeting=dialogue(t,Math.floor(log.length/2));
  if (greeting) return greeting;
  if ( /^(?:what is (?:this|it)|what are you|whats up|who are you|where is my|how does this work)\b/.test(t)) return;
  // Read conversational lead-ins before the legacy “show me a mix” path.
  // A missing head deserves an honest reply even when it follows a question.
  const follow=/^(?:(?:what|how) about|do you (?:have|know)|could i have|can i get|please show me) (.+)$/.exec(t);
  if (follow && !/^(?:it|that|this|the (?:first|next|other)|more|another|them|anything|something)\b/.test(follow[1]))
    return pass(follow[1],log);
  const def = definitionAsk.exec(t);
  if (last?.options?.length && last?.question) {
    const option=last.options.find(o=>clean(o.chip)===t || clean(o.label)===t);
    if (option && Number.isInteger(option.id)) return {...last.question,sense:option.id};
  }
  if (last?.recipe && /^(?:(?:make|try|show me) )?(?:another(?: one)?|others|more|different one|new one|again|randomize|randomise)$/.test(t))
    return {...last.recipe,again:(last.recipe.again||0)+1};
  if (last?.recipe && /^(?:(?:make|turn|change)(?: it| them)?(?: to)? |in )?[\w ]+(?: instead)?$/.test(t)) {
    const col = tags.get(t.replace(/^(?:(?:make|turn|change)(?: it| them)?(?: to)? |in )/,'').replace(/ instead$/,''));
    if (col?.startsWith('color:')) return {...last.recipe, ids:[...last.recipe.ids.filter(id=>!id.startsWith('color:')),col],
      again:(last.recipe.again||0)+1};
  }
  if (!def && social.test(t) && !/^(?:no|not) \w+ (?:but|make|use|give|show)\b/.test(t)) return;
  const grammar = def && /^(?:(verb|noun|adjective|adverb) )?(.+?)(?: as (?:an? )?(verb|noun|adjective|adverb))?$/.exec(def[1]);
  const part = grammar && ({noun:'n',verb:'v',adjective:'a',adverb:'r'})[grammar[1]||grammar[3]];
  const input = grammar ? grammar[2] : text;
  const {yes,no} = split(input.toLowerCase().replace(/['’]/g,'').replace(/\b(?:instead of|rather than|except)\b/g,' without '));
  const all = extract(yes), neg = term(no);
  const grammarHints = [];
  for (const word of yes.split(' ')) {
    const pos = access(R.pos,word) || '';
    const property = tags.get(word)?.split(':')[0];
    if (property==='action' && pos.includes('v')) grammarHints.push([word,'v']);
    if (['theme','material','color','style','habitat'].includes(property) && pos.includes('a'))
      grammarHints.push([word,'a']);
  }
  const omit = neg.ids;
  if (neg.key) omit.push(neg.key);
  if (neg.asset) omit.push('model:'+neg.asset);
  if (!yes && no) return guide([], 'I’ll leave that out. What should I make instead?');
  if (!def && /\b(?:room|scene|landscape|npc|person|character|avatar|woman|man|shop)\b.*\b(?:in|with|wearing|holding|containing|full)\b/.test(yes) && !findIntent.test(yes)) return;
  const nav = findIntent.test(yes);
  const page=(!def || nav) && destination(yes,all.ids,nav);
  if (page) return page;
  const head=stripLead(yes);
  const whole=term(head);
  if (!def && (/\b(?:and|plus|together|alongside)\b/.test(head) || /\b(?:scene|landscape|room|interior|person|people|npc|character|portrait|avatar)\b/.test(head))
      && (!whole.word || whole.rest.length || !R.live.includes(whole.asset))) return;
  // A bare informational question should never be treated as an order.
  if (!def && !makeIntent.test(yes) && /^(?:how|who|why|when|what|where|does|did|is|are|can|should|will)\b/.test(yes))
    return {kind:'clarify',subject:'intent',say:voice.intent,chips:[],links:[],tags:[]};
  // Keep compounds intact before separating modifiers and use/context.
  const full=whole.word && forms(head).includes(whole.word);
  const subject=full ? head : head.split(/\b(?:for|with|using|as|in|on|from|made of)\b/)[0].trim();
  const hit=full ? whole : term(subject);
  const named=hit.key && access(R.concepts,hit.key);
  if (named?.wear==='skin' && !def && !no) return;
  if (named?.wear && !def && hit.rest.length && !no) return;
  if (nav && !def && !hit.word) return;
  const rest=extract(subject).rest.filter(w=>!loosePart.test(w));
  const exact=hit.word && (!hit.rest.length || full);
  // An unknown word modifying a known head can itself be a specific noun.
  // Read the intact phrase, then the stripped subject, then the lexical head.
  const bare=rest.join(' ');
  const word=def ? clean(input) : exact ? hit.word : bare || hit.word || subject;
  if (!word || word.length>100 || (!def && !hit.word && !makeIntent.test(yes) && word.split(' ').length>5)) return;
  if (!def && !full && !rest.length && !hit.word &&
      all.ids.every(key=>!key.startsWith('category:') && !key.startsWith('material:'))) return;
  if (!def && hit.asset && !R.live.includes(hit.asset) && !no) return;
  const ids=all.ids.filter(id=>!R.tags[id].includes(word) || id.startsWith('action:'));
  const other=clean(head.replace(subject,' ')+' '+subject.replace(word,' '));
  const candidate={kind:'word',word,key:exact?hit.key:undefined,asset:exact?hit.asset:undefined,
    ids,omit,define:!!def,part,context:other,grammar:grammarHints,create:!def && makeIntent.test(yes)};
  if (!def && !full && subject!==word && subject.split(' ').length<=6) candidate.compound=subject;
  if (!def && !exact && hit.word) candidate.head={word:hit.word,key:hit.key,asset:hit.asset};
  if (!def && !exact && !hit.word && rest.length>1) candidate.head={word:rest.at(-1)};
  if (no && (neg.rest.length || !omit.length)) candidate.unresolved = true;
  return candidate;
}

// Studio's legacy all-items response offers a random mix for a completely
// unknown object. Block only that case. Leave scenes, people, selections,
// transactional or safety requests and the deliberate surprise flow alone.
export function missedObject(text,studio) {
  const t=clean(text);
  if (!t || t.length>400 || protectedFlow.test(t) || social.test(t) ||
      /\b(?:choose|pick|surprise|suggest|roll|clear|restart|show me more|different|maybe|person|people|people maker|npc|avatar|wearing|scene|landscape|portrait|character|room|shop|switch|the lot|last one|option|together|nope|help|ok|anything|everything|any|something|whatever|both|one|skip|like this|ideas?|mixed|mix|variety)\b/.test(t)) return;
  const query=studio.S.parse(t);
  if (!query.none || query.lack?.length || !query.miss?.length) return;
  const word=query.miss.join(' ').slice(0,65);
  if (!word || !/[a-z]/i.test(word)) return;
  return {kind:'word',word,ids:[],omit:[],grammar:[]};
}

export function classify(text,log=[]) {
  const choice=pass(String(text||'').slice(0,401),log);
  if (choice) choice.turn=Math.floor(log.length/2);
  return choice;
}
const shorten = gloss=>gloss.length<=168 ? gloss : gloss.slice(0,165).replace(/\s+\S*$/,'')+'…';
const safeWord = s=>String(s).slice(0,65);
// Runtime match records are also used by saved conversations and the finder.
function fold(entry) {
  const meaning = {links:entry.links||[], tags:entry.tags||[]};
  if (entry.definition) meaning.definition=entry.definition;
  if (entry.word) {
    const def=access(R.concepts,entry.key);
    meaning.match={
      word:safeWord(entry.word), id:entry.key, kind:entry.kind, reading:entry.reading,
      direct:entry.path?.[0], inherited:entry.path?.slice(1), facets:entry.facets,
      generator:entry.asset, label:entry.label,
      output:entry.asset?modelCategories(entry.asset):undefined, nearby:!!entry.closest, depth:entry.distance||0,
      from:entry.from, without:entry.without, name:entry.named, profile:entry.profile,
      reason:entry.selection?.reason, via:entry.selection?.via, tier:entry.selection?.tier, clue:entry.selection?.clue,
      chosenFor:entry.chosenFor, detail:entry.selection?entry.look?.reason:undefined,
      problem:entry.problem, requested:entry.ids?.filter(id=>!id.startsWith('action:')),
      nameMatch:def?.names.includes(entry.word), rule:entry.selection?.rule
    };
  }
  if (entry.offline && entry.kind!=='meaning') meaning.offline=true;
  if (entry.kind==='clarify') {meaning.clarify=entry.subject;meaning.options=entry.options;meaning.question=entry.question;}
  if (entry.suggest) meaning.suggest=entry.suggest;
  if (entry.grammar?.length) meaning.grammar=entry.grammar;
  if (entry.pos) meaning.pos=entry.pos;
  if (entry.omit?.length) meaning.omit=entry.omit;
  return meaning;
}
export function response(entry) {
  return {say:entry.say, mood:expression(entry), chips:entry.chips||[], picks:[],catalog:{version:2,meaning:fold(entry)}};
}

function glossaryHints(gloss,c) {
  const text=clean(gloss||'');
  if (!text) return [];
  const hints=extract(text).ids.filter(id=>/^(?:style|theme|color|material):/.test(id) &&
      !c.omit.includes(id) && !c.ids.includes(id));
  const explicit=c.ids.some(id=>id.startsWith('color:'));
  const colors=hints.filter(id=>id.startsWith('color:'));
  // A list of possible colors, a negated color or a place name is weak
  // evidence. An explicit choice always takes priority over a gloss.
  return hints.filter(id=>!id.startsWith('color:') ||
    !explicit && colors.length===1 && !/\b(?:not|without|never|colorless|or)\b/.test(text));
}

async function inspect(c,db) {
  let found=c.compound && await lookup(c.compound);
  if (found?.parts.some(p=>p.pos==='n')) {
    c.word=found.word;
    c.key=aliases.get(clean(c.word));
    const real=native.get(clean(c.word));
    if (distinctNative(c.key,real)) c.key=undefined;
    c.asset=c.key?undefined:real;
    c.ids=c.ids.filter(id=>!R.tags[id]?.some(w=>has(clean(c.word),w)));
    c.grammar=c.grammar?.filter(([word])=>!has(clean(c.word),word));
  } else found=await lookup(c.word);
  if (!found && c.head && !c.asset && !c.key) {
    if (c.head.key || c.head.asset) {
      c.extra=c.word;
      Object.assign(c,c.head);
    } else {
      const child=await lookup(c.head.word);
      if (!child?.parts.some(p=>p.pos==='n')) return;
      c.extra=c.word;
      c.word=c.head.word;
    }
    found=await lookup(c.word);
  }
  const subject=access(R.concepts,c.key);
  const fixed=subject?.sense, number=R.rootIds[fixed];
  if (!found && subject?.reading) found=await lookup(subject.reading[0]);
  const group=found?.parts.find(p=>p.pos===(c.part||'n')) || (!c.part && c.define ? found?.parts[0] : null);
  if (found) c.pos=found.parts.map(p=>[p.pos,p.senses.length]);
  if (!group) return;
  const sense=interpret(c,group,db,c.sense??number);
  if (sense.options) return sense;
  c.reading=[found.word,sense.rank+1,group.senses.length];
  if (group.senses.length>1 && sense.cues?.length) c.chosenFor=voice.context(sense.cues);
  else if (group.senses.length>1 && sense.rank && sense.family) c.chosenFor=voice.reading(sense.family);
  if (!c.define) c.grammar=[...(c.grammar||[]),[found.word,group.pos]].slice(0,6);
  const gloss=await definition(sense.id);
  if (gloss) {
    c.definition={word:safeWord(found.word),gloss:shorten(gloss),more:group.senses.length>1,id:sense.id,pos:group.pos};
    sense.gloss=gloss;
  }
  return sense;
}

export async function resolve(plan) {
  if (plan.kind!=='word') return plan;
  const c={...plan,ids:[...plan.ids],omit:[...plan.omit],links:[],chips:[]};
  let db,sense;
  try {
    db=await index();
    sense=await inspect(c,db);
  } catch { c.offline=true; }
  if (sense?.options) {
    const options=sense.options.map(s=>({id:s.id,label:s.family,chip:voice.chip(c.word,s.family)}));
    return {kind:'clarify',subject:'sense',say:voice.senses(c.word,options.map(o=>o.label)),
      chips:options.map(o=>o.chip),question:plan,options,links:[],tags:[]};
  }
  const subject=access(R.concepts,c.key);
  const defaultAsset=subject?.asset||c.asset;
  const path=c.path=pathFor(sense?.category || subject?.category || modelCategories(defaultAsset)[0]);
  const facets=c.facets=propertiesFor(path,subject);
  c.tags=unique([...traits(c),...path,...facets]);
  c.links=subject?.pages||[];
  if (c.define) {
    c.kind='meaning';
    c.say=voice.definition(c,posName(c.definition?.pos||c.part||'n'),R.models[defaultAsset]?.[0]);
    if (defaultAsset || sense?.domain) c.chips=['Make '+c.word];
    return c;
  }
  const omitted=new Set(c.omit);
  if (c.unresolved || c.tags.some(id=>omitted.has(id)) ||
      defaultAsset && (omitted.has('model:'+defaultAsset) || c.omit.some(id=>R.concepts[id]?.asset===defaultAsset)) ||
      R.conflicts.some(pair=>pair.every(id=>c.ids.includes(id))) ||
      c.omit.some(id=>id.startsWith('platform:'))) {
    c.kind='conflict'; c.links=[]; c.say=voice.conflict; return c;
  }
  if (subject?.wear && c.omit.length) {
    c.kind='conflict'; c.links=[]; c.say=voice.exclusion; return c;
  }
  if (subject?.wear) {c.kind='wear';c.wear=subject.wear;return c;}
  if (subject?.note && subject.pages?.length) {
    c.kind='page';c.say=voice.guide(pages.get(c.links[0])?.name,subject.note);return c;
  }
  const hints=glossaryHints(sense?.gloss,c);
  const hit=db && retrieve(c,sense,db,sense?.gloss,hints);
  if (hit || defaultAsset && c.offline) {
    c.asset=hit?.asset||defaultAsset;
    const row=access(R.models,c.asset);
    if (row) {
      c.kind='model';
      c.label=hit?.label||subject?.label||row[0];
      c.closest=!!hit && !hit.exact;
      c.group=R.groups[row[1]];
      c.related=subject?.related||[];
      c.recipeLocks=hit?.locks||subject?.locks||{};
      if (hit) {
        c.selection={target:hit.target,rule:hit.rule,tier:hit.tier,clue:hit.clue,
          via:hit.via,option:hit.option,reason:explain(hit,c.word)};
        c.profile=hit.profile;c.look=hit.look;c.from=hit.from;c.without=hit.without;
        c.distance=hit.depth;
        c.hints=hints;
      }
      c.tags=unique([...c.tags,'model:'+c.asset]);
      return c;
    }
  }
  const destinations=unique(path.flatMap(x=>R.categories[x].pages||[])).slice(0,2);
  const subjectLabel=path.map(x=>describeTag(x)).filter(x=>x!==c.word)[0];
  c.kind=destinations.length?'near':'missing';
  c.links=destinations.length?destinations:['/asset-studio/'];
  c.say=c.offline ? voice.offline : destinations.length ? voice.near(safeWord(c.word),subjectLabel||'a related tool') :
    c.definition?voice.unavailable(safeWord(c.word)):voice.unknown(safeWord(c.word),c.turn);
  return c;
}

export const makeChip = name=>'Make '+(/s$/.test(name)?'':/^[aeiou]/i.test(name)?'an ':'a ')+name;
export const posName = code=>({n:'noun',v:'verb',a:'adjective',r:'adverb'})[code];

export function describeTag(key) {
  if (key.startsWith('model:')) return R.models[key.slice(6)]?.[0];
  return firstName(key)||tagLabel(key);
}

export function phoneRecipe(c,stock=false) {
  const row=access(R.models,c.asset);
  if (!row) return;
  const [name,,seed,index]=row;
  const color=c.ids?.find(id=>id.startsWith('color:'))?.split(':')[1];
  const concept=access(R.concepts,c.key);
  if (c.look?.stock && !color && !stock) {
    const [sample,title,tile]=c.look.stock;
    return {name:title,index,tile,asset:c.asset,note:finderLine(c,title),
      href:'/asset-studio/?mode=standard#item-'+c.asset+'-'+sample};
  }
  if ((c.look || c.closest || concept?.locks || Object.keys(c.recipeLocks||{}).length) && !stock) return {name,index,chat:true,note:voice.finderCustom(c,c.label||name),href:'/asset-studio/?mode=standard#ask'};
  const expression=[color,c.ids?.includes('material:wood')?'wooden':'',
    concept?.locks?.kind, name].filter(Boolean).join(' ');
  const hash=stock ? 'item-'+c.asset+'-'+seed : 'search-'+encodeURIComponent(expression.replace(/\s+/g,'-'));
  return {name:c.label||name,index,color,note:voice.finder(c,name),href:'/asset-studio/?mode=standard#'+hash};
}
