/* ===== Language Quest: the living coast of Willapa Bay =====
   More of what really lives here, drawn in code and placed only where it belongs:
   Sitka spruce and wind-bent shore pine, dune grass, oyster beds and shell heaps, Dungeness crab, razor clam shells and shows
   (open ocean beach only), bull kelp and the wrack line, cormorants and brown pelicans on pilings, sandpiper flocks,
   Roosevelt elk far back in the uplands, and a gray whale blowing far out past the surf.
   Decoration only: nothing here scores, nothing sits in the lanes. Crab, Oyster, Clam, Elk, Whale and Spruce tree are quest words,
   so those pictures carry `qw` and are taken away whenever that word is one of the things to find (see coastStep).
   This file loads after wart.js (ART) and world.js (LOOK), and adds to both. */
const COAST = { th: null, def: null, sp: {}, next: 0, i: 0, last: 0, wo: null };
(function () {
  const A = (name, w, h, ww, wh, fn, o) => { ART[name] = Object.assign({ name, w, h, ww, wh, fn, n: 2, x: [2, 6] }, o || {}); };
  const ln = (k, col, lw, p) => { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = 'round'; k.lineJoin = 'round'; k.beginPath(); k.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) k.lineTo(p[i], p[i + 1]); k.stroke(); };
  const qc = (k, col, lw, x0, y0, cx, cy, x1, y1) => { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = 'round'; k.beginPath(); k.moveTo(x0, y0); k.quadraticCurveTo(cx, cy, x1, y1); k.stroke(); };
  const foam = (k, x, y, rx, ry) => { E(k, x, y, rx, ry, 'rgba(255,255,255,.42)'); E(k, x, y, rx * .8, ry * .6, 'rgba(255,255,255,.3)'); };
  /* wind-shaped things keep their lean whichever side the sun is on: world.js mirrors a sprite when the sun is on the right, so mirror it back first.
     returns the lit side: -1 left, 1 right */
  const unflip = (k, w) => { if (typeof G !== 'undefined' && G.th && G.th.L > 0) { k.translate(w, 0); k.scale(-1, 1); return 1; } return -1; };

  /* ---------- Sitka spruce: tall, heavy-limbed and shaggy, blue-green, with a stout grey trunk ---------- */
  const sitka = (k, w, h, r) => {
    const cx = w * .5, B = h * .985, D = ['#12332f', '#1a433d'], M = ['#215248', '#2a6254'], L = ['#3a7a68', '#4d8f7a'], HI = '#74ab98';
    k.beginPath(); k.moveTo(cx - w * .13, B); k.quadraticCurveTo(cx - w * .065, h * .93, cx - w * .052, h * .74); k.lineTo(cx - w * .012, h * .07); k.lineTo(cx + w * .012, h * .07); k.lineTo(cx + w * .052, h * .74); k.quadraticCurveTo(cx + w * .065, h * .93, cx + w * .135, B); k.closePath(); k.fillStyle = '#5a4a44'; k.fill();
    k.save(); k.clip(); k.fillStyle = '#8a7a70'; k.fillRect(cx - w * .14, 0, w * .105, h); k.fillStyle = 'rgba(24,14,12,.34)'; k.fillRect(cx + w * .012, 0, w * .2, h);
    k.fillStyle = 'rgba(40,26,22,.5)'; for (let i = 0; i < 46; i++) { const y = h * (.5 + r() * .49); k.fillRect(cx + (r() - .5) * w * .13, y, w * (.012 + r() * .016), h * .004); }      // thin scaly bark
    k.fillStyle = 'rgba(214,200,186,.4)'; for (let i = 0; i < 16; i++) k.fillRect(cx - w * (.02 + r() * .05), h * (.55 + r() * .43), w * .012, h * .003);
    for (let i = 0; i < 7; i++) E(k, cx + (r() - .5) * w * .22, h * (.9 + r() * .09), w * .035, h * .008, i % 2 ? '#6a9a4c' : '#4f8444', r());                 // moss at the foot
    k.restore();
    for (const [y, s, l] of [[.8, -1, .2], [.745, 1, .25], [.7, -1, .17], [.675, 1, .14]]) { qc(k, '#7c7068', w * .012, cx + s * w * .04, h * y, cx + s * w * (l * .6), h * (y - .005), cx + s * w * l, h * (y + .022)); ln(k, '#7c7068', w * .007, [cx + s * w * l * .6, h * (y + .003), cx + s * w * l * .7, h * (y + .028)]); }   // dead lower limbs
    const n = 14;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1), y = h * (.635 - t * .56), taper = 1 - t * .86;
      for (const s of [1, -1]) {
        if (t > .12 && t < .85 && r() < .1) continue;                // a gap where a limb was lost
        const len = (w * .5 * taper + w * .02) * (.62 + r() * .5), sag = h * .03 * taper, tx = cx + s * len, ty = y + sag * .2 - len * .1, mx = cx + s * len * .5, my = y + sag;
        qc(k, '#33261f', Math.max(1.2, w * .013 * taper), cx, y - h * .004, mx, my, tx, ty);
        const m = Math.max(3, Math.round(4 + taper * 6));
        for (let j = 0; j < m; j++) {                        // the shag: sprays hanging from each limb
          const f = (j + .7) / m, u = 1 - f, bx = u * u * cx + 2 * u * f * mx + f * f * tx, by = u * u * (y - h * .004) + 2 * u * f * my + f * f * ty, dr = h * (.036 + r() * .044) * (.45 + taper * .6) * (.55 + .6 * Math.sin(f * 3.1)), dw = len * (.1 + r() * .05);
          k.beginPath(); k.moveTo(bx - dw, by - h * .004); k.quadraticCurveTo(bx - dw * .7, by + dr * .7, bx + s * dw * .15, by + dr); k.quadraticCurveTo(bx + dw * .8, by + dr * .6, bx + dw, by - h * .004); k.closePath(); k.fillStyle = s > 0 ? D[j % 2] : (j % 2 ? D[1] : M[0]); k.fill();
        }
        for (let j = 0; j < m; j++) {                        // needles on top of the limb, catching the light
          const f = (j + .5) / m, u = 1 - f, bx = u * u * cx + 2 * u * f * mx + f * f * tx, by = u * u * (y - h * .004) + 2 * u * f * my + f * f * ty, rx = len * (.13 + r() * .05), ry = h * (.009 + .007 * taper);
          E(k, bx, by - ry * .5, rx, ry, s > 0 ? M[j % 2] : L[j % 2], s * -.1); if (s < 0 && j % 2 === 0) E(k, bx - rx * .25, by - ry * 1.1, rx * .5, ry * .42, HI, .1);
        }
        E(k, tx - s * len * .04, ty - h * .004, len * .09, h * .008, s > 0 ? M[1] : HI, s * -.5);                         // upturned tip
      }
      if (t > .3 || i % 2) E(k, cx + (r() - .5) * w * .03, y - h * .014, w * .06 * taper + w * .014, h * .02, i % 2 ? M[0] : D[1]);          // foliage across the trunk
      if (t > .3 && i % 2) E(k, cx - w * .03 * taper - w * .006, y - h * .026, w * .04 * taper + w * .008, h * .011, L[0]);
    }
    qc(k, M[0], w * .014, cx, h * .085, cx + w * .004, h * .05, cx + w * .012, h * .018); E(k, cx + w * .004, h * .06, w * .022, h * .026, M[1]); E(k, cx - w * .004, h * .05, w * .012, h * .016, L[1]);
  };
  A('sitka', 230, 480, 2.5, 5.5, sitka, { n: 2, x: [2.9, 8] });

  /* ---------- shore pine: short and twisted, its crown swept inland by the sea wind ---------- */
  const shorepine = (k, w, h, r) => {
    const ls = unflip(k, w), B = h * .985, bark = '#4f3a2c', bl = '#7a5e48';
    E(k, w * .34, h * .975, w * .2, h * .028, '#d5c391'); E(k, w * .3, h * .968, w * .12, h * .014, '#e6d7aa');
    for (let i = 0; i < 9; i++) { const x = w * (.2 + r() * .3); qc(k, ['#a9b070', '#8a985a', '#c2c084'][i % 3], w * .008, x, h * .975, x + w * .02, h * .92, x + w * (.03 + r() * .05), h * (.87 + r() * .04)); }
    const T = [[.3, .985], [.27, .8], [.36, .62], [.5, .5], [.55, .36], [.6, .25]];
    const tr = (col, lw, off) => { k.strokeStyle = col; k.lineCap = 'round'; k.lineJoin = 'round'; for (let i = 0; i < T.length - 1; i++) { k.lineWidth = lw * (1 - i * .15); k.beginPath(); k.moveTo(w * (T[i][0] + off), h * T[i][1]); k.quadraticCurveTo(w * ((T[i][0] + T[i + 1][0]) / 2 + (i % 2 ? .02 : -.03) + off), h * (T[i][1] + T[i + 1][1]) / 2, w * (T[i + 1][0] + off), h * T[i + 1][1]); k.stroke(); } };
    tr(bark, w * .062, 0); tr(bl, w * .018, ls * .014);
    k.fillStyle = 'rgba(30,18,10,.45)'; for (let i = 0; i < 12; i++) { const j = (r() * 3) | 0, f = r(); k.fillRect(w * (T[j][0] + (T[j + 1][0] - T[j][0]) * f - .02 + r() * .03), h * (T[j][1] + (T[j + 1][1] - T[j][1]) * f), w * .012, h * .014); }
    qc(k, '#8d8378', w * .016, w * .31, h * .7, w * .2, h * .66, w * .12, h * .6); ln(k, '#8d8378', w * .009, [w * .2, h * .665, w * .16, h * .7]);          // bare windward stub
    qc(k, '#8d8378', w * .012, w * .47, h * .52, w * .4, h * .44, w * .33, h * .43);
    const limbs = [[.5, .5, .62, .53, .76, .48], [.55, .37, .68, .37, .82, .34], [.59, .27, .65, .2, .75, .21], [.4, .58, .52, .64, .62, .62]];
    for (const q of limbs) qc(k, bark, w * .022, w * q[0], h * q[1], w * q[2], h * q[3], w * q[4], h * q[5]);
    const pads = [[.64, .61, .15, .046], [.75, .465, .17, .05], [.55, .45, .11, .04], [.81, .33, .15, .046], [.63, .335, .15, .05], [.73, .205, .15, .046], [.56, .235, .12, .046], [.49, .165, .08, .034], [.65, .125, .1, .032]];
    for (const p of pads) {
      const x = w * p[0], y = h * p[1], rx = w * p[2], ry = h * p[3], tilt = -.1, C = [];
      for (let i = 0; i < 9; i++) { const f = i / 8, e = 1 - Math.pow(Math.abs(f * 2 - 1), 2.2) * .62; C.push([x + (f - .5) * 2 * rx * .86, y - (f - .5) * rx * .22 + ry * (r() - .5) * .5, ry * (.62 + r() * .5) * e]); }
      for (const c of C) E(k, c[0] + c[2] * .15, c[1] + c[2] * .42, c[2] * 1.5, c[2] * .95, '#1a3b2f', tilt);
      for (const c of C) E(k, c[0], c[1], c[2] * 1.42, c[2] * .86, '#27553d', tilt);
      for (const c of C) if (r() < .8) E(k, c[0] + ls * c[2] * .35, c[1] - c[2] * .34, c[2] * .9, c[2] * .42, '#3b7a4e', tilt);
      k.lineCap = 'round'; k.lineWidth = Math.max(1.2, w * .005);
      for (let i = 0; i < 26; i++) {                         // needle tufts, all streaming downwind
        const c = C[(r() * 9) | 0], a = -Math.PI * r(), nx = c[0] + Math.cos(a) * c[2] * 1.35, ny = c[1] + Math.sin(a) * c[2] * .8, l2 = w * (.016 + r() * .016);
        k.strokeStyle = (Math.cos(a) * ls > -.3 && r() < .55) ? '#7cb26a' : (r() < .5 ? '#4a8a56' : '#2f6644'); k.beginPath(); k.moveTo(nx, ny); k.lineTo(nx + l2 * .9, ny - l2 * .7); k.stroke();
      }
      for (let i = 0; i < 6; i++) { const nx = x + rx * (.7 + r() * .3), ny = y - rx * .1 + ry * (r() - .5) * 1.2; k.strokeStyle = i % 2 ? '#2f6644' : '#27553d'; k.beginPath(); k.moveTo(nx, ny); k.lineTo(nx + w * (.02 + r() * .025), ny - h * .012); k.stroke(); }
      if (r() < .45) E(k, x - rx * .3, y + ry * .55, w * .011, h * .013, '#6a4a30', .5);                                // a cone
    }
  };
  A('shorepine', 270, 250, 2.45, 2.3, shorepine, { n: 2, x: [3, 7] });

  /* ---------- dune grass: broad blue-green blades and stiff seed heads on a hummock of sand ---------- */
  A('dunegrass', 170, 130, 1.2, .92, (k, w, h, r) => {
    E(k, w * .5, h * .955, w * .44, h * .075, '#d2bf8c'); E(k, w * .42, h * .935, w * .3, h * .042, '#e7d8aa'); E(k, w * .66, h * .975, w * .26, h * .03, '#bfa878');
    k.lineCap = 'round';
    const cols = ['#5c8a72', '#77a086', '#93b497', '#4c7662', '#aac4a0', '#688f6e'];
    for (let i = 0; i < 46; i++) {
      const x = w * (.32 + r() * .36), lean = (r() - .44) * w * .62, top = h * (.12 + r() * .34), a = Math.abs(lean) / w;
      k.strokeStyle = cols[i % cols.length]; k.lineWidth = w * (.011 + r() * .01); k.beginPath(); k.moveTo(x, h * .95); k.bezierCurveTo(x + lean * .12, h * .6, x + lean * .55, top - h * .03, x + lean, top + a * h * (.5 + r() * .5)); k.stroke();
    }
    for (let i = 0; i < 4; i++) { const x = w * (.4 + i * .07 + r() * .03), lean = (r() - .35) * w * .14, top = h * (.07 + r() * .1); qc(k, '#a9a878', w * .008, x, h * .95, x + lean * .3, h * .5, x + lean, top + h * .14); qc(k, '#cfc592', w * .017, x + lean, top + h * .15, x + lean * 1.08, top + h * .07, x + lean * 1.2, top); k.strokeStyle = 'rgba(110,98,58,.55)'; k.lineWidth = 1; k.beginPath(); for (let j = 0; j < 5; j++) { const yy = top + h * (.02 + j * .026), xx = x + lean * (1.18 - j * .035); k.moveTo(xx - w * .008, yy + h * .008); k.lineTo(xx + w * .008, yy - h * .004); } k.stroke(); }
  }, { x: [2.1, 6.5], sw: .055 });

  /* ---------- Roosevelt elk, a small herd, always far off the trail ---------- */
  const elkAt = (k, x, y, u, pose, bull, flip) => {
    k.save(); k.translate(x, y); if (flip) k.scale(-1, 1);
    const body = bull ? '#b99a6c' : '#a88a62', dk = '#4d3626', dk2 = '#38281c', hoof = '#1e1610';
    const leg = (c, x0, y0, x1, y1, x2, lw) => { ln(k, c, lw, [x0 * u, y0 * u, x1 * u, y1 * u]); ln(k, c, lw * .62, [x1 * u, y1 * u, x2 * u, -u * .03]); E(k, x2 * u - u * .012, -u * .018, u * .042, u * .022, hoof); };
    leg(dk2, -.36, -.7, -.38, -.34, -.36, u * .1); leg(dk2, .4, -.68, .5, -.36, .45, u * .1);                         // far legs
    E(k, .3 * u, -u * .86, u * .25, u * .27, body); E(k, 0, -u * .85, u * .47, u * .245, body); E(k, -u * .3, -u * .9, u * .25, u * .29, body); E(k, -u * .36, -u * 1.08, u * .13, u * .1, body);
    E(k, -u * .02, -u * .66, u * .38, u * .075, 'rgba(62,42,26,.5)'); E(k, -u * .44, -u * .84, u * .1, u * .22, 'rgba(74,52,36,.55)', .12); E(k, -u * .04, -u * 1.0, u * .36, u * .09, 'rgba(255,238,198,.14)', .03); E(k, -u * .1, -u * 1.04, u * .24, u * .04, 'rgba(255,238,198,.14)', .03);
    E(k, u * .485, -u * .93, u * .07, u * .16, '#e3d0a2', .16); ln(k, '#b89f72', u * .04, [u * .545, -u * 1.0, u * .56, -u * .9]);                    // pale rump, short tail
    E(k, u * .33, -u * .72, u * .15, u * .2, body, -.25); leg(dk, -.26, -.64, -.25, -.33, -.26, u * .115); leg(dk, .31, -.62, .4, -.36, .34, u * .115);
    let hx, hy, rot;
    k.fillStyle = dk; k.beginPath();
    if (pose === 0) { hx = -u * .86; hy = -u * .2; rot = -1.0; k.moveTo(-u * .3, -u * 1.12); k.quadraticCurveTo(-u * .62, -u * .96, -u * .86, -u * .34); k.lineTo(-u * .7, -u * .24); k.quadraticCurveTo(-u * .6, -u * .56, -u * .5, -u * .66); }
    else { hx = -u * .8; hy = -u * 1.56; rot = -.16; k.moveTo(-u * .26, -u * 1.1); k.quadraticCurveTo(-u * .5, -u * 1.26, -u * .64, -u * 1.66); k.lineTo(-u * .82, -u * 1.48); k.quadraticCurveTo(-u * .7, -u * 1.1, -u * .54, -u * .68); }
    k.closePath(); k.fill();
    if (pose) { k.strokeStyle = dk2; k.lineWidth = u * .03; k.lineCap = 'round'; k.beginPath(); for (let i = 0; i < 5; i++) { const f = i / 4; k.moveTo(-u * (.78 - f * .22), -u * (1.4 - f * .56)); k.lineTo(-u * (.8 - f * .22), -u * (1.3 - f * .58)); } k.stroke(); }       // shaggy throat
    if (bull && pose) {                                       // antlers: long beams swept back, tines reaching up
      for (const [o, c] of [[u * .07, '#57412c'], [0, '#7a5e40']]) {
        const bx = hx + u * .12 + o, by = hy - u * .09, ex = bx + u * .52, ey = by - u * .6, mx = bx + u * .02, my = by - u * .52;
        qc(k, c, u * .045, bx, by, mx, my, ex, ey); qc(k, c, u * .034, bx, by - u * .03, bx - u * .2, by - u * .1, bx - u * .27, by - u * .3); qc(k, c, u * .032, bx + u * .01, by - u * .12, bx - u * .14, by - u * .22, bx - u * .17, by - u * .42);
        for (const f of [.42, .64, .84]) { const q = 1 - f, px = q * q * bx + 2 * q * f * mx + f * f * ex, py = q * q * by + 2 * q * f * my + f * f * ey; qc(k, c, u * .03, px, py, px - u * .03, py - u * .12, px + u * .03, py - u * (.3 - f * .12)); if (!o) E(k, px + u * .03, py - u * (.3 - f * .12), u * .017, u * .017, '#eadfc6'); }
        if (!o) { E(k, ex, ey, u * .017, u * .017, '#eadfc6'); E(k, bx - u * .27, by - u * .3, u * .017, u * .017, '#eadfc6'); }
      }
    }
    const cs = Math.cos(rot), sn = Math.sin(rot);
    E(k, hx + cs * u * .08 - sn * u * .1, hy + sn * u * .08 - cs * u * .1 - u * .02, u * .032, u * .085, dk2, rot + .9); E(k, hx + cs * u * .13 - sn * u * .08, hy + sn * u * .13 - cs * u * .1, u * .034, u * .09, dk, rot + .5);         // ears
    E(k, hx, hy, u * .2, u * .1, dk, rot); E(k, hx - cs * u * .15, hy - sn * u * .15, u * .1, u * .068, dk, rot); E(k, hx - cs * u * .23, hy - sn * u * .23, u * .045, u * .05, '#241810', rot);
    E(k, hx - cs * u * .02 + sn * u * .03, hy - sn * u * .02 - cs * u * .03, u * .02, u * .02, '#0e0a08');
    k.restore();
  };
  A('elkherd', 420, 170, 5.2, 2.1, (k, w, h, r) => {
    const B = h * .97, tuft = x => { for (let i = 0; i < 6; i++) qc(k, i % 2 ? '#5a9648' : '#7aa850', 2, x + (r() - .5) * 26, B + 2, x + (r() - .5) * 30, B - 6, x + (r() - .5) * 36, B - 10 - r() * 8); };
    elkAt(k, w * .52, B - h * .05, h * .39, 1, true, false); elkAt(k, w * .82, B - h * .03, h * .36, 0, false, true);
    elkAt(k, w * .2, B, h * .39, 0, false, false); elkAt(k, w * .67, B, h * .37, 1, false, r() < .5); elkAt(k, w * .37, B - h * .015, h * .24, 1, false, true);
    for (const x of [.1, .26, .44, .58, .72, .9]) tuft(w * x);
  }, { n: 2, x: [6.4, 9.4], qw: 'Elk' });

  /* ---------- Dungeness crab ---------- */
  const crabAt = (k, cx, cy, u, ph) => {
    const leg = '#b8704c', legL = '#dca27a';
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) {
      const lift = ((i + (s > 0 ? 1 : 0)) % 2 ? ph : -ph) * u * .1, bx = cx + s * u * (.72 - i * .05), by = cy - u * .1 + i * u * .1, kx = cx + s * u * (1.22 + i * .09), ky = cy - u * .5 + i * u * .2 + lift, tx = cx + s * u * (1.74 - i * .13), ty = cy + u * .12 + i * u * .16 + lift * .5;
      ln(k, '#8c4e3a', u * .12, [bx, by + u * .03, kx, ky + u * .03, tx, ty]); ln(k, leg, u * .085, [bx, by, kx, ky, tx, ty]); ln(k, legL, u * .035, [bx + s * u * .1, by - u * .02, kx, ky - u * .02]); E(k, tx, ty, u * .035, u * .05, '#6a3a2a');
    }
    for (const s of [-1, 1]) {                                // claws folded in front, pale at the tips
      ln(k, '#a35c4c', u * .2, [cx + s * u * .66, cy + u * .2, cx + s * u * .74, cy + u * .52]); E(k, cx + s * u * .46, cy + u * .62, u * .34, u * .15, '#b06858', s * -.2); E(k, cx + s * u * .5, cy + u * .57, u * .2, u * .06, '#d2907a', s * -.2);
      k.fillStyle = '#f3e7d2'; k.beginPath(); k.moveTo(cx + s * u * .26, cy + u * .52); k.lineTo(cx + s * u * .03, cy + u * .6); k.lineTo(cx + s * u * .24, cy + u * .66); k.lineTo(cx + s * u * .06, cy + u * .72); k.lineTo(cx + s * u * .28, cy + u * .73); k.fill();
    }
    k.beginPath(); k.moveTo(cx - u, cy + u * .04); k.bezierCurveTo(cx - u * .86, cy - u * .44, cx - u * .4, cy - u * .6, cx, cy - u * .6); k.bezierCurveTo(cx + u * .4, cy - u * .6, cx + u * .86, cy - u * .44, cx + u, cy + u * .04);
    k.bezierCurveTo(cx + u * .62, cy + u * .36, cx + u * .3, cy + u * .43, cx, cy + u * .43); k.bezierCurveTo(cx - u * .3, cy + u * .43, cx - u * .62, cy + u * .36, cx - u, cy + u * .04); k.closePath(); k.fillStyle = '#7e4350'; k.fill();
    k.save(); k.clip(); E(k, cx - u * .2, cy - u * .26, u * .62, u * .26, '#a25d5a', -.12); E(k, cx - u * .34, cy - u * .36, u * .3, u * .1, '#c98a78', -.2); E(k, cx + u * .3, cy + u * .3, u * .7, u * .2, 'rgba(50,20,34,.4)');
    k.fillStyle = 'rgba(244,222,190,.5)'; for (let i = 0; i < 14; i++) k.fillRect(cx + Math.sin(i * 2.4) * u * .7, cy - u * .1 + Math.cos(i * 1.7) * u * .32, u * .05, u * .04);
    k.strokeStyle = '#ecd2a8'; k.lineWidth = u * .07; k.beginPath(); k.moveTo(cx - u, cy + u * .06); k.bezierCurveTo(cx - u * .62, cy + u * .38, cx - u * .3, cy + u * .45, cx, cy + u * .45); k.bezierCurveTo(cx + u * .3, cy + u * .45, cx + u * .62, cy + u * .38, cx + u, cy + u * .06); k.stroke(); k.restore();
    k.fillStyle = '#7e4350'; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x = cx + s * u * (.98 - i * .13), y = cy + u * (.06 + i * .085); k.beginPath(); k.moveTo(x, y - u * .07); k.lineTo(x + s * u * .11, y + u * .03); k.lineTo(x - s * u * .04, y + u * .06); k.fill(); }       // teeth along the front edge
    for (const s of [-1, 1]) { ln(k, '#8a4a50', u * .05, [cx + s * u * .17, cy + u * .4, cx + s * u * .19, cy + u * .52]); E(k, cx + s * u * .19, cy + u * .54, u * .05, u * .05, '#15100e'); }
  };
  A('crab', 120, 62, .46, .24, (k, w, h) => { E(k, w * .5, h * .8, w * .4, h * .12, 'rgba(60,45,25,.28)'); crabAt(k, w * .5, h * .46, w * .27, 0); }, { n: 1, x: [2.1, 3.1], flat: 1, qw: 'Crab' });

  /* ---------- oysters ---------- */
  const oyster = (k, x, y, s, rot, c0, c1) => {
    k.save(); k.translate(x, y); k.rotate(rot); E(k, s * .08, s * .16, s * .98, s * .5, 'rgba(30,30,26,.35)');
    k.beginPath(); k.moveTo(-s, 0); k.bezierCurveTo(-s * .62, -s * .48, s * .2, -s * .64, s * .68, -s * .44); k.quadraticCurveTo(s * .98, -s * .34, s * .86, -s * .14); k.quadraticCurveTo(s * 1.1, 0, s * .88, s * .15); k.quadraticCurveTo(s, s * .36, s * .66, s * .42); k.bezierCurveTo(s * .2, s * .6, -s * .6, s * .42, -s, 0); k.fillStyle = c0; k.fill();
    k.strokeStyle = c1; k.lineWidth = Math.max(1, s * .09); for (const q of [.5, .85, 1.18]) { k.beginPath(); k.ellipse(-s * .62, 0, s * q, s * q * .42, 0, -1.05, 1.05); k.stroke(); }
    E(k, -s * .2, -s * .2, s * .42, s * .1, 'rgba(255,255,250,.4)', -.15); k.restore();
  };
  const SHELL = [['#dcd8cb', '#a9a493'], ['#c4beae', '#8e8878'], ['#eeebe0', '#b9b3a2'], ['#a9a394', '#7a7466'], ['#cfc6c2', '#94868c']];
  A('oysterbed', 250, 84, 2.0, .67, (k, w, h, r) => {
    foam(k, w * .5, h * .87, w * .5, h * .12);
    k.beginPath(); k.moveTo(w * .03, h * .87); k.bezierCurveTo(w * .14, h * .52, w * .34, h * .4, w * .52, h * .42); k.bezierCurveTo(w * .76, h * .44, w * .9, h * .62, w * .97, h * .87); k.closePath(); k.fillStyle = '#5c5648'; k.fill();
    k.save(); k.clip(); E(k, w * .36, h * .5, w * .3, h * .1, '#7d7765', -.1); E(k, w * .7, h * .86, w * .4, h * .12, '#3f3d34');
    k.fillStyle = 'rgba(190,206,210,.3)'; k.fillRect(0, h * .76, w, h * .03); k.restore();
    for (let i = 0; i < 26; i++) {                           // shells lying on the mud
      const x = w * (.1 + r() * .8), d = Math.abs(x / w - .5), y = h * (.5 + d * d * 1.2 + r() * (.32 - d * .3)), c = SHELL[(r() * SHELL.length) | 0]; oyster(k, x, y, w * (.03 + r() * .018), r() * 6, c[0], c[1]);
    }
    for (const cxp of [.3, .58, .78]) {                      // clusters grown together, standing up out of the mud
      const bx = w * (cxp + (r() - .5) * .06), by = h * (.62 + r() * .1);
      for (let i = 0; i < 6; i++) { const a = -Math.PI * (.12 + i / 5 * .76) + (r() - .5) * .25, c = SHELL[(i + ((r() * 2) | 0)) % SHELL.length], s = w * (.036 + r() * .014); oyster(k, bx + Math.cos(a) * s * .7, by + Math.sin(a) * s * .75 - h * .04, s, a, c[0], c[1]); }
    }
    k.fillStyle = '#eceadd'; for (let i = 0; i < 14; i++) k.fillRect(w * (.12 + r() * .76), h * (.6 + r() * .24), 2, 2);                                       // barnacles
    k.lineCap = 'round'; for (let i = 0; i < 6; i++) { const x = w * (.14 + r() * .7), y = h * (.7 + r() * .12); qc(k, i % 2 ? '#4f8a48' : '#3a7440', 2.2, x, y, x + w * .03, y - h * .05, x + w * (.05 + r() * .04), y + h * .02); }
  }, { x: [2.2, 6.5], wat: 1, n: 3, qw: 'Oyster' });
  A('shellpile', 240, 110, 1.9, .87, (k, w, h, r) => {
    const B = h * .98; E(k, w * .5, B - h * .03, w * .48, h * .07, 'rgba(70,60,40,.22)');
    k.beginPath(); k.moveTo(w * .04, B); k.bezierCurveTo(w * .16, h * .5, w * .34, h * .2, w * .5, h * .2); k.bezierCurveTo(w * .68, h * .2, w * .86, h * .56, w * .96, B); k.closePath(); k.fillStyle = '#cfc9ba'; k.fill();
    k.save(); k.clip(); E(k, w * .34, h * .46, w * .26, h * .3, '#e9e5d9', -.4); E(k, w * .78, h * .8, w * .3, h * .36, '#a9a393', .3);
    const P = []; for (let i = 0; i < 74; i++) P.push([w * (.06 + r() * .88), h * (.22 + r() * .76), r(), r()]); P.sort((a, b) => a[1] - b[1]);
    for (const p of P) { const lit = p[0] < w * .48 && p[1] < h * .7, c = lit ? SHELL[p[2] < .6 ? 2 : 0] : SHELL[(p[2] * 5) | 0]; oyster(k, p[0], p[1], w * (.03 + p[3] * .016), p[2] * 6.3, c[0], c[1]); }
    k.restore();
    for (let i = 0; i < 7; i++) { const c = SHELL[i % 5]; oyster(k, w * (.05 + r() * .9), B - h * (.02 + r() * .05), w * .026, r() * 6, c[0], c[1]); }
  }, { x: [2.6, 6], qw: 'Oyster' });

  /* ---------- razor clams: shells and "shows" in the wet sand of the open ocean beach ---------- */
  const razorShell = (k, x, y, s, rot, inside) => {
    k.save(); k.translate(x, y); k.rotate(rot); E(k, s * .04, s * .1, s, s * .36, 'rgba(60,45,25,.3)');
    k.beginPath(); k.moveTo(-s, s * .02); k.bezierCurveTo(-s * .9, -s * .34, s * .7, -s * .4, s, -s * .04); k.bezierCurveTo(s * .9, s * .34, -s * .8, s * .36, -s, s * .02); k.fillStyle = inside ? '#f1ebe2' : '#8a7434'; k.fill(); k.save(); k.clip();
    if (inside) { E(k, 0, s * .06, s * .7, s * .16, '#d9cfe0'); E(k, -s * .2, -s * .1, s * .5, s * .08, '#fffdf8'); k.strokeStyle = '#8a7434'; k.lineWidth = s * .08; k.beginPath(); k.ellipse(0, 0, s * .98, s * .34, 0, 0, TAU); k.stroke(); }
    else { k.strokeStyle = 'rgba(70,52,18,.55)'; k.lineWidth = s * .05; for (const q of [.45, .7, .95, 1.2]) { k.beginPath(); k.ellipse(-s * .25, -s * .3, s * q, s * q * .5, 0, .2, 2.6); k.stroke(); } E(k, -s * .2, -s * .12, s * .6, s * .09, 'rgba(236,222,150,.6)', -.04); E(k, -s * .3, -s * .24, s * .2, s * .07, 'rgba(250,246,232,.7)'); }
    k.restore(); k.restore();
  };
  A('razor', 150, 50, .95, .32, (k, w, h, r) => {
    for (const [x, y, sc] of [[.16, .32, 1], [.84, .62, .8], [.56, .2, .7]]) { const X = w * (x + (r() - .5) * .05), Y = h * y, s = w * .045 * sc; E(k, X, Y, s * 1.5, s * .62, 'rgba(120,96,56,.45)'); E(k, X, Y - s * .08, s * 1.2, s * .46, 'rgba(240,226,186,.55)'); E(k, X, Y, s * .62, s * .26, 'rgba(60,44,22,.75)'); E(k, X - s * .1, Y + s * .04, s * .3, s * .1, 'rgba(20,14,8,.6)'); }        // shows: dimples where a clam has pulled down
    const a = (r() - .5) * .5; razorShell(k, w * .4, h * .64, w * .15, a, false); if (r() < .7) razorShell(k, w * .68, h * .36, w * .12, a + 2.6 + r() * .6, true); else razorShell(k, w * .7, h * .38, w * .11, a + 1.2, false);
  }, { n: 3, x: [2.25, 3.1], flat: 1, dec: 1, qw: 'Clam' });

  /* ---------- bull kelp and the wrack line ---------- */
  A('kelp', 230, 76, 1.6, .53, (k, w, h, r) => {
    const P = [w * .04, h * .7, w * .2, h * .2, w * .4, h * .98, w * .64, h * .52];
    k.lineCap = 'round'; k.strokeStyle = 'rgba(60,45,25,.3)'; k.lineWidth = h * .11; k.beginPath(); k.moveTo(P[0], P[1] + h * .07); k.bezierCurveTo(P[2], P[3] + h * .07, P[4], P[5] + h * .07, P[6], P[7] + h * .07); k.stroke();
    for (let i = 0; i < 9; i++) { const a = -.56 + i * .14 + (r() - .5) * .1, l = w * (.2 + r() * .08), ex = P[6] + w * .05 + Math.cos(a) * l, ey = P[7] + Math.sin(a) * l * .9, wv = (i % 2 ? 1 : -1) * h * .16; k.strokeStyle = ['#6a5a1e', '#84702a', '#544a1a', '#97803a'][i % 4]; k.lineWidth = h * (.045 + r() * .03); k.beginPath(); k.moveTo(P[6] + w * .04, P[7]); k.bezierCurveTo(P[6] + w * .12, P[7] + wv, ex - w * .08, ey - wv, ex, ey); k.stroke(); }       // blades
    for (let j = 0; j < 14; j++) { const t0 = j / 14, t1 = (j + 1.15) / 14, pt = t => { const u = 1 - t; return [u * u * u * P[0] + 3 * u * u * t * P[2] + 3 * u * t * t * P[4] + t * t * t * P[6], u * u * u * P[1] + 3 * u * u * t * P[3] + 3 * u * t * t * P[5] + t * t * t * P[7]]; }, a = pt(t0), b = pt(t1); ln(k, mixh('#4f4418', '#8f7526', t0), h * (.035 + t0 * .075), [a[0], a[1], b[0], b[1]]); }      // the stipe, thin at the holdfast and thick at the float
    for (let i = 0; i < 6; i++) { const a = Math.PI * (.6 + i * .16); ln(k, '#4f4418', h * .028, [P[0], P[1], P[0] + Math.cos(a) * w * .035, P[1] + Math.sin(a) * h * .14]); }
    E(k, P[6] + w * .02, P[7], w * .042, h * .13, '#9a7e28', -.3); E(k, P[6] + w * .012, P[7] - h * .04, w * .022, h * .05, '#d2b65a', -.3); E(k, P[6] + w * .005, P[7] - h * .06, w * .008, h * .02, 'rgba(255,250,220,.8)');
  }, { n: 2, x: [2.6, 3.05], flat: 1, dec: 1 });
  A('wrack', 260, 46, 1.6, .283, (k, w, h, r) => {
    k.lineCap = 'round';
    for (let i = 0; i < 46; i++) { const x = w * (.05 + r() * .9), y = h * (.5 + Math.sin(x / w * 7) * .14 + (r() - .5) * .3), l = w * (.03 + r() * .06), a = (r() - .5) * 1.1; k.strokeStyle = ['#2c3a26', '#3f4a2a', '#4a4420', '#1f2a20', '#5a5228'][i % 5]; k.lineWidth = 1.4 + r() * 1.8; k.beginPath(); k.moveTo(x, y); k.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l - h * .1, x + Math.cos(a) * l, y + Math.sin(a) * l * .6); k.stroke(); }
    for (let i = 0; i < 5; i++) { const x = w * (.1 + r() * .78), y = h * (.36 + r() * .34), l = w * (.05 + r() * .06), a = (r() - .5) * .7; ln(k, '#a39480', 3.4, [x, y, x + Math.cos(a) * l, y + Math.sin(a) * l]); ln(k, '#d6ccba', 1.2, [x, y - 1.2, x + Math.cos(a) * l, y + Math.sin(a) * l - 1.2]); }       // sticks
    for (let i = 0; i < 7; i++) E(k, w * (.08 + r() * .84), h * (.4 + r() * .4), w * .011, h * .05, ['#f4f0e6', '#e0d8c6', '#cdbfb0'][i % 3], r() * 3);
    for (let i = 0; i < 3; i++) { const x = w * (.2 + r() * .6), y = h * (.5 + r() * .2); E(k, x, y, w * .012, h * .1, '#8a7226', .4); }
  }, { n: 3, x: [2.6, 3.05], flat: 1, dec: 1 });

  /* ---------- birds on pilings ---------- */
  const pile = (k, w, h, r, x, pw, top) => {
    const B = h * .84; foam(k, x, B + h * .02, w * .44, h * .034);
    k.fillStyle = '#4a382c'; k.beginPath(); if (k.roundRect) k.roundRect(x - pw, top, pw * 2, B - top, pw * .3); else k.rect(x - pw, top, pw * 2, B - top); k.fill(); k.fillStyle = '#75604e'; k.fillRect(x - pw * .8, top + 2, pw * .5, B - top - 2);
    k.fillStyle = '#2c3a30'; k.fillRect(x - pw, B - h * .14, pw * 2, h * .14); k.fillStyle = '#c9c7b4'; for (let j = 0; j < 6; j++) k.fillRect(x - pw + r() * pw * 1.8, B - h * (.13 + r() * .04), 2, 2); E(k, x, top, pw, h * .016, '#857060');
    k.fillStyle = 'rgba(240,240,232,.7)'; k.fillRect(x - pw * .2, top + h * .004, pw * .3, h * .05); k.fillRect(x + pw * .3, top + h * .004, pw * .2, h * .03);
  };
  /* double-crested cormorant holding its wings out to dry */
  A('pilingCorm', 150, 250, .85, 1.42, (k, w, h, r) => {
    const x = w * .5, top = h * .42, u = w * .2, y = top; pile(k, w, h, r, x, w * .095, top);
    const blk = '#1b2124', sh = '#2f3c3e', li = '#48585a';
    k.fillStyle = blk; k.beginPath(); k.moveTo(x - u * .16, y - u * .5); k.lineTo(x + u * .34, y + u * .5); k.lineTo(x + u * .02, y + u * .42); k.closePath(); k.fill();                    // tail
    for (const s of [1, -1]) {                               // wings: arm out and a little up, long feathers hanging in a ragged row
      const c = s > 0 ? blk : sh; k.fillStyle = c; k.beginPath(); k.moveTo(x + s * u * .22, y - u * 1.72); k.quadraticCurveTo(x + s * u * .9, y - u * 2.2, x + s * u * 1.5, y - u * 1.82); k.lineTo(x + s * u * 1.74, y - u * 1.2);
      for (let i = 0; i < 6; i++) { const f = i / 5, px = x + s * u * (1.6 - f * 1.3), py = y - u * (.74 - f * .26); k.lineTo(px + s * u * .1, py - u * .18); k.lineTo(px, py); } k.lineTo(x + s * u * .2, y - u * .9); k.closePath(); k.fill();
      qc(k, s > 0 ? sh : li, u * .09, x + s * u * .26, y - u * 1.74, x + s * u * .9, y - u * 2.12, x + s * u * 1.46, y - u * 1.8);
      k.strokeStyle = s > 0 ? 'rgba(70,86,88,.55)' : 'rgba(110,130,130,.6)'; k.lineWidth = 1.2; k.beginPath(); for (let i = 0; i < 6; i++) { const f = i / 5, px = x + s * u * (1.5 - f * 1.2); k.moveTo(px, y - u * (1.72 + .2 * Math.sin(f * 3))); k.lineTo(px + s * u * .06, y - u * (.84 - f * .2)); } k.stroke();
    }
    E(k, x, y - u * 1.05, u * .36, u * .9, blk); E(k, x - u * .1, y - u * 1.2, u * .16, u * .6, sh);
    k.strokeStyle = blk; k.lineWidth = u * .3; k.lineCap = 'round'; k.beginPath(); k.moveTo(x, y - u * 1.8); k.bezierCurveTo(x + u * .12, y - u * 2.3, x - u * .26, y - u * 2.4, x - u * .2, y - u * 2.86); k.stroke();
    E(k, x - u * .26, y - u * 2.92, u * .22, u * .16, blk, -.2); E(k, x - u * .42, y - u * 2.86, u * .11, u * .08, '#e8a030');
    ln(k, '#b9a88a', u * .09, [x - u * .44, y - u * 2.94, x - u * .8, y - u * 3.0]); ln(k, '#6a5f50', u * .07, [x - u * .8, y - u * 3.0, x - u * .84, y - u * 2.9]);
    E(k, x - u * .3, y - u * 2.97, u * .035, u * .035, '#4fb8b0'); ln(k, '#15191b', u * .08, [x - u * .12, y - u * .12, x - u * .16, y, x + u * .1, y - u * .12, x + u * .12, y]);
  }, { n: 1, x: [2.4, 5.8], wat: 1 });
  /* brown pelican at rest, bill tucked down on its breast */
  A('pilingPelican', 130, 250, .74, 1.42, (k, w, h, r) => {
    const x = w * .54, top = h * .42, u = w * .25, y = top; pile(k, w, h, r, x, w * .11, top);
    ln(k, '#2a2622', u * .1, [x - u * .1, y - u * .2, x - u * .14, y, x + u * .2, y - u * .2, x + u * .22, y]);
    k.fillStyle = '#4a4238'; k.beginPath(); k.moveTo(x + u * .9, y - u * 1.0); k.lineTo(x + u * 1.5, y - u * .46); k.lineTo(x + u * .7, y - u * .5); k.fill();
    E(k, x + u * .14, y - u * .86, u * .95, u * .66, '#6f6a62', -.25); E(k, x + u * .3, y - u * .92, u * .78, u * .46, '#8d8880', -.3); E(k, x - u * .28, y - u * .62, u * .5, u * .34, '#4f463c', -.2);
    k.strokeStyle = 'rgba(226,224,214,.6)'; k.lineWidth = 1.3; k.beginPath(); for (let i = 0; i < 9; i++) { const px = x - u * .3 + i * u * .16, py = y - u * (1.2 - i * .04); k.moveTo(px, py); k.lineTo(px + u * .3, py + u * .5); } k.stroke();
    k.strokeStyle = '#5a3826'; k.lineWidth = u * .42; k.lineCap = 'round'; k.beginPath(); k.moveTo(x - u * .1, y - u * 1.2); k.bezierCurveTo(x + u * .4, y - u * 1.9, x + u * .1, y - u * 2.5, x - u * .26, y - u * 2.56); k.stroke();
    k.strokeStyle = '#efe7d2'; k.lineWidth = u * .2; k.beginPath(); k.moveTo(x - u * .3, y - u * 1.3); k.bezierCurveTo(x - u * .06, y - u * 1.8, x - u * .1, y - u * 2.3, x - u * .34, y - u * 2.5); k.stroke();
    E(k, x - u * .3, y - u * 2.56, u * .34, u * .28, '#f1ead6'); E(k, x - u * .2, y - u * 2.72, u * .26, u * .13, '#f0d98c', -.2);
    k.fillStyle = '#5a5046'; k.beginPath(); k.moveTo(x - u * .56, y - u * 2.62); k.lineTo(x - u * 1.12, y - u * .8); k.lineTo(x - u * .56, y - u * 1.2); k.lineTo(x - u * .3, y - u * 2.3); k.closePath(); k.fill();           // pouch
    k.fillStyle = '#a9a294'; k.beginPath(); k.moveTo(x - u * .6, y - u * 2.66); k.lineTo(x - u * 1.14, y - u * .78); k.lineTo(x - u * .98, y - u * .82); k.lineTo(x - u * .42, y - u * 2.6); k.closePath(); k.fill(); E(k, x - u * 1.08, y - u * .82, u * .07, u * .09, '#d9a23c');
    E(k, x - u * .36, y - u * 2.6, u * .05, u * .05, '#1a1612'); E(k, x - u * .37, y - u * 2.61, u * .018, u * .018, '#f6f2e6');
  }, { n: 1, x: [2.4, 5.8], wat: 1 });

  /* ---------- sandpipers ---------- */
  /* pose 0 standing, 1 probing the sand, 2 and 3 running */
  const peepAt = (k, x, y, s, pose, flip) => {
    k.save(); k.translate(x, y); if (flip) k.scale(-1, 1);
    const leg = '#1e1a16', lw = Math.max(1, s * .06);
    if (pose === 2) { ln(k, leg, lw, [-s * .02, -s * .34, -s * .3, -s * .04]); ln(k, leg, lw, [s * .08, -s * .34, s * .3, -s * .1, s * .42, -s * .02]); }
    else if (pose === 3) { ln(k, leg, lw, [-s * .02, -s * .34, s * .02, 0]); ln(k, leg, lw, [s * .08, -s * .34, -s * .06, -s * .16, -s * .22, -s * .14]); }
    else { ln(k, leg, lw, [-s * .02, -s * .34, -s * .04, 0]); ln(k, leg, lw, [s * .1, -s * .34, s * .12, 0]); }
    const tip = pose === 1 ? .3 : pose > 1 ? .08 : 0; k.rotate(-tip);
    E(k, s * .04, -s * .52, s * .4, s * .23, '#8f7c66', -.12); E(k, s * .0, -s * .44, s * .34, s * .15, '#f6f3ea', -.1); E(k, s * .16, -s * .62, s * .28, s * .1, '#6e5e4c', -.2);
    k.fillStyle = '#4a4036'; k.beginPath(); k.moveTo(s * .3, -s * .64); k.lineTo(s * .62, -s * .58); k.lineTo(s * .3, -s * .5); k.fill();
    E(k, -s * .32, -s * .72, s * .17, s * .16, '#96836c'); E(k, -s * .36, -s * .68, s * .09, s * .07, '#f6f3ea');
    ln(k, '#1a1612', Math.max(1, s * .055), [-s * .46, -s * .72, -s * .74, -s * .66, -s * .84, -s * .6]); E(k, -s * .36, -s * .76, s * .03, s * .03, '#0e0c0a');
    k.restore();
  };
  A('peeps', 190, 44, 1.1, .255, (k, w, h, r) => {
    const B = h * .95; for (const [x, p, f, s] of [[.13, 1, 0, .8], [.33, 0, 0, .76], [.5, 1, 1, .8], [.7, 1, 0, .74], [.88, 0, 1, .78]]) { E(k, w * x, B, w * .045, h * .035, 'rgba(60,45,25,.25)'); peepAt(k, w * x, B - h * (r() * .08), h * .86 * s, p, f); }
  }, { n: 2, x: [2.5, 3.05], flat: 1 });

  /* ---------- a mud bar at low water: the tide flats of the bay ---------- */
  const mudbar = extra => (k, w, h, r) => {
    foam(k, w * .5, h * .8, w * .5, h * .19); E(k, w * .5, h * .74, w * .46, h * .17, '#5f5a4c'); E(k, w * .5, h * .7, w * .42, h * .14, '#857d68'); E(k, w * .42, h * .665, w * .28, h * .075, '#9c937a');
    E(k, w * .6, h * .7, w * .2, h * .035, 'rgba(196,214,222,.4)'); E(k, w * .32, h * .74, w * .1, h * .022, 'rgba(196,214,222,.35)');                               // wet shine and a tide pool
    k.strokeStyle = 'rgba(60,54,40,.4)'; k.lineWidth = 1.5; for (let i = 0; i < 4; i++) { k.beginPath(); k.moveTo(w * (.22 + i * .04), h * (.67 + i * .035)); k.quadraticCurveTo(w * .5, h * (.63 + i * .04), w * (.8 - i * .03), h * (.69 + i * .03)); k.stroke(); }
    k.lineCap = 'round'; for (let i = 0; i < 9; i++) { const x = w * (.16 + r() * .66), y = h * (.62 + r() * .16); qc(k, i % 2 ? '#3f7a44' : '#56924e', 2.4, x, y, x + w * .03, y - h * .06, x + w * (.05 + r() * .05), y + h * .01); }      // eelgrass laid flat by the ebb
    for (let i = 0; i < 5; i++) { const c = SHELL[i % 5]; oyster(k, w * (.72 + r() * .14), h * (.66 + r() * .1), w * .017, r() * 6, c[0], c[1]); }
    if (extra === 'crab') crabAt(k, w * .36, h * .6, w * .04, 0);
    if (extra === 'peeps') for (const [x, y, p, f] of [[.26, .66, 1, 0], [.36, .72, 0, 1], [.47, .65, 1, 0], [.56, .73, 1, 1], [.66, .66, 0, 0]]) { E(k, w * x, h * y, w * .016, h * .014, 'rgba(30,26,18,.3)'); peepAt(k, w * x, h * y, h * .3, p, f); }
  };
  A('mudbar', 300, 70, 2.9, .68, mudbar('crab'), { x: [3.3, 7], wat: 1, flat: 1, n: 2, qw: 'Crab' });
  A('mudbarPeeps', 300, 70, 2.9, .68, mudbar('peeps'), { x: [3.3, 7], wat: 1, flat: 1, n: 1 });

  /* ---------- sea stars on a wet rock (rock jetties and pilings are where they live on this sandy coast) ---------- */
  const star = (k, x, y, s, rot, c, c2) => { k.save(); k.translate(x, y); k.rotate(rot); k.fillStyle = c; k.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - Math.PI / 2, d = i % 2 ? s * .4 : s; k.lineTo(Math.cos(a) * d, Math.sin(a) * d * .82); } k.closePath(); k.fill(); k.fillStyle = c2; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU - Math.PI / 2; for (const q of [.3, .55, .78]) k.fillRect(Math.cos(a) * s * q - .8, Math.sin(a) * s * q * .82 - .8, 1.6, 1.6); } k.restore(); };
  A('wrockStar', 150, 104, 1.0, .7, (k, w, h, r) => {
    const B = h * .88; foam(k, w * .5, B, w * .5, h * .1);
    k.beginPath(); k.moveTo(w * .05, B); k.bezierCurveTo(w * .02, h * .4, w * .28, h * .03, w * .54, h * .07); k.bezierCurveTo(w * .86, h * .12, w * .99, h * .6, w * .95, B); k.closePath(); k.fillStyle = '#6f757c'; k.fill();
    k.save(); k.clip(); E(k, w * .34, h * .3, w * .3, h * .24, '#99a0a8', -.3); E(k, w * .78, h * .8, w * .4, h * .3, '#545a61'); k.fillStyle = '#3d4a38'; k.fillRect(0, h * .68, w, h);
    k.fillStyle = '#26303a'; for (let i = 0; i < 26; i++) E(k, w * r(), h * (.58 + r() * .1), w * .022, h * .018, '#232c36', r() * 3);                                          // mussels
    k.fillStyle = '#d8d8cc'; for (let i = 0; i < 18; i++) k.fillRect(r() * w, h * (.44 + r() * .14), 3, 2); k.restore();
    star(k, w * .34, h * .7, w * .1, .3, '#7a4a9a', '#c9a8e0'); star(k, w * .62, h * .74, w * .085, 1.1, '#d9742c', '#f6d0a0'); if (r() < .6) star(k, w * .8, h * .68, w * .07, 2, '#7a4a9a', '#c9a8e0');
    for (const x of [.16, .48]) { E(k, w * x, h * .8, w * .045, h * .035, '#4f9a78'); E(k, w * x, h * .795, w * .02, h * .014, '#2a5a48'); }                                     // green anemones at the waterline
  }, { x: [2.4, 6], wat: 1, n: 2 });

  /* small moving pictures (see coastSetup) */
  COAST.art = {
    peep0: [44, 38, .2, .17, (k, w, h) => peepAt(k, w * .56, h * .96, h * .95, 1)], peep2: [44, 38, .2, .17, (k, w, h) => peepAt(k, w * .56, h * .96, h * .95, 2)], peep3: [44, 38, .2, .17, (k, w, h) => peepAt(k, w * .56, h * .96, h * .95, 3)],
    crabA: [120, 62, .42, .22, (k, w, h) => crabAt(k, w * .5, h * .46, w * .27, 1)], crabB: [120, 62, .42, .22, (k, w, h) => crabAt(k, w * .5, h * .46, w * .27, -1)]
  };

  /* ---------- where each thing lives. Added to the trails' own scenery lists (world.js LOOK) without touching what is there. ---------- */
  const add = (ti, list) => { const lk = LOOK[ti]; if (lk && lk.tab) for (const e of list) if (!lk.tab.some(t => t[0] === e[0])) lk.tab.push(e); };
  const swap = (ti, from, to, wt) => { const lk = LOOK[ti]; if (lk && lk.tab) for (const t of lk.tab) if (t[0] === from) { t[0] = to; if (wt) t[1] = wt; } };
  const cut = (ti, name, wt) => { const lk = LOOK[ti]; if (lk && lk.tab) for (const t of lk.tab) if (t[0] === name) t[1] = wt; };
  /* the bay */
  add(0, [['oysterbed', .7], ['mudbar', .6], ['pilingCorm', .45], ['wrockStar', .25]]);
  add(1, [['mudbar', 1.6], ['mudbarPeeps', 1.3], ['oysterbed', .9]]); cut(1, 'sandbar', 2);
  add(3, [['mudbarPeeps', .8], ['mudbar', .7]]);
  add(4, [['oysterbed', 3.4], ['mudbar', .7], ['pilingCorm', .3]]); cut(4, 'shellbar', 3.2);
  add(21, [['pilingCorm', .8], ['pilingPelican', .7], ['wrockStar', .35]]);
  swap(23, 'pine', 'shorepine'); swap(23, 'spruce', 'sitka'); add(23, [['dunegrass', 1.6, 3.7, 7]]);
  /* sand spits inside the bay mouth */
  swap(2, 'pine', 'shorepine'); add(2, [['dunegrass', 2.2], ['wrack', .9, 2.6, 3.05, -1], ['peeps', .7, 2.5, 3.05, -1], ['crab', .45, 2.2, 3, -1]]);
  add(5, [['dunegrass', 2.6], ['wrack', .9, 2.6, 3.05, -1], ['peeps', .8, 2.5, 3.05, -1], ['crab', .35, 2.2, 3, -1], ['shorepine', .5, 4.2, 7, 1]]); cut(5, 'beachgrass', 4.5);
  add(6, [['wrack', 1.2, 2.6, 3.3], ['dunegrass', .8, 2.1, 3.2]]);
  /* the open ocean beach */
  add(7, [['dunegrass', 2.2], ['wrack', 1.3, 2.6, 3.05, -1], ['kelp', 1, 2.6, 3.05, -1], ['razor', 1.3, 2.25, 3.1, -1], ['shorepine', .9, 3.8, 7, 1]]);
  swap(8, 'spruce', 'sitka'); add(8, [['wrack', 1.2, 2.6, 3.05, -1], ['kelp', 1, 2.6, 3.05, -1], ['razor', 1.3, 2.25, 3.1, -1]]);
  /* coast forest: Sitka spruce is the tree of the fog belt; shore pine on the sandy ridge near the ocean */
  swap(9, 'spruce', 'sitka'); swap(11, 'pine', 'shorepine', 1.6); cut(11, 'spruce', 2.4); add(11, [['sitka', 2]]);
  add(14, [['sitka', 1.4]]); add(18, [['sitka', 1.4]]); cut(18, 'spruce', 2);
  /* uplands and open ground: elk far back */
  for (const [ti, wt] of [[12, .45], [22, .3], [26, .4], [27, .3], [29, .4]]) add(ti, [['elkherd', wt, 6.4, 9.4]]);
})();

/* moving life: sandpiper flocks, sandpipers chasing the waves, a crab crossing the wet sand, a gray whale far out */
const COASTLIFE = {
  0: { list: ['flock'], gap: 60 }, 1: { list: ['flock'], gap: 34 }, 3: { list: ['flock'], gap: 40 }, 4: { list: ['flock'], gap: 60 }, 23: { list: ['flock'], gap: 60 },
  2: { list: ['run', 'crab', 'flock'], gap: 26 }, 5: { list: ['run', 'flock', 'crab'], gap: 26 }, 6: { list: ['run'], gap: 44 },
  7: { list: ['run', 'flock'], gap: 30, whale: 1 }, 8: { list: ['run'], gap: 36, whale: 1 }
};
function coastSetup(th) {
  const C = COAST; C.th = th; C.def = COASTLIFE[th.ti] || null; C.sp = {}; C.i = 0; C.next = 5; C.last = 0; C.wo = null; if (!C.def) return;
  const T = th.sky.tint, q = clamp(th.q || 1, 1, 1.5), r = rng(th.seed + 77);
  for (const n in C.art) { const a = C.art[n]; if (n[0] === 'p' ? C.def.list.indexOf('run') < 0 : C.def.list.indexOf('crab') < 0) continue;
    for (const f of [0, 1]) C.sp[n + (f ? 'f' : '')] = sprite(Math.round(a[0] * q), Math.round(a[1] * q), a[2], a[3], (k, w, h) => { if (f) { k.translate(w, 0); k.scale(-1, 1); } k.scale(q, q); a[4](k, a[0], a[1], r); k.setTransform(1, 0, 0, 1, 0, 0); }, [T[0], T[1] * .8]); }
  if (C.def.whale) C.wo = { k: 'deco', t: 'whale', x: 0, z: ZFAR + 4, grey: mixh('#39434c', th.sky.fog, .28), wht: th.sky.stars || (th.sky.sun && th.sky.sun[1] > .8) ? mixh('#ffffff', th.sky.fog, .45) : '#ffffff', draw: drawWhale };
}
/* is this word being asked for right now? (things to find, or one of the signs at the gate) */
function coastAsked(m) {
  const R = G.run; if (!R) return false;
  if (R.state === 'gather') { for (const o of G.objs) if (o.k === 'find' && o.w && o.w.meaning === m) return true; if (R.mo && R.mo.ws) for (const w of R.mo.ws) if (w.meaning === m) return true; }
  const q = R.gate && R.gate.q; if (q && q.opts) for (const w of q.opts) if (w && w.meaning === m) return true;
  return false;
}
function coastStep() {
  const C = COAST, th = G.th; if (!th || C.th !== th) return;
  const R = G.run;
  if (R && R.state === 'gather') { for (const o of G.objs) if (o.k === 'sc' && o.sp && o.sp.def && o.sp.def.qw && !o.qc) { o.qc = 1; if (coastAsked(o.sp.def.qw)) o.dead = true; } }      // a picture of a word that is being looked for steps aside
  if (!C.def || G.reduce) return;
  if (C.wo && G.objs.indexOf(C.wo) < 0) { C.wo.z = ZFAR + 4; G.objs.push(C.wo); }
  const d = G.dist; if (d < C.last - 1) { C.i = 0; C.next = 5; } C.last = d; if (d < C.next) return;
  const def = C.def, kind = def.list[C.i % def.list.length], sk = th.sky; C.i++; C.next = d + def.gap * (.8 + Math.random() * .4);
  if (kind === 'flock') {
    if (sk.rain === 2) return; const n = FX.lite ? 22 : 44, B = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, rr = Math.sqrt(Math.random()); B[i * 3] = Math.cos(a) * rr; B[i * 3 + 1] = Math.sin(a) * rr; B[i * 3 + 2] = Math.random(); }
    const x = th.mode === 'beach' ? th.seaX - 1.6 - Math.random() * 2 : (Math.random() < .5 ? -1 : 1) * (3.6 + Math.random() * 2.4);
    G.objs.push({ k: 'deco', t: 'flock', x, z: ZFAR - 1, B, n, ph: Math.random() * 6, hgt: .6 + Math.random() * .5, draw: drawFlock });
  } else if (kind === 'run') {
    if (th.mode !== 'beach' || !C.sp.peep0) return; const n = FX.lite ? 3 : 4 + ((Math.random() * 3) | 0), B = []; for (let i = 0; i < n; i++) B.push([Math.random() * 1.8 - .9, Math.random() * .22, Math.random() * 6]);
    G.objs.push({ k: 'deco', t: 'run', x: th.seaX, z: ZFAR - 1, B, draw: drawRunners });
  } else if (kind === 'crab') {
    if (th.mode !== 'beach' || !C.sp.crabA || coastAsked('Crab')) return;
    G.objs.push({ k: 'deco', t: 'crab', x: -(th.seaIn - .25 - Math.random() * .5), z: ZFAR - 1, ph: Math.random() * 6, draw: drawCrab });
  }
}
/* a flock of small sandpipers turning together: dark backs, then a flash of white bellies */
function drawFlock(o) {
  const z = o.z; if (z < 6) { o.dead = true; return; }
  const t = G.paused ? o.ph : G.t, s = S(z), al = clamp((ZFAR - z) / 3, 0, 1) * clamp((z - 6) / 3, 0, 1), w0 = t * .5 + o.ph, sw = Math.sin(w0), cw = Math.cos(w0);
  const cx = PX(o.x + sw * 1.7, z), cy = PY(z) - s * (o.hgt + .3 * Math.sin(w0 * 2 + 1)), B = o.B, n = o.n, bw = clamp(s * .12, 2.4, 7), st = 1.15 + .5 * Math.abs(cw);
  if (cx < -s * 3 || cx > G.W + s * 3) return;
  for (let pass = 0; pass < 2; pass++) {
    ctx.fillStyle = pass ? '#857b6e' : '#554b40'; ctx.globalAlpha = al * .85; ctx.beginPath();      /* small brown birds turning together: a soft change of tone, no white flash */
    for (let i = 0; i < n; i++) {
      const ox = B[i * 3], oy = B[i * 3 + 1], p = B[i * 3 + 2], v = Math.sin(w0 * 2 + ox * 1.1 + p * .5); if ((v > 0) !== !!pass) continue;
      const av = Math.abs(v), x = cx + s * (ox * st + .07 * Math.sin(t * 2.6 + p * 40)), y = cy + s * (oy * .34 + ox * cw * .16 + .03 * Math.sin(t * 3.4 + p * 30)), fl = .55 + .45 * Math.sin(t * 11 + p * 50), hh = Math.max(1.2, bw * (.3 + .2 * av)) * fl;
      ctx.moveTo(x - bw / 2, y - hh); ctx.quadraticCurveTo(x - bw * .2, y - hh * .2, x, y); ctx.quadraticCurveTo(x + bw * .2, y - hh * .2, x + bw / 2, y - hh); ctx.quadraticCurveTo(x + bw * .2, y + hh * .25, x, y + bw * .16); ctx.quadraticCurveTo(x - bw * .2, y + hh * .25, x - bw / 2, y - hh);
    }
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
/* sandpipers at the edge of the surf: they follow each wave down the sand and run back before the next */
function drawRunners(o) {
  const C = COAST, th = G.th, sk = th.sky, z0 = o.z; if (z0 < 2.2) { o.dead = true; return; }
  const t = G.t, rough = sk.rain === 2 ? 2 : sk.wind > .9 ? 1 : 0, amp = .22 + rough * .2, om = .6 + rough * .25, al = clamp((ZFAR - z0) / 3, 0, 1);
  ctx.globalAlpha = al;
  for (const b of o.B) {
    const z = z0 + b[0]; if (z < 1.6) continue; const tt = t - .25 - b[2] * .06, e = th.seaX - amp * Math.sin(tt * om), ve = -amp * om * Math.cos(tt * om), x = e + .2 + b[1] + .03 * Math.sin(t * 1.3 + b[2] * 5);
    const fast2 = Math.abs(ve) > .09, im = C.sp[(fast2 ? (Math.sin(t * 26 + b[2] * 9) > 0 ? 'peep2' : 'peep3') : 'peep0') + ((fast2 ? ve > 0 : b[2] > 3) ? 'f' : '')], s = S(z), w = im.ww * s, h = im.wh * s, X = PX(x, z), Y = PY(z);
    if (!fast2 && Math.sin(t * 5 + b[2] * 7) > .3) ctx.drawImage(im.cv, X - w / 2, Y - h * .9, w, h); else ctx.drawImage(im.cv, X - w / 2, Y - h * .97, w, h);
  }
  ctx.globalAlpha = 1;
}
/* a Dungeness crab going sideways down to the water, in short runs */
function drawCrab(o) {
  const C = COAST, z = o.z, s = S(z), t = G.t, u = t * .45 + o.ph, k = Math.floor(u), f = u - k, go = clamp(f * 2.2, 0, 1), dir = hash(k + o.ph) > .5 ? 1 : -1;
  if (!o.x0) { o.x0 = o.x; o.k0 = k; } if (k !== o.k0) { o.x0 = clamp(o.x0 + o.dd * .34, -(G.th.seaIn + .1), -(G.th.pathW + .5)); o.k0 = k; } o.dd = dir;
  const x = o.x0 + dir * .34 * go * (2 - go), mv = go < 1, im = C.sp[mv && Math.sin(t * 22) > 0 ? 'crabB' : 'crabA'], w = im.ww * s, h = im.wh * s;
  ctx.globalAlpha = clamp((ZFAR - z) / 3, 0, 1) * .25; E(ctx, PX(x, z), PY(z), w * .4, h * .12, '#3c2d19'); ctx.globalAlpha = clamp((ZFAR - z) / 3, 0, 1);
  ctx.drawImage(im.cv, PX(x, z) - w / 2, PY(z) - h * .86, w, h); ctx.globalAlpha = 1;
}
/* a gray whale far out beyond the surf: a low bushy blow, a mottled back rolling over, now and then its flukes. Tiny, on the horizon, never near the lanes. */
function drawWhale(o) {
  o.z = ZFAR + 4; const th = G.th, sk = th.sky; if (G.reduce || G.paused || sk.mist || coastAsked('Whale') || (G.run && G.run.state === 'gather')) return;
  const t = G.t, P = 34, cyc = Math.floor(t / P), ph = t - cyc * P, hs = hash(cyc * 3.1 + th.ti); if (ph > 13 || hs < .12) return;
  const W = G.W, hy = G.hy, top = RD.on ? RD.top : hy, y = lerp(hy * .945, top, .5 + hash(cyc + 5) * .35) + (RD.ay || 0), L = clamp(W * .03, 9, 22), dir = hs > .56 ? 1 : -1;
  const x = W * (.07 + frac(hs * 7.3) * .3) + (RD.ax || 0) * .6 + dir * ph * L * .12, grey = o.grey, wht = o.wht;
  for (const t0 of [0, 4.2, 8.2]) {                           // three breaths, then it sounds
    const q = ph - t0; if (q < 0 || q > 3.4) continue;
    if (q < 2.6) { const a = Math.sin(clamp(q / 2.6, 0, 1) * Math.PI), up = L * (.55 + .7 * clamp(q / .7, 0, 1)); ctx.globalAlpha = a * .8; ctx.drawImage(G.puff, x - dir * L * .25 - L * .42 - q * L * .1, y - up - L * .1, L * .84, up + L * .2); ctx.globalAlpha = a * .5; ctx.drawImage(G.puff, x - dir * L * .25 - L * .3 - q * L * .22, y - up * 1.15, L * .7, up * .7); }
    if (q > .3) { const r2 = clamp((q - .3) / 3.1, 0, 1), rise = Math.sin(r2 * Math.PI); ctx.globalAlpha = Math.min(1, rise * 2.4); ctx.fillStyle = grey; ctx.beginPath(); ctx.ellipse(x + dir * r2 * L * .5, y, L * (.75 + .25 * rise), L * .2 * rise + .6, 0, Math.PI, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(232,236,236,.5)'; ctx.fillRect(x + dir * r2 * L * .5 - L * .3, y - L * .13 * rise, L * .1, 1); ctx.fillRect(x + dir * r2 * L * .5 + L * .16, y - L * .1 * rise, L * .08, 1);
      ctx.globalAlpha = Math.min(1, rise * 2) * .6; ctx.fillStyle = wht; ctx.fillRect(x + dir * r2 * L * .5 - L * .9, y, L * 1.8, 1.2); }
  }
  const q = ph - 10.6; if (q > 0 && q < 2.4 && hs > .4) {     // flukes
    const r2 = q / 2.4, up = Math.sin(r2 * Math.PI) * L * .62, fx = x + dir * L * .9; ctx.globalAlpha = Math.min(1, Math.sin(r2 * Math.PI) * 3); ctx.fillStyle = grey; ctx.save(); ctx.beginPath(); ctx.rect(fx - L, y - L, L * 2, L); ctx.clip();
    ctx.beginPath(); ctx.moveTo(fx - L * .09, y + L * .5 - up); ctx.lineTo(fx - L * .07, y + L * .1 - up); ctx.quadraticCurveTo(fx - L * .3, y - L * .12 - up, fx - L * .52, y - L * .02 - up); ctx.quadraticCurveTo(fx - L * .2, y - L * .02 - up, fx, y + L * .06 - up); ctx.quadraticCurveTo(fx + L * .2, y - L * .02 - up, fx + L * .52, y - L * .02 - up); ctx.quadraticCurveTo(fx + L * .3, y - L * .12 - up, fx + L * .07, y + L * .1 - up); ctx.lineTo(fx + L * .09, y + L * .5 - up); ctx.fill(); ctx.restore();
    ctx.globalAlpha *= .6; ctx.fillStyle = wht; ctx.fillRect(fx - L * .5, y, L, 1.2);
  }
  ctx.globalAlpha = 1;
}
{ const st0 = setTheme; setTheme = function (ti) { st0(ti); coastSetup(G.th); }; const sw0 = stepWorld; stepWorld = function (dt) { sw0(dt); coastStep(); }; }

