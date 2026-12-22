
/* ===== Language Quest 1.2 — play: what comes next, later trails, Daily Tide gifts, Canoe Journey resume =====
   Late      four kinds of stretch for the later trails (look / two-part sign / words from a chapter / two spark paths). It decides the SHAPE of a trail only:
             every word comes from Learn (review, need, placeWords, fresh, options), so the learning rules stay in play2.js.
   TideGift  every fifth Daily Tide brings a gift; the first six also open a cloth colour or a sky for the title screen. A tide missed is never counted or shown.
   Journey   the Canoe Journey is kept at every sign and can be picked up again.
   NextUp    one next thing for a player who has finished the trails (title, trail list, finale card, journey card).
   Saved (add only):  save.jr = the journey under way (gone once it is finished)   save.dt.sky = the title sky chosen   save.shop.own.t_* = tide colours
   Loads after screens.js and before main.js. It wraps functions declared in earlier files; the names stay the same. */

/* ---------- 1. later trails ---------- */
const Late = {
  /* which trails get a shape of their own. Trails 1-10 keep theirs, always. */
  MAP: { 11: 'M', 13: 'N', 15: 'P', 20: 'Q', 22: 'N', 24: 'G', 25: 'H', 26: 'I', 27: 'J', 28: 'K', 29: 'L' },
  /* +see: look up the trail and name what stands there   +duoAB: a two-part sign, the meaning of new word A and then the word for B (+duo: two review words)
     +gthN: words from chapter N gathered together   +fork: two spark paths, pick one */
  SHAPES: {
    M: 'T1 M1 T2 M2 T3 M3 cat R1 R2 +fork wld R3',
    N: 'T1 M1 run T2 M2 R1 T3 M3 cat R2 R3 v v',             // its last two review signs become one two-part sign (see pairUp)
    P: '+see T1 M1 T2 M2 R1 gat T3 M3 R2 R3',
    Q: 'wld T1 M1 v T2 M2 R1 +fork T3 M3 R2 R3',
    G: 'T1 M1 T2 M2 R1 T3 M3 +see R2 R3 run',
    H: 'T1 T2 +duo12 v T3 M3 +fork +duo21 v R3 wld',
    I: '+see T1 M1 T2 M2 T3 +duo31 +fork R2 R3 v',
    J: 'T1 M1 T2 M2 R1 +gth1 T3 M3 R2 R3 run',
    K: 'T1 T2 +duo12 +fork +gth2 T3 M3 +duo21 R3',
    L: 'wld T1 M1 T2 M2 R1 +fork T3 M3 +gth3 +duo R2 R3 run'
  },
  plain: s => !!s && s.t === 'gate' && s.review && !s.pick && !s.wild && !s.see && !s.ga && !s.duo && !s.again,
  type(w) { const b = Learn.box(w); return b <= 1 ? 'M' : b >= 3 ? 'R' : Math.random() < .5 ? 'M' : 'R'; },
  /* called from Learn.plan for every token that starts with '+' */
  tok(tk, c) {
    const steps = c.steps, m = /^\+([a-z]+)(\d)?(\d)?$/.exec(tk); if (!m) return; const k = m[1];
    if (k === 'fork') steps.push({ t: 'run', form: 'fork' });
    else if (k === 'duo') {
      const a = m[2] ? c.fresh[m[2] - 1] : c.next(), b = m[3] ? c.fresh[m[3] - 1] : c.next(); if (!a) return;
      if (!b || b === a) { steps.push(c.g(a, 'M', { review: true })); return; }
      steps.push(c.g(a, 'M', { duo: 1, mate: b, review: true }), c.g(b, 'R', { duo: 2, mate: a, review: true }));
    }
    else if (k === 'see') {
      const ws = Learn.placeWords(c.i, c.used).map(w => ({ w, s: Learn.need(w) + Math.random() * 3 })).sort((x, y) => y.s - x.s).slice(0, 3).map(o => o.w);
      if (ws.length < 2) { for (let j = 0; j < 2; j++) { const w = c.next(); if (w) steps.push(c.g(w, this.type(w), { review: true })); } return; }
      ws.forEach((w, j) => { c.used.push(w); steps.push(c.g(w, 'R', { see: [j + 1, ws.length], review: true })); });
    }
    else if (k === 'gth') {
      const ch = m[2] - 1, own = new Set(); TRAILS.forEach(t => { if (t.ch === ch && t.i * 3 < NW) Learn.fresh(t.i).forEach(w => own.add(w)); });
      const ws = Learn.review(WORDS.filter(w => !own.has(w) || c.used.includes(w)), 4);
      ws.forEach((w, j) => { c.used.push(w); const pick = j === 1; steps.push(c.g(w, pick ? 'M' : this.type(w), { pick, review: true, ga: { ch, k: j, n: ws.length } })); });
    }
  },
  /* the last two review signs side by side, on different words, become one two-part sign */
  pairUp(steps) {
    for (let k = steps.length - 2; k >= 0; k--) {
      const a = steps[k], b = steps[k + 1]; if (!this.plain(a) || !this.plain(b) || a.w === b.w) continue;
      Object.assign(a, { qt: 'M', pic: false, duo: 1, mate: b.w }); Object.assign(b, { qt: 'R', pic: false, duo: 2, mate: a.w }); return;
    }
  },
  /* a two-part sign stays together when a missed word was slipped in between */
  mend(r) {
    const st = r.steps; for (let k = r.si; k < st.length; k++) {
      if (st[k].duo !== 2 || st[k].res != null) continue; const p = st.findIndex(s => s.duo === 1 && s.w === st[k].mate && s.mate === st[k].w); if (p < 0 || p === k - 1 || p > k) continue;
      const x = st.splice(k, 1)[0]; st.splice(p + 1, 0, x);
    }
  },
  /* the question card says what kind of sign this is */
  foot(st) {
    const old = promptEl.querySelector('.pfoot'); if (old) old.remove(); let h = '';
    const dot = (on, now) => `<i class="${on ? 'on' : ''}${now ? ' now' : ''}"></i>`;
    if (st.duo) h = `<b>Part ${st.duo} of 2</b>${dot(st.duo > 1 || st.res != null, st.duo === 1)}${dot(st.duo > 1 && st.res != null, st.duo === 2)}`;
    else if (st.see) { h = `<b>Look ${st.see[0]} of ${st.see[1]}</b>`; for (let j = 1; j <= st.see[1]; j++) h += dot(j < st.see[0] || (j === st.see[0] && st.res != null), j === st.see[0]); }
    else if (st.ga && R) {
      const got = R.steps.filter(s => s.ga && s.ga.ch === st.ga.ch); h = `<b>Words from chapter ${st.ga.ch + 1}</b>`;
      got.forEach(s => { h += s.res != null ? `<span class="gc${s.res ? ' on' : ''}">${ico(s.w.meaning)}</span>` : `<span class="gc${s === st ? ' now' : ''}"></span>`; });
    }
    if (h) { promptEl.insertAdjacentHTML('beforeend', `<div class="pfoot" aria-hidden="true">${h}</div>`); hydrate(promptEl.querySelector('.pfoot')); }
  },
  /* "look": the picture stands on the trail itself, beyond the signs. If this screen has no room for it there, it goes on the card. */
  look(st, g) {
    const w = st.w, big = promptEl.querySelector('.big'), eb = promptEl.querySelector('.eyebrow'); if (!big) return;
    if (eb) eb.textContent = 'Look up the trail';
    big.innerHTML = `<span>What do you see?</span><span class="sr">${esc(w.meaning)}</span>`; this.foot(st);
    if (G.W / 2 >= 2.7 * G.lanePx) { this.onCard(st); return; }      // wide screens: beside the signs it would be small and lost among the scenery
    const o = wildObj(w, g), still = !/animal|bird/i.test(w.category || ''); o.still = still;
    o.draw = p => { drawWild(p); if (p.dead && !g.done && R && R.gate === g) this.onCard(st); };
    G.objs.push(o); if (!still) Snd.play('wild');
  },
  onCard(st) { const big = promptEl.querySelector('.big'); if (!big || big.querySelector('canvas')) return; big.classList.add('pico'); big.innerHTML = `${ico(st.w.meaning)}<span class="sr">${esc(st.w.meaning)}</span>`; hydrate(big); const eb = promptEl.querySelector('.eyebrow'); if (eb) eb.textContent = 'What do you see?'; },
  /* two spark paths side by side. The left one is one long easy line; the right one has big sparks and more turns. The first spark caught picks the path; the other path goes away. */
  fork() {
    const A = [], B = [], z0 = 7.4, put = (a, x, z, big) => { const o = { k: 'spark', x, z, big: !!big }; a.push(o); G.objs.push(o); };
    for (let j = 0; j < 15; j++) put(A, -1, z0 + j);
    [1, 1, 0, 0, 1, 1, 0, 0, 1].forEach((x, j) => put(B, x, z0 + j * 1.75, j % 2 === 0));
    if (fast()) addLog(1, z0 + 2.6 * 1.75);
    R.fork = { A, B, pick: '', off: 0 };
    promptEl.className = 'on fk';
    promptEl.innerHTML = `<div class="eyebrow">Two spark paths. Pick one!</div><div class="fks"><span class="fkA">${svg('back')}Easy line</span><span class="fkB">Big sparks${svg('next')}</span></div>`;
    return z0 + 14.5;
  },
  forkTick(dt) {
    const f = R.fork; if (!f) return;
    if (!f.pick) {
      let a = false, b = false, live = false; for (const o of f.A) { if (o.hit) a = true; else if (!o.gone) live = true; } for (const o of f.B) if (o.hit) b = true;
      if (a || b) { f.pick = a ? 'A' : 'B'; f.off = 1.6; for (const o of a ? f.B : f.A) if (!o.hit) o.dead = true; const e = promptEl.querySelector('.fk' + (a ? 'B' : 'A')); if (e) e.classList.add('no'); }
      else if (!live) f.off = f.off || .1;
    }
    if (f.off > 0 && (f.off -= dt) <= 0) { if (promptEl.classList.contains('fk')) promptEl.className = ''; R.fork = null; }
  }
};
{
  Object.assign(Learn.SHAPES, Late.SHAPES); Harvest.SHAPES += 'GJLN';
  const sh0 = Learn.shape; Learn.shape = function (i) { return Late.MAP[i] || sh0.call(this, i); };
  const pl0 = Learn.plan;
  Learn.plan = function (i) {
    const p = pl0.call(this, i), key = Late.MAP[i]; if (!p || !key) return p; const st = p.steps;
    if (key === 'N') Late.pairUp(st);
    if ((i >= 24 || key === 'P') && !this.fresh1()) {                          // these trails have review words of their own: no extra review signs on the end (unless words were just missed)
      let e = st.length - 1; while (e > 0 && st[e].t !== 'gate') e--;
      let n = 0; while (Late.plain(st[e - n]) && !p.fresh.includes(st[e - n].w)) n++; const keep = Learn.SHAPES[key].endsWith(' v') ? 1 : 0; if (n > keep) st.splice(e - n + 1 + keep, n - keep);
    }
    if (i === TRAILS.length - 1) { const c = st[st.length - 1]; if (c && c.t === 'camp') c.big = true; }
    return p;
  };
  /* two words of one kind: a two-part sign offers the same three choices twice, first their meanings, then, turned over and moved round, their words.
     Words of different kinds keep their own fair choices from Learn.options. */
  const mq0 = makeQ;
  makeQ = function (w, qt) {
    const q = mq0(w, qt), st = R && R.steps[R.si]; if (!st || !st.duo || st.w !== w || q.opts.length < 3) return q;
    const N = Learn.norm, same = (a, b) => a !== b && (N(a.meaning) === N(b.meaning) || N(a.word) === N(b.word)), prev = R.duo;
    if (st.duo === 2 && prev && prev.w === st.mate && prev.opts.includes(w)) { let o = shuffle(prev.opts); if (o.every((x, k) => x === prev.opts[k])) o = [o[1], o[2], o[0]]; q.opts = o; }
    else if (st.mate && !q.opts.includes(st.mate) && !same(st.mate, w) && st.mate.category === w.category) { const o = q.opts.slice(), out = o.filter(x => x !== w), drop = out.find(x => same(x, st.mate)) || out[0]; o[o.indexOf(drop)] = st.mate; q.opts = o; }
    q.ci = q.opts.indexOf(w); return q;
  };
  const ns0 = nextStep;
  nextStep = function () {
    const r = R, st = r && r.steps[r.si]; ns0(); const g = r && r.gate; if (!g || g.st !== st || g.done || !st || st.again) return;
    if (st.see) Late.look(st, g);
    else if (st.duo) { Late.foot(st); if (st.duo === 1) r.duo = { w: st.w, opts: g.q.opts, ok: false }; else if (!fast() && r.duo && r.duo.w === st.mate) g.z = 7.6; }      // part two is right behind part one
    else if (st.ga) Late.foot(st);
  };
  const sf0 = sparkForm; sparkForm = function (st) { return st.form === 'fork' ? Late.fork() : sf0(st); };
  const rs0 = resolve;
  resolve = function (l) {
    const r = R, g = r && r.gate, live = !!g && !g.done; rs0(l); if (!live || !g.done || R !== r) return; const st = g.st;
    if (r.ok && !st.again && !st.wild) r.sparks++;             // a right answer feeds the fire more than a caught spark does (an animal sign already gives five)
    if (st.duo === 1 && r.duo) r.duo.ok = r.ok;
    if (st.duo === 2) { if (r.ok && r.duo && r.duo.ok && r.duo.w === st.mate) { r.sparks += 3; const e = promptEl.querySelector('.eyebrow'); if (e) e.textContent = 'Both right! +3 sparks'; } r.duo = null; }
    if (!st.again && (st.duo || st.see || st.ga)) Late.foot(st);
    Late.mend(r);
    /* Fast pace: a missed word stays up long enough to read. A tap moves on. Right answers are as quick as before. */
    if (!r.ok && fast()) { r.wait = Math.max(r.wait, 4.2); r.skip = 1.3; hint('Tap to keep going'); r.tipT = 0; }
    setSparks();
  };
  const ur0 = updateRun;
  updateRun = function (dt) { ur0(dt); const r = R; if (!r) return; if (r.fork) Late.forkTick(dt); if (r.state === 'shown' && !r.ok && fast()) G.vT = .35; if (r.journey) Journey.tick(r); };
}

/* ---------- 2. Daily Tide gifts ---------- */
const TideGift = {
  LIST: [
    { at: 5, id: 't_dawn', sky: 'dawn', name: 'Early morning sky', what: 'For your title screen.' },
    { at: 10, id: 't_green', hex: '#3f8f6b', name: 'Sea green', what: 'For your shirt and paddle.' },
    { at: 15, id: 't_dusk', sky: 'dusk', name: 'Evening sky', what: 'For your title screen.' },
    { at: 20, id: 't_plum', hex: '#7a4a93', name: 'Plum', what: 'For your shirt and paddle.' },
    { at: 25, id: 't_mist', sky: 'mist', name: 'Misty sky', what: 'For your title screen.' },
    { at: 30, id: 't_rose', hex: '#d2688c', name: 'Rose', what: 'For your shirt and paddle.' }
  ],
  n() { return Daily.fix().n; },
  at(n) { return this.LIST.find(g => g.at === n) || null; },
  got(g) { return this.n() >= g.at; },
  item(id) { const g = this.LIST.find(x => x.id === id); return g && g.hex ? { id: g.id, t: 'col', w: null, price: 0, hex: g.hex } : null; },
  sync() { const n = this.n(), own = save.shop.own; for (const g of this.LIST) if (g.hex && n >= g.at) own[g.id] = 1; const d = save.dt; if (d.sky && !this.LIST.some(g => g.sky === d.sky && n >= g.at)) d.sky = ''; },
  using(g) { return g.sky ? save.dt.sky === g.sky : save.shop.col === g.id; },
  tap(id) {
    const g = this.LIST.find(x => x.id === id); if (!g || !this.got(g)) return; this.sync(); const on = !this.using(g);
    if (g.sky) save.dt.sky = on ? g.sky : ''; else save.shop.col = on ? g.id : '';
    persist(); Camp.apply(); Snd.play('tap'); showCamp(null, true); focusOn(scr.querySelector(`[data-act="tidegift"][data-arg="${id}"]`)); if (g.sky) toast(on ? 'You will see it on the title screen.' : 'The title screen has its own sky again.');
  },
  pic(g) { const s = g.sky && SKY[g.sky]; return `<span class="upic tgp" aria-hidden="true" style="background:${s ? `linear-gradient(${s.top},${s.mid || s.bot} 70%,${s.bot})` : g.hex}"></span>`; },
  row(g) {
    const n = this.n(), got = n >= g.at, on = got && this.using(g), b = !got
      ? `<div class="ulock" role="img" aria-label="${esc(g.name)}. Play ${g.at} Daily Tides to open this. You have played ${n}.">${svg('lock')}<span class="ult"><b>Play ${g.at} Daily Tides</b><span class="ubar"><i style="width:${Math.round(n / g.at * 100)}%"></i></span></span><span class="uct">${n} of ${g.at}</span></div>`
      : `<button class="btn wb${on ? ' on' : ''}" data-act="tidegift" data-arg="${g.id}" aria-label="${esc(g.name)}. ${on ? 'Using it now. Tap to put it away.' : 'Tap to use it.'}">${on ? svg('check') + 'Using it<small>Tap to put away</small>' : 'Use it'}</button>`;
    return `<div class="wi up${got ? '' : ' lk'}${on ? ' use' : ''}">${this.pic(g)}<div class="wt"><b>${esc(g.name)}</b><span>${esc(g.what)}</span></div>${b}</div>`;
  },
  /* Camp, Colors: what the tides have brought, and the next one to come */
  section() {
    if (!Daily.on()) return ''; this.sync(); const n = this.n(), show = this.LIST.filter(g => g.at <= n), nx = this.LIST.find(g => g.at > n); if (nx) show.push(nx);
    return `<h3 class="sub3">Daily Tide gifts</h3><p class="csub">Every fifth Daily Tide you play brings a gift. They are free, and there is no hurry.</p><div class="wlist">${show.map(g => this.row(g)).join('')}</div>`;
  }
};
Daily.GIFT = 30; Daily.BIG = 100;                            // sparks for a tide, and for every fifth one
/* five wave marks: how many tides are played toward the next gift. It counts tides, never days, so a day away leaves no mark. */
Daily.row = function () {
  const n = this.fix().n, done = this.doneToday(), base = Math.floor((done && n ? n - 1 : n) / this.EVERY) * this.EVERY; let h = '<span class="dtrow tg" aria-hidden="true">';
  for (let k = 1; k <= this.EVERY; k++) { const v = base + k, last = k === this.EVERY; h += `<span class="dtm${v <= n ? ' on' : ''}${v === (done ? n : n + 1) ? ' now' : ''}${last ? ' gf' : ''}"><svg viewBox="0 0 24 24" focusable="false"><path d="${last ? STARP : 'M4.500 13c2.500-3.400 5-3.400 7.500 0s5 3.400 7.500 0'}"${last ? ' transform="translate(4.800 4.800) scale(.6)"' : ''}/></svg><i>${v}</i></span>`; }
  return h + '</span>';
};
Daily.line = function (r) {
  const t = r && r.dt; if (!t) return 'Good practice. See you on the trail.';
  const g = t.big ? TideGift.at(t.n) : null, at = (Math.floor(t.n / this.EVERY) + 1) * this.EVERY, nx = TideGift.at(at);
  const next = `<span class="dtn">Next gift at tide <b>${at}</b>: ${nx ? esc(nx.name) : this.BIG + ' sparks'}</span>`;
  if (t.again) return 'Good practice. A new tide comes tomorrow.' + this.row() + next;
  return (g ? `Tide ${t.n}! A gift: <b>${esc(g.name)}</b> and <b>${t.gift}</b> sparks. Find it at Camp, under Colors.` : t.big ? `Tide ${t.n}! The tide brought a gift: <b>${t.gift}</b> sparks.` : `The tide brought you <b>${t.gift}</b> sparks. A new tide comes tomorrow.`) + this.row() + next;
};
{
  const it0 = Camp.item; Camp.item = function (id) { return it0.call(this, id) || TideGift.item(id); };
  const dn0 = Daily.done; Daily.done = function (r) { dn0.call(this, r); TideGift.sync(); };
  const sc0 = showCamp;
  showCamp = function (from, keep) {
    sc0(from, keep); if (campTab !== 'col') return; const tab = scr.querySelector('.ctab'), h = TideGift.section(); if (!tab || !h) return;
    const y = scr.scrollTop, at = tab.querySelector('.cgrid'); let e = at; while (e && e.nextElementSibling && !e.nextElementSibling.matches('h3')) e = e.nextElementSibling;
    if (e) e.insertAdjacentHTML('afterend', h); else tab.insertAdjacentHTML('beforeend', h); tidy(scr); scr.scrollTop = y;
  };
  ACT.tidegift = a => TideGift.tap(a);
}

/* ---------- 3. the Canoe Journey can be picked up again ----------
   save.jr = { v: 1, i: trail, si: step, s: [steps], sp: sparks, m: misses, ms: [word ids missed], b: best run, st: run now, cb: best chain, f: found, h: harvests }
   A sign is [word id, flags, times come round again, result]; flags: 1 pick the word, 2 picture row, 4 picture question. Other steps are ['~', kind, a, b]. */
const Journey = {
  go: false, last: null, lastSi: -1,
  pack(r) {
    const s = r.steps.map(x => x.t === 'gate' ? [x.w.id, (x.qt === 'R' ? 1 : 0) + (x.pick ? 2 : 0) + (x.pic ? 4 : 0), +x.again || 0, x.res === true ? 1 : x.res === false ? 0 : -1]
      : x.t === 'harvest' ? ['~', 'h', x.kind, x.g] : x.t === 'run' ? ['~', 'r', x.form || ''] : x.t === 'camp' ? ['~', 'c'] : ['~', 'x']);
    return { v: 1, i: r.i, si: r.si, s, sp: r.sparks, m: r.misses, ms: r.missed.map(w => w.id), b: r.best, st: r.streak, cb: r.chainBest, f: r.found || 0, h: r.harv || null };
  },
  /* read it back; anything odd means there is no journey to pick up (null) */
  open() {
    const j = save && save.jr; if (!j || typeof j !== 'object' || !Array.isArray(j.s) || !save.done) return null;
    const n0 = v => { v = Math.floor(+v); return v > 0 && v < 1e6 ? v : 0; }, by = id => WORDS.find(w => w.id === id), steps = []; let si = n0(j.si), at = 0, cut = 0;
    for (const x of j.s) {
      const k = at++; let st = null; if (!Array.isArray(x)) { if (k < si) cut++; continue; }
      if (x[0] !== '~') { const w = by(x[0]); if (w) { st = { t: 'gate', w, qt: x[1] & 1 ? 'R' : 'M', review: true }; if (x[1] & 2) st.pick = true; if (x[1] & 4) st.pic = true; if (x[2]) st.again = x[2] > 1 ? n0(x[2]) : true; if (x[3] === 1) st.res = true; else if (x[3] === 0) st.res = false; } }
      else if (x[1] === 'h') st = { t: 'harvest', kind: Harvest.T[x[2]] ? x[2] : 'wood', g: n0(x[3]) || 12 };
      else if (x[1] === 'r') st = { t: 'run', form: x[2] === 'weave' ? 'weave' : '' };
      else if (x[1] === 'c') st = { t: 'camp', big: true };
      if (st) steps.push(st); else if (k < si) cut++;
    }
    si -= cut; if (!steps.length || steps[steps.length - 1].t !== 'camp') steps.push({ t: 'camp', big: true });
    const first = steps.filter(s => s.t === 'gate' && !s.again), done = first.filter(s => s.res != null).length; if (!done || si < 1 || si >= steps.length) return null;
    return { steps, si, done, all: first.length, sp: n0(j.sp), m: n0(j.m), ms: (Array.isArray(j.ms) ? j.ms : []).map(by).filter(Boolean), b: n0(j.b), st: n0(j.st), cb: n0(j.cb), f: n0(j.f), h: j.h && typeof j.h === 'object' ? j.h : null };
  },
  tick(r) { if (r === this.last && r.si === this.lastSi) return; this.last = r; this.lastSi = r.si; if (r.si > 0) { save.jr = this.pack(r); persist(); } },
  /* also when the game is paused or put away: the sparks caught since the last sign */
  keep() { const r = R; if (r && r.journey && r.si > 0 && r.state !== 'camp') { save.jr = this.pack(r); persist(); } },
  text(o) { return `You stopped after word ${o.done} of ${o.all}`; },
  ask() {
    const o = this.open(); if (!o) { startTrail(0, 'journey'); return; }
    dlg(`Canoe Journey. ${this.text(o)}. Keep paddling, or start over?`, `<button class="rb x" data-act="close" aria-label="Close">${svg('close')}</button><div class="eyebrow">Canoe Journey</div><h2>${o.done} of ${o.all} words</h2>${WAVE}<span class="ubar jbar" role="img" aria-label="${o.done} of ${o.all} words"><i style="width:${Math.round(o.done / o.all * 100)}%"></i></span>
      <p class="lead">Your place is saved. You can keep paddling from here.</p>`, `<button class="btn pri" data-act="jgo">${svg('play')}Keep paddling</button><button class="btn" data-act="jnew">Start over</button>`, 'jask', '.btn.pri');
  }
};
{
  const jn0 = Learn.journey; Learn.journey = function () { const o = Journey.go && Journey.open(); Journey.cur = o || null; return o ? { fresh: [], steps: o.steps, pool: WORDS.slice() } : jn0.call(this); };
  const st0 = startTrail;
  startTrail = function (i, practice) {
    Journey.cur = null; if (practice === 'journey' && !Journey.go && save.jr) { save.sparks += (Journey.open() || { sp: 0 }).sp; delete save.jr; }      // starting over: the sparks caught so far are kept
    st0(i, practice); const o = Journey.cur, r = R; Journey.last = r; Journey.lastSi = r ? r.si : -1; if (!o || !r || !r.journey || r.steps !== o.steps) return;
    Object.assign(r, { si: o.si, sparks: o.sp, misses: o.m, missed: o.ms, best: o.b, streak: o.st, chainBest: o.cb, found: o.f }); if (o.h) r.harv = o.h; r.lit = r.sparks >= r.goal; Journey.lastSi = r.si;
    tip('Keep paddling!', 3); pills(); setSparks();
  };
  const fr0 = finishRun;
  finishRun = function () {
    const r = R; if (r && r.journey) delete save.jr;
    if (r && r.bright && r.misses <= Bright.MISS && !Bright.has(r.i)) { r.sparks += NextUp.STAR; r.brGift = NextUp.STAR; }
    fr0();
  };
  const rp0 = renderPause;
  renderPause = function (f) { rp0(f); if (R && R.journey) { Journey.keep(); const h = modal.querySelector('.card h2'); if (h) h.insertAdjacentHTML('afterend', '<p class="lead jsv">Your place is saved. You can leave and come back.</p>'); try { cardFit(); } catch (e) { } } };
  window.addEventListener('pagehide', () => Journey.keep());
  ACT.journey = () => { if (!save.done) return; if (Journey.open()) Journey.ask(); else startTrail(0, 'journey'); };
  ACT.jgo = () => { Journey.go = true; try { startTrail(0, 'journey'); } finally { Journey.go = false; } };
  ACT.jnew = () => startTrail(0, 'journey');
}

/* ---------- 4. what comes next, for a player who has finished every trail ---------- */
const NextUp = {
  STAR: 30,                                                   // sparks for a trail's bright star, the first time
  get() {
    if (!save.done) return null; const o = Journey.open(), nb = Bright.next(Math.max(-1, Bright.lastI));
    if (o) return { k: 'journey', act: 'journey', arg: '', t: 'Canoe Journey', s: this.short(o), pic: svg('play') };
    if (!save.jn) return { k: 'journey', act: 'journey', arg: '', t: 'Canoe Journey', s: `Paddle with all ${NW} words`, pic: svg('play') };
    if (nb >= 0) return { k: 'bright', act: 'bright', arg: nb, t: 'Bright star', s: `Trail ${nb + 1} · ${TRAILS[nb].name}`, pic: Bright.star(true, '', true) };
    return null;
  },
  short: o => `Keep paddling: ${o.done} of ${o.all}`,
  btn(n, cls) { return `<button class="btn pri ${cls || ''}" data-act="${n.act}" data-arg="${n.arg}">${n.pic}<span>${esc(n.t)}<small>${esc(n.s)}</small></span></button>`; }
};
finaleCard = function () {
  const st = (n, l) => `<div><b>${n}</b><span>${l}</span></div>`, n = NextUp.get(), li = (pic, t, s) => `<li><span class="wni">${pic}</span><span><b>${t}</b><br>${s}</span></li>`;
  dlg(`You finished all ${TRAILS.length} trails. ${WORDS.filter(known).length} words, ${totalStars()} stars. Next: the Canoe Journey, bright stars and the Daily Tide.`, `<div class="finale"><div class="fpic">${stepPic('fire')}</div><h2>You finished all ${TRAILS.length} trails</h2>
  <div class="stats">${st(WORDS.filter(known).length, 'words met')}${st(totalStars(), 'of ' + TRAILS.length * 3 + ' stars')}${st(totalFires(), totalFires() === 1 ? 'bright fire' : 'bright fires')}</div>
  <p class="lead">${esc(TRAILS[TRAILS.length - 1].note)}</p><h3 class="sub3">What comes next</h3><ul class="wnl">${li(svg('map'), 'Canoe Journey', `Paddle the bay with all ${NW} words.`)}${li(Bright.star(true, '', true), 'Bright stars', 'One more to earn on every trail.')}${li('<svg class="ic wnt" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 13c2.5-3.4 5-3.4 7.5 0s5 3.4 7.5 0"/></svg>', 'Daily Tide', 'A short trail, new each day.')}</ul></div>`,
    (n ? `<button class="btn pri" data-act="${n.act}" data-arg="${n.arg}">${n.k === 'bright' ? '' : svg('play')}${esc(n.t)}</button><button class="btn" data-act="title">Later</button>` : `<button class="btn pri" data-act="title">Home</button>`), 'book fin2', '.btn.pri');
  setTimeout(() => { if (modal.querySelector('.finale')) Snd.play('unlock'); }, 250);
};
{
  const th0 = setTheme; let sky = '';
  setTheme = function (ti) { if (sky) { const w = WX; WX = { ti, force: sky }; try { th0(ti); } finally { WX = w; } } else th0(ti); };
  const st0 = showTitle;
  showTitle = function () {
    try { TideGift.sync(); sky = save.dt.sky || ''; } catch (e) { sky = ''; } try { st0(); } finally { sky = ''; }
    const n = NextUp.get(), go = n && scr.querySelector('.title .btn.go[data-act="play"]'); if (!go) return;
    go.outerHTML = NextUp.btn(n, 'go'); focusOn(scr.querySelector('.title .btn.go')); fit(scr);
  };
  const sm0 = showMap;
  showMap = function () {
    sm0(); const j = scr.querySelector('.mapp [data-act="journey"]'), n = NextUp.get(); if (!j) return; const o = Journey.open();
    if (o) { const s = j.querySelector('small'); if (s) s.textContent = NextUp.short(o); }
    if (n && n.k === 'journey') return; j.classList.remove('pri'); const b = scr.querySelector('.mapp .brsum');
    if (n) { j.insertAdjacentHTML('beforebegin', NextUp.btn(n, 'practice nxb')); j.style.marginTop = '.1rem'; if (b) j.parentNode.insertBefore(b, j); }
  };
  const rs0 = results;
  results = function () {
    rs0(); const r = R; if (!r) return; const acts = modal.querySelector('.res .acts'), lead = modal.querySelector('.res .lead'); if (!acts) return;
    if (r.brGift) { const c = modal.querySelector('.brcount'); if (c) c.insertAdjacentHTML('beforeend', ` · +${r.brGift} sparks`); }
    if (!r.journey) return; const n = NextUp.get(), camp = acts.querySelector('.campb'), ch = camp ? camp.outerHTML : ''; if (!n || n.k !== 'bright') return;
    if (lead) lead.insertAdjacentHTML('beforeend', '<br>Next: a bright star on every trail, and a new Daily Tide each day.');
    acts.innerHTML = NextUp.btn(n) + '<button class="btn" data-act="title">Home</button>' + ch; tidy(modal); focusOn(acts.querySelector('.pri'));
  };
  /* the button table was filled before these wraps: point it at the wrapped screens */
  ACT.title = () => showTitle(); ACT.map = () => showMap(); ACT.finale = () => finaleCard();
}
