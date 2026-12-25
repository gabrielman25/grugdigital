/* The visit line, shared by the converter (/skins/) and the Minecraft skins pages (/mcskins/): both are the "Skins" page in the
   notes (page: 'skins'). Load it before the page's own script, which uses window.GrugVisit. */
(function(){
'use strict';
/* ---------- the visit line (the owner's call, December 2026): the same note the converter sends (/roblox-to-minecraft/convert/,
   "the visit line"), now that people land here first. One short note per visit through /api/hello when the page is put
   away: the two questions (shared with the converter: its saved settings, grug.rtm.v1), phone or desktop, the site that
   sent them, the Roblox usernames they turned into skins (not the examples), what they made, downloaded and opened, the
   parts of Skins they looked at, ad clicks, minutes on the page, the device's tag (grug.rtm.tag, the converter's own, so
   one device has one tag on both) and a flat picture of the last skin made. Sent again, marked as an update, if they come
   back to the tab and do more. Only from grugdigital.com, never from a browser driven by a program (tests).
   See privacy.html#activity. ---------- */
var VISIT={users:[],pick:'',conv:0,items:0,dl:0,res:0,game:false,follow:{},tabs:{},ads:0,ms:0,pic:'',survey:[],
  path:[],skins:[],adHits:[],servers:[]};
/* what they looked at, in order (the owner's call, December 2026: to see what this audience is after): the parts of Skins
   they opened (each skin and cape by name), the itch.io ads they clicked, the servers they reached for, and where on the
   site they went next. Only what happens on this page; nothing from other sites. */
function visitServer(el,how){var n=(el.querySelector('.gs-sv-main b')||{}).textContent||'';if(!n)return;var k=n+'|'+how;if(VISIT.servers.some(function(x){return x.n+'|'+x.how===k;})||VISIT.servers.length>=12)return;VISIT.servers.push({n:n.slice(0,40),how:how});}
function visitStep(t){if(!t||VISIT.path[VISIT.path.length-1]===t)return;if(VISIT.path.length<30)VISIT.path.push(t);}
function rtmDb(){try{return JSON.parse(localStorage.getItem('grug.rtm.v1')||'null')||{};}catch(e){return {};}}
function rtmDbSet(k,v){var d=rtmDb();if(!Array.isArray(d.items))d.items=[];d[k]=v;try{localStorage.setItem('grug.rtm.v1',JSON.stringify(d));}catch(e){}}
(function(){
  document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(!a)return;var h=a.href;
    var sv=a.closest('.gs-server');if(sv)visitServer(sv,/discord/.test(h)?'discord':'site');
    var path=a.host===location.host?a.pathname:'';if(path&&path!==location.pathname)visitStep('go:'+path);
    if(a.closest('.gs-pack,.gs-gamead')&&/itch\.io/.test(h)){VISIT.ads++;var m=/polysw\.itch\.io\/([a-z0-9-]+)/.exec(h);if(m&&VISIT.adHits.indexOf(m[1])<0&&VISIT.adHits.length<12)VISIT.adHits.push(m[1]);}
    else if(/discord\.(gg|com)/.test(h))VISIT.follow.discord=1;
    else if(/itch\.io/.test(h))VISIT.follow.itch=1;
    else if(/roblox\.com\/(groups|communities)/.test(h))VISIT.follow.roblox=1;
    else if(/youtube\.com|youtu\.be/.test(h))VISIT.follow.youtube=1;
    else if(/\/toolbox\//.test(h))VISIT.follow.tools=1;},true);
  document.addEventListener('click',function(e){var b=e.target.closest('.gs-server [data-copy]');if(b)visitServer(b.closest('.gs-server'),'ip');},true);
  var from=function(){try{if(new URLSearchParams(location.search).get('from')==='itch')return 'itch';}catch(e){}   // our itch.io pages' links say so
    var h='';try{h=new URL(document.referrer).hostname.replace(/^www\./,'');}catch(e){}
    if(!h)return window.matchMedia&&matchMedia('(display-mode: standalone)').matches?'app':'direct';
    var L=[['itch',/(^|\.)itch\.(io|zone)$/],['youtube',/(^|\.)(youtube\.com|youtu\.be)$/],['google',/(^|\.)google\./],['bing',/(^|\.)bing\.com$/],['discord',/(^|\.)discord(app)?\.com$/],['roblox',/(^|\.)roblox\.com$/],['tiktok',/(^|\.)tiktok\.com$/],['reddit',/(^|\.)reddit\.com$/],['grug',/(^|\.)grugdigital\.(com|pages\.dev)$/]];
    for(var i=0;i<L.length;i++)if(L[i][1].test(h))return L[i][0];return 'other';};
  var came=VISIT.came=from();
  // the device's tag: the converter's (grug.rtm.tag); its words are TAG_WORDS there and in /api/hello
  var W=['Otter','Panda','Fox','Koala','Tiger','Llama','Moose','Gecko','Falcon','Badger','Walrus','Penguin','Rabbit','Turtle','Dolphin','Parrot','Beaver','Hedgehog','Lynx','Bison','Hippo','Lemur','Puffin','Raccoon','Salmon','Toucan','Yak','Zebra','Camel','Ferret','Goose','Heron'];
  var tag={id:'',n:0};try{tag=JSON.parse(localStorage.getItem('grug.rtm.tag')||'null')||tag;}catch(e){}
  if(!/^[A-Z][a-z]+-\d{3}$/.test(tag.id||''))tag={id:W[Math.floor(Math.random()*W.length)]+'-'+(100+Math.floor(Math.random()*900)),n:0};
  var again=false;try{again=!!sessionStorage.getItem('grug.visit.on');sessionStorage.setItem('grug.visit.on','1');}catch(e){}   // going between the two pages is one visit
  if(!again)tag.n=Math.min(9999,(tag.n|0)+1);try{localStorage.setItem('grug.rtm.tag',JSON.stringify(tag));}catch(e){}
  var shownAt=document.hidden?0:performance.now(),part=0,last='';
  var send=function(){
    if(shownAt){VISIT.ms+=performance.now()-shownAt;shownAt=0;}
    var d=rtmDb(),v={page:'skins',part:part+1,tag:tag.id,visits:tag.n,users:VISIT.users.slice(0,5),plays:d.plays||'',why:'',device:window.matchMedia&&matchMedia('(pointer: coarse)').matches?'phone':'desktop',from:came,
      pick:VISIT.pick,conv:VISIT.conv,items:VISIT.items,dl:VISIT.dl,res:VISIT.res,tpl:0,game:VISIT.game,joins:0,shop:0,bodies:[],follow:Object.keys(VISIT.follow),tabs:Object.keys(VISIT.tabs),ads:VISIT.ads,survey:VISIT.survey,path:VISIT.path,skins:VISIT.skins,adHits:VISIT.adHits,servers:VISIT.servers,min:Math.round(VISIT.ms/60000)};
    var key=JSON.stringify(Object.assign({},v,{part:0,min:0}));
    if(part&&key===last)return;
    if(!/(^|\.)grugdigital\.com$/.test(location.hostname)||navigator.webdriver)return;
    part++;last=key;
    try{fetch('/api/hello',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({visit:v,pic:VISIT.pic}),keepalive:true}).catch(function(){});}catch(e){}
  };
  document.addEventListener('visibilitychange',function(){if(document.hidden)send();else shownAt=performance.now();});
  window.addEventListener('pagehide',send);
  window.grugVisitNow=function(){var d=rtmDb();return Object.assign({},VISIT,{plays:d.plays||'',why:'',tag:tag.id,from:came,pic:VISIT.pic?VISIT.pic.length:0});};   // for tests
})();
try{var sv=JSON.parse(localStorage.getItem('grug.itch.survey')||'null');if(sv&&Array.isArray(sv.why))VISIT.survey=sv.why;}catch(e){}
window.GrugVisit={v:VISIT,step:visitStep,db:rtmDb,dbSet:rtmDbSet};
})();
