/*KICKTV-BUNDLE 3.3.0*/
window.KICKTV_SITE = window.KICKTV_SITE || "https://aemp1030.github.io/kick-tv/";
(function () {
  var st = document.createElement("style"); st.textContent = "/* TV Player for Kick styles. Kept light for TV hardware: animations use only transform/opacity\n   (handled by the graphics chip), no blur, shadows on lists, or CSS filters. */\nhtml,body{margin:0;width:1920px;height:1080px;background:#0b0e0f;color:#fff;font-family:Arial,Helvetica,sans-serif;overflow:hidden}\n*{box-sizing:border-box}\n.hidden{display:none !important}\n\n/* ---- side menu: slim icons, opens with labels when focused ---- */\n#rail{position:absolute;left:0;top:0;bottom:0;width:112px;background:#0f1314;z-index:5;overflow:hidden;\n  transition:width .2s ease-out;padding:44px 0 0}\nbody.rail-open #rail{width:330px}\n#rail:after{content:\"\";position:absolute;top:0;right:0;bottom:0;width:2px;background:#1b2225}\n.brand{display:flex;align-items:center;height:56px;margin:0 0 40px 30px;white-space:nowrap}\n.logo-icon svg{width:52px;height:52px;display:block}\n.logo-text{margin-left:16px;font-size:34px;font-weight:900;color:#fff;opacity:0;transition:opacity .2s;line-height:1}\n.logo-text small{display:block;font-size:16px;font-weight:400;color:#8e989c;margin-top:4px;letter-spacing:1px}\nbody.rail-open .logo-text{opacity:1}\n.nav{position:relative;display:flex;align-items:center;height:76px;margin:0 16px 10px;padding:0 0 0 22px;border-radius:14px;\n  color:#aeb7bb;font-size:30px;white-space:nowrap;border:4px solid transparent}\n.nav svg{width:38px;height:38px;flex:none}\n.nav span{margin-left:24px;opacity:0;transition:opacity .15s}\nbody.rail-open .nav span{opacity:1}\n.nav.sel{color:#38bdf8}\n.nav.sel:before{content:\"\";position:absolute;left:-16px;top:18px;bottom:18px;width:5px;border-radius:3px;background:#38bdf8}\n.nav.focused{background:#1d2528;color:#fff}\n.nav.sel.focused{color:#38bdf8}\n\n/* ---- content ---- */\n#view{position:absolute;left:112px;top:0;right:0;bottom:0;overflow:hidden}\n#inner{position:relative;padding:40px 0 120px 64px;transition:transform .28s ease-out;will-change:transform}\n#inner.still{transition:none}\n#inner.fade{animation:fadein .2s ease-out}\n@keyframes fadein{from{opacity:0}to{opacity:1}}\nh1{font-size:48px;margin:6px 0 30px}\n.sub{font-size:24px;color:#8e989c;margin:-18px 0 26px}\n.section-title{font-size:30px;font-weight:700;color:#e9eef0;margin:0 0 12px}\n.block{padding-top:26px}\n.row-scroll{overflow:hidden;margin-left:-14px;width:1764px}\n.row-inner{position:relative;display:flex;padding:14px;width:max-content;transition:transform .28s ease-out;will-change:transform}\n.grid{display:flex;flex-wrap:wrap;padding:14px;margin-left:-14px;width:1730px}\n.empty{font-size:26px;color:#8e989c;padding:20px 0 40px}\n\n/* ---- focus ---- */\n.card,.cat,.btn,input,.hero{transition:transform .15s ease-out}\n.f.focused{border-color:#38bdf8 !important}\n.card.focused,.cat.focused{transform:scale(1.06)}\n.btn.focused,input.focused{transform:scale(1.04)}\n\n/* ---- featured ---- */\n.hero{position:relative;width:1680px;height:500px;border-radius:22px;overflow:hidden;border:5px solid transparent;background:#151b1d}\n.hero-bg{position:absolute;top:0;right:0;bottom:0;left:0;background:center/cover no-repeat;transition:opacity .4s}\n.hero.previewing{background:transparent}\n.hero.previewing .hero-bg{opacity:0}\n.hero .shade{position:absolute;top:0;right:0;bottom:0;left:0;background:linear-gradient(90deg,rgba(11,14,15,.95) 0,rgba(11,14,15,.6) 40%,rgba(11,14,15,0) 70%)}\n.hero-txt{position:absolute;left:56px;bottom:52px;width:900px}\n.tag{display:inline-block;background:#38bdf8;color:#000;font-weight:900;font-size:20px;padding:6px 12px;border-radius:6px;margin-bottom:18px}\n.hn{display:flex;align-items:center;font-size:56px;font-weight:900;margin-bottom:12px}\n.hn .av{width:64px;height:64px}\n.ht{font-size:28px;color:#e6ecef;margin-bottom:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.hm{font-size:24px;color:#b9c2c6}\n.watch{display:inline-block;margin-top:22px;background:#38bdf8;color:#000;font-weight:900;font-size:26px;padding:12px 28px;border-radius:10px}\n#preview{position:absolute;left:0;top:0;width:10px;height:10px;overflow:hidden;opacity:0;transition:opacity .4s;background:#000}\n/* while a tile previews, its picture steps aside so the video (behind the page) shows through; badges stay on top */\n.thumb.previewing{background-image:none !important;background-color:transparent}\n#preview.show{opacity:1}\n#preview video{width:100%;height:100%;object-fit:cover}\n#view{background:transparent;transition:opacity .2s}\nbody.rail-open #view,body.rail-open #preview.show{opacity:.35}\n#view:before{content:\"\";position:absolute;left:0;right:0;top:0;height:70px;z-index:3;background:linear-gradient(#0b0e0f 20%,rgba(11,14,15,0))}\n\n/* ---- stream card ---- */\n.card{width:392px;flex:none;border:4px solid transparent;border-radius:14px}\n.thumb{position:relative;width:384px;height:216px;border-radius:10px;background:#1a2124 center/cover no-repeat;overflow:hidden}\n.thumb.off:after{content:\"\";position:absolute;top:0;right:0;bottom:0;left:0;background:rgba(11,14,15,.55)}\n.thumb.more{display:flex;align-items:center;justify-content:center;font-size:28px}\n.badge-live{position:absolute;top:10px;left:10px;background:#e91916;font-size:18px;font-weight:700;padding:3px 9px;border-radius:5px;z-index:1}\n.badge-vc{position:absolute;bottom:10px;left:10px;background:rgba(0,0,0,.75);font-size:18px;padding:3px 9px;border-radius:5px}\n.badge-off{position:absolute;top:10px;left:10px;background:rgba(0,0,0,.75);font-size:18px;padding:3px 9px;border-radius:5px;color:#c9d1d5;z-index:1}\n.meta{display:flex;padding:12px 6px 6px}\n.av{width:46px;height:46px;border-radius:50%;background:#2a3337 center/cover no-repeat;flex:none}\n.av.big{width:84px;height:84px}\n.txt{min-width:0;flex:1}\n.t1{font-size:22px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.t2{font-size:20px;color:#b9c2c6;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.t3{font-size:18px;color:#38bdf8;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* ---- category card ---- */\n.cat{width:212px;flex:none;border:4px solid transparent;border-radius:14px}\n.art{width:204px;height:272px;border-radius:10px;background:#1a2124 center/cover no-repeat;display:flex;align-items:flex-end;padding:10px;font-size:22px;font-weight:700}\n.art.more{align-items:center;justify-content:center;font-size:28px}\n.cat .t1{padding:8px 4px 0}\n.cat .t2{padding:0 4px}\n\n/* ---- loading placeholders (opacity pulse only: cheap for the TV) ---- */\n.sk{flex:none;border-radius:12px}\n.sk div{width:100%;height:100%;border-radius:12px;background:#1a2124;animation:pulse 1.2s ease-in-out infinite alternate}\n.sk-card{width:392px;height:300px}\n.sk-cat{width:212px;height:330px}\n.hero.sk{border:0}\n@keyframes pulse{from{opacity:.45}to{opacity:1}}\n\n/* ---- buttons and inputs ---- */\n.btn,input{font-size:28px;padding:16px 28px;border-radius:12px;border:4px solid transparent;background:#1a2124;color:#fff;font-family:inherit;outline:none}\n.btn{display:inline-block;white-space:nowrap}\n.btn.primary{background:#38bdf8;color:#000;font-weight:700}\ninput{width:760px}\n.line{display:flex;align-items:center;margin-bottom:22px;padding:6px 0}\n.status{font-size:24px;color:#8e989c}\n.help{font-size:24px;line-height:40px;color:#c9d1d5;margin-top:30px}\n.help b{color:#38bdf8}\n\n/* ---- player ---- */\n#player{position:fixed;top:0;right:0;bottom:0;left:0;background:#000}\n#video{position:absolute;left:0;top:0;width:1920px;height:1080px;background:#000}\n.spinner{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-size:40px}\n.bar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;padding:70px 60px 46px;\n  background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.92));opacity:0;transition:opacity .25s}\n.bar.show{opacity:1}\n.bar-txt{flex:1;min-width:0}\n.bar-name{font-size:38px;font-weight:900}\n.bar-title{font-size:26px;color:#e6ecef;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.bar-meta{font-size:22px;color:#38bdf8;margin-top:6px}\n.bar-keys{position:absolute;right:60px;top:22px;font-size:19px;color:#9aa3a8}\n\n.toast{position:fixed;left:50%;bottom:60px;transform:translate(-50%,30px);background:#1d2427;border:2px solid #38bdf8;color:#fff;font-size:26px;\n  padding:16px 30px;border-radius:12px;max-width:1400px;z-index:10;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none}\n.toast.show{opacity:1;transform:translate(-50%,0)}\n/* while watching, messages appear at the top so they don't cover the channel info */\n#player:not(.hidden) ~ .toast{top:40px;bottom:auto;transform:translate(-50%,-30px)}\n#player:not(.hidden) ~ .toast.show{transform:translate(-50%,0)}\n\n/* player settings menu */\n.pmenu{position:absolute;left:60px;bottom:230px;width:620px;background:rgba(17,21,23,.96);border:2px solid #263034;border-radius:18px;padding:14px 0;\n  opacity:0;transform:translateY(20px);transition:opacity .2s,transform .2s;pointer-events:none;z-index:4}\n.pmenu.show{opacity:1;transform:none}\n.pm-title{font-size:24px;color:#9aa3a8;padding:8px 28px 14px}\n.pm-row{display:flex;align-items:center;font-size:30px;padding:16px 28px;margin:0 10px;border-radius:12px;border:3px solid transparent}\n.pm-row.sel{background:#1f282b;border-color:#38bdf8}\n.pm-check{width:40px;color:#38bdf8;font-weight:700}\n.pm-label{flex:1}\n.pm-value{color:#9aa3a8;font-size:26px}\n\n/* AVPlay draws the video on a layer behind the page: while it plays, the player screen is see-through */\n#avplayer{position:absolute;left:0;top:0;width:1920px;height:1080px}\nhtml.av-on,html.av-on body,html.av-on #player{background:transparent}\nhtml.av-on #video{display:none}\n\n/* Older TV web engines (Samsung TVs from before ~2022) ignore the newer CSS shortcuts for full-size layers\n   and flex spacing, so layers use top/right/bottom/left and spacing uses margins. */\n.row-inner>*{margin-right:28px}\n.grid>*{margin:0 28px 28px 0}\n.hn .av{margin-right:18px}\n.meta .av{margin-right:12px}\n.line>*{margin-right:20px}\n#barAv{margin-right:26px}\n\n/* chat layouts: side by side (video shrinks) or over the video */\n#player.mode-side #video{width:1440px;height:810px;top:135px}\n#player.mode-side .spinner{left:720px}\n#player.mode-side .bar,#player.mode-overlay .bar{right:480px}\n.chat{position:absolute;right:0;top:0;bottom:0;width:480px;background:#111517;border-left:2px solid #1d2427;display:flex;flex-direction:column;\n  transform:translateX(480px);transition:transform .25s ease-out}\n#player.mode-side .chat,#player.mode-overlay .chat{transform:none}\n#player.mode-overlay .chat{background:rgba(0,0,0,.45);border-left:0}\n#player.mode-overlay .chat-head{border-bottom:0;color:#e6ecef}\n#player.mode-overlay .msg{text-shadow:0 0 3px #000,0 0 3px #000}\n.chat-head{font-size:26px;font-weight:700;padding:26px 24px;border-bottom:2px solid #1d2427}\n.chatlog{flex:1;overflow:hidden;padding:12px 24px;display:flex;flex-direction:column;justify-content:flex-end}\n.msg{font-size:22px;line-height:32px;margin:3px 0;word-wrap:break-word}\n.msg b{margin-right:6px}\n.msg.sys{color:#9aa3a8;font-style:italic}\n.msg img{height:30px;vertical-align:middle}\n"; document.head.appendChild(st);
  document.getElementById("root").innerHTML = "<div id=\"app\">\n  <div id=\"preview\"><video id=\"pvideo\" muted playsinline></video></div>\n  <main id=\"view\"><div id=\"inner\"></div></main>\n  <nav id=\"rail\">\n    <div class=\"brand\"><span class=\"logo-icon\"><svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\"><path d=\"M17 5l7 7 7-7\" stroke=\"#38bdf8\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"5.5\" y=\"14.5\" width=\"37\" height=\"26\" rx=\"7\" stroke=\"#38bdf8\" stroke-width=\"3.5\"/><path d=\"M20 21v13l11-6.5z\" fill=\"#38bdf8\"/></svg></span><span class=\"logo-text\">TV Player<small>for Kick \u00b7 unofficial</small></span></div>\n    <div class=\"nav f\" data-act=\"nav\" data-view=\"home\" data-key=\"nav:home\">\n      <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M3 11 12 3l9 8v10h-6v-6H9v6H3z\"/></svg><span>Home</span></div>\n    <div class=\"nav f\" data-act=\"nav\" data-view=\"following\" data-key=\"nav:following\">\n      <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M12 21 4 13a5 5 0 0 1 8-6 5 5 0 0 1 8 6z\"/></svg><span>Following</span></div>\n    <div class=\"nav f\" data-act=\"nav\" data-view=\"browse\" data-key=\"nav:browse\">\n      <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z\"/></svg><span>Browse</span></div>\n    <div class=\"nav f\" data-act=\"nav\" data-view=\"search\" data-key=\"nav:search\">\n      <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5 9.5 2-2 4.5 4.5-2 2z\"/></svg><span>Search</span></div>\n    <div class=\"nav f\" data-act=\"nav\" data-view=\"account\" data-key=\"nav:account\">\n      <svg viewBox=\"0 0 24 24\"><path fill=\"currentColor\" d=\"M12 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM3 21c1-5 5-7 9-7s8 2 9 7z\"/></svg><span>Account</span></div>\n  </nav>\n</div>\n\n<div id=\"player\" class=\"hidden\">\n  <object id=\"avplayer\" type=\"application/avplayer\"></object>\n  <video id=\"video\" autoplay playsinline></video>\n  <div id=\"spinner\" class=\"spinner hidden\">Loading\u2026</div>\n  <div id=\"bar\" class=\"bar\">\n    <div id=\"barAv\" class=\"av big\"></div>\n    <div class=\"bar-txt\">\n      <div id=\"barName\" class=\"bar-name\"></div>\n      <div id=\"barTitle\" class=\"bar-title\"></div>\n      <div id=\"barMeta\" class=\"bar-meta\"></div>\n    </div>\n    <div class=\"bar-keys\">OK settings &nbsp;\u00b7&nbsp; \u25c4 \u25ba layout &nbsp;\u00b7&nbsp; CH+/CH\u2212 channel &nbsp;\u00b7&nbsp; Green save &nbsp;\u00b7&nbsp; Back exit</div>\n  </div>\n  <div id=\"pmenu\" class=\"pmenu\"></div>\n  <aside id=\"chat\" class=\"chat\">\n    <div class=\"chat-head\">Stream chat</div>\n    <div id=\"chatlog\" class=\"chatlog\"></div>\n  </aside>\n</div>\n\n<div id=\"toast\" class=\"toast\"></div>\n";
  window.KICKTV_BUNDLE_VERSION = "3.3.0";
})();
/* TV Player for Kick — unofficial personal-use Kick app for Samsung Tizen TVs.
   Slim side menu that opens on focus, sliding rows, live preview on the featured stream,
   categories, search, and a full-screen player with optional live chat. Uses Kick's public (unofficial)
   web endpoints; if a stream can't be read or played, it falls back to opening kick.com. */
(function () {
  'use strict';
  var KEY = { LEFT: 37, UP: 38, RIGHT: 39, DOWN: 40, ENTER: 13, BACK: 10009, ESC: 27, RED: 403, GREEN: 404,
    PLAYPAUSE: 10252, PLAY: 415, PAUSE: 19, STOP: 413, CH_UP: 427, CH_DOWN: 428, DONE: 65376, CANCEL: 65385 };
  var API = 'https://kick.com';
  var ST = { fav: 'kicktv.favorites', hidden: 'kicktv.hidden' };
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- saved channels ---------- */
  var STARTERS = [];   // new installs start empty: no real streamers shown as defaults
  var DROPPED = ['xqc', 'adinross']; // removed at your request; also kept out of follows imports
  var favs = loadList(ST.fav, STARTERS);
  try {
    if (!localStorage.getItem('kicktv.starters.v2')) {
      var hid = loadList(ST.hidden);
      DROPPED.forEach(function (s) { var i = favs.indexOf(s); if (i !== -1) favs.splice(i, 1); if (hid.indexOf(s) === -1) hid.push(s); });
      STARTERS.slice().reverse().forEach(function (s) { if (favs.indexOf(s) === -1) favs.unshift(s); var j = hid.indexOf(s); if (j !== -1) hid.splice(j, 1); });
      saveList(ST.fav, favs); saveList(ST.hidden, hid);
      localStorage.setItem('kicktv.starters.v2', '1');
    }
  } catch (e) {}

  var info = {};            // slug -> channel item (from the channel API)
  var lists = {};           // list id -> items shown on screen (used by OK and channel switching)
  var cache = {};           // featured, popular, topcats
  var view = 'home', stack = [], focused = null, lastContent = null, searchQ = '', acctText = '';
  var browse = { page: 1, items: [], done: false, busy: false };
  var catView = { slug: '', name: '', page: 1, items: [], done: false, busy: false };
  var touched = false, wantContent = false;
  var rowTx = {}, rowIdx = {}, viewTy = 0;   // row slide positions, remembered card per row, page offset
  var LAYOUTS = ['full', 'side', 'overlay'];
  var LAYOUT_NAMES = { full: 'Full screen', side: 'Video + chat side by side', overlay: 'Full screen with chat over the video' };
  var pl = { on: false, list: [], idx: -1, item: null, ws: null, barT: 0,
    layout: (function () { try { var l = localStorage.getItem('kicktv.layout'); return LAYOUTS.indexOf(l) !== -1 ? l : 'full'; } catch (e) { return 'full'; } })() };
  var pv = { timer: 0, on: false };          // featured live preview
  function previewOn() { try { return localStorage.getItem('kicktv.preview') !== '0'; } catch (e) { return true; } }

  try {
    if (window.tizen && tizen.tvinputdevice) {
      ['ColorF0Red', 'ColorF1Green', 'MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'ChannelUp', 'ChannelDown'].forEach(function (k) {
        try { tizen.tvinputdevice.registerKey(k); } catch (e) {}
      });
    }
  } catch (e) {}

  /* ---------- small helpers ---------- */
  function loadList(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); if (v && v.length) return v; } catch (e) {} return d ? d.slice() : []; }
  function saveList(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function cssUrl(u) { return u ? "url('" + String(u).replace(/['"()\\\s]/g, encodeURIComponent) + "')" : 'none'; }
  function fmt(n) { n = +n || 0; return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? (n / 1e3).toFixed(1) + 'K' : String(n); }
  function clean(s) { return String(s || '').trim().toLowerCase().replace(/^https?:\/\/(www\.)?kick\.com\//, '').replace(/[^a-z0-9_\-]/g, ''); }
  var toastT = 0;
  function toast(t) { var el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('show'); }, 3500); }

  // Every internet request goes through here: calls back exactly once with (error, text, status).
  function request(o, cb) {
    var x = new XMLHttpRequest(), done = false;
    var fin = function (err, txt) { if (!done) { done = true; cb(err, txt, x.status); } };
    x.open(o.method || 'GET', o.url, true);
    for (var h in (o.headers || {})) x.setRequestHeader(h, o.headers[h]);
    if (o.creds) x.withCredentials = true;
    x.timeout = o.timeout || 10000;
    x.onload = function () { fin(x.status === 200 ? null : new Error('HTTP ' + x.status), x.responseText); };
    x.onerror = function () { fin(new Error('network')); };
    x.ontimeout = function () { fin(new Error('timeout')); };
    x.send(o.body || null);
  }
  function get(path, cb, creds) {
    request({ url: API + path, headers: { Accept: 'application/json' }, creds: creds, timeout: 12000 }, function (err, txt, status) {
      if (err) { err.status = status; return cb(err); }
      var d; try { d = JSON.parse(txt); } catch (er) { return cb(new Error('bad reply')); }
      cb(null, d);
    });
  }

  /* ---------- turn Kick's replies into one item shape ---------- */
  function firstCat(o) { var c = o && o.categories; return (c && c[0]) || {}; }
  function thumbOf(t) { return t ? (t.src || t.url || '') : ''; }
  function fromLivestream(ls) { // /stream/livestreams and /stream/featured-livestreams
    var ch = ls.channel || {}, u = ch.user || {};
    return { slug: ch.slug, name: u.username || ch.slug, title: ls.session_title || '', viewers: ls.viewer_count || ls.viewers || 0,
      thumb: thumbOf(ls.thumbnail), live: true, url: ch.playback_url || '', category: firstCat(ls).name || '',
      avatar: u.profilepic || u.profile_pic || '' };
  }
  function fromChannel(d, slug) { // /api/v2/channels/{slug}
    var ls = d.livestream || null, u = d.user || {};
    return { slug: d.slug || slug, name: u.username || slug, live: !!(ls && (ls.is_live === undefined || ls.is_live)),
      title: ls ? ls.session_title || '' : '', viewers: ls ? ls.viewer_count || ls.viewers || 0 : 0,
      thumb: (ls && thumbOf(ls.thumbnail)) || (ls && d.id ? 'https://web.kick.com/api/v1/channels/' + d.id + '/thumbnail.jpeg?height=720' : '') ||
        (d.banner_image && d.banner_image.url) || '',
      url: d.playback_url || (ls && ls.playback_url) || '', category: ls ? firstCat(ls).name || '' : '',
      avatar: u.profile_pic || u.profilepic || '', chatroomId: d.chatroom && d.chatroom.id, channelId: d.id };
  }
  function fromSearch(c) { // /api/search channels
    var u = c.user || {};
    return { slug: c.slug, name: u.username || c.slug, live: !!(c.isLive || c.is_live), title: '', viewers: 0,
      thumb: '', url: c.playback_url || '', category: '', avatar: u.profile_pic || u.profilePic || u.profilepic || '' };
  }

  function fetchChannel(slug, cb) {
    get('/api/v2/channels/' + encodeURIComponent(slug), function (err, d) {
      if (err) { info[slug] = info[slug] || { slug: slug, name: slug, err: true }; return cb && cb(err); }
      info[slug] = fromChannel(d, slug); if (cb) cb(null, info[slug]);
    });
  }
  function livestreams(q, cb) {
    get('/stream/livestreams/en?limit=24&sort=desc&' + q, function (err, d) {
      if (err) return cb(err);
      cb(null, ((d && d.data) || []).map(fromLivestream).filter(function (i) { return i.slug; }), d && !d.next_page_url);
    });
  }

  /* ---------- templates ---------- */
  function small(u) { return u ? u.replace('height=720', 'height=360') : u; } // half-size card thumbnails: less memory
  function streamCard(listId, i, it, ri) {
    var live = it.live, thumb = small(it.thumb || '');
    var status = it.err ? 'Open on kick.com' : live ? (it.category || 'Live') : it.checking ? 'Checking…' : 'Offline';
    return '<div class="card f" data-act="play" data-list="' + listId + '" data-i="' + i + '"' + (ri != null ? ' data-ri="' + ri + '"' : '') +
      ' data-slug="' + esc(it.slug) + '" data-key="' + listId + ':' + esc(it.slug) + '">' +
      '<div class="thumb' + (live ? '' : ' off') + '"' + lazy(thumb || it.avatar) + '>' +
      (live ? '<span class="badge-live">LIVE</span>' + (it.viewers ? '<span class="badge-vc">' + fmt(it.viewers) + ' viewers</span>' : '') :
        it.checking ? '' : '<span class="badge-off">Offline</span>') +
      '</div><div class="meta"><div class="av"' + lazy(it.avatar) + '></div><div class="txt">' +
      '<div class="t1">' + esc(live && it.title ? it.title : it.name) + '</div>' +
      '<div class="t2">' + esc(it.name) + '</div><div class="t3">' + esc(status) + '</div></div></div></div>';
  }
  function catCard(c, ri) {
    var art = c.banner ? (c.banner.src || c.banner.url) : '';
    return '<div class="cat f" data-act="cat" data-slug-cat="' + esc(c.slug) + '" data-name="' + esc(c.name) + '"' + (ri != null ? ' data-ri="' + ri + '"' : '') +
      ' data-key="cat:' + esc(c.slug) + '"><div class="art"' + lazy(art) + '>' + (art ? '' : esc(c.name)) + '</div>' +
      '<div class="t1">' + esc(c.name) + '</div><div class="t2">' + fmt(c.viewers) + ' viewers</div></div>';
  }
  /* Pictures load only when their card is on or near the screen: less download and less
     picture memory on the TV. Falls back to loading everything if the TV lacks IntersectionObserver. */
  function lazy(u) { return u ? ' data-bg="' + esc(u) + '"' : ''; }
  var lazyIO = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target; lazyIO.unobserve(el);
      el.style.backgroundImage = cssUrl(el.getAttribute('data-bg')); el.removeAttribute('data-bg');
    });
  }, { root: null, rootMargin: '300px 500px 300px 500px' }) : null;
  function hydrate(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-bg]'), function (el) {
      if (lazyIO) lazyIO.observe(el);
      else { el.style.backgroundImage = cssUrl(el.getAttribute('data-bg')); el.removeAttribute('data-bg'); }
    });
  }
  function skeletons(n, cls) { var s = ''; for (var i = 0; i < n; i++) s += '<div class="sk ' + cls + '"><div></div></div>'; return s; }
  function rowBlock(title, rowId, cardsHtml) {
    var tx = rowTx[rowId] || 0;
    return '<section class="block row" data-row="' + rowId + '"><div class="section-title">' + esc(title) + '</div>' +
      '<div class="row-scroll"><div class="row-inner" data-row="' + rowId + '" data-tx="' + tx + '" style="transform:translateX(' + tx + 'px)">' +
      cardsHtml + '</div></div></section>';
  }
  function streamRow(title, listId, items, emptyText) {
    lists[listId] = items || [];
    var html = !items ? skeletons(5, 'sk-card') : !items.length ? '<div class="empty">' + esc(emptyText || 'Nothing here right now.') + '</div>' :
      items.map(function (it, i) { return streamCard(listId, i, it, i); }).join('');
    return rowBlock(title, listId, html);
  }

  /* ---------- views ---------- */
  function favItems() { return favs.map(function (s) { return info[s] || { slug: s, name: s, live: false, checking: true }; }); }
  function allChecked() { return favs.every(function (s) { return info[s]; }); }

  function renderHome() {
    var feat = cache.featured, hero = feat && feat[0];
    lists.hero = hero ? [hero] : [];
    var h;
    if (hero) {
      h = '<section class="block"><div class="hero f" data-act="play" data-list="hero" data-i="0" data-key="hero" data-slug="' + esc(hero.slug) + '">' +
        '<div class="hero-bg" style="background-image:' + cssUrl(hero.thumb) + '"></div><div class="shade"></div>' +
        '<div class="hero-txt"><span class="tag">FEATURED · LIVE</span>' +
        '<div class="hn"><span class="av" style="background-image:' + cssUrl(hero.avatar) + '"></span>' + esc(hero.name) + '</div>' +
        '<div class="ht">' + esc(hero.title) + '</div>' +
        '<div class="hm">' + fmt(hero.viewers) + ' viewers' + (hero.category ? ' · ' + esc(hero.category) : '') + '</div>' +
        '<div class="watch">▶ Watch now</div></div></div></section>';
    } else {
      h = '<section class="block"><div class="hero sk"><div></div></div></section>';
    }
    if (favs.length) {
      var lf = favItems().filter(function (i) { return i.live; }).sort(function (a, b) { return b.viewers - a.viewers; });
      h += streamRow('Live channels you follow', 'livefav', allChecked() || lf.length ? lf : null, 'None of your channels are live right now.');
    }
    h += streamRow('Featured on Kick', 'featured', feat ? feat.slice(1) : null);
    h += streamRow('Popular live now', 'popular', cache.popular || null);
    var cats = cache.topcats;
    h += rowBlock('Top categories', 'topcats', !cats ? skeletons(7, 'sk-cat') : cats.map(function (c, i) { return catCard(c, i); }).join(''));
    return h;
  }

  function renderFollowing() {
    var items = favItems().slice().sort(function (a, b) { return (b.live - a.live) || (b.viewers - a.viewers); });
    lists.following = items;
    return '<h1>Your channels</h1><div class="sub">Live first · Red removes a channel</div>' +
      '<div class="grid">' + (items.length ? items.map(function (it, i) { return streamCard('following', i, it); }).join('') :
        '<div class="empty">No channels yet. Add one below, or sign in and import your follows from Account.</div>') + '</div>' +
      '<div class="section-title">Add a channel</div>' +
      '<div class="line"><input id="addInput" class="f" data-act="input" data-key="addInput" type="text" aria-label="Add a channel: name or kick.com link" placeholder="Channel name or kick.com link" autocomplete="off">' +
      '<div class="btn f primary" data-act="add" data-key="addBtn">Add</div></div>';
  }

  function renderBrowse() {
    return '<h1>Browse</h1><div class="sub">Categories by viewers</div><div class="grid">' +
      (browse.items.length ? browse.items.map(function (c) { return catCard(c); }).join('') : skeletons(14, 'sk-cat')) +
      (browse.items.length && !browse.done ? '<div class="cat f" data-act="morecats" data-key="morecats"><div class="art more">More…</div></div>' : '') +
      '</div>';
  }
  function loadBrowse() {
    if (browse.busy || browse.done) return;
    browse.busy = true;
    get('/api/v1/subcategories?limit=32&page=' + browse.page, function (err, d) {
      browse.busy = false;
      if (err) { toast('Could not load categories (' + err.message + ').'); browse.done = true; }
      else { browse.items = browse.items.concat((d && d.data) || []); browse.done = !(d && d.next_page_url); browse.page++; }
      if (view === 'browse' && !pl.on) paint();
    });
  }

  function renderCategory() {
    lists.cat = catView.items;
    return '<h1>' + esc(catView.name) + '</h1><div class="sub">Live now · Back to return</div><div class="grid">' +
      (catView.items.length ? catView.items.map(function (it, i) { return streamCard('cat', i, it); }).join('') :
        catView.done ? '<div class="empty">No one is live in this category right now.</div>' : skeletons(8, 'sk-card')) +
      (catView.items.length && !catView.done ? '<div class="card f" data-act="morestreams" data-key="morestreams"><div class="thumb more">More…</div></div>' : '') +
      '</div>';
  }
  function loadCategory() {
    var slug = catView.slug;
    if (catView.busy || catView.done) return;
    catView.busy = true;
    livestreams('page=' + catView.page + '&subcategory=' + encodeURIComponent(slug), function (err, items, last) {
      if (slug !== catView.slug) return;
      catView.busy = false;
      if (err) { toast('Could not load streams (' + err.message + ').'); catView.done = true; }
      else { catView.items = catView.items.concat(items); catView.done = last || !items.length; catView.page++; }
      if (view === 'category' && !pl.on) paint();
    });
  }

  function renderSearch() {
    var res = lists.search;
    return '<h1>Search</h1><div class="line">' +
      '<input id="searchInput" class="f" data-act="input" data-key="searchInput" type="text" aria-label="Search channels" placeholder="Search channels" autocomplete="off" value="' + esc(searchQ) + '">' +
      '<div class="btn f primary" data-act="search" data-key="searchBtn">Search</div></div>' +
      '<div class="grid">' + (res === undefined ? '<div class="empty">Type a channel name and press OK.</div>' : res === null ? skeletons(8, 'sk-card') :
        !res.length ? '<div class="empty">No channels found.</div>' : res.map(function (it, i) { return streamCard('search', i, it); }).join('')) + '</div>';
  }
  function doSearch() {
    var inp = $('searchInput'); searchQ = inp ? inp.value.trim() : searchQ;
    if (!searchQ) { toast('Type something to search for.'); return; }
    lists.search = null; paint();
    get('/api/search?searched_word=' + encodeURIComponent(searchQ), function (err, d) {
      if (err) { toast('Search failed (' + err.message + ').'); lists.search = []; }
      else lists.search = ((d && d.channels) || []).map(fromSearch).filter(function (i) { return i.slug; })
        .sort(function (a, b) { return b.live - a.live; });
      if (view === 'search' && !pl.on) paint();
      (lists.search || []).forEach(function (it, i) {
        if (!it.live || i > 11) return;
        fetchChannel(it.slug, function (e, ch) { if (!e && lists.search && lists.search[i] === it) { lists.search[i] = ch; if (view === 'search' && !pl.on) paint(); } });
      });
    });
  }

  function renderAccount() {
    return '<h1>Account</h1><div class="sub">Sign in with Kick\'s own page. This app never sees your password.</div>' +
      '<div class="line"><div class="btn f primary" data-act="signin" data-key="signin">Sign in on kick.com</div>' +
      '<div class="btn f" data-act="import" data-key="import">Import my follows</div><div class="status" id="acct">' + esc(acctText) + '</div></div>' +
      '<div class="line"><div class="btn f" data-act="preview" data-key="preview">Live previews: ' + (previewOn() ? 'On' : 'Off') + '</div>' +
      '<div class="btn f" data-act="web" data-key="web">Open kick.com</div></div>' +
      '<div class="line"><div class="btn f" data-act="update" data-key="update">Check for updates</div>' +
      '<div class="status" id="upd">' + esc(updText()) + '</div></div>' +
      '<div class="help"><b>After signing in:</b> press Home, then open TV Player for Kick again. Your follows are added automatically.<br>' +
      '<b>Remote:</b> arrows move · OK select · Back return · Green saves a channel · Red removes one<br>' +
      '<b>While watching:</b> OK opens settings (quality, layout, latency) · Left/Right change the layout (chat on/off) · Play/Pause pauses, again returns to live · CH+/CH− change channel</div>';
  }

  /* ---------- updates (handled by the loader installed on the TV) ---------- */
  function updText() {
    var v = window.KICKTV_VERSION || window.KICKTV_BUNDLE_VERSION || '';
    if (window.KICKTV_PENDING) return 'Version ' + v + ' · version ' + window.KICKTV_PENDING + ' downloaded, used next time you open TV Player for Kick';
    return 'Version ' + v + (window.KICKTV_UPDATES_ON ? ' · updates on' : ' · automatic updates not set up');
  }
  function checkUpdates() {
    if (!window.KICKTV_checkUpdate) { toast('This copy of the app can\'t update itself.'); return; }
    toast('Checking for updates…');
    window.KICKTV_checkUpdate(function (st) {
      toast(st === 'ready' ? 'Update downloaded. Close and reopen the app to use it.' : st === 'none' ? 'You have the latest version.' :
        st === 'off' ? 'Automatic updates are not set up in this install.' : 'Could not reach the update site. Try again later.');
      if (view === 'account' && !pl.on) paint();
    });
  }
  document.addEventListener('kicktv-update', function (e) {
    toast('Version ' + e.detail + ' downloaded. It will be used the next time you open the app.');
    if (view === 'account' && !pl.on) paint();
  });

  var renderers = { home: renderHome, following: renderFollowing, browse: renderBrowse, category: renderCategory, search: renderSearch, account: renderAccount };

  // Data arrives in bursts; group repaints so the TV redraws once instead of many times.
  var paintT = 0;
  function paint() { if (!paintT) paintT = setTimeout(paintNow, 80); }
  function paintNow() {
    clearTimeout(paintT); paintT = 0;
    var key = focused && focused.getAttribute('data-key');
    var inRail = focused && $('rail').contains(focused);
    var inner = $('inner');
    if (lazyIO) lazyIO.disconnect();
    stopPreview();
    inner.innerHTML = renderers[view]();
    hydrate(inner);
    setTy(viewTy, true);
    Array.prototype.forEach.call(document.querySelectorAll('#rail .nav'), function (n) {
      var nv = n.getAttribute('data-view'); n.classList.toggle('sel', nv === view || (view === 'category' && nv === 'browse'));
    });
    if (!touched && view === 'home' && !pl.on) { var hero = inner.querySelector('.hero.f'); if (hero) { setFocus(hero, true); return; } }
    if (inRail && !wantContent) { if (lastContent && !document.body.contains(lastContent)) lastContent = null; return; }
    var el = !wantContent && key && inner.querySelector('[data-key="' + key.replace(/"/g, '\\"') + '"]');
    if (el) { setFocus(el, true); return; }
    if (wantContent || (focused && !document.body.contains(focused))) {
      var first = firstIn(inner);
      if (first) { wantContent = false; setFocus(first, true); } else { wantContent = true; }
    }
  }
  function go(v, push) {
    if (push) stack.push({ view: view, key: focused && focused.getAttribute('data-key'), rowTx: rowTx, rowIdx: rowIdx, ty: viewTy });
    else stack = [];
    stopPreview();
    view = v; rowTx = {}; rowIdx = {}; viewTy = 0;
    var inner = $('inner'); inner.classList.remove('fade'); void inner.offsetWidth; inner.classList.add('fade');
    paintNow();
    if (v === 'browse' && !browse.items.length) loadBrowse();
  }
  function railItem(v) { return document.querySelector('#rail .nav[data-view="' + (v === 'category' ? 'browse' : v) + '"]'); }
  function firstIn(root) { return root.querySelector('.f'); }

  /* ---------- motion: rows slide, page glides ---------- */
  var VIEW_W = 1920 - 112 - 72;   // visible content width
  function setTy(ty, instant) {
    viewTy = ty; var inner = $('inner');
    if (instant) inner.classList.add('still');
    inner.style.transform = 'translateY(' + ty + 'px)';
    if (instant) { void inner.offsetWidth; inner.classList.remove('still'); }
  }
  function vpos(el) { // layout position inside #inner, ignoring in-flight animations
    var x = 0, y = 0, e = el, inner = $('inner');
    while (e && e !== inner) {
      x += e.offsetLeft; y += e.offsetTop;
      if (e.classList && e.classList.contains('row-inner')) x += +(e.getAttribute('data-tx') || 0);
      e = e.offsetParent;
    }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  function slideRow(el) {
    var rinner = el.parentNode;
    if (!rinner || !rinner.classList || !rinner.classList.contains('row-inner')) return;
    var id = rinner.getAttribute('data-row'), max = Math.max(0, rinner.offsetWidth - VIEW_W + 40);
    var tx = -Math.min(Math.max(0, el.offsetLeft - 14), max);
    rowTx[id] = tx; rowIdx[id] = +el.getAttribute('data-ri') || 0;
    rinner.setAttribute('data-tx', tx); rinner.style.transform = 'translateX(' + tx + 'px)';
  }
  function glide(el) {
    var inner = $('inner'), maxUp = -Math.max(0, inner.offsetHeight - 1080 + 60), ty;
    if (view === 'home') {
      var block = el.closest ? el.closest('.block') : null;
      ty = block ? -(block.offsetTop - 40) : viewTy; // first block sits at the top (no offset)
    } else {
      var p = vpos(el); ty = viewTy;
      if (p.y + ty < 150) ty = 150 - p.y;
      if (p.y + p.h + ty > 1030) ty = 1030 - p.y - p.h;
    }
    setTy(Math.max(maxUp, Math.min(0, ty)));
  }

  /* ---------- focus ---------- */
  function setFocus(el, quiet) {
    if (!el) return;
    if (focused && focused !== el) focused.classList.remove('focused');
    focused = el; el.classList.add('focused');
    if (document.activeElement && document.activeElement !== el && document.activeElement.blur) document.activeElement.blur();
    var inRail = $('rail').contains(el);
    document.body.classList.toggle('rail-open', inRail);
    if (inRail) { stopPreview(); return; }
    lastContent = el;
    slideRow(el); glide(el);
    schedulePreview(el);
  }
  function contentFocusables() {
    return Array.prototype.filter.call($('inner').querySelectorAll('.f'), function (el) { return el.offsetParent !== null; });
  }
  function moveRail(dir) {
    var items = Array.prototype.slice.call(document.querySelectorAll('#rail .nav')), i = items.indexOf(focused);
    if (dir === 'up' && i > 0) setFocus(items[i - 1]);
    else if (dir === 'down' && i < items.length - 1) setFocus(items[i + 1]);
    else if (dir === 'right') { var back = lastContent && document.body.contains(lastContent) ? lastContent : firstIn($('inner')); if (back) setFocus(back); }
  }
  function move(dir) {
    wantContent = false;
    if (!focused || !document.body.contains(focused)) { setFocus(firstIn($('inner')) || railItem(view)); return; }
    if ($('rail').contains(focused)) return moveRail(dir);

    // Inside a sliding row: left/right step through the row; up/down jump between rows, landing where you were.
    var rinner = focused.parentNode && focused.parentNode.classList.contains('row-inner') ? focused.parentNode : null;
    if (rinner && (dir === 'left' || dir === 'right')) {
      var sib = dir === 'left' ? focused.previousElementSibling : focused.nextElementSibling;
      while (sib && !sib.classList.contains('f')) sib = dir === 'left' ? sib.previousElementSibling : sib.nextElementSibling;
      if (sib) return setFocus(sib);
      if (dir === 'left') return setFocus(railItem(view));
      return;
    }
    if (view === 'home' && (dir === 'up' || dir === 'down')) {
      var blocks = Array.prototype.filter.call($('inner').querySelectorAll('.block'), function (b) { return b.querySelector('.f'); });
      var cur = focused.closest('.block'), bi = blocks.indexOf(cur), nb = blocks[bi + (dir === 'down' ? 1 : -1)];
      if (!nb) return;
      var r = nb.querySelector('.row-inner');
      if (!r) return setFocus(nb.querySelector('.f'));
      var cards = Array.prototype.filter.call(r.children, function (c) { return c.classList.contains('f'); });
      var want = rowIdx[r.getAttribute('data-row')] || 0;
      return setFocus(cards[Math.min(want, cards.length - 1)]);
    }

    // Everything else: nearest item in that direction (by layout, so it isn't thrown off by animations).
    var a = vpos(focused), cx = a.x + a.w / 2, cy = a.y + a.h / 2, best = null, bestScore = Infinity;
    contentFocusables().forEach(function (el) {
      if (el === focused) return;
      var b = vpos(el), ex = b.x + b.w / 2, ey = b.y + b.h / 2, dx = ex - cx, dy = ey - cy, s;
      if (dir === 'right') { if (b.x < a.x + a.w - 8 || dx <= 0) return; s = dx + Math.abs(dy) * 3; }
      else if (dir === 'left') { if (b.x + b.w > a.x + 8 || dx >= 0) return; s = -dx + Math.abs(dy) * 3; }
      else if (dir === 'down') { if (b.y < a.y + a.h - 8 || dy <= 0) return; s = dy + Math.abs(dx) * 0.8; }
      else { if (b.y + b.h > a.y + 8 || dy >= 0) return; s = -dy + Math.abs(dx) * 0.8; }
      if (s < bestScore) { bestScore = s; best = el; }
    });
    if (best) setFocus(best);
    else if (dir === 'left') setFocus(railItem(view));
  }

  /* ---------- live preview of the tile you're resting on ----------
     Only one preview ever runs, using a single video player. It starts after you rest on a live
     tile for a moment, uses a low quality, and stops the instant you move. */
  function previewTarget(el) {
    if (!el || useAV()) return null;   // AVPlay plays one stream at a time and can't be muted per stream
    if (el.classList.contains('hero')) { var h = lists.hero && lists.hero[0]; return h && h.url ? { el: el, box: el, inset: 5, item: h, radius: 18, maxH: 480 } : null; }
    if (el.classList.contains('card') && el.getAttribute('data-act') === 'play') {
      var it = (lists[el.getAttribute('data-list')] || [])[+el.getAttribute('data-i')], th = el.querySelector('.thumb');
      if (it && it.live && it.url && th) return { el: el, box: th, inset: 0, item: it, radius: 10, maxH: 360 };
    }
    return null;
  }
  // Pick a light quality for previews; if the quality list can't be read, use Auto.
  function lightSource(url, maxH, cb) {
    request({ url: url, timeout: 4000 }, function (err, txt) {
      var list = err ? [] : parseMaster(txt, url);
      for (var i = 0; i < list.length; i++) if (list[i].h <= maxH) return cb(list[i].url);
      cb(url);
    });
  }
  function schedulePreview(el) {
    stopPreview();
    var t = previewTarget(el);
    if (!t || !previewOn()) return;
    pv.timer = setTimeout(function () {
      if (focused !== el || pl.on || document.hidden || !document.body.contains(el)) return;
      pv.on = true; pv.target = t;
      lightSource(t.item.url, t.maxH, function (src) {
        if (!pv.on || pv.target !== t || focused !== el) return;
        var box = $('preview'), v = $('pvideo'), r = t.box.getBoundingClientRect(), b = t.inset;
        box.style.left = (r.left + b) + 'px'; box.style.top = (r.top + b) + 'px';
        box.style.width = (r.width - 2 * b) + 'px'; box.style.height = (r.height - 2 * b) + 'px';
        box.style.borderRadius = t.radius + 'px';
        v.muted = true;
        v.onplaying = function () { if (pv.on && pv.target === t) { box.classList.add('show'); t.box.classList.add('previewing'); } };
        v.onerror = function () { if (pv.target === t) stopPreview(); };
        v.src = src;
        var p = v.play(); if (p && p.catch) p.catch(function () {});
      });
    }, 1100);
  }
  function stopPreview() {
    clearTimeout(pv.timer);
    if (pv.target && pv.target.box) pv.target.box.classList.remove('previewing');
    pv.target = null;
    if (!pv.on) return;
    pv.on = false;
    $('preview').classList.remove('show');
    var v = $('pvideo'); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
  }

  /* ---------- actions ---------- */
  function activate(el) {
    var a = el.getAttribute('data-act');
    if (a === 'nav') { wantContent = true; go(el.getAttribute('data-view')); }
    else if (a === 'play') { var list = lists[el.getAttribute('data-list')] || []; play(list, +el.getAttribute('data-i')); }
    else if (a === 'cat') { catView = { slug: el.getAttribute('data-slug-cat'), name: el.getAttribute('data-name'), page: 1, items: [], done: false, busy: false }; wantContent = true; go('category', true); loadCategory(); }
    else if (a === 'morecats') loadBrowse();
    else if (a === 'morestreams') loadCategory();
    else if (a === 'input') el.focus();
    else if (a === 'add') addChannel();
    else if (a === 'search') doSearch();
    else if (a === 'signin') signIn();
    else if (a === 'import') importFollows(false);
    else if (a === 'web') openWeb('');
    else if (a === 'update') checkUpdates();
    else if (a === 'preview') { try { localStorage.setItem('kicktv.preview', previewOn() ? '0' : '1'); } catch (e) {} toast('Live previews ' + (previewOn() ? 'on' : 'off') + '.'); paintNow(); }
  }

  function toggleSave(slug, name) {
    if (!slug) return;
    var i = favs.indexOf(slug), h = loadList(ST.hidden);
    if (i === -1) {
      favs.push(slug); saveList(ST.fav, favs);
      var hi = h.indexOf(slug); if (hi !== -1) { h.splice(hi, 1); saveList(ST.hidden, h); }
      toast('Saved ' + (name || slug) + ' to your channels.');
      fetchChannel(slug, function () { if (!pl.on) paint(); });
    } else removeFav(slug, name);
    if (!pl.on) paint();
  }
  function removeFav(slug, name) {
    var i = favs.indexOf(slug); if (i === -1) return;
    favs.splice(i, 1); saveList(ST.fav, favs);
    var h = loadList(ST.hidden); if (h.indexOf(slug) === -1) { h.push(slug); saveList(ST.hidden, h); }
    toast('Removed ' + (name || slug) + ' from your channels.');
  }
  function addChannel() {
    var inp = $('addInput'), s = clean(inp && inp.value);
    if (!s) { toast('Type a channel name first.'); return; }
    if (inp) inp.value = '';
    if (favs.indexOf(s) !== -1) { toast(s + ' is already in your channels.'); return; }
    toggleSave(s, s);
  }
  function openWeb(path) { window.location.href = 'https://kick.com/' + (path || ''); }

  /* ---------- sign-in and follows import (uses kick.com's own sign-in saved in this app) ---------- */
  function signIn() { toast('Opening Kick sign-in. When done, press Home and reopen the app.'); setTimeout(function () { openWeb('login'); }, 1500); }
  function slugOf(c) { return clean(c.channel_slug || c.slug || (c.channel && c.channel.slug) || c.user_username || (c.user && c.user.username) || ''); }
  function setAcct(t) { acctText = t; var el = $('acct'); if (el) el.textContent = t; }
  function importFollows(quiet) {
    if (!quiet) toast('Importing your follows…');
    var out = [], pages = 0;
    (function page(cursor) {
      get('/api/v2/channels/followed' + (cursor != null ? '?cursor=' + encodeURIComponent(cursor) : ''), function (err, d) {
        if (!err) {
          var list = Array.isArray(d) ? d : (d && (d.channels || d.data));
          if (!Array.isArray(list)) err = new Error('unexpected reply from Kick');
          else {
            list.forEach(function (c) { var s = slugOf(c || {}); if (s && out.indexOf(s) === -1) out.push(s); });
            var next = d && (d.nextCursor != null ? d.nextCursor : d.next_cursor);
            if (next != null && list.length && ++pages < 20) return page(next);
          }
        }
        if (err) {
          if (err.status === 401 || err.status === 403) setAcct('Not signed in');
          if (!quiet) toast(err.status === 401 || err.status === 403 ? 'Not signed in. Choose "Sign in on kick.com", then reopen the app.' : 'Could not import follows (' + err.message + ').');
          return;
        }
        var hidden = loadList(ST.hidden), added = [];
        out.forEach(function (s) { if (favs.indexOf(s) === -1 && hidden.indexOf(s) === -1) { favs.push(s); added.push(s); } });
        if (added.length) saveList(ST.fav, favs);
        setAcct('Signed in · ' + out.length + ' follows');
        if (!quiet || added.length) toast(added.length ? 'Added ' + added.length + ' followed channel' + (added.length > 1 ? 's' : '') + '.' : 'Your follows are already in your channels.');
        added.forEach(function (s) { fetchChannel(s, function () { if (!pl.on) paint(); }); });
        if (!pl.on) paint();
      }, true);
    })(null);
  }

  /* ---------- player ---------- */
  function play(list, i) {
    var it = list[i]; if (!it) return;
    if (it.err) { toast('Opening ' + it.name + ' on kick.com…'); setTimeout(function () { openWeb(it.slug); }, 1200); return; }
    if (!it.live && !it.checking) { toast(it.name + ' is offline right now.'); return; }
    pl.list = list; pl.idx = i;
    if (it.url && it.live) return start(it);
    toast('Loading ' + it.name + '…');
    fetchChannel(it.slug, function (err, d) {
      if (err) { toast('Could not read ' + it.slug + ' (' + err.message + '). Opening kick.com…'); setTimeout(function () { openWeb(it.slug); }, 1200); return; }
      if (!d.live || !d.url) { toast(d.name + ' is offline right now.'); if (!pl.on) paint(); return; }
      start(d);
    });
  }
  function barMeta(it) {
    $('barMeta').textContent = [it.viewers ? fmt(it.viewers) + ' viewers' : '', it.category, 'Quality: ' + qualityLabel(), favs.indexOf(it.slug) !== -1 ? '★ In your channels' : ''].filter(Boolean).join('  ·  ');
  }
  function start(it) {
    stopPreview();
    pl.on = true; pl.item = it;
    $('app').classList.add('hidden'); $('player').classList.remove('hidden'); $('spinner').classList.remove('hidden');
    $('barAv').style.backgroundImage = cssUrl(it.avatar);
    $('barName').textContent = it.name;
    $('barTitle').textContent = it.title || '';
    barMeta(it);
    closeMenu(); pl.variants = null;
    var want = qualityPref(); pl.quality = want;
    if (want === 'auto') { setSource(it.url); loadVariants(it); }
    else loadVariants(it, function (list) { var vv = pickVariant(list, want); setSource(vv ? vv.url : it.url); barMeta(it); });
    showBar();
    applyLayout(); if (pl.layout !== 'full') openChat(it);
  }
  // Point the TV's video player at a stream address. The full playlist (Auto) lets the TV adapt;
  // a single quality's playlist pins that quality. A fixed quality that fails falls back to Auto once.
  /* ---------- video engine ----------
     On Samsung TVs streams play through AVPlay, the TV's own player (webapis.avplay): it draws the video
     on a layer behind the page, which shows through the see-through player screen. Computers (and TVs
     without AVPlay) use the page's <video> element. */
  var vid = { paused: false, token: 0 };
  function useAV() { return !!(window.webapis && webapis.avplay); }
  // Latency: 'standard' plays through Samsung's player; 'lowest' uses hls.js on the page's video element,
  // tuned to sit ~2 chunks (~4 s) behind live. If 'lowest' can't play on this TV, it falls back to standard.
  function latencyPref() { try { return localStorage.getItem('kicktv.latency') || 'standard'; } catch (e) { return 'standard'; } }
  function pickMode() {
    if (latencyPref() === 'lowest' && !vid.hlsFailed && window.Hls && Hls.isSupported()) return 'hls';
    return useAV() ? 'av' : 'html';
  }
  function isAV() { return vid.mode === 'av'; }
  // hls.js (light build) is loaded only when Lowest latency is chosen: from the app itself, else the update site.
  function ensureHls(cb) {
    if (window.Hls) return cb();
    var srcs = ['hls.light.min.js', (window.KICKTV_SITE || '') + 'hls.light.min.js'], i = 0;
    (function next() {
      if (i >= srcs.length) return cb();
      var sc = document.createElement('script'); sc.src = srcs[i++];
      sc.onload = function () { window.Hls ? cb() : next(); }; sc.onerror = next;
      document.head.appendChild(sc);
    })();
  }
  if (!window.webapis) { // older installs don't load Samsung's helper script themselves
    try { var ws = document.createElement('script'); ws.src = '$WEBAPIS/webapis/webapis.js'; document.head.appendChild(ws); } catch (e) {}
  }
  function videoRect() { return pl.layout === 'side' ? [0, 135, 1440, 810] : [0, 0, 1920, 1080]; }
  function vRect() { if (isAV() && pl.on) { var r = videoRect(); try { webapis.avplay.setDisplayRect(r[0], r[1], r[2], r[3]); } catch (e) {} } }
  function vStart(src, h) { // h: { playing, waiting, error }; callbacks from an older stream are ignored
    var t = ++vid.token, ok = function (f) { return function (e) { if (t === vid.token) f(e); }; };
    var playing = ok(h.playing), waiting = ok(h.waiting), error = ok(h.error);
    vid.paused = false;
    dropHls();
    vid.mode = pickMode();
    if (vid.mode === 'av') {
      var av = webapis.avplay;
      try { av.stop(); } catch (e) {} try { av.close(); } catch (e) {}
      document.documentElement.classList.add('av-on');
      try {
        av.open(src);
        var r = videoRect(); av.setDisplayRect(r[0], r[1], r[2], r[3]);
        // Some TVs report "buffering started" without a matching "buffering done", so the steady
        // play-position ticks (several per second while video plays) also count as "playing".
        av.setListener({ onbufferingstart: waiting, onbufferingcomplete: playing, oncurrentplaytime: playing, onerror: error,
          onstreamcompleted: function () { error('ended'); } });
        // Hold as little video as the TV accepts before starting/resuming (Samsung's default buffer is large).
        setSmallBuffer(av, 'PLAYER_BUFFER_FOR_PLAY'); setSmallBuffer(av, 'PLAYER_BUFFER_FOR_RESUME');
        av.prepareAsync(function () {
          if (t !== vid.token) return;
          var go = function () { if (t !== vid.token) return; try { av.play(); playing(); } catch (e) { error(e); } };
          // Kick keeps about the last minute of video; some players start at its oldest part. Jump near the newest.
          var d = avWindow();
          if (d > 20) { try { av.seekTo((d - LIVE_MARGIN_AV) * 1000, go, go); return; } catch (e) {} }
          go();
        }, error);
      } catch (e) { error(e); }
      return;
    }
    document.documentElement.classList.remove('av-on');
    var v = $('video');
    v.oncanplay = v.onplaying = playing; v.onwaiting = waiting; v.onerror = error;
    if (vid.mode === 'hls') {
      // Start ~1 chunk behind live. No speed-up to catch up (TVs play sped-up audio choppily); the live
      // watchdog below nudges playback forward instead, aiming for one chunk + 1.5 s behind the newest video.
      var hl = new Hls({ lowLatencyMode: true, liveSyncDurationCount: 1, liveMaxLatencyDurationCount: 4,
        maxLiveSyncPlaybackRate: 1, maxBufferLength: 8, backBufferLength: 8, startFragPrefetch: true });
      vid.hls = hl; vid.chunk = 0;
      hl.on(Hls.Events.LEVEL_LOADED, function (ev, d) { if (d && d.details && d.details.targetduration) vid.chunk = d.details.targetduration; });
      hl.on(Hls.Events.ERROR, function (ev, d) { if (d && d.fatal) error(d.details || d.type); });
      hl.on(Hls.Events.MANIFEST_PARSED, function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); });
      hl.loadSource(src); hl.attachMedia(v);
      return;
    }
    v.src = src;
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  function setSmallBuffer(av, which) {
    var sizes = [1, 2, 3, 4];
    for (var i = 0; i < sizes.length; i++) {
      try { av.setBufferingParam(which, 'PLAYER_BUFFER_SIZE_IN_SECOND', sizes[i]); return; } catch (e) {}
    }
  }
  function dropHls() { if (vid.hls) { try { vid.hls.destroy(); } catch (e) {} vid.hls = null; } }
  // How much video the stream currently offers (seconds), and how far behind its newest point we are.
  var LIVE_MARGIN_AV = 3;
  function avWindow() { try { var d = webapis.avplay.getDuration(); return d > 0 && isFinite(d) ? d / 1000 : 0; } catch (e) { return 0; } }
  function avBehind() {
    var d = avWindow(); if (!d) return -1;
    try { return Math.max(0, d - webapis.avplay.getCurrentTime() / 1000); } catch (e) { return -1; }
  }
  function vStop() {
    vid.token++; vid.paused = false;
    document.documentElement.classList.remove('av-on');
    if (isAV()) { try { webapis.avplay.stop(); } catch (e) {} try { webapis.avplay.close(); } catch (e) {} return; }
    dropHls();
    var v = $('video'); try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {}
  }
  function vPause() {
    vid.paused = true;
    if (isAV()) { try { webapis.avplay.pause(); } catch (e) {} } else { try { $('video').pause(); } catch (e) {} }
  }

  // Play a stream address. The full playlist (Auto) lets the player adapt; a single quality's playlist pins it.
  // A fixed quality that fails falls back to Auto once; if Auto fails too, the app opens kick.com.
  function setSource(src) {
    var it = pl.item;
    if (!it) return;
    $('spinner').classList.remove('hidden');
    pl.src = src; pl.quality = src === it.url ? 'auto' : pl.quality; pl.waitSince = 0; pl.shown = false;
    vStart(src, {
      playing: function () { if (pl.waitSince || !pl.shown) { pl.waitSince = 0; pl.shown = true; $('spinner').classList.add('hidden'); } },
      waiting: function () { if (!pl.waitSince) pl.waitSince = Date.now(); $('spinner').classList.remove('hidden'); },
      error: function () {
        if (pl.item !== it) return;
        if (vid.mode === 'hls') { vid.hlsFailed = true; toast('Lowest latency doesn\'t work on this TV. Using Standard.'); setSource(src); return; }
        if (src !== it.url) { toast('That quality would not play. Switching to Auto.'); pl.quality = 'auto'; barMeta(it); setSource(it.url); return; }
        var s = it.slug; stopPlayer(); toast('This TV could not play the stream. Opening kick.com…'); setTimeout(function () { openWeb(s); }, 1500);
      }
    });
    watchLive();
  }

  /* ---------- stay at the live edge (no rewinding) ----------
     Starts about 3 s behind real time; if playback drifts more than 10 s behind (after buffering),
     it jumps back to live. Pause/resume and returning to the app also go back to live. */
  var LIVE_MARGIN = 3, MAX_BEHIND = 10;
  function liveEnd(v) {
    try { var r = v.seekable; if (r && r.length) { var e = r.end(r.length - 1); if (isFinite(e) && e > 0) return e; } } catch (er) {}
    return 0;
  }
  function goLive(why) {
    if (vid.mode === 'hls' && vid.hls) {
      var hv = $('video'), lp = vid.hls.liveSyncPosition;
      vid.paused = false; pl.waitSince = 0;
      if (lp) { try { hv.currentTime = lp; } catch (e) {} }
      var hp = hv.play(); if (hp && hp.catch) hp.catch(function () {});
      if (why) toast(why);
      return;
    }
    if (isAV() && !vid.paused && avBehind() >= 0) {
      try { webapis.avplay.seekTo((avWindow() - LIVE_MARGIN_AV) * 1000); pl.waitSince = 0; if (why) toast(why); return; } catch (e) {}
    }
    var v = $('video'), end = isAV() ? 0 : liveEnd(v);
    if (end) {
      vid.paused = false; pl.waitSince = 0;
      try { v.currentTime = Math.max(0, end - LIVE_MARGIN); } catch (e) {}
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    } else if (pl.src) setSource(pl.src);   // reopening the stream starts it at live
    if (why) toast(why);
  }
  function watchLive() {
    clearInterval(pl.liveT);
    var v = $('video'), first = true;
    pl.liveT = setInterval(function () {
      if (!pl.on || vid.paused || document.hidden) return;
      if (vid.mode === 'hls') {
        if (pl.waitSince && Date.now() - pl.waitSince > 8000) { goLive('Reconnecting to live…'); return; }
        var lat = vid.hls && vid.hls.latency, want = Math.max(3, (vid.chunk || 2) + 1.5);
        if (lat > want + 2.5 && Date.now() - (pl.lastCatch || 0) > 20000) {   // drifted: quietly move forward
          pl.lastCatch = Date.now();
          try { v.currentTime = v.currentTime + (lat - want); } catch (e) {}
        }
        return;
      }
      if (isAV()) {
        var b = avBehind();
        if (b > 10 && Date.now() - (pl.lastCatch || 0) > 30000) { pl.lastCatch = Date.now(); goLive('Caught up to live.'); }
        else if (pl.waitSince && Date.now() - pl.waitSince > 8000) goLive('Reconnecting to live…');
        return;
      }
      var end = liveEnd(v), behind = end ? end - v.currentTime : 0;
      if (first && end && v.currentTime > 0) { first = false; if (behind > LIVE_MARGIN + 2) goLive(); return; }
      if (end && behind > MAX_BEHIND) goLive('Caught up to live.');
      else if (pl.waitSince && Date.now() - pl.waitSince > 8000) goLive('Reconnecting to live…');
    }, 4000);
  }

  /* ---------- quality ---------- */
  function qualityPref() { try { return localStorage.getItem('kicktv.quality') || 'auto'; } catch (e) { return 'auto'; } }
  // Read the stream's quality list (an HLS master playlist) into [{name, h, url, source}], best first.
  function parseMaster(txt, base) {
    var lines = String(txt || '').split(/\r?\n/), names = {}, out = [], i, j;
    for (i = 0; i < lines.length; i++) {
      var m = /^#EXT-X-MEDIA:.*TYPE=VIDEO/.test(lines[i]) && /GROUP-ID="([^"]+)"/.exec(lines[i]), n = /NAME="([^"]+)"/.exec(lines[i]);
      if (m && n) names[m[1]] = n[1];
    }
    for (i = 0; i < lines.length; i++) {
      var l = lines[i]; if (l.indexOf('#EXT-X-STREAM-INF:') !== 0) continue;
      var res = /RESOLUTION=(\d+)x(\d+)/.exec(l), fps = /FRAME-RATE=([\d.]+)/.exec(l), grp = /VIDEO="([^"]+)"/.exec(l);
      var url = '';
      for (j = i + 1; j < lines.length; j++) { if (lines[j] && lines[j].charAt(0) !== '#') { url = lines[j].trim(); break; } }
      if (!url) continue;
      if (!/^https?:/.test(url)) url = base.replace(/[^\/]*(\?.*)?$/, '') + url;
      var h = res ? +res[2] : 0, f = fps ? Math.round(+fps[1]) : 30;
      out.push({ name: (grp && names[grp[1]]) || (h + 'p' + (f > 30 ? f : '')), h: h, url: url, source: !!(grp && grp[1] === 'chunked') });
    }
    out.sort(function (a, b) { return b.h - a.h; });
    return out;
  }
  // Some of Kick's video servers leave out the header that lets an app read the quality list,
  // so a failed read is retried once; if it still fails, the stream simply plays on Auto.
  function loadVariants(it, cb, retried) {
    request({ url: it.url, timeout: 8000 }, function (err, txt) {
      if (pl.item !== it) return;
      var list = err ? [] : parseMaster(txt, it.url);
      if (!list.length && !retried) return setTimeout(function () { loadVariants(it, cb, true); }, 700);
      pl.variants = list; if (menu.open) renderMenu();
      if (cb) cb(list);
    });
  }
  // Your choice, or the closest quality below it (e.g. 720p60 asked, 720p30 or 480p offered).
  function pickVariant(list, pref) {
    if (!list || !list.length || pref === 'auto') return null;
    for (var i = 0; i < list.length; i++) if (list[i].name === pref) return list[i];
    var ph = parseInt(pref, 10) || 0;
    for (i = 0; i < list.length; i++) if (list[i].h <= ph) return list[i];
    return list[list.length - 1];
  }
  function qualityLabel() {
    if (pl.quality === 'auto' || !pl.variants) return 'Auto';
    for (var i = 0; i < pl.variants.length; i++) if (pl.variants[i].url === pl.src) return pl.variants[i].name + (pl.variants[i].source ? ' (Source)' : '');
    return 'Auto';
  }
  function setQuality(pref) {
    try { localStorage.setItem('kicktv.quality', pref); } catch (e) {}
    pl.quality = pref;
    var vv = pickVariant(pl.variants, pref);
    setSource(vv ? vv.url : pl.item.url);
    toast('Quality: ' + qualityLabel());
    barMeta(pl.item);
  }

  /* ---------- player settings menu (OK while watching) ---------- */
  var menu = { open: false, level: 'main', idx: 0 };
  function menuItems() {
    var it = pl.item || {};
    if (menu.level === 'latency') {
      return [
        { label: 'Standard (TV player, steadiest)', check: latencyPref() !== 'lowest', go: function () { setLatency('standard'); } },
        { label: 'Lowest (experimental, closest to live)', check: latencyPref() === 'lowest', go: function () { setLatency('lowest'); } }];
    }
    if (menu.level === 'layout') {
      return LAYOUTS.map(function (l) { return { label: LAYOUT_SHORT[l], check: pl.layout === l, go: function () { setLayout(LAYOUTS.indexOf(l) - LAYOUTS.indexOf(pl.layout)); closeMenu(); } }; });
    }
    if (menu.level === 'quality') {
      if (!pl.variants) return [{ label: 'Loading qualities…' }];
      if (!pl.variants.length) return [
        { label: 'Qualities aren\'t available for this stream. Playing on Auto.' },
        { label: 'Try again', go: function () { pl.variants = null; loadVariants(pl.item); } }];
      var pref = qualityPref();
      return [{ label: 'Auto (adjusts to your internet)', check: pref === 'auto', go: function () { setQuality('auto'); closeMenu(); } }]
        .concat(pl.variants.map(function (v) {
          return { label: v.name + (v.source ? ' (Source)' : ''), check: pref !== 'auto' && pl.src === v.url, go: function () { setQuality(v.name); closeMenu(); } };
        }));
    }
    return [
      { label: 'Quality', value: qualityLabel(), go: function () { menu.level = 'quality'; menu.idx = 0; if (!pl.variants && pl.item) loadVariants(pl.item); } },
      { label: 'Screen layout', value: LAYOUT_SHORT[pl.layout], go: function () { menu.level = 'layout'; menu.idx = LAYOUTS.indexOf(pl.layout); } },
      { label: 'Latency', value: latencyPref() === 'lowest' ? (vid.mode === 'hls' ? 'Lowest' : 'Lowest (unavailable)') : 'Standard',
        go: function () { menu.level = 'latency'; menu.idx = latencyPref() === 'lowest' ? 1 : 0; } },
      { label: 'Behind live: ' + delayText() },
      { label: favs.indexOf(it.slug) !== -1 ? 'Remove from your channels' : 'Save to your channels', go: function () { toggleSave(it.slug, it.name); barMeta(it); closeMenu(); } }
    ];
  }
  var LAYOUT_SHORT = { full: 'Full screen', side: 'Side-by-side chat', overlay: 'Chat over video' };
  function delayText() {
    if (vid.mode === 'hls' && vid.hls) { var lat = vid.hls.latency; return lat > 0 ? lat.toFixed(1) + ' s' + (vid.chunk ? ' (chunks ' + vid.chunk + ' s)' : '') : 'measuring…'; }
    if (isAV()) { var b = avBehind(); return b < 0 ? 'not reported by this TV (' + Math.round(avWindow()) + ' s offered)' : Math.round(b) + ' s'; }
    var v = $('video'), e = liveEnd(v); return e ? Math.round(e - v.currentTime) + ' s' : 'not reported';
  }
  function setLatency(mode) {
    try { localStorage.setItem('kicktv.latency', mode); } catch (e) {}
    vid.hlsFailed = false; closeMenu();
    var restart = function () { if (pl.on && pl.src) { vStop(); setSource(pl.src); } toast('Latency: ' + (mode === 'lowest' ? 'Lowest' : 'Standard')); };
    if (mode === 'lowest') { toast('Loading low-latency player…'); ensureHls(function () {
      if (!window.Hls || !Hls.isSupported()) { toast('Lowest latency isn\'t supported on this TV.'); return; }
      restart(); }); }
    else restart();
  }
  function renderMenu() {
    var items = menuItems(); menu.idx = Math.max(0, Math.min(menu.idx, items.length - 1));
    var title = menu.level === 'quality' ? 'Quality' : menu.level === 'layout' ? 'Screen layout' : menu.level === 'latency' ? 'Latency' : 'Settings';
    $('pmenu').innerHTML = '<div class="pm-title">' + (menu.level !== 'main' ? '‹ ' : '') + title + '</div>' + items.map(function (m, i) {
      return '<div class="pm-row' + (i === menu.idx ? ' sel' : '') + '"><span class="pm-check">' + (m.check ? '✓' : '') + '</span><span class="pm-label">' + esc(m.label) + '</span>' +
        (m.value ? '<span class="pm-value">' + esc(m.value) + ' ›</span>' : '') + '</div>';
    }).join('');
  }
  function openMenu() { menu = { open: true, level: 'main', idx: 0 }; $('pmenu').classList.add('show'); $('bar').classList.add('show'); clearTimeout(pl.barT); renderMenu(); }
  function closeMenu() { if (!menu.open) return; menu.open = false; $('pmenu').classList.remove('show'); showBar(); }
  function menuKey(k) {
    var items = menuItems();
    if (k === KEY.UP) menu.idx = (menu.idx - 1 + items.length) % items.length;
    else if (k === KEY.DOWN) menu.idx = (menu.idx + 1) % items.length;
    else if (k === KEY.ENTER || k === KEY.RIGHT) { var m = items[menu.idx]; if (m && m.go) m.go(); }
    else if (k === KEY.BACK || k === KEY.ESC || k === KEY.LEFT) { if (menu.level !== 'main') { menu.level = 'main'; menu.idx = 0; } else { closeMenu(); return; } }
    else return;
    if (menu.open) renderMenu();
  }

  function showBar() { $('bar').classList.add('show'); clearTimeout(pl.barT); pl.barT = setTimeout(function () { $('bar').classList.remove('show'); }, 6000); }
  function stopPlayer() {
    clearInterval(pl.liveT);
    closeMenu(); closeChat(); $('chatlog').innerHTML = '';
    vStop();
    pl.on = false;
    $('player').classList.add('hidden'); $('app').classList.remove('hidden');
    paintNow();
  }
  function switchChannel(step) {
    var n = pl.list.length; if (n < 2) return;
    for (var k = 1; k < n; k++) {
      var j = (pl.idx + step * k + n * k) % n, it = pl.list[j];
      if (it && (it.live || it.checking)) {
        closeChat(); vStop();
        pl.idx = j; play(pl.list, j); return;
      }
    }
    toast('No other live channels in this list.');
  }
  // Screen layouts: full screen · video + chat side by side · chat over the video. Your choice is remembered.
  function applyLayout() {
    var p = $('player');
    LAYOUTS.forEach(function (l) { p.classList.toggle('mode-' + l, pl.layout === l); });
    vRect();
  }
  function setLayout(step) {
    var hadChat = pl.layout !== 'full';
    pl.layout = LAYOUTS[(LAYOUTS.indexOf(pl.layout) + step + LAYOUTS.length) % LAYOUTS.length];
    try { localStorage.setItem('kicktv.layout', pl.layout); } catch (e) {}
    applyLayout();
    var wantChat = pl.layout !== 'full';
    if (wantChat && !hadChat && pl.item) openChat(pl.item); else if (!wantChat) closeChat();
    toast(LAYOUT_NAMES[pl.layout]);
  }

  /* ---------- chat (read-only) ----------
     Kick's public chat runs on Pusher. Like kick.com itself, the app asks Kick for the current connection
     key each time (Kick changes it now and then). The last key that worked is kept as a fallback. */
  var CHAT_FALLBACK = { key: '34bf7a0ff419a2a775b9', cluster: 'us2' };
  function chatUrl(c) { return 'wss://ws-' + c.cluster + '.pusher.com/app/' + c.key + '?protocol=7&client=js&version=8.4.0&flash=false'; }
  function savedChat() { try { var c = JSON.parse(localStorage.getItem('kicktv.chatkey')); if (c && c.key && c.cluster) return c; } catch (e) {} return CHAT_FALLBACK; }
  function chatSettings(channelId, cb) {
    if (!channelId) return cb(savedChat());
    var id = 'tv-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    request({ method: 'POST', url: 'https://web.kick.com/api/v1/realtime/channels/' + channelId + '/chat/connection', timeout: 8000,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ client: { id: id, type: 'web' }, capabilities: { accepted_providers: [{ provider: 'pusher' }] } }) },
    function (err, txt) {
      try {
        var conns = JSON.parse(txt).data.connections;
        for (var i = 0; !err && i < conns.length; i++) {
          var cr = conns[i].credentials || {};
          if (conns[i].provider === 'pusher' && /^[a-z0-9]+$/.test(cr.app_key || '') && /^[a-z0-9]+$/.test(cr.cluster || '')) {
            var c = { key: cr.app_key, cluster: cr.cluster };
            try { localStorage.setItem('kicktv.chatkey', JSON.stringify(c)); } catch (e) {}
            return cb(c);
          }
        }
      } catch (e) {}
      cb(savedChat());
    });
  }
  // Chat names use each sender's chosen colour; keep it only if it reads clearly on the dark chat
  // panel (WCAG AA, 4.5:1 against #111517), otherwise use the app accent colour.
  function readable(hex) {
    var h = hex.slice(1); if (h.length < 6) h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
    var lum = function (c) { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
    var L = 0.2126 * lum(parseInt(h.substr(0, 2), 16)) + 0.7152 * lum(parseInt(h.substr(2, 2), 16)) + 0.0722 * lum(parseInt(h.substr(4, 2), 16));
    return (L + 0.05) / (0.0072 + 0.05) >= 4.5;
  }
  function chatLine(html, sys) {
    var log = $('chatlog'), d = document.createElement('div');
    d.className = 'msg' + (sys ? ' sys' : ''); d.innerHTML = html; log.appendChild(d);
    while (log.children.length > 60) log.removeChild(log.firstChild);
  }
  function closeChat() { if (pl.ws) { var w = pl.ws; pl.ws = null; try { w.close(); } catch (e) {} } }
  function openChat(it) {
    closeChat(); $('chatlog').innerHTML = ''; chatLine('Connecting to chat…', true);
    var connect = function (room, conf) {
      var ws; try { ws = new WebSocket(chatUrl(conf)); } catch (e) { chatLine('Chat is not available on this TV.', true); return; }
      pl.ws = ws;
      ws.onmessage = function (ev) {
        if (pl.ws !== ws) return;
        var m; try { m = JSON.parse(ev.data); } catch (e) { return; }
        if (m.event === 'pusher:connection_established') ws.send(JSON.stringify({ event: 'pusher:subscribe', data: { auth: '', channel: 'chatrooms.' + room + '.v2' } }));
        else if (m.event === 'pusher_internal:subscription_succeeded') chatLine('Connected. Messages appear as they arrive.', true);
        else if (m.event === 'pusher:ping') ws.send(JSON.stringify({ event: 'pusher:pong', data: {} }));
        else if (m.event === 'App\\Events\\ChatMessageEvent') {
          var d; try { d = typeof m.data === 'string' ? JSON.parse(m.data) : m.data; } catch (e) { return; }
          var s = d.sender || {}, color = (s.identity && s.identity.color) || '#38bdf8';
          if (!/^#[0-9a-fA-F]{3,8}$/.test(color) || !readable(color)) color = '#38bdf8';
          var text = esc(d.content).replace(/\[emote:(\d+):([^\]]*)\]/g, function (x, id, name) {
            return '<img src="https://files.kick.com/emotes/' + id + '/fullsize" alt="' + name + '">';
          });
          chatLine('<b style="color:' + color + '">' + esc(s.username || '?') + '</b>' + text);
        }
      };
      ws.onerror = function () { if (pl.ws === ws) chatLine('Chat could not connect.', true); };
      ws.onclose = function (ev) {
        if (pl.ws !== ws) return;
        pl.ws = null;
        if (ev && ev.code >= 4000 && ev.code < 4100) chatLine('Kick\'s chat service refused the connection (code ' + ev.code + '). Kick has changed how chat connects, so chat needs an app update.', true);
        else chatLine('Chat disconnected.', true);
      };
    };
    var withRoom = function (room, channelId) {
      chatSettings(channelId, function (conf) { if (pl.item === it && pl.layout !== 'full') connect(room, conf); });
    };
    if (it.chatroomId && it.channelId) return withRoom(it.chatroomId, it.channelId);
    fetchChannel(it.slug, function (err, d) {
      if (pl.item !== it) return;
      if (err || !d.chatroomId) { chatLine('Chat is not available for this channel.', true); return; }
      it.chatroomId = d.chatroomId; it.channelId = d.channelId; withRoom(d.chatroomId, d.channelId);
    });
  }

  /* ---------- keys ---------- */
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, ae = document.activeElement;
    touched = true;

    if (pl.on) {
      if (menu.open && k !== KEY.PLAYPAUSE && k !== KEY.PLAY && k !== KEY.PAUSE) { e.preventDefault(); menuKey(k); return; }
      if (k === KEY.BACK || k === KEY.ESC || k === KEY.STOP) { e.preventDefault(); stopPlayer(); }
      else if (k === KEY.ENTER) openMenu();
      else if (k === KEY.PLAYPAUSE || k === KEY.PLAY || k === KEY.PAUSE) { if (vid.paused) goLive('Back to live.'); else vPause(); showBar(); }
      else if (k === KEY.RIGHT) setLayout(1);
      else if (k === KEY.LEFT) setLayout(-1);
      else if (k === KEY.CH_UP) switchChannel(-1);
      else if (k === KEY.CH_DOWN) switchChannel(1);
      else if (k === KEY.GREEN && pl.item) { toggleSave(pl.item.slug, pl.item.name); barMeta(pl.item); showBar(); }
      else showBar();
      return;
    }

    // Typing in a text box: let the TV keyboard work; OK/Done submits, Up/Down leave the box.
    if (ae && ae.tagName === 'INPUT') {
      if (k === KEY.ENTER || k === KEY.DONE) { e.preventDefault(); ae.blur(); if (ae.id === 'addInput') addChannel(); else if (ae.id === 'searchInput') doSearch(); return; }
      if (k === KEY.CANCEL || k === KEY.BACK || k === KEY.ESC) { e.preventDefault(); ae.blur(); return; }
      if (k === KEY.UP || k === KEY.DOWN) { ae.blur(); } else return;
    }

    if (k === KEY.RIGHT) { e.preventDefault(); move('right'); }
    else if (k === KEY.LEFT) { e.preventDefault(); move('left'); }
    else if (k === KEY.DOWN) { e.preventDefault(); move('down'); }
    else if (k === KEY.UP) { e.preventDefault(); move('up'); }
    else if (k === KEY.ENTER) { if (focused) activate(focused); }
    else if ((k === KEY.RED || k === KEY.GREEN) && focused && focused.getAttribute('data-slug')) {
      var slug = focused.getAttribute('data-slug'), list = lists[focused.getAttribute('data-list')] || [], it = list[+focused.getAttribute('data-i')] || {};
      if (k === KEY.GREEN) toggleSave(slug, it.name);
      else if (favs.indexOf(slug) !== -1) { removeFav(slug, it.name); paintNow(); }
    }
    else if (k === KEY.BACK || k === KEY.ESC) {
      e.preventDefault();
      if ($('rail').contains(focused)) { moveRail('right'); return; }
      if (stack.length) {
        var prev = stack.pop(); stopPreview();
        view = prev.view; rowTx = prev.rowTx; rowIdx = prev.rowIdx; viewTy = prev.ty; paintNow();
        var el = prev.key && document.querySelector('[data-key="' + prev.key + '"]'); setFocus(el || firstIn($('inner')));
      }
      else if (view !== 'home') { wantContent = true; go('home'); }
      else { try { tizen.application.getCurrentApplication().exit(); } catch (err) {} }
    }
  });

  /* ---------- data loading ---------- */
  function homeChanged() { if (view === 'home' && !pl.on) paint(); }
  function loadHomeData() {
    get('/stream/featured-livestreams/en', function (err, d) {
      cache.featured = err ? [] : ((d && d.data) || []).map(fromLivestream).filter(function (i) { return i.slug; });
      homeChanged();
    });
    livestreams('page=1', function (err, items) { cache.popular = err ? [] : items; homeChanged(); });
    get('/api/v1/categories/top', function (err, d) { cache.topcats = err ? [] : (Array.isArray(d) ? d : (d && d.data) || []); homeChanged(); });
  }
  function refreshFavs() {
    favs.forEach(function (s) { fetchChannel(s, function () { if (!pl.on && (view === 'home' || view === 'following')) paint(); }); });
  }

  if (latencyPref() === 'lowest') ensureHls(function () {});
  paintNow();
  loadHomeData();
  refreshFavs();
  importFollows(true);
  // Refresh every 2 minutes, but never while the featured preview is playing (a repaint would interrupt it).
  setInterval(function () { if (!document.hidden && !pl.on && !pv.on) { loadHomeData(); refreshFavs(); } }, 120000);
  // When you leave the app (Home button, another app), stop the preview and any video work.
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { stopPreview(); if (pl.on) vStop(); }   // free the TV's player while away
    else if (pl.on) goLive();
  });
})();

window.KICKTV_STARTED = true;
