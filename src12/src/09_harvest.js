/* ===== Language Quest — harvest moments: short hands-on breaks between the signs =====
   Dig clams on the beach, pick berries beside the path, net smelt from the canoe, gather driftwood for the fire,
   pull a crab pot by its buoy at the marina, gather oysters from the shallows of the oyster beds.
   A new step type {t:'harvest', kind, g}. Nothing here is a word question: no Native-language text, no reading needed.
   Steer to a thing or tap it. Nothing is lost by missing. Loads after world.js and before play.js.
   Test override: window.LQHARVEST = 'clam' | 'berry' | 'smelt' | 'wood' | 'crab' | 'oyster' forces that kind on every trail (set it before a trail starts). */
const Harvest = {
  KINDS: ['clam', 'berry', 'smelt', 'wood', 'crab', 'oyster'],
  HOME: { 0: 'crab', 9: 'crab', 21: 'crab', 23: 'crab', 1: 'oyster', 3: 'oyster', 4: 'oyster', 16: 'smelt' },      // crab pots off Toke Point, at the Cedar River mouth by Tokeland, at the Tokeland Marina and at Canoe Landing; oysters on Shoalwater Bay (tide flats), the Eelgrass Flats and the Olympia Oyster Beds; smelt on Chief Charley's Path (and on the other river trails). These trails take a harvest whatever their shape, like the beach.
  QW: { clam: 'Clam', crab: 'Crab', oyster: 'Oyster' },      // harvests whose thing is also a word in the game ...
  ALT: { clam: 'wood', crab: 'smelt', oyster: 'smelt' },     // ... give way to another harvest when a sign right beside them asks that word
  SHAPES: 'ADEF', BEACH: 'ABDEF',      // trail shapes whose spark stretch becomes a harvest (shape B keeps its long winding spark trail, except on the beach)
  T: {
    clam: { verb: 'Dig clams', one: 'clam', many: 'clams', per: 1, tip: 'Steer to the holes or tap them', done: n => 'You dug <b>' + n + '</b> ' + (n === 1 ? 'clam' : 'clams') + '.' },
    berry: { verb: 'Pick berries', one: 'berry', many: 'berries', per: 3, tip: 'Steer to a bush or tap it', done: n => 'You picked <b>' + n + '</b> berries.' },
    smelt: { verb: 'Net smelt', one: 'smelt', many: 'smelt', per: 3, tip: 'Paddle over the silver fish', done: n => 'You netted <b>' + n + '</b> smelt.' },
    crab: { verb: 'Pull the crab pot', one: 'crab pot', many: 'crab pots', per: 1, tip: 'Steer to a buoy or tap it', done: n => 'You pulled <b>' + n + '</b> crab ' + (n === 1 ? 'pot' : 'pots') + '.' },
    oyster: { verb: 'Gather oysters', one: 'oyster', many: 'oysters', per: 1, tip: 'Paddle over the oysters', done: n => 'You gathered <b>' + n + '</b> ' + (n === 1 ? 'oyster' : 'oysters') + '.' },
    wood: { verb: 'Gather driftwood', one: 'stick', many: 'sticks', per: 1, tip: 'Driftwood for the campfire!', done: n => 'You gathered <b>' + n + '</b> ' + (n === 1 ? 'stick' : 'sticks') + ' of driftwood for the fire.' }
  },
  mode(i) { const t = TRAILS[i]; return t ? ((LOOK[i] || {}).mode || t.mode) : ''; },
  forced() { const f = window.LQHARVEST; return this.KINDS.indexOf(f) >= 0 ? f : ''; },
  /* which harvest belongs on a trail ('' = none) */
  kind(i, key) {
    const m = this.mode(i), water = m === 'bay' || m === 'river', home = water ? this.HOME[i] : '', ok = s => (m === 'beach' || home ? this.BEACH : this.SHAPES).indexOf(s) >= 0;
    if (!ok(key)) return '';
    if (home) return home;
    if (m === 'beach') { const b = TRAILS.filter(t => this.mode(t.i) === 'beach' && this.BEACH.indexOf(Learn.shape(t.i)) >= 0).map(t => t.i).indexOf(i); return b % 2 ? 'wood' : 'clam'; }
    if (water) return 'smelt';
    if (m === 'forest' || m === 'meadow' || m === 'hill') return 'berry';
    return '';
  },
  step(kind, run) { return { t: 'harvest', kind, g: !run ? 12 : run.form === 'rap' ? 22 : run.big ? 17 : 12 }; },
  /* is the word for this harvest's thing asked, met or looked for right beside it (two steps either side)? */
  beside(steps, at, kind) {
    const m = this.QW[kind]; if (!m) return false;
    for (let k = at - 2; k <= at + 2; k++) { const s = steps[k]; if (!s || k === at) continue; if (s.w && s.w.meaning === m) return true; if (s.ws && s.ws.concat(s.extra || []).some(w => w && w.meaning === m)) return true; }
    return false;
  },
  /* a trail's plan: the last spark stretch becomes one harvest. Never on the first two trails a player ever plays. */
  plan(i, steps, key) {
    const f = this.forced(); if (!f && (save.plays || 0) <= 2) return;
    let kind = f || this.kind(i, key); if (!kind) return;
    let at = -1; for (let k = 0; k < steps.length; k++) if (steps[k].t === 'run') at = k;
    if (!f && at >= 0 && this.beside(steps, at, kind)) kind = this.ALT[kind];
    if (at >= 0) steps[at] = this.step(kind, steps[at]); else if (f) steps.push(this.step(kind));
  },
  /* the Canoe Journey: two of its open-water stretches become a smelt run and a crab pot pull */
  journey(steps) {
    const f = this.forced(), runs = []; steps.forEach((s, k) => { if (s.t === 'run') runs.push(k); });
    [[2, 'smelt'], [5, 'crab']].forEach(e => { const at = runs[e[0]]; if (at == null) return; let kind = e[1]; if (this.beside(steps, at, kind)) kind = this.ALT[kind]; steps[at] = this.step(f || kind, steps[at]); });
  }
};
/* the line on the results card */
function harvestLine(r) {
  const h = r && r.harv; if (!h) return '';
  return Harvest.KINDS.filter(k => h[k] > 0).map(k => '<p class="campnew hvline">' + Harvest.T[k].done(h[k]) + '</p>').join('');
}

/* ---------- pictures (drawn once, kept) ---------- */
const HV = { P: null, top: 0, key: '', pill: null, pk: '' };
function hvRR(k, x, y, w, h, r) { k.beginPath(); k.moveTo(x + r, y); k.arcTo(x + w, y, x + w, y + h, r); k.arcTo(x + w, y + h, x, y + h, r); k.arcTo(x, y + h, x, y, r); k.arcTo(x, y, x + w, y, r); k.closePath(); }
function hvSprites() {
  if (HV.P) return HV.P;
  const P = HV.P = {}, mk = (w, h, fn) => { const c = mkc(w, h); fn(c.getContext('2d'), w, h); return c; };
  const lin = (k, x0, y0, x1, y1, st) => { const g = k.createLinearGradient(x0, y0, x1, y1); for (const s of st) g.addColorStop(s[0], s[1]); return g; };
  const oval = (k, w, h, st) => { k.save(); k.translate(w / 2, h / 2); k.scale(1, h / w); const g = k.createRadialGradient(0, 0, 2, 0, 0, w / 2); for (const s of st) g.addColorStop(s[0], s[1]); k.fillStyle = g; k.fillRect(-w / 2, -w / 2, w, w); k.restore(); };

  /* a clam "show": a dimple in wet sand */
  P.show = mk(240, 110, (k, w, h) => {
    oval(k, w, h, [[0, 'rgba(70,48,30,.62)'], [.62, 'rgba(70,48,30,.36)'], [1, 'rgba(70,48,30,0)']]);
    E(k, w * .34, h * .33, 36, 5, 'rgba(255,255,255,.34)'); E(k, w * .68, h * .72, 28, 4, 'rgba(255,255,255,.24)'); E(k, w * .7, h * .3, 14, 3, 'rgba(255,255,255,.2)');
    E(k, w / 2, h / 2 + 4, 34, 15, '#f3e3c2'); E(k, w / 2, h / 2, 31, 13, '#6e5239'); E(k, w / 2, h / 2 - 1, 21, 8.5, '#2f2118'); E(k, w / 2 - 8, h / 2 - 4, 6, 2.2, 'rgba(255,255,255,.4)');
    E(k, w * .25, h * .62, 10, 4.5, '#6e5239'); E(k, w * .25, h * .61, 6, 2.6, '#2f2118'); E(k, w * .77, h * .42, 8, 3.6, '#6e5239'); E(k, w * .77, h * .41, 5, 2, '#2f2118');
  });
  /* after digging: a hole and a little heap of sand */
  P.dug = mk(240, 110, (k, w, h) => {
    oval(k, w, h, [[0, 'rgba(70,48,30,.5)'], [.6, 'rgba(70,48,30,.26)'], [1, 'rgba(70,48,30,0)']]);
    E(k, w * .42, h * .56, 44, 18, '#5a4230'); E(k, w * .42, h * .58, 34, 12, '#2f2118');
    k.fillStyle = lin(k, 0, h * .2, 0, h * .7, [[0, '#f1dfba'], [1, '#c7a779']]); k.beginPath(); k.moveTo(w * .52, h * .66); k.quadraticCurveTo(w * .58, h * .16, w * .7, h * .24); k.quadraticCurveTo(w * .8, h * .18, w * .88, h * .66); k.closePath(); k.fill();
    E(k, w * .66, h * .4, 5, 3, 'rgba(120,90,55,.5)'); E(k, w * .77, h * .5, 4, 2.4, 'rgba(120,90,55,.5)'); E(k, w * .6, h * .55, 4, 2.4, 'rgba(255,250,235,.6)');
  });
  /* a clam */
  P.clam = mk(140, 116, (k, w, h) => {
    const cx = w / 2, top = 14, shell = () => { k.beginPath(); k.moveTo(cx, top); k.bezierCurveTo(cx + 34, top - 4, w - 4, h * .4, w - 8, h * .66); k.bezierCurveTo(w - 16, h - 6, 16, h - 6, 8, h * .66); k.bezierCurveTo(4, h * .4, cx - 34, top - 4, cx, top); k.closePath(); };
    shell(); k.fillStyle = lin(k, 0, top, 0, h, [[0, '#fdf6e4'], [.55, '#ecd5ae'], [1, '#c9a372']]); k.fill();
    k.save(); shell(); k.clip();
    k.strokeStyle = 'rgba(126,86,48,.5)'; k.lineWidth = 3.5; for (const r of [.3, .48, .66, .84, 1.02]) { k.beginPath(); k.ellipse(cx, top + 4, w * .5 * r, (h - 16) * r, 0, .08 * Math.PI, .92 * Math.PI); k.stroke(); }
    k.strokeStyle = 'rgba(126,86,48,.16)'; k.lineWidth = 2; for (let i = -4; i <= 4; i++) { k.beginPath(); k.moveTo(cx, top + 4); k.lineTo(cx + i * 20, h); k.stroke(); }
    E(k, cx - 24, h * .42, 13, 24, 'rgba(255,255,255,.42)', .5); k.restore();
    shell(); k.strokeStyle = '#6b472a'; k.lineWidth = 4.5; k.lineJoin = 'round'; k.stroke(); E(k, cx, top + 6, 10, 6, '#b88b59'); E(k, cx - 2, top + 4, 4, 2, 'rgba(255,255,255,.5)');
  });

  /* a berry bush (dark blue berries, small glossy leaves), with and without its berries */
  const BER = []; { const r = rng(905); for (let i = 0; i < 9; i++) { const a = r() * TAU, d = .25 + r() * .62; BER.push([.5 + Math.cos(a) * d * .36, .5 + Math.sin(a) * d * .3, r()]); } }
  const berryAt = (k, x, y, rad) => {
    const g = k.createRadialGradient(x - rad * .3, y - rad * .35, rad * .1, x, y, rad); g.addColorStop(0, '#6f79e6'); g.addColorStop(.45, '#34389a'); g.addColorStop(1, '#17194f');
    k.fillStyle = g; k.beginPath(); k.arc(x, y, rad, 0, TAU); k.fill(); k.strokeStyle = 'rgba(10,10,45,.55)'; k.lineWidth = Math.max(1, rad * .14); k.stroke();
    E(k, x - rad * .32, y - rad * .36, rad * .26, rad * .18, 'rgba(255,255,255,.8)', -.6); E(k, x + rad * .25, y + rad * .3, rad * .16, rad * .16, 'rgba(8,8,40,.6)');
  };
  const bush = full => mk(280, 230, (k, w, h) => {
    const r = rng(77);
    for (const b of [[.5, .64, .37, .3, '#1c4429'], [.26, .68, .22, .24, '#1c4429'], [.74, .68, .22, .24, '#1c4429'], [.37, .42, .24, .24, '#235534'], [.63, .4, .24, .24, '#235534'], [.5, .28, .2, .19, '#2a6338'], [.5, .74, .4, .18, '#235534']]) E(k, b[0] * w, b[1] * h, b[2] * w, b[3] * h, b[4]);
    k.globalCompositeOperation = 'source-atop';
    k.fillStyle = lin(k, 0, 0, 0, h, [[0, 'rgba(255,250,190,.2)'], [.5, 'rgba(255,250,190,0)'], [1, 'rgba(0,10,30,.3)']]); k.fillRect(0, 0, w, h);
    for (let i = 0; i < 230; i++) { const x = r() * w, y = h * .08 + r() * h * .86, lt = 1 - y / h; E(k, x, y, 9 + r() * 4, 4.2 + r() * 2, [lt > .5 ? '#5fae55' : '#3c8647', '#4a9a4e', '#2f6f3d', lt > .35 ? '#76bd5e' : '#3c8647'][i % 4], r() * 3.1); if (i % 3 === 0) E(k, x - 2, y - 1, 4, 1.3, 'rgba(255,255,220,.28)', r() * 3.1); }
    k.globalCompositeOperation = 'source-over';
    if (full) for (const b of BER) { const x = b[0] * w, y = b[1] * h, rad = 9.5 + b[2] * 3; berryAt(k, x - rad * .9, y + rad * .3, rad * .92); berryAt(k, x + rad * .85, y + rad * .45, rad * .88); berryAt(k, x, y - rad * .5, rad); }
    k.globalCompositeOperation = 'destination-over'; E(k, w / 2, h - 13, w * .43, 12, 'rgba(0,0,0,.28)'); k.globalCompositeOperation = 'source-over';
  });
  P.bush1 = bush(true); P.bush0 = bush(false);
  P.berry = mk(56, 56, (k, w) => { berryAt(k, w / 2, w / 2, w * .42); });

  /* a smelt: small and silver. Two copies, facing each way. */
  const fish = flip => mk(110, 40, (k, w, h) => {
    if (flip) { k.translate(w, 0); k.scale(-1, 1); }
    k.beginPath(); k.moveTo(5, h / 2); k.quadraticCurveTo(w * .3, 1, w * .74, h * .36); k.lineTo(w - 4, 5); k.lineTo(w - 15, h / 2); k.lineTo(w - 4, h - 5); k.lineTo(w * .74, h * .64); k.quadraticCurveTo(w * .3, h - 1, 5, h / 2); k.closePath();
    k.fillStyle = lin(k, 0, 2, 0, h - 2, [[0, '#4b667f'], [.38, '#b9cddb'], [.58, '#ffffff'], [1, '#d5e2ea']]); k.fill(); k.strokeStyle = 'rgba(28,48,70,.7)'; k.lineWidth = 2.2; k.lineJoin = 'round'; k.stroke();
    k.strokeStyle = 'rgba(255,255,255,.95)'; k.lineWidth = 2.4; k.lineCap = 'round'; k.beginPath(); k.moveTo(26, h / 2 + 1); k.lineTo(w * .7, h / 2 + 1); k.stroke();
    E(k, 19, h / 2 - 3, 3.4, 3.4, '#16202b'); E(k, 18, h / 2 - 4, 1.2, 1.2, '#ffffff');
  });
  P.fishL = fish(false); P.fishR = fish(true);
  /* the water where a school is: a little darker, with two ripples */
  P.school = mk(260, 120, (k, w, h) => {
    oval(k, w, h, [[0, 'rgba(8,38,62,.5)'], [.6, 'rgba(8,38,62,.3)'], [1, 'rgba(8,38,62,0)']]);
    k.strokeStyle = 'rgba(255,255,255,.6)'; k.lineWidth = 3; k.lineCap = 'round';
    k.beginPath(); k.ellipse(w / 2, h / 2, w * .4, h * .36, 0, Math.PI * 1.08, Math.PI * 1.55); k.stroke(); k.beginPath(); k.ellipse(w / 2, h / 2, w * .43, h * .4, 0, .1, Math.PI * .5); k.stroke();
    k.strokeStyle = 'rgba(255,255,255,.35)'; k.lineWidth = 2; k.beginPath(); k.ellipse(w / 2, h / 2, w * .3, h * .24, 0, Math.PI * .6, Math.PI * .95); k.stroke();
  });
  P.ring = mk(200, 90, (k, w, h) => { k.strokeStyle = 'rgba(255,255,255,.9)'; k.lineWidth = 5; k.beginPath(); k.ellipse(w / 2, h / 2, w * .46, h * .42, 0, 0, TAU); k.stroke(); k.strokeStyle = 'rgba(255,255,255,.5)'; k.lineWidth = 3; k.beginPath(); k.ellipse(w / 2, h / 2, w * .3, h * .26, 0, 0, TAU); k.stroke(); });

  /* a crab pot buoy: a plain painted float. Its foot fades out so it sits in the water. */
  P.buoy = mk(120, 200, (k, w, h) => {
    const cx = w / 2, body = () => { k.beginPath(); k.moveTo(cx - 18, 32); k.bezierCurveTo(cx - 46, 46, cx - 47, 150, cx - 31, h - 4); k.lineTo(cx + 31, h - 4); k.bezierCurveTo(cx + 47, 150, cx + 46, 46, cx + 18, 32); k.closePath(); };
    k.strokeStyle = '#5b4a35'; k.lineWidth = 8; k.beginPath(); k.arc(cx, 22, 11, 0, TAU); k.stroke(); k.strokeStyle = '#e4d6b4'; k.lineWidth = 4; k.stroke();
    body(); k.fillStyle = '#d6492d'; k.fill();
    k.save(); body(); k.clip();
    k.fillStyle = '#f6efdc'; k.fillRect(0, 82, w, 42); k.fillStyle = 'rgba(120,40,24,.35)'; k.fillRect(0, 80, w, 3); k.fillRect(0, 123, w, 3);
    k.fillStyle = lin(k, cx - 47, 0, cx + 47, 0, [[0, 'rgba(255,240,220,.3)'], [.3, 'rgba(255,240,220,.08)'], [.6, 'rgba(40,10,20,0)'], [1, 'rgba(40,10,20,.45)']]); k.fillRect(0, 0, w, h);
    k.fillStyle = lin(k, 0, h * .66, 0, h, [[0, 'rgba(14,36,48,0)'], [1, 'rgba(14,36,48,.6)']]); k.fillRect(0, 0, w, h);
    E(k, cx - 20, 62, 6, 15, 'rgba(255,248,236,.4)', .12); k.restore();
    body(); k.strokeStyle = '#6a1f16'; k.lineWidth = 5; k.lineJoin = 'round'; k.stroke();
    k.globalCompositeOperation = 'destination-out'; k.fillStyle = lin(k, 0, h - 30, 0, h, [[0, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,1)']]); k.fillRect(0, h - 30, w, 30); k.globalCompositeOperation = 'source-over';
  });
  /* the water round a buoy: a little darker, a ripple, a trace of the buoy's red */
  P.wake = mk(220, 100, (k, w, h) => {
    oval(k, w, h, [[0, 'rgba(8,38,62,.5)'], [.55, 'rgba(8,38,62,.28)'], [1, 'rgba(8,38,62,0)']]); E(k, w / 2, h * .62, 22, 9, 'rgba(214,73,45,.4)');
    k.strokeStyle = 'rgba(255,255,255,.7)'; k.lineWidth = 3; k.lineCap = 'round';
    k.beginPath(); k.ellipse(w / 2, h / 2, w * .3, h * .3, 0, Math.PI * 1.1, Math.PI * 1.6); k.stroke(); k.beginPath(); k.ellipse(w / 2, h / 2, w * .34, h * .34, 0, .15, Math.PI * .55); k.stroke();
    k.strokeStyle = 'rgba(255,255,255,.4)'; k.lineWidth = 2; k.beginPath(); k.ellipse(w / 2, h / 2, w * .44, h * .42, 0, Math.PI * .62, Math.PI * .95); k.stroke(); k.beginPath(); k.ellipse(w / 2, h / 2, w * .44, h * .42, 0, Math.PI * 1.68, Math.PI * 1.95); k.stroke();
  });
  /* a crab, as seen through the wire of a pot */
  const crab = (k, cx, cy, u, rot) => {
    k.save(); k.translate(cx, cy); k.rotate(rot || 0); k.lineCap = 'round'; k.lineJoin = 'round';
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++) { const bx = s * u * .7, by = -u * .06 + i * u * .1, kx = s * u * (1.2 + i * .08), ky = -u * .46 + i * u * .2, tx = s * u * (1.66 - i * .12), ty = u * .16 + i * u * .15;
        k.strokeStyle = '#8c4e3a'; k.lineWidth = u * .15; k.beginPath(); k.moveTo(bx, by); k.lineTo(kx, ky); k.lineTo(tx, ty); k.stroke(); k.strokeStyle = '#d99a6c'; k.lineWidth = u * .06; k.beginPath(); k.moveTo(bx, by - u * .02); k.lineTo(kx, ky - u * .02); k.stroke(); }
      k.strokeStyle = '#a35c4c'; k.lineWidth = u * .22; k.beginPath(); k.moveTo(s * u * .66, u * .2); k.lineTo(s * u * .74, u * .5); k.stroke(); E(k, s * u * .46, u * .62, u * .34, u * .16, '#b86a56', s * -.2); E(k, s * u * .5, u * .57, u * .2, u * .06, '#d9a08a', s * -.2); E(k, s * u * .18, u * .64, u * .14, u * .075, '#f3e7d2', s * -.2);
    }
    const shell = () => { k.beginPath(); k.moveTo(-u, u * .04); k.bezierCurveTo(-u * .86, -u * .44, -u * .4, -u * .6, 0, -u * .6); k.bezierCurveTo(u * .4, -u * .6, u * .86, -u * .44, u, u * .04); k.bezierCurveTo(u * .62, u * .36, u * .3, u * .43, 0, u * .43); k.bezierCurveTo(-u * .3, u * .43, -u * .62, u * .36, -u, u * .04); k.closePath(); };
    shell(); k.fillStyle = '#84464f'; k.fill(); k.save(); shell(); k.clip();
    E(k, -u * .2, -u * .26, u * .66, u * .28, '#a9615c', -.12); E(k, -u * .34, -u * .36, u * .3, u * .1, '#cf907c', -.2); E(k, u * .3, u * .32, u * .7, u * .2, 'rgba(50,20,34,.4)');
    k.strokeStyle = '#ecd2a8'; k.lineWidth = u * .08; k.beginPath(); k.moveTo(-u, u * .06); k.bezierCurveTo(-u * .62, u * .38, -u * .3, u * .45, 0, u * .45); k.bezierCurveTo(u * .3, u * .45, u * .62, u * .38, u, u * .06); k.stroke(); k.restore();
    shell(); k.strokeStyle = 'rgba(58,22,30,.8)'; k.lineWidth = Math.max(1.2, u * .06); k.stroke();
    for (const s of [-1, 1]) { k.strokeStyle = '#8a4a50'; k.lineWidth = u * .06; k.beginPath(); k.moveTo(s * u * .17, u * .4); k.lineTo(s * u * .19, u * .52); k.stroke(); E(k, s * u * .19, u * .55, u * .06, u * .06, '#15100e'); }
    k.restore();
  };
  /* a plain round wire crab pot on its bridle, empty or with one, two or three crabs in it */
  const PW = 260, PH = 190, potAt = n => mk(PW, PH, (k, w, h) => {
    const cx = w / 2, ty = 62, by = 150, rx = 106, ry = 25, wall = () => { k.beginPath(); k.moveTo(cx - rx, ty); k.lineTo(cx - rx, by); k.ellipse(cx, by, rx, ry, 0, Math.PI, 0, true); k.lineTo(cx + rx, ty); k.ellipse(cx, ty, rx, ry, 0, 0, Math.PI, true); k.closePath(); };
    k.lineCap = 'round'; k.lineJoin = 'round';
    for (const p of [[cx - rx + 6, ty - 4], [cx + rx - 6, ty - 4], [cx, ty + ry - 2]]) { k.strokeStyle = '#6b5a40'; k.lineWidth = 6; k.beginPath(); k.moveTo(cx, 6); k.lineTo(p[0], p[1]); k.stroke(); k.strokeStyle = '#eadfc2'; k.lineWidth = 3; k.stroke(); }
    wall(); k.fillStyle = 'rgba(16,30,40,.42)'; k.fill(); E(k, cx, by, rx - 6, ry - 4, 'rgba(10,20,28,.4)');
    k.strokeStyle = 'rgba(150,172,184,.4)'; k.lineWidth = 1.6; k.save(); wall(); k.clip(); for (let i = -9; i <= 9; i++) { k.beginPath(); k.moveTo(cx + i * 24, ty - ry); k.lineTo(cx + i * 24 + 40, by + ry); k.stroke(); } k.restore();
    const at = n === 1 ? [[cx, 128, 33, .08]] : n === 2 ? [[cx - 50, 130, 29, -.12], [cx + 46, 124, 31, .16]] : n === 3 ? [[cx, 106, 27, .05], [cx - 54, 132, 29, -.14], [cx + 52, 130, 30, .15]] : [];
    for (const c of at) { E(k, c[0], c[1] + c[2] * .5, c[2] * 1.3, c[2] * .22, 'rgba(6,12,18,.35)'); crab(k, c[0], c[1], c[2], c[3]); }
    k.save(); wall(); k.clip();
    for (const pass of [0, 1]) { k.strokeStyle = pass ? 'rgba(186,206,214,.55)' : 'rgba(26,40,50,.72)'; k.lineWidth = pass ? 1.1 : 2.6; for (let i = -9; i <= 9; i++) { const o = pass ? -1.4 : 0; k.beginPath(); k.moveTo(cx + i * 30 + o, ty - ry + o); k.lineTo(cx + i * 30 + 62 + o, by + ry + o); k.stroke(); k.beginPath(); k.moveTo(cx + i * 30 + o, ty - ry + o); k.lineTo(cx + i * 30 - 62 + o, by + ry + o); k.stroke(); } }
    k.fillStyle = lin(k, 0, ty, 0, by + ry, [[0, 'rgba(10,26,36,0)'], [1, 'rgba(10,26,36,.3)']]); k.fillRect(0, 0, w, h); k.restore();
    const bar = (col, lw, dx) => { k.strokeStyle = col; k.lineWidth = lw; for (const u of [-1, -.42, .42, 1]) { const x = cx + u * rx, d = Math.sqrt(1 - u * u) * ry; k.beginPath(); k.moveTo(x + dx, ty + d); k.lineTo(x + dx, by + d); k.stroke(); } };
    bar('#24323b', 8, 0); bar('#7e97a3', 2.4, -1.6);
    k.strokeStyle = '#24323b'; k.lineWidth = 9; k.beginPath(); k.ellipse(cx, by, rx, ry, 0, 0, Math.PI); k.stroke(); k.strokeStyle = '#6f8894'; k.lineWidth = 2.6; k.beginPath(); k.ellipse(cx, by - 2, rx, ry, 0, .25, Math.PI - .25); k.stroke();
    E(k, cx, ty, rx - 4, ry - 3, 'rgba(120,146,158,.2)'); k.save(); k.beginPath(); k.ellipse(cx, ty, rx, ry, 0, 0, TAU); k.clip(); k.strokeStyle = 'rgba(210,226,232,.5)'; k.lineWidth = 1.4; for (let i = -6; i <= 6; i++) { k.beginPath(); k.moveTo(cx + i * 30 - 30, ty - ry); k.lineTo(cx + i * 30 + 30, ty + ry); k.stroke(); k.beginPath(); k.moveTo(cx + i * 30 + 30, ty - ry); k.lineTo(cx + i * 30 - 30, ty + ry); k.stroke(); } k.restore();
    k.strokeStyle = '#24323b'; k.lineWidth = 9; k.beginPath(); k.ellipse(cx, ty, rx, ry, 0, 0, TAU); k.stroke(); k.strokeStyle = '#8fa8b4'; k.lineWidth = 2.8; k.beginPath(); k.ellipse(cx, ty - 2, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); k.stroke(); k.beginPath(); k.ellipse(cx, ty - 2, rx, ry, 0, .3, Math.PI - .3); k.stroke();
  });
  P.pot = [potAt(0), potAt(1), potAt(2), potAt(3)];

  /* oysters: rough grey shells with ridges. A few lie together on a patch of shallow, muddy ground. */
  const OYC = [['#f1ede2', '#b9b2a2', '#8e8878'], ['#e4decf', '#a59c8b', '#7a7466'], ['#ece4e6', '#b1a4ac', '#857a86'], ['#dad6c8', '#9c968a', '#6f6a60']];
  const oys = (k, x, y, s, rot, c) => {
    k.save(); k.translate(x, y); k.rotate(rot); E(k, s * .1, s * .24, s * 1.02, s * .5, 'rgba(22,20,16,.42)');
    const path = () => { k.beginPath(); k.moveTo(-s, 0); k.bezierCurveTo(-s * .62, -s * .5, s * .2, -s * .68, s * .68, -s * .46); k.quadraticCurveTo(s, -s * .34, s * .86, -s * .14); k.quadraticCurveTo(s * 1.12, 0, s * .88, s * .16); k.quadraticCurveTo(s, s * .38, s * .66, s * .44); k.bezierCurveTo(s * .2, s * .62, -s * .6, s * .44, -s, 0); k.closePath(); };
    path(); k.fillStyle = lin(k, 0, -s * .6, 0, s * .6, [[0, c[0]], [1, c[1]]]); k.fill();
    k.save(); path(); k.clip(); k.strokeStyle = c[2]; k.lineWidth = Math.max(1.2, s * .075); for (const q of [.4, .68, .96, 1.24, 1.5, 1.76]) { k.beginPath(); k.ellipse(-s * .66, 0, s * q, s * q * .46, 0, -1.15, 1.15); k.stroke(); }
    E(k, -s * .12, -s * .26, s * .5, s * .11, 'rgba(255,255,250,.5)', -.15); E(k, s * .2, s * .36, s * .8, s * .14, 'rgba(52,44,62,.28)'); k.restore();
    path(); k.strokeStyle = '#4a433c'; k.lineWidth = Math.max(1.5, s * .085); k.lineJoin = 'round'; k.stroke(); E(k, -s * .9, 0, s * .12, s * .1, '#6f685e'); k.restore();
  };
  const OYV = [[[.3, .56, 30, -.35, 1], [.66, .52, 33, .28, 0], [.47, .36, 27, -2.9, 2]], [[.34, .46, 32, .5, 0], [.68, .58, 29, -.3, 3], [.6, .32, 24, 2.7, 1]], [[.5, .58, 34, .1, 2], [.26, .42, 26, -.7, 0], [.74, .4, 27, .8, 1]]];
  P.oy = OYV.map(v => mk(200, 110, (k, w, h) => { E(k, w * .5, h * .7, w * .4, h * .2, 'rgba(30,26,20,.3)'); for (const o of v) oys(k, o[0] * w, o[1] * h, o[2], o[3], OYC[o[4]]); E(k, w * .16, h * .7, 9, 4, '#3f5a36'); E(k, w * .84, h * .66, 7, 3, '#4b6a3c'); }));
  P.oy1 = mk(110, 74, (k, w, h) => { oys(k, w * .5, h * .46, 42, -.12, OYC[0]); });
  P.shoal = mk(260, 120, (k, w, h) => {
    oval(k, w, h, [[0, 'rgba(150,130,94,.56)'], [.5, 'rgba(132,118,88,.4)'], [.8, 'rgba(120,110,88,.18)'], [1, 'rgba(120,110,88,0)']]);
    E(k, w * .5, h * .54, w * .3, h * .24, 'rgba(92,76,54,.3)'); E(k, w * .36, h * .44, w * .16, h * .1, 'rgba(92,76,54,.22)', -.1);
    const r = rng(412); for (let i = 0; i < 12; i++) { const a = r() * TAU, d = .3 + r() * .5, x = w * (.5 + Math.cos(a) * d * .38), y = h * (.5 + Math.sin(a) * d * .34), q = 2.5 + r() * 3; E(k, x + 1, y + 1.4, q, q * .55, 'rgba(30,24,18,.4)'); E(k, x, y, q, q * .55, i % 3 ? '#e6dfcd' : '#6c665c', r() * 3); }
    k.strokeStyle = 'rgba(255,255,255,.55)'; k.lineWidth = 2.6; k.lineCap = 'round'; k.beginPath(); k.ellipse(w / 2, h / 2, w * .44, h * .4, 0, Math.PI * 1.1, Math.PI * 1.5); k.stroke(); k.beginPath(); k.ellipse(w / 2, h / 2, w * .46, h * .43, 0, .2, Math.PI * .5); k.stroke();
  });

  /* driftwood: pale, sea-worn sticks */
  const limb = (k, pts, th) => {
    const path = () => { k.beginPath(); k.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) k.lineTo(pts[i][0], pts[i][1]); };
    k.lineCap = 'round'; k.lineJoin = 'round';
    path(); k.strokeStyle = '#75654f'; k.lineWidth = th + 5; k.stroke(); path(); k.strokeStyle = '#c3b49c'; k.lineWidth = th; k.stroke();
    k.save(); k.translate(0, -th * .2); path(); k.strokeStyle = '#ece2d0'; k.lineWidth = th * .34; k.stroke(); k.restore();
    k.save(); k.translate(0, th * .26); path(); k.strokeStyle = 'rgba(92,74,54,.4)'; k.lineWidth = th * .2; k.stroke(); k.restore();
  };
  const knot = (k, x, y, r) => { E(k, x, y, r, r * .62, '#8d7b63'); E(k, x, y, r * .5, r * .3, '#5e4f3d'); };
  const wood = v => mk(260, 110, (k, w, h) => {
    E(k, w / 2, h * .8, w * .44, 12, 'rgba(0,0,0,.26)');
    if (v === 0) { limb(k, [[188, 52], [226, 26]], 13); limb(k, [[24, 76], [110, 62], [188, 52], [240, 58]], 22); knot(k, 96, 64, 8); knot(k, 160, 55, 6); E(k, 24, 76, 7, 9, '#e9dcc4'); E(k, 24, 76, 3.5, 5, '#a58f72'); }
    else if (v === 1) { limb(k, [[40, 40], [130, 62], [224, 78]], 17); limb(k, [[36, 82], [128, 60], [222, 34]], 21); knot(k, 84, 70, 7); knot(k, 180, 46, 6); E(k, 222, 34, 7, 9, '#e9dcc4'); E(k, 222, 34, 3.5, 5, '#a58f72'); }
    else { limb(k, [[84, 44], [56, 22]], 12); limb(k, [[40, 70], [84, 62], [150, 66], [222, 60]], 30); knot(k, 132, 64, 9); k.strokeStyle = 'rgba(100,84,62,.5)'; k.lineWidth = 2; k.beginPath(); k.moveTo(60, 62); k.lineTo(120, 58); k.moveTo(150, 72); k.lineTo(206, 68); k.stroke(); E(k, 222, 60, 9, 13, '#e9dcc4'); E(k, 222, 60, 5, 8, '#b7a183'); E(k, 222, 60, 2, 3.5, '#8a7557'); }
  });
  P.wood = [wood(0), wood(1), wood(2)];
  P.stick = mk(150, 44, (k, w, h) => { limb(k, [[20, h / 2], [w - 22, h / 2]], 24); knot(k, w * .42, h / 2, 6); E(k, w - 20, h / 2, 9, 12, '#e9dcc4'); E(k, w - 20, h / 2, 5, 7.5, '#b7a183'); E(k, w - 20, h / 2, 2, 3.2, '#8a7557'); });

  /* what the harvest goes into: a plain basket (back and front, so things sit inside), and a dip net */
  const BW = 220, BH = 200, rimY = 82, rx = 92, ry = 22;
  P.bkB = mk(BW, BH, (k, w) => {
    k.strokeStyle = '#6f4520'; k.lineWidth = 15; k.lineCap = 'round'; k.beginPath(); k.moveTo(30, rimY); k.bezierCurveTo(30, -22, w - 30, -22, w - 30, rimY); k.stroke();
    k.strokeStyle = '#b07a3d'; k.lineWidth = 8; k.beginPath(); k.moveTo(30, rimY); k.bezierCurveTo(30, -22, w - 30, -22, w - 30, rimY); k.stroke();
    E(k, w / 2, rimY, rx, ry, '#7b4f24'); E(k, w / 2, rimY + 3, rx - 9, ry - 6, '#4a2d14');
  });
  P.bkF = mk(BW, BH, (k, w, h) => {
    const body = () => { k.beginPath(); k.moveTo(w / 2 - rx, rimY); k.bezierCurveTo(w / 2 - rx + 4, 140, w / 2 - 70, 178, w / 2 - 58, 184); k.quadraticCurveTo(w / 2, 198, w / 2 + 58, 184); k.bezierCurveTo(w / 2 + 70, 178, w / 2 + rx - 4, 140, w / 2 + rx, rimY); k.ellipse(w / 2, rimY, rx, ry, 0, 0, Math.PI); k.closePath(); };
    body(); k.fillStyle = lin(k, 18, 0, w - 18, 0, [[0, '#a66f33'], [.3, '#d9a45e'], [.62, '#c78d48'], [1, '#93602a']]); k.fill();
    k.save(); body(); k.clip();
    for (let j = 0; j < 7; j++) { const y = rimY + 20 + j * 15; k.strokeStyle = 'rgba(96,58,22,.55)'; k.lineWidth = 2.5; k.beginPath(); k.moveTo(8, y - 2); k.quadraticCurveTo(w / 2, y + 20, w - 8, y - 2); k.stroke(); k.strokeStyle = 'rgba(255,236,190,.3)'; k.lineWidth = 3; k.beginPath(); k.moveTo(8, y - 9); k.quadraticCurveTo(w / 2, y + 13, w - 8, y - 9); k.stroke(); }
    k.strokeStyle = 'rgba(96,58,22,.4)'; k.lineWidth = 2; for (let i = -5; i <= 5; i++) { k.beginPath(); k.moveTo(w / 2 + i * 18, rimY + 12); k.lineTo(w / 2 + i * 12.5, h); k.stroke(); }
    k.fillStyle = lin(k, 0, rimY, 0, h, [[0, 'rgba(60,30,8,0)'], [1, 'rgba(60,30,8,.34)']]); k.fillRect(0, 0, w, h); k.restore();
    k.lineCap = 'round'; k.strokeStyle = '#6f4520'; k.lineWidth = 14; k.beginPath(); k.ellipse(w / 2, rimY, rx, ry, 0, .03, Math.PI - .03); k.stroke();
    k.strokeStyle = '#c58c49'; k.lineWidth = 6; k.beginPath(); k.ellipse(w / 2, rimY - 2, rx, ry, 0, .08, Math.PI - .08); k.stroke();
  });
  const hoopX = 100, hoopY = 70, hrx = 84, hry = 21;
  const bag = k => { k.beginPath(); k.moveTo(hoopX - hrx, hoopY); k.bezierCurveTo(hoopX - hrx + 6, 150, hoopX - 40, 190, hoopX, 190); k.bezierCurveTo(hoopX + 40, 190, hoopX + hrx - 6, 150, hoopX + hrx, hoopY); k.closePath(); };
  P.ntB = mk(BW, BH, k => {
    k.lineCap = 'round'; k.strokeStyle = '#5a3516'; k.lineWidth = 15; k.beginPath(); k.moveTo(hoopX + hrx - 6, hoopY + 4); k.lineTo(BW - 8, 150); k.stroke(); k.strokeStyle = '#a56c35'; k.lineWidth = 8; k.beginPath(); k.moveTo(hoopX + hrx - 6, hoopY + 3); k.lineTo(BW - 8, 149); k.stroke();
    bag(k); k.fillStyle = 'rgba(28,48,62,.5)'; k.fill();
    k.strokeStyle = '#5a3516'; k.lineWidth = 11; k.beginPath(); k.ellipse(hoopX, hoopY, hrx, hry, 0, Math.PI, TAU); k.stroke(); k.strokeStyle = '#a56c35'; k.lineWidth = 5; k.beginPath(); k.ellipse(hoopX, hoopY - 1, hrx, hry, 0, Math.PI, TAU); k.stroke();
  });
  P.ntF = mk(BW, BH, k => {
    k.save(); bag(k); k.clip(); k.fillStyle = 'rgba(240,234,214,.16)'; k.fillRect(0, 0, BW, BH);
    k.strokeStyle = 'rgba(250,246,230,.9)'; k.lineWidth = 1.8; for (let i = -14; i < 16; i++) { k.beginPath(); k.moveTo(hoopX + i * 16 - 90, 40); k.lineTo(hoopX + i * 16 + 90, 200); k.stroke(); k.beginPath(); k.moveTo(hoopX + i * 16 + 90, 40); k.lineTo(hoopX + i * 16 - 90, 200); k.stroke(); }
    k.restore(); bag(k); k.strokeStyle = 'rgba(250,246,230,.95)'; k.lineWidth = 2.5; k.stroke();
    k.lineCap = 'round'; k.strokeStyle = '#5a3516'; k.lineWidth = 12; k.beginPath(); k.ellipse(hoopX, hoopY, hrx, hry, 0, 0, Math.PI); k.stroke(); k.strokeStyle = '#b97c40'; k.lineWidth = 5.5; k.beginPath(); k.ellipse(hoopX, hoopY - 2, hrx, hry, 0, .08, Math.PI - .08); k.stroke();
  });
  return P;
}

/* ---------- the things in the lanes ---------- */
function drawHv(o) {
  const P = hvSprites(), z = o.z, s = S(z); if (RD.hill && hidden(z) > s * .4) return;
  const x = PX(o.x, z), y = PY(z), a = clamp((ZFAR - z) / 5, 0, 1), mv = !G.reduce, t = G.t, kd = o.kind, since = o.hit ? t - o.t0 : 0;
  if (a <= 0) return;
  if (kd === 'clam') {
    const w = s * .96, h = w * 110 / 240;
    ctx.globalAlpha = a; ctx.drawImage(o.hit ? P.dug : P.show, x - w / 2, y - h / 2, w, h);
    if (!o.hit && mv && !FX.lite && z < 12) {                 // now and then a little squirt of water
      const u = frac(t * .5 + o.ph) / .3;
      if (u < 1) { const up = Math.sin(u * Math.PI) * s * .36; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = Math.max(1.2, s * .028); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - s * .02); ctx.quadraticCurveTo(x + s * .02, y - up * .6, x + s * .05, y - up); ctx.stroke();
        ctx.fillStyle = 'rgba(255,255,255,.92)'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x + s * (.05 + (i - 1) * .07 * u), y - up - s * .03 + i * s * .035 * u, Math.max(1, s * .017), 0, TAU); ctx.fill(); } }
    }
  } else if (kd === 'berry') {
    const w = s * 1.02, h = w * 230 / 280, sw = mv && !o.hit ? Math.sin(t * 1.7 + o.ph * 6) * w * .008 : 0, sq = o.hit && since < .3 && mv ? 1 - Math.sin(since / .3 * Math.PI) * .07 : 1;
    ctx.globalAlpha = a; ctx.drawImage(o.hit ? P.bush0 : P.bush1, x - w / 2 + sw, y - h * .94 * sq, w, h * sq);
  } else if (kd === 'smelt') {
    const w = s * 1.0, h = w * 120 / 260;
    if (o.hit) { if (since > .7) { o.dead = true; return; } const k = 1 + since * 1.3; ctx.globalAlpha = a * (1 - since / .7); ctx.drawImage(P.ring, x - w * k / 2, y - h * k / 2, w * k, h * k); ctx.globalAlpha = 1; return; }
    ctx.globalAlpha = a; ctx.drawImage(P.school, x - w / 2, y - h / 2, w, h);
    const n = z > 13 ? 0 : FX.lite || z > 9 ? 4 : 6;      // far schools: just the ripple, then a few fish
    for (let i = 0; i < n; i++) {
      const h1 = hash(i * 7.3 + o.ph * 31), h2 = hash(i * 3.9 + o.ph * 17), dir = (i + (mv ? Math.floor(t * .35 + h1 * 3) : 0)) % 2;
      const fw = s * (.27 + h2 * .09), fh = fw * 40 / 110 * .82;
      const fx = x + ((i + .5) / n - .5) * w * .56 + (mv ? Math.sin(t * (1.6 + h1 * 1.8) + i * 2.1) * w * .09 : 0), fy = y + (h2 - .5) * h * .5 + (mv ? Math.cos(t * (1.3 + h2) + i) * h * .06 : 0);
      ctx.globalAlpha = a * (mv ? .5 + .5 * Math.abs(Math.sin(t * (3.2 + h1 * 2.5) + i * 1.7)) : .9);
      ctx.drawImage(dir ? P.fishR : P.fishL, fx - fw / 2, fy - fh / 2, fw, fh);
    }
  } else if (kd === 'crab') {
    const w = s * .9, h = w * 100 / 220;
    if (o.hit) { if (since > .7) { o.dead = true; return; } const k = 1 + since * 1.3, rw = s * .8, rh = rw * .45; ctx.globalAlpha = a * (1 - since / .7); ctx.drawImage(P.ring, x - rw * k / 2, y - rh * k / 2, rw * k, rh * k); ctx.globalAlpha = 1; return; }
    ctx.globalAlpha = a; ctx.drawImage(P.wake, x - w / 2, y - h / 2, w, h);
    const bw = s * .37, bh = bw * 200 / 120, bob = mv ? Math.sin(t * 2.1 + o.ph * 6) * s * .022 : 0, rot = mv ? Math.sin(t * 1.3 + o.ph * 9) * .13 : .07;
    ctx.save(); ctx.translate(x, y + bh * .1 + bob); ctx.rotate(rot); ctx.drawImage(P.buoy, -bw / 2, -bh, bw, bh); ctx.restore();
  } else if (kd === 'oyster') {
    const w = s * 1.04, h = w * 120 / 260;
    if (o.hit) { if (since > .4) { o.dead = true; return; } ctx.globalAlpha = a * (1 - since / .4); ctx.drawImage(P.shoal, x - w / 2, y - h / 2, w, h); ctx.globalAlpha = 1; return; }      // the shallow patch slips away behind
    ctx.globalAlpha = a; ctx.drawImage(P.shoal, x - w / 2, y - h / 2, w, h);
    const cw = s * .7, ch = cw * 110 / 200; ctx.drawImage(P.oy[o.v], x - cw / 2, y - ch * .66, cw, ch);
  } else {
    if (o.hit) { o.dead = true; return; }
    const w = s * .9, h = w * 110 / 260;
    ctx.globalAlpha = a; ctx.drawImage(P.wood[o.v], x - w / 2, y - h * .78, w, h);
  }
  ctx.globalAlpha = 1;
}

/* ---------- the moment itself ---------- */
function startHarvest(st) {
  const r = R, kind = Harvest.T[st.kind] ? st.kind : 'wood', big = (st.g || 12) >= 17, crab = kind === 'crab', oy = kind === 'oyster';
  hvSprites();
  r.hv = { st, kind, n: 0, shown: 0, got: 0, total: 0, t: 0, alive: 0, pass: 0, endT: 0, fly: [], bump: -9, fin: -9, out: -1, val: crab ? (big ? 6 : 4) : oy ? (big ? 2 : 1) : big ? 3 : 2, lead: oy && !big ? 1 : 0, count: crab ? (big ? 5 : 4) : oy ? (big ? 15 : 12) : big ? 10 : 8, hauls: [] };
  promptEl.className = ''; r.state = 'harvest'; pills(); hvWave(r.hv, r.hv.count, 6.2);
  once('hv' + kind, Harvest.T[kind].tip, 5);
}
/* one wave: each thing a lane over from the one before, or straight on; never a jump across the whole trail (berries grow on both sides, so there the traveller crosses) */
function hvWave(h, n, z0) {
  const kd = h.kind, gap = kd === 'crab' ? (fast() ? 5 : 4.4) : kd === 'oyster' ? (fast() ? 1.4 : 1.2) : fast() ? 2.7 : 2.2; let lane = clamp(Math.round(G.lane), -1, 1), z = z0;
  const side = () => { const o = [-1, 0, 1].filter(l => Math.abs(l - lane) === 1); lane = o[Math.floor(Math.random() * o.length)]; };
  for (let j = 0; j < n; j++) {
    let x;
    if (kd === 'oyster') { if (j && j % 3 === 0) { z += gap * 1.4; if (Math.random() < .85) side(); } x = lane; }      // oysters lie three together; the next three are a lane over
    else if (h.kind === 'berry') { lane = !lane ? (Math.random() < .5 ? -1 : 1) : j && Math.random() < .42 ? -lane : lane; x = lane * 1.42; }
    else { if (j === 0 ? lane === 0 && Math.random() < .5 : Math.random() < .72) { const o = [-1, 0, 1].filter(l => Math.abs(l - lane) === 1); lane = o[Math.floor(Math.random() * o.length)]; } x = lane; }
    G.objs.push({ k: 'hv', kind: h.kind, x, lx: lane, z, ph: Math.random(), v: Math.floor(Math.random() * 3), lead: kd === 'oyster' && j % 3 === 0, draw: drawHv });
    z += gap;
  }
  h.alive += n; h.total += n; h.pass++;
}
function hvPick(o) {
  const r = R, h = r && r.hv; if (!h || o.hit || o.gone) return;
  const T = Harvest.T[h.kind], P = hvSprites(), s = S(o.z), x = clamp(PX(o.x, o.z), 16, G.W - 16), y = PY(o.z), mv = !G.reduce;
  o.hit = true; o.t0 = G.t; h.alive--; h.got++; h.n += T.per; r.sparks += h.val + (o.lead ? h.lead || 0 : 0);
  (r.harv || (r.harv = {}))[h.kind] = (r.harv[h.kind] || 0) + T.per;
  const hv = save.shop.hv && typeof save.shop.hv === 'object' ? save.shop.hv : (save.shop.hv = {}); hv[h.kind] = (Math.floor(+hv[h.kind]) || 0) + T.per;      // lifetime tally (nothing reads it yet)
  Snd.play(h.kind === 'smelt' || h.kind === 'crab' ? 'splash' : 'tap'); Snd.play('spark'); vib(15);
  if (!mv) { h.shown = h.n; h.bump = G.t; setSparks(); return; }
  if (h.kind === 'crab') {                                 // the pot comes up beside the canoe (drawn by hvHaul), then goes to the counter
    const busy = h.hauls.length ? h.hauls[h.hauls.length - 1].side : 0, ln = Math.round(G.lane);
    h.hauls.push({ t0: G.t, n: 1 + Math.floor(Math.random() * 2.6), side: busy ? -busy : ln > 0 ? -1 : ln < 0 ? 1 : h.got % 2 ? 1 : -1, wet: 0 });
    if (G.parts.length < 100) for (let i = 0; i < 8; i++) { const an = -Math.PI * (.15 + Math.random() * .7), v = s * (1 + Math.random() * 1.6); G.parts.push({ x: x + (Math.random() - .5) * s * .3, y: y - s * .1, vx: Math.cos(an) * v, vy: Math.sin(an) * v, g: s * 6, life: .45 + Math.random() * .25, max: .7, size: Math.max(2, s * (.03 + Math.random() * .03)), col: '#ffffff' }); }
    setSparks(); return;
  }
  const sp = h.kind === 'clam' ? P.clam : h.kind === 'berry' ? P.berry : h.kind === 'smelt' ? P.fishL : h.kind === 'oyster' ? P.oy1 : P.wood[o.v];
  const w = s * (h.kind === 'clam' ? .4 : h.kind === 'berry' ? .2 : h.kind === 'smelt' ? .42 : h.kind === 'oyster' ? .34 : .8), y0 = y - s * (h.kind === 'berry' ? .45 : .12);
  for (let j = 0; j < T.per; j++) h.fly.push({ sp, x: x + (j - (T.per - 1) / 2) * s * .2, y: y0 - (j % 2) * s * .1, t0: G.t + j * .09, dur: .55 + Math.min(.25, (o.z - ZP) * .02), w, ar: sp.height / sp.width, spin: (Math.random() - .5) * 5, add: 1 });
  if (G.parts.length < 100) {
    const col = h.kind === 'clam' ? '#e6d2ac' : h.kind === 'smelt' ? '#ffffff' : h.kind === 'oyster' ? '#eef4f6' : h.kind === 'berry' ? '#4c9a4e' : '#e9dcc4', np = h.kind === 'smelt' ? 9 : 6;
    for (let i = 0; i < np; i++) { const an = -Math.PI * (.15 + Math.random() * .7), v = s * (1 + Math.random() * 1.6); G.parts.push({ x: x + (Math.random() - .5) * s * .3, y: y0, vx: Math.cos(an) * v, vy: Math.sin(an) * v, g: s * 6, life: .45 + Math.random() * .25, max: .7, size: Math.max(2, s * (.03 + Math.random() * .03)), col }); }
  }
  setSparks();
}
/* a tap on a thing picks it, wherever the traveller is (main.js asks before it steers) */
function harvestTap(x, y) {
  const r = R, h = r && r.hv; if (!h || r.state !== 'harvest' || h.endT > 0 || G.paused) return false;
  let best = null, bd = 1e9;
  for (const o of G.objs) {
    if (o.k !== 'hv' || o.hit || o.gone || o.z > 13 || o.z < ZP - .3) continue; const s = S(o.z); if (RD.hill && hidden(o.z) > s * .4) continue;
    const cx = PX(o.x, o.z), cy = PY(o.z) - (o.kind === 'berry' ? s * .4 : o.kind === 'crab' ? s * .22 : s * .05), rad = Math.max(34, s * (o.kind === 'berry' ? .62 : .56)), d = Math.hypot(x - cx, (y - cy) * 1.15);
    if (d < rad && d < bd) { bd = d; best = o; }
  }
  if (!best) return false;
  G.lane = clamp(Math.round(best.lx), -1, 1); hvPick(best); return true;
}
function updateHarvest(dt) {
  const r = R, h = r.hv; if (!h) { r.state = 'cruise'; r.wait = .3; return; }
  h.t += dt; G.vT = (fast() ? 2.9 : 2.2) * (h.hauls.length ? (fast() ? .55 : .4) : 1);      // the canoe eases up while a pot comes aboard
  for (const o of G.objs) {
    if (o.k !== 'hv' || o.hit || o.gone) continue;
    if (o.z < ZP + (o.kind === 'berry' ? 1.1 : o.kind === 'oyster' ? .8 : .35) && o.z > ZP - .35 && (Math.abs(o.lx - G.px) < .6 || (G.lane === o.lx && Math.abs(o.lx - G.px) < .85))) hvPick(o);
    else if (o.z <= ZP - .35) { o.gone = true; h.alive--; }
  }
  if (h.endT > 0) { if ((h.endT -= dt) <= 0) { h.out = G.t; r.si++; r.state = 'cruise'; r.wait = .5; } return; }
  for (let i = h.hauls.length - 1; i >= 0; i--) { const a = h.hauls[i]; if (G.t - a.t0 < 1.05) continue; h.hauls.splice(i, 1); h.fly.push({ sp: hvSprites().pot[a.n], x: a.cx || G.W / 2, y: a.cy || G.H * .6, t0: G.t, dur: .5, w: a.w || 60, ar: 190 / 260, spin: 0, add: 1 }); }      // up and aboard: on to the counter
  if (h.alive > 0 || h.hauls.length || (h.kind === 'crab' && h.fly.some(f => !f.done && G.t - f.t0 < f.dur))) return;
  if (!h.got && h.pass < 2) { tip('Tap them, or steer to them', 5); hvWave(h, h.kind === 'crab' ? 3 : h.kind === 'oyster' ? 6 : 5, 8.5); return; }      // none yet: a few more come by; nothing is lost
  h.endT = h.got ? 1.25 : .5; h.fin = G.t;
  if (h.got) { if (h.got * 2 >= h.total) { r.sparks += 2; setSparks(); } G.cheer = 1; Snd.play('combo'); persist(); }
}

/* ---------- on screen while it happens: what you have so far, and the things on their way to it ---------- */
function hvTop() { const key = G.W + 'x' + G.H + (document.documentElement.classList.contains('big') ? 'b' : ''); if (HV.key !== key) { HV.key = key; const el = $('#hud .top'); let b = 0; try { b = el ? el.getBoundingClientRect().bottom : 0; } catch (e) { } HV.top = b > 0 && b < G.H * .4 ? b : 60; } return HV.top; }
function hvHold(k, h, cx, cy, ic) {                        // the basket, net or woodpile, with what is in it
  const P = hvSprites(), n = h.shown, kd = h.kind, w = ic, hh = ic * 200 / 220, x = cx - w / 2, y = cy - hh * .5;
  if (kd === 'wood') {
    const sw = ic * .78, sh = sw * 44 / 150, slots = [[-.13, 0], [.13, 0], [0, -1], [-.16, -2], [.12, -2], [0, -3]], m = Math.min(6, n), y0 = cy + ic * .22;
    if (!m) { k.globalAlpha = .45; k.drawImage(P.stick, cx - sw / 2, y0 - sh / 2, sw, sh); k.globalAlpha = 1; return; }
    for (let i = 0; i < m; i++) k.drawImage(P.stick, cx + slots[i][0] * sw - sw / 2, y0 + slots[i][1] * sh * .66 - sh / 2, sw, sh);
    return;
  }
  if (kd === 'crab') { const pw = ic * .96, ph = pw * 190 / 260; if (!n) k.globalAlpha = .6; k.drawImage(P.pot[n ? 3 : 0], cx - pw / 2, cy - ph * .52, pw, ph); k.globalAlpha = 1; return; }
  k.drawImage(kd === 'smelt' ? P.ntB : P.bkB, x, y, w, hh);
  if (kd === 'clam') { const cw = ic * .34, ch = cw * 116 / 140, sl = [[-.2, .02], [.2, .03], [0, -.06], [-.1, -.15], [.12, -.16]]; for (let i = 0; i < Math.min(5, n); i++) k.drawImage(P.clam, cx + sl[i][0] * ic - cw / 2, cy + sl[i][1] * ic - ch * .75, cw, ch); }
  else if (kd === 'oyster') { const ow = ic * .4, oh = ow * 74 / 110, sl = [[-.2, -.02, -.3], [.19, 0, .5], [0, -.08, 0], [-.12, -.17, .4], [.13, -.18, -.5], [0, -.25, .1]]; for (let i = 0; i < Math.min(6, n); i++) { k.save(); k.translate(cx + sl[i][0] * ic, cy + sl[i][1] * ic); k.rotate(sl[i][2]); k.drawImage(P.oy1, -ow / 2, -oh / 2, ow, oh); k.restore(); } }
  else if (kd === 'berry') { const bw = ic * .15, m = Math.min(22, n); for (let i = 0; i < m; i++) { const row = i < 8 ? 0 : i < 15 ? 1 : i < 20 ? 2 : 3, cnt = [8, 7, 5, 2][row], j = i - [0, 8, 15, 20][row]; k.drawImage(P.berry, cx + (j - (cnt - 1) / 2) * bw * .78 - bw / 2, cy - ic * (.11 + row * .075) - bw / 2, bw, bw); } }
  else { const fw = ic * .36, fh = fw * 40 / 110, m = Math.min(6, Math.ceil(n / 3)); for (let i = 0; i < m; i++) { k.save(); k.translate(cx - ic * .045 + (i % 3 - 1) * ic * .13, cy + ic * (i > 2 ? .1 : -.02)); k.rotate(-1.2 + (i % 3 - 1) * .35 + (i > 2 ? .5 : 0)); k.drawImage(P.fishL, -fw / 2, -fh / 2, fw, fh); k.restore(); } }
  k.drawImage(kd === 'smelt' ? P.ntF : P.bkF, x, y, w, hh);
}
/* the counter is drawn to its own small canvas and redrawn only when the number changes */
function hvPill(h, ic, done) {
  const T = Harvest.T[h.kind]; let fs = Math.round(ic * .32); const txt = !h.shown && !done ? T.verb : h.shown + ' ' + (h.shown === 1 ? T.one : T.many) + (done ? '!' : ''), key = h.kind + '|' + txt + '|' + ic + '|' + G.dpr + '|' + G.W;
  if (HV.pk === key && HV.pill) return HV.pill;
  const d = Math.min(G.dpr || 1, 2), maxW = G.W - 28; let font = '800 ' + fs + 'px ' + FONT; ctx.font = font;
  const wide = Math.max(ctx.measureText(T.verb).width, ctx.measureText('88 ' + T.many + '!').width), room = maxW - ic * 1.02;      // sized for the longest line this harvest shows, so the words do not change size as the count goes up
  if (wide + fs * 1.5 > room) { fs = Math.max(12, Math.floor(fs * room / (wide + fs * 1.5))); font = '800 ' + fs + 'px ' + FONT; ctx.font = font; }
  const pw = Math.min(maxW, ic * 1.02 + ctx.measureText(txt).width + fs * 1.5), ph = ic * .66, cw = pw + 12, chh = ic * 1.1 + 8;
  const c = HV.pill && HV.pill.c || mkc(8, 8), k = c.getContext('2d'); c.width = Math.ceil(cw * d); c.height = Math.ceil(chh * d); k.setTransform(d, 0, 0, d, 0, 0); k.translate(cw / 2, chh / 2);
  hvRR(k, -pw / 2, -ph / 2 + 3, pw, ph, ph / 2); k.fillStyle = 'rgba(20,30,45,.28)'; k.fill();
  hvRR(k, -pw / 2, -ph / 2, pw, ph, ph / 2); k.fillStyle = done ? '#eaf6dc' : '#f8efdc'; k.fill(); k.lineWidth = 3; k.strokeStyle = '#ffffff'; k.stroke();
  k.font = font; k.fillStyle = done ? '#1d6537' : '#2a170c'; k.textAlign = 'left'; k.textBaseline = 'middle'; const ix = -pw / 2 + ic * .5; k.fillText(txt, ix + ic * .56, 1);
  hvHold(k, h, ix, 0, ic);
  HV.pk = key; return HV.pill = { c, w: cw, h: chh, ix };
}
/* a crab pot coming up out of the water beside the canoe, on its line */
function hvHaul(h, al) {
  const P = hvSprites(), t = G.t, sC = S(ZP), px = PX(G.px, ZP), wy = PY(ZP) + sC * .12, pw = Math.min(sC * .8, G.W * .3), ph = pw * 190 / 260, lite = !!FX.lite;
  for (let i = h.hauls.length - 1; i >= 0; i--) {
    const a = h.hauls[i], u = t - a.t0, sp = P.pot[a.n]; let cx = clamp(px + a.side * sC * .98, pw / 2 + 4, G.W - pw / 2 - 4);
    if (Math.abs(cx - px) < sC * .55) { a.side = -a.side; cx = clamp(px + a.side * sC * .98, pw / 2 + 4, G.W - pw / 2 - 4); }      // no room on that side of the canoe: it comes up on the other
    a.cx = cx; a.cy = wy - ph * .62; a.w = pw; if (u >= 1.05) continue;
    const q = clamp(u / .68, 0, 1), e = 1 - (1 - q) * (1 - q) * (1 - q), lift = e * ph * 1.12 + (u > .68 ? Math.sin((u - .68) / .37 * Math.PI) * ph * .05 : 0), vis = Math.min(1, lift / ph), top = wy - lift;
    if (!a.wet && q > .12) { a.wet = 1; Snd.play('splash'); }
    ctx.globalAlpha = al; ctx.lineCap = 'round'; ctx.strokeStyle = '#6b5a40'; ctx.lineWidth = Math.max(2.5, sC * .034); ctx.beginPath(); ctx.moveTo(cx, top + ph * .04); ctx.lineTo(px + a.side * sC * .16, PY(ZP) - sC * .5); ctx.stroke(); ctx.strokeStyle = '#eadfc2'; ctx.lineWidth = Math.max(1.2, sC * .017); ctx.stroke();
    if (vis > .02) ctx.drawImage(sp, 0, 0, sp.width, sp.height * vis, cx - pw / 2, top, pw, ph * vis);
    if (!lite && u < .95) { ctx.fillStyle = 'rgba(255,255,255,.85)'; const dw = Math.max(1.5, sC * .016); for (let j = 0; j < 4; j++) { const f = frac(u * 2.2 + j * .29), dx = cx + (j - 1.5) * pw * .2, y0 = top + ph * Math.min(vis, .95); if (y0 + f * (wy - y0) < wy - 2 && vis >= 1) ctx.fillRect(dx, y0 + f * (wy - y0), dw, dw * 2.4); } }
    const rk = 1 + u * .7, rw = pw * 1.05 * rk, rh = rw * .4; ctx.globalAlpha = al * clamp(1.15 - u, 0, 1); ctx.drawImage(P.ring, cx - rw / 2, wy - rh / 2, rw, rh);
  }
  ctx.globalAlpha = 1;
}
function drawHarvest() {
  const r = R, h = r && r.hv; if (!h) return;
  const t = G.t, W = G.W, mv = !G.reduce, big = document.documentElement.classList.contains('big');
  let al = clamp(h.t * 4, 0, 1); if (h.out >= 0) { al = 1 - (t - h.out) / .45; if (al <= 0) { r.hv = null; return; } }
  const ic = Math.round(clamp(Math.min(W, G.H) * .21, 62, 96) * (big ? 1.12 : 1)), cy = hvTop() + 8 + ic * .5;
  const done = h.fin > 0 && h.got > 0, bu = t - h.bump, fi = t - h.fin;
  if (done && !h.cheered) { h.cheered = true; h.shown = h.n; h.fly.length = 0; burst(W / 2, cy, mv ? 14 : 4, true); }
  if (h.hauls.length) hvHaul(h, al);
  const p = hvPill(h, ic, done);
  const sc = mv ? 1 + (bu < .25 ? .07 * Math.sin(bu / .25 * Math.PI) : 0) + (done && fi < .5 ? .12 * Math.sin(fi / .5 * Math.PI) : 0) : 1;
  ctx.globalAlpha = al; ctx.drawImage(p.c, W / 2 - p.w * sc / 2, cy - p.h * sc / 2, p.w * sc, p.h * sc);
  /* things flying to it */
  if (h.fly.length) {
    const tx = W / 2 + p.ix * sc, ty = cy - ic * .1; let live = 0;
    for (const f of h.fly) {
      if (f.done) continue; const u = (t - f.t0) / f.dur; if (u < 0) { live++; continue; }
      if (u >= 1) { f.done = true; h.shown = Math.min(h.n, h.shown + f.add); h.bump = t; continue; }
      live++; const e = u * u * (3 - 2 * u), x = f.x + (tx - f.x) * e, y = f.y + (ty - f.y) * e - Math.sin(u * Math.PI) * G.H * .07, w = f.w + (ic * .3 - f.w) * e, hh = w * f.ar;
      ctx.save(); ctx.translate(x, y); ctx.rotate(f.spin * u); ctx.drawImage(f.sp, -w / 2, -hh / 2, w, hh); ctx.restore();
    }
    if (!live) h.fly.length = 0;
  } else if (h.shown < h.n && (h.endT > 0 || h.out >= 0)) h.shown = h.n;
  ctx.globalAlpha = 1;
}
(G.hooks || (G.hooks = [])).push(drawHarvest);

