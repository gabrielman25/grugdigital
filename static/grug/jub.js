/* The suggestions bar (the owner's call, December 2026): a slim bar fixed to the bottom of the storefront pages, from
   Jub (the owner, "Jub" on itch.io), with his Discord username to copy. Tapping it opens a short note. For people who
   answered the itch.io survey (/skins/: grug.itch.survey, and what they play in grug.rtm.v1), the note shows their
   answers as they arrive in the staff's Discord channel (functions/api/hello.js: keep SAID and PLAYED in step with its
   SURVEY and the Plays line), and it opens by itself the first time a page shows after the survey (grug.jub.v1). Its round
   button (the owner's call) is a red X while the note is open, which folds it down to the bar, and a blue up arrow
   while it is folded, which opens it.
   A page that must keep its bottom edge clear (/skins/) has an element with data-gj-host: the folded bar is a small pill
   in there, and opens as the usual note.
   A page needs <link rel="stylesheet" href="/static/grug/jub.css"> and <script src="/static/grug/jub.js" defer></script>. */
(function () {
  var NAME = 'jubgolf';
  var SAID = { convert: 'Convert their Roblox avatar', skin: 'Looking for a Minecraft skin', play: 'Play a game', assets: 'Looking for game assets', curious: 'Just curious' };
  var PLAYED = { roblox: 'Roblox', minecraft: 'Minecraft', both: 'Both' };
  var read = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var bar = null;

  function draw() {
    var sv = read('grug.itch.survey'), why = sv && Array.isArray(sv.why) ? sv.why.filter(function (k) { return SAID[k]; }) : [];
    var plays = (read('grug.rtm.v1') || {}).plays, seen = read('grug.jub.v1') || {};
    var took = why.length > 0, open = took && !seen.shown;
    if (!bar) { bar = document.createElement('aside'); bar.className = 'gj'; bar.setAttribute('aria-label', 'Suggestions'); (document.querySelector('[data-gj-host]') || document.body).appendChild(bar); document.documentElement.classList.add('gj-on'); }
    bar.innerHTML = '<button class="gj-x" type="button" aria-controls="gjBody"><span></span><span></span><i data-g-icon="arrow_right"></i></button>' +
      '<div class="gj-bar"><button class="gj-toggle" type="button" aria-expanded="' + open + '" aria-controls="gjBody"><span class="gj-av" aria-hidden="true">J</span><b>Suggestions?<span> DM me on Discord</span></b></button>' +
      '<button class="gj-name" type="button" aria-label="Copy the Discord username ' + NAME + '"><i data-g-icon="speech_bubble"></i>' + NAME + '<span>Copy</span></button></div>' +
      '<div class="gj-body" id="gjBody"' + (open ? '' : ' hidden') + '>' +
        '<h2>Hi, it’s Jub from itch.io</h2>' +
        (took ? '<p>Your answers went straight to my Discord. This is what I got:</p><div class="gj-card"><b>Roblox to Minecraft</b>' +
          '<span>\u{1F4DD} <b>Survey:</b> ' + esc(why.map(function (k) { return SAID[k]; }).join(', ')) + '</span>' +
          '<span>\u{1F3AE} <b>Plays:</b> ' + esc(PLAYED[plays] || '\u2014') + '</span>' +
          '<a href="/privacy.html#activity">What else it shows</a></div>' : '') +
        '<p>I genuinely want to make useful tools for people just like you. My Discord DMs are always open.</p>' +
        '<div class="gj-row"><button class="g-btn g-btn--ink gj-copy" type="button"><i data-g-icon="link"></i>Copy ' + NAME + '</button>' +
        '<a class="g-btn" data-g-accent="blue" href="https://discord.com/app" target="_blank" rel="noopener"><i data-g-icon="speech_bubble"></i>Open Discord</a></div>' +
      '</div>';
    if (window.GRUG && GRUG.hydrate) GRUG.hydrate(bar);
    if (open) { seen.shown = true; try { localStorage.setItem('grug.jub.v1', JSON.stringify(seen)); } catch (e) {} }
    var body = bar.querySelector('.gj-body'), tg = bar.querySelector('.gj-toggle');
    var x = bar.querySelector('.gj-x');
    var set = function (on) { body.hidden = !on; tg.setAttribute('aria-expanded', String(on)); x.setAttribute('aria-expanded', String(on)); x.setAttribute('aria-label', on ? 'Close' : 'Open'); bar.classList.toggle('is-open', on); };
    set(open);
    tg.onclick = x.onclick = function () { set(body.hidden); };
    bar.querySelectorAll('.gj-name,.gj-copy').forEach(function (b) {
      b.onclick = function () {
        var ok = function () { if (window.GRUG && GRUG.toast) GRUG.toast('Copied ' + NAME); };
        if (navigator.clipboard) navigator.clipboard.writeText(NAME).then(ok, function () { if (window.GRUG && GRUG.said) GRUG.said(NAME, { bad: true }); }); else ok();
      };
    });
  }
  window.GrugJub = { refresh: draw };   // the survey calls this when it is done, so the note opens with the answers
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', draw); else draw();
})();
