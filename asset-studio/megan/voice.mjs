// Chat copy only. The matcher and native control adapter do not depend on tone.
// Keep help, errors, access, prices and checkout in the existing neutral UI.
export const voice = {
  finderCustom:'That calls for custom settings. Ask in the full Studio chat to check which ones the model supports.',
  unknown: word => '“'+word+'” is new to my Earth notes. What does it look like?',
  unavailable: word => 'I found “'+word+'” in the dictionary. I have no matching model yet. Could you name a shape it resembles?',
  near: (word,category) => 'I found “'+word+'” under '+category+'. I have no exact model for it yet.',
  fish: (word,group) => 'I traced “'+word+'” to '+group+'. I can offer a fish pet, though I have not learned that particular species yet.',
  bass: 'Two Earth meanings for one little word! Do you mean a bass guitar or a fish?',
  colorUnavailable: (word,color,model)=>'I recognize “'+word+'”. The '+model+' model has no '+color+' setting for that part, so I have made nothing yet.',
  mismatch: (word,model)=>'I recognize “'+word+'”, but I cannot keep all those details on the '+model+' model. Which matter most?',
  conflict: 'I cannot keep those details together. I have made nothing yet. Which detail should I keep?',
  // A small number of authored greetings may reference the selected product.
  // Use them only when the named profile and its described controls survived.
  greetings: {
    'object:volcano': 'Oh! On Earth, lava can build a mountain. I cannot make a whole volcano yet.',
    'object:crater': 'I have no exact crater yet. A ring hill has a handy hollow in the middle.',
    'object:caldera': 'A caldera is a large volcanic hollow. A ring hill is the nearest shape I have.',
    'object:glacier': 'A river of slow-moving ice! I have no glacier yet.',
    'object:iceberg': 'An iceberg floats. My closest model stays on land.',
    'object:mountain': 'I have no whole mountain yet.',
    'object:desert': 'Some deserts are rocky, some sandy. I have a dune for the sandy sort.',
    'object:magma': 'Magma is molten rock below the surface. My closest match is solid rock.',
    'object:lava': 'Lava is molten rock at the surface. I can offer solid boulders in its place.',
  },
  defaults: {
    'hot-rock': 'I’ll use dark boulders with orange-red lava cracks.',
    'crater-rim': 'I’ll use an ash-colored ring hill for the crater, with no lava glow.',
    'volcanic-stone': 'I’ll use dark volcanic boulders without glowing cracks.',
    'basalt-stone': 'I’ll make boulders in the dark basalt finish.',
    'ice-stone': 'I’ll use ice boulders with snow on top.',
    'rocky-summit': 'I’ll use tall granite spires for the peak.',
    'snowy-ridge': 'I’ll use snow-covered rock spires for the peak.',
    'sand-ridge': 'I’ll use the sand finish for the dune.',
    'sunflower-bloom': 'Oh! A flower named for your star. I’ll make ripe sunflowers with yellow petals.',
    'rose-bloom': 'I’ll make rose bushes with red summer blooms.',
    'lavender-bloom': 'I’ll make lavender with violet flowers.',
    'autumn-maple': 'Your maple trees change color before dropping their leaves. I’ll use orange for autumn.',
    mana: 'I’ll use a blue potion for mana. Its magic is purely decorative.',
    healing: 'I’ll use a red potion for health. It’s a prop with no healing effect.'
  }
};

export function finderLine(c,title) {
  return (c.closest?'I have no exact model for “'+c.word+'” yet. ':'')+'Try this Studio preset for '+title.toLowerCase()+'.';
}

export function modelLine(c,k,spec,label) {
  const {locks,applied,missing,explicit,inferred}=spec;
  const key=c.key, name=c.label||k.name;
  const messages=[];
  const append = text=>{ if (text) messages.push(text); };
  if (c.look) {
    const hello=voice.greetings[key];
    if (!c.again) append(hello || (c.closest?'I don’t have that exact model yet.':''));
    const color=applied.find(id=>id.startsWith('color:'));
    const accent=c.look.accents?.includes(color);
    if (accent) {
      append('I can use the orange-red lava cracks for your '+label(color)+' accent. The stone itself stays dark.');
    } else if (color) {
      const part=({tone:'stone',flowerColor:'petals',leafColor:'leaves',liquid:'liquid',groundColor:'ground'})[c.look.color];
      if (c.profile==='volcanic-stone' && color==='color:blue') append('I’ll use the blue stone setting. It makes a muted blue-gray.');
      else append('I’ll use the '+label(color)+' setting for the '+part+'.');
      if (c.profile==='volcanic-stone' && c.closest) append('I’ve left out the orange glow.');
    } else if (Object.entries(c.look.locks).every(([field,value])=>locks[field]===value)) {
      append(voice.defaults[c.profile] || 'I’ll make the '+k.name+'.');
    } else {
      append('I’ll make the '+k.name+' with '+[...explicit,...inferred].slice(0,3).map(pair=>pair.join(' ')).join(', ')+'.');
    }
  } else if (key==='object:throne') {
    const look=c.ids.includes('theme:medieval')?'For a medieval seat I’ll':'I’ll';
    append('I don’t have a throne. '+look+' use a tall '+(locks.hard?locks.hard+' ':'')+'chair with a ladder back.');
  } else if (key==='object:dagger') {
    append('There’s no dagger here. I’ll use the shortest arming sword as a stand-in.');
  } else if (key==='object:watch') {
    append('I can make a wristwatch prop from Pawn shop. There’s no dedicated wearable watch maker here.');
  } else if (key==='object:bass-instrument') {
    append('For a music stage, I’ll use the bass setting on the guitar model.');
  } else if (c.closest) {
    append('I don’t have that exact model. I’ll use the '+name+' as a stand-in.');
  } else {
    const related=c.definition && c.definition.word!==name && !c.ids.includes('action:define');
    append(related ? 'I matched “'+c.definition.word+'” to the '+name+' in '+k.group+'.' :
      'I’ll make variations of the '+name+' from '+k.group+'.');
  }
  const parts=applied.filter(id=>!c.look && (id.startsWith('color:') || id.startsWith('material:')&&key!=='object:throne'));
  if (parts.length) append('I’ll use '+parts.map(label).join(' and ')+'.');
  if (c.omit.length && !c.look) append('I’ve excluded '+c.omit.map(label).join(' and ')+' from the main choices.');
  if (missing.length) append('There’s no '+missing.map(label).join(' or ')+' setting here.');
  return messages.join(' ');
}
