/* The "account" without an account: a name and an optional PIN, kept in this browser only (localStorage
   'grug.profile.v1' → { name, salt, pin }). Nothing is sent anywhere: there is no sign-up, no email and no server.

   The PIN is a household lock, not security: it stops a brother or sister spending Pearls in this browser. It is stored
   as a salted SHA-256, and once typed it stays unlocked until the browser is closed (sessionStorage). Clearing the
   browser's data removes the name, the PIN and the Pearls together; that is the trade for holding nobody's data.

   GrugProfile.get()        { name, hasPin }
   GrugProfile.setName(s)   saves the name (24 characters at most)
   GrugProfile.setPin(pin)  Promise: sets a 4 to 8 digit PIN (and leaves this session unlocked)
   GrugProfile.clearPin()   removes the PIN (only while unlocked)
   GrugProfile.locked()     true when there is a PIN and it hasn't been typed in this session
   GrugProfile.unlock(pin)  Promise of true / false
   GrugProfile.lock()       locks again now
   static/pearls.js asks locked() before spending Pearls. /wallet/ is the page that edits all of this. */
(function () {
  'use strict';
  var KEY = 'grug.profile.v1', OPEN = 'grug.profile.open';
  var read = function () { try { var p = JSON.parse(localStorage.getItem(KEY) || 'null'); return p && typeof p === 'object' ? p : {}; } catch (e) { return {}; } };
  var write = function (p) { try { localStorage.setItem(KEY, JSON.stringify(p)); return true; } catch (e) { return false; } };
  var open = function () { try { return sessionStorage.getItem(OPEN) === '1'; } catch (e) { return false; } };
  var setOpen = function (v) { try { v ? sessionStorage.setItem(OPEN, '1') : sessionStorage.removeItem(OPEN); } catch (e) {} };
  var changed = function () { try { dispatchEvent(new CustomEvent('grug:profile')); } catch (e) {} };

  function hash(salt, pin) {
    var data = new TextEncoder().encode(salt + ':' + pin);
    return crypto.subtle.digest('SHA-256', data).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); });
  }
  var okPin = function (pin) { return /^\d{4,8}$/.test(String(pin || '')); };

  var P = {
    get: function () { var p = read(); return { name: typeof p.name === 'string' ? p.name : '', hasPin: !!p.pin }; },
    setName: function (s) { var p = read(); p.name = String(s || '').replace(/[<>]/g, '').trim().slice(0, 24); write(p); changed(); return p.name; },
    locked: function () { return !!read().pin && !open(); },
    lock: function () { setOpen(false); changed(); },
    unlock: function (pin) {
      var p = read(); if (!p.pin) return Promise.resolve(true);
      return hash(p.salt, String(pin || '')).then(function (h) { var ok = h === p.pin; if (ok) { setOpen(true); changed(); } return ok; });
    },
    setPin: function (pin) {
      if (P.locked()) return Promise.reject(new Error('Locked'));
      if (!okPin(pin)) return Promise.reject(new Error('Use 4 to 8 numbers'));
      var p = read(), a = new Uint8Array(8); crypto.getRandomValues(a);
      p.salt = Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      return hash(p.salt, String(pin)).then(function (h) { p.pin = h; write(p); setOpen(true); changed(); return true; });
    },
    clearPin: function () { if (P.locked()) return false; var p = read(); delete p.pin; delete p.salt; write(p); changed(); return true; }
  };
  window.GrugProfile = P;
})();
