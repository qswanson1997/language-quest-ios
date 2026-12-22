/* ===== Language Quest 1.1 — Daily Tide =====
   One short trail a day: six signs from the words most due for review, on a trail the player has already finished,
   picked by the day, with that day's weather and tide. No new words and no new-word cards.
   A missed day costs nothing: the game counts tides played and never a streak.
   Saved (add-only):  save.dt = { last: day of the last tide played, days: recent days played (at most 14), n: tides played }
   The old "Warm up: 3 words" is folded into this: the 'warm' way of starting a trail now starts the Daily Tide
   (save.warm is still written and never read here).
   Test override: window.LQDAY = <day number> stands in for today.
   This file loads before play2.js, so nothing here may run until the game has booted (it is all inside functions). */
const Daily = {
  KEEP: 14, GIFT: 10, BIG: 30, EVERY: 5, NEED_TRAILS: 3, NEED_WORDS: 6, cur: null, shown: -1, _w: false,
  day() { const o = window.LQDAY; return o != null && o !== '' && isFinite(+o) ? Math.floor(+o) : Progress.day(); },
  /* repair gently, only ever add */
  fix() {
    fixSave(); let d = save.dt; if (!d || typeof d !== 'object' || Array.isArray(d)) d = save.dt = {};
    const n0 = v => { v = Math.floor(+v); return v > 0 && v < 1e7 ? v : 0; };
    let a = Array.isArray(d.days) ? d.days.map(n0).filter(v => v > 0) : [];
    a = a.filter((v, i) => a.indexOf(v) === i).sort((x, y) => x - y); if (a.length > this.KEEP) a = a.slice(a.length - this.KEEP);
    d.days = a; d.last = n0(d.last); d.n = Math.max(n0(d.n), a.length); return d;
  },
  /* Daily Tide stays out of the way until the player has finished three trails and met six words */
  on() { this.fix(); return save.stars.filter(Boolean).length >= this.NEED_TRAILS && WORDS.filter(known).length >= this.NEED_WORDS; },
  doneToday() { return this.fix().last === this.day(); },
  played(day) { return this.fix().days.indexOf(day) >= 0; },
  /* the trail and the sky for a day: the same all day, different from the day before.
     Half the days keep the trail's own sky; a king tide storm only now and then, and only on the coast. */
  pick(day, depth) {
    const fin = TRAILS.filter(t => save.stars[t.i] > 0).map(t => t.i); if (!fin.length) return null;
    const modeOf = i => (LOOK[i] || {}).mode || TRAILS[i].mode, coast = i => /^(bay|beach|river)$/.test(modeOf(i));
    const r = hash(day * 1.618 + 7.3); let wx = r < .5 ? '' : r < .68 ? 'day' : r < .82 ? 'overcast' : r < .93 ? 'rain' : 'storm', list = fin;
    if (wx === 'storm') { const c = fin.filter(coast); if (c.length) list = c; else wx = 'rain'; }
    let k = Math.floor(hash(day * 2.71 + 1.9) * list.length) % list.length;
    if (list.length > 1 && (depth == null ? 3 : depth) > 0) { const y = this.pick(day - 1, (depth == null ? 3 : depth) - 1); if (y && y.ti === list[k]) k = (k + 1) % list.length; }
    const ti = list[k]; return { ti, wx: wx || (LOOK[ti] || {}).sky || TRAILS[ti].sky };
  },
  /* the day's tide: the same water level every time the day's trail is opened */
  wrap() {
    if (this._w) return; this._w = true; const t0 = tideStart;
    tideStart = function () { t0(); const c = Daily.cur; if (c && c.live) { c.live = false; TIDE.ph = hash(c.day * 1.37 + 5.1) * TAU; tideCalc(0); } };
  },
  /* six signs, a stretch of sparks in the middle, then the fire. About two minutes on Easy pace. */
  plan() {
    this.wrap(); this.cur = null; this.fix();
    const day = this.day(), p = this.pick(day), kn = WORDS.filter(known);
    if (!p || kn.length < this.NEED_WORDS) return Learn.warmup();
    let pool = Learn.order(kn, 1.5).slice(0, 6);
    const wl = Learn.wild(p.ti, WORDS.filter(w => pool.indexOf(w) < 0));          // one of today's words may be an animal that lives here
    pool = shuffle(pool.filter(w => w !== wl));
    const g = (w, j) => { const b = Learn.box(w), qt = b <= 1 ? 'M' : b >= 3 ? 'R' : j % 2 ? 'R' : 'M'; return { t: 'gate', w, qt, review: true, pic: qt === 'R' && b >= 3 }; };
    const row = w => ({ t: 'gate', w, qt: 'M', review: true, pick: true }), run = f => ({ t: 'run', form: f });
    const kind = ((day % 3) + 3) % 3, steps = [], rest = pool.slice();
    if (kind === 1) { rest.splice(0, 3).forEach(w => steps.push(row(w))); steps.push(run('weave')); }
    else { rest.splice(0, kind ? 2 : 3).forEach((w, j) => steps.push(g(w, j))); steps.push(run(kind ? 'weave' : '')); }
    rest.forEach((w, j) => steps.push(g(w, j + 1)));
    if (wl) steps.push({ t: 'gate', w: wl, qt: 'R', wild: true, review: true });
    steps.push({ t: 'camp' });
    return this.cur = { fresh: [], steps, pool: wl ? pool.concat([wl]) : pool, warm: true, daily: true, ti: p.ti, wx: SKY[window.LQWX] ? window.LQWX : p.wx, day, live: true };
  },
  /* one tap on the title screen */
  start() { if (R) return; if (!this.on() || this.doneToday()) { showTitle(); return; } startTrail(0, 'warm'); },
  tip() { return this.cur && R && this.cur.steps === R.steps ? tideTip('Daily Tide: 6 words you know') : 'Daily Tide'; },
  /* at the fire: today is marked, the tide brings a few sparks, and every fifth tide brings more */
  done(r) {
    const c = this.cur; if (!c || !r || c.steps !== r.steps) return; const d = this.fix(), day = this.day();
    if (d.last === day) { r.dt = { again: true, n: d.n }; return; }
    d.last = day; if (d.days.indexOf(day) < 0) d.days.push(day); d.n++; this.fix();
    const big = d.n % this.EVERY === 0, gift = big ? this.BIG : this.GIFT; r.sparks += gift; r.dt = { gift, big, n: d.n };
  },
  /* the words under the stars on the results card */
  line(r) {
    const t = r && r.dt; if (!t) return 'Good practice. See you on the trail.';
    if (t.again) return 'Good practice. A new tide comes tomorrow.' + this.row(this.day()) + `<span class="dtn">Tides played: <b>${t.n}</b></span>`;
    return (t.big ? `Tide ${t.n}! The tide brought a gift: <b>${t.gift}</b> sparks.` : `The tide brought you <b>${t.gift}</b> sparks. Come back tomorrow.`) + this.row(this.day())
      + `<span class="dtn">Tides played: <b>${t.n}</b>${(t.n + 1) % this.EVERY ? '' : ' · a gift comes next time'}</span>`;
  },
  /* seven small tide marks: the last six days and today */
  row(day) {
    const L = 'SMTWTFS'; let h = '<span class="dtrow" aria-hidden="true">';
    for (let d = day - 6; d <= day; d++) h += `<span class="dtm${this.played(d) ? ' on' : ''}${d === day ? ' now' : ''}"><svg viewBox="0 0 24 24" focusable="false"><path d="M4.500 13c2.500-3.400 5-3.400 7.500 0s5 3.400 7.500 0"/></svg><i>${L[((d + 4) % 7 + 7) % 7]}</i></span>`;
    return h + '</span>';
  },
  /* the title screen entry: a button until today's tide is played, then a quiet note */
  entry() {
    const day = this.day(), d = this.fix(), p = this.pick(day), row = this.row(day); this.shown = day;
    try { Promise.resolve().then(() => { const t = scr.querySelector('.title'); if (t && t.querySelector('.dt')) t.classList.add('hasdt'); }); } catch (e) { }      // lets the smallest screens make room (daily.css)
    if (d.last === day) return `<div class="dt done" role="group" aria-label="Today’s tide is done. Come back tomorrow. Tides played: ${d.n}."><span class="dti">${svg('check')}</span><span class="dtt"><b><span class="dtl">Today’s tide is done</span><span class="dts" aria-hidden="true">Tide done</span></b><small>Come back tomorrow</small></span>${row}</div>`;
    const gift = (d.n + 1) % this.EVERY === 0, name = p ? TRAILS[p.ti].name : '';
    return `<button class="dt" data-act="warm" aria-label="Daily Tide. Today: ${esc(name)}. Six words you know.${gift ? ' The tide brings a gift today.' : ''}"><span class="dti">${svg('play')}</span><span class="dtt"><b>Daily Tide${gift ? '<em>Gift today</em>' : ''}</b><small>Today: ${esc(name)}</small></span>${row}</button>`;
  }
};
/* the app is opened again on a new day while the title screen is still up: show the new day */
document.addEventListener('visibilitychange', () => {
  try { if (!document.hidden && !R && Daily.shown >= 0 && Daily.shown !== Daily.day() && scr.querySelector('.title') && !modal.classList.contains('on')) showTitle(); } catch (e) { }
});

/* fx.js — light and air over the finished scene: sun bloom, light shafts, glitter on the water, drifting mist,
   pollen in the sun, fireflies at dusk, leaves coming down in the forest. Looks only; skipped for reduced motion. */
const FX = { th: null, w: 0, h: 0, light: null, dot: null, star: null, fly: null, mist: null };
function fxGlow(n, stops) { const c = mkc(n, n), k = c.getContext('2d'), g = k.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); for (const [o, col] of stops) g.addColorStop(o, col); k.fillStyle = g; k.fillRect(0, 0, n, n); return c; }
function fxInit(th) {
  const sk = th.sky, W = G.W, H = G.H, warm = sk.warm || '#fff4d0'; FX.th = th; FX.w = W; FX.h = H;
  FX.dot = fxGlow(32, [[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,248,215,.55)'], [1, 'rgba(255,240,200,0)']]);
  FX.fly = fxGlow(32, [[0, 'rgba(250,255,200,1)'], [.2, 'rgba(215,255,120,.7)'], [1, 'rgba(160,230,60,0)']]);
  FX.star = fxGlow(48, [[0, 'rgba(255,255,255,.9)'], [.3, 'rgba(255,255,255,.22)'], [1, 'rgba(255,255,255,0)']]);
  { const k = FX.star.getContext('2d'), n = 48, c = 24; k.fillStyle = 'rgba(255,255,255,.95)'; k.beginPath(); k.moveTo(c, 2); k.quadraticCurveTo(c + 2, c - 2, n - 2, c); k.quadraticCurveTo(c + 2, c + 2, c, n - 2); k.quadraticCurveTo(c - 2, c + 2, 2, c); k.quadraticCurveTo(c - 2, c - 2, c, 2); k.fill(); }
  { const c = FX.mist = mkc(256, 64), k = c.getContext('2d'); k.translate(128, 32); k.scale(1, .25); const g = k.createRadialGradient(0, 0, 0, 0, 0, 128); g.addColorStop(0, rgba(sk.fog, .7)); g.addColorStop(.6, rgba(sk.fog, .25)); g.addColorStop(1, rgba(sk.fog, 0)); k.fillStyle = g; k.fillRect(-128, -128, 256, 256); }
  FX.light = null;      /* no sun glow, shafts or flare: removed at the owner's request */
}
/* the mist bands at the size they are shown (three soft strips; about 3.5 MB on a 2x phone, only on a misty trail) */
function fxBands(d) {
  if (FX.band) for (const c of FX.band) { c.width = 1; c.height = 1; }
  FX.band = []; FX.bandOf = FX.mist; FX.bandD = d;
  for (let i = 0; i < 3; i++) { const c = mkc(Math.round(G.W * (1.3 + i * .35) * d), Math.round(G.H * .13 * d)), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(FX.mist, 0, 0, c.width, c.height); FX.band.push(c); }
}
function drawFx(dt) {
  const th = G.th; if (!th || !th.sky || G.reduce || !G.run) return;
  /* a slow phone keeps the small sparkles and drops the full-screen light and mist: FX.lite is set by qualityTick (perf.js) */ if (FX.th !== th || FX.w !== G.W || FX.h !== G.H) fxInit(th);
  const sk = th.sky, W = G.W, H = G.H, hy = G.hy, t = G.t, lowq = !!FX.lite || (!!G.dprCap && G.dprCap < 2), wx = th.wx, dusk = wx === 'dusk' || wx === 'sunset', gh = H - hy;
  ctx.save();
  if (!FX.lite && sk.mist) { const a = sk.mist ? .4 : wx === 'dawn' || wx === 'gold' || wx === 'overcast' || sk.rain ? .2 : th.mode === 'forest' ? .15 : .08;       /* mist drifting along the far shore */
    const d = G.dpr; if (FX.bandOf !== FX.mist || FX.bandD !== d) fxBands(d); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a;
    for (let i = 0; i < 3; i++) { const w = W * (1.3 + i * .35), x = ((t * (5 + i * 4) + i * W * .7) % (W + w)) - w; ctx.drawImage(FX.band[i], Math.round((x + G.ox) * d), Math.round((hy - H * .035 + i * H * .03 + G.oy) * d)); } ctx.globalAlpha = 1; baseT(); }
  ctx.globalCompositeOperation = 'lighter';
  if (!sk.rain && !th.water) {
    const n = lowq ? 8 : 16;
    if (dusk) for (let i = 0; i < n; i++) {                           /* fireflies */
      const h1 = hash(i * 5.1 + 2), h2 = hash(i * 9.3 + 4), h3 = hash(i * 3.7 + 8), b = Math.max(0, Math.sin(t * (1 + h3 * 1.6) + i * 3)); if (b < .05) continue;
      const x = h1 * W + Math.sin(t * .4 + i) * W * .06, y = hy + gh * (.08 + h2 * .62) + Math.sin(t * .7 + i * 1.7) * H * .02, s = 9 + h3 * 11; ctx.globalAlpha = b * b * .95; ctx.drawImage(FX.fly, x - s / 2, y - s / 2, s, s);
    } else if (G.sunX != null || th.lk.canopy) for (let i = 0; i < n; i++) {     /* pollen and dust lit by the sun */
      const h1 = hash(i * 5.1 + 2), h2 = hash(i * 9.3 + 4), h3 = hash(i * 3.7 + 8), x = ((h1 * W + t * (7 + h3 * 13)) % (W + 40)) - 20, y = H * .97 - ((h2 * H + t * (4 + h3 * 8)) % (H * .9)) + Math.sin(t * .5 + i) * H * .02, s = 4 + h3 * 7, q = Math.sin(t * 1.3 + i * 2);
      ctx.globalAlpha = .14 + .3 * q * q; ctx.drawImage(FX.dot, x - s / 2, y - s / 2, s, s);
    } ctx.globalAlpha = 1; }
  ctx.globalCompositeOperation = 'source-over';
  if ((th.mode === 'forest' || th.lk.canopy) && !lowq && sk.rain !== 2) for (let i = 0; i < 7; i++) {      /* leaves coming down */
    const h1 = hash(i * 4.3 + 1), h2 = hash(i * 8.9 + 5), h3 = hash(i * 2.9 + 7), y = ((h2 * H + t * (24 + h3 * 22)) % (H * 1.1)) - H * .05, x = ((h1 * W + t * 7) % (W + 30)) - 15 + Math.sin(t * (.8 + h3) + i * 2) * 26;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + h3 * 2) + i); ctx.scale(1, .45 + .4 * Math.sin(t * 2.2 + i)); ctx.globalAlpha = .9; ctx.fillStyle = ['#c98a2b', '#8aa63c', '#b5651d', '#d9b23c'][i % 4]; ctx.beginPath(); ctx.ellipse(0, 0, 5.5, 2.6, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
(G.hooks || (G.hooks = [])).push(drawFx);
/* signs: a little paper and wood grain, lit from above */
{ const mk0 = makeSign; makeSign = function (opt, kind, state) { const c = mk0(opt, kind, state), k = c.getContext('2d'); k.save(); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = .45; k.fillStyle = grainPat(k); k.fillRect(0, 0, c.width, c.height); k.globalAlpha = 1;
  const g = k.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, 'rgba(255,250,230,.1)'); g.addColorStop(.4, 'rgba(255,250,230,0)'); g.addColorStop(.75, 'rgba(40,24,10,0)'); g.addColorStop(1, 'rgba(40,24,10,.1)'); k.fillStyle = g; k.fillRect(0, 0, c.width, c.height); k.restore(); return c; }; }

