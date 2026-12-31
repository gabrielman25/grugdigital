// All conversational copy and expression choices live here. This module
// knows no renderer, prices or checkout actions. Keep it lazy with chat.
// These are the seven existing native portraits in pics/megan. The larger
// hello image stays on the welcome screen. Icons are not expression frames.
export const portraits = Object.freeze({
  model:'cheerful', wear:'cheerful', page:'cheerful', greeting:'cheerful',
  question:'thinking', clarify:'thinking', meaning:'thinking', near:'thinking',
  missing:'frown', conflict:'frown', compliment:'blush', thanks:'blush',
  pretend:'angry', overwhelmed:'despair', retry:'crying'
});
export function expression(c) {
  if (c.offline && !c.definition && !c.asset) return portraits.retry;
  if (c.kind==='meaning' && !c.definition) return portraits.missing;
  if (c.kind==='near' && !c.suggest && !c.chips?.length) return portraits.missing;
  return portraits[c.tone || c.kind] || portraits.greeting;
}
const vary=(n,lines)=>lines[(n||0)%lines.length];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const wordOf=c=>String(c.word || '').slice(0,65);
const quotes=s=>'“'+s+'”';
const ideas=['Make a treasure chest','Find a lamp','Define a satchel'];
export function dialogue(text,turn) {
  const t=text.replace(/^(?:hi |hey |hello )?megan /,'').replace(/ megan$/,'');
  const tell=(tone,say,chips=[])=>({kind:'social',tone,say,chips,links:[],tags:[]});
  if (/^(?:hi+|hey+|hello|hiya|yo|sup|good (?:morning|afternoon|evening))(?: there)?$/.test(t))
    return tell('greeting',vary(turn,[
      'Hello, Earth maker! I’m Megan. Give me a word and I’ll see what shape I can find for it.',
      'You’re back! I was just wondering why a pineapple is neither pine nor apple. What shall we make?'
    ]),ideas);
  if (/^(?:thanks?|thank you|ty|thx|cheers|great|perfect|nice|awesome|amazing|love it|good job)(?: so much| very much| a lot| megan)?$/.test(t))
    return tell('thanks',vary(turn,[
      'You’re very welcome. I like the part where a word turns into a little thing!',
      'That pleased me all the way to my ears. Shall we make another?',
      'I’m delighted it helped! You Earth makers have splendid ideas.'
    ]));
  if (/^(?:(?:wow |aw+ )?(?:you|u|youre|megan)(?: are| r| re| is)? (?:the |a |an |so |too |very |really |such a |super )*(?:cute|sweet|pretty|clever|lovely|kind|nice|best|beautiful|helpful|adorable|amazing|smart|cool|funny|star|genius)|(?:i )?(?:love|like|adore) (?:you|u|megan)(?: so much)?)$/.test(text))
    return tell('compliment','Is this the Earth custom of making someone turn pink? It works beautifully. Thank you!');
  if (/^(?:be|get|look|pretend to be) (?:mad|angry)$/.test(t))
    return tell('pretend','Grrr! I practiced that in the mirror. Was it very fierce?');
  if (/^(?:how are you(?: doing| today)?|are you (?:ok|okay|happy|well)|whats up|hows it going)$/.test(t))
    return tell('greeting','Curious as ever! Today I’m studying the curious Earth habit of putting tiny worlds inside games. What’s in yours?');
  if (/^(?:who are you|what are you|(?:are you|is this|am i talking to) (?:really )?(?:a |an )?(?:ai|bot|human|robot|person|real|chatgpt|machine))$/.test(t))
    return tell('greeting','I’m Megan, Grug’s little alien guide to Earth things! I use a dictionary and matching rules here in your browser. There’s no live person or AI model writing my replies.',ideas);
  if (/^who (?:made|built|created|makes|owns|runs) (?:you|this|it)$/.test(t))
    return tell('greeting','Grug Digital made the studio and gave me the excellent job of finding things in it. What shall we look up?',ideas);
  if (/^(?:help|what can (?:you|i) (?:do|make|ask)|what do you have|how does this work|what is this|ideas?)$/.test(t))
    return tell('greeting','Try giving me a thing, a color, or a word you’re curious about. I can find models, explain words and point the way to other Grug tools. Shall we start small?',ideas);
}

export const voice = {
  offline:'Oh dear, my Earth dictionary didn’t open. Could you try again in a moment?',
  retry:'Oh dear, I lost the thread while making that one. Please try again, or pick its model from the catalog.',
  shelf:(c,name)=>(c.closest?'The '+name+' is my closest shape for '+quotes(wordOf(c))+'. ':'I found the '+name+'! ')+'I can’t build a 3D preview here. Shall we peek at the plain shelf model?',
  unknown:(word,n)=>vary(n,[
    'I’m stumped. '+quotes(word)+' is missing from my Earth notes. Is there a familiar thing it looks like? I can try that shape.',
    'A new Earth word for me! I can’t match '+quotes(word)+' to a model yet. Could you give me a similar object to start from?',
    'I’ve turned '+quotes(word)+' every which way and still can’t picture it. What would be a good stand-in?'
  ]),
  unavailable:word=>'I found '+quotes(word)+' in my Earth dictionary. I’m still missing a shape I can honestly connect to it. Could you name a part or something it resembles?',
  near:(word,category)=>'My Earth notes connect '+quotes(word)+' to '+category+'. I haven’t got the right shape yet. Could one of these tools help?',
  intent:'A small question from a curious visitor. Would you like a definition, a model, or a tool?',
  chip:(word,family)=>cap(word)+' ('+family+')',
  senses:(word,names)=>'Earth uses '+quotes(word)+' for such different things! Did you mean '+names.map(quotes).join(' or ')+'?',
  context:words=>'The clues '+words.slice(0,3).map(quotes).join(' and ')+' fit this meaning.',
  reading:family=>'I used the meaning connected with '+family+'.',
  colorUnavailable:(word,color,model)=>'I tried to fit your '+color+' into '+quotes(word)+'. I’m sorry, the '+model+' model can’t use that color there. Shall we try its usual colors?',
  mismatch:(word,model)=>'I’ve found a shape for '+quotes(word)+', but the '+model+' won’t take all those details together. Which one matters most?',
  conflict:'My little sketch has two instructions pulling in different directions. I’ve held off making it. Which detail should I keep?',
  exclusion:'I can’t promise to leave that out of a costume. Shall we pick just one piece of clothing?',
  guide:(name,detail)=>{
    if (!name) return 'I’ll leave that out of the sketch. What would you like in its place?';
    if (!detail) return 'Found it! '+name+' is right here. I’ll leave the opening of doors to you.';
    if (name.length+detail.length>145 || detail.includes(name)) return 'I found a way to get started! '+detail;
    return 'Aha, '+name+'! '+detail;
  },
  definition:(c,pos,name)=>{
    if(c.offline) return voice.offline;
    if(!c.definition) return name?'I know this one from my model shelf, but I couldn’t find its dictionary entry. Shall I show you the '+name+'?':
      'That word has escaped my Earth dictionary. Could you try another spelling or tell me what it resembles?';
    const word=quotes(c.definition.word);
    const s=c.definition.more?'I found more than one meaning for '+word+'. ':'';
    return s+vary(c.turn,[
      'Here’s what my Earth dictionary says about '+(s?'this '+pos:word+' as '+(/^[aeiou]/.test(pos)?'an ':'a ')+pos)+'.',
      'I’ve opened my word book to '+(s?'this '+pos:word)+'. Have a look!'
    ]);
  },
  wear:(description,isSkin,again)=>isSkin?
    (again?'A fresh set of pixels! ':'A whole outfit in tiny squares! ')+description:
    (again?'Back to my little wardrobe! ':'Let’s see what’s hanging in the Earth wardrobe. ')+'I’ll look for '+description+'.',
  satchel:color=>'A tiny home for your belongings! I’ll use the satchel shape from Roblox bags'+(color?' with '+color+' in the palette.':'.'),
  finderCustom:(c,name)=>{
    const term=quotes(wordOf(c));
    return (c.closest?'I can borrow the '+name+' for '+term+'! ':'I found the '+name+'! ')+
      'This little finder only has presets. Ask me again in Asset Studio so I can use the model’s settings.';
  },
  finder:(c,name)=>'Here’s the '+name+' I spotted on the Studio shelf. Shall we take a closer look?',
};

export function finderLine(c,title) {
  return (c.closest?'I found a related shape for '+quotes(wordOf(c))+'. ':'Aha! ')+
    'Here’s the shelf version, '+title+'. Ask in Studio for fresh variations.';
}

// Text is derived from the winning evidence, never from a list of nouns.
// The receipt quotes the matched token or the actual shared WordNet node.
export function explain(pick,word) {
  const cue=quotes(pick.clue), target=pick.label;
  switch(pick.rule) {
    case 'name': return 'The catalog name matches '+quotes(word)+'.';
    case 'alias': return 'The catalog describes '+target+' with this name.';
    case 'sense': return 'This dictionary meaning is also listed for '+target+'.';
    case 'ancestor': return 'The dictionary places '+quotes(word)+' under '+cue+'. The model represents that broader object.';
    case 'kin': return 'The two shapes share the WordNet family '+cue+'. The shared family gives me a related shape.';
    case 'gloss': return 'The definition mentions '+cue+'. That clue matches '+target+' in the catalog.';
    case 'option': return 'I matched '+cue+' to a native option on '+target+'.';
    case 'keyword': return 'The model description includes a related term for '+cue+'.';
    case 'group': return 'I used a member of the '+cue+' shelf.';
    case 'category': return 'Only a broad family matched. Both are tagged '+cue+'.';
  }
}

export function modelLine(c,k,spec,label) {
  const {locks,applied,missing,derived}=spec;
  const selection=c.selection||{}, clue=quotes(selection.clue), name=c.label||k.name, term=quotes(wordOf(c));
  const turn=(c.turn||0)+[...wordOf(c)].reduce((n,ch)=>(n*31+ch.charCodeAt(0))>>>0,0);
  const phrases=[];
  const option=selection.option;
  if (c.closest && selection.rule==='option' && option && locks[option[0]]===option[1]) {
    const field=k.ctl[option[0]].label || option[0];
    phrases.push('Aha! I found '+term+' tucked inside the settings for '+name+'.');
    phrases.push('I used the '+name+' model and set '+field.toLowerCase()+' to '+quotes(String(option[1]))+'.');
  } else if (c.closest) {
    const offer=vary(turn,[
      'I don’t have an exact model for '+term+' yet. I’ll borrow the '+name+'.',
      'I can’t quite make '+term+' yet. Here’s my closest shape, '+name+'.',
      'I haven’t got an exact model for '+term+' yet. I borrowed the '+name+' for you.'
    ]);
    if (selection.rule==='gloss') phrases.push(vary(turn,[
      'Oh! I found '+clue+' in my Earth dictionary.',
      'I spotted '+clue+' in the definition!',
      'My Earth notes mention '+clue+'. That gave me an idea!'
    ]));
    else if (['ancestor','kin','category'].includes(selection.rule)) phrases.push(vary(turn,[
      'I followed the family tree to '+clue+'!',
      'Aha! My Earth notes put this in the '+clue+' family.',
      'Oh, a family resemblance! Both belong to '+clue+'.'
    ]));
    else if (selection.rule==='option') phrases.push('I found '+clue+' among the model settings!');
    else phrases.push('I spotted a related shape on the shelf!');
    phrases.push(offer);
  } else {
    phrases.push(vary(turn,[
      'I found the '+name+'! How many tiny differences can you spot?',
      'Aha, '+name+'! I’m trying out a few shapes for you.',
      'I know this Earth object! Here are a few variations on the '+name+'.'
    ]));
  }
  const color=applied.find(id=>id.startsWith('color:'));
  if (color) {
    const field=c.look?.color;
    const target=field && spec.explicit.find(([key])=>key===k.ctl[field]?.label);
    phrases.push(target?'I set the '+target[0].toLowerCase()+' to '+target[1]+', as you asked.':'I used your '+label(color)+' color choice.');
  } else if (derived?.length) {
    const field=c.look?.color||k.color?.[0];
    const part=k.ctl[field]?.label?.toLowerCase();
    phrases.push('The definition gave me '+derived.map(label).join(' and ')+(part?' for the '+part:'')+'.');
  } else if (c.look?.accents?.length) {
    phrases.push('The finish adds '+c.look.accents.map(label).join(' and ')+' accents.');
  } else if (c.look && locks[c.look.color]!=null && c.look.color!=='liquid') {
    const part=k.ctl[c.look.color].label || c.look.color;
    phrases.push('I set '+part.toLowerCase()+' to '+locks[c.look.color]+'.');
  }
  if (spec.styling?.length && c.look?.accents?.length) phrases.push('It’s a still model.');
  if (c.without?.length) phrases.push('I left out '+c.without.map(label).join(' and ')+'.');
  if (missing.length) phrases.push('I couldn’t apply '+missing.map(label).join(' or ')+' here.');
  return phrases.join(' ');
}

// The original bundle still owns people, scenes, multi-part and conversational
// follow-ups. Keep its facts (including partial matches) and separate any
// commercial, safety and transaction messages from the character's dialogue.
export function nativeLine(record,turn) {
  const {say,mood,picks}=record;
  if (!say || record.catalog || /\b(cart|added|removed|license|download|price|code|checkout|payment|buy|emergency|hurt yourself|talk to someone)\b/i.test(say)) return;
  const line=(tone,text)=>({say:text,mood:portraits[tone]});
  if (/^Something broke/.test(say)) return line('retry',voice.retry);
  if (mood==='angry') return line('pretend','This is my fierce face! I’m only practicing, I promise. Shall we make something?');
  if (mood==='blush' && !picks?.length) return line('compliment','Oh, my cheeks! Your Earth compliments are very effective. Thank you!');
  if (/^Nothing left/.test(say)) return line('overwhelmed','Oh dear, I’ve reached the very end of that shelf. Shall we try a different color or a different shape?');
  if (/^What (?:should it be|would fit)/.test(say)) return line('missing','Oh dear, I pictured that differently. Which part did I miss, the shape or the color?');
  if (/^Which one\?/.test(say)) return line('question','I’m peering at all of them. Which one caught your eye?');
  if (/^(?:Nothing to pick|What do you need)/.test(say)) return line('question','I need a little clue before I start. What would you like to make?');
  const lost=/^(?:I couldn’t|I couldn't|“|I don't know|There(?:'s| are) no |No |The studio has no )/.test(say);
  if (lost) {
    const named=/^I couldn't place “([^”]+)”\.|^“([^”]+)” is a new one on me\.|^I don't know “([^”]+)” yet\./.exec(say);
    if (!picks?.length && named?.[0]===say) return line('missing',voice.unknown(named[1]||named[2]||named[3],turn));
    return line('missing',say+(picks?.length?' Could one of these stand in?':' Could we borrow the shape of something familiar instead?'));
  }
  if (picks?.length) {
    if (mood==='despair') return line('overwhelmed',say+' That’s quite a fleet!');
    if (/^Here (?:is|are) .+\.$/.test(say))
      return line('model',vary(turn,['Found '+say.slice(say.indexOf(' ',5)+1,-1)+'! Which detail catches your eye?',
        'Have a peek! '+say,'I went looking for shapes and came back with '+say.slice(say.indexOf(' ',5)+1)]));
    return line('model',say+vary(turn,[' Anything you’d like to change?',' Shall we try another little variation?',' Which detail caught your eye?']));
  }
  if (say.endsWith('?')) return line('question',say+' A little clue would help me picture it.');
  return line('greeting',say+' Shall we try something together?');
}
