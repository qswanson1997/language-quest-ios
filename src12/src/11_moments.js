/* ===== Language Quest — trail moments (second gameplay pass) =====
   Find-the-picture rows, things to find along the lanes, spark-trail forms, the animal that travels alongside,
   and the campfire meter. Loads after world.js and before play.js; everything here is called from play.js.
   No Native-language text is written here: every word and picture comes from the word data by meaning or kind. */

/* ---------- a soft cream disc the pictures sit on (drawn once) ---------- */
function discSprite() {
  if (G.disc) return G.disc;
  const c = G.disc = mkc(192, 192), k = c.getContext('2d');
  E(k, 96, 100, 90, 90, 'rgba(20,30,45,.28)'); E(k, 96, 96, 90, 90, '#a8622f'); E(k, 96, 96, 82, 82, '#fffaf0'); E(k, 96, 96, 82, 82, 'rgba(240,222,186,.35)'); E(k, 96, 92, 76, 74, '#fffdf6');
  return c;
}

/* ---------- find-the-picture row: three pictures across the lanes; the traveller goes to the one that matches ---------- */
function makeRow(q, st) { return { k: 'row', x: 0, z: fast() ? 10.4 : 9.2, q, kind: 'm', st, signs: [0, 0, 0], chosen: null, done: false, glow: -1, draw: drawRow }; }
function drawRow(o) {
  const th = G.th, z = o.z, s = S(z), y0 = PY(z), a = clamp((ZFAR - z) / 6, 0, 1), mv = !G.reduce, disc = discSprite(), q = o.q;
  if (o.done && o.t0 == null) o.t0 = G.t; const dt = o.done ? G.t - o.t0 : 0, lift = (th.water ? s * .08 : s * .13) + (G.W > G.H * 1.3 ? s * .2 : 0);      // wide, short screens: a little higher, clear of the traveller
  for (let i = 0; i < 3; i++) {
    const x = PX(i - 1, z), right = o.done && i === q.ci, mine = o.done && i === o.chosen + 1; let w = s * .9, al = o.cut === i ? a * .2 : a, yy = y0 - lift - w * .5 + (mv ? Math.sin(G.t * 2.4 + i * 2.1) * s * .025 : 0);
    if (o.done) {
      if (right && mine) { const u = Math.min(1, dt * 2.2); w *= 1 + .25 * Math.sin(u * Math.PI); al *= clamp(1.6 - dt * 1.4, 0, 1); yy -= u * s * .25; }
      else if (right) w *= 1.08;
      else al *= mine ? .55 : Math.max(.35, 1 - dt * 2);
    }
    ctx.globalAlpha = al * .3; E(ctx, x, y0 + s * .02, w * .4, w * .07, th.water ? '#ffffff' : '#000000');
    if (right) { ctx.globalAlpha = al * (mv ? .75 + .25 * Math.sin(G.t * 9) : .9); ctx.drawImage(G.glow, x - w, yy - w, w * 2, w * 2); }
    ctx.globalAlpha = al; ctx.drawImage(disc, x - w / 2, yy - w / 2, w, w);
    const p = w * .72; ctx.drawImage(Icons.get(q.opts[i].meaning, 384), x - p / 2, yy - p / 2, p, p);
    if (o.done && (right || mine)) { const b = w * .34; ctx.drawImage(right ? G.bOk : G.bNo, x + w * .3 - b / 2, yy - w * .36 - b / 2, b, b); }
  }
  ctx.globalAlpha = 1;
}

/* ---------- things to find along the lanes ---------- */
function drawFind(o) {
  const th = G.th, z = o.z, s = S(z), x = PX(o.x, z), y0 = PY(z), a = clamp((ZFAR - z) / 6, 0, 1), mv = !G.reduce;
  let w = s * .74, al = a, yy = y0 - (th.water ? s * .06 : s * .1) - w * .5 + (mv ? Math.sin(G.t * 2.2 + o.ph) * s * .03 : 0);
  if (o.hit) { const dt = G.t - o.t0; if (dt > .5) { o.dead = true; return; } w *= 1 + dt * 1.2; al *= 1 - dt * 2; yy -= dt * s * .5; }
  ctx.globalAlpha = al * .3; E(ctx, x, y0 + s * .02, w * .42, w * .08, th.water ? '#ffffff' : '#000000');
  if (o.want) { ctx.globalAlpha = al * (mv ? .55 + .2 * Math.sin(G.t * 5 + o.ph) : .6); ctx.drawImage(G.glow, x - w * .95, yy - w * .95, w * 1.9, w * 1.9); }
  ctx.globalAlpha = al; ctx.drawImage(discSprite(), x - w / 2, yy - w / 2, w, w);
  const p = w * .72; ctx.drawImage(Icons.get(o.w.meaning, 384), x - p / 2, yy - p / 2, p, p); ctx.globalAlpha = 1;
}
const TICK = '<svg class="tick" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="11" fill="#23914c"/><path d="M6.500 12.500l3.700 3.700 7.300-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function startGather(st) {
  const r = R, m = r.mo = { st, ws: st.ws.slice(), got: [], pass: 0, t: 0, alive: 0, endT: 0 };
  promptEl.className = 'on gath';
  promptEl.innerHTML = `<div class="eyebrow">Find these along the trail</div><div class="tray" role="img" aria-label="${esc(m.ws.map(w => say(w)).join(', '))}">${m.ws.map(w => `<span class="tk" data-w="${w.i}">${ico(w.meaning)}${TICK}</span>`).join('')}</div><div class="gl" id="gl">Steer to each one</div>`;
  hydrate(promptEl); r.state = 'gather'; pills(); gatherWave(m, m.ws, (st.extra || []).slice(0, 2), 7.5);
  once('gather', 'Steer into each picture', 5);
}
/* one wave: every wanted thing once, each in a different lane from the one before; a thing that is not wanted may lie between */
function gatherWave(m, want, others, z0) {
  const gap = fast() ? 3.3 : 4.2; let z = z0, lane = clamp(Math.round(G.lane), -1, 1), n = 0;
  const seq = []; shuffle(want).forEach((w, j) => { seq.push([w, true]); if (others[j]) seq.push([others[j], false]); });
  for (const it of seq) {
    const o = [-1, 0, 1].filter(l => l !== lane); lane = o[Math.floor(Math.random() * o.length)];
    G.objs.push({ k: 'find', x: lane, z, w: it[0], want: it[1], ph: Math.random() * 6, draw: drawFind }); n++;
    if (it[1]) for (let j = 1; j <= 2; j++) G.objs.push({ k: 'spark', x: lane, z: z + j * .95 });
    z += gap;
  }
  m.alive = n; m.pass++;
}
function gatherHit(o) {
  const r = R, m = r && r.mo; if (!m) return; const w = o.w, gl = promptEl.querySelector('#gl');
  o.hit = true; o.t0 = G.t; m.alive--;
  if (gl) { gl.innerHTML = `<span class="word">${esc(w.word)}</span> <span class="mn">· ${esc(w.meaning)}</span>`; }
  if (o.want && !m.got.includes(w)) {
    m.got.push(w); mi(w).g = (mi(w).g || 0) + 1; r.sparks += 2; r.found = (r.found || 0) + 1; Snd.play('match'); vib(20);
    burst(PX(o.x, ZP), PY(ZP) - S(ZP) * .45, G.reduce ? 5 : 14, true);
    const tk = promptEl.querySelector('.tk[data-w="' + w.i + '"]'); if (tk) tk.classList.add('got');
    if (m.got.length >= m.ws.length) { const eb = promptEl.querySelector('.eyebrow'); if (eb) eb.textContent = 'You found them all!'; promptEl.classList.add('ok'); r.sparks += 3; G.cheer = 1; Snd.play('combo'); }
    setSparks();
  } else Snd.play('tap');
}
function updateGather(dt) {
  const r = R, m = r.mo; m.t += dt; G.vT = fast() ? 2.9 : 2;
  if (m.endT > 0) { if ((m.endT -= dt) <= 0) { r.mo = null; promptEl.className = ''; r.si++; r.state = 'cruise'; r.wait = .5; } return; }
  if (m.alive > 0) return;
  const left = m.ws.filter(w => !m.got.includes(w));
  if (left.length && m.pass < (m.got.length ? 3 : 2)) { if (!m.got.length) tip('Tap or drag left and right to steer', 5); gatherWave(m, left, [], 8.5); }   // what was passed by comes round again; nothing is lost
  else m.endT = m.got.length >= m.ws.length ? 1.5 : .8;
}

/* ---------- spark trails: a different form for different kinds of place ---------- */
function sparkForm(st) {
  const r = R, mode = G.th.mode, form = st.form || (r.practice ? '' : ['', 'steps', 'hop', ''][(r.i + (mode === 'beach' ? 2 : mode === 'bay' || mode === 'river' ? 1 : 0)) % 4]);
  let lane = clamp(Math.round(G.lane), -1, 1), z = 5.4; const add = (x, big) => { G.objs.push({ k: 'spark', x, z, big: !!big }); };
  const side = () => { const o = [-1, 0, 1].filter(l => Math.abs(l - lane) === 1); return o[Math.floor(Math.random() * o.length)]; };
  if (form === 'rap' || form === 'weave') {                 /* a long winding line: half-lane steps, so it flows from side to side */
    const n = form === 'rap' ? 17 : 12, ph = Math.asin(clamp(lane, -1, 1)), d = Math.random() < .5 ? 1 : -1;
    for (let k = 0; k < n; k++) { add(Math.round(Math.sin(ph + d * k * .52) * 2) / 2); z += .92; if (fast() && form === 'rap' && k % 6 === 4) addLog(-Math.sign(Math.sin(ph + d * k * .52)) || 1, z + .3); }
  } else if (form === 'steps') {                            /* up the stairs and back: one lane at a time, two sparks on each */
    let d = lane >= 1 ? -1 : lane <= -1 ? 1 : (Math.random() < .5 ? 1 : -1);
    for (let k = 0; k < 6; k++) { add(lane); z += 1; add(lane); z += 1.15; if (lane + d > 1 || lane + d < -1) d = -d; if (fast() && k === 2) addLog(lane, z + 2.4); lane += d; }
  } else if (form === 'hop') {                              /* short groups with a gap between: time to cross over */
    for (let k = 0; k < 4; k++) { if (k) { const prev = lane; lane = k % 2 ? side() : [-1, 0, 1].filter(l => l !== lane)[Math.floor(Math.random() * 2)]; z += 1.7; if (fast()) addLog(prev, z + 1.2); } for (let j = 0; j < 3; j++) { add(lane); z += .95; } }
  } else {                                                  /* the first form: four short lines, each one lane over */
    for (let k = 0; k < 4; k++) { if (k) { const prev = lane; lane = side(); z += 1.3; if (fast()) addLog(prev, z + 1.6); } for (let j = 0; j < 3; j++) { add(lane); z += 1.05; } }
  }
  if (st.big || form === 'rap') { z += .5; add(G.objs[G.objs.length - 1].x, true); z += 1; }      // a big spark waits at the end of the line
  return z;
}

/* ---------- the animal you named travels alongside for a little while ---------- */
function buddyObj(w) { G.buddyT = G.t + 10; return { k: 'buddy', x: 0, z: ZP + .3, w, t0: G.t, side: G.lane > 0 ? -1 : 1, off: 2.4, swim: !!G.th.water && Learn.WATER.includes(Learn.norm(w.meaning)), draw: drawBuddy }; }
function drawBuddy(o) {
  const t = G.t - o.t0, life = 10; if (t > life || !R || R.state === 'camp') { o.dead = true; return; }
  const z = o.z = ZP + .3, sz = S(z), s = sz * .64, mv = !G.reduce, leaving = t > life - 1.2;
  if (G.px * o.side > .45) o.side = -o.side;                 // it keeps to the side that has room, so it is always in view
  const want = leaving ? o.side * 3 : o.side * .78; o.off += (want - o.off) * (leaving ? .03 : .07);
  const x = PX(G.px + o.off, z), feet = PY(z) + (o.swim ? s * .16 : 0), k = clamp(t * 2, 0, 1) * clamp((life - t) * 1.5, 0, 1);
  const hop = mv && !o.swim && G.v > .2 ? Math.abs(Math.sin(G.t * 7)) * s * .08 : 0, bob = mv && o.swim ? Math.sin(G.t * 2.6) * s * .03 : 0;
  ctx.globalAlpha = k * .25; E(ctx, x, feet, s * .32, s * .05, o.swim ? '#ffffff' : '#000000');
  ctx.globalAlpha = k; ctx.drawImage(Icons.get(o.w.meaning, 384), x - s / 2, feet - s * .95 - hop + bob, s, s); ctx.globalAlpha = 1;
}

/* ---------- the campfire meter: sparks feed tonight's fire ---------- */
const FLAMEP = 'M12 1.800c.7 4.200 5.900 6.600 5.900 12.100a5.900 5.900 0 0 1-11.800 0c0-2.400 1.100-3.900 2.200-5.100.400 1.900 1.200 2.700 2.100 3-.500-3.600.200-7.300 1.600-10z';
function fireGoal(steps) {
  let sp = 8, g = 0, prevRun = false;
  for (const s of steps) {
    if (s.t === 'gate') { g++; if (!s.pick && !prevRun) sp += 3; prevRun = false; }
    else if (s.t === 'run') { sp += s.form === 'rap' ? 22 : s.big ? 17 : 12; prevRun = true; }
    else if (s.t === 'gather') sp += 9;
    else if (s.t === 'harvest') sp += s.g || 12;
  }
  return Math.max(20, Math.round((sp * .95 + g * 2.7) / 5) * 5);
}
function fireHud() {
  const r = R, el = $('#sparks'); if (!r || !el) return;
  const m = sparkMult(), goal = r.goal || 1, lit = r.sparks >= goal, pct = Math.round(clamp(r.sparks / goal, 0, 1) * 20) * 5, key = r.sparks + 'x' + m + (lit ? 'L' : '');
  if (el.dataset.k === key) return; el.dataset.k = key;
  el.innerHTML = `<span class="fl"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="f0" d="${FLAMEP}"/><path class="f1" d="${FLAMEP}" style="clip-path:inset(${100 - pct}% 0 0 0);-webkit-clip-path:inset(${100 - pct}% 0 0 0)"/></svg></span><b>${r.sparks}</b>` + (m > 1 ? '<span class="x">×' + m + '</span>' : '');
  el.classList.toggle('mult', m > 1); el.classList.toggle('lit', lit);
  el.setAttribute('aria-label', 'Sparks for the campfire: ' + r.sparks + ' of ' + goal + (lit ? '. The fire will burn bright.' : '') + (m > 1 ? ' Each spark counts ' + m + ' times.' : ''));
  if (lit && !r.lit) { r.lit = true; if (r.t > .5) { Snd.play('combo'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); once('lit', 'Your fire will burn bright!', 4); } }
}

/* ---------- a run of right answers: gold motes trail behind the traveller ---------- */
let moteT = 0;
function streakMotes(dt) {
  const r = R; if (!r || G.reduce || r.streak < 3 || G.v < .3 || G.parts.length > 120) return;
  moteT -= dt; if (moteT > 0) return; moteT = r.streak >= 6 ? .07 : .13;
  const s = S(ZP), x = PX(G.px, ZP), y = PY(ZP);
  G.parts.push({ x: x + (Math.random() - .5) * s * .4, y: y - s * (.1 + Math.random() * .5), vx: (Math.random() - .5) * 20, vy: 30 + Math.random() * 40, life: .7, max: .7, size: 3 + Math.random() * 4, star: true });
}

/* ---------- music: an original score, made in code with Web Audio (no recordings, no samples, no network) ----------
   This is new game music written for Language Quest. It is NOT a traditional song and it does not copy, quote or imitate one.
   There are no voices, no chanting and no vocables. The instruments are plain synthesized ones:
     a soft hand (frame) drum, shell / hoof style rattles, a wooden clapper, a breathy whistle tone, a low humming tone, a drone.
   Every track is written by a small rule-based composer from a seed, eight bars at a time, so it never loops the same way,
   and the same seed always gives the same music (the test tools rely on that).
   Public: Music.set(on)  Music.stats()  Music.files (swap a track for a recording, see the end of this file)
   Test hooks: Music.kit (build the same graph on an OfflineAudioContext), Music.log.
   Nothing here throws: no AudioContext, a sleeping context or a missing game object all simply mean silence. */
const Music = (function () {
  /* ====== seeded random numbers ====== */
  function R32(a) { a = (a >>> 0) || 1; return function () { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function hs(a, b) { let h = (a | 0) ^ Math.imul((b | 0) + 0x9E3779B9, 0x85EBCA6B); h ^= h >>> 15; h = Math.imul(h, 0xC2B2AE35); h ^= h >>> 13; return h >>> 0; }
  const u01 = (a, b) => hs(a, b) / 4294967296;

  const MUS = .95;                          // whole-music trim, set from measurement: the music sits well under the answer tones
  const XF = 1.6;                            // seconds a change of track takes
  const LOOK = .32, EVERY = 110;             // schedule this far ahead (s), this often (ms)

  /* ====== instrument sounds, drawn once into small buffers (so one hit = one buffer source + one gain) ====== */
  /* hand drum: soft mallet on hide. Round low body, a few quickly fading skin overtones, no sharp click, only a small pitch settle */
  function drumBuf(ctx, f0, edge, seed) {
    const sr = ctx.sampleRate, n = Math.floor(sr * (edge ? .5 : .85)), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), r = R32(seed);
    const P = edge ? [[1, .5, .13], [1.59, .5, .075], [2.14, .32, .05], [2.65, .22, .04], [3.16, .16, .034], [3.5, .26, .034], [4.15, .2, .028], [5.1, .14, .022], [6.2, .08, .016]]
      : [[1, 1, .24], [1.59, .4, .1], [2.14, .42, .09], [2.65, .3, .07], [3.16, .26, .06], [3.5, .34, .06], [4.15, .24, .045], [5.1, .12, .026], [6.2, .07, .018]];      // hide-drum overtones: the upper ones are the short skin tone a small speaker can still play
    const ph = P.map(() => 0), a = 1 - Math.exp(-2 * Math.PI * 850 / sr); let l1 = 0, l2 = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr, gl = .3 * Math.exp(-t / .016), at = 1 - Math.exp(-t / .0035); let v = 0;
      for (let k = 0; k < P.length; k++) { ph[k] += 2 * Math.PI * f0 * P[k][0] * (1 + gl * (k ? .4 : 1)) / sr; v += Math.sin(ph[k]) * P[k][1] * Math.exp(-t / P[k][2]); }
      l1 += a * ((r() * 2 - 1) - l1); l2 += a * (l1 - l2); v += l2 * (edge ? 2.6 : 3.4) * Math.exp(-t / .014);      // the mallet's soft thump
      d[i] = v * at * .5 * Math.min(1, (n - i) / (sr * .04));
    }
    return b;
  }
  /* rattle: many tiny grains, each a short ring. kind 0 = one shake, 1 = a softer back-shake, 2 = a long shimmer that swells and fades */
  function rattleBuf(ctx, kind, seed) {
    const sr = ctx.sampleRate, secs = kind === 2 ? 1.9 : .22, n = Math.floor(sr * secs), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), r = R32(seed);
    const cnt = kind === 2 ? 130 : kind === 1 ? 9 : 15, span = kind === 2 ? 1.6 : .1;
    for (let g = 0; g < cnt; g++) {
      const u = r(), t0 = kind === 2 ? u * span : Math.pow(u, 1.7) * span;
      const amp = (.25 + .75 * Math.pow(r(), 2)) * (kind === 2 ? Math.pow(Math.sin(Math.PI * t0 / span), 1.4) : 1 - .55 * t0 / span);
      const f = (kind === 1 ? 1500 : 1900) + 2300 * r(), w = 2 * Math.PI * f / sr, rr = Math.exp(-Math.PI * (f / (3 + 3 * r())) / sr), tau = sr * (.0015 + .0045 * r()), len = Math.min(n - 1, Math.floor(tau * 6));
      const s0 = Math.floor(t0 * sr), c1 = 2 * rr * Math.cos(w), c2 = rr * rr, up = sr * .0007; let y1 = 0, y2 = 0;
      for (let i = 0; i < len && s0 + i < n; i++) { const y = (r() * 2 - 1) + c1 * y1 - c2 * y2; y2 = y1; y1 = y; d[s0 + i] += y * (1 - rr) * amp * Math.exp(-i / tau) * Math.min(1, i / up); }
    }
    let pk = 1e-6; for (let i = 0; i < n; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v; }
    const k = .5 / pk, tail = sr * .03; for (let i = 0; i < n; i++) d[i] *= k * Math.min(1, (n - i) / tail);
    return b;
  }
  /* wooden clapper / two sticks: a short dry tap */
  function clapBuf(ctx, seed) {
    const sr = ctx.sampleRate, n = Math.floor(sr * .11), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), r = R32(seed); let l = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr; l += .3 * ((r() * 2 - 1) - l);
      d[i] = (Math.sin(2 * Math.PI * 1120 * t) * Math.exp(-t / .016) * .6 + Math.sin(2 * Math.PI * 2010 * t) * Math.exp(-t / .008) * .22 + l * .5 * Math.exp(-t / .003)) * (1 - Math.exp(-t / .0009)) * .5 * Math.min(1, (n - i) / (sr * .02));
    }
    return b;
  }
  /* soft noise for the breath in the whistle tone (loops without a seam) */
  function airBuf(ctx, seed) {
    const sr = ctx.sampleRate, n = Math.floor(sr * 2.3), x = Math.floor(sr * .2), b = ctx.createBuffer(1, n, sr), d = b.getChannelData(0), r = R32(seed), t = new Float32Array(n + x); let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < n + x; i++) { const w = r() * 2 - 1; b0 = .99765 * b0 + w * .099046; b1 = .963 * b1 + w * .2965164; b2 = .57 * b2 + w * 1.0526913; t[i] = (b0 + b1 + b2 + w * .1848) * .16; }
    for (let i = 0; i < n; i++) d[i] = i < x ? t[i] * Math.sqrt(i / x) + t[n + i] * Math.sqrt(1 - i / x) : t[i];
    return b;
  }
  function bufs(m) {
    if (m.b) return m.b; const c = m.ctx;
    return m.b = { d0: drumBuf(c, 86, 0, 11), d1: drumBuf(c, 86, 1, 12), e0: drumBuf(c, 104, 0, 13), e1: drumBuf(c, 104, 1, 14), r0: rattleBuf(c, 0, 21), r1: rattleBuf(c, 1, 22), r2: rattleBuf(c, 2, 23), r3: rattleBuf(c, 0, 24), cl: clapBuf(c, 31), air: airBuf(c, 41) };
  }

  /* ====== graph: players -> bus (+ a small room) -> soft top -> duck -> music level -> the game's master ====== */
  function mk(ctx, dest) {
    const m = { ctx, live: 0, made: 0, n: 0, cap: 1e9, hold: 1, players: [] };
    const G = v => { m.n++; const g = ctx.createGain(); g.gain.value = v; return g; };
    m.out = G(MUS); m.out.connect(dest);
    m.duck = G(1); m.duck.connect(m.out);                    // dips under word cards, answer tones and recorded words
    m.tone = ctx.createBiquadFilter(); m.n++; m.tone.type = 'lowpass'; m.tone.frequency.value = 4600; m.tone.Q.value = .5; m.tone.connect(m.duck);   // no harsh highs
    m.bus = G(1); m.bus.connect(m.tone);
    m.rv = G(1);
    try {                                   // a small room for the two tune voices: two short echoes that feed each other a little
      const lp = ctx.createBiquadFilter(), fb = G(.27), wet = G(.55); lp.type = 'lowpass'; lp.frequency.value = 1900; lp.Q.value = .4; m.n += 3;
      [.149, .223].forEach(function (s) { const d = ctx.createDelay(.5); d.delayTime.value = s; m.rv.connect(d); d.connect(lp); fb.connect(d); });
      lp.connect(fb); lp.connect(wet); wet.connect(m.bus);
    } catch (e) { }
    return m;
  }

  /* ====== the tune: a few short cells, each a list of [beats, scale step] (null = rest). Step 0 is the home note. ======
     Mostly stepwise, leaning downward, narrow range, many repeated notes, long last notes so each phrase breathes. */
  const CALL = [[1, 3], [1, 3], [.5, 4], [.5, 3], [1, 2], [1, 1], [1, 0], [2, 0]];           // the game's main motif
  const ANS = [[1, 2], [1, 2], [1, 1], [.5, 0], [.5, 1], [1, 0], [2, 0], [1, null]];         // its answer, in the other colour
  const C3 = [[1, 4], [1, 4], [1, 3], [1, 3], [.5, 2], [.5, 3], [1, 2], [2, 1]];
  const C4 = [[2, 3], [1, 2], [1, 1], [1, 2], [1, 1], [2, 0]];
  const C5 = [[1, 5], [1, 5], [1, 4], [1, 3], [1, 4], [1, 3], [2, 2]];
  const CAD = [[1, 3], [1, 2], [1, 1], [1, 1], [2, 0], [2, 0]];                              // an ending: down to the home note and rest there
  /* eight bars = four slots of two bars. slot: [cell, voice (0 whistle, 1 hum, 2 both), weight] */
  const FORMS = [
    [[CALL, 0, 1], [ANS, 1, .8], null, null],
    [[CALL, 0, 1], [ANS, 1, .8], [C3, 0, .5], [C4, 1, .5]],
    [[C5, 0, 1], [ANS, 1, .8], null, [C4, 1, .5]],
    [[CALL, 0, 1], null, [CALL, 1, .6], [ANS, 0, .8]],
    [[C3, 0, 1], [C4, 1, .8], null, null],
    [[C4, 1, 1], null, [CALL, 0, .8], [ANS, 1, .6]],
    [null, null, [C4, 1, .5], null],                         // a breath: drum and drone, one quiet line
    [[CAD, 2, 1], null, [ANS, 1, .8], null],                 // coming to rest (end of a trail)
    [[CAD, 2, 1], [ANS, 1, 1], [CALL, 0, 1], [ANS, 2, 1]]    // the landing
  ];
  const MAJ = [0, 2, 4, 7, 9], SUS = [0, 2, 5, 7, 9];        // five-note scales with no half steps
  const D4 = 293.66, A3 = 220;
  /* bd: seconds per beat. lock: the beat follows the paddle strokes (water: two beats to a stroke, kept in step beat by beat)
     or the footsteps (land: two steps to a beat) that the game already plays */
  const TR = {
    title: { n: 1, bd: .857, root: D4, sc: MAJ, drum: 'slow', rat: 'shim', v: { dr: 1, ra: 1, wh: 1, hu: 1, dn: 1 } },
    menu: { n: 2, bd: .857, root: D4, sc: MAJ, drum: 'menu', rat: 'few', v: { dr: .7, ra: .7, wh: 0, hu: .9, dn: .8, hum: 1, mthr: .75, lv: .8 } },
    land: { n: 3, bd: Math.PI / 4.5, root: D4, sc: MAJ, drum: 'walk', rat: 'walk', lock: .5, v: { dr: .85, ra: .8, wh: .9, hu: 1, dn: .8, lv: .92 } },
    water: { n: 4, bd: Math.PI / 6.2, root: A3 * 2, sc: SUS, low: 1, drum: 'paddle', rat: 'flow', lock: 1, leg: 1, v: { dr: .85, ra: .75, wh: .85, hu: 1.1, dn: 1, lv: .92 } },
    camp: { n: 5, bd: 1, root: D4, sc: MAJ, drum: 'fire', rat: 'rare', swap: 1, v: { dr: .8, ra: .6, wh: .55, hu: 1.05, dn: 1.1, lp: 2600, lv: .85 } },
    journey: { n: 6, bd: Math.PI / 6.2, root: D4, sc: MAJ, drum: 'journey', rat: 'flow', lock: 1, lay: 1, v: { dr: .9, ra: .8, wh: 1, hu: 1, dn: 1 } },
    landing: { n: 7, bd: .95, root: D4, sc: MAJ, drum: 'slow', rat: 'shim', dbl: 1, v: { dr: 1, ra: 1, wh: 1, hu: 1.05, dn: 1.15, lv: .85 } }
  };
  function formOf(seed, T, si, intro) {
    if (si === 0) return intro ? (T === TR.landing ? 8 : 7) : 0;
    if (si % 4 === 3) return 6;
    const h = hs(seed, T.n * 131); let a = 1 + hs(h, si * 7 + 1) % 5;
    if (si > 1 && (si - 1) % 4 !== 3 && a === 1 + hs(h, (si - 1) * 7 + 1) % 5) a = a % 5 + 1;      // never the same form twice running
    return a;
  }
  const LS = [[0, 1, 0, 1, 0, 1, 0, 1], [0, 0, 0, 1, 0, 0, 0, 1], [1, 1, 0, 1, 1, 1, 0, 1], [0, 1, 1, 0, 0, 1, 1, 0], [1, 0, 0, 1, 1, 0, 0, 1]];
  /* write eight bars (32 beats). Returns events bucketed by beat: drum 'd', second drum 'e', rattle 'r', clapper 'c', note 'n'.
     w = how much the event matters (thinner weather keeps only the heavier ones); lv = journey layer it belongs to */
  function compose(id, seed, si, intro) {
    const T = TR[id], r = R32(hs(hs(seed, T.n * 131), si + 1)), by = [], fi = formOf(seed, T, si, intro), quiet = fi === 6;
    for (let i = 0; i < 32; i++) by.push([]);
    const put = e => { const i = Math.min(31, Math.floor(e.b + 1e-6)); e.o = e.b - i; by[i].push(e); };
    const ls = LS[Math.floor(r() * LS.length)];
    for (let bar = 0; bar < 8; bar++) {
      const b0 = bar * 4, w0 = bar % 4 === 0 ? 1 : .8, k = T.drum, D = (b, v, edge, w, ty, lv) => put({ ty: ty || 'd', b: b0 + b, v, edge, w, lv: lv || 0 });
      if (k === 'slow') { D(0, .9, 0, w0); D(2, .7, 0, .6); if ((bar === 3 || bar === 7) && r() < .55) D(3.5, .36, 1, .3); }
      else if (k === 'menu') { if (bar % 2 === 0) D(0, .65, 0, w0); }
      else if (k === 'walk') { D(0, .9, 0, w0); D(1, .5, 0, .5); D(2, .72, 0, .6); D(3, .5, 0, .5); if (ls[bar]) D(3 + 2 / 3, .32, 1, .3); }      // long-short into the next bar
      else if (k === 'fire') { D(0, .75, 0, w0); if (ls[bar]) D(2, .4, 1, .4); }
      else {                                                // paddle: one soft beat for each stroke, sometimes a short one before the next
        D(0, .9, 0, w0); D(2, .72, 0, .6); if (ls[bar]) D(3, .32, 1, .3);
        if (k === 'journey') { D(1, .34, 1, .3, 'e', 3); D(3, .46, 0, .3, 'e', 3); if (bar % 2 === 1) put({ ty: 'c', b: b0 + 2, v: .5, w: .3, lv: 4 }); }
      }
      const Rt = (b, v, kind, w, lv) => put({ ty: 'r', b: b0 + b, v, kind, w, lv: lv || 0 });
      if (T.rat === 'shim') { if (bar % 4 === 0 && r() < .8) Rt(0, .7, 2, .6); if (!quiet || bar < 4) { if (r() < .6) Rt(1, .5, 1, .4); if (r() < .6) Rt(3, .5, 0, .4); } }
      else if (T.rat === 'few') { if (bar === 0 && r() < .5) Rt(0, .5, 2, .6); if ((bar === 2 || bar === 6) && r() < .7) Rt(2, .45, 1, .4); }
      else if (T.rat === 'walk') { if (!quiet || bar < 4) for (let q = 0; q < 4; q++) Rt(q + .5, q % 2 ? .5 : .36, q % 2 ? 0 : 1, .4); if (bar % 4 === 3 && r() < .35) put({ ty: 'c', b: b0 + 2, v: .45, w: .3, lv: 0 }); }
      else if (T.rat === 'flow') { Rt(1, .5, 0, .4); Rt(3, .4, 1, .4); if (bar % 4 === 0 && (T.lay || r() < .6)) Rt(0, .6, 2, .6, T.lay ? 4 : 0); }
      else if (bar === 4 && r() < .4) Rt(0, .45, 2, .6);
    }
    const F = FORMS[fi];
    for (let s = 0; s < 4; s++) {
      const sl = F[s]; if (!sl) continue;
      const cell = sl[0], fixed = cell === ANS || cell === CAD || cell === C4 || si === 0; let vo = sl[1], b = s * 8, prev = null;
      if (T.swap && vo < 2) vo = 1 - vo;
      const u = r(), sh = fixed ? 0 : cell === C5 ? (u < .3 ? -1 : 0) : u < .6 ? 0 : u < .75 ? 1 : u < .9 ? -1 : 2;
      for (let i = 0; i < cell.length; i++) {
        let du = cell[i][0], dg = cell[i][1]; const last = i === cell.length - 1, x = fixed ? 1 : r(), y = fixed ? 1 : r();
        if (dg !== null) {
          dg += sh;
          if (!last && prev !== null && x < .12) dg = prev;                                  // say the same note again
          const N = (bb, dd, long) => {
            const o = { ty: 'n', b: bb, d: dd, dg, long, w: sl[2] }, vv = vo === 2 ? [0, 1] : [vo];
            vv.forEach(q => put(Object.assign({ vo: q, lv: T.lay ? (q ? 1 : 2) : 0 }, o)));
            if ((T.lay || T.dbl) && vo === 0) put(Object.assign({ vo: 1, lv: T.lay ? 5 : 0, x: 1 }, o));      // the fullest layer: the hum joins the whistle an octave under
          };
          if (!last && du === 1 && y < .1) { N(b, .5, 0); N(b + .5, .5, 0); } else N(b, du, last || du >= 2);
          prev = dg;
        }
        b += du;
      }
    }
    return { by, fi };
  }

  /* how a track is dressed for the place and the weather: group levels, brightness, and how much of the writing is kept */
  function variant(id, mode, wx, lvl) {
    const T = TR[id], v = Object.assign({ dr: 1, ra: 1, wh: 1, hu: 1, dn: 1, lp: 4200, lv: 1, thr: 0, rthr: 0, mthr: 0, hum: 0, sc: T.sc }, T.v);
    if (id === 'land' || id === 'water' || id === 'journey') {
      if (mode === 'forest') { v.sc = SUS; v.lp = 2300; v.wh *= .7; v.dn *= 1.3; v.ra *= .6; v.dr *= .9; }               // softer, darker
      else if (mode === 'meadow' || mode === 'hill' || mode === 'beach') { v.lp = 4600; v.wh *= 1.1; v.dn *= .8; }         // open and bright
      if (wx === 'dusk') { v.thr = .55; v.rthr = .5; v.mthr = .7; v.lp = Math.min(v.lp, 2800); v.lv *= .85; }               // slower: half the drum beats, fewer lines
      else if (wx === 'mist') { v.lp = Math.min(v.lp, 2800); v.ra *= .5; }
      else if (wx === 'sunset' || wx === 'gold') v.lp = Math.min(v.lp, 3800);
      else if (wx === 'rain') { v.hum = 1; v.mthr = .9; v.rthr = 2; v.thr = .55; v.dr *= .75; v.lp = 1900; v.lv *= .72; }    // thinner and lower
      else if (wx === 'storm') { v.thr = .95; v.rthr = 2; v.mthr = 2; v.dr *= .8; v.dn *= .5; v.lp = 1800; v.lv *= .7; }    // drum only, far apart
      if (id === 'journey' && lvl >= 5) { v.dn *= 1.25; v.hu *= 1.05; }
    }
    return v;
  }
  const GL = { dr: .5, ra: .3, wh: .085, hu: .13, dn: .085 };   // group trims, set from measurement

  /* ====== a player: one track's voices behind one gain. The tune voices and the drone are built once and only automated ====== */
  function mkPlayer(m, id, seed, t0, V, o) {
    o = o || {}; const c = m.ctx, T = TR[id], B = bufs(m), p = { m, id, T, seed: seed >>> 0, k: 0, tN: t0 + .06, bd: T.bd, lvl: o.lvl || 0, intro: !!o.intro, srcs: [], n: 0, sec: null, si: -1, snap: 1, dp: 0, even: 0 };
    const G = v => { p.n++; const g = c.createGain(); g.gain.value = v; return g; };
    const F = (type, f, q) => { p.n++; const n = c.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q; return n; };
    const O = (type, f) => { p.n++; const s = c.createOscillator(); s.type = type; s.frequency.value = f; s.start(t0); p.srcs.push(s); return s; };
    p.g = G(0); p.g.connect(m.bus); p.g.gain.setValueAtTime(0, t0); p.g.gain.setTargetAtTime(1, t0, (o.xf === undefined ? XF : o.xf) / 3 + .01);
    p.lp = F('lowpass', V.lp, .5); p.lp.connect(p.g);
    p.sd = G(.22); p.sd.connect(m.rv);
    p.gr = {}; ['dr', 'ra', 'wh', 'hu', 'dn'].forEach(k => { p.gr[k] = G(GL[k] * V[k] * V.lv); p.gr[k].connect(p.lp); });
    p.gr.wh.connect(p.sd); p.gr.hu.connect(p.sd);
    /* whistle tone: a plain sine with a little octave and a little breath, a slow gentle waver. An instrument, not a voice. */
    const w = p.wh = { env: G(0) }; w.env.connect(p.gr.wh);
    w.o1 = O('sine', 440); w.o1.connect(w.env); w.o2 = O('sine', 880); const g2 = G(.13); w.o2.connect(g2); g2.connect(w.env);
    const air = c.createBufferSource(); p.n++; air.buffer = B.air; air.loop = true; w.bp = F('bandpass', 440, 4); const ga = G(6); air.connect(w.bp); w.bp.connect(ga); ga.connect(w.env); air.start(t0); p.srcs.push(air);
    const lfo = O('sine', 4.4), lg = G(5); lfo.connect(lg); lg.connect(w.o1.detune); lg.connect(w.o2.detune);
    /* hum tone: soft triangle and sine an octave under the whistle, kept dark. No vowel shaping, so it does not sound like singing. */
    const h = p.hu = { env: G(0) }; h.lp = F('lowpass', 1100, .5); h.lp.connect(h.env); h.env.connect(p.gr.hu);
    h.o1 = O('triangle', 220); h.o2 = O('sine', 220); h.o2.detune.value = 5; const hg = G(.5); h.o1.connect(hg); h.o2.connect(hg); hg.connect(h.lp);
    h.o3 = O('sine', 440); const h3 = G(.3); h.o3.connect(h3); h3.connect(h.lp);      // an octave partial, so the tone is still there on a phone speaker
    /* drone: the home note and the note a fifth above it, low and steady */
    const dn = p.dn = { env: G(.8) }, dl = F('lowpass', 520, .5), base = T.root / (T.low ? 6 : 4); dl.connect(dn.env); dn.env.connect(p.gr.dn);
    [['sine', 1, .5], ['sine', 1.5, .26], ['triangle', 2, .2], ['sine', 4, .1]].forEach(a => { const s = O(a[0], base * a[1]), g = G(a[2]); s.connect(g); g.connect(dl); });
    p.V = V; m.players.push(p);
    return p;
  }
  function setVar(p, V, t) {
    if (p.file) { p.g2.gain.setTargetAtTime(V.lv, t, .5); p.V = V; return; }
    for (const k in p.gr) p.gr[k].gain.setTargetAtTime(GL[k] * V[k] * V.lv, t, .5);
    p.lp.frequency.setTargetAtTime(V.lp, t, .5); p.V = V;
  }
  function stopP(p, t, xf) {
    const m = p.m, i = m.players.indexOf(p); if (i >= 0) m.players.splice(i, 1);
    xf = xf || XF;
    try { p.g.gain.cancelScheduledValues(t); p.g.gain.setTargetAtTime(0, t, xf / 3); } catch (e) { }
    if (p.file) { setTimeout(function () { try { p.file.pause(); p.g.disconnect(); } catch (e) { } }, xf * 2000); return; }
    const end = t + xf * 2.2;
    p.srcs.forEach(s => { try { s.stop(end); } catch (e) { } });
    if (p.srcs[0]) p.srcs[0].onended = function () { try { p.g.disconnect(); p.sd.disconnect(); } catch (e) { } };
  }
  /* one drum / rattle / clapper hit */
  function hit(p, buf, t, vel, dest, rate) {
    const m = p.m; if (m.live >= m.cap || !(vel > 0)) return;
    const c = m.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = buf; if (rate) s.playbackRate.value = rate; g.gain.value = vel;
    s.connect(g); g.connect(dest); s.start(Math.max(t, 0)); m.live++; m.made++;
    s.onended = function () { m.live--; try { g.disconnect(); } catch (e) { } };
  }
  /* one note on a tune voice: every change is an eased ramp, so there is nothing to click */
  function note(p, vo, t, f, d, vel, leg) {
    if (vo === 0) {
      const w = p.wh, rel = .16; w.o1.frequency.setTargetAtTime(f, t, .006); w.o2.frequency.setTargetAtTime(f * 2, t, .006); w.bp.frequency.setTargetAtTime(f, t, .006);
      w.env.gain.setTargetAtTime(vel, t, .028); w.env.gain.setTargetAtTime(0, t + Math.max(.1, d * (leg ? .96 : .86) - rel), rel / 3);
    } else {
      const h = p.hu, rel = .2; h.o1.frequency.setTargetAtTime(f, t, .008); h.o2.frequency.setTargetAtTime(f, t, .008); h.o3.frequency.setTargetAtTime(f * 2, t, .008);
      h.env.gain.setTargetAtTime(vel, t, .04); h.env.gain.setTargetAtTime(0, t + Math.max(.12, d * (leg ? .97 : .88) - rel), rel / 3);
    }
  }
  /* schedule everything that starts in beat k, which begins at time t */
  function beat(p, k, t) {
    const T = p.T, V = p.V, si = Math.floor(k / 32), b = k % 32, bd = p.bd, B = bufs(p.m);
    if (p.si !== si) { p.si = si; p.sec = compose(p.id, p.seed, si, p.intro); }
    const hk = hs(p.seed, k);
    for (let pass = 0; pass < (p.dp ? 2 : 1); pass++) {      // when the drum part is turned by a beat it is read from the next beat's list
      const ev = p.sec.by[pass ? (b + 1) % 32 : b], perc = p.dp ? pass === 1 : 2;
      for (let i = 0; i < ev.length; i++) {
        const e = ev[i], isN = e.ty === 'n'; if (perc !== 2 && isN === perc) continue;
        if ((e.lv || 0) > p.lvl && T.lay) continue;
        const h1 = u01(hk, i * 2 + 1 + pass * 64), h2 = u01(hk, i * 2 + 2 + pass * 64), te = t + e.o * bd + (h1 - .5) * .012, hv = .92 + .16 * h2;
        if (e.ty === 'd' || e.ty === 'e') { if (e.w >= V.thr) { if (p.m.log && e.ty === 'd' && !e.edge) p.m.log.push(['d', te, e.v]); hit(p, e.ty === 'e' ? (e.edge ? B.e1 : B.e0) : (e.edge ? B.d1 : B.d0), te, e.v * hv, p.gr.dr, .99 + .02 * h1); } }
        else if (e.ty === 'r') { if (e.w >= V.rthr) hit(p, e.kind === 2 ? B.r2 : e.kind === 1 ? B.r1 : (h1 < .5 ? B.r0 : B.r3), te, e.v * hv, p.gr.ra, .96 + .08 * h2); }
        else if (e.ty === 'c') { if (e.w >= V.thr && e.w >= V.rthr) hit(p, B.cl, te, e.v * hv, p.gr.ra, .98 + .04 * h1); }
        else if (e.w >= V.mthr) {
          let vo = e.vo; const one = V.hum || (T.lay && p.lvl < 2);      // only the hum is playing: it carries the whistle's lines too
          if (one) { if (e.x) continue; vo = 1; }
          const sc = V.sc, o = Math.floor(e.dg / 5), f = T.root * Math.pow(2, (sc[e.dg - o * 5] + 12 * o) / 12) * (vo ? .5 : 1);
          note(p, vo, te, f, e.d * bd, (e.long ? .85 : 1) * hv * (e.x ? .7 : 1), T.leg);
        }
      }
    }
    if (b % 8 === 0) p.dn.env.gain.setTargetAtTime(.7 + .3 * u01(hs(p.seed, k), 99), t, 2.2);      // the drone breathes slowly
    if (p.m.log) p.m.log.push(['b', t, k]);
  }
  function sched(p, till) { if (p.file) return; while (p.tN < till) { beat(p, p.k, p.tN); p.k++; p.tN += p.bd; } }
  /* keep the beat with a paddle stroke or footstep heard at time tp. The first one after a start or a pause sets the beat
     (the music is still fading in then); after that it is only nudged, a few hundredths of a second at most, never a jump.
     On the water there are two beats to a stroke: p.dp turns the drum and rattle part by one beat when needed, so the main
     drum beat is the one that falls with the stroke (the tune is not moved). */
  function lock(p, tp) {
    const L = p.T.lock; if (!L || p.file) return;
    if (L < 1) {                             // walking: follow the feet only while they keep an even pace (on steep ground the game's step rhythm wanders; the drum then holds its own steady beat)
      const iv = tp - (p.lt || -9), n = p.T.bd * L; p.lt = tp;
      if (!(Math.abs(iv - n) < .15 * n)) { p.even = 0; return; }
      if (++p.even < 2) return;
      p.bd += .3 * (Math.max(.94 * p.T.bd, Math.min(1.06 * p.T.bd, iv / L)) - p.bd);
    }
    const P = p.bd * L, e0 = ((tp - p.tN) % P + P) % P, e = e0 > P / 2 ? e0 - P : e0;
    if (L === 1 && Math.abs(e) < .3 * P && ((p.k + Math.round((tp - p.tN - e) / p.bd) + p.dp) & 1)) p.dp ^= 1;
    if (p.snap) { p.snap = 0; p.tN += e0; if (L === 1 && e0 !== e) p.dp ^= 1; return; }
    if (L < 1) { p.tN += Math.max(-.06 * p.bd, Math.min(.06 * p.bd, e * .4)); return; }
    const iv = tp - (p.lt || -9), late = Math.abs(iv - 2 * p.bd) > .16 * p.bd, cap = (late ? .22 : .1) * p.bd; p.lt = tp;      // the first strokes after a stop at a sign: catch up a little faster
    p.tN += Math.max(-cap, Math.min(cap, e * (late ? .8 : .5)));
  }

  /* ====== a recording instead of the synthesized track (see the notes at the end of the file) ====== */
  function mkFile(m, id, url, t0, V, o) {
    const a = new Audio(); a.loop = true; a.preload = 'auto'; a.src = url;
    const p = { m, id, T: TR[id], file: a, V, n: 3, lvl: 0, k: 0, tN: 1e12 };
    p.g = m.ctx.createGain(); p.g.gain.setValueAtTime(0, t0); p.g.gain.setTargetAtTime(1, t0, ((o && o.xf) || XF) / 3 + .01); p.g.connect(m.bus);
    p.g2 = m.ctx.createGain(); p.g2.gain.value = V.lv; p.g2.connect(p.g);
    m.ctx.createMediaElementSource(a).connect(p.g2);
    const pr = a.play(); if (pr && pr.catch) pr.catch(function () { });
    m.players.push(p); return p;
  }

  /* ====== the live engine ====== */
  const DUCK = { card: [.55, .7], ok: [.5, .5], no: [.5, .55], star: [.6, .5], unlock: [.5, 1.1], match: [.6, .5], combo: [.6, .45], camp: [.7, .9], wild: [.65, .6] };
  function dip(m, name, t) {
    const d = DUCK[name]; if (!d) return false;
    try { const q = m.duck.gain; q.cancelScheduledValues(t); q.setTargetAtTime(d[0] * m.hold, t, .04); q.setTargetAtTime(m.hold, t + d[1], .3); } catch (e) { }
    return true;
  }
  const M = {
    m: null, cur: null, files: {}, log: null,
    kit: { mk, mkPlayer, setVar, stopP, sched, compose, variant, dip, lock, TR, MUS, XF, DUCK, formOf },
    on() { try { return !!save.sound && save.music !== false; } catch (e) { return false; } },
    set(on) { try { save.music = !!on; persist(); } catch (e) { } M._tick(); },
    stats() {
      const m = M.m; if (!m) return null; let n = m.n; m.players.forEach(p => { n += p.n; });
      return { track: M.cur ? M.cur.id : '', key: M._vk || '', lvl: M.cur ? M.cur.lvl : 0, players: m.players.length, nodes: n + m.live * 2, live: m.live, made: m.made, beat: M.cur ? M.cur.k : 0, on: M.on(), level: M._lv };
    },
    /* what should be playing now */
    _want() {
      let r = null, Gx = null; try { r = typeof R !== 'undefined' ? R : null; Gx = typeof G !== 'undefined' ? G : null; } catch (e) { }
      const th = Gx && Gx.th, mode = th ? th.mode : '', wx = th ? (th.wx || 'day') : 'day';
      if (!r) {
        const el = document.getElementById('screen');
        if (!el || !el.classList.contains('on') || el.querySelector('.title')) return { id: 'title' };
        return { id: el.querySelector('.ctabs') ? 'camp' : 'menu' };
      }
      if (r.state === 'camp') return r.journey ? { id: 'landing', intro: 1 } : { id: 'camp', intro: 1 };      // the fire at the end of a trail; the landing at the end of the journey
      if (r.journey) { let n = 0; for (let i = 0; i < r.steps.length; i++) { const s = r.steps[i]; if (s.t === 'gate' && (s.res === true || s.res === false)) n++; } return { id: 'journey', mode, wx, lvl: Math.min(5, Math.floor(n / 12)) }; }
      return { id: th && th.water ? 'water' : 'land', mode, wx };
    },
    _tick() {
      try {
        const c = Snd.ctx, sg = Snd.g; if (!c || !sg || M._dead) return;
        const on = M.on(), run = c.state === 'running';
        let Gx = null, r = null; try { Gx = typeof G !== 'undefined' ? G : null; r = typeof R !== 'undefined' ? R : null; } catch (e) { }
        const paused = !!(Gx && Gx.paused && r && r.state !== 'pause' && r.state !== 'camp');      // the Paused card (not a word card)
        const cur = M.cur;
        if (cur && cur.file) { const go = on && run && !paused && !document.hidden; if (go && cur.file.paused) { const q = cur.file.play(); if (q && q.catch) q.catch(function () { }); } else if (!go && !cur.file.paused) cur.file.pause(); }
        if (!run) return;
        if (!M.m) { if (!on) return; M.m = mk(c, sg.master); M.m.cap = 22; M.m.out.gain.value = 0; M._lv = 0; M.m.log = M.log; }
        const m = M.m, now = c.currentTime, lv = on && !paused ? MUS : 0;
        if (lv !== M._lv) { M._lv = lv; m.out.gain.cancelScheduledValues(now); m.out.gain.setTargetAtTime(lv, now, lv ? .22 : .08); M._off = now; }
        if (!on) { if (M.cur && now - M._off > 1) { stopP(M.cur, now, .1); M.cur = null; } return; }
        if (paused) { M._held = true; return; }
        const w = M._want(), vk = w.id + '/' + (w.mode || '') + '/' + (w.wx || '') + '/' + (w.lvl || 0);
        if (!M.cur || M.cur.id !== w.id) {
          const V = variant(w.id, w.mode, w.wx, w.lvl || 0), o = { intro: w.intro, lvl: w.lvl || 0, xf: M.cur ? XF : .9 }, seed = (Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0;
          if (M.cur) stopP(M.cur, now, XF);
          let p = null; if (M.files[w.id]) { try { p = mkFile(m, w.id, M.files[w.id], now, V, o); } catch (e) { p = null; } }
          try { M.cur = p || mkPlayer(m, w.id, seed, now, V, o); } catch (e) { M.cur = null; M._dead = true; try { m.out.gain.value = 0; m.out.disconnect(); } catch (e2) { } return; }      // a browser that cannot build the voices: no music, and no second try
          M._vk = vk;
        } else if (vk !== M._vk) { M._vk = vk; setVar(M.cur, variant(w.id, w.mode, w.wx, w.lvl || 0), now); }
        const p = M.cur; p.lvl = w.lvl || 0;
        let card = false; try { card = !!modal && modal.classList.contains('on'); } catch (e) { }
        const hold = Snd._clip ? .25 : card ? .65 : 1;      // lower under an open card, much lower under a recorded word
        if (hold !== m.hold) { m.hold = hold; m.duck.gain.cancelScheduledValues(now); m.duck.gain.setTargetAtTime(hold, now, .12); }
        if (M._held || p.tN < now + .02) { p.tN = now + .08; M._held = false; p.snap = 1; }      // after a pause or a stalled timer: carry on from the same beat
        sched(p, now + LOOK);
      } catch (e) { }
    },
    /* the game played a sound: step back under the ones that matter, and keep the drum with the paddle and the feet */
    _fx(name) {
      const m = M.m, c = Snd.ctx; if (!m || !c || c.state !== 'running' || !M.cur) return;
      if (M.cur.file && M.cur.file.paused && M._lv) { const q = M.cur.file.play(); if (q && q.catch) q.catch(function () { }); }      // a tap is the surest moment to start a recording (iOS)
      const t = c.currentTime + .004;
      if (name === 'paddle' || name === 'step') {
        const id = M.cur.id; if ((name === 'paddle') === (id === 'water' || id === 'journey') && (id !== 'land' || name === 'step')) { lock(M.cur, t); if (m.log) m.log.push([name, t]); }
      } else dip(m, name, t);
    }
  };
  try {
    const play0 = Snd.play;
    Snd.play = function (name) { play0.apply(Snd, arguments); try { M._fx(name); } catch (e) { } };
    setInterval(M._tick, EVERY);
  } catch (e) { }
  return M;
})();
/* ---------- using a recording instead ----------
   If the Tribe's singers and drummers, or Culture staff, record music for a screen, it can replace the synthesized track:
     Music.files.title = 'https://.../welcome.mp3';      (or a data: URI built into the page)
   Track names: title, menu, land, water, camp, journey, landing. The recording loops, and it still fades between screens,
   steps back under word cards and answer tones, pauses with the game, and follows the Sound and Music settings.
   A track with no entry keeps the synthesized music. To use no synthesized music at all on a track, point it at a silent file. */

