/* ===== Language Quest — learning plan, spaced review and progress (logic only, no drawing) =====
   Loads after world.js and before play.js. Everything here survives old, partial or damaged saved data
   and makes no assumption about how many words, stories, trails or categories there are. */

/* ---------- saved data: repair gently, only ever ADD fields ---------- */
function fixSave() {
  let s = save; if (!s || typeof s !== 'object' || Array.isArray(s)) s = save = {};
  const n0 = v => { v = Math.floor(+v); return v > 0 && isFinite(v) ? v : 0; };
  if (!Array.isArray(s.stars)) s.stars = [];
  for (let i = 0; i < s.stars.length; i++) s.stars[i] = clamp(n0(s.stars[i]), 0, 3);
  if (s.stars.length > TRAILS.length) s.stars.length = TRAILS.length;
  s.unlocked = clamp(n0(s.unlocked), 0, TRAILS.length - 1);
  if (!s.mi || typeof s.mi !== 'object' || Array.isArray(s.mi)) s.mi = {};
  for (const k in s.mi) { const m = s.mi[k]; if (!m || typeof m !== 'object') s.mi[k] = { c: 0, m: 0 }; else { m.c = n0(m.c); m.m = n0(m.m); } }
  s.sparks = n0(s.sparks); if (s.pace !== 'easy' && s.pace !== 'fast') s.pace = '';
  s.sound = s.sound !== false; s.music = s.music !== false; s.big = !!s.big; s.tut = n0(s.tut);
  /* added by the play agent */
  s.plays = n0(s.plays); s.days = n0(s.days); s.lastDay = n0(s.lastDay); s.best = n0(s.best); s.wild = n0(s.wild); s.prac = n0(s.prac);
  if (!s.tips || typeof s.tips !== 'object') s.tips = {};
  if (!s.badges || typeof s.badges !== 'object') s.badges = {};
  /* added in the second gameplay pass: bright fires per trail, the bonus word a trail gave, the day of the last warm-up */
  if (!s.fires || typeof s.fires !== 'object' || Array.isArray(s.fires)) s.fires = {};
  if (!s.bonus || typeof s.bonus !== 'object' || Array.isArray(s.bonus)) s.bonus = {};
  s.warm = n0(s.warm);
  /* added with Camp: fire points spent (save.sparks stays the lifetime total), and what has been got and chosen there */
  s.spent = Math.min(n0(s.spent), s.sparks);
  if (!s.shop || typeof s.shop !== 'object' || Array.isArray(s.shop)) s.shop = {};
  const sh = s.shop; if (!sh.own || typeof sh.own !== 'object' || Array.isArray(sh.own)) sh.own = {}; if (!sh.seen || typeof sh.seen !== 'object' || Array.isArray(sh.seen)) sh.seen = {};
  for (const k of ['l', 'w', 'col']) if (typeof sh[k] !== 'string') sh[k] = '';
  for (const k of ['hat', 'body', 'carry', 'canoe', 'pad', 'pk']) if (typeof sh[k] !== 'string') sh[k] = '';      // added with the things to wear, carry and paddle: '' = the look the game always had
  if (!sh.up || typeof sh.up !== 'object' || Array.isArray(sh.up)) sh.up = {};
  sh.fed = sh.fed ? 1 : 0;                                   // the companion has been fed at Camp: it fetches sparks on the next trail
  try { Learn.fix(); } catch (e) { }                         // 1.2: day-based review fields (nothing to do on the very first call, before Learn exists)
  return s;
}
fixSave();

/* ---------- spaced review (1.2: counted in days, not in trails played) ----------
   save.mi[id] = {c: times right, m: times missed, b: box 0..5 (how well it is known), t: play number it was last asked,
   x: play number of its last miss, u: play number it last moved up a box,
   g: the day its present box began, d: the day it was last asked}          (g and d were added in 1.2)
   A word is due GAPS[b] days after its box began. Right when it is due: up one box. Right before that: nothing changes, so one long
   sitting can never make a word "strong". Box 3 ("strong") therefore means: right on at least three different days, over four days or more.
   A miss: a strong word goes back to box 1, any other to box 0, and it cannot move up again on that trail.
   For other screens: Learn.strength(w) 0 not met, 1 new, 2 growing, 3 strong; Learn.dueCount(); Learn.summary(). Call fixSave() after swapping `save`. */
const Learn = {
  GAPS: [0, 1, 3, 7, 16, 35],
  OLD: [1, 1, 3, 6, 10, 16],                                 // version 1.1's gaps, in trails played: read only when an old save is brought over
  /* bring over words saved before 1.2, and repair days. A box is kept, but never higher than the number of days played (a box is a day's work now).
     The words come due a few a day, the ones 1.1 would have asked first in front, so nobody comes back to a pile. */
  fix() {
    const day = Progress.day(), old = [];
    for (const w of WORDS) {
      const m = save.mi[w.id]; if (!m) continue;
      if (typeof m.g === 'number' && isFinite(m.g)) { if (m.g > day) m.g = day; if (!(m.d <= day)) m.d = day; } else old.push(w);      // a clock that was set ahead and put back
    }
    const late = w => (save.mi[w.id].t || 0) + this.OLD[this.box(w)] - save.plays;
    old.map(w => ({ w, s: late(w) })).sort((a, b) => a.s - b.s).forEach((o, k) => {
      const m = save.mi[o.w.id], b = m.b = Math.min(this.box(o.w), save.days || 2), gap = this.GAPS[b];
      m.g = day - gap + Math.min(gap, Math.floor(k / 6)); m.d = Math.min(day, save.lastDay || day);
    });
  },
  box(w) { const m = save.mi[w.id]; if (!m) return 0; if (m.b == null) m.b = clamp(Math.floor(m.c - m.m), 0, 3); return clamp(m.b | 0, 0, 5); },
  dueIn(w) { const m = save.mi[w.id]; return !m ? null : m.g == null ? 0 : m.g + this.GAPS[this.box(w)] - Progress.day(); },      // days until it is due; 0 or less: due now
  due(w) { const n = this.dueIn(w); return n != null && n <= 0; },
  /* one answer. helped: an ember or a second miss had taken one sign away, so being right does not move the word up */
  mark(w, ok, helped) {
    const m = mi(w), b = this.box(w), p = save.plays, day = Progress.day(); if (m.g == null) m.g = day;
    if (!ok) { m.b = b >= 3 ? 1 : 0; m.g = day; m.x = p; }
    else if (!helped && m.x !== p && day - m.g >= this.GAPS[b]) { if (R) (R.ups || (R.ups = [])).push([m, b, m.g]); m.b = Math.min(5, b + 1); m.g = day; m.u = p; }
    m.t = p; m.d = day;
  },
  /* first tries on a run: how many signs, how many right */
  tries(r) { const g = r.steps.filter(s => s.t === 'gate' && !s.again && (s.res === true || s.res === false)); return { n: g.length, ok: g.filter(s => s.res).length }; },
  /* at the fire: a run where half the first tries or fewer were right looks like guessing (three signs: a guess is right one time in three).
     Its words keep the box they had, so they are asked again soon. Nothing is said and nothing is taken away. */
  settle(r) { const t = this.tries(r), u = r.ups || []; r.ups = null; if (t.n < 4 || t.ok * 2 > t.n) return false; u.reverse().forEach(a => { if (a[0].b > a[1]) { a[0].b = a[1]; a[0].g = a[2]; } }); return true; },
  /* stars are first tries: 3 = every one right, 2 = at least three in four, 1 = finished */
  stars(r) { const n = this.tries(r).n; return r.misses === 0 ? 3 : r.misses <= Math.max(1, Math.floor(n / 4)) ? 2 : 1; },
  /* a missed sign or picture comes back a little later, and again, until it is right. From the third asking (Easy pace) one wrong sign is taken away (learn.js). */
  again(r, g) {
    const st = g.st, w = st.w, n = (+st.again || 0) + 1; if (n === 1) { r.misses++; if (!r.missed.includes(w)) r.missed.push(w); }
    if (n > 2) return;      // 1.2: a word comes back twice at most on one trail, so a trail always ends; it stays due and returns another day
    const same = s => s && s.t === 'gate' && s.w === w; let pos;
    if (st.pick && r.steps[r.si + 1] && r.steps[r.si + 1].pick) { pos = r.si + 1; while (r.steps[pos] && r.steps[pos].pick) pos++; }
    else { pos = Math.min(r.si + 3, r.steps.length - 1); while (pos < r.steps.length - 1 && (same(r.steps[pos]) || same(r.steps[pos - 1]))) pos++; }
    r.steps.splice(pos, 0, { t: 'gate', w, qt: g.q.qt, pick: !!st.pick, again: n, review: st.review });
  },
  /* how much a word needs practice: missed often, low box, due */
  need(w) {
    const m = save.mi[w.id]; if (!m) return 0; const b = this.box(w), gap = Math.max(1, this.GAPS[b]), late = Math.max(0, Progress.day() - m.g - gap) / gap;
    return (this.due(w) ? 6 + 8 / (1 + late) : 0)      // due. Words only just due come first: they are the ones that can still be kept
      + (5 - b) * .3 + clamp(m.m * 2 - m.c, 0, 6) * .2
      + Math.min(16, Math.max(0, save.plays - (m.t || 0))) * .25            // the same sitting: what was not asked for a few trails comes before what was just asked
      + Math.max(0, Progress.day() - (m.d || 0)) * .1                      // a word left alone comes forward a little every day (and see order)
      + (m.x && m.x >= save.plays - 1 && b <= 1 ? 6 : 0);
  },
  /* words missed on the last trail played: these come back first */
  fresh1() { return WORDS.filter(w => { const m = save.mi[w.id]; return m && m.x && m.x >= save.plays - 1 && this.box(w) <= 1; }).length; },
  /* words in the order to ask them. No word is ever left out for good: the two that have waited longest, if ten days or more, always come second and third */
  order(list, noise) {
    const day = Progress.day(), wait = w => day - (save.mi[w.id].d || 0), l = list.map(w => ({ w, s: this.need(w) + Math.random() * noise })).sort((a, b) => b.s - a.s).map(o => o.w);
    const old = l.filter(w => wait(w) >= 10).sort((a, b) => wait(b) - wait(a)).slice(0, 2).filter(w => l.indexOf(w) > 2);
    old.forEach(w => { l.splice(l.indexOf(w), 1); l.splice(1, 0, w); }); return l;
  },
  review(excl, n) { return this.order(WORDS.filter(w => known(w) && !excl.includes(w)), 2).slice(0, n); },
  dueCount() { return WORDS.filter(w => this.due(w)).length; },
  strength(w) { return Progress.strength(w); },
  /* everything a screen may want to know, in one call: counts, and one row a word (dueIn: days, 0 or less = now; last: day number, 0 = never asked) */
  summary() {
    fixSave(); const words = WORDS.map(w => { const m = save.mi[w.id] || {}; return { w, strength: this.strength(w), box: this.box(w), due: this.due(w), dueIn: this.dueIn(w), right: m.c || 0, missed: m.m || 0, last: m.t ? m.d || 0 : 0 }; });
    const n = k => words.filter(o => o.strength === k).length; return { total: NW, met: NW - n(0), fresh: n(1), growing: n(2), strong: n(3), due: words.filter(o => o.due).length, words };
  },
  /* the words a trail teaches. Words beyond 3 per trail (if staff add more) are shared out, one more per trail.
     Trails past the end of the word list bring back the words this player finds hardest. */
  fresh(i) {
    const T = TRAILS.length, out = [];
    if (i * 3 < NW) { for (let k = i * 3; k < Math.min(NW, i * 3 + 3); k++) out.push(WORDS[k]); for (let k = T * 3 + i; k < NW && out.length < 6; k += T) out.push(WORDS[k]); return out; }
    const hard = this.review([], 3); return hard.length >= 3 ? hard : wordsFor(i);
  },
  /* fair choices: same kind of word when possible, words already met first, never two right answers */
  norm: s => String(s == null ? '' : s).trim().toLowerCase(),
  options(w, taught, fresh) {
    const N = this.norm, picked = [w], ok = x => !picked.some(p => p === x || N(p.meaning) === N(x.meaning) || N(p.word) === N(x.word));
    const met = x => known(x) || (taught && taught.includes(x)), soon = x => met(x) || (fresh && fresh.includes(x));
    const tiers = [x => x.category === w.category && met(x), x => x.category === w.category && soon(x), x => x.category === w.category, met, () => true];
    for (const t of tiers) { for (const x of shuffle(WORDS.filter(t))) { if (picked.length >= 3) break; if (ok(x)) picked.push(x); } if (picked.length >= 3) break; }
    return shuffle(picked);
  },
  /* animals that can turn up beside the trail: only words already met, and only where they would live */
  WATER: ['salmon', 'eel', 'sturgeon', 'whale', 'sea otter', 'trout', 'crab', 'shrimp', 'beaver', 'seal', 'duck', 'heron', 'otter'],
  wild(i, excl) {
    const t = TRAILS[i], water = !!t && (t.mode === 'bay' || t.mode === 'river'), N = this.norm;
    const c = WORDS.filter(w => known(w) && !excl.includes(w) && (!Icons.has || Icons.has(w.meaning)) && (/animal|bird/i.test(w.category || '') || this.WATER.includes(N(w.meaning))) && (/bird/i.test(w.category || '') || this.WATER.includes(N(w.meaning)) === water));
    if (!c.length) return null; return c.map(w => ({ w, s: this.need(w) + Math.random() * 4 })).sort((a, b) => b.s - a.s)[0].w;
  },
  /* ---- the shape of each trail ----
     Tokens: T1 M1 R1 = meet / find the meaning of / pick the word for new word 1 (the same for 2 and 3);
     v = a review sign; wld = an animal on the trail (a word already met, or the trail's bonus word);
     bon = the bonus word's second sign (nothing when the trail has no bonus word);
     cat = "find the picture" rows; gat = things to find along the lanes; run = spark trail; rap = a longer, winding spark stretch.
     A word is always met (T) before any sign asks it, something else always comes between its card and its first sign, and every new word gets both M and R.
     On a trail walked before, a word already growing or strong gets no card and one sign; its other sign goes to a word that is due. */
  SHAPES: {
    A: 'T1 T2 M1 M2 T3 R1 M3 R2 run R3 v',
    B: 'T1 T2 M1 T3 M2 wld M3 cat R1 R2 rap R3 bon',
    C: 'wld T1 T2 M1 M2 R1 gat T3 R2 M3 v R3 bon',
    D: 'T1 T2 M1 run M2 T3 R1 M3 cat R2 v R3 v',
    E: 'T1 T2 M1 M2 wld R1 T3 R2 rap M3 v R3 bon',
    F: 'wld T1 T2 M1 M2 R1 cat T3 R2 M3 gat R3 v v v run'
  },
  ORDER: 'ABDEACBEDF' + 'CBEDACBDEF' + 'CBDEACBDEF',
  shape(i) { return this.ORDER[i % this.ORDER.length] || 'A'; },
  /* things that belong in this kind of place, from the words already met (looked up by kind, never by spelling) */
  RIVER: ['salmon', 'eel', 'sturgeon', 'trout', 'beaver', 'duck', 'heron', 'otter'],
  fits(w, mode) {
    const N = this.norm, m = N(w.meaning), c = w.category || '', wa = this.WATER.includes(m);
    if (mode === 'bay') return wa || c === 'Shore';
    if (mode === 'river') return this.RIVER.includes(m);
    if (mode === 'beach') return c === 'Shore';
    return (/animal/i.test(c) && !wa) || /bird|plant/i.test(c);
  },
  placeWords(i, excl) { const t = TRAILS[i]; return t ? WORDS.filter(w => known(w) && !excl.includes(w) && Icons.has(w.meaning) && this.fits(w, t.mode)) : []; },
  /* one animal met early, on three of the first trails, so that pictures of living things arrive before trail 8.
     It is taught with the normal new-word card first. Which words each trail teaches does not change. */
  BONUS: [1, 3, 5],
  bonus(i) {
    if (!this.BONUS.includes(i) || i * 3 >= NW) return null;
    const had = save.bonus[i]; if (had != null) { const w0 = WORDS.find(w => w.id === had); return w0 && !(known(w0) && this.box(w0) >= 2) ? w0 : null; }
    const t = TRAILS[i], water = t.mode === 'bay' || t.mode === 'river', N = this.norm, fr = this.fresh(i);
    return WORDS.find(w => !known(w) && !fr.includes(w) && Icons.has(w.meaning) && /animal/i.test(w.category || '') && this.WATER.includes(N(w.meaning)) === water) || null;
  },
  plan(i) {
    const fresh = this.fresh(i), steps = [], g = (w, qt, x) => Object.assign({ t: 'gate', w, qt }, x || {}), key = this.shape(i);
    const toks = this.SHAPES[key].split(' '), first = i === 0 && !save.stars[0];
    const bon = this.bonus(i), wl = bon ? null : this.wild(i, fresh), used = fresh.concat(wl ? [wl] : [], bon ? [bon] : []);
    const nD = this.dueCount(), steady = WORDS.filter(known).length >= 12, nV = clamp(Math.max(toks.filter(t => t === 'v').length, this.fresh1(), nD >= 6 || steady ? 2 : 0), 0, 4);
    const rv = this.review(used, nV + 8), met = [], nF = fresh.length, sure = w => (save.stars[i] || 0) > 0 && i * 3 < NW && known(w) && this.box(w) >= 2;
    let vi = 0, catDone = false, bonM = null;
    const rvGate = () => { const w = rv[vi++]; if (!w) return; const b = this.box(w); steps.push(g(w, b <= 1 ? 'M' : b >= 3 ? 'R' : Math.random() < .5 ? 'M' : 'R', { review: true, pic: b >= 3 })); };
    for (const tk of toks) {
      const k = +tk[1] - 1, w = fresh[k];
      if (bonM && steps[steps.length - 1].t === 'gate') { steps.push(bonM); bonM = null; }      // the bonus word's first sign: after its card and one other sign
      if (tk[0] === 'T' && tk.length === 2) { if (w) { if (i * 3 < NW ? !sure(w) : !(known(w) && this.box(w) >= 2)) steps.push({ t: 'teach', w }); met.push(w); } }   // a trail's own words get their card until they are growing; the last trails only show a card for words not yet well known
      else if ((tk[0] === 'M' || tk[0] === 'R') && tk.length === 2) { if (w && tk[0] === 'M' && sure(w) && rv[vi]) rvGate(); else if (w) steps.push(g(w, tk[0])); }
      else if (tk === 'v') { if (!(first && !rv.length)) rvGate(); }
      else if (tk === 'wld') {
        if (bon) { steps.push({ t: 'teach', w: bon, bonus: true }); bonM = g(bon, 'M', { bonus: true }); }
        else if (wl) steps.push(g(wl, 'R', { wild: true, review: true }));
      }
      else if (tk === 'bon') { if (bon) steps.push(g(bon, 'R', { wild: true, bonus: true })); }
      else if (tk === 'cat') {                                /* find-the-picture rows: one new word and two from earlier trails (more new ones while few words are met) */
        const ws = met.slice(rv.length - vi >= 2 ? -1 : -3); for (const x of rv.slice(vi)) { if (ws.length >= 3) break; ws.push(x); vi++; }
        if (ws.length >= 2) { shuffle(ws).forEach(x => steps.push(g(x, 'M', { pick: true, review: !fresh.includes(x) }))); catDone = true; }
      }
      else if (tk === 'gat') {
        const pool = this.placeWords(i, []).map(x => ({ w: x, s: this.need(x) + Math.random() * 3 })).sort((a, b) => b.s - a.s).map(o => o.w);
        if (pool.length >= 3) steps.push({ t: 'gather', ws: pool.slice(0, 3), extra: pool.slice(3, 6) });
        else if (!catDone) { const ws = rv.slice(vi, vi + 3); vi += ws.length; if (ws.length >= 2) ws.forEach(x => steps.push(g(x, 'M', { pick: true, review: true }))); else steps.push({ t: 'run', form: 'weave' }); }
        else steps.push({ t: 'run', form: 'weave' });
      }
      else if (tk === 'run') steps.push({ t: 'run', big: key === 'F' });
      else if (tk === 'rap') steps.push({ t: 'run', form: 'rap' });
      else if (tk[0] === '+') Late.tok(tk, { i, steps, g, fresh, used, next: () => rv[vi++] });      /* 1.2 play: stretches of the later trails (60_play12.js). It takes its words from here. */
    }
    for (let n = toks.filter(t => t === 'v').length; n < nV; n++) rvGate();   // words missed last time, or many words due: a few more review signs before the fire
    /* any new word beyond the third (if staff add words) still gets met and asked */
    if (bonM) steps.push(bonM);
    for (let k = 3; k < nF; k++) { const w = fresh[k]; if (!(known(w) && this.box(w) >= 2)) steps.push({ t: 'teach', w }); steps.push(g(w, 'M')); steps.push(g(w, 'R')); }
    this.spread(steps); Harvest.plan(i, steps, key); steps.push({ t: 'camp', big: key === 'F' }); return { fresh, steps, shape: key, bonus: bon };
  },
  /* no sign right after its own word's card or sign: it changes places with the next sign that may stand there */
  spread(steps) {
    const own = (a, s) => !!a && (a.t === 'gate' || a.t === 'teach') && a.w === s.w;
    for (let k = 1; k < steps.length; k++) {
      const s = steps[k]; if (s.t !== 'gate' || !own(steps[k - 1], s)) continue;
      for (let j = k + 1; j < steps.length; j++) {
        const o = steps[j]; if (o.t !== 'gate' || o.w === s.w || !!o.pick !== !!s.pick || steps.slice(k, j).some(x => x.t === 'teach' && x.w === o.w) || own(steps[j - 1], s) && j - 1 !== k || own(steps[j + 1], s) || j > k + 1 && own(steps[k + 1], o)) continue;
        steps[k] = o; steps[j] = s; break;
      }
    }
  },
  /* practice: the six words this player finds hardest; the three hardest come round twice, the second time as pictures to find */
  practice() {
    const pool = WORDS.filter(known).map(w => ({ w, s: this.need(w) + Math.random() * 1.5 })).sort((a, b) => b.s - a.s).slice(0, 6).map(o => o.w);
    if (pool.length < 3) return null;
    const steps = [], first = {}; shuffle(pool).forEach((w, j) => { first[w.id] = this.box(w) <= 1 ? 'M' : j % 2 ? 'R' : 'M'; steps.push({ t: 'gate', w, qt: first[w.id], review: true }); });
    steps.splice(Math.min(3, steps.length), 0, { t: 'run', form: Math.random() < .5 ? 'weave' : '' });
    shuffle(pool.slice(0, 3)).forEach(w => steps.push(first[w.id] === 'M' ? { t: 'gate', w, qt: 'R', review: true } : { t: 'gate', w, qt: 'M', review: true, pick: true }));
    steps.push({ t: 'camp' }); return { fresh: [], steps, pool };
  },
  /* the canoe journey: every word once, in a new order each time, with open water to rest between legs */
  journey() {
    const steps = [], all = shuffle(WORDS.slice());
    all.forEach((w, j) => { const pick = j % 3 === 2; steps.push({ t: 'gate', w, qt: pick || !(j % 2) ? 'M' : 'R', review: true, pick }); if (j % 8 === 7 && j < all.length - 1) steps.push({ t: 'run', form: j % 16 === 7 ? 'weave' : '' }); });
    Harvest.journey(steps); steps.push({ t: 'camp', big: true }); return { fresh: [], steps, pool: all };
  },
  /* today's warm-up: the three words most due, as pictures to find and then as words to pick. About half a minute. */
  warmup() {
    const pool = WORDS.filter(known).map(w => ({ w, s: this.need(w) + Math.random() })).sort((a, b) => b.s - a.s).slice(0, 3).map(o => o.w);
    if (pool.length < 3) return null;
    const steps = []; shuffle(pool).forEach(w => steps.push({ t: 'gate', w, qt: 'M', review: true, pick: true })); steps.push({ t: 'run', form: 'weave' });
    shuffle(pool).forEach(w => steps.push({ t: 'gate', w, qt: 'R', review: true })); steps.push({ t: 'camp' }); return { fresh: [], steps, pool, warm: true };
  }
};

/* ---------- progress, badges, word of the day (data only; screens.js decides how to show it) ---------- */
const Progress = {
  last: null, _extra: 0,
  day: () => { const o = window.LQDAY; if (o != null && o !== '' && isFinite(+o)) return Math.floor(+o); const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5); },
  touch() { fixSave(); const d = this.day(); if (save.lastDay !== d) { save.lastDay = d; save.days++; } },
  /* 0 not met yet, 1 new, 2 growing, 3 strong */
  strength(w) { if (!known(w)) return 0; const b = Learn.box(w); return b >= 3 ? 3 : b >= 2 ? 2 : 1; },
  totals() {
    fixSave(); const met = WORDS.filter(known);
    return { words: met.length, wordsTotal: NW, strong: met.filter(w => this.strength(w) === 3).length, due: Learn.dueCount(), sparks: save.sparks + this._extra,
      stars: save.stars.reduce((a, b) => a + (b || 0), 0), starsMax: TRAILS.length * 3, trails: save.stars.filter(Boolean).length, trailsTotal: TRAILS.length,
      bestStreak: save.best, days: save.days, animals: save.wild, practices: save.prac,
      fires: TRAILS.filter(t => save.fires[t.i]).length, firesTotal: TRAILS.length };
  },
  defs() {
    const t = () => this.totals(), half = Math.ceil(NW / 2), ten = Math.min(10, NW), d = [
      ['first', 'First trail', 'Finish your first trail', () => t().trails >= 1],
      ['words10', ten + ' words', 'Meet ' + ten + ' words', () => t().words >= ten],
      ['wordsHalf', 'Half the words', 'Meet ' + half + ' words', () => t().words >= half],
      ['wordsAll', 'Every word', 'Meet all ' + NW + ' words', () => t().words >= NW],
      ['clear', 'Clear trail', 'Get every sign right on a trail', () => save.stars.some(s => s === 3)],
      ['clear5', 'Five clear trails', 'Earn three stars on five trails', () => save.stars.filter(s => s === 3).length >= 5],
      ['row10', 'Ten in a row', 'Get ten signs right in a row', () => save.best >= 10],
      ['sparks', 'Spark catcher', 'Catch 500 sparks', () => t().sparks >= 500],
      ['fire', 'Bright fire', 'Catch enough sparks to make a campfire burn bright', () => t().fires >= 1],
      ['fires10', 'Ten bright fires', 'Light a bright fire on ten trails', () => t().fires >= 10],
      ['wild', 'Animal friend', 'Name five animals on the trail', () => save.wild >= 5],
      ['practice', 'Good memory', 'Finish three practice rounds', () => save.prac >= 3],
      ['strong', 'Strong words', 'Know ten words well', () => t().strong >= Math.min(10, NW)]
    ];
    CHAPTERS.forEach((c, n) => { const ts = TRAILS.filter(x => x.ch === n); if (ts.length) d.push(['ch' + n, c, 'Finish every trail in chapter ' + (n + 1), () => ts.every(x => save.stars[x.i] > 0)]); });
    return d;
  },
  badges() { fixSave(); return this.defs().map(d => { let got = !!save.badges[d[0]]; if (!got) try { got = !!d[3](); } catch (e) { } return { id: d[0], name: d[1], hint: d[2], got }; }); },
  /* record badges earned since last time; returns the new ones */
  award() { const out = []; for (const b of this.badges()) if (b.got && !save.badges[b.id]) { save.badges[b.id] = this.day(); out.push(b); } return out; },
  /* a word for today: one the player has met and should see again when there is one, else the next new word */
  daily() {
    fixSave(); if (!NW) return null; const d = this.day(), met = WORDS.filter(known);
    const pool = met.length ? met.filter(w => Learn.due(w)) : []; const list = pool.length ? pool : met.length ? met : WORDS;
    const w = list[d % list.length]; return { w, met: known(w), strength: this.strength(w) };
  },
  best(i) { return save.stars[i] || 0; },
  warmDue() { fixSave(); return save.warm !== this.day() && WORDS.filter(known).length >= 3; }
};

