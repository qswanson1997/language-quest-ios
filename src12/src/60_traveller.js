/* ===== Language Quest 1.2 — the traveller, redrawn =====
   The same person, the same size and the same clothes as before, now with form: every part of the body (shirt, sleeves, trousers, boots,
   hands, hair, paddle, canoe with its load) is painted once into a small offscreen picture, lit softly from the upper left like the hats
   and the canoe, and the pictures are then moved like a paper puppet: a walk with bending knees, and a paddle stroke that reaches, pulls,
   lifts and swings over the bow. Nothing is painted, and nothing is allocated, while a trail is running.
   The things from Camp are drawn by their own code in wear.js, unchanged, at the places they always had.
   New: what is carried on the back on walking trails (day pack, basket, bag, mat) rides behind the paddler in the canoe.
   The traveller is seen from behind, so there is no face; the hair, ears and neck show when no wide hat covers them.
   All measures are hundredths of the traveller's size s (x to the right, y down, the feet or the waterline at 0). */
const TV = { run: { s: 0 }, pv: { s: 0 }, u: .5, side: 1, t: 0, SK: '#b9805a', HAIR: '#1d1410', PANT: '#343a58', BOOT: '#3a2416' };

/* one part: a canvas w x h units with its own zero point at (ox, oy) */
function tvPart(q, w, h, ox, oy, fn) {
  const c = mkc(w * q, h * q), k = c.getContext('2d'); k.scale(q, q); k.translate(ox, oy); k.lineCap = 'round'; k.lineJoin = 'round'; fn(k);
  return { c, w, h, ox, oy };
}
/* soft light over whatever is already painted: light from the left, shade to the right and below. l, r: the left and right edge */
function tvLight(k, l, r, t, b, col, a, flat) {
  const dk = mixh(col, '#180e20', .68), lt = mixh(col, '#fff0d0', .62), w = r - l; k.save(); k.globalCompositeOperation = 'source-atop';
  let g = k.createLinearGradient(l, 0, r, w * .12); g.addColorStop(0, rgba(lt, .1 * a)); g.addColorStop(.2, rgba(lt, .32 * a)); g.addColorStop(.44, rgba(lt, 0)); g.addColorStop(.56, rgba(dk, 0)); g.addColorStop(.88, rgba(dk, .62 * a)); g.addColorStop(1, rgba(dk, .46 * a)); k.fillStyle = g; k.fillRect(l - 9, t - 9, w + 18, b - t + 18);
  if (flat) { k.restore(); return; }
  g = k.createLinearGradient(0, t, 0, b); g.addColorStop(0, rgba(lt, .16 * a)); g.addColorStop(.3, rgba(lt, 0)); g.addColorStop(.62, rgba(dk, 0)); g.addColorStop(1, rgba(dk, .34 * a)); k.fillStyle = g; k.fillRect(l - 9, t - 9, w + 18, b - t + 18); k.restore();
}
/* a cloth fold: a soft dark crease with a lit edge on its left. p: [x0, y0, cx, cy, x1, y1] */
function tvFold(k, p, w, col, a) {
  const dk = mixh(col, '#160c28', .75), lt = mixh(col, '#fff0d0', .6); k.save(); k.globalCompositeOperation = 'source-atop';
  const go = (dx, dy, c, ww) => { k.beginPath(); k.moveTo(p[0] + dx, p[1] + dy); k.quadraticCurveTo(p[2] + dx, p[3] + dy, p[4] + dx, p[5] + dy); k.strokeStyle = c; k.lineWidth = ww; k.stroke(); };
  go(-w * .8, -w * .7, rgba(lt, .2 * a), w * 1.1); go(w * .2, w * .3, rgba(dk, .1 * a), w * 2.6); go(0, 0, rgba(dk, .13 * a), w * 1.5); go(0, 0, rgba(dk, .17 * a), w * .7); k.restore();
}
/* soft shade cast on what is painted (under a brim, beside a pack) */
function tvCast(k, x, y, rx, ry, a) { k.save(); k.globalCompositeOperation = 'source-atop'; for (const m of [1, .84, .66]) E(k, x, y, rx * m, ry * m, `rgba(20,10,30,${a / 3})`); k.restore(); }
/* a sleeve or trouser leg that hangs from (0,0) down to (0,len); wa, wb: half width at the top and the bottom */
function tvTube(k, len, wa, wb, col, folds) {
  k.beginPath(); k.moveTo(-wa, 0); k.quadraticCurveTo(-wa * 1.04, len * .5, -wb, len); k.quadraticCurveTo(0, len + wb * .5, wb, len); k.quadraticCurveTo(wa * 1.04, len * .5, wa, 0); k.arc(0, 0, wa, 0, Math.PI, true); k.fillStyle = col; k.fill();
  tvLight(k, -wa, wa, -wa, len + wb, col, .95, 1); for (const f of folds) tvFold(k, f, f[6] || .9, col, f[7] || .8);
}
/* the day pack, the shape and colours it always had, now with a seam, a pocket edge and light */
function tvPack(k, W) {
  const a = W.pk1 || '#3d6a66', b = W.pk2 || '#4f827c'; k.fillStyle = a; k.beginPath(); k.roundRect(-10.5, -66, 21, 27, 6); k.fill(); tvLight(k, -10.5, 10.5, -66, -39, a, .8);
  k.strokeStyle = 'rgba(0,0,0,.24)'; k.lineWidth = .7; k.beginPath(); k.moveTo(-7.4, -55.4); k.quadraticCurveTo(0, -56.6, 7.4, -55.4); k.stroke();
  k.fillStyle = 'rgba(10,16,20,.24)'; k.beginPath(); k.roundRect(-7.7, -51.6, 15.6, 10.4, 3); k.fill(); k.fillStyle = b; k.beginPath(); k.roundRect(-7.5, -52, 15, 10, 3); k.fill();
  k.fillStyle = 'rgba(255,255,255,.16)'; k.beginPath(); k.roundRect(-6.6, -51.5, 13.2, 1.5, .7); k.fill(); k.fillStyle = 'rgba(0,0,0,.13)'; k.beginPath(); k.roundRect(1.6, -52, 5.9, 10, 3); k.fill();
}
/* what is carried, painted on its own at size q pixels per unit in the walking position */
function tvCarry(k, W) { if (W.carry) { k.save(); k.scale(.01, .01); wearCarry(k, W.carry, 100, 0); k.restore(); } else if (W.carry !== 0) tvPack(k, W); }

/* paint every part for one size and one set of clothes */
function tvBuild(B, s, d, water, W, hull) {
  tvFree(B); const q = s / 100 * (FX.lite ? d : Math.max(2, d * 1.05)), shirt = W.coat || G.shirt, SK = TV.SK;
  B.s = s; B.d = d; B.water = water; B.shirt = shirt; B.blade = G.blade; B.body = W.body; B.carry = W.carry; B.hat = W.hat; B.pad = W.pad; B.pk = W.pk1; B.hull = hull; B.lite = FX.lite;
  const wide = W.hat === undefined || W.hat && W.hat !== Wear._sp.hcap && W.hat !== Wear._sp.hknit;      // a brimmed hat shades the neck and shoulders
  /* hands: a loose fist, knuckles away from us */
  B.hand = tvPart(q, 12, 12, 6, 6, k => { k.beginPath(); k.ellipse(0, .3, 3.9, 4.2, 0, 0, TAU); k.fillStyle = SK; k.fill(); E(k, -2.7, -.6, 1.5, 2.5, SK, .35); tvLight(k, -4, 4, -4, 4.6, SK, .8); k.strokeStyle = 'rgba(90,45,25,.4)'; k.lineWidth = .5; k.beginPath(); for (const x of [-.7, .9, 2.3]) { k.moveTo(x, 1); k.lineTo(x * 1.05, 3.9 - Math.abs(x) * .4); } k.stroke(); });
  const nk = water ? 8.6 : 10.6, hr = water ? 8.5 : 9.5, hh = water ? 8.5 : 10;
  /* head from behind: ears, neck, and short dark hair with a soft shine */
  B.head = tvPart(q, 28, 34, 14, 15, k => {
    k.fillStyle = SK; k.beginPath(); k.moveTo(-4.3, 4); k.lineTo(-4.7, nk - 1.4); k.quadraticCurveTo(0, nk + 1.6, 4.7, nk - 1.4); k.lineTo(4.3, 4); k.fill(); tvLight(k, -5, 5, 2, 12, SK, .9); tvCast(k, 0, 8, 7, wide ? 5 : 3, .5);
    for (const e of [-1, 1]) { E(k, e * hr * .98, 1.5, 1.6, 2.5, SK, e * -.15); E(k, e * hr * 1.0, 1.6, .8, 1.5, 'rgba(110,55,35,.45)', e * -.15); }
    k.save(); k.beginPath(); k.moveTo(-hr, 0); k.arc(0, 0, hr, Math.PI, TAU); k.bezierCurveTo(hr, hh * .7, hr * .62, hh * 1.1, 0, hh * 1.1); k.bezierCurveTo(-hr * .62, hh * 1.1, -hr, hh * .7, -hr, 0); k.fillStyle = TV.HAIR; k.fill(); k.clip();
    for (let i = 0; i < 26; i++) { const f = hash(i * 3.1 + 2) * 2 - 1, y0 = -hh * (.2 + .5 * hash(i + 9)), l = hh * (.5 + .7 * hash(i * 5 + 1)); k.lineWidth = .35 + .4 * hash(i * 7); k.strokeStyle = i % 2 ? 'rgba(112,82,66,.2)' : 'rgba(0,0,0,.3)'; k.beginPath(); k.moveTo(f * hr * .72, y0); k.quadraticCurveTo(f * hr * 1.02, y0 + l * .5, f * hr * .92, y0 + l); k.stroke(); }
    k.lineWidth = 1.5; k.strokeStyle = 'rgba(150,120,105,.2)'; k.beginPath(); k.ellipse(0, 1, hr * .72, hh * .78, 0, Math.PI * 1.08, Math.PI * 1.52); k.stroke(); k.lineWidth = .7; k.strokeStyle = 'rgba(190,165,150,.22)'; k.beginPath(); k.ellipse(0, 1, hr * .72, hh * .78, 0, Math.PI * 1.12, Math.PI * 1.46); k.stroke(); k.restore();
  });
  const collar = (k, y) => { k.fillStyle = mixh(shirt, '#160c28', .3); k.beginPath(); k.ellipse(0, y, 6.6, 2.4, 0, 0, TAU); k.fill(); k.strokeStyle = mixh(shirt, '#fff0d0', .16); k.lineWidth = .9; k.beginPath(); k.ellipse(0, y + .3, 6.5, 2.5, 0, .1, Math.PI - .1); k.stroke(); };
  if (water) {
    /* back and hips of someone sitting low in the canoe */
    B.torso = tvPart(q, 44, 52, 22, 48, k => {
      E(k, 0, -9.5, 12.6, 4.6, TV.PANT); tvLight(k, -12.6, 12.6, -14, -5, TV.PANT, .8);
      k.beginPath(); k.moveTo(-5.5, -44.6); k.quadraticCurveTo(-12.4, -43.4, -13, -37); k.quadraticCurveTo(-12.2, -26, -13, -13.5); k.quadraticCurveTo(-12, -9.8, 0, -9.4); k.quadraticCurveTo(12, -9.8, 13, -13.5); k.quadraticCurveTo(12.2, -26, 13, -37); k.quadraticCurveTo(12.4, -43.4, 5.5, -44.6); k.closePath(); k.fillStyle = shirt; k.fill();
      tvLight(k, -13, 13, -44, -9, shirt, 1);
      for (const f of [[-11, -36, -7, -31, -2, -30], [11, -35, 7.5, -30, 4, -28.6], [-12, -17, -5, -13.6, 2, -15], [12, -20, 6, -15.4, -1, -13.4], [-11.4, -23, -8, -20, -4, -20.4]]) tvFold(k, f, 1.05, shirt, .85);
      tvFold(k, [0, -41, .7, -28, 0, -14], .7, shirt, .45);
      if (W.body) wearBody(k, W.body, 100, -44, .13, .34, shirt); if (W.body && W.body !== 'hood') tvSoft(k, -16, 16, -44, -4); else collar(k, W.body ? -99 : -43.6);
      tvCast(k, 0, wide ? -43 : -45, wide ? 19 : 9, wide ? 7 : 4, wide ? .5 : .34);
    });
  } else {
    B.torso = tvPart(q, 48, 56, 24, 78, k => {
      k.beginPath(); k.moveTo(-6, -73); k.quadraticCurveTo(-15, -71.6, -16, -64); k.quadraticCurveTo(-15.2, -50, -16, -37); k.quadraticCurveTo(-15.6, -32.6, -9, -32); k.quadraticCurveTo(0, -30.9, 9, -32); k.quadraticCurveTo(15.6, -32.6, 16, -37); k.quadraticCurveTo(15.2, -50, 16, -64); k.quadraticCurveTo(15, -71.6, 6, -73); k.closePath(); k.fillStyle = shirt; k.fill();
      tvLight(k, -16, 16, -73, -31, shirt, 1);
      for (const f of [[-14, -63, -10, -57, -4, -55.4], [14, -62, 10.4, -56, 6, -54], [-15, -45, -8, -39.6, 0, -40.6], [15, -48, 8, -41.6, 1, -39.4], [-14.6, -38, -9, -35.4, -4, -36], [14.6, -40, 10, -36.4, 5, -35.6]]) tvFold(k, f, 1.2, shirt, .85);
      k.save(); k.globalCompositeOperation = 'source-atop'; k.strokeStyle = 'rgba(20,10,30,.2)'; k.lineWidth = .6; k.beginPath(); k.moveTo(-15.6, -35); k.quadraticCurveTo(0, -32.9, 15.6, -35); k.stroke(); k.restore();
      if (W.body) wearBody(k, W.body, 100, -72, .16, .4, shirt); if (W.body && W.body !== 'hood') tvSoft(k, -19, 19, -72, -26); else collar(k, W.body ? -99 : -71.9);
      /* what is on the back throws a soft shadow on the cloth */
      if (W.carry !== 0) tvCast(k, 1.4, W.carry === 'mat' ? -58.6 : -51.5, W.carry === 'mat' ? 18 : 14.5, W.carry === 'mat' ? 7.5 : 16, .36);
      if (W.carry) { wearCarry(k, W.carry, 100, 0); } else if (W.carry !== 0) { const p = tvPart(q, 24, 30, 12, 68, m => tvPack(m, W)); k.drawImage(p.c, -12, -68, 24, 30); p.c.width = p.c.height = 1; }
      tvCast(k, 0, wide ? -71 : -74, wide ? 22 : 10, wide ? 8 : 5, wide ? .5 : .34);
    });
  }
  /* sleeves */
  const ua = water ? 14 : 13, aw = water ? 3.9 : 4.1;
  B.ua = ua; B.up = tvPart(q, 14, ua + 13, 7, 6, k => tvTube(k, ua, aw, aw * .9, shirt, [[3.6, ua * .42, 1.4, ua * .56, -1.4, ua * .54], [-3.6, ua * .78, -1, ua * .95, 1.8, ua * .9]]));
  B.fa = tvPart(q, 14, 24, 7, 6, k => { tvTube(k, 11.6, aw * .92, 3.1, shirt, [[3.2, 1.2, 1, 3, -1.6, 2.6], [-2.8, 6.4, 0, 7.8, 2, 7]]); k.save(); k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(20,10,30,.2)'; k.fillRect(-5, 9.8, 10, .7); k.restore(); });
  if (!water) {
    /* trousers: thigh and shin, the right leg a little in shade as before; boots flat, and with the heel lifted so the sole shows */
    const P1 = TV.PANT, P2 = '#2d334d';
    B.th = [P1, P2].map(c => tvPart(q, 18, 30, 9, 7, k => tvTube(k, 17, 5.6, 4.9, c, [[-4.8, 12.6, -1.6, 15.4, 2, 15], [4.8, 5, 1.4, 8.4, -.6, 9.6]])));
    B.sh = [P1, P2].map(c => tvPart(q, 18, 28, 9, 7, k => { tvTube(k, 15.4, 4.9, 4.9, c, [[4.6, 1, 1.4, 3.6, -2, 3.2], [-4.4, 10.6, -1, 13, 3, 12.4]]); k.save(); k.globalCompositeOperation = 'source-atop'; k.fillStyle = 'rgba(10,10,30,.26)'; k.fillRect(-6, 13.9, 12, .7); k.restore(); }));
    B.bt = tvPart(q, 18, 14, 9, 8, k => { k.fillStyle = TV.BOOT; k.beginPath(); k.moveTo(-4.4, -6); k.lineTo(4.4, -6); k.quadraticCurveTo(5, -2.4, 6.2, -.6); k.quadraticCurveTo(6.8, 2.6, 4, 3); k.lineTo(-4, 3); k.quadraticCurveTo(-6.8, 2.6, -6.2, -.6); k.quadraticCurveTo(-5, -2.4, -4.4, -6); k.fill(); tvLight(k, -6.6, 6.6, -6, 3, TV.BOOT, .9); k.fillStyle = '#1d120b'; k.beginPath(); k.roundRect(-6, 1.9, 12, 1.9, .9); k.fill(); k.strokeStyle = 'rgba(255,225,190,.16)'; k.lineWidth = .6; k.beginPath(); k.moveTo(0, -5); k.lineTo(0, 1); k.stroke(); });
    B.sole = tvPart(q, 18, 18, 9, 7, k => { k.fillStyle = TV.BOOT; k.beginPath(); k.roundRect(-5, -6, 10, 9, 3); k.fill(); tvLight(k, -5, 5, -6, 3, TV.BOOT, .8); k.fillStyle = '#1d120b'; k.beginPath(); k.moveTo(-3.8, -1); k.bezierCurveTo(-4.8, 3, -5.6, 5, -4.8, 7.4); k.bezierCurveTo(-3.4, 10, 3.4, 10, 4.8, 7.4); k.bezierCurveTo(5.6, 5, 4.8, 3, 3.8, -1); k.quadraticCurveTo(0, -2.6, -3.8, -1); k.fill(); k.strokeStyle = 'rgba(190,160,130,.3)'; k.lineWidth = .7; k.beginPath(); for (const y of [.8, 2.4, 5.4, 7]) { k.moveTo(-3, y); k.lineTo(3, y); } k.stroke(); });
  } else {
    /* the paddle hangs from its handle at (0,0); the blade is the one chosen at Camp, in the chosen colour. 57 units long to the end of the plain blade */
    const pad = k => {
      k.strokeStyle = '#7a4a26'; k.lineWidth = 3; k.beginPath(); k.moveTo(0, 0); k.lineTo(0, 42); k.stroke(); k.lineWidth = 3.4; k.beginPath(); k.moveTo(-3.4, 0); k.lineTo(3.4, 0); k.stroke();
      k.strokeStyle = 'rgba(255,215,165,.4)'; k.lineWidth = .8; k.beginPath(); k.moveTo(-.8, 1); k.lineTo(-.8, 40); k.stroke();
      const b = tvPart(q, 20, 40, 10, 12, m => { bladeAt(m, 0, 0, 4.5, 10, 0, G.blade, W.pad); tvLight(m, -4.8, 4.8, -10, 11, G.blade, .75); m.save(); m.globalCompositeOperation = 'source-atop'; m.strokeStyle = 'rgba(20,10,20,.2)'; m.lineWidth = 1.2; m.beginPath(); m.moveTo(0, -9); m.lineTo(0, 6); m.stroke(); m.strokeStyle = 'rgba(255,240,215,.22)'; m.lineWidth = .7; m.beginPath(); m.moveTo(-.8, -9); m.lineTo(-.8, 5); m.stroke(); m.restore(); });
      k.drawImage(b.c, -10, 35, 20, 40); b.c.width = b.c.height = 1; };
    B.pd = tvPart(q, 22, 76, 11, 4, pad);
    B.wet = tvPart(q, 22, 76, 11, 4, k => { pad(k); k.globalCompositeOperation = 'destination-out'; const g = k.createLinearGradient(0, 43, 0, 52); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)'); k.fillStyle = g; k.fillRect(-11, 43, 22, 40); });
    /* the canoe as it was, the paddler's shade on its floor, and what is carried lying in the stern */
    B.boat = tvPart(q, 56, 105, 28, 81, k => {
      if (hull) { k.imageSmoothingQuality = 'high'; k.drawImage(hull, -28, -81, 56, 105); } k.save(); k.globalCompositeOperation = 'source-atop'; for (const m of [1, .8, .6]) E(k, 2.6, -10, 16 * m, 8 * m, 'rgba(20,8,6,.16)'); k.restore();
      if (W.carry === 0) return;
      const kind = W.carry, y0 = kind === 'mat' || kind === 'bag' ? -65 : kind === 'basket' || kind === 'dry' ? -68 : -66, y1 = kind === 'mat' ? -54.5 : kind === 'bag' ? -44 : kind === 'basket' || kind === 'dry' ? -40 : -39, z = kind === 'mat' ? .86 : kind === 'bag' ? .8 : kind === 'basket' ? .72 : .66, cy = kind === 'mat' ? 3.5 : 4.6, hw = kind === 'mat' ? 17.5 : kind === 'bag' ? 13 : kind === 'basket' ? 12 : 10.5;
      E(k, 1.2, cy + 1.6, hw * z + 1.4, (y1 - y0) / 2 * z + 1.2, 'rgba(20,8,6,.42)');
      k.save(); k.translate(0, cy - (y0 + y1) / 2 * z); k.scale(z, z);
      if (kind === 'bag' || kind === 'basket') { k.strokeStyle = '#7a5a30'; k.lineWidth = 1.3; k.beginPath(); k.moveTo(-8.6, y0 + .6); k.quadraticCurveTo(0, y0 - 6.4, 8.6, y0 + .6); k.stroke(); }      // its cord, lying loose
      const p = tvPart(q, 44, 40, 22, 74, m => { m.beginPath(); m.rect(-22, y0 - 1.4, 44, 40); m.clip(); if (kind) wearCarry(m, kind, 100, 0); else tvPack(m, W); if (kind) tvSoft(m, -hw, hw, y0, y1); }); k.drawImage(p.c, -22, -74, 44, 40); p.c.width = p.c.height = 1; k.restore();
    });
  }
  for (const n in B) { const p = B[n]; if (p && p.c && p.ox !== undefined) tvTrim(p); else if (Array.isArray(p)) p.forEach(tvTrim); }
}
/* cut the empty margin off a painted part: less to keep and less to draw */
function tvTrim(p) {
  const w = p.c.width, h = p.c.height, D = p.c.getContext('2d').getImageData(0, 0, w, h).data; let x0 = w, x1 = 0, y0 = h, y1 = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (D[(y * w + x) * 4 + 3] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  if (x1 < x0) return; x0 = Math.max(0, x0 - 1); y0 = Math.max(0, y0 - 1); x1 = Math.min(w - 1, x1 + 1); y1 = Math.min(h - 1, y1 + 1);
  const c = mkc(x1 - x0 + 1, y1 - y0 + 1), qx = p.w / w, qy = p.h / h; c.getContext('2d').drawImage(p.c, -x0, -y0); p.c.width = p.c.height = 1; p.c = c; p.ox -= x0 * qx; p.oy -= y0 * qy; p.w = c.width * qx; p.h = c.height * qy;
}
/* a light touch of the same soft light over a thing from Camp; its drawing stays as it is */
function tvSoft(k, l, r, t, b) { k.save(); k.globalCompositeOperation = 'source-atop'; const g = k.createLinearGradient(l, 0, r, 0); g.addColorStop(0, 'rgba(255,246,220,.14)'); g.addColorStop(.4, 'rgba(255,246,220,0)'); g.addColorStop(.6, 'rgba(30,16,30,0)'); g.addColorStop(1, 'rgba(30,16,30,.26)'); k.fillStyle = g; k.fillRect(l - 6, t - 6, r - l + 12, b - t + 12); k.restore(); }
function tvFree(B) { for (const n in B) { const p = B[n]; if (p && p.c && p.ox !== undefined) p.c.width = p.c.height = 1; else if (Array.isArray(p)) p.forEach(o => { o.c.width = o.c.height = 1; }); } B.s = 0; }
/* the parts for this size and these clothes; painted again only when something has changed */
function tvParts(B, s, d, water, W, hull) {
  if (B.s !== s || B.d !== d || B.water !== water || B.shirt !== (W.coat || G.shirt) || B.blade !== G.blade || B.body !== W.body || B.carry !== W.carry || B.hat !== W.hat || B.pad !== W.pad || B.pk !== W.pk1 || B.hull !== hull || B.lite !== FX.lite) tvBuild(B, s, d, water, W, hull);
  return B;
}
/* draw a part at (x, y), turned by a and stretched along its length */
function tvPut(c, p, x, y, a, sx, sy) { c.save(); c.translate(x, y); if (a) c.rotate(a); if (sx !== undefined) c.scale(sx, sy); c.drawImage(p.c, -p.ox, -p.oy, p.w, p.h); c.restore(); }
/* a hanging part from (x0,y0) to (x1,y1); len: its length as painted */
function tvSeg(c, p, len, x0, y0, x1, y1) { const dx = x1 - x0, dy = y1 - y0; tvPut(c, p, x0, y0, Math.atan2(-dx, dy), 1, Math.max(.35, Math.sqrt(dx * dx + dy * dy) / len)); }
/* an arm from the shoulder to the hand; bx, by: which way the elbow points */
function tvArm(c, B, sx, sy, hx, hy, bx, by) {
  const dx = hx - sx, dy = hy - sy, D = Math.sqrt(dx * dx + dy * dy), b = Math.sqrt(Math.max(0, 182 - D * D / 4)) * .8, ex = sx + dx * .52 + bx * b, ey = sy + dy * .52 + by * b;
  tvSeg(c, B.up, B.ua, sx, sy, ex, ey); tvSeg(c, B.fa, 13.6, ex, ey, hx, hy); tvPut(c, B.hand, hx, hy, Math.atan2(-(hx - ex), hy - ey));
}
/* the stroke. For u = 0..1 on the right side: where the handle (gx, gy) and the end of the blade (tx, ty) are. Mirrored for the left side */
const TVK = [ /* u, gx, gy, tx, ty */
  [0, 0, -47, 1, -79], [.1, 15, -57, 29, -52], [.18, 23, -57, 34, -17], [.24, 24.4, -56, 36, -6], [.42, 25, -54, 37, 6], [.6, 24.6, -51, 37, 15], [.72, 24, -53, 42, 4], [.86, 18, -56, 36, -28], [1, 0, -47, 1, -79]];
const TVP = new Float32Array(4);
function tvStroke(u) { let i = 0; while (i < TVK.length - 2 && u > TVK[i + 1][0]) i++; const a = TVK[i], b = TVK[i + 1], p = TVK[i ? i - 1 : i], n = TVK[i + 2 < TVK.length ? i + 2 : i + 1], h = b[0] - a[0], q = clamp((u - a[0]) / h, 0, 1), q2 = q * q, q3 = q2 * q;
  for (let j = 1; j < 5; j++) { const ma = (b[j] - p[j]) / (b[0] - p[0]) * h * .8, mb = (n[j] - a[j]) / (n[0] - a[0]) * h * .8; TVP[j - 1] = (2 * q3 - 3 * q2 + 1) * a[j] + (q3 - 2 * q2 + q) * ma + (3 * q2 - 2 * q3) * b[j] + (q3 - q2) * mb; } }

drawTraveller = function (ctx, pv) {
  const W = G.wear || WEAR0, still = !!pv || G.reduce, th = pv ? pv.th : G.th, water = !!th.water, s = pv ? pv.s : S(ZP) * (water ? .72 : .64) * G.pfit, x = pv ? pv.x : PX(G.px, ZP), y = pv ? pv.y : PY(ZP), moving = !pv && G.v > .2, t = pv ? 0 : G.t;
  const lean = pv ? 0 : clamp((G.lane - G.px) * .22, -.25, .25), ch = pv ? 0 : G.cheer, up = ch > 0 ? Math.sin(Math.min(1, (1 - ch) * 2.2) * Math.PI) : 0, U = s / 100;
  const hull = water ? (th.mode === 'river' ? W.hullR : W.hull) || G.hull : null, B = tvParts(pv ? TV.pv : TV.run, s, pv ? 2 : G.dpr, water, W, hull);
  const dt = clamp(t - TV.t, 0, .1); if (!pv) TV.t = t;
  ctx.save(); ctx.translate(x, y);
  if (water) {
    ctx.translate(0, still ? 0 : Math.sin(t * 2.1) * s * .012); ctx.rotate(lean * .6 + (still ? 0 : Math.sin(t * 1.3) * .012));
    if (moving) { ctx.lineCap = 'round'; for (let i = 0; i < 2; i++) { ctx.strokeStyle = i ? 'rgba(255,255,255,.2)' : 'rgba(255,255,255,.38)'; ctx.lineWidth = s * (.02 - i * .006); ctx.beginPath(); for (let d = -1; d < 2; d += 2) { ctx.moveTo(d * s * (.24 + i * .05), s * i * .08); ctx.quadraticCurveTo(d * s * (.3 + i * .08), s * .2, d * s * (.4 + i * .12 + .03 * Math.sin(t * 5 + i)), s * (.3 + i * .05)); } ctx.stroke(); } }
    E(ctx, 0, s * .08, s * .32, s * .2, 'rgba(8,22,40,.28)');
    ctx.scale(U, U);
    /* where in the stroke: about one second a side; when the world waits, the paddle comes to rest in the water */
    if (!pv) { const go = moving ? .99 : TV.u < .4 || TV.u > .62 ? .8 : 0; TV.u += dt * go; if (TV.u >= 1) { TV.u -= 1; TV.side = -TV.side; } }
    const u = pv ? .4 : TV.u, sd = pv ? 1 : TV.side, wet = u > .2 && u < .63;
    if (moving && u > .2 && sd !== G.stroke) { G.stroke = sd; Snd.play('paddle'); if (!G.reduce) { for (let i = 0; i < 6; i++) G.parts.push({ x: x + sd * s * .36, y: y - s * .08, vx: sd * (10 + Math.random() * 40), vy: -30 - Math.random() * 60, g: 240, life: .5, max: .5, size: 1.5 + Math.random() * 2, col: '#fff' }); G.rings.push({ x: G.px + sd * .36 * s / S(ZP), z: ZP + .12, a: 0, life: 1.3, r: .06 }); } }
    tvStroke(u); let gx = TVP[0] * sd, gy = TVP[1], tx = TVP[2] * sd, ty = TVP[3] + (still || moving ? 0 : Math.sin(t * 1.6) * .8), f1 = .54, f0 = .02; const c = Math.min(1, up * 2);
    if (c > 0) { const py = -(62 + 14 * up), k = c * c * (3 - 2 * c); gx += (-sd * 34 - gx) * k; gy += (py - gy) * k; tx += (sd * 47 - tx) * k; ty += (py - ty) * k; f1 += (.667 - f1) * k; f0 += (.173 - f0) * k; }      // paddle held up high: a little cheer
    const rot = still ? 0 : sd * (.05 - Math.abs(u - .4) * .13) * (1 - c), dx = tx - gx, dy = ty - gy, len = Math.sqrt(dx * dx + dy * dy) / 57, ang = Math.atan2(-dx, dy);
    tvPut(ctx, B.boat, 0, 0, 0);
    const sx = sd * 11.2, nx = gx + dx * f1, ny = gy + dy * f1, fx = gx + dx * f0, fy = gy + dy * f0;
    if (wet && !c && !pv) { ctx.strokeStyle = 'rgba(255,255,255,.42)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(gx + dx * .8, gy + dy * .8, 6.6, 2.1, 0, 0, TAU); ctx.stroke(); }
    tvPut(ctx, wet && !c && !pv ? B.wet : B.pd, gx, gy, ang, 1, len);
    ctx.rotate(rot); tvArm(ctx, B, -sx, -38.4, fx, fy, -sd * .3 * (1 - c) - sd * c * .9, c ? .4 : -.9);
    if (c) tvArm(ctx, B, sx, -38.4, nx, ny, sd * .9, .4);      // both arms up: behind the hat
    tvPut(ctx, B.torso, 0, 0, 0);
    if (!c) tvArm(ctx, B, sx, -38.2, nx, ny, sd * .35, .94);
    ctx.rotate(-rot * .5); tvPut(ctx, B.head, 0, -50, 0); hatAt(ctx, 0, -53, 20);
  } else {
    const gr = RD.hilly && !still ? clamp(prf(RD.pgr, G.dist + ZP) * (1 - RD.cb), -.3, .3) : 0, ph = t * (moving ? 9 + gr * 5 : 0), sw = moving ? Math.sin(ph) : 0, cw = moving ? Math.cos(ph) : 0, hop = up * 16, bob = (moving ? Math.abs(cw) * 2 : 0) + hop, am = G.reduce ? .5 : 1;      // gr: the grade underfoot
    if (!pv && th.L && th.shK > .3) E(ctx, clamp((x - G.sunX) / G.H, -.6, .6) * s * .4, s * .2 * th.shK, s * .15, s * .3 * th.shK, TV.shC && TV.shA === th.sky.sa ? TV.shC : (TV.shA = th.sky.sa, TV.shC = `rgba(10,16,30,${th.sky.sa * .4})`));
    E(ctx, 0, 0, s * (.24 - up * .05), s * .06, 'rgba(0,0,0,.28)'); ctx.rotate(lean * .4); if (gr && moving) ctx.scale(1, 1 - gr * .14);
    if (moving && (sw > 0 ? 1 : -1) !== G.stroke) { G.stroke = sw > 0 ? 1 : -1; Snd.play('step'); if (!G.reduce && !th.road && G.parts.length < 150) G.parts.push({ x: x + G.stroke * s * .08, y: y - s * .02, vx: G.stroke * 8, vy: -8, life: .5, max: .5, size: s * .07, gr: 2.2, im: G.puff, a: th.sky.rain ? .15 : .4 }); }
    ctx.scale(U, U); const sway = still ? 0 : -sw * .9;
    for (let i = 0; i < 2; i++) {                           /* legs: fw = how far this foot is ahead (up the screen), lf = how high it is lifted */
      const d = i ? 1 : -1, lf = Math.max(0, sw * d) * (1 - gr * 1.3) * am, fw = -cw * d * am, hx = d * 7.4 + sway, hy = -34 - bob, ax = d * (7.2 - lf * .8), ay = -5.6 - fw * 2.6 - lf * 7.4 - hop * .8, kx = (hx + ax) / 2 + d * (.4 + lf * 1.4), ky = -19.6 - bob * .5 - lf * 1.6 - fw * .8 - hop * .35;
      const flick = lf > .12 && fw < .55 && !hop;
      if (!flick) tvPut(ctx, B.bt, ax, ay + 2.2, 0, 1 - fw * .05, 1 - fw * .05);
      tvSeg(ctx, B.th[i], 17, hx, hy, kx, ky); tvSeg(ctx, B.sh[i], 15.4, kx, ky, ax, ay - 1.2);
      if (flick) tvPut(ctx, B.sole, ax, ay + 1.2, d * -.06, 1, .55 + .45 * Math.min(1, lf * 1.2) * (1 - Math.max(0, fw)));
    }
    ctx.translate(sway * .6, -bob); const rot = still ? 0 : sw * .016;
    ctx.rotate(rot);
    for (let d = -1; d < 2; d += 2) {                       /* arms swing against the legs: the forward hand rises and tucks in, the back hand drops and opens */
      const af = cw * d * am, k = Math.min(1, up * 1.6); let hx = d * (20 - af * 1.6), hy = -40.6 - af * 4.4, bx = d * .9, by = .3; if (moving && !k) hx += af > 0 ? -d * af * 1.4 : 0;
      if (k) { hx += (d * (20 + 10 * up) - hx) * k; hy += (-66 - 30 * up - hy) * k; }
      const ex = d * (19 + (k ? 5 * k : 0)), ey = k ? -53 - 14 * k : -53.4 - Math.max(0, af) * 1.2;
      tvSeg(ctx, B.up, B.ua, d * 14, -66, ex, ey); tvSeg(ctx, B.fa, 13.6, ex, ey, hx, hy); tvPut(ctx, B.hand, hx, hy + (k > .5 ? -1.6 : 1.6), k > .5 ? Math.PI : 0, d, 1);
    }
    tvPut(ctx, B.torso, 0, 0, 0); ctx.rotate(-rot * 1.6);
    tvPut(ctx, B.head, 0, -80, 0); hatAt(ctx, 0, -84, 23);
  }
  ctx.restore(); if (pv) tvFree(B);                         // a Camp picture stands still: its parts are let go at once
};
/* "Walking trails." is no longer true of these two: they now ride in the canoe as well */
Wear.SLOTS.carry[1] = ''; Wear.SLOTS.pk[1] = '';
