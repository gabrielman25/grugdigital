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
const ideas=['Make a strawberry','Make a volcano','Define a satchel'];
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
  unavailable:word=>'I found '+quotes(word)+' in my dictionary, but my model shelf came up empty. What Earth object has a similar shape?',
  near:(word,category)=>'I can follow '+quotes(word)+' as far as '+category+'. I’m sorry, I don’t have a close enough model yet. Is there a similar shape we could borrow?',
  relative:(word,other)=>'My dictionary led me from '+quotes(word)+' to '+quotes(other)+'. I don’t have that exact kind yet. Shall we try its relative?',
  fish:(word,group)=>'I followed '+quotes(word)+' to '+group+'. Fish come in so many shapes! My fish pet is a general one. Shall we try it, or design a tank?',
  bass:'Do we need strings or gills? Earth uses “bass” for an instrument and a fish. Which one did you have in mind?',
  bat:'One Earth word, three possible shapes! Does your bat fly, hit a baseball, or go on a potter’s wheel?',
  modifier:(word,extra)=>'I recognize '+quotes(word)+', but '+quotes(extra)+' has me tilting my head. Could we start with the shape or a color?',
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
    if (c.reading && c.chosenFor && c.path?.includes('category:berry'))
      return 'Earth gives one name to a plant and its fruit! I’ve opened the berry meaning of '+word+'.';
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
    if (c.profile==='red-berry' && !c.ids.some(tag=>tag.startsWith('color:')) && !c.omit.length)
      return 'Tiny red planets! I can borrow a strawberry plant for '+term+'. The berries are a little pointier. Ask me for '+term+' in Asset Studio to make them red.';
    return (c.closest?'I can borrow the '+name+' for '+term+'! ':'I found the '+name+'! ')+
      'This little finder only has presets. Ask me again in Asset Studio so I can use the model’s settings.';
  },
  finder:(c,name)=>'Here’s the '+name+' I spotted on the Studio shelf. Shall we take a closer look?',
  greetings: {
    'object:volcano':'Earth builds mountains out of molten rock! I can’t make a whole volcano yet.',
    'object:crater':'A bowl in the ground! I don’t have a crater model, but a ring hill has just such a hollow.',
    'object:caldera':'A caldera is a great volcanic hollow. My nearest shape is a ring hill.',
    'object:glacier':'A river of very slow ice! I have no whole glacier yet.',
    'object:iceberg':'An iceberg floats. My closest model keeps its feet on land.',
    'object:mountain':'A mountain is rather a lot of Earth! I can make the peak as a stand-in.',
    'object:desert':'Some deserts are rocky, some sandy. I can borrow a dune for a little piece of the sandy sort.',
    'object:magma':'Magma is molten rock below the surface. I can offer a solid rock in its place.',
    'object:lava':'Lava is molten rock at the surface. My little boulders can only imitate the look.'
  },
  defaults: {
    'hot-rock':'I’ll use dark boulders with orange-red lava cracks.',
    'crater-rim':'I’ll use an ash-colored ring hill for the crater, with no lava glow.',
    'volcanic-stone':'I’ll use dark volcanic boulders without glowing cracks.',
    'basalt-stone':'I’ve found the dark basalt finish. Quite a handsome coat for a boulder!',
    'ice-stone':'I’ll use ice boulders with snow on top.',
    'rocky-summit':'I’ll use tall granite spires for the peak.',
    'snowy-ridge':'I’ll use snow-covered rock spires for the peak.',
    'sand-ridge':'I’ll use the sand finish for the dune.',
    'sunflower-bloom':'A flower named for your star! I’ll make ripe sunflowers with yellow petals.',
    'rose-bloom':'Roses! I’ll give these bushes red summer blooms. I wish I could send the scent too.',
    'lavender-bloom':'A flower that has its very own color name! I’ll give the lavender violet flowers.',
    'autumn-maple':'Your maple trees change color before dropping their leaves. I’ll use orange for autumn.',
    mana:'A little bottled magic! I’ll use a blue potion for mana. Its magic is decorative.',
    healing:'I’ll put a little red into this health potion. It’s a prop with no healing effect.'
  }
};

export function finderLine(c,title) {
  return (c.closest?'I can’t make a whole '+wordOf(c)+' yet. ':'')+'Look what I found on the shelf! Try this '+title.toLowerCase()+' preset.';
}

function berries(c,k,locks,color) {
  const fruit=locks.fruitColor, word=wordOf(c);
  const tint=color?'your '+fruit:fruit;
  const shape=k.id==='plraspberry'?'bumpy':k.id==='plstrawberry'?'pointed':'round';
  if (c.again && color)
    return 'A change of color! I’ll keep the '+k.name+(c.closest?' as our stand-in':'')+' and give its berries your '+fruit+' finish.';
  if(c.closest) {
    if (c.key==='object:lingonberry' && k.id==='plstrawberry' && !color && fruit==='red')
      return vary(c.turn,[
        'Lingonberries look like tiny red planets! I don’t have their exact shape yet. I’ll make you some strawberries in lingonberry red. They’re a little pointier.',
        'A tart little Earth berry! I can’t make a true lingonberry yet, so I’ll borrow the strawberry plant and give its pointier fruit a ripe red tint.'
      ]);
    if (k.id==='plstrawberry') return cap(word)+'! I don’t have that exact berry yet. I’ll borrow the strawberry plant, give its fruit a '+fruit+' tint'+(color?' as you asked':'')+' and keep its little pointed tips.';
    if (k.id==='plblueberry' && fruit==='red') return 'A shrub full of tiny planets! I don’t have an exact '+word+' bush. I’ll use a blueberry bush for its round berries. Its red tint looks soft and rosy.';
    const choice=color?'You chose '+fruit+', so I’ll use it on the fruit.':'I’ll keep the '+fruit+' berries of that model.';
    return cap(word)+'! I don’t have that exact model yet. I’ll borrow the '+k.name+' for its '+shape+' fruit. '+
      (c.selection?choice:'I’ll make just the berries '+fruit+(color?', as you asked.':'.'));
  }
  if(k.id==='plstrawberry')
    return 'Strawberries wear their little specks on the outside! I’ll make a strawberry plant with '+tint+' fruit.';
  if(k.id==='plraspberry')
    return 'So many little bumps in one berry! I’ll make a raspberry bush with '+tint+' fruit.';
  return 'A blueberry bush, coming right up! I’ll give its little round berries a '+fruit+' finish.'+
    (color && fruit!=='blue'?' I suppose we’ll have to reconsider the name!':'');
}

export function modelLine(c,k,spec,label) {
  const {locks,applied,missing,explicit,inferred}=spec;
  const key=c.key, name=c.label||k.name, word=wordOf(c);
  const messages=[];
  const append = text=>{ if (text) messages.push(text); };
  const color=applied.find(id=>id.startsWith('color:'));
  if (c.serving) {
    append((c.closest?'I don’t have '+quotes(word)+' in a pack yet. ':'I found the produce shelf! ')+
      'I’ll use a pack of '+c.serving.toLowerCase()+'. A little easier to carry than a whole bush!');
  } else if (c.look?.color==='fruitColor' && locks.fruitColor && locks.fruit>0) {
    append(berries(c,k,locks,color));
  } else if (c.selection) {
    const target=locks.served==='loose'?'loose '+locks.kind:
      c.profile==='leafy-shrub'?'a leafy bush without fruit':(/^[aeiou]/.test(name)?'an ':'a ')+name;
    append('I followed '+quotes(word)+' to the '+label(c.selection.via)+' family. I can’t make that exact kind yet, so I’ll borrow '+target+' for the shape.');
    if (color && c.look) append('I’ll use '+label(color)+' for the '+(c.look.color==='leafColor'?'leaves':'finish')+'.');
  } else if (c.look) {
    const hello=voice.greetings[key];
    if (!c.again) append(hello || (c.closest?'I haven’t learned that exact shape yet.':''));
    if (c.look.accents?.includes(color)) {
      append('I can use the orange-red lava cracks for your '+label(color)+' accent. The stone itself stays dark.');
    } else if (color) {
      const part=({tone:'stone',flowerColor:'petals',leafColor:'leaves',liquid:'liquid',groundColor:'ground'})[c.look.color];
      if (c.profile==='volcanic-stone' && color==='color:blue') append('I’ll use the blue stone setting. It makes a muted blue-gray.');
      else append((!hello||c.again?'A little color experiment! ':'')+'I’ll use the '+label(color)+' setting for the '+(part||'finish')+'.');
      if (c.profile==='volcanic-stone' && c.closest) append('I’ve left out the orange glow.');
    } else if (c.profile==='leafy-shrub') {
      append('I’ll ask the blueberry bush to be a plain little shrub. I’ve turned off its berries.');
    } else if (Object.entries(c.look.locks).every(([field,value])=>locks[field]===value)) {
      append(voice.defaults[c.profile] || 'I found it! I’ll make the '+k.name+'.');
    } else {
      append('Let’s try the '+k.name+' with '+[...explicit,...inferred].slice(0,3).map(pair=>pair.join(' ')).join(', ')+'.');
    }
  } else if (key==='object:throne') {
    const look=c.ids.includes('theme:medieval')?'For a medieval seat I’ll':'I’ll';
    append('A seat for Earth royalty! I don’t have a throne. '+look+' use a tall '+(locks.hard?locks.hard+' ':'')+'chair with a ladder back.');
  } else if (key==='object:dagger') {
    append('A very small sword would almost do! I have no dagger yet, so I’ll use the shortest arming sword as a stand-in.');
  } else if (key==='object:watch') {
    append('Time on your wrist! I can make a wristwatch prop from Pawn shop. There’s no dedicated wearable watch maker here.');
  } else if (key==='object:bass-instrument') {
    append('Strings it is! I’ll use the bass setting on the guitar model.');
  } else if (locks.served==='loose') {
    append('I found the fruit bowl! I’ll take '+locks.kind+' out for you as loose fruit.');
  } else if (c.closest) {
    append('I haven’t learned the exact shape of '+quotes(word)+' yet. Could we borrow the '+name+'? Here’s how it looks.');
  } else {
    const related=c.definition && c.definition.word!==name && !c.ids.includes('action:define');
    append(related ? 'I followed '+quotes(c.definition.word)+' to the '+name+' in '+k.group+'. Shall we see how it looks?' :
      vary(c.turn,[
        'Aha! I found the '+name+' in '+k.group+'. I’ll make a few so you can pick a favorite.',
        'I know this one! Let’s see a few versions of the '+name+' from '+k.group+'.',
        'The '+name+' is on my '+k.group+' shelf. Let’s find out which little variation you like best!'
      ]));
  }
  const parts=applied.filter(id=>!c.look && (id.startsWith('color:') || id.startsWith('material:')&&key!=='object:throne'));
  if (parts.length) append('I’ll use '+parts.map(label).join(' and ')+'.');
  if (c.omit.length && !c.look) append('I’ve left '+c.omit.map(label).join(' and ')+' out of the main choices.');
  if (missing.length) append('I couldn’t apply '+missing.map(label).join(' or ')+' here.');
  return messages.join(' ');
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
