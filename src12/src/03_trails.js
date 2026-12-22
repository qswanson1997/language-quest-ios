/* ===== Trail names, notes, looks and chapter names ===== */
const CHAPTERS = ['Our ancestral bay', 'Our homeland', 'Our living story'];
/* name, note, land type, sky, extra */
const TRAILS = [
  ['Toke Point', 'Toke Point and Tokeland carry the name of Chief Toke, a leader of our people in the 1850s. His home was here.', 'bay', 'gold'],
  ['Shoalwater Bay', 'Shoalwater Bay is the older name for Willapa Bay. At low tide, about half of the bay turns to tide flats.', 'bay', 'day'],
  ['Tokeland Spit', 'Our reservation shares this sandy spit with the town of Tokeland. Toke Point is at its far end.', 'beach', 'dawn'],
  ['Eelgrass Flats', 'Eelgrass beds shelter young salmon and crab. Brant geese stop here to eat eelgrass on their long flights.', 'bay', 'mist', 'eel'],
  ['Olympia Oyster Beds', 'The Olympia oyster is the only oyster native to Washington. Our ancestors gathered oysters from this bay.', 'bay', 'overcast'],
  ['Graveyard Spit', 'This sandy spit helps shield our reservation and Tokeland from storm waves. Snowy plovers nest on its beach.', 'beach', 'day'],
  ['Empire Spit', 'Empire Spit is a low sand spit beside Tokeland. The Army Corps of Engineers built a berm here to hold back storm waves.', 'beach', 'storm'],
  ['Cape Shoalwater', 'A lighthouse was first lit here in 1858. The sea wore the cape away, and the lighthouse fell in 1940.', 'beach', 'sunset'],
  ['Washaway Beach', 'For 100 years the sea has taken about 100 feet of shore a year at North Cove, the fastest erosion on the U.S. Pacific Coast.', 'beach', 'overcast'],
  ['Cedar River Mouth', 'The Cedar River meets the bay near Tokeland. Its estuary has long fed our people. The trail turns inland here.', 'river', 'gold'],
  ['Cedar River', 'An eight-mile river that runs down out of the hills and empties into the bay near Tokeland.', 'river', 'day'],
  ['Seastrand Ridge', 'The ridge where the Cedar River begins, about a mile in from the ocean near Grayland.', 'forest', 'mist'],
  ['Willapa Hills', 'The lowest uplands of the Pacific Coast Range. Rain here feeds the rivers that fill the bay.', 'hill', 'rain'],
  ['North River', 'A river that rises in the Willapa Hills and reaches the bay along today’s Highway 105.', 'river', 'overcast'],
  ['Bruceport', 'George Allen Charley was born here in 1864. He became chief in 1899.', 'forest', 'gold'],
  ['Lighthouse Charley', 'Chief Charley Ma-Tote, called “Lighthouse Charley,” served as chief from 1876 to 1889.', 'forest', 'dawn'],
  ['Chief Charley’s Path', 'Chief George Allen Charley (1864–1935) led seining crews every summer and stood up for our fishing rights.', 'river', 'sunset'],
  ['Stand of 1855', 'In 1855, Shoalwater Bay leaders refused to sign the Chehalis River Treaty and stayed on their homelands.', 'forest', 'day'],
  ['Reserve of 1866', 'On September 22, 1866, an executive order set aside the Shoalwater Bay reservation.', 'forest', 'gold'],
  ['Georgetown', 'The reservation sits at nám̓sč̓ac̓, a Lower Chehalis village site. Many still call it Georgetown.', 'meadow', 'dusk'],
  ['Old Tokeland Road', 'The Tribe’s headquarters stands on Old Tokeland Road.', 'meadow', 'day', 'road'],
  ['Tokeland Marina', 'Tokeland has been a crab fishing town since the 1930s, when local boats began crossing the bar for Dungeness crab.', 'bay', 'dawn', 'piling'],
  ['Recognition, 1971', 'On March 10, 1971, the United States recognized the Shoalwater Bay Indian Tribe.', 'meadow', 'gold'],
  ['Canoe Landing', 'Our ancestors were expert canoe people. The bay was their highway.', 'bay', 'sunset'],
  ['Blackberry Lane', 'The neighborhood where the Auntie Lee Tower stands.', 'meadow', 'day', 'bramble'],
  ['Auntie Lee Tower', 'Opened in 2022 as the first tsunami tower of its kind in North America, with room for over 400 people. It honors elder Lee Shipman.', 'meadow', 'overcast'],
  ['Eagle Hill', 'High ground where people can go in a tsunami.', 'hill', 'gold'],
  ['Upland Expansion', 'The Tribe calls its move uphill “upland expansion”: new homes and services above the reach of the sea.', 'hill', 'day'],
  ['Higher Ground', 'A new road, new homes and a safe place for the next generations.', 'hill', 'dawn', 'road'],
  ['Still Here', 'Through erosion, storms and change, the people of Shoalwater Bay are still here.', 'hill', 'sunset']
].map((t, i) => ({ i, name: t[0], note: t[1], mode: t[2], sky: t[3], extra: t[4] || '', ch: Math.floor(i / 10) }));

const wordsFor = i => [0, 1, 2].map(k => WORDS[(i * 3 + k) % NW]);

/* ---------- saved progress (this device) ---------- */
const SAVE_KEY = 'languageQuest2';
let save = { stars: [], unlocked: 0, mi: {}, sparks: 0, sound: true, music: true, pace: '', big: false, tut: 0 };
/* Which saved game to load. The iPhone app keeps its own copy of the save (window.__LQ_BACKUP, a JSON string it sets before this
   runs) in case iOS clears web storage. A higher erase count (save.rst: only the Erase button raises it) wins first; then the fuller
   save wins; a tie goes to web storage. saveRank reads only the oldest fields and must put up with anything. See native.js. */
/* Several learners can share a device. The one playing is at the top level of the save; the others wait in save.learners[i].data.
   saveParts() lists every learner's progress, so the score (and the app's backup, see packSave) counts all of them. */
const saveParts = s => { const a = [s]; try { if (Array.isArray(s.learners)) for (const l of s.learners) if (l && l.data && typeof l.data === 'object') a.push(l.data); } catch (e) { } return a; };
const saveSum = s => {
  const n = v => typeof v === 'number' && v > 0 && isFinite(v) ? Math.floor(v) : 0, o = { stars: [], mi: {}, plays: 0, sparks: 0, rst: 0 };
  try {
    o.rst = n(s.rst);
    saveParts(s).forEach((q, k) => {
      if (Array.isArray(q.stars)) for (let i = 0; i < q.stars.length && i < 500; i++) { const v = Math.min(3, n(q.stars[i])); if (v) o.stars.push(v); }
      if (q.mi && typeof q.mi === 'object' && !Array.isArray(q.mi)) for (const id in q.mi) o.mi[k + '/' + id] = 1;
      o.plays += n(q.plays); o.sparks += n(q.sparks);
    });
  } catch (e) { }
  return o;
};
const saveRank = s => {
  try {
    const t = saveSum(s); let p = 0;
    for (let i = 0; i < t.stars.length && i < 500; i++) p += 10 + t.stars[i];      // 10 for a finished trail + its stars
    p += Math.min(5000, Object.keys(t.mi).length);      // 1 for each word met
    return [t.rst, p * 1e9 + Math.min(999999999, t.plays + t.sparks)];
  } catch (e) { return [0, 0]; }
};
/* What the app is given to keep. One learner: the save exactly as it is. Several: the save inside an envelope whose top-level
   stars / mi / plays / sparks are the totals of all learners, because the app scores a backup by those fields only. */
const packSave = s => {
  if (!(Array.isArray(s.learners) && s.learners.length > 1)) return JSON.stringify(s);
  const t = saveSum(s); return JSON.stringify({ lqw: 1, rst: t.rst, stars: t.stars, mi: t.mi, plays: t.plays, sparks: t.sparks, save: s });
};
const saveNewer = (a, b) => { const x = saveRank(a), y = saveRank(b); return x[0] !== y[0] ? x[0] > y[0] : x[1] > y[1]; };      // is a ahead of b?
const readSave = t => { try { let s = JSON.parse(t || 'null'); if (s && s.lqw && s.save) s = s.save; return s && typeof s === 'object' && !Array.isArray(s) ? s : null; } catch (e) { return null; } };
let saveFrom = 'new';
{
  let a = null, b = null;
  try { a = readSave(localStorage.getItem(SAVE_KEY)); } catch (e) { }
  try { b = typeof window.__LQ_BACKUP === 'string' ? readSave(window.__LQ_BACKUP) : null; } catch (e) { }
  const s = b && (!a || saveNewer(b, a)) ? b : a;
  if (s) { save = Object.assign(save, s); saveFrom = s === b ? 'backup' : 'local'; }
}
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { } try { if (window.Native) window.Native.backup(); } catch (e) { } };
const mi = w => save.mi[w.id] || (save.mi[w.id] = { c: 0, m: 0 });
const known = w => !!save.mi[w.id];


/* ---------- sound: everything is made in code with Web Audio ----------
   Nature ambience (surf, lapping, river, wind, rain on leaves and on water, birds, campfire) and soft wooden / bell game tones only.
   Waves, laps, gusts and drips are placed one by one at uneven times, so nothing repeats like a loop.
   No music, no speech. Every public method is safe to call at any time and never throws.
   Public: Snd.init()  Snd.set(on)  Snd.play(name)  Snd.scene(mode, sky)  Snd.say(url)  Snd.ctx
   Test hooks: Snd.kit (build the same graph on an OfflineAudioContext), Snd.stats(). */
const Snd = (function () {
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const semi = n => Math.pow(2, n / 12);
  const cents = c => Math.pow(2, c / 1200);

  /* ====== graph: fx bus + ambience bus -> master -> gentle compressor -> soft clip -> on/off gain ====== */
  function mkGraph(ctx) {
    const g = { ctx, bufs: {}, layers: {}, next: {}, sc: null, made: 0, ended: 0, live: 0, last: {}, run: {} };
    g.out = ctx.createGain(); g.out.gain.value = 1; g.out.connect(ctx.destination);
    let tail = g.out;
    try {                                   // soft clip: straight line up to .6, then eases to a ceiling of about .89
      const sh = ctx.createWaveShaper(), n = 2049, cv = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1, a = Math.abs(x); cv[i] = a < .6 ? x : Math.sign(x) * (.6 + .35 * Math.tanh((a - .6) / .35)); }
      sh.curve = cv; sh.connect(tail); tail = sh;
    } catch (e) { }
    try {
      const c = ctx.createDynamicsCompressor();
      c.threshold.value = -16; c.knee.value = 14; c.ratio.value = 3; c.attack.value = .006; c.release.value = .22;
      c.connect(tail); tail = c;
    } catch (e) { }
    g.master = ctx.createGain(); g.master.gain.value = .62; g.master.connect(tail);
    g.fx = ctx.createGain(); g.fx.gain.value = 1; g.fx.connect(g.master);
    g.duck = ctx.createGain(); g.duck.gain.value = 1; g.duck.connect(g.master);
    g.dk = ctx.createGain(); g.dk.gain.value = 1; g.dk.connect(g.duck);          // dips for a moment under answer / card / reward sounds
    let at = g.dk;
    try {                                   // ambience limiter: a big wave plus a gust plus rain can never stack up loud
      const c = ctx.createDynamicsCompressor(), tr = ctx.createGain();
      c.threshold.value = -20; c.knee.value = 6; c.ratio.value = 8; c.attack.value = .02; c.release.value = .4;
      tr.gain.value = .3; tr.connect(at); c.connect(tr); at = c;      // .3 takes back the make-up gain the browser's compressor adds
    } catch (e) { }
    g.amb = ctx.createGain(); g.amb.gain.value = AMB; g.amb.connect(at);
    g.far = ctx.createBiquadFilter(); g.far.type = 'lowpass'; g.far.frequency.value = 6500; g.far.Q.value = .3; g.far.connect(g.amb);   // distant voices (birds)
    return g;
  }
  const AMB = .3;                            // whole-ambience trim: keeps every place well under the game tones
  function track(g, s) { g.made++; g.live++; s.onended = function () { g.live--; g.ended++; try { s.disconnect(); } catch (e) { } }; return s; }

  /* ====== noise and texture buffers (made once, loop without a seam) ====== */
  function buf(g, kind) {
    if (g.bufs[kind]) return g.bufs[kind];
    const sr = g.ctx.sampleRate, secs = { white: 2.1, pink: 4.7, brown: 5.3, crackle: 6.1, cricket: 3.7, patter: 5.9, drips: 7.3, plinks: 6.7 }[kind], n = Math.floor(sr * secs);
    const b = g.ctx.createBuffer(1, n, sr), d = b.getChannelData(0);
    if (kind === 'crackle') {               // sparse campfire pops, a few loud, most tiny
      for (let k = 0, m = Math.floor(secs * 9); k < m; k++) {
        const p = Math.floor(Math.random() * n), amp = Math.pow(Math.random(), 3) * .9 + .04, tau = sr * rnd(.0015, .009), len = Math.floor(tau * 6); let lp = 0; const c = rnd(.25, .9);
        for (let i = 0; i < len; i++) { lp += c * ((Math.random() * 2 - 1) - lp); d[(p + i) % n] += lp * amp * Math.exp(-i / tau); }
      }
    } else if (kind === 'patter') {         // rain on leaves: very many tiny soft ticks
      for (let k = 0, m = Math.floor(secs * 150); k < m; k++) {
        const p = Math.floor(Math.random() * n), amp = Math.pow(Math.random(), 2.2) * .5 + .03, tau = sr * rnd(.0007, .003), len = Math.floor(tau * 6); let lp = 0; const c = rnd(.2, .6);
        for (let i = 0; i < len; i++) { lp += c * ((Math.random() * 2 - 1) - lp); d[(p + i) % n] += lp * amp * Math.exp(-i / tau) * Math.min(1, i / 6); }
      }
    } else if (kind === 'drips') {          // heavier drops falling from branches: a soft low "tok" each
      for (let k = 0, m = Math.floor(secs * 2.4); k < m; k++) {
        const p = Math.floor(Math.random() * n), amp = Math.pow(Math.random(), 1.6) * .55 + .08, tau = sr * rnd(.006, .016), len = Math.floor(tau * 6), f = rnd(260, 620), w = 2 * Math.PI * f / sr; let lp = 0;
        for (let i = 0; i < len; i++) { lp += .18 * ((Math.random() * 2 - 1) - lp); d[(p + i) % n] += (lp * 1.4 + Math.sin(w * i) * .5) * amp * Math.exp(-i / tau) * Math.min(1, i / 40); }
      }
    } else if (kind === 'plinks') {         // rain on water: small rising drops over a fine fizz
      for (let k = 0, m = Math.floor(secs * 9); k < m; k++) {
        const p = Math.floor(Math.random() * n), amp = Math.pow(Math.random(), 2) * .34 + .04, len = Math.floor(sr * rnd(.016, .04)), f = rnd(1300, 2900), up = rnd(1.15, 1.45); let ph = 0;
        for (let i = 0; i < len; i++) { ph += 2 * Math.PI * f * (1 + (up - 1) * i / len) / sr; d[(p + i) % n] += Math.sin(ph) * (.5 - .5 * Math.cos(2 * Math.PI * i / len)) * amp; }
      }
      for (let k = 0, m = Math.floor(secs * 90); k < m; k++) {
        const p = Math.floor(Math.random() * n), amp = Math.pow(Math.random(), 2) * .3 + .02, tau = sr * rnd(.0006, .002), len = Math.floor(tau * 6); let lp = 0;
        for (let i = 0; i < len; i++) { lp += .5 * ((Math.random() * 2 - 1) - lp); d[(p + i) % n] += lp * amp * Math.exp(-i / tau) * Math.min(1, i / 6); }
      }
    } else if (kind === 'cricket') {        // two crickets: short groups of pulses
      [[4150, .61, .9], [4620, .83, .55]].forEach(v => {
        for (let t = rnd(0, .3); t < secs - .15; t += v[1] * rnd(.9, 1.15)) for (let p = 0; p < 3; p++) {
          const s0 = Math.floor((t + p * .024) * sr), len = Math.floor(.015 * sr);
          for (let i = 0; i < len; i++) d[(s0 + i) % n] += Math.sin(2 * Math.PI * v[0] * i / sr) * (.5 - .5 * Math.cos(2 * Math.PI * i / len)) * v[2] * .5;
        }
      });
    } else {
      const x = Math.floor(sr * .25), t = new Float32Array(n + x); let b0 = 0, b1 = 0, b2 = 0, l = 0, sum = 0;
      for (let i = 0; i < n + x; i++) {
        const w = Math.random() * 2 - 1;
        if (kind === 'white') t[i] = w * .5;
        else if (kind === 'pink') { b0 = .99765 * b0 + w * .099046; b1 = .963 * b1 + w * .2965164; b2 = .57 * b2 + w * 1.0526913; t[i] = (b0 + b1 + b2 + w * .1848) * .16; }
        else { l = (l + .02 * w) / 1.02; t[i] = l * 3.2; }
      }
      for (let i = 0; i < n; i++) { d[i] = i < x ? t[i] * Math.sqrt(i / x) + t[n + i] * Math.sqrt(1 - i / x) : t[i]; sum += d[i]; }
      sum /= n; for (let i = 0; i < n; i++) d[i] -= sum;
    }
    return g.bufs[kind] = b;
  }

  /* ====== one-shot voices (every gain is ramped: no clicks) ====== */
  function env(a, t, d, pk, at) {
    at = Math.min(at || .004, d * .5);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(pk, t + at);
    a.gain.exponentialRampToValueAtTime(Math.max(pk * .001, 1e-5), t + d); a.gain.linearRampToValueAtTime(0, t + d + .015);
  }
  /* o: {g gain, a attack, type, f2 glide-to, ft glide time} */
  function tone(g, dest, t, f, d, o) {
    const c = g.ctx, s = c.createOscillator(), a = c.createGain();
    s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t);
    if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + (o.ft || d));
    env(a, t, d, o.g, o.a); s.connect(a); a.connect(dest); s.start(t); s.stop(t + d + .03); track(g, s);
  }
  /* o: {g, a, k buffer kind, ft filter type, f, f2, q} */
  function nz(g, dest, t, d, o) {
    const c = g.ctx, s = c.createBufferSource(), fl = c.createBiquadFilter(), a = c.createGain(), b = buf(g, o.k || 'white');
    s.buffer = b; s.loop = true; fl.type = o.ft || 'bandpass'; fl.frequency.setValueAtTime(o.f, t); fl.Q.value = o.q || 1;
    if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + (o.ft2 || d));
    env(a, t, d, o.g, o.a); s.connect(fl); fl.connect(a); a.connect(dest); s.start(t, Math.random() * (b.duration - .5)); s.stop(t + d + .03); track(g, s);
  }
  /* soft wooden bar: fundamental + the bar's 4x overtone + a tiny strike */
  function mallet(g, dest, t, f, vel, dec) {
    tone(g, dest, t, f, dec, { g: vel, a: .003 });
    if (f * 4 < 9000) tone(g, dest, t, f * 4, Math.max(.05, dec * .2), { g: vel * .2, a: .002 });
    nz(g, dest, t, .03, { g: vel * .3, f: Math.min(f * 3, 3600), q: 1.3, a: .0015 });
  }
  /* small bell / chime bar */
  function bell(g, dest, t, f, vel, dec) {
    tone(g, dest, t, f, dec, { g: vel, a: .004 });
    tone(g, dest, t, f * 2.76, dec * .5, { g: vel * .22, a: .003 });
    if (f * 5.4 < 9000) tone(g, dest, t, f * 5.4, dec * .25, { g: vel * .07, a: .002 });
  }
  /* a voiced call with a pitch contour: pts [[0..1, Hz], ...]; o: {g, type, bp, q, am, amd, a} */
  function call(g, dest, t, d, pts, o) {
    const c = g.ctx, s = c.createOscillator(), a = c.createGain(), at = Math.min(o.a || .03, d * .3); let node = s;
    s.type = o.type || 'sine'; s.frequency.setValueAtTime(pts[0][1], t);
    for (let i = 1; i < pts.length; i++) s.frequency.linearRampToValueAtTime(pts[i][1], t + pts[i][0] * d);
    if (o.bp) { const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = o.bp; fl.Q.value = o.q || 1.5; node.connect(fl); node = fl; }
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(o.g, t + at); a.gain.setValueAtTime(o.g, t + d * .55); a.gain.linearRampToValueAtTime(0, t + d);
    node.connect(a);
    if (o.am) {                              // roughness: amplitude wobble
      const m = c.createOscillator(), mg = c.createGain(), a2 = c.createGain(); m.frequency.value = o.am; mg.gain.value = o.amd || .5; a2.gain.value = 1 - (o.amd || .5);
      m.connect(mg); mg.connect(a2.gain); a.connect(a2); a2.connect(dest); m.start(t); m.stop(t + d + .03); track(g, m);
    } else a.connect(dest);
    s.start(t); s.stop(t + d + .03); track(g, s);
  }

  /* ====== game effects. FX[name](g, t, mode) ====== */
  const N = { G4: 392, C4: 261.63, C5: 523.25, E5: 659.26, G5: 783.99, B5: 987.77, C6: 1046.5, D6: 1174.66, E6: 1318.5, G6: 1567.98 };
  const SCALE = [0, 2, 4, 5, 7, 9, 11, 12];
  const FX = {
    ok(g, t) {                               // right answer: three rising wooden notes
      const sets = [[N.G4, N.C5, N.E5], [N.C5, N.E5, N.G5], [N.E5, N.G5, N.C6]]; let i = Math.floor(Math.random() * 3); if (i === g.run.ok) i = (i + 1) % 3; g.run.ok = i;
      const tu = cents(rnd(-6, 6)), gap = rnd(.078, .095);
      sets[i].forEach((f, k) => mallet(g, g.fx, t + k * gap, f * tu, .23 + k * .012, [.3, .36, .55][k]));
    },
    no(g, t) {                               // wrong: a soft low "hmm" and a muffled wooden thunk
      const tu = cents(rnd(-25, 25));
      tone(g, g.fx, t, 311 * tu, .36, { g: .2, a: .022, f2: 262 * tu, ft: .24 });
      tone(g, g.fx, t, 622 * tu, .22, { g: .08, a: .022, f2: 524 * tu, ft: .2 });
      tone(g, g.fx, t, 155.5 * tu, .3, { g: .1, a: .02, f2: 131 * tu, ft: .24, type: 'triangle' });
      nz(g, g.fx, t, .09, { g: .2, f: 540, q: 1.3, a: .004, k: 'pink' });
    },
    spark(g, t) {                            // pickup: climbs a scale through a quick run, starts over after a pause
      const r = g.run; r.sp = (t - (r.spT || -9) < .95) ? Math.min((r.sp || 0) + 1, 7) : 0; r.spT = t;
      const f = N.D6 * semi(SCALE[r.sp]) * cents(rnd(-7, 7));
      tone(g, g.fx, t, f, .15, { g: .16, a: .003 }); tone(g, g.fx, t, f * 2, .07, { g: .04, a: .002 }); tone(g, g.fx, t + .035, f * 1.5, .09, { g: .035, a: .003 });
    },
    combo(g, t) {                            // streak milestone: quick bright three-note lift
      [N.B5, N.D6, N.G6].forEach((f, k) => mallet(g, g.fx, t + k * .062, f, .13, .26 + k * .08)); bell(g, g.fx, t + .13, N.G6, .05, .7);
    },
    tap(g, t) {                              // button: small wooden tick
      const f = 660 * rnd(.95, 1.06); tone(g, g.fx, t, f, .06, { g: .18, a: .002, f2: f * .76 }); nz(g, g.fx, t, .022, { g: .09, f: 1900, q: 1.8, a: .001 });
    },
    card(g, t) {                             // a card opens: soft swish and two quiet notes
      const tu = cents(rnd(-10, 10));
      nz(g, g.fx, t, .14, { g: .028, f: 1100, f2: 2500, q: .9, a: .045, k: 'pink' });
      mallet(g, g.fx, t + .01, N.C5 * tu, .075, .2); mallet(g, g.fx, t + .08, N.E5 * tu, .07, .26);
    },
    flip(g, t) {                             // memory card turns
      nz(g, g.fx, t, .08, { g: .26, f: 1500 * rnd(.9, 1.15), f2: 2700, q: 1.1, a: .012 }); tone(g, g.fx, t + .03, 900 * rnd(.96, 1.05), .055, { g: .13, a: .003 });
    },
    match(g, t) {                            // a pair: two notes together, then one above
      mallet(g, g.fx, t, N.E5, .18, .34); mallet(g, g.fx, t + .012, N.G5, .18, .34); mallet(g, g.fx, t + .14, N.C6, .21, .52); bell(g, g.fx, t + .14, N.C6 * 2, .04, .6);
    },
    star(g, t) {                             // stars: gentle arpeggio; calls close together step up through the same chord
      const r = g.run; r.st = (t - (r.stT || -9) < 1.3) ? Math.min((r.st || 0) + 1, 2) : 0; r.stT = t;
      const ch = [[N.C5, N.E5, N.G5], [N.E5, N.G5, N.C6], [N.G5, N.C6, N.E6]][r.st];
      ch.forEach((f, k) => mallet(g, g.fx, t + k * .09, f, .18, .42 + k * .06)); bell(g, g.fx, t + .27, ch[2] * 2, .05, .8);
    },
    unlock(g, t) {                           // something new opens: wooden roll up to a small bell
      [N.G4, N.C5, N.E5, N.G5].forEach((f, k) => mallet(g, g.fx, t + k * .07, f, .18, .3)); bell(g, g.fx, t + .3, N.C6, .19, 1); bell(g, g.fx, t + .36, N.G6, .07, .8);
    },
    paddle(g, t, mode, soft) {               // canoe stroke: the blade dips in, then the pull runs along the hull
      const v = rnd(.85, 1.1) * (soft ? .14 : .3), f = rnd(430, 540), pl = soft ? rnd(.5, .62) : rnd(.38, .46);
      nz(g, g.fx, t, .11, { g: .11 * v, f: 360, q: .7, a: .018, k: 'pink', ft: 'lowpass' });                                   // dip
      const b = rnd(330, 430); tone(g, g.fx, t + .012, b, .07, { g: .045 * v, a: .008, f2: b * 1.7, ft: .05 });                   // small plop
      nz(g, g.fx, t + .07, pl, { g: .2 * v, f: f, f2: f * 2.3, ft2: pl * .75, q: .8, a: pl * .38, k: 'pink' });                   // pull
      nz(g, g.fx, t + .07, pl * .8, { g: .06 * v, f: 380, q: .6, a: pl * .3, k: 'pink', ft: 'lowpass' });
      if (Math.random() < .6) { const d = rnd(900, 1500); tone(g, g.fx, t + .07 + pl + rnd(.02, .14), d, .045, { g: .018 * v, a: .004, f2: d * 1.4, ft: .03 }); }   // a drop off the blade
    },
    dip(g, t, mode) { FX.paddle(g, t, mode, true); },
    splash(g, t) {
      nz(g, g.fx, t, .5, { g: .7, f: 2300, f2: 700, q: .7, a: .012 }); nz(g, g.fx, t, .24, { g: .2, f: 4200, q: .5, a: .008, ft: 'highpass' });
      for (let i = 0; i < 3; i++) { const f = rnd(900, 1700); tone(g, g.fx, t + rnd(.12, .42), f, .055, { g: .1, a: .004, f2: f * 1.5, ft: .04 }); }
    },
    step(g, t, mode) {                       // footstep; the ground changes with the trail
      const r = g.run; r.foot = !r.foot; const p = (r.foot ? 1.05 : .95) * rnd(.94, 1.06), v = rnd(.8, 1.1) * .45;
      if (mode === 'beach') nz(g, g.fx, t, .12, { g: .3 * v, f: 1150 * p, f2: 700, q: .7, a: .014, k: 'pink' });                                   // dry sand
      else if (mode === 'hill') { nz(g, g.fx, t, .06, { g: .2 * v, f: 2600 * p, q: 1.2, a: .004 }); nz(g, g.fx, t + .028, .05, { g: .12 * v, f: 3400 * p, q: 1.4, a: .003 }); nz(g, g.fx, t, .07, { g: .16 * v, f: 650, q: .7, a: .005, k: 'pink' }); }   // gravel
      else if (mode === 'meadow') { nz(g, g.fx, t, .1, { g: .16 * v, f: 3200 * p, f2: 2100, q: .8, a: .016 }); nz(g, g.fx, t, .07, { g: .16 * v, f: 600, q: .7, a: .006, k: 'pink' }); }   // grass
      else { nz(g, g.fx, t, .1, { g: .26 * v, f: 720 * p, q: .6, a: .007, k: 'pink' }); if (Math.random() < .3) nz(g, g.fx, t + .02, .03, { g: .05, f: 2500 * p, q: 2, a: .002 }); }   // forest duff
    },
    bump(g, t, mode) {                       // hit a log: hollow wooden knock
      tone(g, g.fx, t, 190, .17, { g: .18, a: .003, f2: 96, ft: .12 }); tone(g, g.fx, t, 440 * rnd(.96, 1.04), .09, { g: .2, a: .002 }); tone(g, g.fx, t, 615 * rnd(.96, 1.04), .06, { g: .12, a: .002 });
      nz(g, g.fx, t, .1, { g: .32, f: 620, q: 1.2, a: .002, k: 'pink' });
      if (mode === 'bay' || mode === 'river') nz(g, g.fx, t + .03, .26, { g: .12, f: 1500, f2: 800, q: .8, a: .03 });
    },
    whoosh(g, t, mode) {                     // lane change: barely there
      const w = mode === 'bay' || mode === 'river';
      nz(g, g.fx, t, .2, { g: .1, f: w ? 480 : 700, f2: w ? 1150 : 1700, ft2: .1, q: .8, a: .06, k: 'pink' });
    },
    camp(g, t) {                             // arriving at the fire: warm low notes and the fire catching
      mallet(g, g.fx, t, N.C4, .15, .8); mallet(g, g.fx, t + .13, N.G4, .12, .8); mallet(g, g.fx, t + .26, N.E5, .12, .95);
      nz(g, g.fx, t, .9, { g: .06, f: 480, f2: 900, q: .6, a: .28, k: 'pink' });
      for (let i = 0; i < 5; i++) nz(g, g.fx, t + rnd(.2, 1.2), .02, { g: rnd(.03, .09), f: rnd(1500, 3500), q: 2, a: .001 });
    },
    wild(g, t) {                             // an animal noticed: plain soft chime (not an animal call)
      const tu = cents(rnd(-8, 8)); bell(g, g.fx, t, N.E5 * tu, .14, .8); bell(g, g.fx, t + .16, N.B5 * tu, .11, .95);
    }
  };
  /* least time between two plays of the same name (seconds), and which names give way first when busy */
  const GAP = { step: .12, paddle: .15, dip: .6, spark: .045, tap: .04, whoosh: .12, flip: .05, card: .15, ok: .08, no: .15, bump: .2, camp: 3, splash: .12, star: .07, wild: .25, combo: .2, unlock: .3, match: .08 };
  const LOW = { step: 1, paddle: 1, dip: 1, whoosh: 1, spark: 1, tap: 1, card: 1 };
  function fx(g, name, t, mode) {
    if (!Object.prototype.hasOwnProperty.call(FX, name)) return false;
    if (t - (g.last[name] === undefined ? -99 : g.last[name]) < (GAP[name] || .05)) return false;
    if (g.live > 64 || (LOW[name] && g.live > 34)) return false;
    g.last[name] = t; FX[name](g, t, mode);
    const dk = DUCK[name];                   // the ambience steps back a little under the sounds that matter
    if (dk && g.dk) { try { const p = g.dk.gain; p.cancelScheduledValues(t); p.setTargetAtTime(dk[0], t, .05); p.setTargetAtTime(1, t + dk[1], .35); } catch (e) { } }
    return true;
  }
  const DUCK = { card: [.6, .6], ok: [.7, .45], no: [.7, .45], star: [.65, .5], unlock: [.55, 1], match: [.7, .45], combo: [.7, .4], camp: [.7, .9], wild: [.7, .6] };

  /* ====== ambience layers: long-running, each behind its own slowly ramped gain ====== */
  function mk(g, L, kind) { g.cnt = (g.cnt || 0) + 1; const s = g.ctx.createBufferSource(), b = buf(g, kind); s.buffer = b; s.loop = true; s.start(0, Math.random() * (b.duration - .5)); L.srcs.push(track(g, s)); return s; }
  function bq(g, type, f, q) { g.cnt = (g.cnt || 0) + 1; const n = g.ctx.createBiquadFilter(); n.type = type; n.frequency.value = f; n.Q.value = q || .7; return n; }
  function gn(g, v) { g.cnt = (g.cnt || 0) + 1; const n = g.ctx.createGain(); n.gain.value = v; return n; }
  function lfo(g, L, f, depth, param) { g.cnt = (g.cnt || 0) + 1; const o = g.ctx.createOscillator(), a = gn(g, depth); o.frequency.value = f * rnd(.93, 1.07); o.connect(a); a.connect(param); o.start(); L.srcs.push(track(g, o)); }
  function chain() { for (let i = 0; i < arguments.length - 1; i++) arguments[i].connect(arguments[i + 1]); }
  /* move a value toward v starting at t, about three tau to arrive (never a jump, so never a click) */
  function to(p, v, t, tau) { p.setTargetAtTime(v, t, Math.max(.01, tau)); }
  /* A layer may set L.pulse(t, storm): one wave, lap, gust or change of mood, drawn by automating the layer's own nodes
     (no new nodes). ambTick calls it at uneven times taken from PIV, so the water and wind never repeat like a loop. */
  const LAYER = {
    lap(g, L) {                              // bay: small waves lapping, each one placed on its own
      const pk = mk(g, L, 'pink'), wh = mk(g, L, 'white'), hp = bq(g, 'highpass', 180, .5), lp = bq(g, 'lowpass', 4200, .5), bed = gn(g, .16);
      pk.connect(hp); chain(hp, bq(g, 'lowpass', 800, .5), bed, L.in); lp.connect(L.in); lfo(g, L, .11, .04, bed.gain);
      L.v = [0, 1].map(function () {
        const v = { bf: bq(g, 'bandpass', 520, .7), bg: gn(g, .04), sf: bq(g, 'bandpass', 1900, .9), sg: gn(g, 0) };
        chain(hp, v.bf, v.bg, L.in); chain(wh, v.sf, v.sg, lp); return v;
      });
      L.pulse = function (t, st) {
        const v = L.v[L.vi = (L.vi ? 0 : 1)], amp = rnd(.35, 1) * (st ? 1.2 : 1), rise = rnd(.3, .7), dec = rnd(.6, 1.3);
        to(v.bg.gain, .75 * amp, t, rise / 2.5); to(v.bg.gain, .04, t + rise, dec / 3);
        to(v.bf.frequency, rnd(620, 900), t, rise / 2); to(v.bf.frequency, rnd(430, 540), t + rise, dec / 3);
        to(v.sf.frequency, rnd(1500, 2400), t, .2);
        to(v.sg.gain, .2 * amp * rnd(.4, 1), t + rise * .6, .07); to(v.sg.gain, 0, t + rise + .08, dec / 4);
      };
    },
    flow(g, L) {                             // river: steady run with a little babble that keeps changing
      const f1 = bq(g, 'bandpass', 700, .5), a1 = gn(g, .5), f2 = bq(g, 'bandpass', 2200, .9), a2 = gn(g, .1);
      chain(mk(g, L, 'pink'), f1, a1, L.in); chain(mk(g, L, 'white'), f2, a2, L.in);
      lfo(g, L, .9, 480, f2.frequency); lfo(g, L, .37, 300, f2.frequency); lfo(g, L, 1.3, .03, a2.gain); lfo(g, L, .16, .08, a1.gain);
      L.pulse = function (t) { to(a2.gain, rnd(.06, .15), t, .4); to(f1.frequency, rnd(600, 860), t, .6); };
    },
    surf(g, L) {                             // ocean beach: a far roar, and waves that swell, break with a hiss and wash back
      const pk = mk(g, L, 'pink'), wh = mk(g, L, 'white'), hp = bq(g, 'highpass', 130, .5), lp = bq(g, 'lowpass', 5200, .5), bed = gn(g, .1);
      pk.connect(hp); chain(hp, bq(g, 'lowpass', 480, .5), bed, L.in); lp.connect(L.in); lfo(g, L, .07, .05, bed.gain);
      L.v = [0, 1].map(function () {
        const v = { bf: bq(g, 'lowpass', 420, .5), bg: gn(g, .05), hf: bq(g, 'bandpass', 2000, .45), hg: gn(g, 0) };
        chain(hp, v.bf, v.bg, L.in); chain(wh, v.hf, v.hg, lp); return v;
      });
      L.pulse = function (t, st) {
        const v = L.v[L.vi = (L.vi ? 0 : 1)], amp = rnd(.5, 1) * (st ? 1.15 : 1), rise = rnd(1.5, 2.8), wash = rnd(2.6, 4.6);
        to(v.bg.gain, .85 * amp, t, rise / 2.5); to(v.bg.gain, .05, t + rise, wash / 3.2);
        to(v.bf.frequency, 600 + 900 * amp, t, rise / 2); to(v.bf.frequency, 420, t + rise, wash / 3);
        to(v.hf.frequency, rnd(2800, 3500), t + rise * .7, .4); to(v.hf.frequency, 1700, t + rise + .5, wash / 2.5);
        to(v.hg.gain, .75 * amp, t + rise * .7, .32); to(v.hg.gain, 0, t + rise + .5, wash / 2.6);
      };
    },
    wind(g, L) {                             // wind in conifers, with gusts that come and go
      const f1 = bq(g, 'bandpass', 520, .9), a1 = gn(g, .5), f2 = bq(g, 'bandpass', 3200, .6), a2 = gn(g, .04), gu = gn(g, .8);
      chain(mk(g, L, 'pink'), f1, a1, gu, L.in); chain(mk(g, L, 'white'), f2, a2, gu);
      lfo(g, L, .07, 90, f1.frequency); lfo(g, L, .23, 60, f1.frequency); lfo(g, L, .11, .14, a1.gain); lfo(g, L, .29, .07, a1.gain); lfo(g, L, .13, .02, a2.gain);
      L.pulse = function (t, st) {
        const amp = rnd(.35, 1), rise = rnd(1, 2.6), fall = rnd(2, 4.2);
        to(gu.gain, .8 + (st ? .75 : .42) * amp, t, rise / 2.5); to(gu.gain, rnd(.68, .84), t + rise, fall / 3);
        to(f1.frequency, 520 + (st ? 300 : 190) * amp, t, rise / 2.5); to(f1.frequency, rnd(470, 560), t + rise, fall / 3);
      };
    },
    rain(g, L) {                             // rain on open water and open ground
      const a1 = gn(g, .15), a2 = gn(g, .1);
      chain(mk(g, L, 'white'), bq(g, 'highpass', 1700, .5), bq(g, 'lowpass', 4800, .6), a1, L.in); chain(mk(g, L, 'pink'), bq(g, 'bandpass', 1000, .5), a2, L.in);
      chain(mk(g, L, 'plinks'), bq(g, 'lowpass', 4800, .5), gn(g, .55), L.in);
      L.pulse = function (t) { to(a1.gain, rnd(.11, .19), t, 1.4); to(a2.gain, rnd(.07, .12), t, 1.4); };
    },
    patter(g, L) {                           // rain on cedar: soft patter on the leaves, heavier drips from the branches
      const a1 = gn(g, .8), a2 = gn(g, .07);
      chain(mk(g, L, 'patter'), bq(g, 'bandpass', 2500, .4), bq(g, 'lowpass', 5800, .5), a1, L.in); chain(mk(g, L, 'pink'), bq(g, 'bandpass', 800, .5), a2, L.in);
      chain(mk(g, L, 'drips'), bq(g, 'lowpass', 2400, .5), gn(g, .34), L.in);
      L.pulse = function (t) { to(a1.gain, rnd(.6, 1), t, 1.4); to(a2.gain, rnd(.05, .09), t, 1.4); };
    },
    fire(g, L) {                             // campfire: low breath, crackle, a little hiss
      const f1 = bq(g, 'bandpass', 330, .6), a1 = gn(g, .3), f2 = bq(g, 'bandpass', 2200, .5), a2 = gn(g, .38), f3 = bq(g, 'bandpass', 900, .4), a3 = gn(g, .07);
      chain(mk(g, L, 'pink'), f1, a1, L.in); chain(mk(g, L, 'crackle'), f2, a2, L.in); chain(mk(g, L, 'pink'), f3, a3, L.in);
      lfo(g, L, 2.3, .1, a1.gain); lfo(g, L, .7, .025, a3.gain);
    },
    crickets(g, L) { chain(mk(g, L, 'cricket'), gn(g, 1), L.in); }
  };
  const PIV = { surf: [5.5, 11], lap: [1.7, 4.3], wind: [7, 16], flow: [1.2, 3.4], rain: [3, 7], patter: [3, 7] };   // seconds between pulses
  const CAL = { lap: .81, flow: .52, surf: .62, wind: .64, rain: .7, patter: 1.6, fire: 1.1, crickets: .2 };   // per-layer trim, set from measurement
  function setLayer(g, name, lvl, tau) {
    let L = g.layers[name]; const now = g.ctx.currentTime;
    if (!L) {
      if (!(lvl > 0) || !LAYER[name]) return;
      L = g.layers[name] = { srcs: [], lvl: 0 }; L.out = gn(g, 0); L.in = gn(g, 1); L.in.connect(L.out); L.out.connect(g.amb); const c0 = g.cnt || 0; LAYER[name](g, L); L.n = (g.cnt || 0) - c0 + 2;
    }
    if (L.lvl === lvl) return; L.lvl = lvl; L.idle = lvl > 0 ? 0 : now + 6;
    try { L.out.gain.cancelScheduledValues(now); } catch (e) { }
    L.out.gain.setTargetAtTime(lvl * CAL[name], now, tau || .9);
  }
  function sweep(g) {                        // stop layers that have been silent for a while
    const now = g.ctx.currentTime;
    for (const k in g.layers) { const L = g.layers[k]; if (L.idle && now > L.idle) { L.srcs.forEach(s => { try { s.stop(); } catch (e) { } }); try { L.out.disconnect(); } catch (e) { } delete g.layers[k]; } }
  }

  /* ====== occasional distant voices ====== */
  const EV = {
    gull(g, t) {
      const base = rnd(760, 1010), v = rnd(.02, .055), n = Math.random() < .3 ? 0 : 1 + Math.floor(Math.random() * 4); let tt = t;   // near or far; sometimes one long cry alone
      call(g, g.far, tt, .5, [[0, base * .8], [.22, base * 1.34], [.6, base * 1.26], [1, base * .86]], { g: v, type: 'sawtooth', bp: base * 2.2, q: 2.2, a: .05 }); tt += .58;
      for (let i = 0; i < n; i++) { const d = rnd(.17, .24); call(g, g.far, tt, d, [[0, base * .9], [.3, base * 1.3], [1, base * .95]], { g: v * (1 - i * .15), type: 'sawtooth', bp: base * 2.2, q: 2.2, a: .03 }); tt += d + rnd(.07, .12); }
    },
    song(g, t) {                             // small songbird: a short phrase of whistles and chirps
      const k = Math.floor(Math.random() * 3), s = rnd(.85, 1.15), v = rnd(.022, .038); let tt = t;
      if (k === 0) { const n = 3 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) { tone(g, g.far, tt, 4200 * s, .075, { g: v, a: .008, f2: 3200 * s }); tt += .12; } }
      else if (k === 1) { tone(g, g.far, tt, 3800 * s, .24, { g: v, a: .03 }); tone(g, g.far, tt + .3, 3150 * s, .3, { g: v, a: .03 }); }
      else { const n = 7 + Math.floor(Math.random() * 5); for (let i = 0; i < n; i++) { tone(g, g.far, tt, (i % 2 ? 4400 : 4850) * s, .035, { g: v * .8, a: .005 }); tt += .047; } }
    },
    raven(g, t) {
      const n = 1 + Math.floor(Math.random() * 2), f = rnd(170, 205);
      for (let i = 0; i < n; i++) call(g, g.far, t + i * .42, .3, [[0, f], [.3, f * 1.06], [1, f * .8]], { g: .045, type: 'sawtooth', bp: 1150, q: 1.3, am: rnd(36, 46), amd: .45, a: .035 });
    },
    frog(g, t) {                             // small chorus frog: two-part creak, a few times
      const n = 2 + Math.floor(Math.random() * 3), f = rnd(1000, 1150), v = rnd(.012, .022);
      for (let i = 0; i < n; i++) { const tt = t + i * rnd(.8, 1); call(g, g.far, tt, .14, [[0, f], [1, f * 1.2]], { g: v, type: 'triangle', am: 58, amd: .5, a: .015 }); call(g, g.far, tt + .19, .085, [[0, f * 1.25], [1, f * 1.42]], { g: v, type: 'triangle', am: 58, amd: .5, a: .012 }); }
    },
    drip(g, t) {                             // one heavier drop off a branch
      const f = rnd(300, 640), v = rnd(.035, .075);
      nz(g, g.amb, t, .07, { g: v, f: f * 1.6, q: .7, a: .006, k: 'pink', ft: 'lowpass' }); tone(g, g.amb, t, f, .05, { g: v * .45, a: .005, f2: f * .8 });
    },
    thunder(g, t) {                          // far off and soft
      const c = g.ctx, s = c.createBufferSource(), b = buf(g, 'brown'), fl = bq(g, 'lowpass', 320, .5), a = gn(g, 0), v = rnd(.3, .45);
      s.buffer = b; s.loop = true; fl.frequency.setValueAtTime(320, t); fl.frequency.exponentialRampToValueAtTime(90, t + 3.4);
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.5 * v, t + .16); a.gain.linearRampToValueAtTime(.2 * v, t + .55); a.gain.linearRampToValueAtTime(.36 * v, t + .95); a.gain.linearRampToValueAtTime(.12 * v, t + 2); a.gain.linearRampToValueAtTime(0, t + 3.8);
      chain(s, fl, a, g.amb); s.start(t, Math.random() * 3); s.stop(t + 3.85); track(g, s);
      nz(g, g.amb, t, 1.4, { g: .05 * v, f: 420, q: .5, a: .14, k: 'pink' });
    }
  };
  /* what a place sounds like: layer levels and how often each voice is heard (average seconds between) */
  function spec(mode, sky, fire) {
    const M = {
      bay: { lap: 1, wind: .35, gull: 24 }, river: { flow: 1, wind: .4, song: 16, raven: 80, gull: 95 }, beach: { surf: 1, wind: .32, gull: 20 },
      forest: { wind: 1, song: 10, raven: 55 }, meadow: { wind: .78, song: 9, raven: 120 }, hill: { wind: .9, song: 18, raven: 45 }
    }[mode] || { wind: .6 };
    const K = {   // [wind, water, birds, rain]
      day: [1, 1, 1, 0], gold: [.85, 1, 1, 0], sunset: [.8, 1, .5, 0], dawn: [.7, .9, 1.5, 0], overcast: [1.15, 1, .6, 0], mist: [.6, .8, .4, 0],
      rain: [1.1, 1, .15, .55], storm: [1.7, 1.3, 0, 1], dusk: [.6, .9, .12, 0]
    }[sky] || [1, 1, 1, 0];
    const land = mode !== 'bay' && mode !== 'beach', s = { lay: {}, ev: {}, storm: sky === 'storm' ? 1 : 0 };
    s.lay.wind = (M.wind || 0) * K[0]; ['lap', 'flow', 'surf'].forEach(k => { if (M[k]) s.lay[k] = M[k] * K[1]; });
    if (K[3]) {                              // rain sounds like what it falls on
      if (mode === 'forest' || mode === 'hill') { s.lay.patter = K[3]; s.ev.drip = 2.8 / K[3]; }
      else if (mode === 'river') { s.lay.rain = K[3] * .7; s.lay.patter = K[3] * .5; s.ev.drip = 5 / K[3]; }
      else if (mode === 'meadow') { s.lay.rain = K[3] * .6; s.lay.patter = K[3] * .35; }
      else s.lay.rain = K[3];
    }
    ['gull', 'song', 'raven'].forEach(k => { if (M[k] && K[2]) s.ev[k] = M[k] / K[2]; });
    if (sky === 'dusk') { s.lay.crickets = land ? .8 : .3; if (land) s.ev.frog = 8; }
    if (sky === 'sunset' && land) { s.lay.crickets = .3; s.ev.frog = 22; }
    if (sky === 'storm') s.ev.thunder = 28;
    if (fire) { s.lay.fire = fire; for (const k in s.lay) if (k !== 'fire') s.lay[k] *= .7; }
    return s;
  }
  /* k: overall level for this moment (1 on the trail, lower on menus, 0 = hushed while paused: layers fade and are then stopped) */
  function amb(g, mode, sky, fire, tau, k) {
    const s = spec(mode, sky, fire || 0), key = mode + '/' + sky;
    if (k === undefined) k = 1;
    if (g.key !== key) { g.key = key; g.next = {}; }
    if (k !== 1) { for (const n in s.lay) s.lay[n] *= k; if (!k) s.ev = {}; }
    g.sc = s;
    for (const n in LAYER) setLayer(g, n, s.lay[n] || 0, tau);
  }
  function ambTick(g, from, till) {            // schedule the voices and the waves / laps / gusts that fall in [from, to)
    const s = g.sc; if (!s) return;
    for (const k in s.ev) {
      const m = s.ev[k]; if (g.next[k] === undefined || g.next[k] < from - 1) g.next[k] = from + m * rnd(.25, .9);
      while (g.next[k] < till) { const t = Math.max(g.next[k], from + .03); if (g.live < 48) { EV[k](g, t); if (g.log) g.log.push([k, t]); } g.next[k] += m * rnd(.55, 1.5); }
    }
    for (const k in g.layers) {
      const L = g.layers[k], iv = PIV[k], n = '~' + k; if (!L.pulse || !iv || !(L.lvl > 0)) continue;
      if (g.next[n] === undefined || g.next[n] < from - 1) g.next[n] = from + iv[0] * rnd(.1, .6);
      while (g.next[n] < till) {
        const t = Math.max(g.next[n], from + .03); L.pulse(t, s.storm); if (g.log) g.log.push([k, t]);
        g.next[n] += (k === 'surf' && Math.random() < .22 ? rnd(2.6, 4) : rnd(iv[0], iv[1])) * (s.storm && k !== 'flow' ? .72 : 1);   // now and then two waves come close together
      }
    }
  }

  /* ====== the live engine ====== */
  const S = {
    ctx: null, g: null, kit: { mkGraph, fx, amb, ambTick, setLayer, spec, names: Object.keys(FX), EV, LAYER, CAL },
    init() {
      if (S.ctx) { if (S.ctx.state !== 'running') S._sync(); return; }
      if (S._dead) return;
      try {
        const A = window.AudioContext || window.webkitAudioContext; if (!A) { S._dead = true; return; }
        const c = new A(); S.g = mkGraph(c); S.ctx = c; S.g.out.gain.value = 0;
        try { c.onstatechange = function () {
          if (c.state === 'running') { S._pre = 0; S._fade(1, .35); }
          else if (Date.now() - (S._kick || 0) > 1500) S._sync();      // e.g. iOS 'interrupted' after a phone call: try once now, and again on the next tap
        }; } catch (e) { }
        document.addEventListener('visibilitychange', function () { S._sync(); });
        window.addEventListener('pageshow', function () { S._sync(); });
        S._n = 0; S._timer = setInterval(S._tick, 80);
        S._sync();
      } catch (e) { S.ctx = null; S.g = null; S._dead = true; }
    },
    /* run only while sound is on and the page is showing; otherwise the context sleeps and costs nothing */
    _sync() {
      const c = S.ctx; if (!c) return;
      try {
        const want = !!save.sound && !document.hidden;
        if (want) {
          if (c.state !== 'running') { S._kick = Date.now(); const p = c.resume(); if (p && p.catch) p.catch(function () { }); }   // 'suspended' or iOS 'interrupted'; needs a tap on iOS, so init() retries on every tap
          else S._fade(1, .35);
        } else if (c.state === 'running') {
          S._fade(0, .08); clearTimeout(S._st);
          S._st = setTimeout(function () { try { if (!(save.sound && !document.hidden) && c.state === 'running') { const p = c.suspend(); if (p && p.catch) p.catch(function () { }); } } catch (e) { } }, document.hidden ? 120 : 320);
        }
      } catch (e) { }
    },
    _fade(v, tau) { try { const o = S.g.out.gain, now = S.ctx.currentTime; v = save.sound ? v : 0; S._tv = v; o.cancelScheduledValues(now); o.setTargetAtTime(v, now, tau / 3); } catch (e) { } },
    set(on) {
      try { save.sound = !!on; persist(); } catch (e) { }
      if (!S.ctx) return;
      try { if (!on) S._fade(0, .25); S._sync(); } catch (e) { }
    },
    /* playable now? While the context is still waking up (first tap) let at most three sounds queue, so a context that stays asleep can never build up a burst */
    _ok() {
      const c = S.ctx; if (!c || !save.sound) return false;
      if (c.state === 'running') return true;
      if (document.hidden || Date.now() - (S._kick || 0) > 500 || (S._pre || 0) >= 3) return false;
      S._pre = (S._pre || 0) + 1; return true;
    },
    _mode() { try { return (typeof G !== 'undefined' && G.th) ? G.th.mode : ''; } catch (e) { return ''; } },
    play(name) {
      try { if (!S._ok()) return; fx(S.g, name, S.ctx.currentTime + .004, S._mode()); } catch (e) { }
    },
    scene(mode, sky) {
      try { S._want = [mode, sky || 'day']; if (S.ctx && S.ctx.state === 'running' && save.sound) amb(S.g, mode, sky || 'day', S._fire || 0, 0, S._k === undefined ? 1 : S._k); } catch (e) { }
    },
    /* play a recorded word clip (when a word has one) and lower the ambience while it plays */
    say(url) {
      try {
        if (!url || typeof Audio === 'undefined') return;
        if (S._clip) { try { S._clip.pause(); } catch (e) { } }
        const a = new Audio(url); S._clip = a;
        const done = function () { if (S._clip === a) { S._clip = null; S._duck(1); } };
        a.addEventListener('ended', done); a.addEventListener('error', done); a.addEventListener('pause', done);
        S._duck(.22); const p = a.play(); if (p && p.catch) p.catch(done); setTimeout(done, 20000);
      } catch (e) { S._clip = null; S._duck(1); }
    },
    /* v: level while a recorded word plays (1 = no clip). An open card holds the ambience a little lower too. */
    _duck(v) { try { if (v !== undefined) S._dv = v; if (S.g) S.g.duck.gain.setTargetAtTime(Math.min(S._dv === undefined ? 1 : S._dv, S._card ? .7 : 1), S.ctx.currentTime, .15); } catch (e) { } },
    /* live: sources playing now; nodes: every audio node alive in the ambience (layers + fixed graph) */
    stats() { const g = S.g; if (!g) return null; let n = 9; for (const k in g.layers) n += g.layers[k].n || 0; return { made: g.made, ended: g.ended, live: g.live, nodes: n, layers: Object.keys(g.layers), state: S.ctx.state, scene: g.key || '', k: S._k }; },
    /* a few times a second: follow the trail's look, the campfire, the storm and the paddler's speed */
    _tick() {
      try {
        const c = S.ctx, g = S.g; if (!c || !save.sound || c.state !== 'running') return;
        let Gx = null, r = null; try { Gx = typeof G !== 'undefined' ? G : null; r = typeof R !== 'undefined' ? R : null; } catch (e) { }
        const now = c.currentTime;
        if (Gx) {
          if (r && !Gx.paused && S._lane !== undefined && Gx.lane !== S._lane) S.play('whoosh');
          S._lane = Gx.lane;
          if (r && !Gx.paused && Gx.th && Gx.th.water && !(Gx.v > .2) && r.state !== 'camp') {      // resting at a sign: the slow paddle the picture shows (world.js: sin(t * 1.2)), much softer
            const sd = Math.sin(Gx.t * 1.2) > 0; if (S._ips !== undefined && sd !== S._ips) S.play('dip'); S._ips = sd;
          } else S._ips = undefined;
          if (Gx.th && Gx.th.sky && Gx.th.sky.rain === 2) { const f = Gx.flash > .5; if (f && !S._fl) { EV.thunder(g, now + rnd(.7, 1.9)); g.next.thunder = now + 45; } S._fl = f; }
        }
        if (++S._n % 3) return;
        if (S._tv !== 1) S._fade(1, .35);
        const st = r ? r.state : '', fire = st === 'camp' ? 1 : st === 'tocamp' ? .55 : 0;
        if (st === 'camp' && S._st0 !== 'camp') S.play('camp');
        S._st0 = st;
        const th = Gx && Gx.th; let chg = fire !== S._fire || !g.sc; S._fire = fire;
        if (th) { const m = th.mode, k = th.wx || (th.t && th.t.sky) || (th.sky && (th.sky.rain === 2 ? 'storm' : th.sky.rain ? 'rain' : th.sky.mist ? 'mist' : '')) || 'day'; if (m !== S._pm || k !== S._pk) { S._pm = m; S._pk = k; S._want = [m, k]; chg = true; } }
        if (!S._want) S._want = ['bay', 'day'];
        let card = false; try { card = typeof modal !== 'undefined' && !!modal && modal.classList.contains('on'); } catch (e) { }
        if (card !== S._card) { S._card = card; S._duck(); }
        const hush = !!(Gx && Gx.paused && r && r.state !== 'pause' && r.state !== 'camp');      // the Paused card: nature goes quiet and its layers stop
        const k = hush ? 0 : r ? 1 : .6;                                                        // menus: the same place, further off
        if (k !== S._k) { S._k = k; chg = true; }
        if (chg) amb(g, S._want[0], S._want[1], fire, hush ? .25 : 0, k);
        const mv = Gx && r ? Math.min(1, Math.max(0, (Gx.v || 0) / 2.5)) : .5;      // water is a little livelier while moving
        if (mv !== S._mv) { S._mv = mv; ['lap', 'flow'].forEach(function (k) { const L = g.layers[k]; if (L) L.in.gain.setTargetAtTime(.78 + .3 * mv, now, .5); }); }
        ambTick(g, now, now + .5); sweep(g);
      } catch (e) { }
    }
  };
  /* any tap or key wakes the audio (browsers only allow it from a gesture; iOS needs it again after an interruption) */
  try { ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, function () { S.init(); }, { capture: true, passive: true }); }); } catch (e) { }
  return S;
})();

