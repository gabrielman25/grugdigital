/* Canonical design recipes. IDs refer to the supplied sources, never arbitrary paths. */
(() => {
  'use strict';
  const {parts,families,palette,patterns,eyes} = PET_ASSETS;
  const cubes = ('fox bunny bee tiger cat dog panda pig' +
    ' chick koala lion deer parrot monkey cow elephant penguin giraffe polar fish beaver crab caterpillar hog').split(' ');
  const grugs = ('toad mouse moth sheep hippo giraffe dog jelly penguin puffer elephant rooster ' +
    'hedgehog croc crab caterpillar anteater ray snail pelican spider').split(' ');
  const forms = {cube:[1,1,1], wide:[1.24,.88,1], tall:[.89,1.19,.89], tiny:[1.08,.72,.86]};
  // Material is independent of the creature family. Finish only adjusts
  // the plastic highlights and is retained if you switch to PSX and back.
  const surfaces={plastic:'Roblox Plastic',pixel:'PSX Pixel'};
  const finishes = {
    plush:{roughness:.64,metalness:0},
    vinyl:{roughness:.39,metalness:0},
    glaze:{roughness:.26,metalness:0},
    satin:{roughness:.5,metalness:0}
  };
  const labels = {
    polar:'Polar bear', caterpillar:'Crawler', tiny:'Squish', plush:'Matte', glaze:'Gloss',
    pool:'Sky', honey:'Amber', leaf:'Jade', berry:'Violet', dream:'Sleepy',
    native:'Original', plain:'Plain', bee:'Bee', fade:'Two-tone'
  };
  const title = id => labels[id] || id[0].toUpperCase()+id.slice(1);
  const samePet = (a,b) => JSON.stringify({...a,surface:b.surface,blink:b.blink})===JSON.stringify(b);
  const name = d => d.type==='psx' ? families[d.id].title : (mixes.find(x=>samePet(x.design,d))?.label || title(d.id));
  const colorways = [
    ['Mango','lemon','rust','orange'], ['Lagoon','aqua','ocean','mint'],
    ['Berry','pink','berry','cream'], ['Grape','lilac','plum','pink'],
    ['Soda','sky','blue','yellow'], ['Kiwi','lime','forest','mint'],
    ['Peach','coral','cream','red'], ['Dusk','indigo','cream','plum'],
    ['Cocoa','cocoa','ink','cream'], ['Glacier','snow','ocean','blue'],
    ['Candy','violet','cream','pink'], ['Citrus','mint','forest','orange']
  ];
  const marks = ['native','plain','tiger','cow','bee','fish','hog','caterpillar','panda',...Object.keys(patterns)];
  const shapes = ['plump','tall','eyes','parts'];
  const psxColors = ['skin','spot','thing','iris','accent','skin2','thing2'];
  const has = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const one = (v,ids,fallback) => ids.includes(v) ? v : fallback;
  const range = (v,fallback) => Number.isFinite(v) ? Math.min(1,Math.max(0,v)) : fallback;
  // Shared by Pet Maker and the Studio adapter. Prefer Kenney's flat
  // cartoon eyes on seven of eight rolls. The named PSX variants and
  // every native eye remain available for intentional face edits.
  const eyeChoices={original:null,classic:'fox',golden:'cat',round:'chick',small:'caterpillar',panda:'panda',
    sky:'pool',amber:'honey',jade:'leaf',violet:'berry',sleepy:'dream'};
  const cartoons=['original','original','original','original','original','classic','golden','round','small','panda'];
  const psxEyes=['sky','amber','jade','violet','sleepy'];
  const cartoonWeight=7/8;
  function rollEyes(unit,group){
    const useCartoon=group?group==='cartoon':unit<cartoonWeight;
    const pool=useCartoon?cartoons:psxEyes;
    const t=group?unit:useCartoon?unit/cartoonWeight:(unit-cartoonWeight)/(1-cartoonWeight);
    return pool[Math.min(pool.length-1,Math.floor(t*pool.length))];
  }
  const partsFor = slot => cubes.filter(k=>parts[k][slot]);
  const fresh = (type='cube',id='fox') => {
    if(type==='psx'){
      id=one(id,grugs,'toad');
      const {params,seed}=families[id];
      return {type,id,seed,...params,finish:'vinyl',surface:'pixel',blink:true};
    }
    id=one(id,cubes,'fox');
    const d={type:'cube',id,form:'cube',marks:'native',coat:null,spot:null,trim:null,finish:'vinyl',surface:'plastic',
      blink:true,side:'both',paws:[null,null,null,null]};
    for (const key of ['ears','muzzle','eyes','extra','tail']) d[key]=parts[id][key] ? id : 'none';
    // Kenney's dog has no separate tail. Use Kenney's fluffy fox tail.
    if(id==='dog')d.tail='fox';
    return d;
  };

  const sideEars = ['monkey','elephant','koala'];
  const topEars = ['bunny','bee','caterpillar','chick','fish','parrot','penguin'];
  function fits(ears,extra){
    if(extra==='none'||ears==='none') return true;
    if (['deer','cow','giraffe'].includes(extra))
      return ['cow','giraffe','deer','koala','monkey','elephant','beaver','polar','panda'].includes(ears);
    if (extra==='bee') return !['bunny','fish','parrot','penguin','chick'].includes(ears);
    if (extra==='lion') return ['lion','bunny'].includes(ears);
    if (['bunny','elephant','koala','monkey'].includes(extra)) return !topEars.includes(ears)||ears===extra;
    if (['fish','crab','penguin','chick','parrot'].includes(extra)) return !sideEars.includes(ears);
    return true;
  }
  function validate(raw) {
    if(!raw||typeof raw!=='object') throw Error('Choose a Pet Maker design file.');
    const {id,type}=raw;
    if(type==='psx'?!grugs.includes(id):type!=='cube'||!cubes.includes(id)) throw Error('Unknown pet design.');
    const d=fresh(type,id);
    d.finish=one(raw.finish,Object.keys(finishes),d.finish);
    // Old GLBs, favorites and links predate this field. Their original family
    // determines the initial material until the visitor picks another.
    d.surface=one(raw.surface,Object.keys(surfaces),d.surface);
    d.blink=typeof raw.blink==='boolean'?raw.blink:true;
    if(type==='cube'){
      d.form=one(raw.form,Object.keys(forms),'cube');
      d.marks=one(raw.marks,marks,'native');
      d.side=one(raw.side,['both','left','right'],'both');
      if(Array.isArray(raw.paws))for(let i=0;i<(parts[id].feet?.count||0);i++){
        const value=raw.paws[i];
        if(typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value))d.paws[i]=value.toLowerCase();
      }
      for(const k of ['ears','muzzle','eyes','extra','tail']){
        const values=partsFor(k);
        if(k==='eyes') values.push(...Object.keys(eyes));
        if(['ears','extra','tail'].includes(k)) values.push('none');
        d[k]=one(raw[k],values,d[k]);
      }
      if(!fits(d.ears,d.extra)) d.extra='none';
      for(const k of ['coat','spot','trim']){
        if(typeof raw[k]==='string' && /^#[0-9a-f]{6}$/i.test(raw[k])) d[k]=raw[k].toLowerCase();
      }
    }else{
      for (const key of psxColors) d[key]=one(raw[key],Object.keys(palette[key]),d[key]);
      for (const key of shapes) d[key]=range(raw[key],d[key]);
      d.look=one(raw.look,['calm','happy','curious','sleepy','alert'],d.look);
      d.pattern=one(raw.pattern,['plain',...Object.keys(patterns),'fade'],d.pattern);
      d.seed=Number.isInteger(raw.seed)&&raw.seed>=0&&raw.seed<1e7?raw.seed:d.seed;
      d.cheeks=typeof raw.cheeks==='boolean'?raw.cheeks:d.cheeks;
      d.mix=one(raw.mix,['none',...grugs.filter(x=>x!==d.id)],'none');
      d.share=range(raw.share,d.share);
      d.amount=range(raw.amount,d.amount);
    }
    if(raw.linked===true)d.linked=true;
    // All component paint is optional. Legacy and unmodified recipes keep
    // their original structure. No user text is used as a label or URL.
    if(raw.inks&&typeof raw.inks==='object'&&!Array.isArray(raw.inks)){
      const safe=type==='psx'?/^(?:pattern|p_[A-Za-z][A-Za-z0-9_]{0,34})$/:
        /^(?:body|belly|pattern|face|nose|cheek|tail|tailTip|(?:ears|inner|arm|pincer|extra|detail|accent)(?:L|R)?)$/;
      const list=Object.entries(raw.inks).filter(([id,hex])=>safe.test(id)&&
        typeof hex==='string'&&/^#[0-9a-f]{6}$/i.test(hex)).sort(([k],[b])=>k<b?-1:k>b?1:0);
      if(list.length)d.inks=Object.fromEntries(list.slice(0,52).map(([k,v])=>[k,v.toLowerCase()]));
    }
    return d;
  }
  function recolor(d,key,hex){
    const inks={...d.inks};
    if(hex)inks[key]=hex;else delete inks[key];
    return validate({...d,inks});
  }
  function paint(d,swatch,linked=true){
    const [label,skin,spot,thing]=swatch;
    // Carry the same palette to mixed Grug parts, including the separate
    // accent channel. Preserve custom part colors, pattern and expression.
    const accent=({orange:'orange',mint:'green',cream:'white',pink:'pink',yellow:'yellow',
      red:'red',plum:'purple',blue:'blue'})[thing]||'white';
    return d.type==='psx' ? {...d,skin,spot,thing,accent,skin2:skin,thing2:thing,linked:true} :
      {...d,coat:palette.skin[skin],spot:palette.spot[spot],trim:palette.thing[thing],linked};
  }
  // Whole-pet rolls keep each animal's identifying features. Section rolls
  // remain unrestricted so a visitor can deliberately mix species.
  const signature={
    dog:{ears:['dog'],muzzle:['dog'],tail:['fox'],marks:['native','patches','spots','cow'],extra:['none','none','caterpillar']},
    cat:{ears:['cat'],muzzle:['cat'],tail:['cat'],marks:['plain','tiger','stripes','patches'],extra:['none','none','tiger']},
    bunny:{ears:['bunny'],muzzle:['bunny','cat'],tail:['none','fox'],extra:['bunny','none']},
    bee:{ears:['bee'],muzzle:['bee','cat'],marks:['bee','bee','stripes'],extra:['bee']},
    tiger:{ears:['tiger','cat'],muzzle:['tiger','cat'],tail:['tiger'],marks:['tiger','stripes']},
    panda:{ears:['panda'],muzzle:['panda','polar'],marks:['panda','patches']},
    deer:{ears:['deer'],muzzle:['deer','polar'],extra:['deer']},
    pig:{ears:['pig'],muzzle:['pig'],tail:['monkey','none']},
    elephant:{ears:['elephant'],muzzle:['elephant']},
    penguin:{ears:['penguin'],muzzle:['penguin'],extra:['penguin']},
    parrot:{ears:['parrot'],muzzle:['parrot'],extra:['parrot']},
    fish:{ears:['fish'],extra:['fish'],tail:['parrot','none'],marks:['fish','spots','dots']},
    crab:{ears:['none'],extra:['crab']},beaver:{muzzle:['beaver'],tail:['beaver']},
    lion:{ears:['lion'],extra:['lion'],tail:['lion']},cow:{ears:['cow'],extra:['cow'],marks:['cow','spots']},
    chick:{ears:['chick'],muzzle:['chick'],extra:['chick']},
    koala:{ears:['koala'],muzzle:['koala']},giraffe:{ears:['giraffe'],extra:['giraffe'],marks:['native','spots']},
    hog:{ears:['hog'],muzzle:['hog'],extra:['hog']},monkey:{ears:['monkey'],tail:['monkey']},
    caterpillar:{ears:['caterpillar'],extra:['caterpillar']},
    polar:{ears:['polar'],muzzle:['polar']},fox:{ears:['fox'],muzzle:['fox','dog'],tail:['fox']}
  };
  function shuffle(d,only,keepSpecies=false,random=Math.random) {
    const pick=values=>values[Math.floor(random()*values.length)];
    const all=!only, psx=d.type==='psx', doPart=key=>all||only===key;
    let out=all ? fresh(d.type,keepSpecies?d.id:pick(psx?grugs:cubes)) : {...d};
    if(psx){
      if(doPart('body')) {
        out.plump=random();out.tall=random();out.seed=Math.floor(random()*1e6);
      }
      if(doPart('face')){
        out.look=pick(['happy','curious','alert','calm','sleepy']);out.eyes=.3+random()*.65;
        out.iris=pick(Object.keys(palette.iris));out.cheeks=random()<.65;
      }
      if(doPart('coat')){
        out.pattern=pick(['plain','spots','patches','dots','stripes','fade']);
        out.amount=.3+random()*.55;
      }
      if(doPart('extra')){
        out.parts=random();
        out.mix=random()<(all ? .22 : .75) ? pick(grugs.filter(x=>x!==out.id)) : 'none';
        out.share=.23+random()*.2;
      }
    } else {
      if(doPart('body')){
        out.form=pick(['cube','cube','cube','wide','tall','tiny']);
        out.ears=pick(partsFor('ears').filter(k=>all||fits(k,out.extra)));
      }
      if(doPart('face')){
        out.eyes=eyeChoices[rollEyes(random())]||out.id;
        out.muzzle=pick(['dog','cat','bunny','fox','bee','monkey','polar','chick','pig','tiger','koala']);
      }
      if(doPart('coat')) out.marks=pick(['plain','cow','tiger','bee','stripes','spots','patches','dots']);
      if(doPart('extra')){
        out.tail=pick([...partsFor('tail'),'none','none']);
        out.extra=pick([...partsFor('extra').filter(k=>fits(out.ears,k)&&!['hog','elephant'].includes(k)),'none','none','none','none']);
      }
      if(all){
        const base=fresh('cube',out.id),preset=signature[out.id]||{};
        for(const key of ['ears','muzzle','tail','extra'])out[key]=preset[key]?pick(preset[key]):base[key];
        if(preset.marks)out.marks=pick(preset.marks);
        if(!d.type||d.type==='cube'){
          out.paws=d.paws;out.side=d.side;
        }
      }
      if(out.extra==='hog'&&out.muzzle!=='hog')out.extra='none';
    }
    if(doPart('coat')){
      out=paint(out,pick(colorways));
      out.finish=pick(Object.keys(finishes));
    }
    if(d.inks&&d.type===out.type&&(!all||keepSpecies||d.id===out.id))out.inks=d.inks;
    out.surface=d.surface;
    out.blink=d.blink;
    if(d.surface==='pixel')out.finish=d.finish;
    return validate(out);
  }
  const hasGrug = d => d.type==='psx'||d.surface==='pixel'||has(eyes,d.eyes)||has(patterns,d.marks);
  // Curated combinations contain only recipes for the same authorized pieces.
  // They serve as one-tap examples, and every setting remains independently editable.
  const recipes=[
    ['Sorbet','fox',3,{ears:'fox',eyes:'pool',muzzle:'cat',extra:'bee',tail:'cat',marks:'spots',finish:'plush'}],
    ['Sprout','bunny',11,{ears:'bunny',eyes:'chick',muzzle:'bee',extra:'bunny',tail:'fox',marks:'cow',trim:'#9ad8b8'}],
    ['Comet','tiger',4,{ears:'deer',eyes:'tiger',muzzle:'polar',extra:'deer',marks:'tiger'}],
    ['Mochi','pig',2,{ears:'panda',eyes:'cat',muzzle:'cat',extra:'caterpillar',marks:'plain',tail:'monkey',finish:'plush'}],
    ['Citrus','chick',0,{ears:'bee',eyes:'caterpillar',muzzle:'chick',extra:'chick',marks:'dots',finish:'plush'}],
    ['Frost','polar',9,{ears:'cat',eyes:'berry',muzzle:'polar',tail:'fox',marks:'stripes',spot:'#5faaf5'}],
    ['Ripple','fish',1,{ears:'fish',eyes:'fox',muzzle:'bee',extra:'fish',marks:'fish',tail:'parrot'}],
    ['Peaches','dog',6,{ears:'dog',eyes:'dog',muzzle:'dog',extra:'none',tail:'fox',marks:'patches',finish:'plush'}],
    ['Mocha','beaver',8,{ears:'tiger',eyes:'panda',muzzle:'beaver',marks:'cow',tail:'beaver'}],
    ['Cosmo','cat',7,{ears:'cat',eyes:'cat',muzzle:'cat',extra:'parrot',tail:'cat',marks:'tiger'}],
    ['Kiwi','koala',5,{ears:'koala',eyes:'chick',muzzle:'koala',extra:'cow',marks:'dots',tail:'cat'}],
    ['Lolly','deer',10,{ears:'deer',eyes:'caterpillar',muzzle:'bunny',extra:'deer',marks:'patches'}]
  ];
  const mixes=recipes.map(([label,id,colors,overrides])=>({label,design:validate({...paint(fresh('cube',id),colorways[colors],false),...overrides})}));
  window.PetDesign={cubes,grugs,mixes,eyeChoices,cartoonWeight,rollEyes,forms,surfaces,samePet,signature,finishes,labels,title,name,colorways,marks,fresh,hasGrug,partsFor,fits,validate,paint,recolor,shuffle};
})();
