/* The itch.io survey on /skins/ (the owner's call, December 2026), as the page before it had it: /skins/classic/ keeps its own copy, and one answer
   (grug.itch.survey) does for both. Load it after /skins/visit.js and grug.js, before the page's own script. People who come from the
   converter's itch.io page (the button and the Homepage link carry ?from=itch; a referrer from itch.io or itch.zone counts too) are asked once
   why they came, then what they play. The answers go in the visit note. */
(function(){
'use strict';
window.GrugSurvey={on:false};
var CSS=document.createElement('style');CSS.textContent=`.gs-survey{position:fixed;inset:0;z-index:120;overflow-y:auto;background:var(--g-bg);display:flex;padding:1.25rem}
.gs-survey[hidden]{display:none}
.gs-survey>div{margin:auto;width:min(40rem,100%);display:flex;flex-direction:column;gap:1rem;text-align:center}
.gs-survey .g-logo{height:2rem;margin:0 auto .4rem}
.gs-survey h1{margin:0;font:900 clamp(2rem,7vw,3rem)/1.05 var(--g-font);letter-spacing:var(--g-track-display)}
.gs-survey p{margin:-.4rem 0 .3rem;color:var(--g-muted);font-weight:700}
.gs-sv-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.65rem}
.gs-sv-opts button{display:flex;align-items:center;gap:.75rem;min-height:4.4rem;padding:.8rem 1rem;border:0;border-radius:var(--g-r-xl);background:var(--g-surface);color:var(--g-text);font:800 var(--g-fs-md)/1.2 var(--g-font);text-align:left;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.06)}
.gs-sv-opts button .g-icon{flex:none;display:grid;place-items:center;width:2.6rem;height:2.6rem;border-radius:var(--g-r-lg);background:var(--g-accent);color:var(--g-on-accent);font-size:1.3rem}
.gs-sv-opts button[aria-pressed=true]{background:var(--g-ink);color:#fff}
.gs-sv-opts button:last-child:nth-child(odd){grid-column:1/-1}
.gs-sv-3{grid-template-columns:1fr}
.gs-sv-3 button{justify-content:center;min-height:5rem;font-size:var(--g-fs-lg)}
.gs-survey .g-btn[disabled]{opacity:.4;pointer-events:none}
@media (max-width:560px){.gs-sv-opts{grid-template-columns:1fr}}
.gs-survey h1{color:var(--g-text);text-shadow:none}.gs-survey h1::after{content:none}
.gm-lock,.gm-lock body{overflow:hidden}`;document.head.appendChild(CSS);
var SURVEY=[['convert','Convert my Roblox avatar to a Minecraft skin','magic_wand','lime'],['skin','Looking for a Minecraft skin','person','yellow'],['play','Play a game','controller','blue'],['assets','Looking for game assets','box','teal'],['curious','Just curious','star','purple']];
(function(){
  var q=new URLSearchParams(location.search),itch=q.get('from')==='itch';
  if(itch){q.delete('from');try{history.replaceState(null,'',location.pathname+(q.toString()?'?'+q:'')+location.hash);}catch(e){}}
  try{if(/(^|\.)itch\.(io|zone)$/.test(new URL(document.referrer).hostname))itch=true;}catch(e){}
  var done=null;try{done=JSON.parse(localStorage.getItem('grug.itch.survey')||'null');}catch(e){}
  if(done&&Array.isArray(done.why))GrugVisit.v.survey=done.why;
  if(!itch||(done&&done.why&&done.why.length))return;
  window.GrugSurvey.on=true;
  var d=document.createElement('div');d.className='gs-survey';d.dataset.gTheme='light';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','svH');
  d.innerHTML='<div><span data-g-logo="lockup"></span><h1 id="svH">Why are you here?</h1><p>Pick all that fit</p><div class="gs-sv-opts">'+
    SURVEY.map(function(o){return '<button type="button" data-v="'+o[0]+'" data-g-accent="'+o[3]+'" aria-pressed="false"><i data-g-icon="'+o[2]+'"></i>'+o[1]+'</button>';}).join('')+
    '</div><button class="g-btn g-btn--ink g-btn--lg" id="svGo" disabled><i data-g-icon="arrow_right"></i>Continue</button></div>';
  var put=function(){document.body.appendChild(d);document.documentElement.classList.add('gm-lock');if(window.GRUG)GRUG.hydrate(d);var f=d.querySelector('button');if(f)f.focus();};
  if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
  var picked=function(){return [].slice.call(d.querySelectorAll('[aria-pressed=true]')).map(function(b){return b.dataset.v;});};
  d.addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(!b||!d.querySelector('#svGo'))return;b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));d.querySelector('#svGo').disabled=!picked().length;});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')e.preventDefault();if(e.key==='Tab'){var f=[].slice.call(d.querySelectorAll('button:not([disabled])')),i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}});
  d.querySelector('#svGo').onclick=function(){
    var why=picked();if(!why.length)return;
    GrugVisit.v.survey=why;try{localStorage.setItem('grug.itch.survey',JSON.stringify({why:why,at:Date.now()}));}catch(e){}
    page2(why);
  };
  var page2=function(why){
    var box=d.firstChild;
    box.innerHTML='<span data-g-logo="lockup"></span><h1 id="svH">What do you play?</h1><div class="gs-sv-opts gs-sv-3">'+
      [['roblox','Roblox','brick_wall','orange'],['minecraft','Minecraft','cube','lime'],['both','Both','stars','purple']].map(function(o){return '<button type="button" data-p="'+o[0]+'" data-g-accent="'+o[3]+'"><i data-g-icon="'+o[2]+'"></i>'+o[1]+'</button>';}).join('')+'</div>';
    if(window.GRUG)GRUG.hydrate(box);box.querySelector('button').focus();
    box.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){GrugVisit.dbSet('plays',b.dataset.p);finish(why);};});
  };
  var finish=function(why){
    d.remove();document.documentElement.classList.remove('gm-lock');window.GrugSurvey.on=false;
    var one=why.length===1?why[0]:'';
    if(one==='play')return location.assign('/skins/classic/#play');
    if(one==='assets')return location.assign('/packs/');
    if(one==='skin')return location.assign('/mcskins/');
    if(one==='convert'&&!matchMedia('(pointer: coarse)').matches){var u=document.querySelector('#ask input');if(u)u.focus();}
  };
})();
})();
