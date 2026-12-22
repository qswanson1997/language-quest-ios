/* ===== Language Quest — the run: trail steps, sign gates, sparks, wildlife, pace =====
   Learning rules live in play2.js (Learn, Progress). Input and the frame loop live in main.js. */
let R = null;
/* --- shared UI helpers (screens.js builds its cards and pages on these) --- */
const scr = $('#screen'), modal = $('#modal'), hud = $('#hud'), promptEl = $('#prompt'), hintEl = $('#hint');
const IPX = cls => cls === 'pic' && (window.devicePixelRatio || 1) > 1.5 ? 512 : 256;   /* the big picture on a word card is drawn sharper on phones and tablets */
const ico = (m, cls) => `<canvas data-ico="${esc(m)}" width="${IPX(cls)}" height="${IPX(cls)}" class="${cls || ''}"></canvas>`;
function hydrate(root) { root.querySelectorAll('canvas[data-ico]').forEach(c => { c.getContext('2d').drawImage(Icons.get(c.dataset.ico, c.width), 0, 0); }); }
function screen(html) { scr.innerHTML = html || ''; scr.classList.toggle('on', !!html); scr.scrollTop = 0; hydrate(scr); G.covered = !!html && !scr.querySelector('.title'); }
function card(html) { modal.innerHTML = html ? `<div class="card">${html}</div>` : ''; modal.classList.toggle('on', !!html); modal.scrollTop = 0; if (html) { hydrate(modal); Snd.play('card'); const b = modal.querySelector('.btn.pri') || modal.querySelector('button'); if (b) try { b.focus({ preventScroll: true }); } catch (e) { } } }
const fast = () => save.pace === 'fast';
const vib = n => { try { if (window.Native) window.Native.vib(n); } catch (e) { } };      // a small buzz: iPhone haptics in the app, navigator.vibrate in a browser (native.js)
const say = w => /^\d+$/.test(w.meaning) ? 'the number ' + w.meaning : w.meaning;
const SPARK_SVG = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5c.8 5.6 3.4 8.5 9.5 9.5-6.1 1-8.7 3.9-9.5 9.5-.8-5.6-3.4-8.5-9.5-9.5 6.1-1 8.7-3.9 9.5-9.5z"/></svg>';
const hint = t => { hintEl.textContent = t || ''; hintEl.classList.toggle('on', !!t); hintFit(); };
/* every hint goes through here: it never reaches the Ember button and never lies over the traveller. The text gets smaller, step by step, until both are true. */
function hintFit() {
  const el = hintEl, st = el.style; st.fontSize = st.maxWidth = st.padding = ''; hud.classList.remove('emc');
  if (!el.classList.contains('on') || !G.W || !G.th) return;
  const hasEm = hud.classList.contains('hasem') && typeof emberEl !== 'undefined' && !!emberEl, base = parseFloat(getComputedStyle(el).fontSize) || 17;
  let feet = G.H, laneL = 0; try { const s = S(ZP); feet = PY(ZP) + s * .16; laneL = PX(-1, ZP) - s * .42; } catch (e) { }
  const pass = () => {
    const em = hasEm ? emberEl.getBoundingClientRect() : null; st.fontSize = st.padding = ''; st.maxWidth = em && em.width ? Math.max(90, em.left - el.offsetLeft - 8) + 'px' : '';
    for (let fs = base; ; fs -= 1) {
      if (fs < base) { st.fontSize = fs + 'px'; st.padding = fs <= 14 ? '.2rem .6rem' : '.3rem .7rem'; }
      const w = el.offsetWidth, h = el.offsetHeight, mid = getComputedStyle(el).transform !== 'none', left = mid ? el.offsetLeft - w / 2 : el.offsetLeft, top = el.offsetTop;
      if ((left + w < laneL || top - 7 >= feet) && (!em || !em.width || left + w <= em.left - 4)) return true;
      if (fs <= 12) return false;
    }
  };
  if (!pass() && hasEm) { hud.classList.add('emc'); pass(); }      // the smallest phones: the Ember button shows just its flame and its price while a hint is up
}
window.addEventListener('resize', () => { try { hintFit(); } catch (e) { } });

/* ---------- small helpers ---------- */
const cruiseV = () => fast() ? 3.4 : 2.5;                 // lane-lengths per second
let cardAt = 0;                                            // when a card last opened by itself (main.js ignores taps for a moment after)
function tip(text, secs) { hint(text || ''); if (R) R.tipT = text ? (secs || 3) : 0; }
function once(key, text, secs) { if (save.tips[key]) return false; save.tips[key] = 1; tip(text, secs || 4); return true; }
const sparkMult = () => !R ? 1 : R.chain >= Up.chainAt(3) ? 3 : R.chain >= Up.chainAt(2) ? 2 : 1;
const logSprite = () => { const s = G.th && G.th.sp && G.th.sp.log; return s && s[0] ? s[0] : null; };

/* ---------- building a trail ---------- */
function makeQ(w, qt) { const opts = Learn.options(w, R ? R.taught : null, R ? R.fresh : null); return { w, qt, opts, ci: opts.indexOf(w) }; }
function startTrail(i, practice) {
  Snd.init(); card(''); screen(''); hint(''); fixSave();
  i = clamp(Math.floor(+i) || 0, 0, TRAILS.length - 1);
  save.plays++; Progress.touch();
  const journey = practice === 'journey' && !!save.done; let plan = practice === 'bright' ? Bright.plan(i) : journey ? Learn.journey() : practice === 'warm' ? Daily.plan() : practice ? Learn.practice() : null; practice = !!plan;      // practice needs three words met; otherwise walk the trail
  if (practice && !plan.bright) i = Math.floor(Math.random() * (Math.min(save.unlocked, TRAILS.length - 1) + 1));
  if (journey && plan) { const ws = TRAILS.filter(t => ((LOOK[t.i] || {}).mode || t.mode) === 'bay').map(t => t.i); if (ws.length) i = ws[Math.floor(Math.random() * ws.length)]; }
  if (!plan) plan = Learn.plan(i); if (plan.daily) i = plan.ti;
  WX = plan.daily ? { ti: i, force: plan.wx } : journey && plan ? { ti: i, force: 'sunset' } : (save.plays || 0) >= 2 || window.LQWX ? { ti: i, force: window.LQWX } : null; setTheme(i); tideStart(); resetWorld(); Camp.apply(); palSync(); G.buddyT = 0; const fetch0 = !practice && save.shop.fed && !!(G.th.water ? Camp.cw : Camp.cl);
  const newbie = save.tut < 2;
  R = G.run = { i, practice, steps: plan.steps, fresh: plan.fresh, taught: [], si: 0, state: 'cruise', wait: newbie ? 3.4 : 1.4, gate: null, misses: 0, missed: [], sparks: 0, streak: 0, best: 0,
    chain: 0, chainBest: 0, wild: 0, pend: null, tipT: 0, idle: 0, skip: 0, ok: true, t: 0,
    shape: plan.shape || '', warm: !!plan.warm, goal: fireGoal(plan.steps), lit: false, mo: null, found: 0, newN: plan.fresh.filter(w => !known(w)).length };
  R.journey = journey && practice; R.fetch = !!fetch0; R.fetched = 0; R.freeEmb = practice ? 0 : Up.lv('pouch'); R.goal = Math.max(5, Math.round(R.goal * (1 - .18 * Up.lv('fire'))));
  if (!practice && Up.lv('lucky')) G.objs.push({ k: 'spark', x: Math.floor(Math.random() * 3) - 1, z: newbie ? 12 : 9, big: true, val: 20 });
  G.vT = cruiseV(); G.paused = false; hud.classList.add('on'); promptEl.className = ''; pills(); sparkLine(newbie ? 6.5 : 4, 3); setSparks();
  if (newbie) tip('Tap or drag left and right', 8);
  else if (R.journey) tip('Canoe Journey: all ' + WORDS.length + ' words', 4.5);
  else if (R.fetch) tip('Your friend will fetch sparks beside you', 4);
  else if (WX && WX.msg) tip(tideTip(WX.msg), 4.5);
  else if (R.warm) tip(Daily.tip(), 3.5);
  else if (practice) tip('Practice: your hardest words', 3.5);
  else if (save.stars[i] === 3 && !save.fires[i]) tip('Now try for a bright fire!', 3.5);
  else if (save.plays >= 2 && once('fire', 'Sparks feed your campfire', 4.5)) { }
  else if (save.stars[i] > 0 && save.stars[i] < 3) tip('Best here: ' + save.stars[i] + (save.stars[i] === 1 ? ' star' : ' stars') + '. Try for 3!', 3.5);
  else if (tideTip()) tip(tideTip(), 3.5);
  emberSync(); persist();
}
function pills() { if (!R) return; if (R.journey) { const gs = R.steps.filter(s => s.t === 'gate'); $('#pills').innerHTML = `<b style="color:#fff;font-weight:800;font-size:1.05rem;white-space:nowrap;text-shadow:0 1px 3px rgba(0,0,0,.5)">${gs.filter(s => s.res === true || s.res === false).length} of ${gs.length} words</b>`; return; } $('#pills').innerHTML = R.steps.filter(s => s.t === 'gate').map(s => `<i class="${s.res === true ? 'ok' : s.res === false ? 'no' : s === R.steps[R.si] ? 'cur' : ''}${s.again ? ' again' : ''}${s.pick ? ' pk' : ''}"></i>`).join(''); }
function setSparks() { fireHud(); }
/* a short line of sparks; in Fast pace a log may lie in another lane */
function sparkLine(z0, n, avoid) {
  if (avoid && R) n += R.streak >= 6 ? 2 : R.streak >= 3 ? 1 : 0;       // a run of right answers: more sparks on the way
  const lane = Math.floor(Math.random() * 3) - 1; for (let j = 0; j < n; j++) G.objs.push(Up.last(j === n - 1, { k: 'spark', x: lane, z: z0 + j * 1.05 }));
  if (fast() && avoid && R && R.i + R.si > 2) addLog([-1, 0, 1].filter(l => l !== lane)[Math.floor(Math.random() * 2)], z0 + 2.2);
}
function addLog(lane, z) { const sp = logSprite(); if (!sp) return; G.objs.push({ k: 'log', x: lane, z, sp }); if (R && R.t > 2) once('log', 'Steer around the logs', 3.5); }
function setPrompt(q) {
  const w = q.w;
  promptEl.className = 'on';
  promptEl.innerHTML = q.pickRow ? `<div class="eyebrow">${esc(q.eb || 'Find the picture for this word')}</div><div class="big word">${esc(w.word)}</div><div class="lang">${esc(w.lang || '')}</div>`
    : q.qt === 'M' ? `<div class="eyebrow">${esc(q.eb || 'What does this word mean?')}</div><div class="big word">${esc(w.word)}</div><div class="lang">${esc(w.lang || '')}</div>`
      : q.pic ? `<div class="eyebrow">${esc(q.eb || 'Which word is this?')}</div><div class="big pico">${ico(w.meaning)}<span class="sr">${esc(w.meaning)}</span></div>`
        : `<div class="eyebrow">${esc(q.eb || 'Which word means…')}</div><div class="big">${ico(w.meaning)}<span>${esc(w.meaning)}</span></div>`;
  hydrate(promptEl);
}
/* an animal the player has already met waits on the trail beyond the signs */
function wildObj(w, gate) { return { k: 'wild', x: 0, z: gate.z + 5, w, gate, t0: -1, dir: Math.random() < .5 ? -1 : 1, top: promptEl.offsetTop + promptEl.offsetHeight, swim: !!G.th.water && Learn.WATER.includes(Learn.norm(w.meaning)), draw: drawWild }; }
/* Where it stands depends on the screen: tall phones have open trail beyond the signs; wide screens have room beside them;
   in between it looks over the middle sign. It always follows its gate, so it is in view while the player chooses. */
function drawWild(o) {
  const g = o.gate; if (o.t0 < 0 && g.done) o.t0 = G.t;
  const away = o.t0 < 0 ? 0 : G.t - o.t0, gz = g.z, L = G.lanePx, up = G.th.water ? 1.09 : 1.29;
  if (gz <= 1.3 || away > 2) { o.dead = true; return; }
  let z, s, x0 = 0, feet;
  if (G.W / 2 >= 2.7 * L) { z = gz + .5; s = S(z) * 1.2; x0 = o.dir * 2.3; feet = PY(z); }
  else {
    const d = G.K / ZH - (up - .12) * L;                    // how far below the horizon the ground just above the waiting signs is
    if (d > G.K / 14) { z = gz + G.K / d - ZH; s = Math.min(S(z) * 2.6, L * 1.3); feet = PY(z); }
    else {                                                  // it looks over the middle sign: sized to the room between the question card and the signs, most of it in view
      const top0 = PY(gz) - S(gz) * up, room = (PY(ZH) - L * up - o.top - 6) / .7 * S(gz) / L;
      if (room < S(gz) * .42) { o.dead = true; return; }     // no room on this screen: no animal rather than a hidden one
      z = gz + .02; s = Math.min(S(gz) * 1.05, room); feet = top0 + s * .25;
    }
  }
  o.z = z; if (G.W / 2 >= 2.7 * L || G.K / ZH - (up - .12) * L > G.K / 14) s = Math.max(24, Math.min(s, (feet - o.top - 6) * S(gz) / L + (gz > ZH + .2 ? 999 : 0)));
  const x = PX(x0 + (o.still ? 0 : o.dir * away * away * 7), z), a = clamp((ZFAR - gz) / 5, 0, 1) * clamp(1.5 - away, 0, 1);
  const hop = !o.still && o.t0 >= 0 && g.st.res ? Math.abs(Math.sin(away * 10)) * s * .22 * Math.exp(-away * 2.5) : 0, bob = G.reduce ? 0 : Math.sin(G.t * 2.2) * s * .018;
  ctx.globalAlpha = a * .6; if (G.glow) ctx.drawImage(G.glow, x - s * .9, feet - s * 1.25, s * 1.8, s * 1.6);
  if (o.swim) feet += s * .2; else { ctx.globalAlpha = a * .25; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(x, feet, s * .34, s * .05, 0, 0, TAU); ctx.fill(); }
  o.bx = x; o.by = feet - s * .95; o.bs = s;
  ctx.globalAlpha = a; ctx.drawImage(Icons.get(o.w.meaning, 384), x - s / 2, feet - s * .95 - hop + bob, s, s); ctx.globalAlpha = 1;
}
function nextStep() {
  const r = R, st = r.steps[r.si]; if (!st) return;
  if (st.t === 'teach') {
    r.state = 'pause'; G.paused = true; tip(''); promptEl.className = ''; cardAt = performance.now();
    teachCard(st.w, st.bonus ? -1 : r.fresh.indexOf(st.w), () => { if (R !== r) return; mi(st.w); if (!r.taught.includes(st.w)) r.taught.push(st.w); if (st.bonus) save.bonus[r.i] = st.w.id; persist(); r.si++; r.state = 'cruise'; r.wait = .45; G.paused = false; });
  }
  else if (st.t === 'gate') {
    const q = makeQ(st.w, st.qt), kind = st.qt === 'M' ? 'm' : 'w';
    if (q.opts.length < 3 || q.ci < 0) { r.si++; r.wait = .1; return; }      // too few words to ask fairly: skip
    if (st.wild) q.eb = 'Look! Who is on the trail?'; else if (st.again) q.eb = 'Let’s try this one again';
    if (st.pick) { q.pickRow = true; r.gate = makeRow(q, st); }
    else { q.pic = !!st.pic && !st.again && !st.wild; r.gate = { k: 'gate', x: 0, z: ZGATE, q, kind, st, signs: q.opts.map(o => makeSign(o, kind)), chosen: null, done: false, glow: -1 }; }
    G.objs.push(r.gate); if (st.wild) { G.objs.push(wildObj(st.w, r.gate)); Snd.play('wild'); }
    r.state = 'gate'; r.pend = null; r.idle = 0; r.nudged = false; setPrompt(q); pills(); if (r.noLine || st.pick) r.noLine = false; else sparkLine(4.6, 3, true);
  }
  else if (st.t === 'run') { promptEl.className = ''; const zEnd = sparkForm(st); r.si++; r.noLine = true; r.wait = Math.max(1, (zEnd - ZP) / cruiseV() - 2.4); once('run', 'Follow the gold sparks!', 4.5); }
  else if (st.t === 'gather') { tip(''); startGather(st); }
  else if (st.t === 'harvest') { tip(''); startHarvest(st); }
  else { promptEl.className = ''; tip(''); r.camp = { k: 'camp', x: 0, z: ZGATE + 2.5, big: !!st.big, lit: r.lit }; G.objs.push(r.camp); for (let j = 0; j < 5; j++) G.objs.push({ k: 'spark', x: 0, z: 4.5 + j }); r.state = 'tocamp'; pills(); }
}
function choose(l) { const r = R, g = r && r.gate; if (!g || g.done) return; l = clamp(Math.round(+l) || 0, -1, 1); if (g.cut === l + 1) { tip('Pick one of the other two', 2.5); return; } G.lane = l; resolve(l); }   // a sign an ember faded out cannot be picked
function resolve(l) {
  const r = R, g = r && r.gate; if (!g || g.done) return;
  l = clamp(Math.round(+l) || 0, -1, 1);
  const q = g.q, w = q.w, st = g.st, ok = (l + 1) === q.ci, m = mi(w);
  g.done = true; g.chosen = l; st.res = ok; tip('');
  if (g.k === 'gate') { g.signs[l + 1] = makeSign(q.opts[l + 1], g.kind, ok ? 'right' : 'wrong'); if (!ok) g.signs[q.ci] = makeSign(q.opts[q.ci], g.kind, 'right'); }
  g.glow = q.ci;
  if (ok) {
    m.c++; r.streak++; r.best = Math.max(r.best, r.streak); Snd.play('ok'); vib(25); burst(PX(l, g.z), PY(g.z) - S(g.z) * .55, G.reduce ? 8 : 26, true); G.cheer = 1;
    r.sparks += st.again ? 1 : 2;                             // every right answer feeds the fire
    if (st.wild) { r.wild++; save.wild++; r.sparks += 3; G.objs.push(buddyObj(w)); }
    if (r.streak % 5 === 0) Snd.play('combo');
    if (save.tut < 2) save.tut++;
  } else {
    m.m++; r.streak = 0; PAL.sad = 1; PAL.joy = 0; palEmo('\u2026', 1.8); Snd.play('no'); vib([30, 40, 30]); G.shake = G.reduce || !fast() ? 0 : .3;      // no screen shake on Easy pace
    Learn.again(r, g);                                      // only a first miss counts; the word comes round later on this trail until it is right
  }
  Learn.mark(w, ok, g.cut != null);      // right with an ember's help: it counts, but the word comes round again as soon as it would have
  const yes = st.again ? 'You remembered!' : ['Yes!', 'That’s it!', 'You got it!'][Math.floor(Math.random() * 3)];
  promptEl.className = 'on ' + (ok ? 'ok' : 'no');
  promptEl.innerHTML = `<div class="eyebrow">${ok ? yes + (st.wild ? ' +5 sparks' : r.streak >= 3 ? ' ' + r.streak + ' in a row!' : '') : 'Not quite. Here it is:'}</div><div class="big eq">${ico(w.meaning)}<span><span class="word">${esc(w.word)}</span> means ${esc(say(w))}</span></div>`;
  hydrate(promptEl); r.si++; r.gate = null; r.last = g; r.state = 'shown'; r.ok = ok; r.skip = .7;
  r.wait = fast() ? (ok ? .6 : 1.7) : (ok ? 1.25 : Infinity);
  if (!ok && !fast()) { hint('Tap to keep going'); r.tipT = 0; }      // Easy pace: no clock; the card stays until the player taps
  setSparks(); pills(); persist();
}
function finishRun() {
  const r = R, i = r.i, stars = Learn.stars(r), prev = r.practice ? 0 : (save.stars[i] || 0);
  Learn.settle(r); const fire0 = !!save.fires[i]; if (r.warm) { save.warm = Progress.day(); Daily.done(r); }
  save.best = Math.max(save.best, r.best); if (r.practice) save.prac++; else { save.stars[i] = Math.max(prev, stars); if (r.lit) save.fires[i] = 1; }   // results() sets the same stars again
  Progress._extra = r.sparks;                              // results() adds these to save.sparks
  Progress.last = { i, practice: r.practice, stars, best: prev, newBest: !r.practice && prev > 0 && stars > prev, first: !r.practice && !prev, misses: r.misses, missed: r.missed.slice(),
    streak: r.best, sparks: r.sparks, chain: r.chainBest, animals: r.wild, lit: r.lit, goal: r.goal, newFire: !r.practice && r.lit && !fire0, found: r.found, badges: Progress.award() };
  Progress._extra = 0; cardAt = performance.now(); vib('done'); results();
}
function updateRun(dt) {
  const r = R; if (!r) return; r.t += dt; emberSync();
  if (r.tipT > 0 && (r.tipT -= dt) <= 0) hint('');
  for (const o of G.objs) {
    if ((o.k !== 'spark' && o.k !== 'log' && o.k !== 'find') || o.hit || o.gone) continue;
    const dx = Math.abs(o.x - G.px), log = o.k === 'log';
    if (o.k === 'find') {                                   // a thing to find: a wide, forgiving reach
      if (o.z < ZP + .3 && o.z > ZP - .35 && (dx < .6 || (G.lane === o.x && dx < .85))) gatherHit(o);
      else if (o.z <= ZP - .35) { o.gone = true; if (r.mo) r.mo.alive--; }
      continue;
    }
    if (log && dx < .5 && o.z < ZP + 1.7 && o.z > ZP + .35) o.near = true;
    if (o.z < ZP + .22 && o.z > ZP - .3 && (log ? dx < .42 : dx < .55 + .11 * Up.lv('reach') || (G.lane === o.x && dx < .8 + .08 * Up.lv('reach')))) {
      o.hit = true;
      if (!log) { o.dead = true; const m0 = sparkMult(); r.chain++; r.chainBest = Math.max(r.chainBest, r.chain); const m = sparkMult(); r.sparks += (o.val || (o.big ? 5 : m)) + Up.lv('bright'); Snd.play(m > m0 ? 'combo' : 'spark'); vib('spark'); burst(PX(o.x, ZP), PY(ZP) - S(ZP) * .4, G.reduce ? 3 : 4 + m * 2, true); setSparks(); }
      else if (Up.lv('steady') && !r.steadyUsed) { r.steadyUsed = true; Snd.play('whoosh'); tip('Steady feet!', 1.6); }
      else { Snd.play('bump'); G.shake = G.reduce ? 0 : .45; G.v = .4; r.chain = 0; setSparks(); vib(40); }
    } else if (!log && r.fetch && PAL.s && o.z < ZP + .1 && o.z > ZP - .3 && Math.abs(G.px + PAL.off - o.x) < .62) {      // your fed companion fetches what you could not reach
      o.hit = o.dead = true; const fv = (o.val || (o.big ? 5 : 1)) + Up.lv('bright') + Up.lv('friend'); r.sparks += fv; r.fetched = (r.fetched || 0) + fv; Snd.play('spark'); burst(PX(o.x, ZP), PY(ZP) - S(ZP) * .3, G.reduce ? 2 : 5, true); PAL.joy = Math.max(PAL.joy, .35); setSparks();
    } else if (o.z <= ZP - .3) {
      o.gone = true;
      if (!log) { if (r.chain) { r.chain = 0; setSparks(); } }
      else if (o.near) { r.sparks++; Snd.play('whoosh'); tip('Close one! +1 spark', 1.4); setSparks(); }
    }
  }
  const base = cruiseV() + (fast() ? Math.min(r.streak, 6) * .14 + Math.min(r.chain, 12) * .03 : 0);
  streakMotes(dt);
  if (r.state === 'cruise') { G.vT = base; r.wait -= dt; if (r.wait <= 0) nextStep(); }
  else if (r.state === 'gather') updateGather(dt);
  else if (r.state === 'harvest') updateHarvest(dt);
  else if (r.state === 'gate' || r.state === 'hold') {
    const g = r.gate; if (!g) { r.state = 'cruise'; r.wait = .3; return; }
    if (!fast()) {
      if (g.z <= ZH + .03) {
        G.vT = 0; G.v = 0;
        if (r.state !== 'hold') { r.state = 'hold'; r.idle = 0; if (r.pend != null) { choose(r.pend); return; } if (save.tut < 2) { hint('Tap the sign that matches'); r.tipT = 0; } }
        else if ((r.idle += dt) > 8 && !r.nudged) { r.nudged = true; tip('Tap the sign that matches', 6); }
      }
      else G.vT = (g.z < ZH + 1.6 ? Math.max(.8, (g.z - ZH) * 2.4) : base) * (r.pend != null ? 1.6 : 1);
    } else { G.vT = g.z < 6.6 ? .92 + Math.min(r.streak, 6) * .04 : base; if (g.z <= ZP + .5) resolve(G.lane); }      // Fast: quick between the signs, steadier in front of them (about four seconds to read and steer)
  }
  else if (r.state === 'shown') { G.vT = fast() ? 1.2 : r.ok ? .45 : 0; r.skip -= dt; if (fast() && r.wait === Infinity) r.wait = 1; r.wait -= dt; if (r.wait <= 0) { if (!r.ok) tip(''); r.state = 'cruise'; r.wait = fast() ? .7 : .75; G.vT = base; } }
  else if (r.state === 'tocamp') { const c = r.camp; c.lit = r.lit; if (c.z <= ZP + 1.15) { G.vT = 0; r.state = 'camp'; r.wait = c.lit || c.big ? 1.9 : 1; if (c.lit || c.big) { G.cheer = 1; if (!G.reduce) burst(PX(0, c.z), PY(c.z) - S(c.z) * 1.1, c.big ? 34 : 18, true); } } else G.vT = Math.min(base, Math.max(.9, (c.z - ZP - 1.1) * 1.6)); }
  else if (r.state === 'camp') { G.vT = 0; if (r.wait > 0) { r.wait -= dt; if (r.wait <= 0) finishRun(); } }
}

/* ---------- steering ---------- */
function steer(l, swipe, stray) {                        // stray: a steering tap away from the signs; it never counts as an answer
  if (!R || G.paused) return; const r = R; l = clamp(Math.round(+l) || 0, -1, 1);
  if (r.state === 'hold') { if (!swipe) choose(l); return; }
  G.lane = l;
  if (r.state === 'gate' && !fast() && r.gate && !stray && ((r.gate.z < 6.4 && !swipe) || r.pend != null)) r.pend = l;   // a tap on a sign that is still coming counts when it arrives
  else if (r.state === 'shown' && !r.ok && r.skip <= 0) r.wait = Math.min(r.wait, .05);
  if (save.tut < 2 && r.state === 'cruise' && r.t > .6) tip('');
}

