/* ===== Language Quest — Camp: a place to spend fire points =====
   Every spark caught is also a fire point. save.sparks is the lifetime total (badges use it; it never goes down);
   save.spent is what has been spent; the difference is what there is to spend.
   Three things: an animal to travel beside you (once its word is met), a plain colour for the shirt and the canoe paddle
   (once that colour word is met), and embers used on the trail (Easy pace: fade out one wrong sign).
   No Native-language text is written here: words and pictures are looked up from the word data by kind and meaning. */
const Camp = {
  PAL: 100, COL: 30, EMBER: 5, FEED: 20,
  /* plain cloth colours, by the English meaning of the colour word */
  COLS: { red: '#c8372c', black: '#2a292d', white: '#f3eee2', yellow: '#eac63a', blue: '#2f6fc6', orange: '#e8862a', brown: '#7b4f2c' },
  DEF: '#b8402c', DEFP: '#8f5a30',
  cl: null, cw: null,                                        // the companion for land trails / canoe trails (a word, or null)
  bank() { fixSave(); return Math.max(0, save.sparks - save.spent); },
  /* 'w' lives in the water (canoe trails), 'l' on land (walking trails), 'b' a bird (every trail) */
  BIRDS: ['eagle', 'crow', 'jay', 'hawk', 'heron', 'duck', 'owl', 'gull', 'raven'],
  kind(w) { return /bird/i.test(w.category || '') || this.BIRDS.includes(Learn.norm(w.meaning)) ? 'b' : Learn.WATER.includes(Learn.norm(w.meaning)) ? 'w' : 'l'; },
  items() {
    if (this._it) return this._it; const N = Learn.norm, out = [];
    WORDS.forEach(w => { if (/animal|bird/i.test(w.category || '') && Icons.has(w.meaning)) out.push({ id: 'p' + w.id, t: 'pal', w, price: this.PAL, kind: this.kind(w) }); });
    WORDS.forEach(w => { if (/colou?r/i.test(w.category || '') && this.COLS[N(w.meaning)]) out.push({ id: 'c' + w.id, t: 'col', w, price: this.COL, hex: this.COLS[N(w.meaning)] }); });
    return this._it = out;
  },
  item(id) { return this.items().find(x => x.id === id) || null; },
  owns(it) { return !!save.shop.own[it.id]; },
  using(it) { const s = save.shop; return it.t === 'col' ? s.col === it.id : s.l === it.id || s.w === it.id; },
  /* things the player could get right now and has not yet seen on offer at Camp */
  /* everything with a price: companions and colours (their word must be known), and the things to wear, carry and paddle (wear.js) */
  offers() { return this.items().filter(it => known(it.w)).concat(Wear.items().filter(it => !Wear.free(it) && Wear.open(it)), Up.offers()); },
  fresh() { fixSave(); const b = this.bank(), s = save.shop; return this.offers().filter(it => !s.own[it.id] && it.price <= b && !s.seen[it.id]); },
  seen() { const b = this.bank(), s = save.shop; let ch = false; this.offers().forEach(it => { if (!s.own[it.id] && it.price <= b && !s.seen[it.id]) { s.seen[it.id] = 1; ch = true; } }); if (ch) persist(); },
  /* read the saved choices into what the drawing code uses */
  apply() {
    fixSave(); const s = save.shop, ok = id => { const it = id ? this.item(id) : null; return it && s.own[it.id] ? it : null; };
    const l = ok(s.l), w = ok(s.w), c = ok(s.col);
    this.cl = l && l.t === 'pal' && l.kind !== 'w' ? l.w : null; this.cw = w && w.t === 'pal' && w.kind !== 'l' ? w.w : null;
    G.shirt = c && c.t === 'col' ? c.hex : this.DEF; G.blade = c && c.t === 'col' ? c.hex : this.DEFP; G.shirtSh = c && c.t === 'col' ? 'rgba(0,0,0,.16)' : 'rgba(60,10,10,.22)';
    Wear.apply(); G.dirty = 3;
  },
  /* is any companion travelling with you? */
  hasPal() { fixSave(); const s = save.shop; return !!((s.l && s.own[s.l]) || (s.w && s.own[s.w])); },
  /* feed it at Camp: on the next trail it fetches sparks from the lanes beside you */
  feed() { fixSave(); const s = save.shop; if (!this.hasPal()) return 'none'; if (s.fed) return 'fed'; if (this.bank() < this.FEED) return 'poor'; save.spent += this.FEED; s.fed = 1; Pet.add(this.cl, 3); if (this.cw !== this.cl) Pet.add(this.cw, 3); persist(); return 'ok'; },
  /* one tap: get it (and use it), use it, or put it away */
  tap(id) {
    fixSave(); const it = this.item(id), s = save.shop; if (!it || !known(it.w)) return 'lock';
    let res;
    if (!s.own[it.id]) {
      if (it.price > this.bank()) return 'poor';
      save.spent += it.price; s.own[it.id] = 1; res = 'got'; this.use(it, true);
    } else if (this.using(it)) { this.use(it, false); res = 'off'; }
    else { this.use(it, true); res = 'on'; }
    persist(); this.apply(); return res;
  },
  use(it, on) {
    const s = save.shop;
    if (it.t === 'col') s.col = on ? it.id : '';
    else if (on) { if (it.kind !== 'w') s.l = it.id; if (it.kind !== 'l') s.w = it.id; }
    else { if (s.l === it.id) s.l = ''; if (s.w === it.id) s.w = ''; }
  }
};

/* ---------- the companion: the animal you chose walks, swims or flies beside the traveller for the whole trail ----------
   It stays level with the traveller and close in, between the traveller and the next lane, so it is below the signs and
   picture rows and clear of the sparks and things to find, which pass down the middle of each lane.
   It steps back while the animal you have just named on the trail comes alongside. */
const PAL = { side: 1, off: .46, back: 0, a: 1, x: 0, y: 0, s: 0, joy: 0, pet: 0, hearts: [], hop: 0, spin: 0, sad: 0, idle: 0, emo: null, pets: 0, tag: 0 };
const PAL_LEFT = { Jay: 1 };                                 // pictures that are drawn facing left; all the others face right
/* the bond with a companion: it grows when you pet it, feed it and finish trails together, and a closer friend does more for you */
const Pet = {
  AT: [0, 10, 30, 70], NAMES: ['New friend', 'Friend', 'Good friend', 'Best friend'], GIFT: [0, 0, 10, 20],
  PERK: ['', 'Does a spin when you tap it twice', 'Brings you 10 sparks after every trail', 'Brings you 20 sparks after every trail'],
  cur() { const th = G.th; return th ? (th.water ? Camp.cw : Camp.cl) : null; },
  bond(w) { const b = save.shop.bond || (save.shop.bond = {}); return w ? b[w.id] || 0 : 0; },
  add(w, n) { if (!w || !n) return; const b = save.shop.bond || (save.shop.bond = {}); b[w.id] = Math.min(999, (b[w.id] || 0) + n); },
  lv(w) { const b = this.bond(w); return b >= 70 ? 3 : b >= 30 ? 2 : b >= 10 ? 1 : 0; },
  name(w) { return (w && (save.shop.pn || {})[w.id]) || ''; },
  call(w) { return this.name(w) || 'Your friend'; },
  setName(w, v) { const pn = save.shop.pn || (save.shop.pn = {}); v = String(v || '').replace(/[<>&"'`\\]/g, '').trim().slice(0, 12); if (v) pn[w.id] = v; else delete pn[w.id]; persist(); },
};
function palEmo(g, secs) { PAL.emo = { g, t: 0, d: secs || 1.6 }; }
/* tap your companion: a happy jump and hearts; tap twice and a closer friend spins */
function palTap(x, y) {
  if (!PAL.w || !PAL.s || !R || G.paused) return false; const s = PAL.s;
  if (Math.abs(x - PAL.x) > s * .8 || y < PAL.y - s * .3 || y > PAL.y + s * 1.3) return false;
  const since = G.t - PAL.pet;
  if (since < .6 && since > .08 && Pet.lv(PAL.w) >= 1 && PAL.spin <= 0) { PAL.spin = 1; Snd.play('wild'); vib(20); palEmo('♪'); PAL.pet = G.t; return true; }
  if (since > .35) { PAL.pet = G.t; PAL.joy = 1; PAL.sad = 0; PAL.idle = 0; PAL.tag = 2.2; Snd.play('wild'); vib(15); for (let i = 0; i < 3; i++) PAL.hearts.push({ x: (i - 1) * s * .28, y: 0, t: -i * .12 });
    if (PAL.pets < 3) { PAL.pets++; const l0 = Pet.lv(PAL.w); Pet.add(PAL.w, 1); if (Pet.lv(PAL.w) > l0) { palEmo('★', 2.4); tip(Pet.call(PAL.w) + ' is now your ' + Pet.NAMES[Pet.lv(PAL.w)] + '!', 3.5); } }
    once('pal', 'Your friend likes that!', 2.5); }
  return true;
}
function palHeart(x, y, r, a) { ctx.globalAlpha = a; ctx.fillStyle = '#e2574c'; ctx.beginPath(); ctx.moveTo(x, y + r * .9); ctx.bezierCurveTo(x - r * 1.5, y - r * .2, x - r * .6, y - r * 1.2, x, y - r * .35); ctx.bezierCurveTo(x + r * .6, y - r * 1.2, x + r * 1.5, y - r * .2, x, y + r * .9); ctx.fill(); ctx.globalAlpha = 1; }
function drawPal(dt) {
  const th = G.th; if (!th) return; const w = th.water ? Camp.cw : Camp.cl; if (!w) { PAL.w = null; PAL.s = 0; return; }
  dt = dt || .016;
  if (PAL.w !== w) { PAL.w = w; PAL.kind = Camp.kind(w); PAL.back = 0; PAL.hearts.length = 0; PAL.emo = null; PAL.pets = 0; PAL.idle = 0; PAL.sad = 0; PAL.spin = 0; PAL.hop = 0; }
  /* things about to pass on either side: the companion tucks in close behind until they are past. It keeps to its side and never leaves. */
  let bl = false, br = false; const px = G.px, ahead = ZP + Math.max(1.9, G.v * .8);
  for (const o of G.objs) {
    if (o.k === 'buddy') { if (o.side > 0) br = true; else bl = true; continue; }
    if ((o.k !== 'spark' && o.k !== 'find' && o.k !== 'log') || o.hit || o.z > ahead || o.z < ZP - .6) continue;
    const d = o.x - px, lim = o.k === 'find' ? .62 : o.k === 'log' ? .72 : o.big ? .58 : .47; if (o.k === 'find' && d > -.2 && d < .2) continue;
    if (d + .46 > -lim && d + .46 < lim) bl = true; if (d - .46 > -lim && d - .46 < lim) br = true;
  }
  const bird = PAL.kind === 'b', swim = !!th.water && !bird, s = S(ZP) * G.pfit * .46, mv = !G.reduce, moving = G.v > .2;
  const tx = PX(px, ZP), lane = Math.max(1, PX(px + 1, ZP) - tx), hw = s * .42, near = s * .66 / lane, edge = sd => tx + sd * near * lane;
  const fits = sd => edge(sd) - hw > 0 && edge(sd) + hw < G.W;
  let side = PAL.side; if (!fits(side) && fits(-side)) { side = -side; PAL.hop = 1; }       // it changes sides only when its own side runs off the screen, and hops across
  PAL.side = side;
  const tuck = (side > 0 ? br : bl) ? 1 : 0; PAL.back += (tuck - PAL.back) * Math.min(1, dt * 6);
  let goal = null;                                                                             // fed at Camp: it runs out for the nearest spark in a lane beside you
  if (R && R.fetch) { let bz = 9; for (const o of G.objs) { if (o.k !== 'spark' || o.hit || o.gone || o.z > ZP + 1.5 || o.z < ZP - .3) continue; const d = o.x - px, ad = Math.abs(d); if (ad < .55 || ad > 1.45 || G.lane === o.x) continue; if (o.z < bz) { bz = o.z; goal = d; } } }
  if (goal != null) { PAL.off += (goal - PAL.off) * Math.min(1, dt * 11); PAL.run = .3; }
  else { if (PAL.run > 0) PAL.run -= dt;
    let tOff = side * Math.max(near, (swim ? .55 : .46) - .16 * PAL.back); const xt = clamp(tx + tOff * lane, hw + 2, G.W - hw - 2); tOff = (xt - tx) / lane;
    PAL.off += (tOff - PAL.off) * Math.min(1, dt * (PAL.hop > 0 ? 9 : 16)); }                    // right at your side: it moves when you move
  if (PAL.hop > 0) PAL.hop = Math.max(0, PAL.hop - dt * 2.8);
  if (G.cheer > .6 && PAL.joy < .2) { PAL.joy = 1; PAL.sad = 0; if (!PAL.emo) palEmo('♪', 1.3); }      // it celebrates a right answer with you
  if (PAL.joy > 0) PAL.joy = Math.max(0, PAL.joy - dt * 1.3);
  if (PAL.sad > 0) PAL.sad = Math.max(0, PAL.sad - dt * .5);
  if (PAL.spin > 0) PAL.spin = Math.max(0, PAL.spin - dt * 1.7);
  if (PAL.tag > 0) PAL.tag -= dt;
  if (moving || PAL.joy > 0 || G.paused) PAL.idle = 0; else { PAL.idle += dt; if (PAL.idle > 9 && !PAL.emo) palEmo('z', 2.2); }     // a long wait: it dozes
  const sleepy = PAL.idle > 9 ? 1 : 0;
  const x = tx + PAL.off * lane, y0 = PY(ZP) + s * .3 * PAL.back, feet = y0 + (swim ? s * .3 : bird ? -s * .22 : 0);
  const gait = mv && !swim && !bird && moving ? Math.abs(Math.sin(G.t * 7.5)) * s * .02 : 0, bob = mv && (swim || bird) ? Math.sin(G.t * 2.6) * s * .035 : 0;
  const jump = mv ? (Math.sin((1 - PAL.joy) * Math.PI) * (PAL.joy > 0 ? 1 : 0) * s * .42 + Math.sin(PAL.hop * Math.PI) * s * .3) : 0;
  const idle = mv && !moving ? Math.sin(G.t * 3.2) * .05 * (1 - sleepy) : 0;
  const face = (PAL.off >= 0 ? -1 : 1) * (PAL_LEFT[w.meaning] ? -1 : 1);                      // it always looks toward the traveller
  const tilt = (mv && moving && !swim ? Math.sin(G.t * 7.5) * .015 : idle) + (mv ? Math.sin(PAL.joy * Math.PI * 4) * .12 * PAL.joy : 0) + (PAL.sad > 0 ? .12 * Math.min(1, PAL.sad * 2) * (PAL.off >= 0 ? 1 : -1) : 0) + (mv ? (1 - PAL.spin) * TAU * (PAL.spin > 0 ? 1 : 0) : 0);
  const sq = (1 + (mv && !moving ? Math.sin(G.t * (sleepy ? 1.3 : 2.2)) * .025 : 0)) * (sleepy ? .9 : 1) * (PAL.sad > 0 ? 1 - .08 * Math.min(1, PAL.sad * 2) : 1);
  PAL.x = x; PAL.y = feet - s * .95; PAL.s = s; PAL.a = 1;    // where it was drawn (for taps and the test tools)
  if (!swim) { ctx.globalAlpha = .25 * (1 - Math.min(1, jump / (s * .9))); E(ctx, x, y0, s * .36, s * .05, '#000000'); ctx.globalAlpha = 1; }      // swimmers bring their own ripples
  ctx.save(); ctx.translate(x, feet - gait + bob - jump); if (PAL.spin > 0 && mv) ctx.translate(0, -s * .45); ctx.rotate(tilt); if (PAL.spin > 0 && mv) ctx.translate(0, s * .45); ctx.scale(face, sq); palSprite(ctx, w, s, moving, swim || bird || w.meaning === 'Fly'); ctx.restore();
  const top = feet - s * 1.02 - jump;
  if (PAL.emo) { const e = PAL.emo; e.t += dt; const a = clamp(Math.min(e.t * 6, (e.d - e.t) * 3), 0, 1), r = s * .2, by = top - r * .9 - (e.g === 'z' ? Math.sin(e.t * 2) * r * .2 : 0), bx = x + s * .28 * (PAL.off >= 0 ? 1 : -1);
    ctx.globalAlpha = a; E(ctx, bx, by, r, r, 'rgba(255,253,246,.96)'); E(ctx, bx - r * .55 * (PAL.off >= 0 ? 1 : -1), by + r * .95, r * .22, r * .22, 'rgba(255,253,246,.96)');
    ctx.fillStyle = e.g === '★' ? '#e09a12' : e.g === '…' ? '#6a7480' : '#7a3f1c'; ctx.font = `800 ${Math.round(r * 1.25)}px system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e.g, bx, by + r * .06); ctx.globalAlpha = 1; if (e.t >= e.d) PAL.emo = null; }
  if (PAL.tag > 0 && Pet.name(w)) { const nm = Pet.name(w), a = clamp(PAL.tag * 2, 0, 1), fs = Math.max(11, Math.round(s * .2)); ctx.font = `800 ${fs}px system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const tw = ctx.measureText(nm).width + fs, ty = feet + fs * 1.1;
    ctx.globalAlpha = a * .9; ctx.fillStyle = 'rgba(20,28,44,.82)'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x - tw / 2, ty - fs * .75, tw, fs * 1.5, fs * .75) : ctx.rect(x - tw / 2, ty - fs * .75, tw, fs * 1.5); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(nm, x, ty + 1); ctx.globalAlpha = 1; }
  if (PAL.hearts.length) { for (const h of PAL.hearts) { h.t += dt; if (h.t > 0) palHeart(x + h.x + Math.sin(h.t * 6 + h.x) * s * .05, feet - s * 1.0 - h.t * s * .7, s * .11, clamp(1.4 - h.t * 1.3, 0, 1)); } if (PAL.hearts[PAL.hearts.length - 1].t > 1.1) PAL.hearts.length = 0; }
}
(G.hooks || (G.hooks = [])).push(drawPal);
function palSync() { PAL.run = 0; PAL.w = null; PAL.side = 1; PAL.off = .46; PAL.back = 0; PAL.joy = 0; PAL.s = 0; PAL.hearts.length = 0; }

/* ---------- the ember: Easy pace, three signs waiting; a few fire points fade out one wrong sign ---------- */
const emberEl = $('#ember'); let emberOn = false;
if (emberEl) emberEl.querySelector('b').textContent = Camp.EMBER;
const emberOk = () => !!(R && !G.paused && R.state === 'hold' && !fast() && R.gate && !R.gate.done && R.gate.cut == null && (R.freeEmb > 0 || save.sparks - save.spent >= Camp.EMBER));
function emberSync() {
  const on = emberOk(), free = on && R.freeEmb > 0; if (emberEl && on && emberEl._free !== free) { emberEl._free = free; emberEl.querySelector('b').textContent = free ? 'Free' : Camp.EMBER; }
  if (on === emberOn || !emberEl) return; emberOn = on;
  emberEl.classList.toggle('on', on); hud.classList.toggle('hasem', on); emberEl.disabled = !on; if (typeof hintFit === 'function') hintFit();
  if (on) emberEl.setAttribute('aria-label', 'Ember: fade out one wrong sign. Costs ' + Camp.EMBER + ' fire points. You have ' + Camp.bank() + '.');
}
function useEmber() {
  if (!emberOk()) return; const r = R, g = r.gate, wrong = [0, 1, 2].filter(i => i !== g.q.ci);
  g.cut = wrong[Math.floor(Math.random() * wrong.length)]; if (r.freeEmb > 0) r.freeEmb--; else save.spent += Camp.EMBER; r.embers = (r.embers || 0) + 1; persist();
  Snd.play('spark'); if (!G.reduce) burst(PX(g.cut - 1, g.z), PY(g.z) - S(g.z) * .6, 8, true);
  tip('One sign has faded', 2.5); emberSync(); if (typeof syncPrompt === 'function') syncPrompt();
  if (emberEl && document.activeElement === emberEl) emberEl.blur();
}

/* ---------- the Camp screen ---------- */
const EMBERP = '<path d="M12 3.200c.5 3 3.900 4.700 3.900 8.300a3.900 3.900 0 0 1-7.800 0c0-1.600.7-2.600 1.500-3.400.2 1.200.8 1.800 1.400 2-.3-2.400.100-5 1-6.900z"/><path d="M4.500 19.500c2.200-2 4.700-3 7.500-3s5.300 1 7.500 3c-2.200 1.400-4.700 2-7.500 2s-5.300-.6-7.500-2z"/>';
const flameSvg = c => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${FLAMEP}"/></svg>`;
const bankPill = n => `<span class="fpill">${flameSvg()}<b>${n}</b></span>`;
let campFrom = '', campTab = 'pal';
const CAMP_TABS = [['pal', 'Friends'], ['col', 'Colors'], ['wear', 'Wear'], ['canoe', 'Canoe'], ['up', 'Boosts']];
const CAMP_TABIC = {
  pal: '<circle cx="7" cy="9.500" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="17" cy="9.500" r="2"/><path d="M12 12c-3 0-5.500 2.600-5.500 5 0 1.700 1.400 2.500 3 2.500 1 0 1.700-.500 2.500-.500s1.500.500 2.500.500c1.600 0 3-.800 3-2.500 0-2.400-2.500-5-5.500-5z"/>',
  col: '<path d="M12 3.500c3 3.600 5.500 6.500 5.500 9.700a5.500 5.500 0 0 1-11 0c0-3.200 2.500-6.100 5.500-9.700z"/>',
  wear: '<path d="M3 17.500c2-1 4.500-1.500 9-1.500s7 .500 9 1.500c-1.500 1.600-5 2.500-9 2.500s-7.500-.900-9-2.500z"/><path d="M5.500 16.300C7 11 9.500 6 12 4c2.500 2 5 7 6.500 12.300"/>',
  canoe: '<path d="M2.500 11.500c2.500 1 6 1.500 9.500 1.500s7-.500 9.500-1.500c-.800 3.600-4.500 6-9.500 6s-8.700-2.400-9.500-6z"/><path d="M7 4l10 13"/>',
  up: '<path d="M12 20V6"/><path d="M6 11.500l6-6 6 6"/><path d="M5 20h14"/>'
};
function campTile(it) {
  const w = it.w, met = known(w), own = met && Camp.owns(it), use = own && Camp.using(it), bank = Camp.bank(), poor = met && !own && it.price > bank, pal = it.t === 'pal';
  const where = !pal ? '' : it.kind === 'w' ? 'canoe trails' : it.kind === 'l' ? 'walking trails' : 'every trail';
  if (!met) return `<div class="ct clk" role="img" aria-label="Not found yet. Find this word on the trail first.">${ico(w.meaning)}<span class="cst lk">${svg('lock')}<span>Find this word on the trail first</span></span></div>`;
  const st = use ? `<span class="cst use">${svg('check')}${pal ? 'With you' : 'Wearing'}</span>` : own ? `<span class="cst own">${pal ? 'Bring along' : 'Wear'}</span>`
    : poor ? `<span class="cst poor">${flameSvg()}<b>${it.price}</b><span class="need">Need ${it.price - bank} more</span></span>` : `<span class="cst get">Get<i></i>${flameSvg()}<b>${it.price}</b></span>`;
  const lab = `${w.word} means ${say(w)}. ` + (use ? (pal ? 'With you now. Tap to let it rest.' : 'Wearing now. Tap to put it away.') : own ? (pal ? 'Tap to bring it along.' : 'Tap to wear it.') : poor ? `Costs ${it.price} fire points. You need ${it.price - bank} more.` : `Tap to get it for ${it.price} fire points.`);
  return `<button class="ct${use ? ' use' : own ? ' own' : poor ? ' poor' : ' can'}" data-act="campget" data-arg="${esc(it.id)}" aria-label="${esc(lab)}">${ico(w.meaning)}<span class="word">${esc(w.word)}</span><span class="mean">${esc(w.meaning)}${where ? `<small>${where}</small>` : ''}</span>${st}</button>`;
}
function campGrid(list) {
  const met = list.filter(it => known(it.w)), rest = list.filter(it => !known(it.w)), show = rest.slice(0, met.length ? 2 : 3), more = rest.length - show.length;
  return `<div class="cgrid">${met.concat(show).map(campTile).join('')}</div>` + (more > 0 ? `<p class="more cm">${more} more to find on the trails.</p>` : '');
}
/* one thing to wear, carry or paddle: its picture, what it is, where it comes from, and one big button */
function wearRow(it) {
  const sl = Wear.SLOTS[it.slot], own = Wear.owns(it), use = Wear.using(it), bank = Camp.bank(), poor = !own && it.price > bank;
  const b = use ? (it.def ? `<span class="wb on">${svg('check')}${sl[3]}</span>` : `<button class="btn wb on" data-act="wearget" data-arg="${it.id}" aria-label="${esc(it.name)}. ${sl[3]} now. Tap to ${sl[4].toLowerCase()}.">${svg('check')}${sl[3]}<small>Tap to ${sl[4].toLowerCase()}</small></button>`)
    : own ? `<button class="btn wb" data-act="wearget" data-arg="${it.id}" aria-label="${sl[2]}: ${esc(it.name)}">${sl[2]}</button>`
      : !Wear.open(it) ? (() => { const have = Math.min(Wear.done(), it.at), t = 'Finish ' + it.at + (it.at === 1 ? ' trail' : ' trails'); return `<div class="ulock" role="img" aria-label="${esc(it.name)}. ${t} to open this. You have ${have}.">${svg('lock')}<span class="ult"><b>${t}</b><span class="ubar"><i style="width:${Math.round(have / it.at * 100)}%"></i></span></span><span class="uct">${have} of ${it.at}</span></div>`; })()
      : poor ? `<button class="btn wb poor" data-act="wearget" data-arg="${it.id}" aria-label="${esc(it.name)}. Costs ${it.price} fire points. You need ${it.price - bank} more.">${flameSvg()}<b>${it.price}</b><small>Need ${it.price - bank} more</small></button>`
        : `<button class="btn wb get" data-act="wearget" data-arg="${it.id}" aria-label="Get ${esc(it.name)} for ${it.price} fire points">Get<i></i>${flameSvg()}<b>${it.price}</b></button>`;
  return `<div class="wi${use ? ' use' : ''}" data-wi="${it.id}"><canvas data-wear="${it.id}" width="336" height="336" aria-hidden="true"></canvas><div class="wt"><b>${esc(it.name)}</b><span>${esc(it.what)}</span></div>${b}</div>`;
}
function wearSec(slot, note) { const sl = Wear.SLOTS[slot], list = Wear.items(slot); return `<h3 class="sub3">${sl[0]}</h3>` + (sl[1] || note ? `<p class="csub">${[sl[1], note].filter(Boolean).join(' ')}</p>` : '') + `<div class="wlist">${list.map(wearRow).join('')}</div>`; }
const campPv = (kind, txt) => `<div class="pvw"><canvas class="pv" data-pv="${kind}" width="480" height="480" role="img" aria-label="${txt}"></canvas></div>`;
/* the traveller as chosen, drawn by the same code that draws the trail */
function campDraw() {
  scr.querySelectorAll('canvas[data-wear]').forEach(c => { c.getContext('2d').drawImage(Wear.pic(c.dataset.wear, 336), 0, 0); });
  scr.querySelectorAll('canvas[data-pv]').forEach(c => {
    const k = c.getContext('2d'), water = c.dataset.pv !== 'walk', river = c.dataset.pv === 'river'; k.setTransform(2, 0, 0, 2, 0, 0); k.clearRect(0, 0, 240, 240);
    k.fillStyle = water ? (river ? '#5d9c93' : '#5b9dbd') : '#e6d7a6'; k.fillRect(0, 0, 240, 240);
    if (water) { k.strokeStyle = 'rgba(255,255,255,.4)'; k.lineWidth = 3; k.lineCap = 'round'; for (const [x, y, w] of [[18, 40, 40], [170, 66, 46], [26, 150, 34], [182, 190, 40], [60, 222, 50]]) { k.beginPath(); k.moveTo(x, y); k.lineTo(x + w, y); k.stroke(); } }
    else { k.fillStyle = '#d9c68f'; k.fillRect(0, 196, 240, 44); }
    try { drawPlayer({ c: k, s: water ? 208 : 186, x: 120, y: water ? 178 : 222, th: { water, mode: river ? 'river' : water ? 'bay' : 'beach' } }); } catch (e) { }
  });
}
function showCamp(from, keep) {
  fixSave(); if (typeof from === 'string') { campFrom = from; campTab = 'pal'; }
  const back = campFrom === 'run' && R && R.state === 'camp'; if (!back) { R = G.run = null; campFrom = ''; }
  hud.classList.remove('on'); card(''); hint('');
  const all = Camp.items(), bank = Camp.bank(), y = keep ? scr.scrollTop : 0, pals = all.filter(it => it.t === 'pal');
  let sec = '';
  if (campTab === 'pal') {
    const fed = save.shop.fed, feedP = !Camp.hasPal() ? '' : `<div class="panel emb feed${fed ? ' fed' : ''}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 21s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 8.100a4.300 4.300 0 0 1 7.500 2.700C19.500 16.400 12 21 12 21z"/></svg><div><p>${fed ? '<b>Fed and ready.</b> Your friend will fetch sparks beside you on your next trail.' : 'Feed your friend and it will fetch sparks beside you on your next trail.'}</p>${fed ? '' : `<button class="btn feedb" data-act="campfeed">Feed<i></i>${flameSvg()}<b>${Camp.FEED}</b></button>`}</div></div>`;
    sec = petCards() + `<h3 class="sub3">Trail companions</h3><p class="csub">An animal whose word you know can travel beside you.</p>${feedP}${campGrid(pals)}`;
  } else if (campTab === 'col') {
    sec = campPv('walk', 'You, with the colors you chose') + `<h3 class="sub3">Shirt and paddle</h3><p class="csub">A color whose word you know, for your shirt and your canoe paddle.</p>${campGrid(all.filter(it => it.t === 'col'))}` + wearSec('pk');
  } else if (campTab === 'up') {
    sec = upSec();
  } else if (campTab === 'wear') {
    sec = campPv('walk', 'You, wearing what you chose') + wearSec('hat') + wearSec('body') + wearSec('carry');
  } else {
    const shov = Wear.cur('canoe').only === 'river';
    sec = `<div class="pv2">${campPv('bay', 'Your canoe on the bay')}${shov ? campPv('river', 'Your canoe on a river') : ''}</div>` + (shov ? '<p class="csub">Left: on the bay. Right: on a river.</p>' : '') + (Wear.items().some(it => it.review && (it.slot === 'canoe' || it.slot === 'pad')) ? '' : '') + wearSec('canoe') + wearSec('pad');
  }
  const tabs = `<div class="tabs ctabs" role="tablist" aria-label="Camp">${CAMP_TABS.map(t => `<button role="tab" aria-selected="${t[0] === campTab}" class="${t[0] === campTab ? 'on' : ''}" data-act="camptab" data-arg="${t[0]}"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${CAMP_TABIC[t[0]] || ''}</svg><span>${t[1]}</span></button>`).join('')}</div>`;
  const body = `<div class="chero" role="status"><span class="chf">${flameSvg()}</span><div><p class="cbank"><b>${bank}</b> fire ${bank === 1 ? 'point' : 'points'} to spend</p><p class="csub">Every spark you catch on a trail is a fire point.</p></div></div>${tabs}
  <div class="ctab" role="tabpanel">${sec}</div>
  <h3 class="sub3">Ember</h3><div class="panel emb"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${EMBERP}</svg><p>Stuck on a sign? On Easy pace, tap <b>Ember</b> to fade out one wrong sign. Each ember costs ${Camp.EMBER} fire points.</p></div>
  <button class="btn pri" data-act="campback">${back ? 'Back to the fire' : 'Done'}</button>`;
  toast(''); screen(`<div class="page campp"><header class="bar"><button class="rb" data-act="campback" aria-label="${back ? 'Back to the campfire' : 'Back to the start'}">${svg('back')}</button><h2 tabindex="-1">Camp</h2>${bankPill(bank)}</header><main class="wrap">${body}</main></div>`);
  campDraw(); tidy(scr); if (keep) scr.scrollTop = y;
  Camp.seen();
}
function campTabGo(t) { if (!CAMP_TABS.some(x => x[0] === t)) return; campTab = t; showCamp(null, false); const b = scr.querySelector('.ctabs button.on'); if (b) focusOn(b); }
function campWear(id) {
  const res = Wear.tap(id), it = Wear.item(id); if (!it || res === 'lock' || res === 'same') return;
  if (res === 'poor') { toast((it.price - Camp.bank()) + ' more fire points to go. Catch sparks on the trails.'); return; }
  Snd.play(res === 'got' ? 'unlock' : 'tap'); showCamp(null, true);
  const r = scr.querySelector('.wi[data-wi="' + id + '"]'); if (r) { if (res === 'got') r.classList.add('pop'); const b = r.querySelector('.wb'); if (b && b.tagName === 'BUTTON') focusOn(b); }
}
function petCards() {
  Camp.apply(); const seen = [], out = [];
  for (const [w, where] of [[Camp.cl, 'On land'], [Camp.cw, 'On the water']]) { if (!w || seen.includes(w)) continue; seen.push(w);
    const b = Pet.bond(w), lv = Pet.lv(w), nx = Pet.AT[lv + 1], lo = Pet.AT[lv], pct = nx ? Math.round((b - lo) / (nx - lo) * 100) : 100, both = Camp.cl === Camp.cw;
    out.push(`<div class="petc"><div class="petp">${ico(w.meaning)}</div><div class="petb"><p class="petw">${both ? 'Your friend' : where} · ${esc(w.meaning)}</p>
      <label class="petn"><span>Name</span><input type="text" maxlength="12" value="${esc(Pet.name(w))}" placeholder="Give a name" data-pet="${esc(String(w.id))}" autocomplete="off" autocapitalize="words" spellcheck="false"></label>
      <p class="petl"><b>${Pet.NAMES[lv]}</b>${'<i>♥</i>'.repeat(lv + 1)}</p><span class="ubar" role="img" aria-label="Friendship ${pct} percent of the way to the next level"><i style="width:${pct}%"></i></span>
      <p class="petk">${nx ? `Next: ${Pet.NAMES[lv + 1]}. ${Pet.PERK[lv + 1]}.` : Pet.PERK[3] + '.'}</p></div></div>`); }
  return out.length ? `<h3 class="sub3">Your ${out.length > 1 ? 'friends' : 'friend'}</h3>${out.join('')}<p class="csub">Pet your friend on the trail, feed it here and finish trails together to become closer friends.</p>` : '';
}
document.addEventListener('change', e => { const t = e.target; if (!t || !t.dataset || t.dataset.pet == null) return; const w = WORDS.find(x => String(x.id) === t.dataset.pet); if (w) { Pet.setName(w, t.value); t.value = Pet.name(w); toast(Pet.name(w) ? 'Named ' + Pet.name(w) : 'Name cleared'); } });
function campFeed() {
  const res = Camp.feed(); if (res === 'poor') { toast((Camp.FEED - Camp.bank()) + ' more fire points to go. Catch sparks on the trails.'); return; }
  if (res !== 'ok') return; Snd.play('wild'); showCamp(null, true); const p = scr.querySelector('.panel.feed'); if (p) p.classList.add('pop');
}
function campGet(id) {
  const res = Camp.tap(id), it = Camp.item(id);
  if (res === 'poor') { toast((it.price - Camp.bank()) + ' more fire points to go. Catch sparks on the trails.'); return; }
  if (res === 'lock' || !it) return;
  Snd.play(res === 'got' ? 'unlock' : 'tap'); palSync(); showCamp(null, true);
  const b = scr.querySelector('.ct[data-arg="' + id + '"]'); if (b) { if (res === 'got') b.classList.add('pop'); focusOn(b); }
}
function campBack() {
  if (campFrom === 'run' && R && R.state === 'camp') { campFrom = ''; screen(''); G.dirty = 3; if (R.practice) showTitle(); else if (R.i % 5 === 4) matchCard(); else storyCard(); }
  else { campFrom = ''; showTitle(); }
}

