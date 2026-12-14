/* Grug Dashboard · fetches a skin's picture once, for the dashboard to keep (Discord's picture links stop working after
   about a day). Only Discord's own picture hosts, only PNGs, only small ones. */
chrome.runtime.onMessage.addListener(function (m, sender, reply) {
  if (!m || m.t !== 'png' || typeof m.url !== 'string' || !/^https:\/\/(?:cdn\.discordapp\.com|media\.discordapp\.net)\//.test(m.url)) return false;
  fetch(m.url, { credentials: 'omit' })
    .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
    .then(function (buf) {
      if (!buf || buf.byteLength > 80000) return reply('');
      var b = new Uint8Array(buf);
      if (b[0] !== 0x89 || b[1] !== 0x50 || b[2] !== 0x4e || b[3] !== 0x47) return reply('');   // a PNG, by its first bytes
      var s = '';
      for (var i = 0; i < b.length; i += 0x8000) s += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000));
      reply('data:image/png;base64,' + btoa(s));
    })
    .catch(function () { reply(''); });
  return true;   // the answer comes later
});
