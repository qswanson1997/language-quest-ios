/* ===== Language Quest — more to find along the land trails =====
   Small living things and set pieces beside the path: a deer that lifts its head and bounds away, a squirrel running up a trunk,
   a heron lifting off the shore, rabbits, a nurse log with mushrooms and a banana slug, a creek to step across, a rain squall.
   Decoration only: nothing here is asked about, collected or in the lanes, nothing has a glow or a disc, and there is no writing.
   Animals are ones that live around Willapa Bay. */

/* which trail has what. list: things met in turn along the way (about `gap` lanes apart). creek: distances along the trail's profile where a creek crosses. */
const LIFE = {
  2: { list: ['heron'], gap: 46 },
  5: { list: ['heron'], gap: 60 },
  11: { list: ['nurse', 'deer', 'squirrel'], gap: 26 },
  12: { list: ['deer'], gap: 44, creek: [47] },
  14: { list: ['squirrel', 'nurse', 'deer'], gap: 28 },
  15: { list: ['nurse', 'squirrel', 'deer'], gap: 30, creek: [41, 106] },
  17: { list: ['nurse', 'squirrel', 'nurse'], gap: 24 },
  18: { list: ['deer', 'nurse', 'squirrel'], gap: 28 },
  19: { list: ['rabbit', 'deer'], gap: 34 },
  20: { list: ['rabbit'], gap: 44 },
  22: { list: ['rabbit', 'deer'], gap: 32 },
  24: { list: ['rabbit'], gap: 40 },
  25: { list: ['rabbit', 'deer'], gap: 38 },
  26: { list: ['deer', 'rabbit'], gap: 36 },
  27: { list: ['rabbit', 'deer'], gap: 36, creek: [30] },
  28: { list: ['deer', 'rabbit'], gap: 40 },
  29: { list: ['deer'], gap: 46 }
};
const LA = {};                                             // pictures, drawn once: LA[name] = { cv, ww, wh } facing left
(function () {
  const ln = (k, col, lw, pts) => { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = 'round'; k.lineJoin = 'round'; k.beginPath(); k.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) k.lineTo(pts[i], pts[i + 1]); k.stroke(); };
  /* black-tailed deer, side on. pose 0 grazing, 1 head up, 2 in mid bound */
  const deer = pose => (k, w, h) => {
    const c = '#a07a56', d = '#7d5a3c', lt = '#c9a888', B = h * .97; k.save(); if (pose === 2) { k.translate(w * .5, h * .5); k.rotate(-.16); k.translate(-w * .5, -h * .56); }
    if (pose === 2) { ln(k, d, w * .034, [w * .36, h * .6, w * .22, h * .78, w * .12, h * .8]); ln(k, c, w * .034, [w * .42, h * .6, w * .3, h * .82, w * .2, h * .86]); ln(k, d, w * .034, [w * .7, h * .6, w * .84, h * .76, w * .95, h * .72]); ln(k, c, w * .034, [w * .74, h * .6, w * .88, h * .8, w * .98, h * .8]); }
    else { ln(k, d, w * .032, [w * .37, h * .6, w * .355, B]); ln(k, c, w * .034, [w * .43, h * .6, w * .44, h * .8, w * .43, B]); ln(k, d, w * .032, [w * .7, h * .58, w * .73, h * .78, w * .71, B]); ln(k, c, w * .034, [w * .76, h * .58, w * .8, h * .78, w * .78, B]); }
    E(k, w * .56, h * .5, w * .24, h * .14, c); E(k, w * .56, h * .56, w * .19, h * .07, lt); E(k, w * .77, h * .46, w * .08, h * .11, c); E(k, w * .845, h * .46, w * .03, h * .07, '#f4efe4'); E(k, w * .86, h * .43, w * .018, h * .06, '#1d1612', .3);
    const hx = pose === 0 ? w * .2 : w * .25, hy = pose === 0 ? h * .8 : h * .16;
    ln(k, c, w * .085, [w * .37, h * .45, pose === 0 ? w * .27 : w * .29, pose === 0 ? h * .68 : h * .26]);
    E(k, hx, hy, w * .075, h * .06, c, pose === 0 ? .5 : -.25); E(k, hx - w * .06, hy + h * .02, w * .035, h * .03, '#3a2a20'); E(k, hx + w * .05, hy - h * .08, w * .026, h * .065, c, .45); E(k, hx + w * .0, hy - h * .09, w * .024, h * .06, d, -.25);
    k.fillStyle = '#111'; k.fillRect(hx - w * .025, hy - h * .025, w * .016, w * .016); k.restore();
  };
  /* rabbit: 0 sitting up, 1 stretched in a hop */
  const rabbit = pose => (k, w, h) => {
    const c = '#8f7a62', d = '#75624c', B = h * .95;
    if (pose) { E(k, w * .52, h * .52, w * .28, h * .17, c, -.12); E(k, w * .24, h * .42, w * .11, h * .11, c); E(k, w * .2, h * .22, w * .03, h * .14, d, -.5); E(k, w * .27, h * .2, w * .03, h * .14, c, -.3); ln(k, d, w * .05, [w * .72, h * .6, w * .9, h * .72]); ln(k, d, w * .045, [w * .34, h * .58, w * .2, h * .74]); E(k, w * .82, h * .46, w * .06, h * .07, '#f6f2e8'); }
    else { E(k, w * .56, h * .66, w * .25, h * .26, c); E(k, w * .34, h * .4, w * .13, h * .13, c); E(k, w * .3, h * .16, w * .035, h * .16, d, -.12); E(k, w * .39, h * .15, w * .035, h * .16, c, .1); E(k, w * .78, h * .8, w * .07, h * .08, '#f6f2e8'); E(k, w * .5, h * .9, w * .14, h * .05, d); }
    k.fillStyle = '#111'; k.fillRect(w * (pose ? .2 : .29), h * (pose ? .4 : .38), w * .03, w * .03);
  };
  /* great blue heron: 0 standing, 1 wings up, 2 wings down */
  const heron = pose => (k, w, h) => {
    const g = '#6f8496', gd = '#56697a', gl = '#93a6b6';
    if (!pose) { const B = h * .97; ln(k, '#5a5a48', w * .035, [w * .5, h * .62, w * .48, B]); ln(k, '#5a5a48', w * .035, [w * .6, h * .62, w * .62, B]); E(k, w * .56, h * .5, w * .27, h * .13, g, .25); E(k, w * .66, h * .55, w * .2, h * .08, gd, .4); k.strokeStyle = gl; k.lineWidth = w * .075; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .4, h * .44); k.bezierCurveTo(w * .22, h * .36, w * .54, h * .26, w * .4, h * .14); k.stroke(); E(k, w * .4, h * .12, w * .09, h * .04, '#e8ecef'); k.fillStyle = '#2a3038'; k.fillRect(w * .37, h * .085, w * .2, h * .018); k.fillStyle = '#e0a83a'; k.beginPath(); k.moveTo(w * .33, h * .105); k.lineTo(w * .06, h * .13); k.lineTo(w * .33, h * .14); k.fill(); return; }
    const up = pose === 1, cy = h * .56; ln(k, '#5a5a48', h * .03, [w * .6, cy + h * .04, w * .96, cy + h * .1]);
    k.fillStyle = gd; k.beginPath(); k.moveTo(w * .36, cy); k.quadraticCurveTo(w * .46, cy + (up ? -h * .6 : h * .5), w * .66, cy + (up ? -h * .5 : h * .42)); k.quadraticCurveTo(w * .6, cy + (up ? -h * .2 : h * .16), w * .62, cy); k.fill();
    E(k, w * .5, cy, w * .17, h * .1, g); k.fillStyle = g; k.beginPath(); k.moveTo(w * .34, cy); k.quadraticCurveTo(w * .4, cy + (up ? -h * .52 : h * .44), w * .58, cy + (up ? -h * .44 : h * .36)); k.quadraticCurveTo(w * .52, cy + (up ? -h * .14 : h * .12), w * .56, cy); k.fill();
    k.strokeStyle = gl; k.lineWidth = h * .075; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .36, cy - h * .01); k.quadraticCurveTo(w * .26, cy + h * .08, w * .22, cy - h * .06); k.stroke(); E(k, w * .2, cy - h * .08, w * .045, h * .05, '#e8ecef'); k.fillStyle = '#e0a83a'; k.beginPath(); k.moveTo(w * .17, cy - h * .1); k.lineTo(w * .02, cy - h * .05); k.lineTo(w * .17, cy - h * .04); k.fill();
  };
  /* Douglas squirrel going up a trunk (head at the top) */
  const squirrel = (k, w, h) => { const c = '#6e5a40', o = '#c2793a'; k.strokeStyle = '#7a6448'; k.lineWidth = w * .26; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .5, h * .66); k.quadraticCurveTo(w * .9, h * .8, w * .68, h * .97); k.stroke(); k.strokeStyle = '#94805e'; k.lineWidth = w * .1; k.stroke(); E(k, w * .5, h * .46, w * .24, h * .22, c); E(k, w * .44, h * .48, w * .1, h * .16, o); E(k, w * .5, h * .2, w * .17, h * .12, c); E(k, w * .36, h * .1, w * .06, h * .05, c); E(k, w * .64, h * .1, w * .06, h * .05, c); ln(k, c, w * .09, [w * .3, h * .34, w * .16, h * .26]); ln(k, c, w * .09, [w * .7, h * .34, w * .84, h * .26]); ln(k, c, w * .09, [w * .32, h * .6, w * .16, h * .68]); k.fillStyle = '#111'; k.fillRect(w * .38, h * .17, w * .06, w * .06); };
  /* a nurse log: an old fallen tree, mossed over, with seedlings, ferns and mushrooms growing from it */
  const nurse = (k, w, h, r) => {
    const y = h * .72, rad = h * .2; E(k, w * .5, h * .95, w * .47, h * .05, 'rgba(10,20,10,.25)');
    k.fillStyle = '#4e3a2a'; k.beginPath(); k.roundRect(w * .04, y - rad, w * .92, rad * 2, rad * .9); k.fill(); k.fillStyle = 'rgba(20,10,4,.3)'; k.beginPath(); k.roundRect(w * .06, y + rad * .2, w * .88, rad * .8, rad * .4); k.fill();
    E(k, w * .06, y, w * .04, rad, '#7a5c40'); E(k, w * .06, y, w * .026, rad * .62, '#927252'); E(k, w * .06, y, w * .012, rad * .26, '#5a4230');
    k.strokeStyle = 'rgba(25,14,6,.4)'; k.lineWidth = 1.5; for (let i = 0; i < 9; i++) { const x = w * (.14 + r() * .76); k.beginPath(); k.moveTo(x, y - rad * .2); k.lineTo(x + w * (.03 + r() * .06), y - rad * .1 + r() * rad * .8); k.stroke(); }
    k.fillStyle = '#5f9a48'; k.beginPath(); k.roundRect(w * .1, y - rad * 1.18, w * .84, rad * .95, rad * .47); k.fill(); for (let i = 0; i < 14; i++) E(k, w * (.13 + r() * .78), y - rad * (.85 + r() * .35), w * .045, rad * .28, i % 2 ? '#7ab858' : '#4f8a40'); for (let i = 0; i < 5; i++) E(k, w * (.15 + r() * .7), y - rad * .3, w * .03, rad * .3, '#5f9a48');
    for (const [x, s] of [[.26, 1], [.52, .7], [.8, .85]]) { const bx = w * x, by = y - rad * 1.05, hh = h * .42 * s; ln(k, '#4a3324', 2.2, [bx, by, bx, by - hh * .9]); for (let j = 0; j < 5; j++) { const t = j / 4, yy = by - hh * (.2 + t * .75), hw = w * .05 * s * (1 - t * .75); k.fillStyle = j % 2 ? '#24603c' : '#2f7a48'; k.beginPath(); k.moveTo(bx, yy - hh * .22); k.lineTo(bx + hw, yy); k.lineTo(bx - hw, yy); k.fill(); } }      // seedlings
    k.lineCap = 'round'; for (const x of [.4, .66]) for (let i = 0; i < 7; i++) { const a = -Math.PI * (.12 + i / 6 * .76), l = w * .06; k.strokeStyle = i % 2 ? '#3f8a48' : '#5fae5a'; k.lineWidth = 2.4; k.beginPath(); k.moveTo(w * x, y - rad * 1.05); k.quadraticCurveTo(w * x + Math.cos(a) * l * .5, y - rad * 1.05 + Math.sin(a) * l * 1.2, w * x + Math.cos(a) * l, y - rad * 1.05 + Math.sin(a) * l * .8); k.stroke(); }
    for (const [x, c0] of [[.16, '#d98a3a'], [.2, '#e6a24a'], [.58, '#c9b28a'], [.9, '#d98a3a']]) { const mx = w * x, my = y + rad * .1; k.fillStyle = '#e6d8be'; k.fillRect(mx - 2, my, 4, rad * .4); k.fillStyle = c0; k.beginPath(); k.ellipse(mx, my + 1, w * .02, rad * .42, 0, Math.PI, TAU); k.fill(); E(k, mx - w * .006, my - rad * .2, w * .007, rad * .08, 'rgba(255,255,255,.45)'); }     // mushrooms
  };
  const slug = (k, w, h) => { E(k, w * .5, h * .7, w * .44, h * .24, '#c9a52a'); E(k, w * .44, h * .6, w * .3, h * .14, '#e6c648'); for (const x of [.5, .62, .72]) E(k, w * x, h * .7, w * .03, h * .07, '#6a5216'); ln(k, '#c9a52a', 1.6, [w * .12, h * .6, w * .04, h * .25]); ln(k, '#c9a52a', 1.6, [w * .18, h * .56, w * .14, h * .2]); };
  const mk = (name, w, h, ww, wh, fn) => { LA[name] = { w, h, ww, wh, fn }; };
  mk('deer0', 150, 130, 1.25, 1.08, deer(0)); mk('deer1', 150, 130, 1.25, 1.08, deer(1)); mk('deer2', 150, 130, 1.25, 1.08, deer(2));
  mk('rabbit0', 64, 56, .34, .3, rabbit(0)); mk('rabbit1', 64, 56, .4, .35, rabbit(1));
  mk('heron0', 90, 140, .8, 1.25, heron(0)); mk('heron1', 150, 110, 1.5, 1.1, heron(1)); mk('heron2', 150, 110, 1.5, 1.1, heron(2));
  mk('squirrel', 40, 60, .2, .3, squirrel); mk('nurse', 340, 150, 2.9, 1.28, nurse); mk('slug', 40, 16, .2, .08, slug);
})();
/* a trail's own tinted copies (the evening is warmer than noon) */
function lifeSetup(th) {
  const L = RD.life = { def: LIFE[th.ti] || null, i: 0, next: 0, cr: 0, sp: {} }; if (!L.def || th.water) { RD.life = null; return; }
  const r = rng(th.seed + 123), T = th.sky.tint, q = clamp(th.q, 1, G.dpr >= 2.75 ? 2.2 : 1.5);
  const need = n => { const a = LA[n]; if (!L.sp[n]) L.sp[n] = sprite(Math.round(a.w * q), Math.round(a.h * q), a.ww, a.wh, (k, w, h) => { k.scale(q, q); a.fn(k, a.w, a.h, r); k.setTransform(1, 0, 0, 1, 0, 0); }, [T[0], T[1] * .8]); };
  for (const n of L.def.list) { if (n === 'deer') { need('deer0'); need('deer1'); need('deer2'); } else if (n === 'rabbit') { need('rabbit0'); need('rabbit1'); } else if (n === 'heron') { need('heron0'); need('heron1'); need('heron2'); } else if (n === 'nurse') { need('nurse'); need('slug'); } else if (n === 'squirrel') { need('squirrel'); const tn = ['bigcedar', 'alder', 'cedar', 'snag'].find(t => th.sp[t]) || 'alder'; if (!th.sp[tn]) th.sp[tn] = [buildSprite(ART[tn], r, th)]; L.tree = tn; } }
  L.next = 14 + (th.ti % 5) * 2;                           // the first one comes a little way in
}
function lifeReset() { const L = RD.life; if (!L) return; L.i = 0; L.next = 14 + (G.th.ti % 5) * 2; L.cr = 0; }
/* called once a step: is it time for the next thing to come into view? */
function lifeStep() {
  const L = RD.life; if (!L) return; const th = G.th, d = G.dist + ZFAR - 1, def = L.def;
  if (def.creek) { const len = RD.pn / 2, at = def.creek[L.cr % def.creek.length] + Math.floor(L.cr / def.creek.length) * len; if (d >= at) { L.cr++; if (d - at < 2) G.objs.push({ k: 'deco', t: 'creek', x: 0, z: at - G.dist, ph: L.cr * 1.7, draw: drawCreek }); } }
  if (d < L.next) return; const kind = def.list[L.i % def.list.length], side = (L.i + th.ti) % 2 ? 1 : -1, z = ZFAR - 1; L.i++; L.next = d + def.gap * (.8 + Math.random() * .4);
  const o = { k: 'deco', t: kind, x: 0, z, st: 0, a: 0, t0: 0, ph: Math.random() * 6, side, draw: drawLife };
  if (kind === 'heron') { if (th.mode !== 'beach') return; o.side = -1; o.x = -(th.seaIn + .1); }            // at the water's edge
  else if (kind === 'deer') o.x = side * (3.3 + Math.random() * 1.6);
  else if (kind === 'rabbit') o.x = side * (th.pathW + .55 + Math.random() * .5);
  else if (kind === 'nurse') o.x = side * (th.pathW + 1.75 + Math.random() * .5);
  else if (kind === 'squirrel') { const sp = th.sp[L.tree][0]; o.x = side * (2.75 + Math.random() * .4); o.tr = sp; G.objs.push({ k: 'sc', sp, x: o.x, z: z + .02, sc: 1, ph: 0, lift: bankAt(o.x, G.dist + z), ns: false, fl: false }); }
  if (th.lk.xr && o.x > th.lk.xr) return; o.lift = bankAt(o.x, G.dist + z); G.objs.push(o);
}
function drawLife(o) {
  const L = RD.life; if (!L) { o.dead = true; return; } const z = o.z, s = S(z), t = G.t, mv = !G.reduce, fade = clamp((ZFAR - z) / 3, 0, 1), y0 = PY(z) - o.lift * s; let x = PX(o.x, z), im, al = fade, y = y0, flip = o.side > 0;
  if (RD.hill && hidden(z) - o.lift * s > s * .5) return;
  if (o.t === 'deer') {
    if (o.st === 0 && z < 11) { o.st = 1; o.t0 = t; } if (o.st === 1 && z < 6.6 && mv && G.v > .3) { o.st = 2; o.t0 = t; o.x0 = o.x; }
    if (o.st === 2) { const u = t - o.t0; o.x = o.x0 + o.side * u * 4.2; const hop = Math.abs(Math.sin(u * 5.5)); y -= hop * s * .34; im = hop > .25 ? L.sp.deer2 : L.sp.deer1; al *= clamp(1.6 - u * .8, 0, 1); flip = o.side < 0; if (u > 2) { o.dead = true; return; } }
    else { im = o.st === 1 || (mv && Math.sin(t * .5 + o.ph) > .75) ? L.sp.deer1 : L.sp.deer0; }
  } else if (o.t === 'rabbit') {
    if (o.st === 0 && z < 7.4 && mv && G.v > .3) { o.st = 1; o.t0 = t; o.x0 = o.x; }
    if (o.st === 1) { const u = t - o.t0, hop = Math.abs(Math.sin(u * 9)); o.x = o.x0 + o.side * u * 2.6; y -= hop * s * .16; im = hop > .3 ? L.sp.rabbit1 : L.sp.rabbit0; al *= clamp(1.5 - u, 0, 1); flip = o.side < 0; if (u > 1.5) { o.dead = true; return; } }
    else { im = L.sp.rabbit0; if (mv && Math.sin(t * 1.3 + o.ph) > .9) y -= s * .012; }
  } else if (o.t === 'heron') {
    if (o.st === 0 && z < 9.5 && mv && G.v > .3) { o.st = 1; o.t0 = t; o.x0 = o.x; }
    if (o.st === 1) { const u = t - o.t0; o.x = o.x0 - u - u * u * .8; y -= s * (u * u * .5 + u * .25); im = Math.sin(u * 6.5) > 0 ? L.sp.heron1 : L.sp.heron2; al *= clamp(2.4 - u * .8, 0, 1); flip = false; if (u > 3) { o.dead = true; return; } x = PX(o.x, z); }
    else im = L.sp.heron0;
  } else if (o.t === 'nurse') im = L.sp.nurse;
  else if (o.t === 'squirrel') {
    const tr = o.tr, th2 = tr.wh * s; if (o.st === 0 && z < 9) { o.st = 1; o.t0 = t; } const u = o.st ? t - o.t0 : 0, up = mv ? clamp(u * .22, 0, .46) + (u > 2.1 ? 0 : Math.sin(u * 14) * .004) : .2, sw = Math.sin(clamp(u * .22, 0, .46) * 16) * tr.ww * s * (tr.def.name === 'bigcedar' ? .1 : .02);
    im = L.sp.squirrel; const w = im.ww * s, h = im.wh * s; ctx.globalAlpha = al; ctx.drawImage(im.cv, x + sw - w / 2, y0 - th2 * (.08 + up) - h, w, h); ctx.globalAlpha = 1; return;
  }
  if (!im) return; x = PX(o.x, z); const w = im.ww * s, h = im.wh * s;
  ctx.globalAlpha = al * .22; if (o.t !== 'heron' || !o.st) E(ctx, x, y0, w * .34, w * .05, '#000');
  ctx.globalAlpha = al;
  if (flip) { const d = G.dpr; ctx.setTransform(-d, 0, 0, d, (x + G.ox) * d, (y + G.oy) * d); ctx.drawImage(im.cv, -w / 2, -h * .97, w, h); baseT(); } else ctx.drawImage(im.cv, x - w / 2, y - h * .97, w, h);
  if (o.t === 'nurse' && z < 12) { const sl = L.sp.slug, sw2 = sl.ww * s, u = frac((mv ? t * .012 : 0) + o.ph * .1), sx = x + (flip ? -1 : 1) * (u - .5) * w * .6; ctx.drawImage(sl.cv, sx - sw2 / 2, y - h * .6 - sl.wh * s, sw2, sl.wh * s); }
  ctx.globalAlpha = 1;
}
/* a creek across the trail, with stepping stones on the path */
function drawCreek(o) {
  const th = G.th, sk = th.sky, z1 = o.z + .42, z0 = Math.max(1.32, o.z - .42); if (z1 < 1.4) { o.dead = true; return; } if (RD.hill && hidden(o.z) > 2) return;
  const y0 = PY(z0), y1 = PY(z1), W = G.W, a = clamp((15 - o.z) / 5, 0, 1), t = G.reduce ? 0 : G.t, cx0 = PX(0, z0), cx1 = PX(0, z1), s0 = S(z0), s1 = S(z1), pw = th.pathW; if (y0 - y1 < 1.5 || a <= 0) return;      // far away a creek is only a hard line right across the view: it comes in as it nears
  ctx.globalAlpha = a; ctx.fillStyle = mixh(th.land.near, '#1e2a1a', .3); ctx.fillRect(0, y1 - (y0 - y1) * .06, W, (y0 - y1) * 1.1);                      // dark wet banks
  ctx.fillStyle = mixh(sk.w[1], sk.w[2], .35); ctx.fillRect(0, y1, W, y0 - y1);
  ctx.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 9; i++) { const u = frac(hash(i + o.ph) + t * .05 * (i % 2 ? 1 : .7)), yy = y1 + (y0 - y1) * (.2 + .6 * hash(i * 3 + o.ph)); ctx.fillRect(u * (W + 60) - 60, yy, 20 + 40 * hash(i * 7), Math.max(1, (y0 - y1) * .06)); }
  const zs = o.z, ss = S(zs), ys = PY(zs), cs = PX(0, zs);
  for (let i = 0; i < 5; i++) { const xx = cs + (i - 2) * ss * pw * .36 + Math.sin(i * 2.3 + o.ph) * ss * .05, yy = ys + Math.sin(i * 1.7 + o.ph) * (y0 - y1) * .16, rx = ss * (.2 + .05 * Math.sin(i * 3 + o.ph)); E(ctx, xx, yy + rx * .1, rx * 1.08, rx * .36, 'rgba(10,20,30,.3)'); E(ctx, xx, yy, rx, rx * .32, '#7c8286'); E(ctx, xx - rx * .15, yy - rx * .06, rx * .6, rx * .16, '#a4aaae'); }
  ctx.globalAlpha = 1;
}
/* a rain squall drifting across the far hills */
function squallSprite(sk, w, h) { const d = G.dpr, c = mkc(Math.round(w * d), Math.round(h * d)), k = c.getContext('2d'); k.scale(w * d / 200, h * d / 200); const g = k.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, rgba(sk.cs, .0)); g.addColorStop(.15, rgba(sk.cs, .6)); g.addColorStop(1, rgba(sk.fog, .0)); k.fillStyle = g; k.beginPath(); k.moveTo(40, 0); k.lineTo(190, 0); k.lineTo(150, 200); k.lineTo(0, 200); k.fill(); k.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 16; i++) { k.fillStyle = `rgba(0,0,0,${.2 + hash(i) * .4})`; const x = 30 + i * 10 + hash(i * 3) * 6; k.beginPath(); k.moveTo(x, 0); k.lineTo(x + 3 + hash(i * 5) * 4, 0); k.lineTo(x - 37, 200); k.lineTo(x - 41, 200); k.fill(); } k.globalCompositeOperation = 'destination-in'; const m = k.createLinearGradient(0, 0, 200, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(.3, 'rgba(0,0,0,1)'); m.addColorStop(.7, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); k.fillStyle = m; k.fillRect(0, 0, 200, 200); return c; }
/* drawn at its own size (no scaling), and only while it is in view */
function drawSquall(t) { const th = G.th, R = RD, W = G.W, hy = G.hy, d = G.dpr, w = Math.round(W * .42), h = Math.round(hy * .5); if (!R.sq || R.sqFor !== th || R.sqW !== w * d) { R.sq = squallSprite(th.sky, w, h); R.sqFor = th; R.sqW = w * d; } const u = frac(t * .011 + .3), x = W * 1.1 - u * (W * 1.2 + w * 1.5); if (x > W || x + w < 0) return; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(R.sq, Math.round(x * d), Math.round((hy * .36 + (R.top - hy) * .5) * d)); baseT(); }

