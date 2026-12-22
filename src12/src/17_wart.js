/* ===== Language Quest — scenery art. Everything is drawn in code, light from the LEFT (world.js mirrors it when the sun is on the right).
   ART[name] = { w,h: canvas px, ww,wh: size in lane-widths, fn(k,w,h,r), n: variants, x:[min,max] default distance from the middle,
                 wat: stands in water (gets a reflection instead of a shadow), flat: lies on the ground (no shadow), sw: sway in wind, bob: floats } ===== */
const ART = {};
(function () {
  const A = (name, w, h, ww, wh, fn, o) => { ART[name] = Object.assign({ name, w, h, ww, wh, fn, n: 2, x: [2, 6] }, o || {}); };
  const trunk = (k, x, y0, y1, w0, w1, col, lite) => {
    const m = y0 - (y0 - y1) * .15;
    k.beginPath(); k.moveTo(x - w0, y0); k.quadraticCurveTo(x - w0 * .55, m, x - w1, y1); k.lineTo(x + w1, y1); k.quadraticCurveTo(x + w0 * .55, m, x + w0, y0); k.closePath(); k.fillStyle = col; k.fill();
    if (lite) { k.beginPath(); k.moveTo(x - w0, y0); k.quadraticCurveTo(x - w0 * .55, m, x - w1, y1); k.lineTo(x - w1 * .25, y1); k.quadraticCurveTo(x - w0 * .25, m, x - w0 * .4, y0); k.closePath(); k.fillStyle = lite; k.fill(); }
    /* furrowed bark: a few broken lines running up the trunk, and shade down its far side */
    k.lineCap = 'round'; k.lineWidth = Math.max(1, w0 * .09);
    for (let i = 0; i < 5; i++) { const f = (i + .5) / 5 * 1.7 - .85, ya = y0 - (y0 - y1) * hash(i * 7.3 + x) * .12, yb = y0 - (y0 - y1) * (.38 + hash(i * 3.1 + x) * .3); k.strokeStyle = f > .1 ? 'rgba(24,12,6,.34)' : 'rgba(24,12,6,.22)'; k.beginPath(); k.moveTo(x + f * w0 * .9, ya); k.quadraticCurveTo(x + f * w0 * .62, (ya + yb) / 2, x + f * lerp(w0, w1, .5) * .8, yb); k.stroke(); }
  };
  const line = (k, col, lw, pts) => { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = 'round'; k.lineJoin = 'round'; k.beginPath(); for (let i = 0; i < pts.length; i += 4) { k.moveTo(pts[i], pts[i + 1]); k.lineTo(pts[i + 2], pts[i + 3]); } k.stroke(); };
  const foam = (k, x, y, rx, ry) => { E(k, x, y, rx, ry, 'rgba(255,255,255,.42)'); E(k, x, y, rx * .8, ry * .6, 'rgba(255,255,255,.3)'); };

  /* ---------- trees ---------- */
  const conifer = o => (k, w, h, r) => {
    const cx = w / 2, n = o.n || 9, base = o.base || .88, B = h * .985;
    trunk(k, cx, B, h * .15, w * .05, w * .012, o.trunk || '#4a3324', o.tl || '#6e5038');
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), y = h * (base - t * (base - .13)), hw = w * (o.wid || .44) * (1 - t * .84) * (.82 + r() * .3), top = y - h * (.13 + .07 * (1 - t)), dr = h * (o.droop || .02), yr = y + dr * (.5 + r()), yl = y + dr * (.5 + r());
      k.beginPath(); k.moveTo(cx, top); k.quadraticCurveTo(cx + hw * .3, y - h * .05, cx + hw, yr);
      for (let j = 1; j <= 4; j++) { const xa = cx + hw - 2 * hw * j / 4, xm = cx + hw - 2 * hw * (j - .5) / 4; k.quadraticCurveTo(xm, y - h * .028, xa, j === 4 ? yl : y + dr * r() * .8); }
      k.quadraticCurveTo(cx - hw * .3, y - h * .05, cx, top); k.fillStyle = i % 2 ? o.dark : o.mid; k.fill();
      k.beginPath(); k.moveTo(cx, top); k.quadraticCurveTo(cx - hw * .3, y - h * .05, cx - hw, yl); k.quadraticCurveTo(cx - hw * .55, y - h * .03, cx - hw * .1, y - h * .012); k.closePath(); k.fillStyle = o.lite; k.fill();
      /* boughs: needles hanging along the lower edge, darker toward the shaded side, and a few sprays catching the light */
      const nn = Math.max(5, Math.round(hw / w * 30)), lw = Math.max(1, w * .011); k.lineCap = 'round'; k.lineWidth = lw;
      for (let j = 0; j < nn; j++) { const f = (j + hash(i * 9.1 + j * 2.3 + n)) / nn * 2 - 1, px = cx + f * hw * .94, py = y + dr * (.3 + .5 * hash(i * 5.3 + j)) - h * .008 * (1 - Math.abs(f)), len = h * (.012 + .012 * hash(i * 3.7 + j * 1.9)); k.strokeStyle = f > 0 ? 'rgba(6,26,22,.38)' : 'rgba(6,26,22,.22)'; k.beginPath(); k.moveTo(px, py - len); k.lineTo(px + f * len * .5, py + len * .5); k.stroke(); }
      k.strokeStyle = 'rgba(214,240,170,.2)';
      for (let j = 0; j < (nn >> 1); j++) { const u = hash(i * 4.9 + j * 6.1 + 2), v = hash(i * 2.3 + j * 3.3 + 5), px = cx - hw * (.1 + u * .7), py = lerp(top + (y - top) * .45, y - h * .012, .3 + v * .7) - (1 - u) * (y - top) * .2; k.beginPath(); k.moveTo(px, py); k.lineTo(px - hw * .1, py + h * .012); k.stroke(); }
    }
    k.strokeStyle = o.mid; k.lineWidth = w * .014; k.lineCap = 'round'; k.beginPath(); k.moveTo(cx, h * .15); k.quadraticCurveTo(cx, h * .07, cx + (o.lean || 0) * w, h * .025); k.stroke();
  };
  const SPR = { dark: '#18413e', mid: '#215550', lite: '#3d7f6c', wid: .4, droop: .028, trunk: '#4d3a2e', tl: '#75604e' };
  const HEM = { dark: '#1b4a31', mid: '#24603c', lite: '#479255', wid: .46, droop: .018, lean: .05 };
  A('spruce', 190, 430, 2.0, 5.2, conifer(SPR), { n: 3, x: [2.4, 8] });
  A('hemlock', 190, 400, 2.1, 4.6, conifer(HEM), { n: 3, x: [2.3, 8] });
  A('sapling', 90, 150, .8, 1.35, conifer({ dark: '#22603c', mid: '#2b7046', lite: '#5aa860', wid: .44, n: 6, base: .92 }), { x: [2.1, 6] });
  A('cedar', 210, 410, 2.3, 4.5, (k, w, h, r) => {
    const cx = w / 2, B = h * .985; trunk(k, cx, B, h * .2, w * .085, w * .02, '#6b3f28', '#93603f');
    k.strokeStyle = 'rgba(50,25,12,.45)'; k.lineWidth = w * .008; for (let i = -2; i <= 2; i++) { k.beginPath(); k.moveTo(cx + i * w * .03, B); k.quadraticCurveTo(cx + i * w * .02, h * .75, cx + i * w * .01, h * .5); k.stroke(); }
    const n = 8; for (let i = 0; i < n; i++) {
      const t = i / (n - 1), y = h * (.7 - t * .58), hw = w * .37 * (1 - t * .78) * (.85 + r() * .3);
      for (const s of [1, -1]) for (let j = 0; j < 3; j++) { const f = (j + 1) / 3, px = cx + s * hw * f * .95, py = y + h * .05 * f * f + h * .01 * j; E(k, px, py, hw * .34, h * .035, s < 0 ? (j % 2 ? '#3f8048' : '#55985a') : (j % 2 ? '#2a6040' : '#245638'), s * (.35 + .25 * f)); E(k, px + s * hw * .1, py + h * .03, hw * .12, h * .03, s < 0 ? '#3a7848' : '#1f4e34', s * 1.1); }
      E(k, cx, y - h * .03, hw * .42, h * .06, i % 2 ? '#2f6a44' : '#377548');
    }
    E(k, cx - w * .01, h * .085, w * .05, h * .05, '#458a50');
  }, { x: [2.5, 7.5] });
  A('bigcedar', 230, 560, 2.3, 5.6, (k, w, h, r) => {
    const cx = w / 2, B = h * .985;
    k.beginPath(); k.moveTo(cx - w * .3, B); k.bezierCurveTo(cx - w * .16, h * .86, cx - w * .13, h * .5, cx - w * .1, 0); k.lineTo(cx + w * .1, 0); k.bezierCurveTo(cx + w * .13, h * .5, cx + w * .16, h * .86, cx + w * .32, B); k.closePath(); k.fillStyle = '#6a3d27'; k.fill();
    k.save(); k.clip(); k.fillStyle = '#9a6442'; k.fillRect(cx - w * .32, 0, w * .2, h); k.fillStyle = 'rgba(30,14,6,.3)'; k.fillRect(cx + w * .04, 0, w * .3, h);
    k.strokeStyle = 'rgba(45,22,10,.5)'; k.lineWidth = 2; for (let i = 0; i < 9; i++) { const x = cx + (i - 4) * w * .028; k.beginPath(); k.moveTo(x + (i - 4) * w * .03, B); k.bezierCurveTo(x + (i - 4) * w * .008, h * .8, x + r() * 4, h * .4, x - 2 + r() * 4, 0); k.stroke(); }
    for (let i = 0; i < 9; i++) E(k, cx + (r() - .5) * w * .3, h * (.75 + r() * .25), w * .05, h * .012, '#5f9a48', r());
    k.restore();
    for (let i = 0; i < 5; i++) { const s = i % 2 ? 1 : -1, y = h * (.06 + i * .075), len = w * (.3 + r() * .14); k.strokeStyle = '#5a3422'; k.lineWidth = w * .022; k.lineCap = 'round'; k.beginPath(); k.moveTo(cx + s * w * .09, y); k.quadraticCurveTo(cx + s * len * .6, y - h * .01, cx + s * len, y + h * .04); k.stroke(); for (let j = 0; j < 4; j++) { const f = (j + 1) / 4; E(k, cx + s * (w * .1 + (len - w * .1) * f), y + h * .02 * f + h * .022, len * .2, h * .026, s < 0 ? (j % 2 ? '#3f8048' : '#55985a') : (j % 2 ? '#2a6040' : '#245638'), s * .5); } }
  }, { x: [2.7, 6.5] });
  A('alder', 200, 340, 2.0, 3.4, (k, w, h, r) => {
    const B = h * .985; k.lineCap = 'round'; k.strokeStyle = '#aaa699'; k.lineWidth = w * .055; k.beginPath(); k.moveTo(w * .5, B); k.quadraticCurveTo(w * .46, h * .6, w * .52, h * .26); k.stroke();
    k.lineWidth = w * .026; k.beginPath(); k.moveTo(w * .49, h * .56); k.lineTo(w * .28, h * .34); k.moveTo(w * .5, h * .47); k.lineTo(w * .74, h * .28); k.moveTo(w * .51, h * .38); k.lineTo(w * .4, h * .16); k.stroke();
    k.strokeStyle = '#deddd0'; k.lineWidth = w * .02; k.beginPath(); k.moveTo(w * .488, B); k.quadraticCurveTo(w * .448, h * .6, w * .508, h * .3); k.stroke();
    k.fillStyle = 'rgba(60,62,52,.55)'; for (let i = 0; i < 7; i++) k.fillRect(w * (.465 + r() * .03), h * (.45 + r() * .5), w * .035, h * .006);
    const L = []; for (let i = 0; i < 40; i++) { const a = r() * TAU, d = Math.sqrt(r()); L.push([w * (.5 + Math.cos(a) * d * .37), h * (.24 + Math.sin(a) * d * .2), r()]); }
    for (const pass of [0, 1, 2]) for (const p of L) { const lit = (p[0] < w * .47 ? 1 : 0) + (p[1] < h * .22 ? 1 : 0); if (lit !== pass) continue; E(k, p[0], p[1], w * (.07 + p[2] * .05), w * (.06 + p[2] * .04), ['#4b8a3c', '#62a548', '#8ac45e'][lit]); }
  }, { x: [2.5, 7] });
  A('pine', 220, 250, 2.1, 2.4, (k, w, h, r) => {
    const B = h * .985; k.lineCap = 'round'; k.strokeStyle = '#5a3e2c'; k.lineWidth = w * .06; k.beginPath(); k.moveTo(w * .44, B); k.bezierCurveTo(w * .36, h * .7, w * .6, h * .55, w * .54, h * .3); k.stroke();
    k.strokeStyle = '#7d5a42'; k.lineWidth = w * .018; k.beginPath(); k.moveTo(w * .425, B); k.bezierCurveTo(w * .345, h * .7, w * .585, h * .55, w * .525, h * .32); k.stroke();
    k.strokeStyle = '#5a3e2c'; k.lineWidth = w * .03; k.beginPath(); k.moveTo(w * .5, h * .55); k.lineTo(w * .26, h * .42); k.moveTo(w * .56, h * .46); k.lineTo(w * .78, h * .4); k.stroke();
    [[.54, .2, .3, .1], [.3, .38, .2, .075], [.74, .38, .2, .07], [.5, .09, .17, .06], [.64, .29, .2, .06]].forEach(p => { E(k, w * p[0], h * p[1], w * p[2], h * p[3], '#20493a'); E(k, w * (p[0] - .03), h * (p[1] - .022), w * p[2] * .8, h * p[3] * .6, '#34704e'); k.strokeStyle = 'rgba(130,190,130,.55)'; k.lineWidth = 1.6; k.beginPath(); for (let i = 0; i < 9; i++) { const x = w * (p[0] + (r() - .6) * p[2] * 1.3), y = h * (p[1] - p[3] * .4 * r()); k.moveTo(x, y); k.lineTo(x + (r() - .5) * 7, y - 8); } k.stroke(); });
  }, { x: [3, 7] });
  const eagleAt = (k, x, y, s) => { E(k, x, y, s * .5, s * .8, '#2e2118'); E(k, x + s * .2, y + s * .1, s * .3, s * .7, '#3e2d20', -.15); E(k, x - s * .05, y - s * .85, s * .34, s * .3, '#f6f4ec'); k.fillStyle = '#e8b830'; k.beginPath(); k.moveTo(x - s * .35, y - s * .9); k.lineTo(x - s * .72, y - s * .74); k.lineTo(x - s * .32, y - s * .7); k.fill(); k.fillStyle = '#111'; k.fillRect(x - s * .2, y - s * .92, s * .09, s * .09); E(k, x + s * .1, y + s * .85, s * .25, s * .22, '#f6f4ec'); };
  const snag = eagle => (k, w, h, r) => {
    const B = h * .985, cx = w * .5; trunk(k, cx, B, h * .12, w * .09, w * .035, '#85827c', '#b7b4ac');
    line(k, '#85827c', w * .035, [cx, h * .42, w * .2, h * .3, cx, h * .56, w * .8, h * .44, cx, h * .26, w * .72, h * .15]);
    k.fillStyle = '#85827c'; k.beginPath(); k.moveTo(cx - w * .036, h * .125); k.lineTo(cx - w * .02, h * .05); k.lineTo(cx, h * .1); k.lineTo(cx + w * .025, h * .03); k.lineTo(cx + w * .036, h * .125); k.fill();
    k.fillStyle = 'rgba(40,40,36,.4)'; for (let i = 0; i < 8; i++) k.fillRect(cx - w * .05 + r() * w * .1, h * (.2 + r() * .7), 3, h * .03);
    if (eagle) eagleAt(k, w * .21, h * .245, w * .1);
  };
  A('snag', 150, 330, 1.4, 3.1, snag(false), { n: 1, x: [2.6, 7] });
  A('snagEagle', 150, 330, 1.4, 3.1, snag(true), { n: 1, x: [2.8, 6] });
  A('stump', 120, 100, .9, .75, (k, w, h, r) => {
    const B = h * .985; k.beginPath(); k.moveTo(w * .05, B); k.quadraticCurveTo(w * .2, h * .8, w * .22, h * .3); k.lineTo(w * .78, h * .3); k.quadraticCurveTo(w * .8, h * .8, w * .95, B); k.closePath(); k.fillStyle = '#5e4430'; k.fill();
    k.save(); k.clip(); k.fillStyle = 'rgba(255,220,170,.16)'; k.fillRect(0, 0, w * .4, h); k.restore();
    k.strokeStyle = 'rgba(30,18,8,.4)'; k.lineWidth = 2; for (let i = 0; i < 5; i++) { const x = w * (.3 + i * .1); k.beginPath(); k.moveTo(x, h * .38); k.lineTo(x + (i - 2) * w * .03, B); k.stroke(); }
    E(k, w * .5, h * .3, w * .28, h * .12, '#c7a678'); E(k, w * .5, h * .3, w * .18, h * .075, '#b08e60'); E(k, w * .5, h * .3, w * .07, h * .03, '#9a7a50');
    E(k, w * .3, h * .36, w * .12, h * .07, '#5f9a48'); E(k, w * .18, h * .9, w * .14, h * .08, '#4f8a40'); E(k, w * .8, h * .88, w * .1, h * .07, '#5f9a48');
  }, { n: 1, x: [2, 5] });

  /* ---------- understory and meadow ---------- */
  const fern = (k, w, h, r) => {
    const B = h * .98; k.lineCap = 'round';
    for (let i = 0; i < 11; i++) {
      const a = -Math.PI * (.08 + i / 10 * .84) + (r() - .5) * .1, len = w * (.4 + r() * .1), ex = w / 2 + Math.cos(a) * len, ey = B + Math.sin(a) * h * .85, mx = w / 2 + Math.cos(a) * len * .45, my = B + Math.sin(a) * h * 1.05;
      const col = ex < w * .45 ? '#5fae5a' : i % 2 ? '#3f8a48' : '#2f7440';
      k.strokeStyle = col; k.lineWidth = w * .014; k.beginPath(); k.moveTo(w / 2, B); k.quadraticCurveTo(mx, my, ex, ey); k.stroke();
      k.lineWidth = w * .024; k.beginPath(); for (let j = 2; j <= 9; j++) { const t = j / 10, u = 1 - t, px = u * u * w / 2 + 2 * u * t * mx + t * t * ex, py = u * u * B + 2 * u * t * my + t * t * ey, pl = w * .06 * (1 - t * .6); k.moveTo(px - pl * .4, py - pl); k.lineTo(px + pl * .4, py + pl); } k.stroke();
    }
  };
  A('fern', 150, 96, 1.05, .66, fern, { x: [1.95, 4.5], sw: .03 });
  const leafy = (cols, lit, dots) => (k, w, h, r) => {
    const B = h * .98; E(k, w * .5, h * .7, w * .43, h * .3, cols[0]);
    for (let i = 0; i < 52; i++) { const x = w * (.06 + r() * .88), y = h * (.22 + r() * .72), d = Math.abs(x / w - .5); if (y < h * (.22 + d * d * 1.7) || y > B) continue; E(k, x, y, w * .05, h * .07, x < w * .42 && y < h * .62 ? lit : cols[1 + (i % (cols.length - 1))], r() * 3); }
    if (dots) for (let i = 0; i < dots[1]; i++) E(k, w * (.15 + r() * .7), h * (.34 + r() * .45), w * .017, w * .017, dots[0]);
  };
  A('salal', 170, 100, 1.25, .72, leafy(['#22502f', '#2f6a3c', '#3a7c46'], '#55a058', ['#f2d6de', 8]), { x: [1.95, 4.5] });
  A('bush', 180, 120, 1.4, .92, leafy(['#2d6038', '#3a7a48', '#4a8a50', '#33703f'], '#74b862'), { x: [2, 5] });
  /* huckleberry: evergreen (dark berries, small glossy leaves) and red (light airy bush, often on old stumps) */
  A('huckE', 170, 120, 1.2, .85, leafy(['#1f4a2c', '#2a5e36', '#35703f'], '#4c9150', ['#2a2140', 22]), { x: [2, 4.5] });
  A('huckR', 170, 130, 1.15, .9, leafy(['#3c7a3e', '#58a04e', '#6db45a'], '#93cc6e', ['#d8352c', 20]), { x: [2, 4.5] });
  A('bramble', 240, 130, 1.9, 1.02, (k, w, h, r) => {
    const B = h * .98; k.lineCap = 'round'; E(k, w * .5, h * .72, w * .46, h * .3, '#27502f');
    k.strokeStyle = '#5a3a46'; k.lineWidth = w * .012; for (let i = 0; i < 7; i++) { const x0 = w * (.15 + r() * .7), x1 = x0 + (r() - .5) * w * .6; k.beginPath(); k.moveTo(x0, B); k.quadraticCurveTo((x0 + x1) / 2, h * (-.1 + r() * .3), x1, h * (.5 + r() * .4)); k.stroke(); }
    for (let i = 0; i < 64; i++) { const x = w * (.06 + r() * .88), y = h * (.2 + r() * .72), d = Math.abs(x / w - .5); if (y < h * (.2 + d * d * 1.6) || y > B) continue; E(k, x, y, w * .04, h * .06, x < w * .4 && y < h * .6 ? '#5ea656' : r() < .5 ? '#2f6a3a' : '#3d7e46', r() * 3); }
    for (let i = 0; i < 24; i++) { const x = w * (.1 + r() * .8), y = h * (.36 + r() * .5), c = i % 4 === 0 ? '#c2304a' : i % 4 === 1 ? '#f6f0f2' : '#241430'; E(k, x, y, w * .02, w * .02, c); if (c === '#241430') E(k, x - w * .006, y - w * .006, w * .007, w * .007, 'rgba(255,255,255,.55)'); }
  }, { x: [2.05, 4.6] });
  const blades = (k, w, h, r, cols, n, lw, seed, x0, sp) => {
    k.lineCap = 'round';
    for (let i = 0; i < n; i++) { const x = w * ((x0 || .25) + r() * (sp || .5)), lean = (r() - .5) * w * .7, top = h * (.04 + r() * .35); k.strokeStyle = cols[i % cols.length]; k.lineWidth = w * lw * (.7 + r() * .6); k.beginPath(); k.moveTo(x, h * .98); k.quadraticCurveTo(x + lean * .25, h * .45, x + lean, top); k.stroke(); if (seed && i % 3 === 0) E(k, x + lean, top + h * .02, w * .018, h * .07, seed, lean / w); }
  };
  A('mgrass', 120, 80, .78, .5, (k, w, h, r) => blades(k, w, h, r, ['#5a9648', '#467f3c', '#86ba5c', '#6ea850'], 18, .03, '#cdbb72'), { x: [1.9, 6], sw: .05 });
  A('sedge', 140, 120, .95, .8, (k, w, h, r) => blades(k, w, h, r, ['#7a9a48', '#a8a850', '#5f8a40', '#c2b860'], 22, .028, '#8a6a3a'), { x: [2.3, 5], sw: .05 });
  A('beachgrass', 150, 120, 1.05, .82, (k, w, h, r) => { E(k, w * .5, h * .97, w * .42, h * .09, '#d9c796'); E(k, w * .44, h * .95, w * .3, h * .05, '#e8d9ac'); blades(k, w, h * .96, r, ['#a9b070', '#c9c68c', '#8a985a', '#b9bc7c'], 24, .024, '#dccb92'); }, { x: [1.95, 6], sw: .06 });
  A('dune', 300, 150, 2.6, 1.3, (k, w, h, r) => {
    k.beginPath(); k.moveTo(0, h); k.bezierCurveTo(w * .15, h * .5, w * .32, h * .36, w * .5, h * .4); k.bezierCurveTo(w * .7, h * .44, w * .86, h * .7, w, h); k.closePath(); k.fillStyle = '#d7c391'; k.fill();
    k.save(); k.clip(); E(k, w * .3, h * .56, w * .3, h * .16, '#ecdcae', -.25); E(k, w * .76, h * .9, w * .3, h * .22, '#bfa878', .3); k.strokeStyle = 'rgba(150,125,80,.35)'; k.lineWidth = 1.5; for (let i = 0; i < 5; i++) { k.beginPath(); k.moveTo(w * .1, h * (.7 + i * .06)); k.quadraticCurveTo(w * .5, h * (.6 + i * .07), w * .9, h * (.78 + i * .05)); k.stroke(); } k.restore();
    for (let i = 0; i < 4; i++) { k.save(); k.translate(w * (.2 + i * .15 + r() * .06), h * (-.14 + Math.abs(i - 1.5) * .07)); blades(k, w * .36, h * .62, r, ['#a9b070', '#c9c68c', '#8a985a'], 12, .03, '#dccb92'); k.restore(); }
  }, { x: [3.2, 7], sw: 0 });
  A('lupine', 130, 120, .85, .78, (k, w, h, r) => {
    blades(k, w, h, r, ['#5a9a48', '#4a8a40'], 8, .03);
    for (let i = 0; i < 6; i++) { const x = w * (.2 + r() * .6), y = h * (.62 + r() * .25); for (let j = 0; j < 7; j++) E(k, x + Math.cos(j / 7 * TAU) * w * .05, y + Math.sin(j / 7 * TAU) * h * .04, w * .035, h * .016, '#4f9548', j / 7 * TAU); }
    for (let i = 0; i < 5; i++) { const x = w * (.16 + i * .17 + r() * .04), top = h * (.05 + r() * .2); k.strokeStyle = '#4a8a40'; k.lineWidth = w * .02; k.beginPath(); k.moveTo(x, h * .95); k.lineTo(x, top + h * .3); k.stroke(); for (let j = 0; j < 8; j++) { const ww2 = w * (.022 + j * .006); E(k, x - ww2 * .5, top + j * h * .05, ww2, h * .032, '#a488ee'); E(k, x + ww2 * .5, top + j * h * .05, ww2, h * .032, j < 2 ? '#c8b6f6' : '#6f50c8'); } }
  }, { x: [1.95, 5], sw: .03 });
  A('flowers', 130, 80, .85, .52, (k, w, h, r) => {
    blades(k, w, h, r, ['#5a9648', '#467f3c', '#7ab058'], 14, .028);
    for (let i = 0; i < 9; i++) { const x = w * (.14 + r() * .72), y = h * (.12 + r() * .5), s = w * .034, yel = i % 3 === 0; if (!yel) for (let j = 0; j < 8; j++) E(k, x + Math.cos(j / 8 * TAU) * s, y + Math.sin(j / 8 * TAU) * s * .8, s * .55, s * .3, '#fbfaf4', j / 8 * TAU); E(k, x, y, s * (yel ? .9 : .45), s * (yel ? .75 : .4), '#f2c230'); }
  }, { x: [1.9, 5.5], sw: .04 });

  /* ---------- shore things ---------- */
  const drawLog = (k, w, h, r) => {
    const y = h * .62, rad = h * .27; k.fillStyle = '#b3a690'; k.beginPath(); k.roundRect(w * .08, y - rad, w * .86, rad * 2, rad); k.fill();
    k.fillStyle = '#d6ccba'; k.beginPath(); k.roundRect(w * .13, y - rad * .86, w * .76, rad * .5, rad * .25); k.fill();
    k.fillStyle = 'rgba(60,45,30,.25)'; k.beginPath(); k.roundRect(w * .1, y + rad * .3, w * .82, rad * .62, rad * .3); k.fill();
    k.strokeStyle = 'rgba(80,65,50,.5)'; k.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const x = w * (.2 + r() * .6), yy = y - rad * .2 + r() * rad * .7; k.beginPath(); k.moveTo(x, yy); k.lineTo(x + w * (.05 + r() * .1), yy); k.stroke(); }
    E(k, w * .1, y, w * .045, rad, '#8f806c'); E(k, w * .1, y, w * .028, rad * .62, '#b09f88'); E(k, w * .1, y, w * .012, rad * .25, '#8f806c');
    line(k, '#a39480', h * .1, [w * .66, y - rad * .8, w * .74, h * .1, w * .4, y - rad * .8, w * .36, h * .22]);
  };
  A('log', 300, 80, 2.4, .64, drawLog, { x: [2.1, 6] });
  A('driftpile', 320, 150, 2.7, 1.25, (k, w, h, r) => {
    k.save(); k.translate(w * .04, h * .5); k.rotate(-.08); drawLog(k, w * .9, h * .5, r); k.restore();
    k.save(); k.translate(w * .16, h * .3); k.rotate(.16); drawLog(k, w * .8, h * .44, r); k.restore();
    const cx = w * .78, cy = h * .56; k.strokeStyle = '#8a7a66'; k.lineCap = 'round'; for (let i = 0; i < 11; i++) { const a = -Math.PI * (.05 + i / 10 * 1.0) + .3; k.lineWidth = h * (.035 + r() * .03); k.beginPath(); k.moveTo(cx, cy); k.quadraticCurveTo(cx + Math.cos(a) * h * .25, cy + Math.sin(a) * h * .2, cx + Math.cos(a + .3) * h * (.34 + r() * .16), cy + Math.sin(a + .3) * h * (.34 + r() * .16)); k.stroke(); }
    E(k, cx, cy, h * .17, h * .19, '#9c8c76'); E(k, cx - h * .04, cy - h * .05, h * .08, h * .09, '#bfb09a');
  }, { x: [2.2, 6] });
  const rock = wet => (k, w, h, r) => {
    const B = h * (wet ? .88 : .985); if (wet) foam(k, w * .5, B, w * .5, h * .1);
    k.beginPath(); k.moveTo(w * .05, B); k.bezierCurveTo(w * .02, h * .4, w * .28, h * .03, w * .54, h * .07); k.bezierCurveTo(w * .86, h * .12, w * .99, h * .6, w * .95, B); k.closePath(); k.fillStyle = '#6f757c'; k.fill();
    k.save(); k.clip(); E(k, w * .34, h * .3, w * .3, h * .24, '#99a0a8', -.3); E(k, w * .78, h * .8, w * .4, h * .3, '#545a61');
    if (wet) { k.fillStyle = '#3d4a38'; k.fillRect(0, h * .66, w, h); k.fillStyle = '#d8d8cc'; for (let i = 0; i < 16; i++) k.fillRect(r() * w, h * (.58 + r() * .1), 3, 2); } else E(k, w * .5, h * .1, w * .2, h * .08, '#6f9a50');
    k.restore();
  };
  A('rock', 140, 90, .95, .6, rock(false), { x: [2.1, 5.5] });
  A('wrock', 140, 100, .95, .66, rock(true), { x: [2.4, 6], wat: 1 });
  const gullAt = (k, x, y, s) => {
    line(k, '#d8a070', s * .06, [x - s * .05, y - s * .22, x - s * .05, y, x + s * .1, y - s * .22, x + s * .1, y]);
    E(k, x, y - s * .5, s * .5, s * .3, '#f6f6f2'); E(k, x + s * .12, y - s * .52, s * .42, s * .2, '#97a2ae', -.1);
    k.fillStyle = '#22262c'; k.beginPath(); k.moveTo(x + s * .4, y - s * .5); k.lineTo(x + s * .74, y - s * .42); k.lineTo(x + s * .4, y - s * .36); k.fill();
    E(k, x - s * .38, y - s * .82, s * .2, s * .19, '#f6f6f2'); k.fillStyle = '#e8b020'; k.fillRect(x - s * .74, y - s * .82, s * .2, s * .07); k.fillStyle = '#1a1a1a'; k.fillRect(x - s * .44, y - s * .87, s * .06, s * .06);
  };
  A('gull', 70, 60, .42, .36, (k, w, h) => gullAt(k, w * .55, h * .96, w * .6), { n: 1, x: [1.95, 4] });
  A('plover', 60, 44, .26, .19, (k, w, h) => {
    line(k, '#4a4640', w * .03, [w * .46, h * .7, w * .44, h * .96, w * .56, h * .7, w * .58, h * .96]);
    E(k, w * .52, h * .56, w * .3, h * .2, '#c9bda6'); E(k, w * .5, h * .64, w * .24, h * .12, '#f8f6f0'); E(k, w * .27, h * .36, w * .13, h * .15, '#d4c9b2'); E(k, w * .26, h * .4, w * .09, h * .08, '#f8f6f0');
    k.fillStyle = '#2a2622'; k.fillRect(w * .3, h * .5, w * .1, h * .06); k.fillRect(w * .05, h * .36, w * .1, h * .045); k.fillRect(w * .22, h * .3, w * .04, h * .05);
  }, { n: 1, x: [1.9, 3.4] });
  A('shellbar', 260, 80, 2.1, .62, (k, w, h, r) => {
    foam(k, w * .5, h * .86, w * .5, h * .13); k.beginPath(); k.moveTo(w * .03, h * .86); k.bezierCurveTo(w * .15, h * .35, w * .4, h * .2, w * .55, h * .22); k.bezierCurveTo(w * .8, h * .25, w * .92, h * .55, w * .97, h * .86); k.closePath(); k.fillStyle = '#7d7868'; k.fill(); k.save(); k.clip();
    for (let i = 0; i < 90; i++) { const x = w * r(), y = h * (.2 + r() * .66), s = w * (.022 + r() * .018), a = r() * 3; E(k, x, y, s, s * .62, ['#e9e4d6', '#cfc9b8', '#b5ae9c', '#f4f0e6'][i % 4], a); E(k, x + s * .2, y + s * .15, s * .5, s * .3, 'rgba(90,85,70,.35)', a); }
    k.restore();
  }, { x: [2.1, 6.5], wat: 1, n: 3 });
  const sandbar = extra => (k, w, h, r) => {
    foam(k, w * .5, h * .8, w * .5, h * .19); E(k, w * .5, h * .74, w * .46, h * .17, '#a89878'); E(k, w * .5, h * .7, w * .42, h * .14, '#d8c698'); E(k, w * .42, h * .66, w * .26, h * .07, '#e9dab0');
    k.strokeStyle = 'rgba(140,120,80,.4)'; k.lineWidth = 1.5; for (let i = 0; i < 4; i++) { k.beginPath(); k.moveTo(w * (.24 + i * .04), h * (.66 + i * .035)); k.quadraticCurveTo(w * .5, h * (.62 + i * .04), w * (.78 - i * .03), h * (.68 + i * .03)); k.stroke(); }
    if (extra === 'gull') { gullAt(k, w * .36, h * .7, w * .1); gullAt(k, w * .62, h * .74, w * .085); }
    if (extra === 'seal') { for (const [sx, sy, sz, c] of [[.4, .66, 1, '#8d8f93'], [.63, .7, .8, '#a39f97']]) { const x = w * sx, y = h * sy, u = w * .075 * sz;   // harbor seals hauled out
      k.strokeStyle = c; k.lineCap = 'round'; k.lineWidth = u * .34; k.beginPath(); k.moveTo(x + u * 1.2, y); k.lineTo(x + u * 1.75, y - u * .38); k.moveTo(x + u * 1.2, y); k.lineTo(x + u * 1.8, y - u * .05); k.stroke();
      E(k, x, y, u * 1.3, u * .42, c); E(k, x - u * .1, y + u * .12, u * 1.05, u * .26, 'rgba(235,232,222,.5)'); E(k, x - u * 1.15, y - u * .3, u * .42, u * .36, c); E(k, x - u * 1.5, y - u * .24, u * .14, u * .11, '#5d5f63');
      k.fillStyle = '#1c1c20'; k.beginPath(); k.arc(x - u * 1.22, y - u * .4, u * .07, 0, 7); k.fill(); k.fillStyle = 'rgba(70,72,78,.55)'; for (let i = 0; i < 9; i++) { k.beginPath(); k.arc(x + (r() - .45) * u * 1.9, y - u * .12 + (r() - .5) * u * .4, u * .06, 0, 7); k.fill(); } } }
  };
  A('sandbar', 300, 70, 2.9, .68, sandbar(), { x: [2.9, 7], wat: 1, flat: 1 });
  A('sandbarGull', 300, 70, 2.9, .68, sandbar('gull'), { x: [2.9, 7], wat: 1, flat: 1, n: 1 });
  A('sandbarSeal', 300, 70, 2.9, .68, sandbar('seal'), { x: [3.2, 7], wat: 1, flat: 1, n: 1 });
  /* cattails: fresh and brackish marsh edges and river mouths, not the open salt bay */
  const cattail = wet => (k, w, h, r) => {
    const B = h * (wet ? .93 : .98); if (wet) foam(k, w * .5, B, w * .44, h * .045); k.lineCap = 'round';
    for (let i = 0; i < 18; i++) { const x = w * (.2 + r() * .6), lean = (r() - .5) * w * .5, top = h * (.2 + r() * .3); k.strokeStyle = ['#5f8f3e', '#4b7c38', '#7fa84c', '#93a850'][i % 4]; k.lineWidth = w * .026; k.beginPath(); k.moveTo(x, B); k.quadraticCurveTo(x + lean * .2, h * .55, x + lean, top); k.stroke(); }
    for (let i = 0; i < 6; i++) { const x = w * (.2 + i * .12 + r() * .05), lean = (r() - .5) * w * .12, top = h * (.08 + r() * .2), hl = h * .15;
      k.strokeStyle = '#7d8a44'; k.lineWidth = w * .02; k.beginPath(); k.moveTo(x, B); k.lineTo(x + lean, top); k.stroke();
      const t = (top + hl * .35 - B) / (top - B), hx = x + lean * t; k.strokeStyle = i % 3 ? '#5c3a20' : '#6e4726'; k.lineWidth = w * .058; k.beginPath(); k.moveTo(hx, top + hl * .35); k.lineTo(hx - lean * .12, top + hl * 1.25); k.stroke();
      k.strokeStyle = 'rgba(255,225,180,.22)'; k.lineWidth = w * .014; k.beginPath(); k.moveTo(hx - w * .012, top + hl * .45); k.lineTo(hx - w * .012 - lean * .1, top + hl * 1.1); k.stroke(); }
  };
  A('cattail', 150, 200, .9, 1.2, cattail(0), { x: [2.3, 4.5], sw: .035 });
  A('cattailW', 150, 200, .9, 1.2, cattail(1), { x: [1.95, 3], wat: 1, sw: .035 });
  /* skunk cabbage: wet ground under cedar and alder */
  A('skunkcab', 150, 110, .8, .58, (k, w, h, r) => {
    const B = h * .96, leaf = (a, len, c, c2) => { k.save(); k.translate(w * .5, B); k.rotate(a); k.fillStyle = c; k.beginPath(); k.moveTo(0, 0); k.bezierCurveTo(-len * .34, -len * .3, -len * .26, -len * .9, 0, -len); k.bezierCurveTo(len * .26, -len * .9, len * .34, -len * .3, 0, 0); k.fill(); k.strokeStyle = c2; k.lineWidth = w * .012; k.beginPath(); k.moveTo(0, -len * .05); k.lineTo(0, -len * .92); k.stroke(); k.restore(); };
    for (const [a, l, c] of [[-1.15, .62, '#3f8a3c'], [1.15, .6, '#3f8a3c'], [-.72, .78, '#4f9c44'], [.74, .8, '#4a9440'], [-.3, .86, '#5fae4c'], [.34, .84, '#58a648']]) leaf(a + (r() - .5) * .12, h * l, c, 'rgba(210,235,160,.5)');
    k.fillStyle = '#f2cf2e'; k.beginPath(); k.moveTo(w * .5, B); k.bezierCurveTo(w * .36, h * .7, w * .42, h * .36, w * .53, h * .3); k.bezierCurveTo(w * .6, h * .5, w * .6, h * .78, w * .5, B); k.fill();
    k.strokeStyle = '#b9c44a'; k.lineWidth = w * .045; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .51, h * .84); k.lineTo(w * .52, h * .56); k.stroke();
  }, { x: [2.3, 4.2], n: 2 });
  A('eelgrass', 140, 80, .95, .54, (k, w, h, r) => {
    foam(k, w * .5, h * .9, w * .46, h * .08); k.lineCap = 'round';
    for (let i = 0; i < 16; i++) { const x = w * (.22 + r() * .56), lean = (r() - .5) * w * .7, top = h * (.12 + r() * .4); k.strokeStyle = ['#3f8a4a', '#2f7a44', '#62aa5c', '#48934e'][i % 4]; k.lineWidth = w * .03; k.beginPath(); k.moveTo(x, h * .9); k.bezierCurveTo(x + lean * .1, h * .5, x + lean * .6, top, x + lean * 1.2, top + h * .12); k.stroke(); }
  }, { x: [1.9, 6.5], wat: 1, sw: .05 });
  A('brant', 110, 66, .58, .35, (k, w, h) => {
    foam(k, w * .5, h * .86, w * .48, h * .1); E(k, w * .47, h * .62, w * .33, h * .22, '#4a4640'); E(k, w * .5, h * .7, w * .28, h * .12, '#8a857a'); E(k, w * .2, h * .6, w * .12, h * .14, '#f0eee6');
    k.strokeStyle = '#15151a'; k.lineWidth = w * .1; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .7, h * .56); k.quadraticCurveTo(w * .78, h * .4, w * .76, h * .24); k.stroke(); E(k, w * .79, h * .2, w * .09, h * .1, '#15151a'); k.fillStyle = '#15151a'; k.fillRect(w * .84, h * .19, w * .1, h * .05); k.fillStyle = '#f0f0ea'; k.fillRect(w * .7, h * .36, w * .1, h * .045);
  }, { n: 1, x: [2, 6.5], wat: 1, bob: 1 });
  A('heron', 110, 170, .75, 1.15, (k, w, h) => {
    const B = h * .93; foam(k, w * .5, B, w * .4, h * .035); line(k, '#5a5a48', w * .03, [w * .46, h * .62, w * .44, B, w * .56, h * .62, w * .58, B]);
    E(k, w * .52, h * .5, w * .27, h * .13, '#6f8496', .25); E(k, w * .62, h * .55, w * .2, h * .08, '#56697a', .4);
    k.strokeStyle = '#8fa2b2'; k.lineWidth = w * .07; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .36, h * .44); k.bezierCurveTo(w * .2, h * .36, w * .5, h * .26, w * .36, h * .14); k.stroke();
    E(k, w * .36, h * .12, w * .085, h * .04, '#e8ecef'); k.fillStyle = '#2a3038'; k.fillRect(w * .33, h * .085, w * .2, h * .018);
    k.fillStyle = '#e0a83a'; k.beginPath(); k.moveTo(w * .29, h * .105); k.lineTo(w * .04, h * .13); k.lineTo(w * .29, h * .14); k.fill(); k.fillStyle = '#111'; k.fillRect(w * .31, h * .105, w * .025, h * .012);
  }, { n: 1, x: [2.6, 6], wat: 1 });
  A('deer', 170, 150, 1.15, 1.02, (k, w, h) => {
    const B = h * .98, c = '#9a7250', d = '#7d5a3c'; line(k, d, w * .035, [w * .36, h * .6, w * .34, B, w * .44, h * .6, w * .46, B, w * .68, h * .6, w * .66, B, w * .76, h * .6, w * .78, B]);
    E(k, w * .56, h * .5, w * .25, h * .15, c); E(k, w * .56, h * .57, w * .2, h * .07, '#c9a888');
    k.strokeStyle = c; k.lineWidth = w * .09; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .36, h * .44); k.lineTo(w * .26, h * .22); k.stroke(); E(k, w * .22, h * .18, w * .085, h * .07, c, -.3); E(k, w * .14, h * .2, w * .04, h * .035, '#3a2a20');
    E(k, w * .27, h * .08, w * .03, h * .07, c, .4); E(k, w * .2, h * .08, w * .03, h * .07, d, -.3); E(k, w * .83, h * .44, w * .035, h * .06, '#2a1f18'); k.fillStyle = '#111'; k.fillRect(w * .2, h * .16, w * .02, h * .02);
  }, { n: 1, x: [3.6, 7] });
  const piling = (gull, n) => (k, w, h, r) => {
    const B = h * .84; foam(k, w * .5, B + h * .02, w * .48, h * .035);
    for (let i = 0; i < n; i++) {
      const x = w * (n === 1 ? .5 : .25 + i * .25), pw = w * (n === 1 ? .22 : .1), top = h * (n > 1 ? .08 + r() * .08 : .22);
      k.fillStyle = '#4a382c'; k.beginPath(); k.roundRect(x - pw, top, pw * 2, B - top, pw * .3); k.fill(); k.fillStyle = '#75604e'; k.fillRect(x - pw * .8, top + 2, pw * .5, B - top - 2);
      k.fillStyle = '#2c3a30'; k.fillRect(x - pw, B - h * .14, pw * 2, h * .14); k.fillStyle = '#c9c7b4'; for (let j = 0; j < 6; j++) k.fillRect(x - pw + r() * pw * 1.8, B - h * (.13 + r() * .04), 2, 2); E(k, x, top, pw, h * .016, '#857060');
    }
    if (n > 1) { k.fillStyle = '#2a2420'; k.fillRect(w * .13, h * .3, w * .74, h * .04); k.fillRect(w * .13, h * .36, w * .74, h * .012); }
    if (gull) gullAt(k, w * .56, h * .215, w * .5);
  };
  A('piling', 60, 230, .34, 1.3, piling(false, 1), { x: [2, 5.5], wat: 1 });
  A('pilingGull', 60, 230, .34, 1.3, piling(true, 1), { x: [2, 5.5], wat: 1, n: 1 });
  A('dolphin', 120, 250, .75, 1.56, piling(false, 3), { x: [2.3, 6], wat: 1 });
  A('buoy', 50, 60, .3, .36, (k, w, h, r) => { foam(k, w * .5, h * .86, w * .46, h * .1); const c = ['#e8562a', '#f2c230', '#e8562a'][Math.floor(r() * 3)]; E(k, w * .5, h * .58, w * .3, h * .3, c); E(k, w * .42, h * .46, w * .12, h * .1, 'rgba(255,255,255,.45)'); k.fillStyle = '#f4f0e6'; k.fillRect(w * .2, h * .56, w * .6, h * .1); k.fillStyle = '#222'; k.fillRect(w * .47, h * .16, w * .06, h * .16); }, { x: [1.9, 5.5], wat: 1, bob: 1 });
  const crabpot = (k, x, y, s) => { k.fillStyle = '#3a4a52'; k.beginPath(); k.roundRect(x - s, y - s * .55, s * 2, s * .55, s * .1); k.fill(); E(k, x, y - s * .55, s, s * .2, '#56707c'); k.strokeStyle = 'rgba(210,225,230,.5)'; k.lineWidth = 1.2; k.beginPath(); for (let i = -3; i <= 3; i++) { k.moveTo(x + i * s * .28, y - s * .5); k.lineTo(x + i * s * .28, y); } k.moveTo(x - s, y - s * .27); k.lineTo(x + s, y - s * .27); k.stroke(); };
  A('dock', 420, 200, 3.6, 1.7, (k, w, h, r) => {
    const D = h * .5, B = h * .9; foam(k, w * .5, B, w * .5, h * .035);
    for (let i = 0; i < 5; i++) { const x = w * (.06 + i * .22); k.fillStyle = '#3f3026'; k.fillRect(x - w * .016, D, w * .032, B - D); k.fillStyle = '#6a5646'; k.fillRect(x - w * .016, D, w * .01, B - D); k.fillStyle = '#2c3a30'; k.fillRect(x - w * .016, B - h * .1, w * .032, h * .1); }
    k.strokeStyle = '#4a3a2e'; k.lineWidth = 3; k.beginPath(); for (let i = 0; i < 4; i++) { const x = w * (.06 + i * .22); k.moveTo(x, D + h * .05); k.lineTo(x + w * .22, B - h * .12); k.moveTo(x + w * .22, D + h * .05); k.lineTo(x, B - h * .12); } k.stroke();
    k.fillStyle = '#8a7460'; k.fillRect(0, D - h * .05, w, h * .07); k.fillStyle = '#b09a82'; k.fillRect(0, D - h * .05, w, h * .02); k.fillStyle = 'rgba(40,30,20,.4)'; for (let i = 0; i < 22; i++) k.fillRect(i * w / 22, D - h * .05, 1.5, h * .07);
    crabpot(k, w * .5, D - h * .05, w * .05); crabpot(k, w * .62, D - h * .05, w * .05); crabpot(k, w * .56, D - h * .19, w * .05); crabpot(k, w * .82, D - h * .05, w * .05);
    E(k, w * .7, D - h * .1, w * .016, h * .05, '#e8562a'); E(k, w * .735, D - h * .1, w * .016, h * .05, '#f2c230'); E(k, w * .91, D - h * .1, w * .016, h * .05, '#f4f0e6');
    line(k, '#5a4a3c', 4, [w * .2, D - h * .05, w * .2, D - h * .28, w * .02, D - h * .05, w * .02, D - h * .28]); line(k, '#5a4a3c', 2.5, [w * .02, D - h * .26, w * .2, D - h * .26]);
  }, { n: 1, x: [3.7, 3.9], wat: 1 });
  A('boat', 300, 220, 2.5, 1.85, (k, w, h, r) => {
    const B = h * .86; foam(k, w * .5, B, w * .52, h * .05);
    k.beginPath(); k.moveTo(w * .04, h * .6); k.quadraticCurveTo(w * .1, h * .8, w * .16, B); k.lineTo(w * .9, B); k.lineTo(w * .97, h * .62); k.lineTo(w * .5, h * .66); k.closePath(); k.fillStyle = '#f2efe6'; k.fill();
    k.save(); k.clip(); k.fillStyle = ['#2f5f8a', '#2f7a5a', '#a03a2c'][Math.floor(r() * 3)]; k.fillRect(0, h * .78, w, h * .2); k.fillStyle = 'rgba(0,0,0,.12)'; k.fillRect(w * .6, 0, w, h); k.restore();
    k.fillStyle = '#e6e2d6'; k.fillRect(w * .16, h * .4, w * .28, h * .24); k.fillStyle = '#c9c4b6'; k.fillRect(w * .14, h * .37, w * .32, h * .04); k.fillStyle = '#35505e'; k.fillRect(w * .19, h * .45, w * .08, h * .08); k.fillRect(w * .3, h * .45, w * .1, h * .08);
    line(k, '#4a4a48', 4, [w * .42, h * .4, w * .42, h * .08, w * .42, h * .14, w * .8, h * .36]); line(k, '#4a4a48', 1.5, [w * .42, h * .09, w * .12, h * .38, w * .8, h * .36, w * .8, h * .6]);
    crabpot(k, w * .62, h * .64, w * .055); crabpot(k, w * .75, h * .64, w * .055); crabpot(k, w * .685, h * .52, w * .055); E(k, w * .88, h * .58, w * .018, h * .04, '#e8562a');
  }, { x: [3.8, 6.5], wat: 1, bob: 1, n: 3 });
  A('canoeUp', 380, 120, 3.0, .95, (k, w, h, r) => {
    E(k, w * .5, h * .9, w * .46, h * .09, 'rgba(60,45,25,.25)');
    k.beginPath(); k.moveTo(w * .02, h * .2); k.quadraticCurveTo(w * .08, h * .34, w * .13, h * .5); k.quadraticCurveTo(w * .5, h * .58, w * .9, h * .46); k.lineTo(w * .97, h * .4); k.lineTo(w * .93, h * .78); k.quadraticCurveTo(w * .5, h * 1.0, w * .16, h * .82); k.quadraticCurveTo(w * .06, h * .6, w * .02, h * .2); k.closePath(); k.fillStyle = '#7a4526'; k.fill();
    k.save(); k.clip(); k.fillStyle = 'rgba(30,12,4,.3)'; k.fillRect(0, h * .74, w, h); k.fillStyle = 'rgba(255,200,150,.18)'; k.fillRect(0, 0, w, h * .56); k.restore();
    k.beginPath(); k.moveTo(w * .13, h * .5); k.quadraticCurveTo(w * .5, h * .58, w * .9, h * .46); k.quadraticCurveTo(w * .5, h * .7, w * .13, h * .5); k.fillStyle = '#3a1d10'; k.fill();
    line(k, '#b07a4a', 2.5, [w * .13, h * .5, w * .3, h * .545]); k.strokeStyle = '#b07a4a'; k.lineWidth = 2.5; k.beginPath(); k.moveTo(w * .02, h * .2); k.quadraticCurveTo(w * .08, h * .34, w * .13, h * .5); k.quadraticCurveTo(w * .5, h * .58, w * .9, h * .46); k.lineTo(w * .97, h * .4); k.stroke();
    line(k, '#8f5a30', 4, [w * .56, h * .86, w * .7, h * .3]); E(k, w * .71, h * .22, w * .016, h * .12, '#8f5a30', .23);
  }, { x: [3.0, 4.2], n: 2 });

  /* ---------- roadside, uplands ---------- */
  A('fence', 40, 130, .26, .85, (k, w, h) => { k.fillStyle = '#7d6a56'; k.beginPath(); k.roundRect(w * .3, h * .04, w * .4, h * .95, w * .08); k.fill(); k.fillStyle = '#a8947c'; k.fillRect(w * .34, h * .07, w * .1, h * .9); E(k, w * .5, h * .05, w * .2, h * .02, '#b8a48c'); }, { n: 1, x: [2.15, 2.15] });
  A('pole', 90, 440, .8, 3.9, (k, w, h) => { k.fillStyle = '#5a4838'; k.fillRect(w * .46, h * .02, w * .08, h * .97); k.fillStyle = '#7a6652'; k.fillRect(w * .46, h * .02, w * .03, h * .97); k.fillStyle = '#4a3a2e'; k.fillRect(w * .06, h * .07, w * .88, h * .014); k.fillStyle = '#c9d2d6'; for (const x of [.1, .32, .68, .9]) k.fillRect(w * x - 2, h * .055, 4, h * .016); }, { n: 1, x: [3, 3] });
  A('house', 250, 190, 2.9, 2.2, (k, w, h, r) => {
    const c = [['#8fa2ae', '#6f828e'], ['#c9b592', '#a8946f'], ['#9aae92', '#7a8e72']][Math.floor(r() * 3)], B = h * .985;
    k.fillStyle = c[0]; k.fillRect(w * .12, h * .48, w * .76, B - h * .48); k.fillStyle = c[1]; k.fillRect(w * .56, h * .48, w * .32, B - h * .48);
    k.beginPath(); k.moveTo(w * .05, h * .5); k.lineTo(w * .34, h * .14); k.lineTo(w * .95, h * .5); k.closePath(); k.fillStyle = '#4a4a50'; k.fill(); k.beginPath(); k.moveTo(w * .05, h * .5); k.lineTo(w * .34, h * .14); k.lineTo(w * .56, h * .5); k.closePath(); k.fillStyle = '#5c5c64'; k.fill();
    k.fillStyle = '#f4ecd4'; k.fillRect(w * .2, h * .6, w * .12, h * .16); k.fillRect(w * .66, h * .6, w * .12, h * .16); k.fillStyle = '#5a3a28'; k.fillRect(w * .42, h * .62, w * .1, B - h * .62); k.fillStyle = 'rgba(255,255,255,.3)'; k.fillRect(w * .12, h * .5, w * .76, h * .02);
  }, { n: 3, x: [5.2, 8] });
  A('bluff', 380, 240, 3.8, 2.4, (k, w, h, r) => {
    const T = h * .3; k.beginPath(); k.moveTo(0, h); k.lineTo(0, T + h * .04); k.lineTo(w * .2, T); k.lineTo(w * .4, T + h * .05); k.lineTo(w * .62, T - h * .02); k.lineTo(w * .82, T + h * .04); k.lineTo(w, T); k.lineTo(w, h); k.closePath(); k.fillStyle = '#c9ab74'; k.fill();
    k.save(); k.clip(); k.fillStyle = '#b3935e'; k.fillRect(0, T + h * .16, w, h * .1); k.fillStyle = '#d9bf8c'; k.fillRect(0, T + h * .3, w, h * .08); k.fillStyle = 'rgba(90,60,30,.25)'; for (let i = 0; i < 12; i++) k.fillRect(r() * w, T + r() * h * .1, 3 + r() * 4, h * (.2 + r() * .3));
    k.fillStyle = '#4a3220'; k.fillRect(0, T - h * .04, w, h * .1); k.restore();
    k.strokeStyle = '#5a3c26'; k.lineWidth = 2; for (let i = 0; i < 9; i++) { const x = w * r(); k.beginPath(); k.moveTo(x, T + h * .05); k.quadraticCurveTo(x + (r() - .5) * 20, T + h * .12, x + (r() - .5) * 30, T + h * (.14 + r() * .12)); k.stroke(); }
    for (let i = 0; i < 3; i++) { const x = w * (.16 + i * .34 + r() * .08); k.beginPath(); k.moveTo(x - w * .16, h); k.quadraticCurveTo(x, h * (.62 + r() * .1), x + w * .16, h); k.fillStyle = '#dcc592'; k.fill(); }
    for (let i = 0; i < 9; i++) { k.save(); k.translate(w * (i * .115 - .02), T - h * .29 + (i % 2) * 4); blades(k, w * .18, h * .3, r, ['#7a9a50', '#a9b070', '#5f8a44'], 9, .04); k.restore(); }
  }, { n: 2, x: [4.6, 4.6] });
  A('fallen', 430, 140, 3.2, 1.05, (k, w, h, r) => {
    const y = h * .7; k.fillStyle = '#8a7a66'; k.beginPath(); k.moveTo(w * .78, y - h * .15); k.lineTo(w * .03, y - h * .03); k.lineTo(w * .03, y + h * .05); k.lineTo(w * .78, y + h * .16); k.fill(); k.fillStyle = '#b3a38c'; k.beginPath(); k.moveTo(w * .78, y - h * .15); k.lineTo(w * .03, y - h * .03); k.lineTo(w * .78, y - h * .04); k.fill();
    for (let i = 0; i < 8; i++) { const x = w * (.1 + i * .08), len = h * (.25 + r() * .35), up = i % 3 ? -1 : .25; line(k, '#7a6a56', 2.5 + i * .4, [x, y, x - len * .45, y + up * len]); if (up < 0 && i % 2) line(k, '#7a6a56', 2, [x - len * .25, y - len * .55, x - len * .1, y - len * .9]); }
    const cx = w * .84, cy = y; k.strokeStyle = '#5a4634'; k.lineCap = 'round'; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; k.lineWidth = h * (.03 + r() * .03); k.beginPath(); k.moveTo(cx, cy); k.quadraticCurveTo(cx + Math.cos(a) * h * .2, cy + Math.sin(a) * h * .22, cx + Math.cos(a + .3) * h * (.3 + r() * .14), cy + Math.sin(a + .3) * h * (.34 + r() * .16)); k.stroke(); }
    E(k, cx, cy, h * .2, h * .26, '#6a5440'); E(k, cx - h * .04, cy - h * .06, h * .09, h * .12, '#8a7258'); E(k, cx, h * .96, h * .5, h * .06, '#d9c796');
  }, { x: [2.3, 3.6], n: 2 });
  A('mosslog', 300, 110, 2.3, .85, (k, w, h, r) => {
    const y = h * .7, rad = h * .2; k.fillStyle = '#5a4230'; k.beginPath(); k.roundRect(w * .05, y - rad, w * .9, rad * 2, rad); k.fill(); E(k, w * .07, y, w * .04, rad, '#7a5c40'); E(k, w * .07, y, w * .02, rad * .5, '#5a4230');
    k.fillStyle = '#5f9a48'; k.beginPath(); k.roundRect(w * .1, y - rad * 1.15, w * .82, rad * .9, rad * .45); k.fill(); for (let i = 0; i < 9; i++) E(k, w * (.14 + r() * .74), y - rad * (.9 + r() * .3), w * .05, rad * .3, i % 2 ? '#7ab858' : '#4f8a40');
    for (const x of [.3, .62, .8]) { k.save(); k.translate(w * (x - .12), y - rad - h * .36); fern(k, w * .24, h * .4, r); k.restore(); }
  }, { x: [2.1, 4.6] });

  /* ---------- small flat things on the ground ---------- */
  const D = (name, w, h, ww, wh, fn) => A(name, w, h, ww, wh, fn, { flat: 1, n: 4, dec: 1 });
  D('d_tuft', 64, 40, .5, .3, (k, w, h, r) => blades(k, w, h, r, ['#4f8a42', '#3d7438', '#6aa04e'], 10, .05, 0, .2, .6));
  D('d_dry', 64, 40, .5, .3, (k, w, h, r) => blades(k, w, h, r, ['#a9a870', '#c4be88', '#8f9460'], 9, .045, 0, .2, .6));
  D('d_peb', 64, 24, .5, .14, (k, w, h, r) => { for (let i = 0; i < 7; i++) { const x = w * (.1 + r() * .8), y = h * (.3 + r() * .5), s = w * (.03 + r() * .04); E(k, x, y + s * .3, s, s * .5, 'rgba(0,0,0,.2)'); E(k, x, y, s, s * .6, ['#8a8a84', '#a8a69c', '#6f706c'][i % 3]); } });
  D('d_shell', 64, 24, .5, .14, (k, w, h, r) => { for (let i = 0; i < 6; i++) { const x = w * (.1 + r() * .8), y = h * (.3 + r() * .5), s = w * (.03 + r() * .03); E(k, x, y, s, s * .55, ['#f4f0e6', '#e0d8c6', '#c9b8a8'][i % 3], r() * 3); } k.strokeStyle = '#6a5a3a'; k.lineWidth = 1.5; k.beginPath(); k.moveTo(w * .2, h * .8); k.quadraticCurveTo(w * .5, h * .5, w * .8, h * .85); k.stroke(); });
  D('d_need', 64, 24, .55, .15, (k, w, h, r) => { k.strokeStyle = 'rgba(80,45,20,.5)'; k.lineWidth = 1.2; k.beginPath(); for (let i = 0; i < 14; i++) { const x = w * (.1 + r() * .8), y = h * (.2 + r() * .6); k.moveTo(x, y); k.lineTo(x + (r() - .5) * 12, y + (r() - .5) * 4); } k.stroke(); E(k, w * .3, h * .5, w * .05, h * .16, '#6a4628', .5); E(k, w * .7, h * .6, w * .04, h * .12, '#7a5632', -.4); });
  D('d_flow', 64, 30, .5, .2, (k, w, h, r) => { for (let i = 0; i < 6; i++) { const x = w * (.12 + r() * .76), y = h * (.25 + r() * .5); E(k, x, y, w * .045, h * .09, i % 3 ? '#fbfaf4' : '#f2c230'); E(k, x, y, w * .016, h * .035, '#e8a820'); } });
  D('d_puddle', 96, 24, .9, .16, (k, w, h) => { E(k, w * .5, h * .5, w * .48, h * .42, 'rgba(60,80,95,.4)'); E(k, w * .44, h * .42, w * .3, h * .16, 'rgba(235,242,246,.5)'); });
  D('d_ripple', 96, 24, .9, .14, (k, w, h, r) => { k.strokeStyle = 'rgba(120,95,55,.3)'; k.lineWidth = 1.5; for (let i = 0; i < 3; i++) { k.beginPath(); k.moveTo(w * .05, h * (.25 + i * .25)); k.bezierCurveTo(w * .3, h * (.1 + i * .25), w * .6, h * (.42 + i * .25), w * .95, h * (.22 + i * .25)); k.stroke(); } });
  D('d_kelp', 80, 24, .6, .14, (k, w, h, r) => { k.strokeStyle = '#5a5a2a'; k.lineWidth = 2.5; k.lineCap = 'round'; k.beginPath(); k.moveTo(w * .08, h * .6); k.bezierCurveTo(w * .3, h * .1, w * .5, h * .95, w * .9, h * .4); k.stroke(); E(k, w * .08, h * .6, w * .04, h * .16, '#6a6a30'); });
  D('d_foot', 40, 20, .3, .1, (k, w, h) => { E(k, w * .3, h * .4, w * .12, h * .22, 'rgba(70,50,25,.28)'); E(k, w * .7, h * .62, w * .12, h * .22, 'rgba(70,50,25,.28)'); });
})();

