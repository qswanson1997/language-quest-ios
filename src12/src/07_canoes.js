/* ===== Language Quest — the canoe family (Canoe Journey finale) =====
   Other canoes paddle with you across the bay, lift their paddles when you get a sign right, and land on the beach with you.
   Looks only: nothing here is scored, asked about or in the three lanes. The people are plain modern figures (shirts, life jackets,
   caps, knit hats or bare heads); the hulls are plain dugout shapes with no painted designs. The traveller's own hat and canoe are untouched.
   Speed: every canoe and person is drawn once to small offscreen pictures; a frame costs one picture and a few strokes per canoe. */
const CN = { list: [], ppl: [], on: false, U: 0, key: '', gate: null, mile: 0, fin: false, landT: 0, held: null, jr: false, beach: null, age: 0, far: null, farT: 30, side: null };
const CN_NF = 6, CN_K = 1.25;                                             // paddling pictures per stroke
const CN_WOOD = [['#8a5632', '#5e351c', '#35190c'], ['#7a4a2c', '#553018', '#2e160b'], ['#96623a', '#684022', '#3c1e0e'], ['#6f4630', '#4c2c1c', '#2a140c'], ['#84583a', '#5a3822', '#33190d'], ['#7d4f2a', '#57331a', '#30170a']];
const CN_SHIRT = ['#2f7fa6', '#3f8a55', '#e0952f', '#7d55a3', '#2f9c94', '#e3c443', '#4664b4', '#d9708c', '#5fa3c9', '#8fb548', '#ece5d2', '#c9622f'];
const CN_VEST = ['#f07a24', '#f2b01e', '#e2512c'];
const CN_SKIN = ['#b9805a', '#a06a48', '#c99570', '#8f5e40'];
const CN_HAIR = ['#1d1410', '#2a1c14', '#1d1410', '#3a2a20', '#9a9794', '#d0cdc8'];
const CN_CAP = ['#2c4a7a', '#3a6a4a', '#8a3a3a', '#d8d2c2', '#4a4a58', '#c98a2a'];
const CN_BLADE = ['#9a6236', '#b07a48', '#7d4c28'];
const cnLen = n => .44 + .2 * n;                             // hull length, in lane-widths, before it is laid down on the water
const CN_BIG = 1.4;                                          // the other canoes are drawn this much larger, so the people in them are close to your own size
const CN_WL = .075;                                          // how much of the stern is under water
const cnSeatY = j => -(.16 + j * .2);

/* who sits in a canoe: made once from a seed so every journey has the same family */
function cnCrew(r, n) {
  const out = []; for (let j = 0; j < n; j++) {
    const hs = r(), elder = r() < .2; out.push({ shirt: CN_SHIRT[(r() * CN_SHIRT.length) | 0], vest: r() < .55 ? CN_VEST[(r() * CN_VEST.length) | 0] : null, skin: CN_SKIN[(r() * CN_SKIN.length) | 0],
      hair: elder ? CN_HAIR[4 + ((r() * 2) | 0)] : CN_HAIR[(r() * 4) | 0], head: hs < .3 ? 1 : hs < .5 ? 2 : hs < .7 ? 3 : 0, cap: CN_CAP[(r() * CN_CAP.length) | 0], blade: CN_BLADE[(r() * CN_BLADE.length) | 0], kid: !elder && r() < .18 });
  } return out;
}
function cnRR(k, x, y, w, h, r) { k.beginPath(); if (k.roundRect) k.roundRect(x, y, w, h, r); else k.rect(x, y, w, h); k.fill(); }
function cnHullPath(k, L, m, yo) {
  const b = .19 * m, Y = v => yo + v * (m < 1 ? .93 : 1); k.beginPath(); k.moveTo(0, Y(-L));
  k.bezierCurveTo(b * .22, Y(-L * .86), b, Y(-L * .66), b, Y(-L * .38)); k.bezierCurveTo(b, Y(-L * .15), b * .7, Y(0), 0, Y(0));
  k.bezierCurveTo(-b * .7, Y(0), -b, Y(-L * .15), -b, Y(-L * .38)); k.bezierCurveTo(-b, Y(-L * .66), -b * .22, Y(-L * .86), 0, Y(-L));
}
/* a plain dugout from behind and above, bow at the top. Drawn in lane units. */
function cnHull(k, L, wood, n) {
  cnHullPath(k, L, 1, 0); k.fillStyle = wood[2]; k.fill(); k.save(); k.clip(); k.fillStyle = 'rgba(255,170,110,.3)'; k.fillRect(-.3, -L, .16, L); k.restore();
  cnHullPath(k, L, .76, -.035); const g = k.createLinearGradient(0, -L, 0, 0); g.addColorStop(0, wood[0]); g.addColorStop(1, wood[1]); k.fillStyle = g; k.fill(); k.save(); k.clip();
  k.fillStyle = 'rgba(30,12,4,.3)'; k.fillRect(.045, -L, .3, L); k.fillStyle = 'rgba(255,196,140,.16)'; k.fillRect(-.3, -L, .2, L); k.restore();
  for (let j = 0; j < n; j++) { const y = cnSeatY(j) + .035; k.fillStyle = wood[2]; k.fillRect(-.15, y, .3, .026); k.fillStyle = 'rgba(255,190,130,.4)'; k.fillRect(-.15, y, .3, .007); }
}
function cnHead(k, x, y, p, r, front) {
  if (front) { E(k, x, y, r * .92, r, p.skin); k.save(); k.beginPath(); k.rect(x - r * 1.2, y - r * 1.3, r * 2.4, r * .98); k.clip(); E(k, x, y - r * .08, r * 1.02, r * 1.06, p.hair); k.restore(); if (p.head === 3) { E(k, x - r * .86, y + r * .2, r * .3, r * .7, p.hair); E(k, x + r * .86, y + r * .2, r * .3, r * .7, p.hair); } E(k, x - r * .34, y + r * .12, r * .11, r * .13, '#2a1a12'); E(k, x + r * .34, y + r * .12, r * .11, r * .13, '#2a1a12'); k.strokeStyle = '#6a3a28'; k.lineWidth = r * .12; k.lineCap = 'round'; k.beginPath(); k.arc(x, y + r * .3, r * .34, .25 * Math.PI, .75 * Math.PI); k.stroke(); }
  else { E(k, x, y, r, r * 1.04, p.hair); if (p.head === 3) E(k, x, y + r * .95, r * .42, r * .5, p.hair); }
  if (p.head === 1) { k.save(); k.beginPath(); k.rect(x - r * 1.3, y - r * 1.4, r * 2.6, r * (front ? 1.05 : 1.5)); k.clip(); E(k, x, y - r * .05, r * 1.06, r * 1.1, p.cap); k.restore(); if (front) { k.fillStyle = p.cap; cnRR(k, x - r * 1.02, y - r * .5, r * 2.04, r * .3, r * .12); } else E(k, x, y + r * .12, r * .34, r * .2, 'rgba(0,0,0,.28)'); }
  else if (p.head === 2) { k.save(); k.beginPath(); k.rect(x - r * 1.3, y - r * 1.5, r * 2.6, r * (front ? 1.2 : 1.75)); k.clip(); E(k, x, y - r * .08, r * 1.1, r * 1.16, p.cap); k.restore(); k.fillStyle = 'rgba(255,255,255,.22)'; cnRR(k, x - r * 1.08, y - r * (front ? .5 : -.02), r * 2.16, r * .34, r * .12); }
  E(k, x - r * .3, y - r * .52, r * .5, r * .3, 'rgba(255,205,150,.34)');                 // low sun on the top of the head
}
function cnBlade(k, x, y, rot, col, s) { E(k, x, y, .034 * s, .074 * s, col, rot); E(k, x - .008 * s, y - .01 * s, .012 * s, .05 * s, 'rgba(255,220,170,.3)', rot); }
function cnTorso(k, y, p, s) {
  const w = .085 * s, h = .215 * s; k.fillStyle = p.shirt; cnRR(k, -w, y - h, w * 2, h, .055 * s);
  if (p.vest) { k.fillStyle = p.vest; cnRR(k, -w * .86, y - h * .96, w * 1.72, h * .8, .04 * s); k.fillStyle = 'rgba(255,255,255,.3)'; k.fillRect(-w * .86, y - h * .5, w * 1.72, h * .07); }
  k.fillStyle = 'rgba(20,10,40,.2)'; cnRR(k, w * .2, y - h, w * .8, h, .04 * s); k.fillStyle = 'rgba(255,200,150,.3)'; cnRR(k, -w * .8, y - h, w * 1.6, h * .1, .02 * s);
}
/* one paddler in the canoe. pose: 0..1 a point in the stroke, 'rest' paddle across the knees, 'up' paddle held up */
function cnPaddler(k, j, p, pose, flip) {
  const s = p.kid ? .84 : 1, y = cnSeatY(j), d = (j % 2 ? 1 : -1) * flip, sh = y - .185 * s, wood = '#7a4a26'; k.lineCap = 'round';
  const arm = (x1, y1, x2, y2) => { k.strokeStyle = p.shirt; k.lineWidth = .05 * s; k.beginPath(); k.moveTo(x1, y1); k.lineTo(x2, y2); k.stroke(); E(k, x2, y2, .027 * s, .027 * s, p.skin); };
  const shaft = (x1, y1, x2, y2) => { k.strokeStyle = wood; k.lineWidth = .022; k.beginPath(); k.moveTo(x1, y1); k.lineTo(x2, y2); k.stroke(); };
  if (pose === 'up') {
    const px = d * .125, top = y - .56; shaft(px, y - .1, px, top + .1); cnBlade(k, px, top + .06, 0, p.blade, 1);
    cnTorso(k, y, p, s); arm(d * .07 * s, sh, px, y - .34); arm(-d * .07 * s, sh, px - d * .01, y - .2);
  } else if (pose === 'rest') {
    const py = y - .09; shaft(-d * .2, py - .012, d * .2, py + .012); cnBlade(k, d * .27, py + .016, Math.PI / 2 - d * .06, p.blade, 1);
    cnTorso(k, y, p, s); arm(d * .07 * s, sh, d * .1, py); arm(-d * .07 * s, sh, -d * .1, py - .008);
  } else {
    let by, bx, wet;
    if (pose < .52) { const q = pose / .52; by = y - .16 + q * .23; bx = d * .245; wet = 1; } else { const q = (pose - .52) / .48, a = Math.sin(q * Math.PI); by = y + .07 - q * .23 - a * .035; bx = d * (.245 + .05 * a); wet = 0; }
    const tx = -d * .025, ty = y - .27 + (by - y) * .32, hx = bx * .78, hy2 = by - .1;
    shaft(tx, ty, bx, by - .02); if (wet) { k.globalAlpha = .82; cnBlade(k, bx + d * .008, by + .04, d * .22, p.blade, .92); k.globalAlpha = 1; if (pose < .2) E(k, bx + d * .012, by + .07, .05, .016, 'rgba(255,255,255,.75)'); else if (pose > .34) E(k, bx + d * .02, by + .1, .06, .014, 'rgba(255,255,255,.4)'); } else cnBlade(k, bx + d * .01, by + .035, d * .3, p.blade, 1);
    cnTorso(k, y, p, s); arm(d * .07 * s, sh, hx, hy2); arm(-d * .07 * s, sh, tx, ty + .01);
  }
  cnHead(k, 0, y - .265 * s, p, .054 * s, false);
}
/* finish a picture the way the game's scenery is finished: a little of the evening's colour over everything */
function cnTint(c) { const k = c.getContext('2d'), T = G.th && G.th.sky ? G.th.sky.tint : null; if (!T || !(T[1] > 0)) return c; k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = T[1] * .62; k.fillStyle = T[0]; k.fillRect(0, 0, c.width, c.height); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; return c; }
/* a canoe afloat, seen the way you see one out on the water: low and from behind at an angle, lying flat, its bow pointing in toward where everyone is headed.
   The hull is laid down (turned, then flattened) and the paddlers sit upright along it. */
function cnAfloatPic(c, pose, U) {
  const L = cnLen(c.n), d = c.sd > 0 ? -1 : 1, th = (c.role === 1 ? 56 : c.role === 2 ? 46 : 24) * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), F = c.role ? .46 : .7;      /* the two that travel beside you are as close as you are, so you look down on them much as on your own canoe */
  const wL = L * sn + .95, hL = L * cs * F + .62, w = Math.ceil(wL * U), h = Math.ceil(hL * U), cv2 = mkc(w, h), k = cv2.getContext('2d');
  k.translate(w / 2 - d * L * sn / 2 * U, h - .1 * U); k.scale(U, U);
  k.save(); k.scale(d, F); k.rotate(th);
  const empty = pose === 'empty';
  k.save(); k.translate(.07, .0); cnHullPath(k, L, 1.08, .02); k.fillStyle = empty ? 'rgba(60,30,40,.22)' : 'rgba(26,14,50,.3)'; k.fill(); k.restore();                 // its dark reflection on the near side
  cnHull(k, L, c.wood, c.n);
  if (!empty) { k.strokeStyle = 'rgba(255,255,255,.8)'; k.lineCap = 'round'; k.lineWidth = .03; k.beginPath(); k.moveTo(.2, -L * .06); k.quadraticCurveTo(.225, -L * .4, .2, -L * .74); k.stroke();   // water along the near side
  k.lineWidth = .02; k.strokeStyle = 'rgba(255,255,255,.55)'; k.beginPath(); k.moveTo(.1, .03); k.quadraticCurveTo(0, .07, -.1, .03); k.stroke(); }
  k.restore();
  if (!empty) for (let j = c.n - 1; j >= 0; j--) { const ys = cnSeatY(j); k.save(); k.translate(d * -ys * sn, F * ys * cs - ys); cnPaddler(k, j, c.crew[j], pose, c.flip); k.restore(); }
  return { cv: cnTint(cv2), w: wL, h: hL, ay: .1 / hL, sx: -d * L * sn / 2, dir: d, cw: L * sn + .62 };
}
function cnCanoePic(c, pose, U) {
  return cnAfloatPic(c, pose, U);       /* pulled up on the sand they lie flat the same way, empty */
  const L = cnLen(c.n), w = Math.ceil(.84 * U), h = Math.ceil((L + .5) * U), cv2 = mkc(w, h), k = cv2.getContext('2d'); k.translate(w / 2, h - .04 * U); k.scale(U, U);
  cnHull(k, L, c.wood, c.n);
  if (pose === 'empty') { k.lineCap = 'round'; c.crew.forEach((p, j) => { const d = j % 2 ? 1 : -1, y = cnSeatY(j) - .04; k.strokeStyle = '#7a4a26'; k.lineWidth = .02; k.beginPath(); k.moveTo(d * .06, y + .12); k.lineTo(d * .075, y - .16); k.stroke(); cnBlade(k, d * .078, y - .2, 0, p.blade, .85); }); }
  else for (let j = c.n - 1; j >= 0; j--) cnPaddler(k, j, c.crew[j], pose, c.flip);
  return { cv: cnTint(cv2), w: .84, h: L + .5, ay: .04 };
}
/* a person standing on the beach, facing us. pose 0 standing, 1 and 2 one arm up (a wave). pad: holds a paddle upright */
function cnPersonPic(p, pose, U) {
  const w = Math.ceil(.62 * U), h = Math.ceil(.98 * U), cv2 = mkc(w, h), k = cv2.getContext('2d'), s = p.kid ? .7 : p.tall; k.translate(w / 2, h - .03 * U); k.scale(U * s, U * s); k.lineCap = 'round';
  const d = p.side, sy = -.52;
  E(k, 0, .004, .15, .022, 'rgba(40,20,30,.3)');
  for (const q of [-1, 1]) { k.fillStyle = q < 0 ? p.leg : mixh(p.leg, '#000000', .18); cnRR(k, q * .052 - .04, -.3, .08, .29, .03); E(k, q * .056, -.006, .05, .024, '#2c1c14'); }
  if (p.pad) { const px = -d * .2; k.strokeStyle = '#7a4a26'; k.lineWidth = .024; k.beginPath(); k.moveTo(px, -.01); k.lineTo(px, -.6); k.stroke(); cnBlade(k, px, -.67, 0, p.blade, 1.15); }
  k.fillStyle = p.shirt; cnRR(k, -.11, -.58, .22, .31, .07);
  if (p.vest) { k.fillStyle = p.vest; cnRR(k, -.095, -.565, .19, .24, .05); k.fillStyle = p.shirt; k.fillRect(-.012, -.565, .024, .24); }
  k.fillStyle = 'rgba(20,10,40,.16)'; cnRR(k, d > 0 ? -.11 : .02, -.58, .09, .31, .05);
  const arm = (q, ex, ey) => { k.strokeStyle = p.shirt; k.lineWidth = .058; k.beginPath(); k.moveTo(q * .1, sy); k.lineTo(ex, ey); k.stroke(); E(k, ex, ey, .03, .03, p.skin); };
  if (p.pad) arm(-d, -d * .2, -.4); else arm(-d, -d * .14, -.3);
  if (pose) arm(d, d * (.2 + (pose === 2 ? .07 : 0)), -.8 + (pose === 2 ? .03 : 0)); else arm(d, d * .14, -.3);
  cnHead(k, 0, -.67, p, .068, true);
  /* firelight on the side that faces the fire */
  k.setTransform(1, 0, 0, 1, 0, 0); cnTint(cv2); k.globalCompositeOperation = 'source-atop'; const g = k.createLinearGradient(d > 0 ? w : 0, 0, d > 0 ? w * .25 : w * .75, 0); g.addColorStop(0, 'rgba(255,170,70,.5)'); g.addColorStop(1, 'rgba(255,170,70,0)'); k.fillStyle = g; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'source-over';
  return { cv: cv2, w: .62, h: .98, ay: .03 };
}
/* the same canoe seen from the side, far off (bay trails after the first journey) */
function cnSidePic(fr, U) {
  const w = Math.ceil(2.5 * U), h = Math.ceil(.8 * U), cv2 = mkc(w, h), k = cv2.getContext('2d'), r = rng(77); k.translate(w / 2, h - .1 * U); k.scale(U, U); k.lineCap = 'round';
  const crew = cnCrew(r, 4);
  crew.forEach((p, j) => { const x = -.62 + j * .4, a = fr ? .16 : -.12; k.strokeStyle = '#7a4a26'; k.lineWidth = .028; k.beginPath(); k.moveTo(x + .02, -.36); k.lineTo(x + .1 + a, .0); k.stroke(); E(k, x + .11 + a * 1.2, .03, .035, .07, p.blade, -a);
    k.fillStyle = p.vest || p.shirt; cnRR(k, x - .07, -.4, .15, .3, .05); k.strokeStyle = p.shirt; k.lineWidth = .05; k.beginPath(); k.moveTo(x, -.34); k.lineTo(x + .08 + a * .5, -.2); k.stroke(); E(k, x + .005, -.47, .06, .065, p.hair); if (p.head === 1 || p.head === 2) { k.save(); k.beginPath(); k.rect(x - .1, -.56, .2, .09); k.clip(); E(k, x + .005, -.47, .066, .072, p.cap); k.restore(); } });
  k.beginPath(); k.moveTo(-1.12, -.2); k.quadraticCurveTo(-.95, -.12, -.8, -.12); k.lineTo(.84, -.12); k.quadraticCurveTo(1.0, -.13, 1.16, -.24); k.quadraticCurveTo(1.0, .04, .78, .05); k.lineTo(-.78, .05); k.quadraticCurveTo(-1.0, .03, -1.12, -.2); k.fillStyle = '#5a341c'; k.fill();
  k.fillStyle = 'rgba(255,180,120,.35)'; k.fillRect(-.82, -.12, 1.68, .022);
  return cnTint(cv2);
}

/* ---------- the family ---------- */
/* role 0: beside you, a little ahead.  1: farther out and ahead.  2: leading, far ahead. */
const CN_DEF = [
  { n: 2, role: 0, sd: -1, x: [1.98, 2.3], z: [6.4, 9.2], seed: 11 }, { n: 2, role: 0, sd: 1, x: [1.98, 2.3], z: [6.7, 9.6], seed: 23 },
  { n: 4, role: 2, sd: -1, x: [.45, 1.45], z: [12.6, 17.2], seed: 37 }, { n: 3, role: 2, sd: 1, x: [.5, 1.55], z: [13.4, 18], seed: 41 },
  { n: 3, role: 1, sd: -1, x: [3.3, 3.9], z: [9, 12.4], seed: 53 }, { n: 4, role: 1, sd: 1, x: [3.35, 3.95], z: [9.4, 12.8], seed: 67 }];
const CN_ROW = [-1.02, 1.02, -1.86, 1.86];                    // where the four leading canoes rest on the sand, across the beach (roles 2 then 1)
const CN_SPOT = [[-.92, .64], [1.52, .72], [-1.2, 1.12], [.94, .66], [-1.5, .7], [1.22, 1.16], [-1.82, 1.2], [1.84, 1.24], [-.64, 1.5], [.68, 1.54]];   // where people stand: across, and behind the fire
function cnUnit() { return clamp(Math.round(S(4.6) * G.dpr / 8) * 8, 56, 136); }
/* the pictures for one canoe. The two beside you come close at the landing, so theirs are drawn larger */
function cnPics(c, U) { const u = c.role ? U : Math.min(U * 1.7, 230); c.fr = []; for (let f = 0; f < CN_NF; f++) c.fr.push(cnCanoePic(c, f / CN_NF, c.role ? U : Math.min(U * 1.25, 170))); c.rest = cnCanoePic(c, 'rest', u); c.up = cnCanoePic(c, 'up', u); c.empty = c.role ? cnCanoePic(c, 'empty', U) : null; }
function cnBuild() {
  const U = cnUnit(), lite = !!FX.lite, th = G.th; CN.U = U; CN.key = U + '|' + (lite ? 1 : 0); CN.list = []; CN.ppl = [];
  const defs = lite ? CN_DEF.slice(0, 4) : CN_DEF;
  defs.forEach((d, i) => {
    const r = rng(d.seed * 7919), c = { k: 'cn', i, n: d.n, role: d.role, sd: d.sd, d, flip: r() < .5 ? 1 : -1, wood: CN_WOOD[i % CN_WOOD.length], x: 0, z: 10, zz: 10, xx: 0, ph: r() * 9, w1: .055 + r() * .04, w2: .11 + r() * .05, p1: r() * 7, p2: r() * 7, sp: r(), cheer: 0, cd: 0, go: 1, landed: 0, a: 0, stroke: 0, draw: cnDraw };
    c.crew = cnCrew(r, d.n); cnPics(c, U);
    c.row = c.role ? CN_ROW[i - 2] : 0; cnHome(c, 0); c.zz = c.hz; c.xx = c.hx; CN.list.push(c);
  });
  /* people on the beach: three are there to meet you, the rest step out of the canoes that land first */
  const r = rng(4242), LEG = ['#343a58', '#2a3048', '#4a4038', '#3a4a52'];
  CN_SPOT.forEach((s, i) => {
    if (lite && i > 5) return; const cr = cnCrew(r, 1)[0], host = i < 3, from = host ? null : CN.list[2 + ((i - 3) % Math.max(1, CN.list.length - 2))];
    const p = Object.assign(cr, { k: 'cnp', i, sx: s[0], sz: s[1], side: s[0] < 0 ? 1 : -1, host, from, pad: !host && !cr.kid && i !== 6, vest: host ? null : cr.vest, leg: LEG[i % 4], tall: .9 + r() * .16, a: 0, t: 0, x: 0, z: 10, ph: r() * 6, draw: cnDrawPerson });
    p.pic = [0, 1, 2].map(q => cnPersonPic(p, q, U)); CN.ppl.push(p);
  });
  CN.beach = { k: 'cnb', x: 0, z: 30, a: 0, draw: cnDrawBeach };
}
/* where a canoe wants to be on open water: its own slow drift, so the family changes places as it goes */
function cnHome(c, u) {
  const d = c.d, bk = G.th && G.th.bank, m = .5 + .5 * (.62 * Math.sin(u * c.w1 + c.p1) + .38 * Math.sin(u * c.w2 + c.p2)), q = .5 + .5 * Math.sin(u * c.w2 * .7 + c.p1 * 1.7);
  if (bk && c.role === 1) { c.hz = 13.8 + 4.6 * m; c.hx = c.sd * (1.75 + Math.max(0, bk - 2.35) * q); return; }      // a channel with shores: no room out wide, so these two go on ahead
  if (G.W > G.H * 1.15 && c.role < 2) {                       // a wide screen has room beside the signs: come in closer, out past their edges
    c.hz = c.role ? 5.6 + 3 * m : 3.8 + 2.2 * m; const x = (c.role ? 1.7 : 1.25) * 1.5 * c.hz / ZH + q * .25; c.hx = c.sd * Math.max(d.x[0], bk ? Math.min(x, bk - .62) : x); return; }
  c.hz = d.z[0] + (d.z[1] - d.z[0]) * m; const vis = G.W / 2 / S(c.hz) - .3, x1 = bk ? Math.max(d.x[0], Math.min(d.x[1], bk - .62)) : d.x[1], x = d.x[0] + (x1 - d.x[0]) * q;
  c.hx = c.sd * (c.role === 2 ? x : Math.max(d.x[0], Math.min(x, Math.max(d.x[0], vis))));
}
function cnAdd() { for (const c of CN.list) if (G.objs.indexOf(c) < 0) { c.dead = false; G.objs.push(c); } }
function cnOff() { for (const c of CN.list) c.dead = true; for (const p of CN.ppl) p.dead = true; if (CN.beach) CN.beach.dead = true; CN.list = []; CN.ppl = []; CN.beach = null; CN.on = false; CN.key = ''; }
function cnCheer(big) { for (const c of CN.list) { c.cd = .08 + c.sp * .3 + (c.role === 2 ? .12 : 0); c.cheer = big ? 1.7 : 1; c.spl = 0; } }
function cnSplash(c) {
  if (G.reduce || FX.lite || c.zz > 14 || G.parts.length > 120) return; const s = S(c.zz), x = PX(c.xx, c.zz), y = PY(c.zz);
  for (let i = 0; i < 4; i++) { const sd = i % 2 ? 1 : -1; G.parts.push({ x: x + sd * s * .3, y: y - s * .14, vx: sd * (8 + Math.random() * 26) * s / 80, vy: (-34 - Math.random() * 50) * s / 80, g: 200, life: .5, max: .5, size: Math.max(1.2, s * .022), col: '#fff' }); }
  G.rings.push({ x: c.xx, z: c.zz + .05, a: 0, life: 1.2, r: .2 });
}

/* ---------- each frame ---------- */
function cnStep(dt) {
  const r = R, jr = !!(r && r.journey && G.th && G.th.water);
  if (!jr) { if (CN.on) cnOff(); cnFar(dt); return; }
  const lite = !!FX.lite, key = cnUnit() + '|' + (lite ? 1 : 0), fresh = !CN.on || CN.run !== r;
  if (fresh) { for (const c of CN.list) c.dead = true; for (const p of CN.ppl) p.dead = true; if (CN.beach) CN.beach.dead = true; cnBuild(); CN.gate = null; CN.mile = 0; CN.fin = false; CN.landT = 0; CN.held = null; CN.age = 0; CN.snap = r.state === 'tocamp' || r.state === 'camp'; CN.on = true; CN.run = r; }
  else if (key !== CN.key) {                                  // the screen changed size or sharpness, or a slow phone asked for less: same family, new pictures
    const U = cnUnit(); if (Math.abs(U - CN.U) > CN.U * .22) { CN.U = U; for (const c of CN.list) cnPics(c, U); for (const p of CN.ppl) p.pic = [0, 1, 2].map(q => cnPersonPic(p, q, U)); }
    if (lite) { while (CN.list.length > 4) CN.list.pop().dead = true; for (const p of CN.ppl) if (p.i > 5 || (p.from && p.from.dead)) p.dead = true; CN.ppl = CN.ppl.filter(p => !p.dead); }
    CN.key = key;
  }
  cnAdd(); if (G.paused) { for (const c of CN.list) c.z = c.zz; return; }
  const st = r.state, camp = (st === 'tocamp' || st === 'camp') ? r.camp : null, still = G.reduce, t = G.t; CN.age += dt;
  /* a sign answered: paddles up for a right one, and a word of cheer every twelve words. Nothing happens on a miss. */
  const g = r.last; if (g && g.done && g !== CN.gate) {
    CN.gate = g; if (g.st && g.st.res === true) {
      let n = 0, left = 0; for (const s of r.steps) if (s.t === 'gate') { if (s.res == null) left++; else if (!s.again) n++; }
      const big = n > 0 && n % 12 === 0 && n !== CN.mile && left > 0; if (big) { CN.mile = n; tip(n + ' of ' + NW + '. Keep paddling!', 3.2); } cnCheer(big);
    }
  }
  if (!CN.fin) { let left = 0; for (let j = r.si; j < r.steps.length; j++) { const s = r.steps[j]; if (s.t === 'gate' && s.res == null) left++; } if (left <= 1 || camp) CN.fin = true; }
  const u = G.dist + t * .06, cz = camp ? camp.z : 0, sp = Math.min(1, G.v / 2.2);
  if (camp) {
    if (!CN.landT) { CN.landT = .001; for (const o of G.objs) if (o.k === 'sc' && o.z > cz - 1.6 && o.z < cz + 9 && Math.abs(o.x) < 8) o.dead = true; }      // clear the water where the beach will be
    CN.landT += dt; const b = CN.beach; if (G.objs.indexOf(b) < 0) { b.dead = false; G.objs.push(b); } b.z = cz + 8.2; b.cz = cz; b.a = CN.snap ? 1 : Math.min(1, b.a + dt * 1.6);
    if (cz < 8.2 && st === 'tocamp') G.lane = 0;             // come in to the middle of the beach, between the two canoes beside you
    if (st === 'camp' && CN.held !== r) { CN.held = r; r.wait = Math.max(r.wait, still ? 3.4 : 4.6); for (const c of CN.list) if (!c.role) c.cheer = 9; }      // hold the last view a little before the card
  }
  for (const c of CN.list) {
    cnHome(c, u); let tx = c.hx, tz = c.hz, kz = .5, kx = .5;
    if (CN.fin && c.role) { tx = c.row; tz = 15.5; kz = 1.1; kx = .7; }      // near the end the others pull ahead, to land first
    if (camp) {
      if (c.role) { tx = c.row; tz = cz + 2.05 + (c.i % 2 ? .08 : 0); if (!c.landed && (c.zz > cz - .35 || CN.snap)) c.landed = .001; kz = c.landed ? 30 : 2.2; kx = 2.4; }
      else { const lz = Math.max(cz - 1.1, ZP + .04); if (cz < 8.4) tx = c.sd * .84; if (lz <= c.zz + .02 || c.stuck) { c.stuck = 1; tz = lz; kz = 30; } kx = 1.5; }
      if (CN.snap) { c.xx = tx; c.zz = tz; }
    }
    c.rel = camp && (c.landed || c.stuck) ? tz - cz : null;
    if (still && !camp && !CN.fin) { c.xx = tx = c.sd * c.d.x[0] + (c.role === 2 ? c.sd * .4 : 0); c.zz = tz = (c.d.z[0] + c.d.z[1]) / 2; }
    c.zz += (tz - c.zz) * (1 - Math.exp(-dt * kz)); c.xx += (tx - c.xx) * (1 - Math.exp(-dt * kx)); c.z = c.zz; c.x = c.xx;
    c.a = Math.min(1, c.a + dt * .8); if (c.landed) c.landed = Math.min(1, c.landed + dt * (CN.snap ? 99 : 1.5));
    c.go += ((sp > .12 && !(camp && st === 'camp') ? 1 : 0) - c.go) * (1 - Math.exp(-dt * 4)); c.ph += dt * (.55 + .65 * sp) * (c.go > .5 ? 1 : 0);
    if (c.cd > 0) { c.cd -= dt; } else if (c.cheer > 0) { if (!c.spl) { c.spl = 1; cnSplash(c); } c.cheer -= dt; }
  }
  /* people on the sand */
  if (camp) for (const p of CN.ppl) {
    if (G.objs.indexOf(p) < 0) { p.dead = false; G.objs.push(p); }
    const f = p.from, go = p.host ? CN.beach.a > .2 : f && f.landed > .5 + (p.i % 3) * .14; if (go) p.t = CN.snap ? 9 : p.t + dt;
    const q = p.host ? 1 : clamp(p.t / 1.8, 0, 1), e = q * q * (3 - 2 * q); p.a = p.host ? CN.beach.a : clamp(p.t * 2.5, 0, 1);
    const fx = f ? f.row + (p.sx > f.row ? .22 : -.22) : p.sx, fz = f ? 1.75 : p.sz; p.x = fx + (p.sx - fx) * e; p.dz = fz + (p.sz - fz) * e; p.z = cz - .06 + p.dz * .01; p.walk = q > 0 && q < 1;
  }
  CN.snap = false;
}
function cnDraw(c) {
  const z = c.rel != null && R && R.camp ? R.camp.z + c.rel : c.zz, s = S(z) * CN_BIG * (1 + (CN_K - 1) * clamp((z - 2.6) / 2.5, 0, 1)), x = PX(c.xx, z), y0 = PY(z), still = G.reduce, t = G.t, land = c.landed || 0, a = c.a * clamp((ZFAR - z) / 5, 0, 1); if (a <= .01) return;
  const beach = CN.beach && R && R.camp && (R.state === 'tocamp' || R.state === 'camp') ? CN.beach.a : 0;
  if (c.role && land > 0) {                                    // resting on the sand: the empty hull, lying away from us
    const p = c.empty, w = p.w * s, h = p.h * s * (p.dir ? 1 : .6); ctx.globalAlpha = a * land; E(ctx, x + s * .03, y0 + s * .01, s * .24, s * .05, 'rgba(60,30,40,.3)'); ctx.drawImage(p.cv, x - w / 2, y0 - h * (1 - p.ay), w, h);
    if (land >= 1) { ctx.globalAlpha = 1; return; } ctx.globalAlpha = a * (1 - land);
  } else ctx.globalAlpha = a;
  const bob = still || (c.role === 0 && beach > .5 && R.state === 'camp') ? 0 : Math.sin(t * 1.9 + c.p1) * s * .014, up = c.cd <= 0 && c.cheer > 0, moving = c.go > .5 && G.v > .2;
  const p = up ? c.up : moving && !still ? c.fr[Math.floor(frac(c.ph) * CN_NF) % CN_NF] : c.rest, w = p.w * s, h = p.h * s, y = y0 + bob - (up && !still ? Math.sin(Math.min(1, c.cheer * 3) * Math.PI * .5) * s * .012 : 0);
  /* keep the whole canoe on the screen: slide it in from the edge, and make it a little smaller if it would then crowd the middle lane */
  const room = G.W / 2 - 2 - S(ZP) * .06, wv = (p.cw || p.w * .84) * s, kf = wv > room ? room / wv : 1, xc = clamp(x, wv * kf / 2 + 3, G.W - wv * kf / 2 - 3);      /* wv: the part of the picture that is not empty margin */
  ctx.save(); ctx.translate(xc, y0); ctx.scale(kf, kf); ctx.translate(-x, -y0);
  const xs = x + (p.sx || 0) * s;
  if (moving && !still && s > 14) {                           // wake: two soft lines opening behind the stern
    const al = ctx.globalAlpha, k2 = Math.min(1, G.v / 2), dr = p.dir || 0; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.globalAlpha = al * .6 * k2; ctx.lineWidth = Math.max(1, s * .016); ctx.beginPath();
    for (const d of [-1, 1]) { ctx.moveTo(xs + d * s * .08, y0 + s * .0); ctx.quadraticCurveTo(xs + (d * .14 - dr * .1) * s, y0 + s * .05, xs + (d * .24 - dr * .26 + .02 * Math.sin(t * 4 + c.p2 + d)) * s, y0 + s * .1); } ctx.stroke(); ctx.globalAlpha = al;
  }
  ctx.drawImage(p.cv, x - w / 2, y - h * (1 - p.ay), w, h); ctx.restore(); ctx.globalAlpha = 1;
}
function cnDrawPerson(p) {
  if (p.a <= .01 || !CN.beach || !R || !R.camp) return; const z = R.camp.z + p.dz, s = S(z), x = PX(p.x, z), y = PY(z), t = G.t, st = R ? R.state : '';
  const wave = !G.reduce && (st === 'camp' ? frac(t * .22 + p.ph) < .6 : p.host && frac(t * .3 + p.ph) < .5), pic = p.pic[G.reduce ? (st === 'camp' ? 1 : 0) : wave ? 1 + (Math.floor(t * 3.2 + p.ph) & 1) : 0];
  const w = pic.w * s, h = pic.h * s, hop = p.walk && !G.reduce ? Math.abs(Math.sin(t * 9 + p.ph)) * s * .012 : 0; ctx.globalAlpha = p.a * CN.beach.a; ctx.drawImage(pic.cv, x - w / 2, y - hop - h * (1 - pic.ay), w, h); ctx.globalAlpha = 1;
}
/* the beach: a wide flat of sand lying away from us, with the fire near its front edge */
function cnDrawBeach(b) {
  const cz = R && R.camp ? R.camp.z : b.cz, th = G.th, sk = th.sky; if (!cz || b.a <= .01) return; const zn = Math.max(1.4, cz - .5), zf = cz + 7.5, yn = PY(zn), yf = PY(zf), cy = (yn + yf) / 2, ry = (yn - yf) / 2, rx = S((zn + zf) / 2) * 6, x = PX(0, cz);
  const tn = c => mix(c, sk.tint[0], sk.tint[1] * .5); ctx.globalAlpha = b.a;
  E(ctx, x, cy + ry * .035, rx * 1.035, ry * 1.05, 'rgba(255,255,255,.42)'); E(ctx, x, cy + ry * .015, rx * 1.015, ry * 1.02, tn('#b9a37c')); E(ctx, x, cy, rx, ry, tn('#dccb9f')); E(ctx, x, cy - ry * .06, rx * .93, ry * .86, tn('#eadcb2'));
  ctx.fillStyle = tn('#c9b58a'); for (let i = 0; i < 16; i++) { const h1 = hash(i * 3.1 + 5), h2 = hash(i * 7.7 + 2), dz = .2 + h2 * 6.2, dx = (h1 * 2 - 1) * 3.6, z = cz + dz, s = S(z); ctx.fillRect(PX(dx, z) - s * .05, PY(z), s * (.06 + h1 * .1), Math.max(1, s * .014)); }
  ctx.globalAlpha = 1;
}
/* the game's own camp draws a small sandbar when it is on the water; on the journey the wide beach is already there, so only the fire is drawn */
{ const d0 = drawCamp; drawCamp = function (o) { const th = G.th; if (CN.on && CN.beach && CN.beach.a > 0 && R && R.journey && th.water) { th.water = false; try { d0(o); } finally { th.water = true; } } else d0(o); }; }
/* open water for the family: on the journey, things in the water keep out of the channel the other canoes use */
{ const p0 = place, r0 = resetWorld;
  resetWorld = function () { CN.jr = !!(WX && WX.force === 'sunset' && save.done && G.th && G.th.mode === 'bay' && !G.th.bank); r0(); };
  place = function (e, x, z, fixed) { if (CN.jr && !fixed && e && e.def) { const mn = (G.W > G.H * 1.15 ? 6.9 : 4.3) + e.def.ww * .5; if (Math.abs(x) < mn) x = (x < 0 ? -1 : 1) * (mn + Math.random() * 1.6); } p0(e, x, z, fixed); }; }

/* ---------- after the first journey: now and then a canoe crosses far off on the bay trails ---------- */
function cnFar(dt) {
  const r = R, th = G.th, f = CN.far;
  if (!r || r.journey || !th || th.mode !== 'bay' || th.bank || !(save.jn > 0) || (th.sky && th.sky.rain === 2)) { if (f) { f.dead = true; CN.far = null; } return; }
  if (G.paused || G.reduce) { if (f) f.z = f.zz; return; }
  if (!f) { CN.farT -= dt; if (CN.farT > 0 || r.state === 'gather' || r.state === 'tocamp' || r.state === 'camp') return; CN.farT = 45 + Math.random() * 40; const U = clamp(Math.round(S(17) * G.dpr), 20, 64);
    if (!CN.side || CN.sideK !== U + th.wx) { CN.side = [cnSidePic(0, U), cnSidePic(1, U)]; CN.sideK = U + th.wx; }
    const d = Math.random() < .5 ? 1 : -1, zz = 17.5 + Math.random() * 3.5, edge = G.W / 2 / S(zz) + 1.6; CN.far = { k: 'cnf', x: -d * edge, z: zz, zz, d, edge, ph: Math.random() * 5, draw: cnDrawFar }; G.objs.push(CN.far); return; }
  if (G.objs.indexOf(f) < 0) { CN.far = null; return; }
  f.x += f.d * dt * .42; f.z = f.zz; f.ph += dt * 1.5; if (Math.abs(f.x) > f.edge + .2) { f.dead = true; CN.far = null; }
}
function cnDrawFar(f) {
  const z = f.zz, s = S(z), x = PX(f.x, z), y = PY(z), im = CN.side[Math.floor(f.ph) & 1], w = 2.5 * s, h = .8 * s, a = clamp((f.edge - Math.abs(f.x)) / 1.2, 0, 1) * .92; if (!im || a <= 0) return;
  ctx.globalAlpha = a; E(ctx, x, y + s * .03, s * 1.05, s * .05, 'rgba(22,12,48,.28)'); ctx.save(); ctx.translate(x, y + Math.sin(G.t * 1.7 + f.ph) * s * .012); ctx.scale(f.d, 1); ctx.drawImage(im, -w / 2, -h * .875, w, h); ctx.restore(); ctx.globalAlpha = 1;
}
(G.hooks || (G.hooks = [])).push(cnStep);

