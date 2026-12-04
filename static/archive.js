/* The "archived copy" banner along the top of every page (December 2026, the owner's call: the whole site should feel
   like an old copy of itself kept in a web archive). Generic on purpose: no real archive's name, logo or look.
   Each page gets its own capture date between the ring's first night (1998-10-31) and its last (2009-03-14),
   worked out from the page's address so it stays the same on every visit. "Hide" puts it away for the session.
   Loaded by every page that wears static/retro*.css and by every /nightlight/ page. Not on the games or the studios. */
(function () {
  if (window.GrugArchive) return;
  window.GrugArchive = true;
  var KEY = 'grug.archivebar.hidden';
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}

  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var FIRST = Date.UTC(1998, 9, 31), LAST = Date.UTC(2009, 2, 14, 23, 59);
  var h = hash(location.pathname.replace(/index\.html$/, ''));
  var when = new Date(FIRST + (h % 1e9) / 1e9 * (LAST - FIRST));
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var stamp = when.getUTCDate() + ' ' + MON[when.getUTCMonth()] + ' ' + when.getUTCFullYear() + ', ' +
    two(when.getUTCHours()) + ':' + two(when.getUTCMinutes()) + ':' + two(when.getUTCSeconds());
  var captures = 3 + (h % 211);
  var years = ''; for (var y = 1998; y <= 2009; y++) {
    var on = y === when.getUTCFullYear(), tall = 3 + ((h >> (y - 1998)) & 7) * 2;
    years += '<i title="' + y + '" style="height:' + (on ? 18 : tall) + 'px' + (on ? ';background:#ffcc00' : '') + '"></i>';
  }

  var css = document.createElement('style');
  css.textContent =
    '#arch90{position:relative;z-index:70;display:flex;align-items:center;gap:12px;min-height:44px;padding:4px 10px;box-sizing:border-box;' +
    'background:#1a1a1a;color:#d8d8d8;border-bottom:3px double #777;font:12px/1.35 Verdana,Tahoma,Arial,sans-serif;text-align:left}' +
    '#arch90 .seal{flex:none;border:2px solid #d8d8d8;padding:2px 6px;font:bold 13px/1.1 "Courier New",monospace;letter-spacing:2px;color:#fff;transform:rotate(-3deg)}' +
    '#arch90 .msg{flex:1;min-width:0}' +
    '#arch90 b{color:#ffcc00}' +
    '#arch90 .yrs{flex:none;display:flex;align-items:flex-end;gap:2px;height:20px;padding:0 4px;border-left:1px solid #555;border-right:1px solid #555}' +
    '#arch90 .yrs i{display:block;width:6px;background:#8a8a8a}' +
    '#arch90 button{flex:none;font:11px Verdana,Arial,sans-serif;background:#c0c0c0;color:#000;border:2px outset #fff;padding:2px 8px;cursor:pointer}' +
    '#arch90 button:active{border-style:inset}' +
    '#arch90 a{color:#9fd0ff}';
  document.head.appendChild(css);

  function put() {
    if (document.getElementById('arch90')) return;
    var bar = document.createElement('div');
    bar.id = 'arch90'; bar.setAttribute('role', 'note'); bar.setAttribute('aria-label', 'Archived copy notice');
    bar.innerHTML = '<span class="seal" aria-hidden="true">ARCHIVED</span>' +
      '<span class="msg">You are viewing an <b>archived copy</b> of this page, captured <b>' + stamp + '</b> (' + captures + ' captures between 1998 and 2009). ' +
      'Some links, pictures and downloads may no longer work.</span>' +
      '<span class="yrs" aria-hidden="true">' + years + '</span><button type="button">Hide</button>';
    bar.querySelector('button').addEventListener('click', function () { bar.remove(); try { sessionStorage.setItem(KEY, '1'); } catch (e) {} });
    document.body.insertBefore(bar, document.body.firstChild);
  }
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
})();
