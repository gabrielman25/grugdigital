/* The picks (the owner's call, December 24, 2026: no questions, count what people choose instead). A second, separate note for the converter
   (/skins/), next to the visit note (visit.js) and never tied to it: arms and size, the head's parts, what they said yes to when the character asked, what they made of
   it (the wolf, its armor, the cat, the horse, its armor, the tool, the shield, the armor, the headpiece, the flint and steel, the gun or bow, the bed, the shulker box), how far they got and what they downloaded. Nothing about paintings. No Roblox name, no device tag, no picture, no address: `id` is made here for this one page view, is kept nowhere,
   and only lets a later note of the same view replace the earlier one.

   The page never waits for this file. index.html and kit/kit.js push what happens onto window.GrugPicks, a plain list; this file is fetched well
   after the page has loaded, reads the list and takes over its push(). Without it the list is just a list. Everything here is in try/catch.
     ['made']                a skin was made            ['by', part, head]   the head: a part changed by hand ('' : Random). head: as it was
     ['look', head, arms, res, own, by]   the skin as it is now (own: the skin tone it came with. by: { part: 'hand' | 'random' | 'head' }, from
                             kit/catalog.js; head: it came with a whole ready-made head. A part that isn't there is as it came)
     ['step', name]          a part shows, by its ?step= word              ['next', name]   that part's Next was pressed: it was made, not skipped
     ['want', question, ids] what was picked when the character asked (animals, gear, home; paintings are left out)
     ['things', f]           f() gives My pack's things ({ 'pets/wolf': thing, ... })                ['tool', key]   a tool was put in the pack
     ['dl', what]            skin8, skin16, pack
   Sent through /api/hello when the page is put away, again (part 2, 3...) if they come back and do more. Only from grugdigital.com, never from a
   browser driven by a program. What the note holds: src/discord/README.md. The server checks shapes, not lists, so a new hat needs no change there. */
(function(){
'use strict';
var N={made:0,look:null,how:{},steps:[],next:{},want:{},tools:[],dl:{}},things=null,PARTS=['hair','color','eyes','mouth','hat','glasses','neck','brows','nose','beard','mark','makeup','ears','pack'],ORDER=['pet','wolf-armor','cat','horse','horse-armor','sword','shield','armor','headpiece','flint-and-steel','guns-and-bows','bed','shulker-box','finish'],AT={bow:'guns-and-bows',shulker:'shulker-box',plate:'wolf-armor',barding:'horse-armor',wand:'flint-and-steel'},   // AT: parts with another name in the page
 
  id='',part=0,last='';
try{id=[].map.call(crypto.getRandomValues(new Uint8Array(4)),function(b){return(b+256).toString(16).slice(1);}).join('');}catch(e){}
var low=function(v){return String(v==null?'':v).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,32);};
// a color as a word, so two nearly equal browns count as one
function word(h){
  var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h||'');if(!m)return low(h);
  var r=parseInt(m[1],16)/255,g=parseInt(m[2],16)/255,b=parseInt(m[3],16)/255,x=Math.max(r,g,b),n=Math.min(r,g,b),d=x-n,l=(x+n)/2;
  if(l<.13||x<.2)return'black';if(d<.09)return l>.85?'white':l>.3?'gray':'black';
  var a=(x===r?((g-b)/d+6)%6:x===g?(b-r)/d+2:(r-g)/d+4)*60;
  if(a<50&&a>=12&&l<.47)return'brown';if(a<12||a>=345)return l>.72?'pink':'red';if(a<33)return'orange';if(a<65)return'yellow';if(a<165)return'green';if(a<190)return'teal';if(a<255)return'blue';if(a<290)return'purple';return'pink';
}
var val=function(H,k){return k==='color'?word(H.hairC):low(H[k]);};
var T={
  made:function(){N.made++;N.look=null;N.how={};},
  by:function(p,H){if(p)N.how[p]='hand';else if(!N.random){N.random={};PARTS.forEach(function(k){N.random[k]=val(H,k);});}},   // what it was before Random: what is another now came from it
  look:function(H,arms,res,own,by){
    var o={arms:arms==='slim'?'thin':'standard',res:res===64?64:128,head:null};
    if(H){o.head={tone:H.skin===own?'own':'changed'};PARTS.forEach(function(k){o.head[k]=val(H,k);if(N.random&&N.random[k]!==o.head[k])N.how[k]='random';});}
    if(by){N.how={};PARTS.forEach(function(k){if(by[k])N.how[k]=low(by[k]);});}   // the catalog says it itself, and gets it right after an undo too
    N.random=null;N.look=o;},
  step:function(s){if(N.steps.indexOf(s)<0&&ORDER.indexOf(s)>=0)N.steps.push(s);},
  next:function(s){N.next[s]=1;},
  want:function(q,L){var n=L.length;L=L.filter(function(x){return x!=='painting';});if(n&&!L.length){delete N.want[q];return;}N.want[q]=L.length?L.slice(0,8).map(low):['none'];},
  things:function(f){things=f;},
  tool:function(k){N.tools=N.tools.filter(function(t){return t!==k;}).concat(k).slice(-4);},
  dl:function(w){N.dl[w]=Math.min(99,(N.dl[w]||0)+1);}
};
function take(a){try{if(a&&T[a[0]])T[a[0]].apply(null,a.slice(1));}catch(e){}}
// in a part: a choice pressed there, or Random. Tabs, arrows between pages and the views don't count
var did={};
function touch(e){try{
  var b=e.target.closest&&e.target.closest('button,input');if(!b)return;var s=(b.closest('.part')||{}).id||document.body.dataset.part;s=String(s||'').replace('p-','');if(!s||s==='skin'||s==='kit')return;s=AT[s]||s;
  if(b.matches('.tm-random'))did[s]=did[s]||0,did[s]|=1,did[s]&=~2;else if(b.closest('.tm-body,.tm-kinds,.sh-kinds,[popover]'))did[s]|=2;}catch(x){}}
document.addEventListener('click',touch,true);document.addEventListener('change',touch,true);
var how=function(s){return['came','random','hand','mixed'][did[s]|0];};   // mixed: Random, then changed by hand

/* ---- My pack's things, as short words ---- */
var KIND={
  pet:function(P){
    var w=P['pets/wolf'];if(!w)return null;var c=String(w.params.code).split('.'),o={animal:low(c[0]),color:low(c[1]),pattern:low(c[2]),px:w.params.size===8?8:16,how:how('pet')},d=P['pets/collar'];
    if(c[5])o.kind=low(c[5]);o.wear=(d?d.params.wear:['collar']).slice(0,8).map(low);return o;},
  'wolf-armor':function(P){var a=P['wolf-armor/wolf_armor'];if(!a)return null;var q=String(a.params.code).split('.');return{design:low(q[0]),color:low(q[1]),pattern:low(q[2]),px:a.params.size===8?8:16,how:how('wolf-armor')};},
  cat:function(P){
    var c=P['pets/cats'];if(!c)return null;var L=c.params.coats,K=Object.keys(L),one=K.every(function(k){return L[k]===L[K[0]];}),q=String(L[one?K[0]:'tabby']).split('.');
    return{color:low(q[1]),pattern:low(q[2]),eyes:low(q[3]),collar:low(c.params.collar),replaces:one?'every-cat':'some',px:c.params.size===8?8:16,how:how('cat')};},
  horse:function(P){var h=Object.keys(P).filter(function(k){return/^horses\/horse_[1-7]$/.test(k)&&P[k].params;}).sort()[0];if(!h)return null;var q=String(P[h].params.code).split('.');return{color:low(q[0]),pattern:low(q[1]),mane:low(q[2]),face:low(q[5]),px:P[h].params.size===8?8:16,how:how('horse')};},
  'horse-armor':function(P){var K=Object.keys(P).filter(function(k){return/^horse-armor\/[a-z]+$/.test(k)&&P[k].params;});if(!K.length)return null;var a=P[K[0]],q=String(a.params.code).split('.');return{design:low(q[0]),color:low(q[1]),pattern:low(q[2]),px:a.params.size===8?8:16,replaces:K.slice(0,4).map(function(k){return low(k.slice(12));}),how:how('horse-armor')};},
  sword:function(P){
    var k=N.tools.length?N.tools[N.tools.length-1]:Object.keys(P).filter(function(x){return/^tools\//.test(x);}).pop(),t=k&&P[k];if(!t)return null;var p=t.params||{},o={kind:low(t.t),design:low(t.style||t.name),px:t.look&&t.look.density===16?16:8,replaces:low(k.replace(/^tools\//,'')),how:how('sword')};
    ['blade','metal','grip','gem','finish','runes'].forEach(function(x){if(typeof p[x]==='string')o[x]=low(p[x]);});if(t.effect&&t.look&&t.look.particles!==false)o.effect=low(t.effect.type);if(N.tools.length>1)o.made=N.tools.length;return o;},
  shield:function(P){
    var s=P['shields/shield'];if(!s)return null;var L=s.params.look,o={family:low(L.family),design:/^[a-z]/.test(s.params.seed)?low(s.params.seed):'own',shape:low(L.opening),px:s.params.density===16?16:8,how:how('shield')};
    ['frame','emblem','color','trim'].forEach(function(x){o[x]=low(L[x]);});o.material=low(L.field);o.framecolor=low(L.frameColor);if(L.emblem!=='none')o.emblemcolor=low(L.emblemColor);if(L.split!=='none')o.color2=low(L.color2);return o;},
  armor:function(P){
    var K=Object.keys(P).filter(function(k){return/^armor\/[a-z]+_(helmet|chestplate|leggings|boots)$/.test(k)&&P[k].params;}),t=Object.keys(P).filter(function(k){return/^armor\/trim_\d+$/.test(k)&&P[k].params;})[0],a=P[K[0]],own=function(s){return/^[a-z]/.test(s)?low(s):'own';};if(!a)return null;
    var L=a.params.look,o={design:own(a.params.seed),px:a.params.density===16?16:8,replaces:K.slice(0,8).map(function(k){return low(k.slice(6));}),how:how('armor')};
    ['helmet','chest','color','emblem'].forEach(function(x){o[x]=low(L[x]);});o.material=low(L.stuff);if(t){o.trim=own(P[t].params.seed);o.trimat=low(t.slice(6));}return o;},
  headpiece:function(P){var h=P['headpieces/carved_pumpkin'];if(!h)return null;var L=h.params.look,o={design:/^[a-z]/.test(h.params.seed)?low(h.params.seed):'own',shape:low(L.form),px:h.params.density===16?16:8,how:how('headpiece')};if(L.emblem!=='none')o.emblem=low(L.emblem);return o;},
  'flint-and-steel':function(P){var h=P['wands/flint_and_steel'];if(!h)return null;var L=h.params.look;return{design:/^[a-z]/.test(h.params.seed)?low(h.params.seed):'own',shape:low(L.head),fire:/^#/.test(L.fire)?'own':low(L.fire),px:h.params.density===16?16:8,how:how('flint-and-steel')};},
  'guns-and-bows':function(P){var K=['weapons/bow','weapons/crossbow'].filter(function(k){return P[k]&&P[k].params&&P[k].params.look;});if(!K.length)return null;var h=P[K[0]].params;return{design:/^[a-z]/.test(h.seed)?low(h.seed):'own',shape:low(h.look.form),px:h.density===16?16:8,replaces:K.map(function(k){return low(k.slice(8));}),how:how('guns-and-bows')};},
  bed:function(P){var K=Object.keys(P).filter(function(k){return/^beds\/[a-z_]+$/.test(k)&&P[k].params;});if(!K.length)return null;var b=P[K[0]],L=b.params;return{design:/^[a-z_]+$/.test(b.seed)?low(b.seed):'own',frame:low(L.frame),headboard:low(L.head),cloth:low(L.design),color:/^#/.test(L.blanket)?'own':low(L.blanket),pillows:L.pillows,px:b.density===8?8:16,replaces:K.slice(0,8).map(function(k){return low(k.slice(5));}),how:how('bed')};},
  'shulker-box':function(P){var h=P['shulkers/shulker_box'];if(!h||!h.params)return null;var L=h.params.look;return{design:/^[a-z]/.test(h.params.seed)?low(h.params.seed):'own',shape:low(L.form),walls:low(L.wall),color:/^#/.test(L.color)?'own':low(L.color),inside:low(L.fill),px:h.params.density===16?16:8,how:how('shulker-box')};}
};
function note(){
  var P={},o={id:id,part:part+1,from:window.GrugVisit&&GrugVisit.v.came==='itch'?'itch':'other',device:window.matchMedia&&matchMedia('(pointer: coarse)').matches?'phone':'desktop',skins:Math.min(99,N.made),steps:(N.made?['skin']:[]).concat(N.steps),want:N.want,dl:N.dl},L=N.look,far=-1;
  if(L&&N.made){o.arms=L.arms;o.res=L.res;if(L.head){o.head={tone:L.head.tone};PARTS.forEach(function(k){if(L.head[k])o.head[k]=[L.head[k],N.how[k]||'came'];});}}
  try{P=things&&things()||{};}catch(e){}
  N.steps.forEach(function(s){far=Math.max(far,ORDER.indexOf(s));});
  ORDER.slice(0,-1).forEach(function(s,i){var v=null;if(N.next[s])try{v=KIND[s](P);}catch(e){}if(v)o[s]=v;else if(far>i&&N.steps.indexOf(s)>=0)o[s]='skip';});   // not picked, or reached and left where they are: neither
  return o;
}
function send(){try{
  if(!id||!N.made&&!N.steps.length||part>=8)return;   // nothing picked: the visit note says they came
  var o=note(),key=JSON.stringify(Object.assign({},o,{part:0}));if(key===last)return;
  if(!/(^|\.)grugdigital\.com$/.test(location.hostname)||navigator.webdriver)return;
  part++;last=key;fetch('/api/hello',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({picks:o}),keepalive:true}).catch(function(){});
}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)send();});
window.addEventListener('pagehide',send);
var q=window.GrugPicks;(Array.isArray(q)?q:[]).forEach(take);window.GrugPicks={push:take,now:note};   // now: for tests
})();
