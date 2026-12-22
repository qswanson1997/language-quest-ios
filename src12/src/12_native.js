/* ===== Language Quest — the iPhone app bridge: progress backup, haptics, share, review =====
   Loads after world.js and before play.js. The same page runs in the App Store app (inside a WKWebView) and in a normal browser.
   In a browser, and inside an older build of the app, there is no bridge: every call below then does nothing, quietly.
   Nothing here uses the network.

   The app side (ios/App/LanguageQuestApp.swift) sets, before the page's own script runs:
     window.__LQ_NATIVE = { v: 1, caps: { backup: 1, haptic: 1, share: 1, review: 1 } }
     window.__LQ_BACKUP = '<the saved game as a JSON string>'      (only if the app holds a copy)
   and listens on window.webkit.messageHandlers.lq for { t: 'backup' | 'haptic' | 'share' | 'review', ... }.

   Which save wins is decided in core2.js (saveRank / saveNewer): a higher reset count (save.rst) first, then the fuller save
   (all learners counted; with more than one learner the app is sent packSave()'s envelope).
   An empty web store is never read as "the player erased it": only the Erase button (Native.didReset) raises save.rst. */
window.Native = (function () {
  const info = () => { try { const n = window.__LQ_NATIVE; return n && typeof n === 'object' ? n : null; } catch (e) { return null; } };
  const port = () => { try { const w = window.webkit, h = w && w.messageHandlers && w.messageHandlers.lq; return h && h.postMessage ? h : null; } catch (e) { return null; } };
  /* has(): is the app bridge there?  has('share'): does this build of the app know that message? */
  const has = cap => { const h = port(), n = info(); if (!h || !n) return false; return !cap || !!(n.caps && n.caps[cap]); };
  const post = m => { try { const h = port(); if (!h) return false; h.postMessage(m); return true; } catch (e) { return false; } };
  const num = v => typeof v === 'number' && v > 0 && isFinite(v) ? Math.floor(v) : 0;

  /* ---------- progress backup ---------- */
  let timer = 0, dirty = false, sent = '', wasReset = false;
  let gen = 0, top = null, vibOff = false;                    // reset count; the fullest save seen this session; the Vibration choice (kept across Erase)
  try { gen = num(save.rst); top = saveRank(save); vibOff = save.vib === false; } catch (e) { }
  const behind = (a, b) => a[0] !== b[0] ? a[0] < b[0] : a[1] < b[1];
  function flush() {
    clearTimeout(timer); timer = 0; if (!dirty) return; dirty = false;
    if (!has('backup')) return;
    try {
      const r = saveRank(save);
      if (top && behind(r, top) && !wasReset) return;         // never replace a fuller backup with an emptier save
      top = r;
      const json = packSave(save); if (!wasReset && json === sent) return;
      if (post({ t: 'backup', json: json, reset: wasReset })) { sent = json; wasReset = false; }
    } catch (e) { }
  }
  /* called by persist() every time the game saves: copies the save to the app's own storage a moment later */
  function backup() { try { vibOff = save.vib === false; } catch (e) { } dirty = true; if (wasReset) flush(); else if (!timer) timer = setTimeout(flush, 1500); }
  /* called by the Erase button, after the new empty save is made and before it is stored */
  function didReset(s) { try { gen = Math.max(gen, num(s.rst)) + 1; s.rst = gen; if (vibOff) s.vib = false; top = null; wasReset = true; } catch (e) { } }
  /* leaving the app or the page: store now, do not wait */
  function leave() { dirty = true; flush(); }
  try {
    document.addEventListener('visibilitychange', function () { if (document.hidden) leave(); });
    window.addEventListener('pagehide', leave);
  } catch (e) { }
  /* the app calls this when it stops being the front app without being hidden (app switcher, Control Centre, a phone call) */
  function onInactive() {
    try { if (typeof R !== 'undefined' && R && !G.paused && R.state !== 'camp' && R.state !== 'pause') pauseCard(); } catch (e) { }
    try { persist(); } catch (e) { }
    leave();
  }
  /* ---------- backup self-test (for the person checking a new build of the app; players never see it) ----------
     In Settings, tap the word "Settings" five times. The saved game is moved aside in web storage (never deleted), the app loads the
     page again, and the page must get the progress back from the app's own copy. If it does not, the moved copy is put back. */
  const TKEY = SAVE_KEY + '_test', TMSG = SAVE_KEY + '_testmsg'; let testMsg = '';
  try {
    const t = localStorage.getItem(TKEY);
    if (t != null) {
      const old = readSave(t);
      if (saveFrom === 'backup' && old && !saveNewer(old, save)) { localStorage.removeItem(TKEY); testMsg = 'pass'; }
      else if (old) {                                         // it did not come back: put the moved copy back, then start again
        save = Object.assign({ stars: [], unlocked: 0, mi: {}, sparks: 0, sound: true, music: true, pace: '', big: false, tut: 0 }, old);
        localStorage.setItem(SAVE_KEY, t);
        if (localStorage.getItem(SAVE_KEY) === t) { localStorage.removeItem(TKEY); localStorage.setItem(TMSG, 'fail'); location.reload(); }
      } else localStorage.removeItem(TKEY);
    } else if (localStorage.getItem(TMSG)) { localStorage.removeItem(TMSG); testMsg = 'fail'; }
  } catch (e) { }
  function selfTest() {
    try {
      if (!has('backup') || (typeof R !== 'undefined' && R)) return false;
      persist(); dirty = true; flush();                       // the app's copy is now up to date
      const cur = localStorage.getItem(SAVE_KEY); if (!cur || !readSave(cur)) return false;
      localStorage.setItem(TKEY, cur); if (localStorage.getItem(TKEY) !== cur) { localStorage.removeItem(TKEY); return false; }
      localStorage.removeItem(SAVE_KEY);
      Storage.prototype.setItem = function () { };            // nothing may write the save again before the page is loaded afresh
      post({ t: 'reload' }); setTimeout(function () { try { location.reload(); } catch (e) { } }, 2500);
      return true;
    } catch (e) { return false; }
  }
  function testCard() {
    try {
      dlg('Backup test', testMsg === 'pass' ? '<h2>Backup test passed</h2><p class="lead">The saved game was moved aside and came back from the app’s own copy.</p>'
        : '<h2>Backup test did not pass</h2><p class="lead">The app’s copy did not come back. Your progress was put back. Nothing was lost.</p>', '<button class="btn pri" data-act="close">Close</button>');
    } catch (e) { }
  }
  if (testMsg) setTimeout(testCard, 1200);
  let taps = 0, tapAt = 0;
  try {
    document.addEventListener('click', function (e) {
      if (!has('backup') || !e.target || !e.target.closest || !e.target.closest('.setp:not(.tvp) .bar h2')) return;
      const now = performance.now(); taps = now - tapAt < 3000 ? taps + 1 : 1; if (taps === 1) tapAt = now;
      if (taps >= 5) { taps = 0; selfTest(); }
    });
  } catch (e) { }
  try { if (saveFrom === 'backup') persist(); } catch (e) { }   // progress came back from the app's copy: put it in web storage again

  /* ---------- haptics (a small buzz) ----------
     In the app: iPhone haptics. In a browser: navigator.vibrate where it exists (Android). Off when the player turns Vibration off
     and when the device asks for reduced motion. It does not follow the Sound setting: a phone with sound off is where a buzz helps most. */
  const BUZZ = { ok: 25, no: [30, 40, 30], bump: 40, tick: 15, spark: 0, done: [20, 70, 30] };      // browser patterns (ms); 0 = app only
  const canBuzz = () => { try { return has('haptic') || typeof navigator.vibrate === 'function'; } catch (e) { return false; } };
  let lastAny = -1e9; const lastOf = {};
  function haptic(kind) {
    try {
      if (!BUZZ.hasOwnProperty(kind) || save.vib === false || G.reduce) return false;
      const now = performance.now(), light = kind === 'spark' || kind === 'tick';
      if (light ? now - lastAny < 120 : now - (lastOf[kind] || -1e9) < 90) return false;      // a line of sparks is a few soft ticks, never a buzz
      if (has('haptic')) { if (!post({ t: 'haptic', k: kind })) return false; }
      else if (BUZZ[kind] && navigator.vibrate) navigator.vibrate(BUZZ[kind]);
      else return false;
      lastAny = now; lastOf[kind] = now; return true;
    } catch (e) { return false; }
  }
  /* the game's old vib(ms) calls come through here: a name, or the old numbers */
  function vib(n) { return haptic(typeof n === 'string' ? n : Array.isArray(n) ? 'no' : n >= 40 ? 'bump' : n >= 25 ? 'ok' : 'tick'); }

  /* ---------- buttons this file adds (Settings: Vibration; My words: Share) ---------- */
  let hooked = false;
  function hook() {
    if (hooked) return; hooked = true;
    try {
      ACT.setvib = function (a) { save.vib = a !== 'off'; persist(); refreshSet('setvib', a); if (save.vib) haptic('ok'); };
      ACT.share = function (a, b) { share(b); };
    } catch (e) { }
  }
  function setHtml() {
    try {
      if (!canBuzz()) return ''; hook();
      return '<div class="set"><h3>Vibration</h3>' + seg('Vibration', 'setvib', save.vib === false ? 'off' : 'on', [['on', 'On'], ['off', 'Off']]) + '<p>A small buzz when you answer.</p></div>';
    } catch (e) { return ''; }
  }

  /* ---------- share a progress picture ---------- */
  let webOk = null;
  function canWebShare() {
    if (webOk === null) {
      webOk = false;
      try { if (navigator.share && navigator.canShare) webOk = !!navigator.canShare({ files: [new File([new Uint8Array([137, 80, 78, 71])], 'language-quest.png', { type: 'image/png' })] }); } catch (e) { webOk = false; }
    }
    return webOk;
  }
  const stats = () => {
    let trails = 0, stars = 0, words = 0;
    try { for (let i = 0; i < TRAILS.length; i++) { const v = Math.min(3, num(save.stars[i])); if (v) { trails++; stars += v; } } words = WORDS.filter(known).length; } catch (e) { }
    return { trails: trails, stars: stars, words: words, nT: TRAILS.length, nW: NW };
  };
  function shareBtn() {
    try {
      if (!(has('share') || canWebShare())) return ''; const s = stats(); if (!s.trails && !s.words) return ''; hook();
      return '<button class="shareb" data-act="share" aria-label="Share a picture of my progress"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 15V4M7.500 8 12 3.500 16.500 8" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11.500H5a1.500 1.500 0 0 0-1.500 1.500v6A1.500 1.500 0 0 0 5 20.500h14a1.500 1.500 0 0 0 1.500-1.500v-6a1.500 1.500 0 0 0-1.500-1.500h-1" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>Share</button>';
    } catch (e) { return ''; }
  }
  /* The picture: numbers and English only. No name, no Native-language words (so nothing can be mis-drawn in an image). */
  function drawCard() {
    const W = 1080, H = 1350, c = mkc(W, H), x = c.getContext('2d'), s = stats(), rnd = rng(7);
    const serif = '"LQ Head","Fraunces",Georgia,"Times New Roman",serif';
    const rr = (px, py, w, h, r) => { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); };
    const icon = (d, cx, cy, size, fill, stroke) => { try { const p = new Path2D(d), k = size / 24; x.save(); x.translate(cx - size / 2, cy - size / 2); x.scale(k, k); x.fillStyle = fill; x.fill(p); if (stroke) { x.strokeStyle = stroke; x.lineWidth = 1.4; x.lineJoin = 'round'; x.stroke(p); } x.restore(); } catch (e) { } };
    /* night sky over the bay */
    let g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b2347'); g.addColorStop(.45, '#1a2440'); g.addColorStop(1, '#0d1a29'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 90; i++) { const px = rnd() * W, py = rnd() * 800, r = 1.2 + rnd() * 2.2; if (py > 70 && py < 360 && px > 60 && px < W - 60) continue; x.globalAlpha = .25 + rnd() * .5; x.fillStyle = '#fff3d6'; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); }
    x.globalAlpha = 1;
    /* far shore, water, near shore */
    const HZ = 985;
    const ridge = (y0, amp, col, seed, trees) => {
      const r2 = rng(seed); x.fillStyle = col; x.beginPath(); x.moveTo(0, HZ + 2); let px = 0; const pts = [];
      while (px <= W + 40) { const y = y0 - amp * (.5 + .5 * Math.sin(px * .006 + seed)) - r2() * amp * .25; pts.push([px, y]); x.lineTo(px, y); px += 36 + r2() * 30; }
      x.lineTo(W, HZ + 2); x.closePath(); x.fill();
      if (trees) pts.forEach(p => { const h = trees * (.6 + r2() * .7), w = h * .34; x.beginPath(); x.moveTo(p[0], p[1] - h); for (let k = 1; k <= 4; k++) { const yy = p[1] - h + h * k / 4, ww = w * k / 4; x.lineTo(p[0] + ww, yy); x.lineTo(p[0] + ww * .45, yy); } for (let k = 4; k >= 1; k--) { const yy = p[1] - h + h * k / 4, ww = w * k / 4; x.lineTo(p[0] - ww * .45, yy); x.lineTo(p[0] - ww, yy); } x.closePath(); x.fill(); });
    };
    ridge(HZ - 50, 60, '#232f50', 3, 0); ridge(HZ - 6, 34, '#162341', 11, 62);
    g = x.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, '#1d3050'); g.addColorStop(1, '#0f1c30'); x.fillStyle = g; x.fillRect(0, HZ, W, H - HZ);
    x.strokeStyle = 'rgba(160,190,230,.16)'; x.lineWidth = 3; x.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const py = HZ + 14 + rnd() * 90, px = rnd() * W, w = 40 + rnd() * 110; x.beginPath(); x.moveTo(px, py); x.lineTo(px + w, py); x.stroke(); }
    x.fillStyle = '#0b1522'; x.beginPath(); x.moveTo(0, H); x.lineTo(0, 1150); x.bezierCurveTo(260, 1085, 520, 1075, 760, 1105); x.bezierCurveTo(900, 1122, 1000, 1150, W, 1140); x.lineTo(W, H); x.closePath(); x.fill();
    /* the campfire and its sparks */
    const fx = 540, fy = 1100;
    g = x.createRadialGradient(fx, fy - 40, 10, fx, fy - 40, 330); g.addColorStop(0, 'rgba(255,176,64,.5)'); g.addColorStop(.4, 'rgba(255,150,50,.16)'); g.addColorStop(1, 'rgba(255,150,50,0)'); x.fillStyle = g; x.fillRect(fx - 340, fy - 380, 680, 680);
    x.strokeStyle = '#5a3418'; x.lineWidth = 20; x.beginPath(); x.moveTo(fx - 78, fy + 6); x.lineTo(fx + 78, fy - 16); x.moveTo(fx - 78, fy - 16); x.lineTo(fx + 78, fy + 6); x.stroke();
    try { icon(FLAMEP, fx, fy - 70, 150, '#f08a1d', '#ffd36a'); icon(FLAMEP, fx, fy - 46, 82, '#ffd65a'); } catch (e) { }
    try { [[-118, -200, 30], [96, -250, 38], [-40, -310, 24], [150, -150, 22], [-170, -110, 20], [30, -400, 20]].forEach(p => { x.globalAlpha = .95; icon(SPARKP, fx + p[0], fy + p[1], p[2], '#ffd45c'); }); } catch (e) { }
    x.globalAlpha = 1;
    /* title */
    x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    x.font = '800 128px ' + serif; x.fillStyle = 'rgba(0,0,0,.35)'; x.fillText('Language Quest', W / 2, 206); x.fillStyle = '#fff'; x.fillText('Language Quest', W / 2, 198);
    x.strokeStyle = '#f3b62a'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); { const k = 2.7, ox = W / 2 - 60 * k, oy = 240; x.moveTo(ox + 2 * k, oy + 6 * k); let cx = 2; for (let i = 0; i < 6; i++) { const up = i % 2 === 0 ? -6 : 6; x.bezierCurveTo(ox + (cx + 7) * k, oy + (6 + up) * k, ox + (cx + 12) * k, oy + (6 + up) * k, ox + (cx + 19) * k, oy + 6 * k); cx += 19; } } x.stroke();
    x.font = '700 40px ' + FONT; x.fillStyle = '#ffe9b8'; x.fillText('Learn the words of Shoalwater Bay', W / 2, 338);
    /* three numbers */
    const tiles = [[s.trails, 'of ' + s.nT, 'trails', 'finished'], [s.words, 'of ' + s.nW, 'words', 'learned'], [s.stars, 'of ' + s.nT * 3, 'stars', 'earned']];
    const tw = 300, th = 360, gap = 30, x0 = (W - tw * 3 - gap * 2) / 2, y0 = 410;
    tiles.forEach((t, i) => {
      const tx = x0 + i * (tw + gap), cx = tx + tw / 2;
      x.fillStyle = 'rgba(0,0,0,.3)'; rr(tx, y0 + 10, tw, th, 44); x.fill();
      x.fillStyle = '#fffaf0'; rr(tx, y0, tw, th, 44); x.fill();
      x.strokeStyle = '#f3b62a'; x.lineWidth = 5; rr(tx + 2.5, y0 + 2.5, tw - 5, th - 5, 42); x.stroke();
      x.fillStyle = '#6b3a1c'; x.font = '800 138px ' + serif; x.fillText(String(t[0]), cx, y0 + 158);
      x.fillStyle = '#5d4937'; x.font = '700 36px ' + FONT; x.fillText(t[1], cx, y0 + 212);
      x.fillStyle = '#2a170c'; x.font = '800 42px ' + FONT; x.fillText(t[2], cx, y0 + 280); x.fillText(t[3], cx, y0 + 328);
      if (i === 2) try { icon(STARP, tx + tw - 50, y0 + 52, 46, '#f3b62a', '#a66a06'); } catch (e) { }
    });
    /* credit */
    x.fillStyle = '#fff'; x.font = '800 42px ' + FONT; x.fillText('Created by Quintin Johnson-Swanson', W / 2, 1248);
    x.fillStyle = '#ffe9b8'; x.font = '700 38px ' + FONT; x.fillText('Shoalwater Bay Indian Tribe', W / 2, 1304);
    return c;
  }
  let shareAt = -1e9;
  function share(btn) {
    try {
      const now = performance.now(); if (now - shareAt < 1500) return false; shareAt = now;      // one sheet per tap
      const url = drawCard().toDataURL('image/png'), b64 = url.slice(url.indexOf(',') + 1); if (!b64) return false;
      if (has('share')) {
        let r = null; try { const q = btn && btn.getBoundingClientRect ? btn.getBoundingClientRect() : null; if (q) r = { x: q.left, y: q.top, w: q.width, h: q.height }; } catch (e) { }
        return post({ t: 'share', png: b64, rect: r });
      }
      if (!canWebShare()) return false;
      const bin = atob(b64), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      const p = navigator.share({ files: [new File([u8], 'language-quest.png', { type: 'image/png' })] }); if (p && p.catch) p.catch(function () { });
      return true;
    } catch (e) { return false; }
  }

  /* ---------- App Store review prompt ----------
     Apple's own prompt, once per install (the app keeps the record), only after the first chapter is finished,
     and only while the player is resting on the title screen or the trail map with no card open. */
  let asked = false, revT = 0;
  const ch1 = () => { try { for (let i = 0; i < 10; i++) if (!(save.stars[i] > 0)) return false; return true; } catch (e) { return false; } };
  const resting = () => { try { return !R && !modal.classList.contains('on') && scr.classList.contains('on') && !!(scr.querySelector('.title') || scr.querySelector('.mapp')); } catch (e) { return false; } };
  function review() { if (asked || !has('review') || !ch1() || !resting()) return false; asked = true; return post({ t: 'review' }); }
  try { document.addEventListener('click', function () { if (asked || !has('review')) return; clearTimeout(revT); revT = setTimeout(review, 1400); }); } catch (e) { }

  return { has: has, haptic: haptic, vib: vib, share: share, review: review, backup: backup, flush: flush, didReset: didReset, onInactive: onInactive, setHtml: setHtml, shareBtn: shareBtn, card: drawCard, stats: stats, selfTest: selfTest };
})();

/* perf.js — memory and frame-rate housekeeping (1.1 performance pass). Nothing here draws or changes a picture.
   Loads after world.js / fx.js / life.js and before play.js; road.js and tide.js load later, so their functions are wrapped at boot (perfBoot, called from main.js).

   WHY: every trail paints its own scenery, sky, ground, path, tide flats and three or four signs for every question into offscreen canvases
   (about 100 MB of them for one trail on a 2x phone, 150 MB on a 3x phone). The old ones were simply dropped for the browser to collect "sometime".
   Chrome collects them quickly. Safari / WKWebView on an iPhone can be slow to, it counts every canvas it has not collected yet against a fixed
   limit, and iOS closes an app's web view that uses too much memory (the player sees the game start over). So the game now hands the memory of a
   picture back the moment it stops using it, by shrinking the canvas to 1 x 1.
   (1 x 1 and not 0 x 0: drawing an empty canvas is an error that would stop the frame; a stray 1 x 1 picture just draws nothing.)

   Test overrides: window.LQQ = 'lock' holds the quality steps off (for measuring); window.LQPLUS = 1 pretends to be an iPhone "Plus" screen. */
const PF = { pend: [], signs: [], freed: 0 };
function cvFree(c) { if (c && c !== cv && c.getContext && (c.width > 1 || c.height > 1)) { PF.freed += c.width * c.height; c.width = 1; c.height = 1; } }
function spFree(s) { if (!s) return; cvFree(s.cv); if (s.lv) for (const c of s.lv) cvFree(c); if (s.fl) for (const c of s.fl) cvFree(c); cvFree(s.un); }

/* ---------- 1. a trail's scenery: handed back once nothing on the road uses it ---------- */
/* The old trail's sprites cannot be shrunk the moment the new trail is set up: when the screen turns (resize) the things already on the road are
   moved over to the new sprites just afterwards. So the old set waits here, and the first frame that finds none of its sprites on the road lets it go. */
function perfSweep() {
  if (PF.pend.length) {
    const live = new Set(); for (const o of G.objs) if (o.sp) live.add(o.sp);
    const cur = G.th && G.th.sp;
    PF.pend = PF.pend.filter(set => {
      if (set === cur) return false;
      for (const n in set) for (const s of set[n]) if (live.has(s)) return true;       // still on the road: wait
      for (const n in set) for (const s of set[n]) spFree(s); return false;
    });
  }
  /* signs: three painted boards for every question, and one or two more when it is answered. A board is let go when no gate holds it any more. */
  if (PF.signs.length) {
    const g = G.run && G.run.gate, used = new Set(); if (g && g.signs) for (const c of g.signs) used.add(c);
    for (const o of G.objs) if (o.signs) for (const c of o.signs) used.add(c);
    let k = 0; for (const c of PF.signs) { if (used.has(c)) PF.signs[k++] = c; else cvFree(c); } PF.signs.length = k;
  }
}
(G.hooks || (G.hooks = [])).push(perfSweep);
{
  const st0 = setTheme;
  setTheme = function (ti) { const old = G.th && G.th.sp, life = RD.life && RD.life.sp; st0(ti); if (old && old !== G.th.sp) PF.pend.push(old); if (life && (!RD.life || life !== RD.life.sp)) PF.pend.push(perfLife(life)); };
  const ms0 = makeSign;
  makeSign = function (opt, kind, state) { const c = ms0(opt, kind, state); PF.signs.push(c); return c; };
}
/* the little wildlife sprites of a land trail (life.js) are kept as {name: sprite}; the waiting list wants {name: [sprites]} */
function perfLife(sp) { const o = {}; for (const n in sp) o[n] = [sp[n]]; return o; }

/* ---------- 2. the big painted backdrops: replaced in one go, so the old ones can be handed back at once ---------- */
function perfBoot() {
  if (PF.boot) return; PF.boot = 1;
  const bc0 = buildCaches;
  buildCaches = function () {
    const R = RD, old = [G.back, G.cl, G.ground, G.hz, G.fogB, G.farB, R.can], cls = R.cls, tex = R.tex;
    bc0();
    const th = G.th; if (!th || !G.W) return;
    const now = [G.back, G.cl, G.ground, G.hz, G.fogB, G.farB, R.can];
    for (const c of old) if (c && now.indexOf(c) < 0) cvFree(c);
    if (cls && cls !== R.cls) for (const c of cls) cvFree(c.c);
    if (tex && tex !== R.tex) for (const c of tex.lv) cvFree(c);
    if (th.water) {                                         /* on the water there is no path: its painted surface (28 MB on a 3x phone) and the kept still-frame of the land are not needed */
      if (R.tex) { for (const c of R.tex.lv) cvFree(c); R.tex = null; R.texFor = null; }
      if (R.kc) { cvFree(R.kc); R.kc = null; R.kk = null; R.kth = null; R.kkey = NaN; }
      if (R.cls && R.cls.length) { for (const c of R.cls) cvFree(c.c); R.cls = []; }      /* the land trails' clouds and forest boughs */
      if (R.can) { cvFree(R.can); R.can = null; }
    }
    if (R.sq && R.sqFor !== th) { cvFree(R.sq); R.sq = null; }      /* the far rain squall belongs to one trail's sky */
  };
  /* the tide flats' shells, pools and eelgrass: painted for one trail */
  if (typeof tideSetup === 'function') {
    const ts0 = tideSetup;
    tideSetup = function (th) { const art = TIDE.art; ts0(th); if (art && art !== TIDE.art) for (const n in art) { const a = art[n]; if (Array.isArray(a)) for (const s of a) spFree(s); } };
  }
}

/* ---------- 3. how sharp the canvas may be on one family of older phones ---------- */
/* iPhone 6s Plus / 7 Plus / 8 Plus (2-3 GB of memory): the page is told the screen is 3x (1242 x 2208), but the glass has 1080 x 1920 dots, which is 2.6x.
   Painting at 2.6x fills every dot the screen has, uses a quarter fewer pixels each frame, and keeps scenery at the sizes version 1.0 used (about 40 MB less). */
function dprMax() {
  try {
    if (window.LQPLUS) return 2.6;
    const s = window.screen, a = Math.min(s.width, s.height), b = Math.max(s.width, s.height);
    if ((window.devicePixelRatio || 1) === 3 && a === 414 && b === 736) return 2.6;
  } catch (e) { }
  return 3;
}

/* ---------- 4. quality steps when frames are slow — and telling a slow phone from a phone that is being held at 30 frames a second ---------- */
/* The steps are the ones version 1.0 had: first FX.lite (no drifting mist, fewer small things, no colour filter on the canvas), then the canvas half a step
   less sharp, each taken once and never taken back while the game is slow, so the picture cannot flicker between two qualities.
   New: iPhone Low Power Mode (and a page inside another site's frame before the first tap) gives a page only 30 frames a second however little work
   it does. Version 1.0 read that as "slow" and stepped all the way down for nothing: paler colours and a soft picture, at the same 30 frames.
   Now, when frames arrive at a steady 30 a second, the first step is a trial: if the next two seconds are no faster, the phone was being held, not struggling:
   the step is undone, once, and the picture is left alone at full quality for the rest of the session. */
const QL = { n: 0, sum: 0, fast: 0, bad: 0, probe: null, lock: false, steps: 0, warm: 1 };
function qualityLite(on, cls) { FX.lite = on ? 1 : 0; if (cls) document.documentElement.classList.toggle('lite', !!on); }
function qualityTick(dt) {
  const Q = QL; if (Q.lock || window.LQQ === 'lock' || !(dt > 0)) return;
  Q.sum += dt; if (dt < .025) Q.fast++; if (++Q.n < 40 || Q.sum < 2) return;      /* judged over two seconds of play at a time (longer when frames are very slow) */
  const avg = Q.sum / Q.n, held = avg > .0315 && avg < .0355 && Q.fast < Q.n * .05; Q.n = 0; Q.sum = 0; Q.fast = 0;      /* held: nearly every frame is two screen refreshes long */
  if (Q.warm) { Q.warm = 0; return; }                        /* the first two seconds after the page opens are not judged */
  const P = Q.probe;
  if (P) {
    Q.probe = null;
    if (held && avg > P.avg * .93) {                         /* a third fewer pixels and fewer effects bought nothing: undo, and stop looking */
      qualityLite(P.lite, true); if (G.dprCap !== P.cap) { G.dprCap = P.cap; resize(); } Q.lock = true; return;
    }
    if (FX.lite) document.documentElement.classList.add('lite');                                 /* it did help: keep it (the colour filter goes now) */
    return;
  }
  const a2 = held ? .0333 : avg;                             /* a steady 30 is 33.3 ms: a little timer wobble must not push a 2x phone over the 34 ms line */
  const wantLite = !FX.lite && a2 > .0215, wantDpr = a2 > (G.dpr > 2 ? .022 : .034) && (G.dprCap || 3) > 1 && G.dpr > 1;
  if (!wantLite && !wantDpr) { Q.bad = 0; return; }
  if (++Q.bad < 2) return; Q.bad = 0;                        /* slow for two looks in a row (four seconds), not one hiccup */
  if (held && !Q.steps) Q.probe = { avg, lite: FX.lite || 0, cap: G.dprCap };
  Q.steps++;
  if (wantLite) qualityLite(1, !Q.probe);                    /* during a trial the colour filter stays, so nothing on screen changes colour and back */
  if (wantDpr) { G.dprCap = Math.max(1, G.dpr - .5); resize(); }
}

