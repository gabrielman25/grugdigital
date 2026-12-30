// Ordered rules, shared by the full Studio conversation and the phone finder.
// A null decision belongs to the original conversation (including its scene,
// people, cart and follow-up handlers). Do not send the prompt to a service.
import R from './registry.mjs';
import {voice,finderLine,expression,dialogue} from './voice.mjs';
export {voice,expression,dialogue,portraits} from './voice.mjs';
import {choose,reading,family,substitute} from './relatives.mjs';
import {normalize as clean, forms, lookup, definition} from './dictionary.mjs';
import {pathFor, propertiesFor, modelCategories} from './taxonomy.mjs';

const aliases = new Map(), native = new Map(), senses = new Map(), tags = new Map();
export const pages = new Map(R.pages.map(p => [p.url,p]));
const has = (t, s) => (' '+t+' ').includes(' '+s+' ');
const tagLabel = key => R.tags[key]?.[0] || key.split(':')[1]?.replace(/-/g,' ');
const unique = a => [...new Set(a)];
const access = (obj,key) => Object.hasOwn(obj,key) ? obj[key] : null;
const firstName = key => access(R.concepts,key)?.names?.[0];
for (const [id, concept] of Object.entries(R.concepts)) {
  for (const name of concept.names) aliases.set(clean(name),id);
  if (concept.sense) senses.set(concept.sense,id);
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
    const hit = b && (!a || b.count>a.count) ? {...b, asset:b.value} : a;
    if (!hit || top && top.count>=hit.count) continue;
    if (hit.count===1 && end<words.length && tags.has(hit.spelling) &&
        !loose.test(words[end]) && !tags.has(words[end])) continue;
    top = hit;
  }
  // A qualified head outranks an equally short trait used as a noun.
  // “Volcano with lava” describes a volcano, not a second request for lava.
  if (top && tags.has(top.spelling) && top.start>0) {
    const before = words.slice(0,top.start);
    const earlier = phrase(before,aliases,before.at(-1)==='with'?before.length-1:before.length);
    if (earlier && R.concepts[earlier.value]?.looks) top=earlier;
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
  if (hasTag('style:anime') && /\b(?:outfit|clothes|clothing|apparel|character|avatar|costume)\b/.test(t)) {
    const a = R.concepts['object:anime'];
    return guide(a.pages,a.note,labels,['Make a Roblox shirt and pants']);
  }
  if (hasTag('platform:minecraft') && !/\bskins?\b/.test(t) && !nav) nav = true;
  const links = routes(t,nav,labels);
  if (links.length && (nav || links[0]!=='/asset-studio/')) return guide(links,null,labels);
  return null;
}

function traits(c) {
  return [...(c.key?[c.key]:[]),...c.ids.filter(x=>!x.startsWith('action:'))];
}
function clarify(mode) {
  return {kind:'clarify', mode, say:voice.bat,
    chips:['Flying bat','Baseball bat','Pottery bats'],links:[],tags:[]};
}
function pass(text, log, knows) {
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
    return pass(follow[1],log,knows);
  const def = definitionAsk.exec(t);
  if (last?.clarify==='bass' && /^(?:the |a )?(?:fish|animal|instrument|guitar|music|tank|freshwater|bass guitar|freshwater bass)$/.test(t))
    return pass((last.define?'Define ':'')+(/instrument|guitar|music/.test(t)?'bass guitar':'freshwater bass'), [], knows);
  if (last?.clarify==='bat' && /^(?:the |a |an )?(?:animal|mammal|flying one|flying bat|sports?|baseball|baseball bat|pottery|pottery bats|board)$/.test(t))
    return pass((last.define?'Define ':'')+(/animal|mammal|flying/.test(t)?'flying bat':/baseball|sport/.test(t)?'baseball bat':'pottery bats'), [], knows);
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
  const wantsWatch = /\b(?:wristwatch|watch|wrist watch|watches|wristwatches)\b/.test(yes) && !/\b(?:clock|video|movie|tv|show|tutorial)\b/.test(yes);
  if (/\bbass\b/.test(yes) && !part) {
    const music = /\b(?:music|musical|stage|guitar|instrument|gig|band|concert|strings?|electric)\b/.test(yes);
    const fish = /\b(?:fish|water|aquatic|fishing|lake|river|fishery|pond|freshwater|tank|aquarium)\b/.test(yes);
    if (music===fish) return {kind:'clarify',subject:'bass',mode:!!def,say:voice.bass,chips:['Bass guitar','Freshwater bass'],links:[],tags:[]};
    return {kind:'word',key:music?'object:bass-instrument':'object:bass-fish',word:'bass',ids:all.ids,omit,define:!!def,grammar:grammarHints};
  }
  if ((!def || nav) && !(wantsWatch && !all.ids.includes('platform:minecraft'))) {
    const page = destination(yes,all.ids,nav);
    if (page) return page;
  }
  if (/\bbats?\b/.test(yes) && !/\b(?:throwing|potter|pottery)\b/.test(yes)) {
    const animal = all.ids.includes('category:animal') || /\b(?:fruit|vampire|wings?|cave|flying|flies|animal|mammal)\b/.test(yes);
    const sport = all.ids.includes('category:sport') || /\b(?:sport|sports|baseball|batting)\b/.test(yes);
    const choice = animal!==sport ? animal : neg.ids.includes('category:sport') ? true : neg.ids.includes('category:animal') ? false : null;
    if (choice===null) return clarify(!!def);
    const key = choice?'object:bat-animal':'object:bat-sport';
    return {kind:'word',key,word:firstName(key),ids:all.ids,omit,define:!!def};
  }
  // Keep original multi-object, storytelling and tool-specific flows intact.
  let hit = term(yes);
  // A nursery bush, a berry and a carton of fruit require different
  // readings. Never remove a necessary word from an exact native label.
  const plant=/\b(?:bush(?:es)?|plants?|shrubs?|garden|grow|growing)\b/.test(yes);
  const packed=/\b(?:pack(?:age)?s?|packaged|cartons?|punnets?|boxes?|grocer(?:y|ies))\b/.test(yes);
  const edible=/\b(?:edible|fruits?|berries|ripe)\b/.test(yes);
  const context=packed?'packaged':plant?'plant':edible?'fruit':undefined;
  if (context && (!hit.word || hit.rest.length || ['object:shrub','object:packaged-berries'].includes(hit.key))) {
    const core=clean(yes.replace(/\b(?:bush(?:es)?|shrubs?|plants?|packs?|packaged?|cartons?|punnets?|boxes?|grocer(?:y|ies)|garden|grow|growing|edible|fruits?|ripe)\b/g,' '));
    const inner=term(core);
    if (inner.word && !inner.rest.length && R.concepts[inner.key]?.readings ||
        !inner.word && inner.rest.length && (!hit.word || hit.key==='object:shrub'))
      hit=inner;
  }
  if (hit.key==='object:skin' && !def && !no) return;
  if (hit.key && R.concepts[hit.key].wear==='outfit' && !def && !/^(?:(?:make|a|an|roblox|me|i|want) )*(?:outfit|clothes|clothing set)$/.test(yes)) return;
  if (hit.key==='object:watch' && !wantsWatch && !def) return;
  const profiled=access(R.concepts,hit.key)?.looks;
  if (profiled && !def && hit.rest.length && !nav && !/\b(?:and|plus|room|scene|landscape|portrait|person|avatar|character|npc)\b/.test(yes)) {
    // Unknown qualifiers should not let the scene search take over.
    return {kind:'clarify',subject:'modifier',say:voice.modifier(safeWord(hit.word),safeWord(hit.rest.join(' '))),chips:[makeChip(hit.word)],links:[],tags:[hit.key]};
  }
  if (!def && !no && !wantsWatch && hit.rest.length && !['object:satchel','object:anime'].includes(hit.key)) {
    if (hit.word || knows?.(hit.rest.join(' ')) || hit.rest.length>4) return;
  }
  if (def && (hit.rest.length || part)) {
    hit.key = null; hit.asset = null; hit.word = '';
  }
  const head = yes.replace(/^(?:(?:hey|megan|please|i|would|like|want|need|can|you|could|make|create|design|give|me|build|show|generate|craft|model|of|a|an|the|3d) )+/,'').replace(/ please$/,'');
  const word = hit.word || (def ? clean(input) : hit.rest.join(' '));
  if (!word || word.length>100 || (!def && !hit.word && !no &&
      (!makeIntent.test(t) && t.split(' ').length>3 || knows?.(word) || nav))) return;
  const candidate = {kind:'word',word,key:hit.key,asset:hit.asset,ids:hit.ids,omit,define:!!def,part,context,grammar:grammarHints};
  if (!hit.word && !context && head!==word && head.includes(' ') && head.split(' ').length<=5)
    candidate.compound=head;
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

export function classify(text,log=[],knows) {
  const choice=pass(String(text||'').slice(0,401),log,knows);
  if (choice) choice.turn=Math.floor(log.length/2);
  return choice;
}
const shorten = gloss=>gloss.length<=168 ? gloss : gloss.slice(0,165).replace(/\s+\S*$/,'')+'…';
const safeWord = s=>String(s).slice(0,65);
// More specific context wins over the unqualified default. Resolve equal
// evidence in registry order. Keep the selected rule for the visible receipt.
export function appearance(entry,c) {
  if (!entry?.looks || c.define) return;
  for (const rule of entry.looks) {
    if (rule.context && rule.context!==c.context) continue;
    const from = (rule.when||[]).filter(t=>c.ids.includes(t));
    const without = (rule.without||[]).filter(t=>c.omit.includes(t));
    const named = rule.names?.includes(c.word);
    if (!from.length && !without.length && !named && (rule.when || rule.names || rule.without)) continue;
    return {profile:rule.use, look:access(R.profiles,rule.use), from, without, named};
  }
}

function fold(entry) {
  const meaning = {links:entry.links||[], tags:entry.tags||[]};
  if (entry.definition) meaning.definition=entry.definition;
  if (entry.word) {
    const def=access(R.concepts,entry.key);
    meaning.match={
      word:safeWord(entry.word), id:entry.key, kind:entry.kind, reading:entry.reading,
      direct:entry.path?.[0], inherited:entry.path?.slice(1), facets:entry.facets,
      generator:entry.asset, nearby:!!entry.closest, depth:entry.distance||0,
      from:entry.from, without:entry.without, name:entry.named, profile:entry.profile,
      reason:entry.selection?.reason||entry.look?.reason, via:entry.selection?.via,
      chosenFor:entry.chosenFor, detail:entry.selection?entry.look?.reason:undefined,
      problem:entry.problem, requested:entry.ids?.filter(id=>!id.startsWith('action:')),
      nameMatch:def?.names.includes(entry.word), rule:entry.key?'concept':entry.asset?'catalog':null
    };
  }
  if (entry.offline && entry.kind!=='meaning') meaning.offline=true;
  if (entry.kind==='clarify') {meaning.clarify=entry.subject||'bat';meaning.define=!!entry.mode;}
  if (entry.suggest) meaning.suggest=entry.suggest;
  if (entry.grammar?.length) meaning.grammar=entry.grammar;
  if (entry.pos) meaning.pos=entry.pos;
  if (entry.omit?.length) meaning.omit=entry.omit;
  return meaning;
}
export function response(entry) {
  return {say:entry.say, mood:expression(entry), chips:entry.chips||[], picks:[],catalog:{version:2,meaning:fold(entry)}};
}

export async function resolve(plan) {
  if (plan.kind!=='word') return plan;
  const c = {...plan, ids:[...plan.ids],omit:[...plan.omit]};
  let entry = access(R.concepts,c.key), syn = entry?.sense, number;
  let display = c.word, distance=0, otherSenses=0, category=R.classes[syn], role='n', actual;
  try {
    if (syn) { number = R.rootIds[syn]; c.reading=entry.reading; }
    const senseHint=reading(entry,c.context);
    if (senseHint) {
      number=senseHint[3]; c.reading=senseHint.slice(0,3);
      category=family(number,c.context==='plant'?'category:plant':entry.category);
      otherSenses=c.reading[2]-1;
      display=c.reading[0];
      c.chosenFor=c.context==='plant'?'You asked for the plant.':entry.readings.fruit?
        c.define?'I used the edible fruit meaning.':'I used the fruit meaning for this request.':undefined;
    }
    if (!entry && !c.asset || c.define && !senseHint) {
      const found = (c.compound && await lookup(c.compound)) || await lookup(c.word);
      const group = found?.parts.find(p=>p.pos===(c.part||'n')) || (!c.part && c.define ? found?.parts[0] : null);
      if (found) c.pos=found.parts.map(p=>[p.pos,p.senses.length]);
      if (group) {
        role=group.pos;
        display=found.word;
        const sense=choose(group.senses,c.context,number);
        number=sense.id;
        c.reading=[found.word,sense.rank+1,group.senses.length];
        category=sense.category;
        if (!entry && !c.asset && sense.known) {
          c.key=sense.known.key;
          entry=R.concepts[c.key];
        }
        if (sense.role && group.senses.length>1) c.chosenFor=c.context==='plant'?'You asked for the plant.':
          sense.role==='fruit'?'I used the fruit meaning for this request.':undefined;
        otherSenses=group.senses.length-1;
        actual = found.word;
        if (sense.root && !entry && !c.asset) {
          c.key=senses.get(sense.root);
          entry=access(R.concepts,c.key);
          distance=sense.depth;
        }
        if (found.word===c.compound) {
          c.ids=c.ids.filter(id=>id.startsWith('action:') || id.startsWith('platform:'));
          c.grammar=c.grammar?.filter(pair=>pair[1]==='v');
        }
      }
    }
    if (number!=null && (c.define || distance || !entry?.asset && !entry?.wear || entry.closest || entry.wear==='satchel' ||
        entry?.looks || c.key?.startsWith('object:bat-') || !entry.names.includes(c.word) || display.split(' ').length===1 && display.length>8)) {
      const gloss = await definition(number);
      if (gloss) c.definition={word:safeWord(display),gloss:shorten(gloss),more:!!otherSenses,id:number,pos:role};
    }
  } catch { c.offline=true; }
  if (number!=null && !c.define) c.grammar=[...(c.grammar||[]),[actual||display,role]].slice(0,5);

  const subject=entry;
  // Match the original sense first. The borrowed recipe must never replace
  // the requested word's definition, tag path or sense number.
  const selection=c.selection=substitute(c,entry,distance,category||entry?.category);
  if (selection) {
    entry=R.concepts[selection.target];
    if (c.context==='packaged') {
      const flavor=({plblueberry:'Blueberries',plraspberry:'Raspberries',plstrawberry:'Strawberries'})[subject?.asset]||'Strawberries';
      c.serving=flavor;
      c.chosenFor='You asked for packaged fruit. This model makes a pack of '+flavor.toLowerCase()+'.';
    }
  }
  c.distance=distance;
  if (!distance || selection) Object.assign(c,appearance(entry,c));
  const model = c.look?.asset||entry?.asset||c.asset, row = access(R.models, model);
  c.asset = row ? model : null;
  c.label = entry?.label||row?.[0]||firstName(c.key);
  const path = c.path = pathFor(subject?.readings || selection ? category || subject?.category : subject?.category || category || modelCategories(model)[0]);
  const facets = c.facets = propertiesFor(path,subject);
  c.tags = unique([...traits(c),...path,...facets]);
  c.group = row && R.groups[row[1]];
  c.links = entry?.pages||[];
  c.chips=[];
  if (row) {
    if (!path.length) c.tags.push('category:'+clean(c.group).replace(/ /g,'-'));
    if (!c.key) c.tags.unshift('model:'+model);
  }
  if (c.define) {
    c.kind='meaning';
    c.say=voice.definition(c,posName(role),row?.[0]);
    if (row) c.chips=[makeChip(entry?.names[0]||row[0])];
    return c;
  }
  const unwanted = new Set(c.omit);
  const excludedLook = [...c.look?.signals||[],...c.look?.accents||[]].some(t=>unwanted.has(t));
  const opposing = c.ids.includes('style:dormant') && (c.ids.includes('style:erupting') || c.ids.includes('material:lava') || c.ids.includes('style:glowing'));
  if (c.unresolved || opposing || excludedLook || c.tags.some(t=>unwanted.has(t)) || unwanted.has('model:'+model)
    || c.omit.some(t=>(!c.without?.includes(t) && model && R.concepts[t]?.asset===model) || t.startsWith('category:') || t.startsWith('platform:'))) {
    c.kind='conflict'; c.links=[];
    c.say=voice.conflict;
    return c;
  }
  const context = path.map(x=>R.categories[x]);
  if (!row && !entry?.pages && context.length) {
    const broad = context.find(x=>x.suggest);
    c.kind='near';
    c.links=unique(context.flatMap(x=>x.pages||[])).slice(0,1);
    c.suggest=broad?.suggest;
    const subject=actual||c.word;
    const label=path.map(describeTag).filter(x=>x!==subject).slice(0,2).join(' and ');
    if (path.includes('category:fish')) {
      c.say=voice.fish(safeWord(subject),path.includes('category:shark')?'shark, then fish':'fish')+
        (c.ids.includes('style:glowing')?' I can’t add a glow effect.':'');
      c.chips=['Make a fish pet'];
    } else {
      c.say=voice.near(safeWord(subject),label || 'a broader category');
      if (!c.links.length) c.links=['/asset-studio/'];
    }
    return c;
  }
  if (!entry && !row) {
    c.kind='missing';
    c.say= c.offline ? voice.offline :
      c.definition?voice.unavailable(safeWord(c.word)):voice.unknown(safeWord(c.word),c.turn);
    c.links=['/asset-studio/'];
    return c;
  }
  if (distance && !selection) {
    c.kind='near';
    c.say=voice.relative(safeWord(c.word),firstName(c.key));
    if (row) {
      c.suggest=model;
      c.chips=[makeChip(firstName(c.key))];
    }
    return c;
  }
  if (entry?.note && !row) {
    c.kind='page'; c.say=voice.guide(pages.get(c.links[0])?.name,entry.note);
    return c;
  }
  if (entry?.wear && c.omit.length) {
    c.kind='conflict'; c.links=[]; c.say=voice.exclusion;
    return c;
  }
  if (entry?.wear) {c.kind='wear'; c.wear=entry.wear;return c;}
  c.kind='model';
  c.closest=!!(selection || entry?.closest);
  if (c.serving && ['plblueberry','plstrawberry','plraspberry','sproduceberries'].includes(subject?.asset) && !subject.closest) c.closest=false;
  c.related=entry?.related||[];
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
  if ((c.look || c.selection || concept?.locks) && !stock) return {name,index,chat:true,note:voice.finderCustom(c,name),href:'/asset-studio/?mode=standard#ask'};
  const expression=[color,c.ids?.includes('material:wood')?'wooden':'',
    concept?.locks?.kind, c.asset==='wpawnclutter'?'':name].filter(Boolean).join(' ');
  const hash=stock ? 'item-'+c.asset+'-'+seed : 'search-'+encodeURIComponent(expression.replace(/\s+/g,'-'));
  return {name:c.label||name,index,color,note:voice.finder(c,name),href:'/asset-studio/?mode=standard#'+hash};
}
