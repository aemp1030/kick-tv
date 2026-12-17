/* TV Player for Kick loader (installed once on the TV).
   Starts the newest copy of the app it has, so opening the app never waits on the internet.
   A few seconds later it checks the update site; if there's a newer version it downloads it,
   checks it, and saves it for the next time you open the app. If anything looks wrong,
   it keeps using the copy built into the app. */
(function () {
  var UPDATE_URL = '__UPDATE_URL__';   // filled in by build.py, e.g. https://yourname.github.io/kick-tv/
  var BUILT_IN = '__VERSION__';        // version of the copy built into this install
  var K_CODE = 'kicktv.bundle', K_VER = 'kicktv.bundleVersion';

  function newer(a, b) {
    a = String(a).split('.'); b = String(b).split('.');
    for (var i = 0; i < 3; i++) { var x = +a[i] || 0, y = +b[i] || 0; if (x !== y) return x > y; }
    return false;
  }
  // A real bundle starts with its own version stamp and ends by marking itself started.
  function looksRight(code, v) {
    return typeof code === 'string' && code.length > 5000 &&
      code.indexOf('/*KICKTV-BUNDLE ' + v + '*/') === 0 && code.indexOf('window.KICKTV_STARTED = true;') !== -1;
  }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function forget() { try { localStorage.removeItem(K_CODE); localStorage.removeItem(K_VER); } catch (e) {} }
  function runText(code) { var s = document.createElement('script'); s.text = code; document.body.appendChild(s); }

  /* 1. Start the app */
  var savedV = get(K_VER), saved = savedV && get(K_CODE), current = BUILT_IN;
  if (saved && newer(savedV, BUILT_IN) && looksRight(saved, savedV)) {
    window.KICKTV_STARTED = false;
    runText(saved);
    if (window.KICKTV_STARTED) current = savedV;
    else {   // saved copy failed: remember not to fetch that version again, then start the built-in one
      try { localStorage.setItem('kicktv.badVersion', savedV); } catch (e) {}
      forget(); location.reload(); return;
    }
  } else {
    if (saved && !newer(savedV, BUILT_IN)) forget(); // the install itself is newer than the saved copy
    var s = document.createElement('script'); s.src = 'app.bundle.js'; document.body.appendChild(s);
  }
  window.KICKTV_VERSION = current;

  /* 2. Check for updates in the background */
  var configured = UPDATE_URL.indexOf('__') === -1 && /^https:\/\//.test(UPDATE_URL);
  function xhr(url, cb) {
    var x = new XMLHttpRequest();
    x.open('GET', url, true); x.timeout = 15000;
    x.onload = function () { cb(x.status === 200 ? x.responseText : null); };
    x.onerror = x.ontimeout = function () { cb(null); };
    x.send();
  }
  // cb(status) where status is 'none' | 'ready' | 'offline' | 'off'
  function check(cb) {
    cb = cb || function () {};
    if (!configured) return cb('off');
    xhr(UPDATE_URL + 'version.json?t=' + Date.now(), function (txt) {
      var v; try { v = JSON.parse(txt).version; } catch (e) { return cb('offline'); }
      var have = get(K_VER) && newer(get(K_VER), current) ? get(K_VER) : current;
      if (!v || !/^\d+\.\d+\.\d+$/.test(v) || !newer(v, have) || v === get('kicktv.badVersion')) return cb(have !== current ? 'ready' : 'none');
      xhr(UPDATE_URL + 'app.bundle.js?v=' + v, function (code) {
        if (!looksRight(code, v)) return cb('offline');
        try { localStorage.setItem(K_CODE, code); localStorage.setItem(K_VER, v); } catch (e) { return cb('offline'); }
        window.KICKTV_PENDING = v;
        try { document.dispatchEvent(new CustomEvent('kicktv-update', { detail: v })); } catch (e) {}
        cb('ready');
      });
    });
  }
  window.KICKTV_checkUpdate = check;
  window.KICKTV_UPDATES_ON = configured;
  setTimeout(function () { if (!document.hidden) check(); }, 8000);
})();
