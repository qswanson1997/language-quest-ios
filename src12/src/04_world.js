/* ===== Language Quest — the world: skies, places, drawing. Scenery art lives in wart.js ===== */
/* ---------- skies ----------
   k: shadow length, sa: shadow strength, rim: how strongly the sun lights one side, warm: colour of that light, cs: cloud underside, wind */
const SKY = {
  day: { top: '#2a78cc', bot: '#c4e6f6', sun: [.74, .26, '#fff7d6'], cl: 'rgba(255,255,255,.92)', cn: 6, hf: '#86a9bd', hn: '#3c6b5c', fog: '#cfe7f3', w: ['#c9e6f2', '#3c8fb8', '#1b5f8c'], tint: ['#ffffff', 0], glit: 'rgba(255,255,255,.5)', cs: '#b4cde2', k: .24, sa: .3, rim: .1, warm: '#fff4d0', wind: .7 },
  gold: { top: '#3f78b8', mid: '#f3c98f', bot: '#ffe2ae', sun: [.3, .7, '#fff3c4'], cl: 'rgba(255,236,204,.92)', cn: 5, hf: '#9a93a8', hn: '#3f5a50', fog: '#ffe2b6', w: ['#ffe3b4', '#5d93ad', '#215a80'], tint: ['#ffb060', .14], glit: 'rgba(255,236,170,.7)', cs: '#dfa27a', k: .6, sa: .3, rim: .24, warm: '#ffc468', wind: .5 },
  sunset: { top: '#262c66', mid: '#c2507c', bot: '#ffa35e', sun: [.5, .9, '#ffe79a'], cl: 'rgba(255,176,150,.85)', cn: 5, hf: '#6c4f88', hn: '#2a2c4a', fog: '#ffb184', w: ['#ffb987', '#8a5488', '#2a2f5e'], tint: ['#7a3a70', .26], glit: 'rgba(255,214,140,.75)', cs: '#8a4a7c', k: .8, sa: .3, rim: .3, warm: '#ff9a5a', wind: .5 },
  dawn: { top: '#4670ad', mid: '#f0aeb6', bot: '#ffd9c6', sun: [.22, .84, '#fff3e0'], cl: 'rgba(255,228,228,.9)', cn: 5, hf: '#8d96ba', hn: '#44606a', fog: '#ffe3d8', w: ['#ffdccd', '#7393b6', '#335b85'], tint: ['#ff9aa0', .12], glit: 'rgba(255,240,225,.7)', cs: '#c68aa2', k: .7, sa: .24, rim: .2, warm: '#ffc2a8', wind: .4 },
  overcast: { top: '#77858f', bot: '#d6dcdf', sun: null, cl: 'rgba(238,241,243,.75)', cn: 9, hf: '#93a0a8', hn: '#48605c', fog: '#d6dcdf', w: ['#d2dade', '#748d99', '#415c6c'], tint: ['#8090a0', .16], glit: 'rgba(255,255,255,.3)', cs: '#98a3ab', k: .12, sa: .2, rim: 0, wind: 1 },
  mist: { top: '#9db3bf', bot: '#edf2f3', sun: [.62, .46, 'rgba(255,255,255,.95)'], cl: 'rgba(255,255,255,.6)', cn: 4, hf: '#b9c7cd', hn: '#728e89', fog: '#edf2f3', w: ['#e6eef0', '#8eabb8', '#55788a'], tint: ['#dfe9ee', .26], glit: 'rgba(255,255,255,.45)', mist: 1, cs: '#cdd8dc', k: .12, sa: .13, rim: .05, warm: '#ffffff', wind: .3 },
  rain: { top: '#5a6a77', bot: '#bcc7cc', sun: null, cl: 'rgba(200,208,214,.7)', cn: 10, hf: '#7f8e98', hn: '#3e5852', fog: '#bcc7cc', w: ['#bcc7cc', '#62808f', '#37515f'], tint: ['#607080', .22], glit: 'rgba(255,255,255,.25)', rain: 1, cs: '#84919c', k: .1, sa: .2, rim: 0, wind: 1.3 },
  storm: { top: '#28323d', bot: '#8a969d', sun: null, cl: 'rgba(120,132,142,.8)', cn: 12, hf: '#56646f', hn: '#2b3d3c', fog: '#8a969d', w: ['#8f9ba2', '#4a6370', '#243844'], tint: ['#2c3a4a', .34], glit: 'rgba(255,255,255,.2)', rain: 2, cs: '#414d59', k: .1, sa: .22, rim: 0, wind: 2.6 },
  dusk: { top: '#141b45', mid: '#6a4a86', bot: '#f08f6c', sun: [.7, .97, '#ffd9a0'], cl: 'rgba(214,146,154,.65)', cn: 4, hf: '#4a4474', hn: '#1e2540', fog: '#e8997c', w: ['#f0a184', '#5d4a80', '#1e2550'], tint: ['#3a2f70', .36], glit: 'rgba(255,200,150,.6)', stars: 1, cs: '#5a3f78', k: .45, sa: .2, rim: .2, warm: '#ff9a70', wind: .4 }
};
/* dp: little things lying on the path, dg: beside it */
const LAND = {
  beach: { far: '#eadfbf', near: '#d5c08d', path: '#cdb686', dash: '#b89f70', dp: ['d_ripple', 'd_shell', 'd_foot', 'd_peb'], dg: ['d_dry', 'd_shell', 'd_kelp', 'd_ripple'] },
  forest: { far: '#6f9a62', near: '#2f6038', path: '#8b6b49', dash: '#5f4a30', dp: ['d_need', 'd_peb', 'd_need'], dg: ['d_tuft', 'd_need', 'd_tuft'] },
  meadow: { far: '#a3c676', near: '#5c9a48', path: '#ad8f61', dash: '#8a7046', dp: ['d_peb'], dg: ['d_tuft', 'd_flow', 'd_tuft'] },
  hill: { far: '#93b676', near: '#4c8046', path: '#9c7c54', dash: '#7d6240', dp: ['d_peb', 'd_need'], dg: ['d_tuft', 'd_flow', 'd_tuft'] }
};
/* ---------- what makes each trail its own place ----------
   tab: [sprite, how common, nearest x, farthest x, side (-1 left, 1 right, 0 both), lift]   rows: [sprite, spacing, x, side]
   bank: water trails with a shore at this x.  bay: a strip of bay at the horizon.  sea2: water on the right too (beach).  xr: keep loose things inside this x on the right. */
const BASE = {
  bay: [['eelgrass', 3], ['piling', .6], ['wrock', .5], ['brant', .9]],
  river: [['hemlock', 4], ['spruce', 2], ['cedar', 2], ['alder', 2], ['bush', 2, 2.4, 4], ['fern', 2, 2.4, 3.6], ['rock', 1, 2.3, 2.8]],
  beach: [['beachgrass', 5], ['log', 2], ['pine', 1.2, 3.2, 7, 1], ['rock', .6]],
  forest: [['hemlock', 5], ['spruce', 3], ['cedar', 3], ['fern', 4], ['bush', 2], ['stump', .6], ['alder', 1]],
  meadow: [['mgrass', 5], ['lupine', 3], ['alder', 1.2, 3, 7], ['hemlock', 1, 3.6, 8], ['bush', 1]],
  hill: [['mgrass', 4], ['hemlock', 2, 2.8, 8], ['spruce', 1, 3, 8], ['stump', 1], ['fern', 2], ['rock', .6], ['lupine', 1]]
};
const LOOK = {
  0: { tab: [['eelgrass', 2.5], ['piling', 1.6], ['pilingGull', .5], ['wrock', .4], ['brant', .8], ['sandbar', .6]], bg: 'spit' },
  1: { tab: [['sandbar', 3], ['sandbarGull', 1.2], ['eelgrass', 2.2], ['heron', .4], ['brant', 1], ['wrock', .3], ['sandbarSeal', .7]], dens: .8 },
  2: { tab: [['beachgrass', 5], ['log', 2], ['pine', 1.2, 3.2, 5.2, 1], ['dune', 1.5, 3.3, 4.8, 1], ['gull', .6]], sea2: 6.4 },
  3: { tab: [['eelgrass', 8], ['brant', 2.4], ['heron', .5], ['piling', .3], ['sandbar', .5], ['sandbarSeal', .5]], dens: .7 },
  4: { tab: [['shellbar', 5], ['eelgrass', 1.4], ['wrock', .5], ['brant', .5], ['sandbarGull', .5], ['piling', .4]], dens: .8 },
  5: { tab: [['dune', 3, 3.3, 7, 1], ['beachgrass', 6], ['log', 1.5], ['plover', 1.5], ['gull', .5]] },
  6: { tab: [['log', 3, 2, 3], ['driftpile', 1, 2.6, 3.2], ['beachgrass', 2, 1.95, 3.2], ['rock', .4, 2, 3]], sea2: 4.4, wash: 1, seaX: -4.4, dens: .75, squall: 1 },
  7: { tab: [['driftpile', 2], ['log', 2.5], ['dune', 2, 3.3, 7, 1], ['beachgrass', 4], ['gull', .8]], eagles: 1 },
  8: { tab: [['fallen', 2, 3, 3.5, 1], ['log', 1.5], ['driftpile', 1, 2.3, 3.2], ['stump', .6, 2, 3], ['spruce', 2.2, 5.8, 8.5, 1, 1.3], ['hemlock', 1, 5.8, 8.5, 1, 1.3]], rows: [['bluff', 1.7, 5.0, 1]], xr: 3.2, bg: 'bluff' },
  9: { bank: 2.75, marsh: 1, tab: [['sedge', 6, 2.9, 6], ['log', .8, 2.95, 4], ['alder', 1.3, 4, 8], ['spruce', 1.5, 4.5, 8], ['bush', 1, 3.3, 6], ['heron', .35], ['eelgrass', 1.2], ['piling', .4], ['cattail', 3.2, 2.85, 4.4], ['cattailW', 2.4, 2.1, 2.6]], dens: .4, gap: .34 },
  10: { tab: [['cedar', 4], ['spruce', 1.6, 3.2, 8], ['hemlock', 1.2, 3.2, 8], ['alder', 2, 2.7, 5], ['fern', 3.2, 2.45, 4], ['salal', 1.5, 2.45, 4.5], ['rock', 1, 2.35, 2.8], ['mosslog', .6, 2.9, 4.4], ['skunkcab', 1.2, 2.4, 3.8], ['huckE', 1.4]], dens: .34 },
  11: { tab: [['spruce', 4], ['pine', 2, 2.5, 7], ['hemlock', 2], ['salal', 3.4], ['fern', 3], ['snag', .6], ['stump', .5], ['huckE', 1.6], ['huckR', 1]], dens: .36 },
  12: { tab: [['hemlock', 3, 2.8, 8], ['spruce', 2, 2.8, 8], ['stump', 2], ['fern', 3], ['mgrass', 3], ['snag', .6], ['salal', 1.5], ['huckR', 1.4]], bg: 'ridges', squall: 1 },
  13: { bank: 2.5, tab: [['spruce', 4, 2.9, 8], ['hemlock', 3, 2.9, 8], ['snag', .9, 2.9, 7], ['alder', 1.5, 2.9, 7], ['sedge', 2.4, 2.65, 3.4], ['log', 1, 2.7, 3.6], ['bush', 1.2, 2.8, 5], ['heron', .3], ['wrock', .3], ['cattail', 2, 2.6, 3.6], ['cattailW', 1.6, 1.95, 2.35]], dens: .36, gap: .26 },
  14: { tab: [['alder', 3.2], ['cedar', 2], ['spruce', 2], ['fern', 3], ['bush', 2], ['mosslog', .7], ['bramble', .5], ['skunkcab', 1.2, 2.4, 3.8]], bay: 1, dens: .36 },
  15: { tab: [['spruce', 4], ['hemlock', 3], ['fern', 4], ['salal', 2], ['deer', .3], ['stump', .5], ['mosslog', .5], ['huckR', 1.4], ['huckE', 1]], dens: .36 },
  16: { tab: [['spruce', 3], ['hemlock', 2], ['cedar', 1.5], ['pine', 1, 2.8, 6], ['log', 1.2, 2.4, 3.2], ['sedge', 2, 2.4, 3.4], ['cattail', 1.4, 2.4, 3.4], ['bush', 1.5, 2.5, 5], ['rock', .8, 2.35, 2.8]], dens: .36 },
  17: { tab: [['bigcedar', 2.6], ['cedar', 3], ['hemlock', 2], ['fern', 5], ['mosslog', 1], ['salal', 1.5], ['skunkcab', 1.6, 2.4, 3.8], ['huckR', 1.2]], dens: .38, canopy: 1 },
  18: { tab: [['spruce', 3], ['alder', 2.5], ['stump', 1.2], ['fern', 3], ['salal', 2], ['lupine', .6], ['hemlock', 1.5], ['huckE', 1.2], ['bramble', .6]], bay: 1, dens: .36 },
  19: { tab: [['mgrass', 5], ['flowers', 1.5], ['alder', 1.2, 3, 7], ['spruce', 1.2, 4, 8], ['pine', .8], ['bush', 1], ['deer', .25]], rows: [['fence', 1.4, 2.15, -1]], bay: 1 },
  20: { tab: [['mgrass', 5], ['bramble', 1.4, 2.6, 5], ['alder', 1.5, 3.4, 7], ['spruce', 1.5, 4, 8], ['bush', 1.5, 2.7, 5], ['flowers', 1]], rows: [['fence', 1.4, 2.3, -1], ['pole', 7, 3.1, 1]], hawk: 1 },
  21: { tab: [['piling', 2.5], ['pilingGull', 1], ['buoy', 2.2], ['boat', 1.3], ['dolphin', 1.2]], rows: [['dock', 6.5, 3.8, 1]], dens: 1.1, bg: 'spit' },
  22: { tab: [['lupine', 4.5], ['flowers', 3], ['mgrass', 4], ['alder', 1.5, 3, 7], ['spruce', 1, 4, 8], ['bramble', .7, 3, 6]], hawk: 1 },
  23: { bank: 2.8, sand: 1, tab: [['canoeUp', 2.2, 3.4, 4.3], ['log', 2, 3.3, 6], ['beachgrass', 4, 3.7, 7], ['pine', 1.2, 4.6, 8], ['spruce', 1, 5, 8], ['driftpile', .8, 3.6, 6], ['eelgrass', 1.2], ['wrock', .3]], dens: .5, gap: .5 },
  24: { tab: [['bramble', 7], ['mgrass', 3], ['alder', 1.5, 3.5, 7], ['spruce', 1, 4.5, 8], ['flowers', 1]], rows: [['fence', 1.4, 1.98, 1]] },
  25: { tab: [['mgrass', 5], ['flowers', 1.5], ['spruce', 1.5, 4, 8], ['pine', 1], ['bush', 1.5], ['sapling', .8], ['bramble', .8, 3, 6]] },
  26: { tab: [['mgrass', 4], ['snagEagle', .7], ['snag', .5], ['spruce', 2, 3, 8], ['hemlock', 1.5, 3, 8], ['fern', 2], ['lupine', 1], ['rock', .6], ['huckE', 1]], eagles: 3 },
  27: { tab: [['mgrass', 4], ['sapling', 3], ['stump', 1], ['house', .7], ['flowers', 1], ['spruce', 1.5, 3.5, 8]], hawk: 1 },
  28: { tab: [['mgrass', 4], ['sapling', 2], ['lupine', 1.5], ['hemlock', 1.5, 3.5, 8]], rows: [['pole', 7, 3.1, -1]], hawk: 1 },
  29: { tab: [['mgrass', 4], ['lupine', 2], ['flowers', 1.5], ['spruce', 2, 3, 8], ['pine', 1], ['snag', .4], ['rock', .5]], eagles: 2 }
};

/* ---------- the view ---------- */
const ZP = 2.3, ZH = 3.4, ZFAR = 24, ZGATE = 11;
const cv = $('#cv'), ctx = cv.getContext('2d', { alpha: false });      // the world fills the whole canvas every frame, so the page need not blend it
const G = { W: 0, H: 0, dpr: 1, hy: 0, K: 0, lanePx: 0, t: 0, th: null, objs: [], parts: [], rings: [], v: 0, vT: 0, dist: 0, px: 0, lane: 0, camX: 0, shake: 0, flash: 0, stroke: 0, spawnAt: 0, paused: false, reduce: false, ox: 0, oy: 0, cheer: 0, wind: 0, pfit: 1, shirt: '#b8402c', blade: '#8f5a30', shirtSh: 'rgba(60,10,10,.22)' };   // shirt / blade: the traveller's shirt and canoe-paddle colour (Camp sets them)
try { G.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
const S = z => G.lanePx * ZH / z;                         // size of one lane-width at depth z
/* the land road (road.js): how far the trail has swung sideways (X) and risen (Y) at each depth, in lane-widths, measured from the traveller.
   Water trails leave RD.on off and get the plain straight view. Everything that uses PX / PY follows the road. */
const NR = 160, RZ0 = 1, RSTEP = .25, RZE = RZ0 + NR * RSTEP;
const RD = { on: 0, hill: 0, X: new Float32Array(NR + 1), Y: new Float32Array(NR + 1), dx: 0, dy: 0, F: ZP + .4, cb: 0, top: 0, ax: 0, ay: 0 };
const RXw = z => { let f = (z - RZ0) / RSTEP; if (f <= 0) return 0; if (f >= NR) return RD.X[NR] + RD.dx * (z - RZE); const i = f | 0; f -= i; return RD.X[i] + (RD.X[i + 1] - RD.X[i]) * f; };
const RYw = z => { let f = (z - RZ0) / RSTEP; if (f <= 0) return 0; if (f >= NR) return RD.Y[NR] + RD.dy * (z - RZE); const i = f | 0; f -= i; return RD.Y[i] + (RD.Y[i + 1] - RD.Y[i]) * f; };
const PY = z => RD.hill ? G.hy + (G.K - RYw(z) * G.lanePx * ZH) / z : G.hy + G.K / z;      // ground line at depth z
const PX = (x, z) => RD.on ? G.W / 2 + (x - G.camX + RXw(z)) * S(z) : G.W / 2 + (x - G.camX) * S(z);
const mixh = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const rgba = (h, a) => `rgba(${hex(h)},${a})`;
const baseT = () => { const d = G.dpr; ctx.setTransform(d, 0, 0, d, G.ox * d, G.oy * d); };

/* ---------- sprites ---------- */
function sprite(w, h, ww, wh, fn, tint) {
  const c = mkc(w, h), k = c.getContext('2d'); fn(k, w, h);
  if (tint && tint[1] > 0) { k.globalCompositeOperation = 'source-atop'; k.globalAlpha = tint[1]; k.fillStyle = tint[0]; k.fillRect(0, 0, w, h); }
  return { cv: c, ww, wh };
}
const E = (k, x, y, rx, ry, f, rot) => { k.beginPath(); k.ellipse(x, y, rx, ry, rot || 0, 0, TAU); k.fillStyle = f; k.fill(); };
const FOGA = [0, .2, .42, .62], FOGS = [1, .62, .42, .3];
let GRAIN = null;
function grainPat(k) {
  if (!GRAIN) { GRAIN = mkc(128, 128); const g = GRAIN.getContext('2d');
    for (let i = 0; i < 1500; i++) { const d = i % 2, a = .04 + Math.random() * .085, x = Math.random() * 128, y = Math.random() * 128, s = .5 + Math.random() * 1.3; g.fillStyle = d ? `rgba(8,16,22,${a})` : `rgba(255,250,225,${a * .35})`; g.beginPath(); g.ellipse(x, y, s, s * (.6 + Math.random() * .9), Math.random() * 3, 0, TAU); g.fill(); }
    g.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = Math.random() * 128, y = Math.random() * 128, l = 2 + Math.random() * 5, an = -1.57 + (Math.random() - .5) * 1.2; g.strokeStyle = i % 2 ? 'rgba(8,16,22,.09)' : 'rgba(255,250,225,.1)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l); g.stroke(); } }
  return k.createPattern(GRAIN, 'repeat');
}
/* one scenery sprite: lit from the sun's side, tinted for the sky, with hazier small copies for far away and a shadow or reflection */
function buildSprite(def, r, th) {
  const sk = th.sky, q = def.dec && G.dpr >= 2.75 ? 3 : def.wh >= 2 ? th.q : Math.max(1, Math.min(G.dpr >= 2.75 ? 2.2 : 1.6, (th.q || 1.6) * 1.1)), w = Math.round(def.w * q), h = Math.round(def.h * q), c = mkc(w, h), k = c.getContext('2d'), T = sk.tint;
  if (th.L > 0) { k.translate(w, 0); k.scale(-1, 1); }
  k.scale(q, q); def.fn(k, def.w, def.h, r); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-atop';
  /* finish: fine grain so flat colour reads as leaf, bark and sand, then light from above and shade toward the ground for volume */
  k.fillStyle = grainPat(k); k.fillRect(0, 0, w, h);
  if (!def.flat && !def.wat && !def.dec) { const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,246,214,.05)'); g.addColorStop(.45, 'rgba(255,246,214,0)'); g.addColorStop(.6, 'rgba(10,20,34,0)'); g.addColorStop(1, 'rgba(10,20,34,.26)'); k.fillStyle = g; k.fillRect(0, 0, w, h); }
  if (sk.rim && th.L) { const g = k.createLinearGradient(th.L < 0 ? 0 : w, 0, th.L < 0 ? w : 0, 0); g.addColorStop(0, rgba(sk.warm, sk.rim)); g.addColorStop(.45, rgba(sk.warm, 0)); g.addColorStop(.55, 'rgba(20,24,60,0)'); g.addColorStop(1, `rgba(20,24,60,${sk.rim * .9})`); k.fillStyle = g; k.fillRect(0, 0, w, h); }
  if (T[1] > 0) { k.globalAlpha = T[1]; k.fillStyle = T[0]; k.fillRect(0, 0, w, h); k.globalAlpha = 1; }
  const lv = [c];
  for (let i = 1; i < 4; i++) { const fq = FOGS[i] * (G.dpr >= 2.75 && !def.dec ? 1.3 : 1), cc = mkc(w * fq, h * fq), kk = cc.getContext('2d'); kk.drawImage(c, 0, 0, cc.width, cc.height); if (!def.dec) { kk.globalCompositeOperation = 'source-atop'; kk.globalAlpha = Math.min(.85, FOGA[i] * (sk.mist && th.water ? 1.3 : 1)); kk.fillStyle = sk.fog; kk.fillRect(0, 0, cc.width, cc.height); } lv.push(cc); }
  let un = null, upad = 0, uwr = 1; const wl = def.wl || .87;
  if (!def.flat) {                                          /* drawn upside-down below the thing: a reflection on water, a slanted shadow on land */
    const uw = Math.ceil(w / 3), uh = Math.ceil(h / 3), q0 = def.wat ? 0 : -th.L * th.shQ * th.shK, pad = Math.abs(q0) * uh, uk = (un = mkc(uw + pad, uh)).getContext('2d');
    uk.setTransform(1, 0, -q0, -1, q0 * uh + (q0 < 0 ? pad : 0), uh); uk.drawImage(c, 0, 0, uw, uh); uk.setTransform(1, 0, 0, 1, 0, 0); upad = (q0 < 0 ? pad : 0) / uw; uwr = un.width / uw;
    if (def.wat) { uk.globalCompositeOperation = 'source-atop'; uk.globalAlpha = .5; uk.fillStyle = sk.w[1]; uk.fillRect(0, 0, uw, uh); uk.globalAlpha = 1; uk.globalCompositeOperation = 'destination-in'; const g = uk.createLinearGradient(0, uh, 0, uh * (1 - wl)); g.addColorStop(0, 'rgba(0,0,0,.05)'); g.addColorStop(1, 'rgba(0,0,0,.6)'); uk.fillStyle = g; uk.fillRect(0, uh * (1 - wl), uw, uh); uk.clearRect(0, 0, uw, uh * (1 - wl)); }
    else { uk.globalCompositeOperation = 'source-in'; uk.fillStyle = `rgba(16,24,44,${sk.sa})`; uk.fillRect(0, 0, un.width, uh); }
  }
  return { cv: c, lv, un, upad, uwr, ww: def.ww, wh: def.wh, def, sw: def.sw || 0, bob: def.bob || 0, wat: def.wat || 0, wl };
}

/* ---------- theme for a trail ---------- */
/* today's weather: half the time the trail's own sky, otherwise sunny, cloudy or rainy, and now and then on the coast a king tide storm */
let WX = null;
const WXMSG = { day: 'Sunny today', overcast: 'Cloudy today', rain: 'Rainy today', storm: 'King tide storm. Watch the waves!' };
function rollWeather(base, mode) { const r = Math.random(), coast = mode === 'bay' || mode === 'beach' || mode === 'river'; return r < .5 ? base : r < .66 ? 'day' : r < .78 ? 'overcast' : r < .9 ? 'rain' : coast ? 'storm' : 'rain'; }
function setTheme(ti) {
  const t = TRAILS[ti], lk = LOOK[ti] || {}, mode = lk.mode || t.mode, base = lk.sky || t.sky, water = mode === 'bay' || mode === 'river';
  let wx = base; if (WX && WX.ti === ti) { if (!WX.key) { WX.key = SKY[WX.force] ? WX.force : rollWeather(base, mode); WX.msg = WX.key !== base ? WXMSG[WX.key] : ''; } wx = WX.key; }
  const sky = SKY[wx] || SKY.day;
  const th = G.th = { ti, t, sky, wx, mode, water, seed: ti * 97 + 11, lk };
  th.land = LAND[mode] || LAND.forest; th.road = t.extra === 'road';
  th.L = sky.sun ? (sky.sun[0] < .5 ? -1 : 1) : 0; th.shK = sky.k; th.shQ = sky.sun ? Math.min(.6, Math.abs(sky.sun[0] - .5) * 2.2) : 0;
  th.bank = mode === 'river' ? (lk.bank || 2.25) : (lk.bank || 0);
  th.seaX = lk.seaX || -3.95; th.seaIn = -th.seaX - .75; th.sea2 = lk.sea2 || 0;
  th.density = lk.dens || { bay: .95, river: .36, beach: .6, forest: .34, meadow: .42, hill: .46 }[mode];
  th.pathW = th.road ? 1.85 : 1.62; th.pathCol = th.road ? '#7d7c79' : th.land.path;
  th.q = clamp(G.lanePx * G.dpr / 180, 1, G.dpr >= 2.75 ? 2.2 : 1.5);          // tall things are painted sharper on big or dense screens
  const r = rng(th.seed * 7 + 3), sp = th.sp = {};
  const need = name => { const def = ART[name]; if (!def) return null; if (!sp[name]) { sp[name] = []; for (let i = 0; i < def.n; i++) sp[name].push(buildSprite(def, r, th)); } return def; };
  th.tab = []; for (const e of (lk.tab || BASE[mode])) { const def = need(e[0]); if (def) th.tab.push({ sp: sp[e[0]], def, wt: e[1], x0: e[2] || def.x[0], x1: e[3] || def.x[1], side: e[4] || 0, lift: e[5] || 0 }); }
  th.tw = th.tab.reduce((a, b) => a + b.wt, 0);
  th.rows = []; th.lines = [];
  for (const e of (lk.rows || (t.extra === 'bramble' || t.extra === 'road' ? [['fence', 1.4, 2.15, -1]] : []))) {
    const def = need(e[0]); if (!def) continue; th.rows.push({ sp: sp[e[0]], def, gap: e[1], x: e[2] * (e[3] || 1), next: 0 });
    if (e[0] === 'fence') th.lines.push([e[2] * (e[3] || 1), .42], [e[2] * (e[3] || 1), .68]);
    if (e[0] === 'pole') th.lines.push([e[2] * (e[3] || 1) - .33, 3.62], [e[2] * (e[3] || 1) + .33, 3.62]);
  }
  need('log');
  th.dp = []; th.dg = [];
  if (!water) { for (const n of th.land.dp.concat(sky.rain ? ['d_puddle', 'd_puddle'] : [])) if (need(n)) th.dp.push(sp[n]); for (const n of th.land.dg) if (need(n)) th.dg.push(sp[n]); }
  roadSetup(th); lifeSetup(th); buildOnce(); buildCaches(); G.dirty = 3;
}

/* ---------- things painted once ---------- */
function buildOnce() {
  if (G.glow) return; let g; const hq = G.lanePx * G.dpr > 300 ? 2 : 1;      // sharp screens get the traveller's canoe, hat and the sparks painted at twice the size
  const gl = G.glow = mkc(128, 128), gk = gl.getContext('2d'); g = gk.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,225,130,.95)'); g.addColorStop(.35, 'rgba(255,190,70,.4)'); g.addColorStop(1, 'rgba(255,180,60,0)'); gk.fillStyle = g; gk.fillRect(0, 0, 128, 128);
  const st = G.star = mkc(96 * hq, 96 * hq), sk2 = st.getContext('2d'); sk2.scale(hq, hq); sk2.drawImage(gl, 0, 0, 96, 96); Icons.spark(sk2, 48, 48, 30, '#fff3c0'); Icons.spark(sk2, 48, 48, 19, '#ffcf3f');
  /* rays behind the right sign */
  const ry = G.ray = mkc(160, 160), rk = ry.getContext('2d'); rk.translate(80, 80); rk.fillStyle = 'rgba(255,226,120,.5)'; for (let i = 0; i < 12; i++) { rk.rotate(TAU / 12); rk.beginPath(); rk.moveTo(0, 0); rk.lineTo(-9, -80); rk.lineTo(9, -80); rk.fill(); } rk.setTransform(1, 0, 0, 1, 0, 0); rk.globalCompositeOperation = 'destination-in'; g = rk.createRadialGradient(80, 80, 20, 80, 80, 80); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); rk.fillStyle = g; rk.fillRect(0, 0, 160, 160);
  for (const ok of [true, false]) { const bc = mkc(96, 96), bk = bc.getContext('2d'); E(bk, 48, 48, 47, 47, '#fff'); E(bk, 48, 48, 41, 41, ok ? '#23914c' : '#c2452f'); bk.strokeStyle = '#fff'; bk.lineWidth = 11; bk.lineCap = 'round'; bk.lineJoin = 'round'; bk.beginPath(); if (ok) { bk.moveTo(28, 50); bk.lineTo(42, 64); bk.lineTo(69, 32); } else { bk.moveTo(31, 31); bk.lineTo(65, 65); bk.moveTo(65, 31); bk.lineTo(31, 65); } bk.stroke(); if (ok) G.bOk = bc; else G.bNo = bc; }
  /* soft puff (dust, smoke, mist, spray) */
  const pf = G.puff = mkc(48, 48), pk = pf.getContext('2d'); g = pk.createRadialGradient(24, 24, 0, 24, 24, 24); g.addColorStop(0, 'rgba(255,255,255,.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); pk.fillStyle = g; pk.fillRect(0, 0, 48, 48);
  const fg = G.fogS = mkc(128, 32), fk = fg.getContext('2d'); fk.scale(1, .25); g = fk.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(244,248,249,.45)'); g.addColorStop(1, 'rgba(244,248,249,0)'); fk.fillStyle = g; fk.fillRect(0, 0, 128, 128);
  /* a little wave: light crest, darker trough */
  const wv = G.wv = mkc(288, 48), wk = wv.getContext('2d'); wk.scale(3, 3); E(wk, 48, 10, 44, 3, 'rgba(10,35,60,.22)'); E(wk, 48, 5.5, 46, 2.6, 'rgba(255,255,255,.8)'); E(wk, 40, 5, 22, 1.4, '#fff');
  /* woven cedar-bark hat, seen from behind and a little above */
  const ht = G.hat = mkc(128 * hq, 96 * hq), hk = ht.getContext('2d'); hk.scale(hq, hq); E(hk, 64, 62, 61, 27, '#a9803f'); E(hk, 64, 60, 59, 25, '#c9a460');
  hk.beginPath(); hk.moveTo(8, 58); hk.quadraticCurveTo(64, -22, 120, 58); hk.quadraticCurveTo(64, 82, 8, 58); hk.fillStyle = '#d9b877'; hk.fill();
  hk.save(); hk.clip(); hk.fillStyle = 'rgba(255,240,200,.3)'; hk.fillRect(0, 0, 52, 96); hk.fillStyle = 'rgba(90,55,20,.2)'; hk.fillRect(84, 0, 44, 96);
  hk.strokeStyle = 'rgba(120,80,35,.6)'; hk.lineWidth = 2; for (const q of [.2, .4, .6, .78]) { hk.beginPath(); hk.ellipse(64, 60 - q * 46, (1 - q) * 56, (1 - q) * 20, 0, 0, Math.PI); hk.stroke(); }
  hk.lineWidth = 1.2; hk.strokeStyle = 'rgba(120,80,35,.4)'; for (let i = -6; i <= 6; i++) { hk.beginPath(); hk.moveTo(64 + i * 2, 14); hk.lineTo(64 + i * 10, 80); hk.stroke(); } hk.restore();
  E(hk, 64, 17, 13, 8, '#c49f5e'); E(hk, 62, 15, 8, 4, '#e2c488');
  /* cedar dugout canoe from behind and above; bow at the top */
  const hu = G.hull = mkc(160 * hq, 300 * hq), uk = hu.getContext('2d'); uk.scale(hq, hq);
  const hp = (m, top) => { const X = v => 80 + v * m, Y = v => 160 + (v - 160) * (m < 1 ? .86 : 1) + (m < 1 ? 6 : 0); uk.beginPath(); uk.moveTo(80, Y(top)); uk.bezierCurveTo(X(12), Y(60), X(68), Y(140), X(68), Y(215)); uk.bezierCurveTo(X(68), Y(262), X(38), Y(296), 80, Y(296)); uk.bezierCurveTo(X(-38), Y(296), X(-68), Y(262), X(-68), Y(215)); uk.bezierCurveTo(X(-68), Y(140), X(-12), Y(60), 80, Y(top)); };
  hp(1, 4); uk.fillStyle = '#3a1d10'; uk.fill(); uk.save(); uk.clip(); uk.fillStyle = 'rgba(210,140,90,.35)'; uk.fillRect(0, 0, 44, 300); uk.restore();
  hp(.78, 4); g = uk.createLinearGradient(0, 30, 0, 270); g.addColorStop(0, '#a5673a'); g.addColorStop(1, '#6f3d20'); uk.fillStyle = g; uk.fill(); uk.save(); uk.clip();
  uk.strokeStyle = 'rgba(60,28,10,.3)'; uk.lineWidth = 2; for (let i = -3; i <= 3; i++) { uk.beginPath(); uk.moveTo(80 + i * 4, 30); uk.quadraticCurveTo(80 + i * 16, 170, 80 + i * 12, 280); uk.stroke(); }
  uk.fillStyle = 'rgba(30,12,4,.35)'; uk.fillRect(98, 0, 62, 300); uk.restore();
  for (const y of [128, 214]) { uk.fillStyle = '#4a2512'; uk.fillRect(26, y, 108, 11); uk.fillStyle = '#b87a4a'; uk.fillRect(26, y, 108, 3); }
  uk.beginPath(); uk.moveTo(80, 4); uk.lineTo(88, 44); uk.lineTo(72, 44); uk.fillStyle = '#5a2f18'; uk.fill();
}
function ridge(k, bw, bh, base, amp, seed, col, teeth) {
  const p = [hash(seed) * 9, hash(seed + 1) * 9, hash(seed + 2) * 9];
  k.beginPath(); k.moveTo(0, bh);
  for (let x = 0; x <= bw; x += 4) { const n = Math.sin(x * .006 + p[0]) * .5 + Math.sin(x * .017 + p[1]) * .3 + Math.sin(x * .041 + p[2]) * .2; let y = base - amp * (.5 + .5 * n); if (teeth) y -= hash(seed + Math.floor(x / 8)) * teeth * ((x / 4) % 2 ? 1 : .2); k.lineTo(x, y); }
  k.lineTo(bw, bh); k.closePath(); k.fillStyle = col; k.fill();
}
/* a row of far conifers as one shape */
function treeRow(k, xa, xb, n, yf, hf, col, r) {
  k.fillStyle = col; k.beginPath();
  for (let i = 0; i < n; i++) { const x = xa + (xb - xa) * (i + r() * .8) / n, y = yf(x), h = hf(x) * (.7 + r() * .5), w = h * .2; k.moveTo(x, y - h); k.lineTo(x + w * .55, y - h * .5); k.lineTo(x + w * .3, y - h * .5); k.lineTo(x + w, y + 2); k.lineTo(x - w, y + 2); k.lineTo(x - w * .3, y - h * .5); k.lineTo(x - w * .55, y - h * .5); k.closePath(); }
  k.fill();
}
function cloud(k, cx, cy, s, r, lit, shade) {
  const n = 5 + Math.floor(r() * 3), P = []; for (let j = 0; j < n; j++) { const u = j / (n - 1); P.push([cx + (u - .5) * s * 3.4 + (r() - .5) * s * .4, cy - Math.sin(u * Math.PI) * s * .42 * (.6 + r() * .6), s * (.7 + r() * .5), s * (.3 + r() * .22)]); }
  k.globalAlpha = .5; for (const p of P) E(k, p[0], p[1] + p[3] * .5, p[2] * 1.08, p[3] * .9, shade);
  k.globalAlpha = .85; for (const p of P) E(k, p[0], p[1], p[2], p[3], lit); E(k, cx, cy + s * .12, s * 1.7, s * .22, lit); k.globalAlpha = 1;
}
function paintSky(k, bw, bh, th, r, H) {
  const sk = th.sky; let g = k.createLinearGradient(0, 0, 0, bh); g.addColorStop(0, sk.top); if (sk.mid) g.addColorStop(.62, sk.mid); g.addColorStop(1, sk.bot); k.fillStyle = g; k.fillRect(0, 0, bw, bh);
  if (sk.stars) {
    k.fillStyle = '#fff'; G.stars = []; for (let i = 0; i < 90; i++) { const x = r() * bw, y = r() * bh * .6, s = .6 + r() * 1.4; k.globalAlpha = (.3 + r() * .6) * (1 - y / bh); k.fillRect(x, y, s, s); if (i < 8) G.stars.push(x, y); } k.globalAlpha = 1;
    const mx = bw * .26, my = bh * .34, mr = H * .028, mc = mkc(mr * 4, mr * 4), mk = mc.getContext('2d'); E(mk, mr * 2, mr * 2, mr, mr, '#fff6dc'); mk.globalCompositeOperation = 'destination-out'; E(mk, mr * 2.5, mr * 1.75, mr * .95, mr * .95, '#000');
    g = k.createRadialGradient(mx, my, 0, mx, my, mr * 5); g.addColorStop(0, 'rgba(255,244,214,.3)'); g.addColorStop(1, 'rgba(255,244,214,0)'); k.fillStyle = g; k.fillRect(mx - mr * 5, my - mr * 5, mr * 10, mr * 10); k.drawImage(mc, mx - mr * 2, my - mr * 2);
  } else G.stars = null;
  G.sunX = null;
  if (sk.sun) {
    const sx = bw * sk.sun[0], sy = bh * sk.sun[1], low = sk.sun[1] > .6, R = H * (low ? .16 : .12);      /* a plain sun with a small soft edge: no glare, no rays */
    g = k.createRadialGradient(sx, sy, 0, sx, sy, R); g.addColorStop(0, 'rgba(255,248,220,.45)'); g.addColorStop(.3, 'rgba(255,238,196,.16)'); g.addColorStop(1, 'rgba(255,236,190,0)'); k.fillStyle = g; k.fillRect(0, 0, bw, bh);
    if (!sk.mist) for (let i = 0; i < 33; i++) r();      /* keeps the clouds where they were */
    const sr = H * (low ? .044 : .032); E(k, sx, sy, sr * 1.5, sr * 1.5, 'rgba(255,250,225,.35)'); E(k, sx, sy, sr, sr, sk.sun[2]); G.sunX = sx - (bw - G.W) / 2; G.sunY = sy;
  }
  const lit = sk.cl.replace(/[\d.]+\)$/, '1)');
  for (let i = 0; i < sk.cn; i++) { const yf = .1 + r() * .52, s = H * (.016 + .05 * (1 - yf)) * (.7 + r() * .6); cloud(k, r() * bw, bh * yf, s, r, lit, sk.cs); }
  if (sk.cn >= 9) { g = k.createLinearGradient(0, 0, 0, bh * .5); g.addColorStop(0, rgba(sk.cs, .7)); g.addColorStop(1, rgba(sk.cs, 0)); k.fillStyle = g; k.fillRect(0, 0, bw, bh * .5); }
}
/* the far view; the horizon is the bottom edge */
function paintFar(k, bw, bh, th, r, H) {
  const sk = th.sky, lk = th.lk, m = th.mode, cx = bw / 2, hazeA = mixh(sk.hf, sk.fog, .35), hazeB = mixh(sk.hf, sk.hn, .45); let g;
  const bayBand = (y0, shore) => { g = k.createLinearGradient(0, y0, 0, bh); g.addColorStop(0, sk.w[0]); g.addColorStop(1, sk.w[1]); k.fillStyle = g; k.fillRect(0, y0, bw, bh - y0); k.fillStyle = sk.glit; k.fillRect(0, y0, bw, 1.5); if (G.sunX != null) { const sx = G.sunX + (bw - G.W) / 2; for (let i = 0; i < 78; i++) r(); } if (shore) { k.fillStyle = mixh('#d8c698', sk.fog, .3); for (let i = 0; i < 5; i++) { const x = r() * bw, y = y0 + (bh - y0) * (.25 + r() * .6); k.beginPath(); k.ellipse(x, y, bh * (.08 + r() * .14), 1.6, 0, 0, TAU); k.fill(); } } };
  const corridor = (gap, hm) => {
    for (let l = 0; l < 3; l++) {
      const col = mixh(sk.hn, sk.fog, .6 - .25 * l), off = bw * (gap * .5 + l * .11), h0 = bh * (.1 + l * .2) * hm, h1 = bh * (.36 + l * .32) * hm;
      for (const s of [-1, 1]) { const xa = cx + s * off, xb = cx + s * (bw / 2 + 30), hf = x => lerp(h0, h1, Math.abs(x - xa) / (bw / 2)); k.fillStyle = col; k.beginPath(); k.moveTo(xa, bh + 2); k.lineTo(xa, bh - h0 * .45); k.lineTo(xb, bh - h1 * .5); k.lineTo(xb, bh + 2); k.fill(); treeRow(k, xa, xb, Math.round(14 + (bw / 70) * (1.4 - l * .3)), () => bh, hf, col, r); }
      g = k.createLinearGradient(0, bh * .6, 0, bh); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, .2)); k.fillStyle = g; k.fillRect(0, bh * .6, bw, bh * .4);
    }
  };
  if (m === 'bay') {
    ridge(k, bw, bh, bh * .86, bh * .1, th.seed, hazeA); ridge(k, bw, bh, bh * .93, bh * .07, th.seed + 9, hazeB, 4);
    if (th.bank) corridor(lk.gap || .5, .55);
    else { ridge(k, bw, bh, bh * .975, bh * .022, th.seed + 5, sk.hn, 5); if (lk.bg === 'spit') { const c = mixh('#d8c698', sk.tint[0], sk.tint[1]), y = bh * .985; k.fillStyle = c; k.beginPath(); k.ellipse(bw * .3, bh + 1, bw * .3, bh * .02, 0, 0, TAU); k.fill(); treeRow(k, bw * .1, bw * .3, 9, () => y, () => bh * .045, mixh(sk.hn, '#1c3a30', .5), r); } }
  } else if (m === 'river') { ridge(k, bw, bh, bh * .78, bh * .2, th.seed, hazeA); ridge(k, bw, bh, bh * .88, bh * .12, th.seed + 9, hazeB, 5); corridor(lk.gap || .2, 1); }
  else if (m === 'forest') { ridge(k, bw, bh, bh * .8, bh * .2, th.seed, hazeA); if (lk.bay) bayBand(bh * .9); else ridge(k, bw, bh, bh * .9, bh * .1, th.seed + 9, hazeB, 6); corridor(.13, 1.12); }
  else if (m === 'meadow') {
    ridge(k, bw, bh, bh * .84, bh * .13, th.seed, hazeA); if (lk.bay) bayBand(bh * .93, 1);
    const y0 = bh * (lk.bay ? .985 : .95), col = mixh(sk.hn, sk.fog, .25); ridge(k, bw, bh, y0, bh * .03, th.seed + 5, col);
    treeRow(k, 0, bw * (lk.bay ? .36 : 1), lk.bay ? 14 : 34, () => y0 - bh * .01, () => bh * .1, col, r); if (lk.bay) treeRow(k, bw * .7, bw, 12, () => y0 - bh * .01, () => bh * .1, col, r);
    if (lk.bg === 'tower') { /* a plain far outline of a tall platform on posts; not a portrait of the real tower */ const x = bw * .66, w = bh * .11, b = y0 - bh * .005, c2 = mixh(sk.hn, sk.fog, .1); k.fillStyle = c2; for (const u of [-1, -.34, .34, 1]) k.fillRect(x + u * w * .5 - 1.2, b - bh * .2, 2.4, bh * .2); k.fillRect(x - w * .6, b - bh * .2, w * 1.2, bh * .014); k.fillRect(x - w * .6, b - bh * .125, w * 1.2, bh * .012); k.fillRect(x - w * .6, b - bh * .235, 1.6, bh * .04); k.fillRect(x + w * .6 - 1.6, b - bh * .235, 1.6, bh * .04); k.fillRect(x - w * .6, b - bh * .235, w * 1.2, 1.6); k.strokeStyle = c2; k.lineWidth = 2; k.beginPath(); k.moveTo(x + w * .6, b); k.lineTo(x + w * 1.0, b - bh * .06); k.lineTo(x + w * .6, b - bh * .125); k.lineTo(x + w * 1.0, b - bh * .16); k.lineTo(x + w * .6, b - bh * .2); k.stroke(); }
  } else if (m === 'beach') {
    ridge(k, bw, bh, bh * .9, bh * .05, th.seed, hazeA); bayBand(bh * .93);
    if (!th.sea2 || th.sea2 > 5) { const c = mixh(mixh(th.land.far, sk.tint[0], sk.tint[1] * .6), sk.fog, .25), bl = lk.bg === 'bluff'; k.fillStyle = c; k.beginPath(); k.moveTo(cx + bw * .04, bh + 1); for (let x = cx + bw * .04; x <= bw; x += 6) { const u = (x - cx) / (bw / 2); k.lineTo(x, bh - bh * (bl ? .12 : .06) * Math.pow(u, .7) * (1 + .25 * Math.sin(x * .05 + th.seed))); } k.lineTo(bw, bh + 1); k.fill(); treeRow(k, cx + bw * .14, bw, bl ? 16 : 7, x => bh - bh * (bl ? .12 : .06) * Math.pow((x - cx) / (bw / 2), .7), () => bh * (bl ? .12 : .07), mixh(sk.hn, sk.fog, .2), r); }
  } else {  /* hill: looking down to the bay, or (ridges) across the hills in the rain */
    if (lk.bg === 'ridges') { for (let i = 0; i < 5; i++) { ridge(k, bw, bh, bh * (.62 + i * .09), bh * (.2 - i * .02), th.seed + i * 7, mixh(sk.hf, sk.hn, i / 4.5), i > 1 ? 3 + i * 2 : 0); g = k.createLinearGradient(0, bh * (.6 + i * .09), 0, bh * (.76 + i * .09)); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, .5)); k.fillStyle = g; k.fillRect(0, bh * (.6 + i * .09), bw, bh * .16); } }
    else {
      ridge(k, bw, bh, bh * .7, bh * .1, th.seed, hazeA); bayBand(bh * .74, 1); ridge(k, bw, bh, bh * .775, bh * .03, th.seed + 3, hazeB, 2);
      for (let l = 0; l < 2; l++) { const col = mixh(sk.hn, sk.fog, .32 - l * .28), yf = x => bh - bh * (.2 - l * .04) * Math.pow(Math.abs(x - cx) / (bw / 2), 1.5 + l) * (1 + .15 * Math.sin(x * .03 + l)) - bh * (.05 - l * .045); k.fillStyle = col; k.beginPath(); k.moveTo(0, bh + 1); for (let x = 0; x <= bw; x += 6) k.lineTo(x, yf(x)); k.lineTo(bw, bh + 1); k.fill(); treeRow(k, 0, bw, Math.round(bw / 16), yf, x => bh * (.035 + l * .03 + .05 * Math.abs(x - cx) / (bw / 2)), col, r); }
    }
  }
  g = k.createLinearGradient(0, bh * .55, 0, bh); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, sk.mist ? .85 : .42)); k.fillStyle = g; k.fillRect(0, bh * .55, bw, bh * .45);
}
function vign(k, dx, dy, w, h) { const W = G.W, H = G.H, g = k.createRadialGradient(dx + W / 2, dy + H * .45, Math.min(W, H) * .45, dx + W / 2, dy + H * .5, Math.hypot(W, H) * .56); g.addColorStop(0, 'rgba(8,14,24,0)'); g.addColorStop(1, 'rgba(8,14,24,.44)'); k.fillStyle = g; k.fillRect(0, 0, w, h); }
function buildCaches() {
  const th = G.th; if (!th || !G.W) return; const sk = th.sky, W = G.W, H = G.H, hy = G.hy, d = G.dpr;
  const tn = c => mixh(c, sk.tint[0], sk.tint[1] * .6);
  /* sky and far view */
  const r = rng(th.seed); let g, bw, bh, b;
  if (th.water) { bw = Math.ceil(W * 1.16); bh = hy + 2; b = G.back = mkc(bw * d, bh * d); const k = b.getContext('2d'); k.scale(d, d); paintSky(k, bw, bh, th, r, H); paintFar(k, bw, bh, th, r, H); vign(k, (bw - W) / 2, 0, bw, bh); G.bw = bw; G.bh = bh; G.farB = null; }
  else roadCaches(th, r);                                  // land: the far view in layers, and taller ground (road.js)
  /* drifting clouds (half resolution; they are soft) */
  { const tw = G.clW = Math.ceil(Math.max(W * 1.25, 520)), ch = G.clH = Math.round(hy * .6), q = d, c = G.cl = mkc(tw * q, ch * q), ck = c.getContext('2d'), lit = sk.cl.replace(/[\d.]+\)$/, '1)'); ck.scale(q, q); const n = Math.max(2, Math.round(sk.cn * .45)); for (let i = 0; i < n; i++) { const x = (i + .2 + r() * .6) / n * tw, y = ch * (.25 + r() * .5), s = H * (.03 + r() * .028); for (const dx of [0, tw, -tw]) { const r2 = rng(th.seed + i * 31); cloud(ck, x + dx, y, s, r2, lit, sk.cs); } } }
  if (!th.water) roadClouds(th);
  G.fogB = null; if (sk.mist) { const fb = G.fogB = mkc(W * 1.1 * d, 110 * d); fb.getContext('2d').drawImage(G.fogS, 0, 0, fb.width, fb.height); }
  /* ground */
  const gh = H - hy; let q = null;
  if (th.water) {
    const gc = G.ground = mkc(cv.width, cv.height - Math.round(hy * d)); q = gc.getContext('2d'); q.scale(d, d);
    g = q.createLinearGradient(0, 0, 0, gh); g.addColorStop(0, sk.w[0]); g.addColorStop(.3, sk.w[1]); g.addColorStop(1, sk.w[2]); q.fillStyle = g; q.fillRect(0, 0, W, gh);
    const rf = mkc(W, gh * .4), rk = rf.getContext('2d'); rk.translate(0, rf.height); rk.scale(1, -1); rk.drawImage(b, 0, bh * .4 * d, bw * d, bh * .6 * d, -(bw - W) / 2, 0, bw, rf.height); rk.setTransform(1, 0, 0, 1, 0, 0); rk.globalCompositeOperation = 'destination-in'; g = rk.createLinearGradient(0, 0, 0, rf.height); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); rk.fillStyle = g; rk.fillRect(0, 0, W, rf.height); if (typeof tideNoSun === 'function') tideNoSun(rk, rf, bh, H); q.drawImage(rf, 0, 0, W, rf.height);
    /* no bright sun path on the water */
    vign(q, 0, -hy, W, gh); q.globalCompositeOperation = 'source-over'; if (typeof tideWater === 'function') tideWater(q, W, gh, th); else { q.globalAlpha = .4; q.fillStyle = grainPat(q); q.fillRect(0, 0, W, gh); q.globalAlpha = 1; }
  }
  /* colours reused every frame */
  const grad = (c, c2) => c2 ? mixh(c, c2, .5) : c;      // plain colours (gradient fills are slow on phones); the haze strip below fades them into the distance
  { const hh = Math.round(gh * .3 * d), hz = G.hz = mkc(cv.width, hh), hk = hz.getContext('2d'), gg = hk.createLinearGradient(0, 0, 0, hh); const hc = th.mode === 'forest' || th.mode === 'hill' ? mixh(sk.fog, sk.hn, th.mode === 'forest' ? .5 : .3) : sk.fog; gg.addColorStop(0, rgba(hc, .7)); gg.addColorStop(.35, rgba(hc, .3)); gg.addColorStop(1, rgba(hc, 0)); hk.fillStyle = gg; hk.fillRect(0, 0, cv.width, hh); }
  const pc = tn(th.pathCol);
  G.gr = { path: grad(pc, mixh(pc, '#20140a', .1)), edge: grad(tn(th.land.dash)), bank: grad(tn(th.lk.sand ? '#d9c796' : th.lk.marsh ? '#8f9a52' : th.land ? LAND.forest.near : '#2f6038'), tn(th.lk.sand ? '#c9b381' : th.lk.marsh ? '#6f8a44' : '#2a5632')), bankE: grad(tn(th.lk.sand ? '#efe3bc' : '#cdbf96')), sea: grad(mixh(sk.w[1], sk.w[2], .25), mixh(sk.w[1], sk.w[2], .6)), wet: grad(mixh(tn(th.land.path), sk.w[1], .4)) };
  /* how big the traveller may be so the signs stay clear while the world waits */
  const sgn = G.lanePx * .965 * 350 / 300, avail = PY(ZP) - (PY(ZH) - (th.water ? 0 : G.lanePx * .2) - sgn * .141);
  G.pfit = th.water ? Math.min(1, avail / (S(ZP) * .72 * .8)) : Math.min(1, avail / (S(ZP) * .64 * 1.15));
  G.wind = G.reduce ? 0 : sk.wind;
  if (!th.water) roadColours(th);
}
function resize() {
  G.dirty = 3;
  const W = G.W = window.innerWidth, H = G.H = window.innerHeight; let d = Math.min(window.devicePixelRatio || 1, G.dprCap || 3, dprMax()); while (W * H * d * d > 3.2e6 && d > 1) d -= .25; G.dpr = d;
  cv.width = Math.round(W * d); cv.height = Math.round(H * d);
  const wide = W > H * 1.15;                               // wide screens: lower horizon and smaller signs so the question card does not cover them
  G.hy = Math.round(H * (wide ? .5 : .38) * d) / d; G.lanePx = wide ? Math.min(W * .31, H * .225) : Math.min(W, H * .8) * .31; G.K = .79 * ZP * (H - G.hy);
  /* scenery is painted for the screen's size and sharpness: when that changes a lot (rotation, or the game lowering its own resolution), paint it again */
  const th = G.th;
  if (th && Math.abs(clamp(G.lanePx * d / 180, 1, 1.5) - th.q) > .2) {
    const old = th.sp, rows = th.rows; setTheme(th.ti); const sp = G.th.sp, map = new Map();
    for (const n in old) old[n].forEach((o, i) => { if (sp[n] && sp[n][i]) map.set(o, sp[n][i]); });
    for (const o of G.objs) if (o.sp && map.has(o.sp)) o.sp = map.get(o.sp);
    G.th.rows.forEach((rw, i) => { if (rows[i]) rw.next = rows[i].next; });
  } else buildCaches();
}
window.addEventListener('resize', resize);

/* ---------- scenery ---------- */
function place(e, x, z, fixed) { const arr = e.sp, def = e.def, sc = fixed ? 1 : .82 + Math.random() * .4, th = G.th;
  if (!fixed) { const mn = 1.7 + def.ww * sc * (def.flat ? .25 : .41); if (Math.abs(x) < mn) x = (x < 0 ? -1 : 1) * mn; if (th.mode === 'beach' && (x < -th.seaIn - .25 || th.sea2 && x > th.sea2 - .5)) return; if (th.bank && def.wat && Math.abs(x) > th.bank - .2) return; }
  G.objs.push({ k: 'sc', sp: arr[(Math.random() * arr.length) | 0], x, z, sc, ph: Math.random() * 6, lift: (e.lift || 0) + bankAt(x, G.dist + z), ns: !!e.lift, fl: def.name === 'dock' ? x < 0 : false }); }
function spawnScenery(z) {
  const th = G.th; let p = Math.random() * th.tw, e = th.tab[0]; for (const it of th.tab) { p -= it.wt; if (p <= 0) { e = it; break; } }
  const side = e.side || (Math.random() < .5 ? -1 : 1), wat = e.def.wat; let x = side * (e.x0 + Math.random() * (e.x1 - e.x0));
  if (th.mode === 'beach') { if (x < -th.seaIn) x = -(1.95 + Math.random() * (th.seaIn - 2.05)); if (th.sea2 && x > th.sea2 - .9) x = 1.95 + Math.random() * (th.sea2 - 2.9); if (th.lk.xr && !e.side && x > th.lk.xr) x = 1.95 + Math.random() * (th.lk.xr - 1.95); }
  if (th.bank) { if (wat) x = side * (1.9 + Math.random() * Math.max(0, th.bank - 2.25)); else if (Math.abs(x) < th.bank + .12) x = side * (th.bank + .12 + Math.random() * .7); if (wat && th.bank < 2.6) return; }
  place(e, x, z);
}
function resetWorld() {
  G.objs = []; G.parts = []; G.rings = []; G.dist = 0; G.px = G.lane = G.camX = 0; G.v = 0; G.spawnAt = 0; G.cheer = 0; const th = G.th;
  roadReset();
  for (let z = 1.6; z < ZFAR; z += th.density) spawnScenery(z + Math.random() * .3);
  for (const rw of th.rows) { let z = 1.5 + Math.random() * rw.gap; for (; z < ZFAR; z += rw.gap) place(rw, rw.x, z, true); rw.next = z - ZFAR; }
}

/* ---------- drawing ---------- */
function strip(x0, x1, col) { if (RD.on) { ctx.fillStyle = col; ctx.beginPath(); rquads(Math.min(x0, x1), Math.max(x0, x1)); ctx.fill(); return; } const zf = ZFAR * 20, yf = PY(zf), zn = 1.3, yN = PY(zn); ctx.beginPath(); ctx.moveTo(PX(x0, zf), yf); ctx.lineTo(PX(x1, zf), yf); ctx.lineTo(PX(x1, zn), yN); ctx.lineTo(PX(x0, zn), yN); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
/* the sea along one side of a beach: s = -1 left, 1 right; e0 = resting waterline. Foam is drawn band by band in drawGround. */
function drawSea(s, e0, rough, ph) {
  const th = G.th, sk = th.sky, t = G.reduce ? 0 : G.t, amp = .22 + rough * .2, e = e0 + s * amp * Math.sin(t * (.6 + rough * .25) + ph);
  strip(s * 60, e0 - s * (amp + .55), G.gr.wet); strip(e - s * .5, e - s * .08, sk.glit);
  strip(s * 60, e, G.gr.sea); return e;
}
function quad(xa, xb, za, zb) { const y1 = PY(za), y2 = PY(zb); ctx.moveTo(PX(xa, za), y1); ctx.lineTo(PX(xb, za), y1); ctx.lineTo(PX(xb, zb), y2); ctx.lineTo(PX(xa, zb), y2); ctx.closePath(); }
function seaFoam(s, e, rough, ph, n0, sp) {
  const t = G.reduce ? 0 : G.t, nb = rough > 1 ? 4 : s > 0 && !rough ? 1 : 3;
  for (let pass = 0; pass < 2; pass++) {
    ctx.fillStyle = pass ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.34)'; ctx.beginPath();
    for (let j = 0; j < 40; j++) {
      const n = n0 + j, z1 = n * sp - G.dist + 1.1, z2 = z1 + sp; if (z2 < 1.3 || z1 > ZFAR) continue; const za = Math.max(z1, 1.3), wob = Math.sin(n * 1.3 + t * 1.1 + ph) * (.07 + rough * .05);
      if (pass) quad(e + s * (.12 + wob), e - s * (.1 - wob), za, z2);
      else for (let i = 0; i < nb; i++) { if (hash(n * 7.1 + i * 3.3 + Math.floor(t * .25 + i * .3)) < .5) continue; const u = frac(t * (.06 + rough * .03) + i / nb + ph + hash(n + i) * .08), d = 5.5 * (1 - u), wd = (.08 + .2 * u) * (1 + rough * .3); quad(e + s * (.3 + d), e + s * (.3 + d + wd), za, z2); }
    }
    ctx.fill();
  }
}
function drawSky() {
  const th = G.th, sk = th.sky, W = G.W, hy = G.hy, t = G.reduce ? 0 : G.t;
  const d = G.dpr, land = RD.on, bx = -(G.bw - W) / 2 - G.camX * W * .035 + (land ? RD.ax : 0); ctx.setTransform(1, 0, 0, 1, 0, 0); if (land) { const bk = G.back, dy = RD.ay, hh = Math.min(bk.height, Math.ceil((RD.top + 4 - dy) * d)); ctx.drawImage(bk, 0, 0, bk.width, hh, Math.round((bx + G.ox) * d), Math.round((dy + G.oy) * d), bk.width, hh); } else ctx.drawImage(G.back, Math.round((bx + G.ox) * d), Math.round(G.oy * d));
  if (land) roadCloudsDraw(t); else { const tw = G.cl.width, x = -Math.round(frac(t * (2.5 + sk.wind * 4) / G.clW) * tw), cy = Math.round(hy * .03 * d); ctx.drawImage(G.cl, x, cy); if (x + tw < cv.width) ctx.drawImage(G.cl, x + tw, cy); } baseT();
  if (G.stars && !G.reduce) { ctx.fillStyle = '#fff'; for (let i = 0; i < G.stars.length; i += 2) { const a = .5 + .5 * Math.sin(t * (1.3 + i * .21) + i); if (a > .55) { const x = G.stars[i] + bx, y = G.stars[i + 1]; ctx.globalAlpha = a; ctx.fillRect(x - 2.5, y - .5, 6, 1.4); ctx.fillRect(x - .2, y - 3, 1.4, 6); } } ctx.globalAlpha = 1; }
  if (!sk.rain && !G.reduce) {
    const n = th.water || th.mode === 'beach' ? 4 : 2, dk = sk.stars || sk.sun && sk.sun[1] > .8; ctx.strokeStyle = dk ? 'rgba(20,20,40,.6)' : th.mode === 'forest' ? 'rgba(40,45,60,.5)' : 'rgba(250,250,250,.9)'; ctx.lineWidth = 1.8; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < n; i++) { const bx = frac(t * (.012 + i * .004) + i * .37) * (W + 120) - 60, by = hy * (.4 + i * .09) + Math.sin(t * .7 + i * 2) * 6, f = Math.sin(t * (5 + i)) * 3.4, sz = 8 - i; ctx.moveTo(bx - sz, by - f); ctx.quadraticCurveTo(bx - sz * .5, by - sz * .5 - f * .3, bx, by); ctx.quadraticCurveTo(bx + sz * .5, by - sz * .5 - f * .3, bx + sz, by - f); }
    ctx.stroke(); if (!dk && th.mode !== 'forest') { ctx.strokeStyle = 'rgba(60,70,90,.45)'; ctx.lineWidth = .8; ctx.stroke(); }
  }
  const soar = (th.lk.eagles || 0) + (th.lk.hawk || 0); if (soar && !sk.rain) for (let i = 0; i < soar; i++) {      /* eagles (and over open ground a hawk) soaring in wide circles */
    const hawk = i >= (th.lk.eagles || 0);
    const a = t * (.16 + i * .03) + i * 2.3, ex = W * (.5 + (.3 - i * .06) * Math.cos(a)), ey = hy * (.5 + i * .1) + hy * .1 * Math.sin(a), bank = -Math.sin(a) * .35, sz = Math.max(12, hy * .05) * (1 - i * .15) * (1 + .25 * Math.sin(a));
    ctx.save(); ctx.translate(ex, ey); ctx.rotate(bank); if (hawk) ctx.scale(.7, .7); ctx.fillStyle = hawk ? '#4a3626' : '#2a1e16'; ctx.beginPath(); ctx.moveTo(-sz * 1.5, -sz * .12); ctx.quadraticCurveTo(-sz * .6, -sz * .34, 0, -sz * .1); ctx.quadraticCurveTo(sz * .6, -sz * .34, sz * 1.5, -sz * .12); ctx.lineTo(sz * 1.45, sz * .06); ctx.quadraticCurveTo(sz * .5, sz * .0, sz * .14, sz * .16); ctx.lineTo(sz * .12, sz * .42); ctx.lineTo(-sz * .12, sz * .42); ctx.lineTo(-sz * .14, sz * .16); ctx.quadraticCurveTo(-sz * .5, 0, -sz * 1.45, sz * .06); ctx.fill();
    if (hawk) { ctx.fillStyle = '#b8663a'; ctx.fillRect(-sz * .13, sz * .28, sz * .26, sz * .16); } else { ctx.fillStyle = '#f6f4ec'; ctx.fillRect(-sz * .1, -sz * .3, sz * .2, sz * .2); ctx.fillRect(-sz * .13, sz * .3, sz * .26, sz * .16); } ctx.restore();
  }
  if (land && th.lk.squall && !G.reduce) drawSquall(t);
  if (land && G.farB) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(G.farB, Math.round((RD.bxo - RD.mxB + G.ox) * d), Math.round((RD.top - RD.hb + G.oy) * d)); baseT(); }
}
function drawGround() {
  ctx.imageSmoothingQuality = 'high';
  const th = G.th, sk = th.sky, W = G.W, H = G.H, hy = G.hy, lk = th.lk, t = G.reduce ? 0 : G.t, d = G.dpr;
  const land = RD.on, sp = .62, n0 = Math.floor(G.dist / sp); if (land) roadFrame();
  drawSky();
  if (land) {
    /* base, path, banks: when the world stands still (signs waiting, a card open) the finished ground is kept and laid down in one piece */
    const beach = th.mode === 'beach', top = RD.top, hzAt = () => { if (G.th.sky.mist) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = .55; ctx.drawImage(G.hz, Math.round(G.ox * d), Math.round((top + G.oy) * d)); ctx.globalAlpha = 1; baseT(); } };      // the far haze is painted into the ground and the far path; only a misty day lays more over them
    if (!roadKept()) { roadBase(); roadPath(); if (!beach) { hzAt(); landDecals(n0, sp, t); if (th.lines.length) roadLines(th.lines); } roadKeep(); }
    if (beach) { const r1 = sk.rain === 2 ? 2 : sk.wind > .9 ? 1 : 0, r2 = th.sea2 < 5 ? 2 : 0; let e = drawSea(-1, th.seaX, r1, 0); seaFoam(-1, e, r1, 0, n0, sp); if (th.sea2) { e = drawSea(1, th.sea2, r2, 2); seaFoam(1, e, r2, 2, n0, sp); } hzAt(); landDecals(n0, sp, t); }
    return;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(G.ground, Math.round(G.ox * G.dpr), Math.round((hy + G.oy) * G.dpr)); baseT();
  if (th.bank) { for (const s of [-1, 1]) { if (th.mode === 'river' && !lk.marsh) strip(s * (th.bank - .5), s * th.bank, 'rgba(8,30,24,.2)'); strip(s * (th.bank + .13), s * 60, G.gr.bank); strip(s * th.bank, s * (th.bank + .13), G.gr.bankE); } }
  if (th.bank) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(G.hz, Math.round(G.ox * G.dpr), Math.round((hy + G.oy) * G.dpr)); baseT(); }
  {
    const lim = th.bank ? th.bank - .2 : 7, wv = G.wv;
    for (let j = 0; j < 38; j++) {
      const n = n0 + j + 1, z = n * sp - G.dist + 1.1; if (z < 1.3 || z > ZFAR) continue; const y = PY(z), s = S(z), hs = hash(n), a = clamp(1.2 - z / ZFAR, .1, 1) * clamp((z - 1.3) / 2.5, .25, 1);
      if (z < 11) { const stf = sk.rain === 2 ? 1.9 : sk.wind > .9 ? 1.3 : 1; ctx.globalAlpha = Math.min(1, .6 * a * stf); for (let k2 = 0; k2 < 4; k2++) { const x = (frac(hs * (k2 + 1) * 3.37) * 2 - 1) * lim, len = stf * (.3 + frac(hs * 7.3 * (k2 + 2)) * .7) * Math.min(s, 120) * (.85 + .15 * Math.sin(t * 2 + n + k2)); ctx.drawImage(wv, PX(th.bank ? clamp(x, len * .5 / s - lim - .08, lim + .08 - len * .5 / s) : x, z) - len / 2 + Math.sin(t * 1.3 + n * 1.7 + k2) * s * .03, y - len * .07, len, len * .16); } ctx.globalAlpha = 1; }
      else { const h1 = clamp(s * .022, 1, 3); ctx.fillStyle = `rgba(255,255,255,${(.22 * a).toFixed(3)})`; for (let k2 = 0; k2 < 5; k2++) { const x = (frac(hs * (k2 + 1) * 3.37) * 2 - 1) * lim, len = (.2 + frac(hs * 7.3 * (k2 + 2)) * .7) * Math.min(s, 90); ctx.fillRect(PX(x, z) - len / 2, y, len, h1); } }
      if (0) { ctx.fillStyle = sk.glit; const gx = G.sunX + (frac(hs * 5.1 + Math.floor(t * 2) * .37) - .5) * W * (.05 + .5 / z), gw = Math.min(s, 80) * (.2 + frac(hs * 9) * .3), gx2 = th.bank ? clamp(gx, PX(-lim, z), PX(lim, z)) : gx; ctx.fillRect(gx2 - gw / 2, y, gw, clamp(s * .025, 1, 3.5)); }
    }
    if (G.rings.length) { ctx.strokeStyle = 'rgba(255,255,255,.7)'; for (const rg of G.rings) { const a = 1 - rg.a / rg.life; if (a <= 0 || rg.z < 1.3) continue; const s = S(rg.z), rr = (rg.r + rg.a * .32) * s; ctx.globalAlpha = a * .7; ctx.lineWidth = Math.max(1, s * .012); ctx.beginPath(); ctx.ellipse(PX(rg.x, rg.z), PY(rg.z), rr, rr * .26, 0, 0, TAU); ctx.stroke(); } ctx.globalAlpha = 1; }
  }
  if (th.lines.length) { ctx.strokeStyle = 'rgba(40,36,30,.5)'; ctx.lineWidth = 1; ctx.beginPath(); for (const l of th.lines) { ctx.moveTo(PX(l[0], ZFAR), PY(ZFAR) - S(ZFAR) * l[1]); ctx.lineTo(PX(l[0], 1.3), PY(1.3) - S(1.3) * l[1]); } ctx.stroke(); }
}
/* little things lying on and beside a land trail */
function landDecals(n0, sp, t) {
  const th = G.th, sk = th.sky, W = G.W, lk = th.lk;
  {
    const pw = th.pathW, beach = th.mode === 'beach', dp = th.dp, dg = th.dg, hill = RD.hill, bk = RD.banky;
    for (let j = 0; j < 40; j++) {
      const n = n0 + j, z1 = n * sp - G.dist + 1.1, z2 = z1 + sp; if (z2 < 1.3 || z1 > ZFAR) continue; const za = Math.max(z1, 1.3), y1 = PY(za), y2 = PY(z2), hs = hash(n), s = S(za);
      if (hill && hidden(za) > 1) continue;
      if (th.road && n % 2 === 0) { ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillStyle = 'rgba(255,214,90,.6)'; { ctx.beginPath(); ctx.moveTo(PX(-.022, za), y1); ctx.lineTo(PX(.022, za), y1); ctx.lineTo(PX(.022, z2), y2); ctx.lineTo(PX(-.022, z2), y2); ctx.fill(); } }
      if (lk.wash && z1 > 1.3 && hash(n * 1.7 + 3) < .15) washOver(n, hs, z1, sp, t);      /* 60_visual.js */
      if (z1 < 11 && z1 > 1.3) {
        if (hs > .72) { const a = dp[(hs * 97 | 0) % dp.length], d0 = a[(hs * 31 | 0) % a.length], w = d0.ww * s, h = d0.wh * s; ctx.drawImage(d0.lv[z1 < 6 ? 0 : 1], PX((frac(hs * 5.7) * 2 - 1) * pw * .86, za) - w / 2, y1 - h, w, h); }
        for (let k2 = z1 < 3 ? 2 : (n & 1); k2 < 5; k2++) { const sd = (k2 + n) % 2 ? 1 : -1, ed = k2 < 2 && !beach; let x = ed ? sd * (pw + .02 + frac(hs * (k2 + 3) * 1.9) * .16) : sd * (pw + .3 + frac(hs * (k2 + 3) * 1.9) * (k2 < 4 ? 4.6 : 1.4)); if (bk && k2 > 2) { const b = prf(sd < 0 ? RD.pbl : RD.pbr, G.dist + za); if (b > .15) x = sd * (RD.bx + .5 + (k2 - 3) * .12); } if (beach && (x < -th.seaIn - .3 || th.sea2 && x > th.sea2 - .4)) continue; if (th.road && ed) continue; const a = ed ? dg[0] : dg[(hs * 53 * (k2 + 1) | 0) % dg.length], d0 = a[(hs * 211 * (k2 + 1) | 0) % a.length], w = d0.ww * s, h = d0.wh * s, xs = PX(x, za); if (xs < -w || xs > W + w) continue; ctx.drawImage(d0.lv[z1 < 6 ? 0 : 1], xs - w / 2, y1 - h - (bk ? bankAt(x, G.dist + za) * s : 0), w, h); }
      } else { ctx.fillStyle = 'rgba(30,45,20,.16)'; for (let k2 = 0; k2 < 4; k2++) { const x = (pw + .3 + frac(hs * (k2 + 3) * 1.9) * 5) * (k2 % 2 ? 1 : -1); if (beach && (x < -th.seaIn || th.sea2 && x > th.sea2 - .4)) continue; ctx.fillRect(PX(x, za), y1, s * .12, Math.max(1, s * .025)); } }
    }
  }
}
function drawSprite(o) {
  const z = o.z, sp = o.sp, sz = S(z), s = sz * o.sc, w = sp.ww * s, h = sp.wh * s, x = PX(o.x, z);
  if (x + w * .5 < -40 || x - w * .5 > G.W + 40) return;
  const th = G.th; let y = PY(z); if (o.lift) y -= o.lift * sz;
  const hid = RD.hill ? hidden(z) - (o.lift || 0) * sz : 0; if (hid >= h * .95) return;         // beyond a crest: hidden, or only its top shows
  if (z > ZFAR - 3) ctx.globalAlpha = clamp((ZFAR - z) / 3, 0, 1);
  if (hid > 1) { const im = sp.lv[z < 7 ? 0 : z < 11 ? 1 : z < 15.5 ? 2 : 3], f = 1 - hid / (h * .985); ctx.drawImage(im, 0, 0, im.width, im.height * f, x - w / 2, y - h * .985, w, h * f); ctx.globalAlpha = 1; return; }
  if (sp.un && z < (th.water ? 13 : sp.wh < .95 ? 6 : 10) && !o.ns) {
    if (sp.wat) ctx.drawImage(sp.un, x - w / 2, y + h * .015 - h * (1 - sp.wl) * 1.8, w, h * .8);
    else ctx.drawImage(sp.un, x - w / 2 - sp.upad * w, y - 1, w * sp.uwr, h * Math.min(th.shK, 1.5 * sz / h));
  }
  if (sp.bob && !G.reduce) y += Math.sin(G.t * 1.7 + o.ph) * s * .02;
  const im = sp.lv[z < 7 ? 0 : z < 11 ? 1 : z < 15.5 ? 2 : 3];
  if (o.fl) { const d = G.dpr; ctx.setTransform(-d, 0, 0, d, (x + G.ox) * d, (y + G.oy) * d); ctx.drawImage(im, -w / 2, -h * .985, w, h); baseT(); }
  else if (sp.sw && z < (th.water ? 7 : 5.5) && G.wind) {                       /* wind: the plant is drawn in three slices, the upper ones nudged sideways */
    const dx = Math.sin(G.t * 1.7 + o.ph) * sp.sw * G.wind * h, iw = im.width, ih = im.height, x0 = x - w / 2, y0 = y - h * .985;
    ctx.drawImage(im, 0, 0, iw, ih * .34, x0 + dx, y0, w, h * .34); ctx.drawImage(im, 0, ih * .34, iw, ih * .3, x0 + dx * .45, y0 + h * .34, w, h * .3); ctx.drawImage(im, 0, ih * .64, iw, ih * .36, x0, y0 + h * .64, w, h * .36);
  } else ctx.drawImage(im, x - w / 2, y - h * .985, w, h);
  ctx.globalAlpha = 1;
}
/* fit text into a box; returns font size, lines and sx (1, or a sideways squeeze for one long word when cond is given, e.g. .76) */
function fitText(k, text, maxW, maxLines, big, small, weight, cond) {
  const parts = text.match(/[^\s-]+[\s-]*/g) || [text]; let alt = null;
  for (let size = big; size >= small; size -= 2) {
    k.font = `${weight || 800} ${size}px ${FONT}`; const lines = []; let cur = '', wid = 0;
    for (const p of parts) { if (cur && k.measureText((cur + p).trim()).width > maxW) { lines.push(cur.trim()); cur = p; } else cur += p; }
    if (cur.trim()) lines.push(cur.trim());
    if (lines.length > maxLines) continue; for (const l of lines) wid = Math.max(wid, k.measureText(l).width);
    if (wid <= maxW) { if (alt && alt.size * Math.sqrt(alt.sx) > size * 1.05) { k.font = `${weight || 800} ${alt.size}px ${FONT}`; return alt; } return { size, lines, sx: 1 }; }
    if (cond && !alt && wid * cond <= maxW) alt = { size, lines, sx: maxW / wid };
  }
  if (alt) { k.font = `${weight || 800} ${alt.size}px ${FONT}`; return alt; }
  k.font = `${weight || 800} ${small}px ${FONT}`; return { size: small, lines: [text], sx: Math.min(1, maxW / k.measureText(text).width) };
}
/* a carved cedar sign: picture + English, or a word in the language. state: undefined | 'right' | 'wrong' */
function makeSign(opt, kind, state) {
  const c = mkc(600, 700), k = c.getContext('2d'), water = G.th.water; c.st = state || ''; let g; k.scale(2, 2);
  if (water) { E(k, 150, 328, 132, 13, 'rgba(255,255,255,.4)'); k.fillStyle = '#6f5038'; k.beginPath(); k.roundRect(26, 300, 248, 30, 15); k.fill(); k.fillStyle = '#9a7654'; k.beginPath(); k.roundRect(34, 303, 232, 9, 4); k.fill(); E(k, 30, 315, 7, 13, '#b89a78'); }
  for (const x of [52, 228]) { k.fillStyle = '#5a3219'; k.fillRect(x, 250, 20, 86); k.fillStyle = '#7d4a28'; k.fillRect(x, 250, 6, 86); }
  k.fillStyle = 'rgba(30,14,4,.3)'; k.beginPath(); k.roundRect(12, 14, 284, 284, 26); k.fill();                        // soft drop shadow
  g = k.createLinearGradient(0, 0, 0, 290); g.addColorStop(0, '#d7a064'); g.addColorStop(1, '#a5653a'); k.fillStyle = g; k.beginPath(); k.roundRect(6, 6, 288, 284, 26); k.fill();
  k.save(); k.clip(); k.strokeStyle = 'rgba(90,50,25,.2)'; k.lineWidth = 2; for (let y = 16; y < 290; y += 13) { k.beginPath(); k.moveTo(6, y); k.bezierCurveTo(90, y - 6 + (y % 5), 200, y + 7 - (y % 7), 294, y - 2); k.stroke(); }
  E(k, 34, 262, 9, 5, 'rgba(90,50,25,.3)'); E(k, 270, 30, 8, 4, 'rgba(90,50,25,.3)'); k.fillStyle = 'rgba(255,230,190,.3)'; k.fillRect(6, 6, 288, 7); k.fillStyle = 'rgba(40,18,6,.25)'; k.fillRect(6, 281, 288, 9); k.restore();
  const right = state === 'right', wrong = state === 'wrong';
  k.lineWidth = right ? 12 : 8; k.strokeStyle = right ? '#ffd23f' : wrong ? '#6a4a40' : '#5a3219'; k.beginPath(); k.roundRect(6, 6, 288, 284, 26); k.stroke();
  if (right) { k.lineWidth = 3; k.strokeStyle = '#fff6c8'; k.beginPath(); k.roundRect(3, 3, 294, 290, 28); k.stroke(); }
  k.fillStyle = 'rgba(60,30,12,.45)'; k.beginPath(); k.roundRect(17, 18, 266, 264, 19); k.fill();                          // carved recess
  k.fillStyle = right ? '#f3f8df' : '#f9f1df'; k.beginPath(); k.roundRect(19, 21, 262, 258, 17); k.fill();
  k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillStyle = '#24140a';
  const put = (f, cy, lh) => f.lines.forEach((l, i) => { k.save(); k.translate(150, cy + (i - (f.lines.length - 1) / 2) * f.size * lh); k.scale(f.sx, 1); k.fillText(l, 0, 0); k.restore(); });
  /* the largest text that fits the carved panel: width and height. Large text (Settings) lets labels grow where there is room. */
  const lg = save.big, fitBox = (text, maxW, maxLines, big, small, cond, lh, maxH) => { let f; for (let b = big; b >= small; b -= 2) { f = fitText(k, text, maxW, maxLines, b, small, 800, cond); if (f.lines.length * f.size * lh <= maxH) break; } k.font = `800 ${f.size}px ${FONT}`; return f; };
  if (kind === 'm' && /^\d+$/.test(opt.meaning)) k.drawImage(Icons.get(opt.meaning, 512, opt.category), 150 - 120, 150 - 120, 240, 240);
  else if (kind === 'm') {
    const f = fitBox(opt.meaning, 244, 2, lg ? 76 : 64, 26, .68, 1, lg ? 124 : 112), two = f.lines.length > 1, th = f.lines.length * f.size, ic = Math.min(150, 236 - th), top = 24 + (236 - th - ic) * .3;
    k.drawImage(Icons.get(opt.meaning, 512, opt.category), 150 - ic / 2, top, ic, ic); put(f, 274 - (two ? 8 : 12) - th / 2, 1.0);
  } else put(fitBox(opt.word, lg ? 246 : 242, 3, lg ? 96 : 78, 22, .78, 1.24, 200), 150, 1.24);
  if (wrong) { k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(60,52,62,.42)'; k.fillRect(0, 0, 300, 350); }
  return c;
}
/* tick / cross badge: sits on the sign's top right corner, outside the words. x, y, r as parts of the sign's width */
const BADGE = { x: 281 / 300, y: 17 / 300, r: 33 / 300 };
function drawGate(o) {
  const th = G.th, z = o.z, s = S(z), w = s * .965, h = w * 350 / 300, y0 = PY(z), lift = th.water ? 0 : s * .2, y = y0 - lift, a = clamp((ZFAR - z) / 6, 0, 1), hold = !o.done && o.chosen == null && G.run && G.run.state === 'hold';
  if (o.done && o.t0 == null) o.t0 = G.t; const dt = o.done ? G.t - o.t0 : 0, mv = !G.reduce;
  for (let i = 0; i < 3; i++) {
    const c = o.signs[i], st = c.st, x = PX(i - 1, z), bob = th.water && mv ? Math.sin(G.t * 1.7 + i * 2) * s * .012 : 0; let al = a;
    if (o.cut === i) al *= .2;                              // an ember faded this wrong sign out
    if (o.done && !st) al *= Math.max(.5, 1 - dt * 2);
    ctx.globalAlpha = al;
    if (lift) { ctx.fillStyle = `rgba(10,16,30,${th.sky.sa})`; ctx.beginPath(); ctx.ellipse(x + (th.L ? clamp((x - G.sunX) / G.H, -.5, .5) * w * .3 : 0), y0 + w * .03 * (1 + th.shK * 2), w * .44, w * .04 * (1 + th.shK * 2.5), 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5a3219'; ctx.fillRect(x - w * .327, y - h * .1, w * .067, lift + h * .1); ctx.fillRect(x + w * .26, y - h * .1, w * .067, lift + h * .1); }
    if (o.glow === i) { const p = mv ? .75 + .25 * Math.sin(G.t * 9) : .9; ctx.globalAlpha = a * p; ctx.drawImage(G.glow, x - w * 1.0, y - h * 1.1, w * 2, h * 1.5); if (mv) { ctx.save(); ctx.translate(x, y - h * .56); ctx.rotate(G.t * .6); ctx.drawImage(G.ray, -w * 1.15, -w * 1.15, w * 2.3, w * 2.3); ctx.restore(); } ctx.globalAlpha = al; }
    if (st === 'right') { const sc = 1.06 + (mv ? .1 * Math.exp(-dt * 5) * Math.cos(dt * 16) : 0), sx = x - w * sc / 2, sy = y - h * .97 * sc + bob - (mv ? Math.abs(Math.sin(Math.min(dt, .5) * TAU)) * s * .05 * Math.exp(-dt * 3) : 0); ctx.drawImage(c, sx, sy, w * sc, h * sc); const b = w * sc * BADGE.r * 2; ctx.drawImage(G.bOk, sx + w * sc * BADGE.x - b / 2, sy + w * sc * BADGE.y - b / 2, b, b); }
    else if (st === 'wrong') { const u = mv ? Math.min(1, dt * 5) : 1, b = w * BADGE.r * 2; ctx.save(); ctx.translate(x, y + bob + u * s * .03); ctx.rotate((i === 0 ? -1 : 1) * .07 * u); ctx.drawImage(c, -w / 2, -h * .97, w, h); ctx.drawImage(G.bNo, -w / 2 + w * BADGE.x - b / 2, -h * .97 + w * BADGE.y - b / 2, b, b); ctx.restore(); }
    else ctx.drawImage(c, x - w / 2, y - h * .97 + bob + (hold && mv ? Math.sin(G.t * 3 + i * .9) * s * .012 : 0), w, h);
  }
  ctx.globalAlpha = 1;
}
function drawCamp(o) {
  const th = G.th, sk = th.sky, z = o.z, s = S(z), x = PX(0, z), y = PY(z), a = clamp((ZFAR - z) / 6, 0, 1), mv = !G.reduce, t = G.t; ctx.globalAlpha = a;
  const tn = c => mix(c, sk.tint[0], sk.tint[1] * .5);
  if (th.water) { E(ctx, x, y + s * .1, s * 3.7, s * .42, 'rgba(255,255,255,.4)'); E(ctx, x, y + s * .06, s * 3.5, s * .36, tn('#c9b58a')); E(ctx, x, y + s * .0, s * 3.2, s * .27, tn('#eadcb2')); }
  else E(ctx, x, y + s * .02, s * 1.9, s * .2, 'rgba(60,40,20,.25)');
  const fl = mv ? 1 + Math.sin(t * 11) * .06 + Math.sin(t * 17.3) * .04 : 1, B = o.lit || o.big ? 1.55 : 1;     // a well-fed fire burns tall and bright
  ctx.globalAlpha = a * (.75 + .2 * (fl - 1) * 8); ctx.drawImage(G.glow, x - s * 2.6, y - s * .42, s * 5.2, s * .95);                 // warm light on the ground
  ctx.globalAlpha = a; ctx.drawImage(G.glow, x - s * 1.7 * B, y - s * (1.2 + .8 * B), s * 3.4 * B, s * 2.8 * B);
  const lg = th.sp.log[0];
  for (const d of [-1, 1]) { const lx = x + d * s * 1.25, lw = s * 1.15, lh = lw * .27; E(ctx, lx, y + s * .02, lw * .5, lh * .22, 'rgba(0,0,0,.25)'); ctx.drawImage(lg.cv, lx - lw / 2, y - lh * .9, lw, lh); }
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, sx = x + Math.cos(an) * s * .5, sy = y + Math.sin(an) * s * .1; if (Math.sin(an) > -.3) continue; E(ctx, sx, sy, s * .09, s * .06, '#6f6a64'); }
  ctx.save(); ctx.translate(x, y); ctx.rotate(.25); ctx.fillStyle = '#4a2c1a'; ctx.beginPath(); ctx.roundRect(-s * .4, -s * .1, s * .8, s * .14, s * .06); ctx.fill(); ctx.rotate(-.5); ctx.fillStyle = '#6a4024'; ctx.beginPath(); ctx.roundRect(-s * .4, -s * .1, s * .8, s * .14, s * .06); ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(x - s * .1, y - s * .05); ctx.scale(s / 70 * .8 * fl * B, s / 70 * .8 * (2 - fl) * B); Icons.flame(ctx, 0, 0, 1); ctx.restore();
  ctx.save(); ctx.translate(x + s * .04, y - s * .03); ctx.scale(s / 70 * 1.15 * (2 - fl) * B, s / 70 * 1.15 * fl * B); Icons.flame(ctx, 0, 0, 1); ctx.restore();
  if (B > 1) { ctx.save(); ctx.translate(x + s * .2, y - s * .04); ctx.scale(s / 70 * .9 * fl, s / 70 * 1.2 * (2 - fl)); Icons.flame(ctx, 0, 0, 1); ctx.restore(); }
  for (let i = 0; i < 9; i++) { const an = i / 9 * TAU, sx = x + Math.cos(an) * s * .5, sy = y + Math.sin(an) * s * .1; if (Math.sin(an) <= -.3) continue; E(ctx, sx, sy, s * .1, s * .065, i % 2 ? '#8a857e' : '#75706a'); E(ctx, sx - s * .02, sy - s * .02, s * .05, s * .025, 'rgba(255,220,160,.5)'); }
  ctx.globalAlpha = 1;
  if (z < 10 && mv && G.parts.length < 150) {
    if (Math.random() < .35 * B) G.parts.push({ x: x + (Math.random() - .5) * s * .3 * B, y: y - s * .6 * B, vx: (Math.random() - .5) * 26, vy: -40 - Math.random() * 60, life: 1.4, max: 1.4, size: 1.6 + Math.random() * 2.2, col: Math.random() < .5 ? '#ffcf6a' : '#ff9a3a' });
    if (Math.random() < .08) G.parts.push({ x: x + (Math.random() - .5) * s * .2, y: y - s * .9, vx: 8 + Math.random() * 10, vy: -22 - Math.random() * 14, life: 2.4, max: 2.4, size: s * .12, gr: .9, im: G.puff, a: .22 });
  }
}
const WEAR0 = {};
/* a canoe-paddle blade; kind: undefined = the rounded blade the game always had, 'notch' = notched at the tip, 'point' = pointed */
function bladeAt(c, x, y, rx, ry, rot, col, kind) {
  if (!kind) { E(c, x, y, rx, ry, col, rot); return; }
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath(); c.moveTo(0, -ry);
  if (kind === 'notch') { c.bezierCurveTo(rx * 1.1, -ry * .6, rx * 1.25, ry * .3, rx * 1.05, ry * 1.05); c.quadraticCurveTo(0, ry * .5, -rx * 1.05, ry * 1.05); c.bezierCurveTo(-rx * 1.25, ry * .3, -rx * 1.1, -ry * .6, 0, -ry); }
  else { c.bezierCurveTo(rx * 1.5, -ry * .5, rx * 1.1, ry * .35, 0, ry * 1.3); c.bezierCurveTo(-rx * 1.1, ry * .35, -rx * 1.5, -ry * .5, 0, -ry); }
  c.fill(); c.restore();
}
/* what the traveller wears and paddles is chosen at Camp (wear.js fills G.wear); with nothing chosen every part falls back to the look the game always had */
function hatAt(ctx, hx, hy2, r) { const W = G.wear, im = W && W.hat !== undefined ? W.hat : G.hat; if (im) ctx.drawImage(im, hx - r * 1.07, hy2 - r * 1.03, r * 2.14, r * 1.6); }
/* pv (Camp only): draw the same traveller, standing still, on another canvas: {c, s, x, y, th:{water, mode}} */
function drawPlayer(pv) { drawTraveller(pv ? pv.c : ctx, pv); }
function drawTraveller(ctx, pv) {
  const W = G.wear || WEAR0, shirt = W.coat || G.shirt, shSh = W.coat ? 'rgba(0,0,0,.16)' : G.shirtSh, still = !!pv || G.reduce;
  const th = pv ? pv.th : G.th, water = th.water, s = pv ? pv.s : S(ZP) * (water ? .72 : .64) * G.pfit, x = pv ? pv.x : PX(G.px, ZP), y = pv ? pv.y : PY(ZP), moving = !pv && G.v > .2, t = pv ? 0 : G.t, lean = pv ? 0 : clamp((G.lane - G.px) * .22, -.25, .25), ch = pv ? 0 : G.cheer, up = ch > 0 ? Math.sin(Math.min(1, (1 - ch) * 2.2) * Math.PI) : 0;
  ctx.save(); ctx.translate(x, y);
  if (water) {
    const bob = still ? 0 : Math.sin(t * 2.1) * s * .012; ctx.translate(0, bob); ctx.rotate(lean * .6 + (still ? 0 : Math.sin(t * 1.3) * .012));
    if (moving) { ctx.lineCap = 'round'; for (let i = 0; i < 2; i++) { ctx.strokeStyle = `rgba(255,255,255,${.38 - i * .18})`; ctx.lineWidth = s * (.02 - i * .006); ctx.beginPath(); for (const d of [-1, 1]) { ctx.moveTo(d * s * (.24 + i * .05), s * (.0 + i * .08)); ctx.quadraticCurveTo(d * s * (.3 + i * .08), s * .2, d * s * (.4 + i * .12 + .03 * Math.sin(t * 5 + i)), s * (.3 + i * .05)); } ctx.stroke(); } }
    E(ctx, 0, s * .08, s * .32, s * .2, 'rgba(8,22,40,.28)');
    ctx.drawImage((th.mode === 'river' ? W.hullR : W.hull) || G.hull, -s * .28, -s * .81, s * .56, s * 1.05);
    const ph = t * (moving ? 3.1 : 1.2), side = pv || Math.sin(ph) > 0 ? 1 : -1, pull = Math.abs(Math.sin(ph));
    if (moving && side !== G.stroke) { G.stroke = side; Snd.play('paddle'); if (!G.reduce) { for (let i = 0; i < 6; i++) G.parts.push({ x: x + side * s * .36, y: y - s * .08, vx: side * (10 + Math.random() * 40), vy: -30 - Math.random() * 60, g: 240, life: .5, max: .5, size: 1.5 + Math.random() * 2, col: '#fff' }); G.rings.push({ x: G.px + side * .36 * s / S(ZP), z: ZP + .12, a: 0, life: 1.3, r: .06 }); } }
    ctx.lineCap = 'round';
    if (up > .05) {                                           /* paddle held up high: a little cheer */
      const py = -s * (.62 + .14 * up); ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = s * .03; ctx.beginPath(); ctx.moveTo(-s * .34, py); ctx.lineTo(s * .3, py); ctx.stroke(); bladeAt(ctx, s * .36, py, s * .045, s * .1, -Math.PI / 2, G.blade, W.pad);
      ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(-s * .13, -s * .44, s * .26, s * .34, s * .1); ctx.fill(); if (W.body) wearBody(ctx, W.body, s, -s * .44, .13, .34, shirt); ctx.strokeStyle = shirt; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.moveTo(-s * .1, -s * .38); ctx.lineTo(-s * .2, py + s * .02); ctx.moveTo(s * .1, -s * .38); ctx.lineTo(s * .2, py + s * .02); ctx.stroke(); E(ctx, -s * .2, py, s * .04, s * .04, '#b9805a'); E(ctx, s * .2, py, s * .04, s * .04, '#b9805a');
    } else {
      const hx = side * s * .34, hyy = -s * .34 + pull * s * .22;
      ctx.strokeStyle = '#7a4a26'; ctx.lineWidth = s * .03; ctx.beginPath(); ctx.moveTo(-side * s * .04, -s * .52); ctx.lineTo(hx, hyy + s * .16); ctx.stroke(); bladeAt(ctx, hx + side * s * .012, hyy + s * .22, s * .045, s * .1, side * .25, G.blade, W.pad);
      ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(-s * .13, -s * .44, s * .26, s * .34, s * .1); ctx.fill(); ctx.fillStyle = shSh; ctx.beginPath(); ctx.roundRect(s * .03, -s * .44, s * .1, s * .34, s * .05); ctx.fill(); if (W.body) wearBody(ctx, W.body, s, -s * .44, .13, .34, shirt);
      ctx.strokeStyle = shirt; ctx.lineWidth = s * .07; ctx.beginPath(); ctx.moveTo(side * s * .1, -s * .38); ctx.lineTo(hx * .78, hyy + s * .02); ctx.moveTo(-side * s * .1, -s * .38); ctx.lineTo(side * s * .02, -s * .5); ctx.stroke(); E(ctx, hx * .8, hyy + s * .03, s * .038, s * .038, '#b9805a');
    }
    E(ctx, 0, -s * .5, s * .085, s * .085, '#1d1410'); hatAt(ctx, 0, -s * .53, s * .2);
  } else {
    const gr = RD.hilly && !still ? clamp(prf(RD.pgr, G.dist + ZP) * (1 - RD.cb), -.3, .3) : 0, ph = t * (moving ? 9 + gr * 5 : 0), sw = Math.sin(ph), hop = up * s * .16, bob = (moving ? Math.abs(Math.cos(ph)) * s * .02 : 0) + hop;      // gr: the grade underfoot
    if (!pv && th.L && th.shK > .3) E(ctx, clamp((x - G.sunX) / G.H, -.6, .6) * s * .4, s * .2 * th.shK, s * .15, s * .3 * th.shK, `rgba(10,16,30,${th.sky.sa * .4})`);
    E(ctx, 0, 0, s * (.24 - up * .05), s * .06, 'rgba(0,0,0,.28)'); ctx.rotate(lean * .4); if (gr && moving) ctx.scale(1, 1 - gr * .14);
    if (moving && (sw > 0 ? 1 : -1) !== G.stroke) { G.stroke = sw > 0 ? 1 : -1; Snd.play('step'); if (!G.reduce && !th.road && G.parts.length < 150) G.parts.push({ x: x + G.stroke * s * .08, y: y - s * .02, vx: G.stroke * 8, vy: -8, life: .5, max: .5, size: s * .07, gr: 2.2, im: G.puff, a: th.sky.rain ? .15 : .4 }); }
    for (const d of [-1, 1]) { const lf = Math.max(0, sw * d) * s * .07 * (1 - gr * 1.3); ctx.fillStyle = d < 0 ? '#343a58' : '#2a3048'; ctx.beginPath(); ctx.roundRect(d * s * .075 - s * .055, -s * .36 - bob, s * .11, s * .34 - lf + hop * .2, s * .04); ctx.fill(); E(ctx, d * s * .075, -s * .02 - lf - bob + hop * .2, s * .068, s * .038, '#3a2416'); }
    const ay = -s * .66 - bob; ctx.strokeStyle = shirt; ctx.lineWidth = s * .075; ctx.lineCap = 'round';
    for (const d of [-1, 1]) { const ex = up > .05 ? d * s * (.2 + .1 * up) : d * s * .2 + sw * d * s * .02, ey = up > .05 ? ay - s * .3 * up : -s * .4 - bob - sw * d * s * .05; ctx.beginPath(); ctx.moveTo(d * s * .15, ay); ctx.lineTo(ex, ey); ctx.stroke(); E(ctx, ex, ey + (up > .05 ? -s * .02 : s * .02), s * .04, s * .04, '#b9805a'); }
    ctx.fillStyle = shirt; ctx.beginPath(); ctx.roundRect(-s * .16, -s * .72 - bob, s * .32, s * .4, s * .11); ctx.fill(); ctx.fillStyle = shSh; ctx.beginPath(); ctx.roundRect(s * .04, -s * .72 - bob, s * .12, s * .4, s * .06); ctx.fill(); if (W.body) wearBody(ctx, W.body, s, -s * .72 - bob, .16, .4, shirt);
    if (W.carry) wearCarry(ctx, W.carry, s, -bob); else if (W.carry !== 0) { ctx.fillStyle = W.pk1 || '#3d6a66'; ctx.beginPath(); ctx.roundRect(-s * .105, -s * .66 - bob, s * .21, s * .27, s * .06); ctx.fill(); ctx.fillStyle = W.pk2 || '#4f827c'; ctx.beginPath(); ctx.roundRect(-s * .075, -s * .52 - bob, s * .15, s * .1, s * .03); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-s * .105, -s * .64 - bob, s * .04, s * .22); }
    E(ctx, 0, -s * .8 - bob, s * .095, s * .1, '#1d1410'); hatAt(ctx, 0, -s * .84 - bob, s * .23);
  }
  ctx.restore();
}
/* drifting mist lies over the far scenery but behind anything near (the signs and their words stay clear) */
function drawMist() { const sk = G.th.sky; if (!sk.mist || !G.fogB) return; const d = G.dpr, fw = G.fogB.width, t = G.t; ctx.setTransform(1, 0, 0, 1, 0, 0); if (RD.on) ctx.globalAlpha = .3 + .7 * (.5 + .5 * Math.cos(G.dist * .09)); for (let i = 0; i < 2; i++) ctx.drawImage(G.fogB, Math.round(frac((G.reduce ? 0 : t) * .012 * (i + 1) + i * .43) * (cv.width + fw) - fw), Math.round((G.hy - 34 + i * 40) * d)); ctx.globalAlpha = 1; baseT(); }
function drawWeather(dt) {
  const th = G.th, sk = th.sky, W = G.W, H = G.H, t = G.t;
  if (sk.rain) {
    const n = sk.rain === 2 ? 90 : 55, sl = sk.rain === 2 ? .35 : .12; ctx.strokeStyle = 'rgba(225,238,248,.42)'; ctx.lineWidth = 1.3; ctx.beginPath(); for (let i = 0; i < n; i++) { const x = frac(hash(i) + t * (.25 + hash(i + 50) * .2) * sl) * (W + 80) - 40, y = frac(hash(i + 9) + t * (1.5 + hash(i + 3) * .9)) * H, l = 14 + hash(i + 5) * 16; ctx.moveTo(x, y); ctx.lineTo(x + l * sl, y + l); } ctx.stroke();
    ctx.strokeStyle = 'rgba(235,244,250,.5)'; ctx.lineWidth = 1; ctx.beginPath(); const fr = Math.floor(t * 9); for (let i = th.water && !G.reduce && typeof tideRain === 'function' ? 12 : 0; i < 12; i++) { const hs = hash(fr * 13 + i * 7), u = hash(fr + i * 3.3), y = G.hy + 20 + u * u * (H - G.hy - 20), x = hs * W, rr = 2 + u * 5 * frac(t * 9); ctx.moveTo(x + rr, y); ctx.ellipse(x, y, rr, rr * .3, 0, 0, TAU); } ctx.stroke();
  }
  if (th.mode !== 'bay' && sk.rim > .15 && !sk.stars && !G.reduce) { ctx.fillStyle = 'rgba(255,240,190,.75)'; for (let i = 0; i < 12; i++) { const x = frac(hash(i * 3 + 1) + t * .012 * (i % 3 + 1)) * W, y = G.hy * .9 + hash(i * 7) * (H - G.hy) * .8 + Math.sin(t * .8 + i * 2) * 12, s2 = 1.4 + hash(i) * 1.6; ctx.globalAlpha = .35 + .35 * Math.sin(t * 1.7 + i * 1.9); ctx.fillRect(x, y, s2, s2); } ctx.globalAlpha = 1; }
  if (sk.rain === 2 && !G.reduce) { if (G.flash > 0) { ctx.fillStyle = `rgba(235,240,255,${(Math.sin(Math.min(1, G.flash) * Math.PI) * .1).toFixed(3)})`; ctx.fillRect(0, 0, W, H); G.flash -= dt * 2.5; } else if (Math.random() < dt / 9) G.flash = 1; }
}
function render(dt) {
  G.ox = G.oy = 0; if (G.shake > 0) { G.ox = (Math.random() - .5) * G.shake * 10; G.oy = (Math.random() - .5) * G.shake * 8; G.shake -= dt * 3; } baseT();
  drawGround();
  const list = G.objs, th = G.th; list.sort((a, b) => b.z - a.z); let drawn = false, mist = false;
  for (const o of list) {
    if (!mist && o.z < 7.5) { drawMist(); mist = true; }
    if (!drawn && o.z < ZP) { drawPlayer(); drawn = true; }
    if (o.k === 'sc') drawSprite(o);
    else if (o.k === 'gate') drawGate(o);
    else if (o.k === 'camp') drawCamp(o);
    else if (o.k === 'spark') { if (o.hit || RD.hill && hidden(o.z) > S(o.z) * .4) continue; const s = S(o.z), x = PX(o.x, o.z), y0 = PY(o.z), y = y0 - s * (.34 + (G.reduce ? 0 : Math.sin(G.t * 4 + o.z) * .05)), w = s * (o.big ? .95 : .5) * (1 + (G.reduce ? 0 : .08 * Math.sin(G.t * 7 + o.x))); ctx.globalAlpha = clamp((ZFAR - o.z) / 6, 0, 1); E(ctx, x, y0, w * .22, w * .05, th.water ? 'rgba(255,240,170,.35)' : 'rgba(0,0,0,.18)'); ctx.drawImage(G.star, x - w / 2, y - w / 2, w, w); ctx.globalAlpha = 1; }
    else if (o.draw) o.draw(o);
    else if (o.k === 'log') { const s = S(o.z), w = s * .98, h = w * .27, x = PX(o.x, o.z), y = PY(o.z); E(ctx, x, y, w * .56, h * .3, th.water ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.25)'); ctx.drawImage(o.sp.cv, x - w / 2, y - h * .92 + (th.water && !G.reduce ? Math.sin(G.t * 2 + o.z) * s * .012 : 0), w, h); }
  }
  if (!mist) drawMist();
  if (!drawn) drawPlayer();
  if (RD.can) roadOver();
  for (const p of G.parts) {
    const a = clamp(p.life / p.max, 0, 1);
    if (p.star) { ctx.globalAlpha = a; ctx.drawImage(G.star, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2); }
    else if (p.im) { const sz = p.size * (1 + (p.gr || 0) * (p.max - p.life)); ctx.globalAlpha = a * (p.a || 1); ctx.drawImage(p.im, p.x - sz, p.y - sz, sz * 2, sz * 2); }
    else { ctx.globalAlpha = a; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * .56, 0, TAU); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  if (G.hooks) for (const h of G.hooks) h(dt);
  drawWeather(dt);
}
function burst(x, y, n, star) {
  for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = 60 + Math.random() * 260; G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120, g: 420, life: .7 + Math.random() * .5, max: 1.2, size: star ? 6 + Math.random() * 9 : 2 + Math.random() * 3, col: '#ffd45a', star }); }
}
function stepWorld(dt) {
  const th = G.th;
  G.v = lerp(G.v, G.vT, 1 - Math.exp(-dt * 5)); const dz = G.v * dt; G.dist += dz;
  G.px = lerp(G.px, G.lane, 1 - Math.exp(-dt * 15)); G.camX = lerp(G.camX, G.px * .12, 1 - Math.exp(-dt * 6));
  if (G.cheer > 0) G.cheer = Math.max(0, G.cheer - dt * 1.25);
  for (const o of G.objs) o.z -= dz;
  G.objs = G.objs.filter(o => o.z > 1.22 && !o.dead);
  G.spawnAt -= dz; while (G.spawnAt <= 0) { spawnScenery(ZFAR); G.spawnAt += th.density * (.6 + Math.random() * .8); }
  for (const rw of th.rows) { rw.next -= dz; while (rw.next <= 0) { place(rw, rw.x, ZFAR + rw.next, true); rw.next += rw.gap; } }
  if (G.rings.length) { for (const rg of G.rings) { rg.z -= dz; rg.a += dt; } if (G.rings[0].a > G.rings[0].life) G.rings.shift(); }
  for (const p of G.parts) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.g) p.vy += p.g * dt; }
  if (G.parts.length) G.parts = G.parts.filter(p => p.life > 0);
  roadStep(dt);
}

/* king tide storm: waves breaking and throwing spray along the shore and out on the bay */
function drawSpray() {
  const th = G.th; if (!th || !th.sky || th.sky.rain !== 2 || G.reduce || G.paused || !(th.water || th.mode === 'beach')) return; const t = G.t;
  for (let i = 0; i < 4; i++) {
    const v = t * .36 + i * .27, ph = frac(v), hs = hash(Math.floor(v) * 7 + i * 13), side = hs > .5 ? 1 : -1, z = 3.5 + frac(hs * 9.7) * 8;
    const x = th.water ? side * (th.bank ? th.bank - .25 : 2.3 + frac(hs * 4.1) * 2.5) : (side > 0 && th.sea2 ? th.sea2 + .3 : (th.seaX || -4.4) - .3);
    const s = S(z), X = PX(x, z), Y = PY(z), up = Math.sin(ph * Math.PI), a = (1 - ph) * .9;
    E(ctx, X, Y, s * .9 * (.4 + ph), s * .09, `rgba(255,255,255,${(a * .55).toFixed(3)})`); ctx.fillStyle = `rgba(244,249,255,${a.toFixed(3)})`;
    for (let j = 0; j < 16; j++) { const u = frac(hs * (j + 2) * 5.3), w = frac(hs * (j + 5) * 3.1); ctx.beginPath(); ctx.arc(X + (u - .5) * s * 1.7 * (.35 + ph), Y - up * s * (.4 + w * 1.5), s * (.045 + w * .08) * (1 - ph * .5), 0, TAU); ctx.fill(); }
  }
}
(G.hooks || (G.hooks = [])).push(drawSpray);

/* ---------- recorded words: real speakers only ----------
   The game ships with NO recordings. When the Tribe's Education Department adds real recordings (see recordings/README.txt),
   build.py copies them to an "audio" folder beside the page and writes one line, LQ_RECORDINGS, above this file. Only then does a
   word get w.audio, and only then does its card show the Listen button that screens.js already has. Never text-to-speech.
   - Nothing is loaded when the game starts. A recording is fetched when the player taps Listen, and not before.
   - A missing or broken file is silent: no message, no error, the game sound comes straight back.
   - One voice at a time. Tapping Listen again starts the same word from the beginning.
   - Sound switched off in Settings means no voice either (a short note says so).
   - While a word plays, the place sounds and the music go quiet (Snd._duck, and music.js watches Snd._clip), then come back.
   The voice is a plain <audio> element, not Web Audio: a page opened from a file (the iPhone app) may not read a sound file into
   Web Audio, but it may always play one.
   Public: Rec.say(url)  Rec.stop()  Rec.st (counts, for the test tools).  Snd.say is pointed here, so ACT.say needs no change. */
const Rec = (function () {
  const MAN = (typeof LQ_RECORDINGS !== 'undefined' && LQ_RECORDINGS) || null;
  const WAIT = 8000, LONGEST = 20000;          // ms: give up on a file that has not started; the longest a word may hold the music down
  const R = { cur: null, st: { taps: 0, started: 0, ended: 0, failed: 0, off: 0 } };
  let web = false; try { web = /^https?:$/.test(location.protocol); } catch (e) { }
  try {
    if (MAN && MAN.w) {
      const base = typeof window.LQAudioBase === 'string' ? window.LQAudioBase : (MAN.dir || '');
      const url = f => base + f[0] + (web && f[1] ? '?v=' + f[1] : '');      // on the website the ?v= makes a replaced recording show up at once
      WORDS.forEach(w => { const L = MAN.w[w.id]; if (L && L.length) { w.audio = url(L[0]); if (L.length > 1) w.audio2 = L.slice(1).map(url); } });   // audio2: other speakers, not used yet
    }
  } catch (e) { }
  const quiet = v => { try { if (Snd._duck) Snd._duck(v); } catch (e) { } };
  function end(c, how) {
    if (c.done) return; c.done = true; clearTimeout(c.t1); clearTimeout(c.t2);
    try { c.a.pause(); } catch (e) { }
    R.st[how] = (R.st[how] || 0) + 1;
    if (R.cur === c) { R.cur = null; Snd._clip = null; quiet(1); try { if (Snd.ctx && Snd.ctx.state !== 'running' && Snd._sync) Snd._sync(); } catch (e) { } }
  }
  function open(c) {
    const a = new Audio(); c.a = a; c.live = false; a.preload = 'auto';
    const bad = () => { if (c.done || c.a !== a) return; if (++c.k < c.list.length) open(c); else end(c, 'failed'); };
    a.addEventListener('playing', () => { if (c.done || c.a !== a) return; if (!c.live) { c.live = true; R.st.started++; } clearTimeout(c.t1); });
    a.addEventListener('ended', () => { if (c.a === a) end(c, 'ended'); });
    a.addEventListener('error', bad);
    if (R.cur === c) Snd._clip = a;
    try { a.src = c.list[c.k]; const p = a.play(); if (p && p.catch) p.catch(() => { if (!c.live) bad(); }); } catch (e) { bad(); }
  }
  R.stop = function () { const c = R.cur; if (c) end(c, 'stopped'); };
  R.say = function (url) {
    try {
      if (!url || typeof Audio === 'undefined') return;
      R.st.taps++;
      if (!save.sound) { R.st.off++; if (typeof toast === 'function') toast('Sound is off. Turn it on in Settings to listen.'); return; }
      const o = R.cur;
      if (o && o.url === url && o.live) { try { o.a.currentTime = 0; const p = o.a.play(); if (p && p.catch) p.catch(() => { }); return; } catch (e) { } }
      if (o && o.url === url && !o.live) return;                              // still fetching the same word: one request is enough
      R.stop();
      const flat = url.split('?')[0].split('/').pop();                         // inside the iPhone app the file may sit beside the page instead of in audio/
      const c = { url, list: web || flat === url ? [url] : [url, flat], k: 0, done: false };
      R.cur = c; quiet(.22);
      c.t1 = setTimeout(() => { if (!c.live) end(c, 'failed'); }, WAIT);
      c.t2 = setTimeout(() => end(c, 'stopped'), LONGEST);
      open(c);
    } catch (e) { try { R.stop(); Snd._clip = null; quiet(1); } catch (e2) { } }
  };
  try {
    Snd.say = R.say;
    const set0 = Snd.set; Snd.set = function (on) { if (!on) R.stop(); return set0.apply(Snd, arguments); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) R.stop(); });
    window.addEventListener('pagehide', () => R.stop());
  } catch (e) { }
  return R;
})();

