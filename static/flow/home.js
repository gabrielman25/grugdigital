/* The home page's opener. It changes for two kinds of visitor:
   - someone who has made a character here before gets to play as it, or change it;
   - someone sent by one of the itch.io pages (?from=characters | converter | chroma) gets an opener that carries on from
     what they were just looking at. Those are the links to put on the itch.io pages. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, from = new URLSearchParams(location.search).get('from');
  var btn = function (href, icon, words, cls) { var a = document.createElement('a'); a.className = 'g-btn g-btn--lg ' + (cls == null ? 'g-btn--ink' : cls); a.href = href; a.innerHTML = GRUG.icon(icon); a.append(words); return a; };
  var set = function (h, els) { $('h1').textContent = h; $('cta').replaceChildren.apply($('cta'), els); };
  if (from === 'characters') set('Like Ben? Make your own.', [btn('/studio/?start=ben#hair', 'scissors', 'Start with Ben'), btn('/studio/', 'person', 'Start fresh', '')]);
  else if (from === 'converter') {
    var f = document.createElement('form'); f.className = 'f-user'; f.action = '/studio/';
    f.innerHTML = '<input name="roblox" required autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="Roblox username" aria-label="Roblox username"><button class="g-btn g-btn--ink" type="submit">Go</button>';
    set('Bring your Roblox look. Play as it.', [f]);
  } else if (from === 'chroma') set('Be the star of a retro game.', [btn('/studio/?next=grug-64', 'scissors', 'Make my character'), btn('/arcade/', 'controller', 'See the games', '')]);
  else if (window.GrugOutfits && GrugOutfits.active() && !/^starter-/.test(GrugOutfits.active())) GrugOutfits.activeRecord().then(function (r) {
    if (r) set('Hi, ' + r.name, [btn('/arcade/', 'play', 'Play as ' + r.name), btn('/studio/', 'scissors', 'Change my look', '')]);
  }).catch(function () {});
  // the crowd hops in once its pictures are there
  var c = $('crowd'), im = [].slice.call(c.querySelectorAll('img'));
  Promise.all(im.map(function (i) { return i.complete ? 0 : new Promise(function (r) { i.onload = i.onerror = r; }); })).then(function () { c.classList.add('is-in'); });
})();
