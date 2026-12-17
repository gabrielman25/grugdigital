/* The world behind /skins/ (the owner's call, December 2026): the Wizard Arcade (/arcade/wizard-arcade/?stage) fills the window
   behind the converter, and your character in the Minecraft box IS the one standing in the game. The page is frosted glass over it,
   except for that box, which is a hole in the glass. Play takes the page away and leaves you in the game where you stood; Make UGC
   takes the camera to the two shops (Grug Sketch, /sketch/, opened by the game). Both come back here with the browser's Back.

   Edit (the owner's call, December 17, 2026) does what Play does and opens the character editor beside you in the lobby
   (/roblox-to-minecraft/convert/?in, EDITOR in the game's "shops" script). What you make there is what this page has when you come back.

   Until the game is up the box shows its own 3D preview, as it did before, at the same place and size. On a device that can't run
   the game (no WebGL 2, data saver) it stays that way: Play opens the game's page and Make UGC opens /ugc/.

   The game's side of this is SHOPS in src/wizard-arcade/wizard-arcade.html (window.GrugWorld).
     GrugStage.skin(url)     the skin to wear             GrugStage.play(href), GrugStage.ugc(href)
     GrugStage.drag(dx)      turn the character           GrugStage.live   the game is showing
     GrugStage.onlive(f)     f() once it is */
window.GrugStage=(function(){
'use strict';
var D=document,H=D.documentElement,pic=D.getElementById('rtmOut'),GAME='/arcade/wizard-arcade/?stage';
var W=null,frame=null,frost=D.getElementById('frost'),loading=null,live=false,skin='',worn='',subs=[],mode='',who=null,take=null;   // mode: '' the page, 'play', 'ugc', 'edit'; who, take: the page's (editor())
var conn=navigator.connection||{},gl2=(function(){try{var c=D.createElement('canvas').getContext('webgl2');if(!c)return false;var x=c.getExtension('WEBGL_lose_context');if(x)x.loseContext();return true;}catch(e){return false;}})();
function box(){var r=pic.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height};}
/* the hole: the box's own rounded shape, cut out of the glass */
function hole(){
  var r=box(),q=Math.min(parseFloat(getComputedStyle(pic).borderTopLeftRadius)||0,r.w/2,r.h/2),w=innerWidth,h=innerHeight,n=function(v){return v.toFixed(1);};
  frost.style.clipPath='path(evenodd,"M0 0H'+w+'V'+h+'H0Z M'+n(r.x+q)+' '+n(r.y)+'h'+n(r.w-2*q)+'a'+q+' '+q+' 0 0 1 '+q+' '+q+'v'+n(r.h-2*q)+'a'+q+' '+q+' 0 0 1 '+(-q)+' '+q+'h'+n(2*q-r.w)+'a'+q+' '+q+' 0 0 1 '+(-q)+' '+(-q)+'v'+n(2*q-r.h)+'a'+q+' '+q+' 0 0 1 '+q+' '+(-q)+'z")';
  if(W)W.rect(r);
}
var asked=0;function soon(){if(!asked)asked=requestAnimationFrame(function(){asked=0;hole();});}
function load(){
  if(loading)return loading;
  loading=new Promise(function(ok,no){
    if(!gl2)return no(new Error('no WebGL 2'));
    frame=D.createElement('iframe');frame.id='world';frame.title='Wizard Arcade';frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');frame.allow='fullscreen; gamepad; autoplay; keyboard-lock';frame.src=GAME;
    var late=setTimeout(function(){no(new Error('slow'));},120000);
    frame.onload=function(){var w=frame.contentWindow;if(!w||!w.GrugWorld)return no(new Error('game'));w.GrugWorld.ready.then(function(){clearTimeout(late);ok(w.GrugWorld);},no);};
    D.body.insertBefore(frame,D.body.firstChild);
  });
  loading.then(function(w){W=w;W.page={name:'Skins',ad:function(n){var v=window.GrugVisit&&GrugVisit.v;if(!v)return;v.ads++;if(v.adHits.indexOf(n)<0&&v.adHits.length<12)v.adHits.push(n);},who:function(){return who?who():null;},discord:function(){if(window.GrugVisit)GrugVisit.v.follow.discord=1;},exit:back,ugcExit:back,failed:function(){location.href='/sketch/?alone';}};W.rect(box());wear();show();},function(e){console.warn('world:',e.message);if(frame)frame.remove();page();});
  return loading;
}
function wear(){if(W&&skin&&skin!==worn){worn=skin;W.skin(skin);}}
/* once the game is up and there is someone to show */
function show(){
  if(live||!W)return;
  if(H.classList.contains('intro')){if(!worn&&!bare){if(!waiting)waiting=setTimeout(function(){bare=true;show();},1500);return;}return opening();}
  if(!worn)return;W.stage(box());hole();
  setTimeout(function(){live=true;H.classList.add('world');subs.forEach(function(f){f();});},120);
}
/* the opening: the camera comes down to you (W.arrive, 1.7 s), then the page is there. The class is put on before the page is drawn (its head) */
var INTRO_MS=8000,bare=false,waiting=0;
function opening(){live=true;hole();var over=false,end=function(){if(over)return;over=true;hole();page();subs.forEach(function(f){f();});};
  H.classList.add('world');W.arrive(box()).then(end,end);setTimeout(end,1950);}
function page(){if(!H.classList.contains('intro'))return;H.classList.add('introed');H.classList.remove('intro');setTimeout(function(){H.classList.remove('introed');},700);
  var u=D.querySelector('#rtmForm input');if(u&&!mode&&D.activeElement===D.body&&!matchMedia('(pointer: coarse)').matches)u.focus({preventScroll:true});}
if(H.classList.contains('intro')){var now=function(){if(!live){page();show();}};setTimeout(now,Math.max(0,INTRO_MS-performance.now()));['pointerdown','keydown','wheel','touchstart'].forEach(function(t){addEventListener(t,now,{once:true,passive:true});});}
new ResizeObserver(soon).observe(pic);addEventListener('resize',soon);addEventListener('scroll',soon,{passive:true});

/* out of the page and back: one step of the browser's history each way */
function out(m){mode=m;H.classList.add('out',m==='ugc'?'making':'playing');if(location.hash!=='#'+m)history.pushState({world:m},'','#'+m);frame.tabIndex=0;frame.removeAttribute('aria-hidden');if(D.activeElement)D.activeElement.blur();frame.contentWindow.focus();}
function home(){
  var was=mode;if(!was)return;mode='';frame.tabIndex=-1;frame.setAttribute('aria-hidden','true');window.focus();
  if(was!=='ugc'){H.classList.add('curtain');setTimeout(function(){W.stage(box());redress();H.classList.remove('out','playing');hole();setTimeout(function(){H.classList.remove('curtain');},80);},280);}   // the glass closes over the game, then opens round you again
  else Promise.resolve(W.stage(box())).then(function(){redress();hole();H.classList.remove('out','making');});
}
/* you changed in the editor: the page takes your new skin, or you get the page's back on (a Blocky or Kenney body isn't a skin) */
function redress(){if(!W.touched)return;var same=skin;W.edited().catch(function(){return null;}).then(function(s){if(mode||skin!==same)return;if(s&&take)take(s);if(W.touched)W.skin(skin);});}
function back(){if(/^#(play|ugc|edit)$/.test(location.hash)&&history.state&&history.state.world)history.back();else{history.replaceState(null,'',location.pathname+location.search);home();}}
addEventListener('popstate',function(){if(mode&&location.hash!=='#'+mode)home();else if(!mode&&history.state&&history.state.world&&live)go(history.state.world);});
function go(m){if(mode||!live)return;out(m);if(m==='ugc')W.ugc();else{W.play();if(m==='edit')W.edit();}}
/* Play and Make UGC: at once when the game is up, after a moment when it is still coming, on their own pages when it can't */
function start(m,btn,href){
  if(live)return go(m);btn.classList.add('is-wait');btn.setAttribute('aria-busy','true');
  var done=function(){btn.classList.remove('is-wait');btn.removeAttribute('aria-busy');};
  load().then(function(){var n=0,t=setInterval(function(){if(live||++n>60){clearInterval(t);done();if(live)go(m);else location.href=href;}},100);},function(){done();location.href=href;});
}
// the game starts coming once the page itself is done (never unasked on a data saver)
function idle(){if(conn.saveData)return;(window.requestIdleCallback||function(f){setTimeout(f,400);})(function(){load().catch(function(){});},{timeout:2500});}
if(H.classList.contains('intro'))setTimeout(function(){load().catch(function(){});},0);else if(D.readyState==='complete')setTimeout(idle,300);else addEventListener('load',function(){setTimeout(idle,300);});
return{
  skin:function(u){skin=u;wear();show();},play:function(b,h){start('play',b,h);},edit:function(b,h){start('edit',b,h);},editor:function(w,t){who=w;take=t;},ugc:function(b,h){start('ugc',b,h);},
  drag:function(dx){if(W)W.drag(dx);},onlive:function(f){if(live)f();else subs.push(f);},get live(){return live;},get busy(){return!!mode;}
};
})();
