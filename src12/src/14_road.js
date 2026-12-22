/* ===== Language Quest — the land road: walking trails that bend, climb and fall =====
   Each land trail has its own authored profile (PROF): a short table of headings and grades along the trail, with banks or drops
   beside the path. world.js projects everything through it (PX / PY), so signs, sparks, scenery and taps all follow the road.
   The near field is straightened and levelled whenever signs, picture rows, things to find or the camp are coming (RD.F),
   so questions always sit level and side by side; bends and hills live beyond them and in the stretches between.
   Flat places (the spits, the reservation flats, the old road) have bends only. No words are written here. */

/* [distance along the trail (lane-lengths), heading, grade, bank on the left, bank on the right]
   heading: sideways drift per lane travelled (+ right). grade: rise per lane (+ up). bank: height of the ground beside the path (+ a bank or dune, - a drop). */
const PROF = {
  /* beach: flat, following a curving shore; low dunes on the land side */
  2: [[0], [10], [26, .22, 0, 0, .3], [42, .24, 0, 0, .4], [58, -.05, 0, 0, .2], [74, -.24, 0, 0, .35], [90, -.2, 0, 0, .3], [106, .1, 0, 0, .2], [120]],
  5: [[0], [10], [28, -.2, 0, 0, .5], [46, -.24, 0, 0, .7], [62, 0, 0, 0, .4], [78, .22, 0, 0, .6], [96, .16, 0, 0, .7], [112, -.06, 0, 0, .4], [126]],
  6: [[0], [12], [30, .1], [50, -.1], [70, .08], [90, -.06], [110]],
  7: [[0], [10], [26, .24, 0, 0, .6], [44, .26, 0, 0, .8], [60, .05, 0, 0, .5], [76, -.2, 0, 0, .7], [94, -.24, 0, 0, .8], [110, -.05, 0, 0, .5], [124]],
  8: [[0], [10], [28, -.15], [46, -.12], [62, .14], [80, .16], [98, -.08], [114]],
  /* forest */
  11: [[0], [8, 0, .04], [20, .26, .12, .5, -.3], [32, .1, .14, .4, 0], [44, -.22, 0, -.3, .5], [56, -.26, -.12, 0, .4], [68, 0, -.06], [80, .24, .1, .5, 0], [92, .2, .16, .6, -.3], [104, -.1, 0, 0, .3], [116, -.2, -.1, -.3, .3], [130]],
  14: [[0], [8], [20, -.24, 0, -.5, .3], [34, -.1, -.08, -.6, .4], [46, .2, 0, -.3, .5], [60, .26, .06, 0, .5], [72, 0, 0, -.5, 0], [84, -.2, -.06, -.6, .3], [98, -.05, .06, -.3, .4], [112, .2, 0, 0, .3], [130]],
  15: [[0], [8], [20, .26, -.1, .4, .3], [32, .2, -.22, .7, .6], [42, -.1, -.08, .5, .5], [52, -.26, .2, .6, .5], [64, -.15, .24, .4, .3], [76, .1, .06], [88, .26, -.06, .3, -.3], [100, .1, -.18, .5, .5], [110, -.15, 0, .4, .4], [122, -.22, .18, .4, .2], [140]],
  17: [[0], [8], [22, .3, .03, .2, 0], [36, .05, .06, 0, .2], [50, -.3, 0, -.2, .2], [64, -.1, -.06], [78, .24, -.03, .2, -.2], [92, .28, .04], [106, -.2, .05, 0, .2], [118, -.1], [130]],
  18: [[0], [8], [20, .22, 0, .3, -.5], [34, .25, .05, .4, -.6], [46, 0, 0, .2, -.4], [60, -.24, -.05, .3, -.6], [74, -.1, 0, 0, -.5], [88, .2, .05, .4, -.4], [102, .05, 0, .2, -.6], [116, -.15, 0, .3, -.3], [130]],
  /* the reservation flats and the old road: bends only */
  19: [[0], [10], [26, .2], [42, .05], [58, -.2], [74, -.05], [90, .18], [106, -.1], [120]],
  20: [[0], [12], [34, .16], [56, .18], [78, -.14], [100, -.16], [122, .08], [140]],
  22: [[0], [10], [24, -.22], [40, -.05], [54, .22], [70, .1], [84, -.16], [100, .14], [120]],
  24: [[0], [10], [24, .24], [38, .2], [52, -.2], [66, -.24], [80, .1], [96, .2], [110, -.1], [124]],
  25: [[0], [10], [28, -.18], [44, .06], [60, .2], [78, .04], [94, -.2], [112, -.04], [126]],
  /* hills */
  12: [[0], [8, 0, .08], [20, .15, .24, .6, 0], [32, .2, -.05, .3, -.4], [44, 0, -.2, 0, -.5], [56, -.2, .1, -.4, .5], [68, -.22, .26, -.3, .8], [80, -.05, 0, 0, .3], [90, .12, -.2, .4, -.4], [102, .22, .05, .7, -.3], [114, .1, .24, .6, 0], [126, 0, -.1], [140]],
  26: [[0], [8, 0, .06], [20, .3, .2, .8, -.6], [34, .3, .24, .8, -.6], [46, -.3, .2, -.6, .9], [60, -.3, .24, -.6, .9], [72, .28, .2, .8, -.6], [84, .1, .1, .3, -.3], [92, 0, -.16, 0, -.4], [102, -.1, -.1], [110, -.25, .16, -.5, .8], [124, .2, .24, .8, -.5], [138, .1, .14, .3, 0], [150]],
  27: [[0], [8, 0, .1], [22, -.22, .22, -.4, .7], [36, -.1, .12, 0, .5], [48, .2, .24, .7, -.4], [62, .25, .1, .5, -.5], [74, 0, -.12], [86, -.2, .14, -.3, .6], [100, -.25, .26, -.4, .8], [114, 0, .16, .3, .3], [128, .18, .05, .5, -.3], [140, .05, -.08], [150]],
  28: [[0], [10, 0, .1], [26, .24, .2, 0, -.5], [44, .26, .22, 0, -.6], [60, 0, .12, 0, .4], [76, -.24, .2, 0, .8], [92, -.2, .06, 0, .5], [104, 0, -.1], [118, .2, .16, 0, -.4], [134, .1, .22, 0, .3], [148, 0, .08], [160]],
  29: [[0], [8, 0, .12], [22, .2, .22, .6, -.5], [36, .1, .05, .2, -.5], [46, -.1, -.14, 0, -.4], [58, -.24, .04, -.5, .4], [72, -.1, .2, -.3, .7], [86, .12, .08, .3, 0], [98, .22, -.12, .3, -.5], [112, .05, .12, .4, -.3], [126, -.12, .2, -.3, .5], [140, 0, .04], [150]]
};
const NS = 56, ZNEAR = 1.3, ZSE = 27;                      // ground slices: even steps down the screen, out to where the far trees and haze take over
const smooth = u => u * u * (3 - 2 * u);

/* ---------- a trail's profile, sampled every half lane ---------- */
function roadSetup(th) {
  const R = RD; R.on = th.water ? 0 : 1; R.hill = 0; R.X.fill(0); R.Y.fill(0); R.dx = R.dy = 0; R.F = ZP + .4; R.cb = 0;
  if (!R.on) return;
  const P = PROF[th.ti] || [[0], [40]], len = P[P.length - 1][0], N = R.pn = len * 2, A = [0, 1, 2, 3].map(() => new Float32Array(N + 1));
  for (let i = 0, s = 0; i <= N; i++) {
    const d = (i % N) / 2; while (s < P.length - 2 && d >= P[s + 1][0]) s++; if (i === N) s = 0;
    const a = P[s], b = P[s + 1], u = smooth(clamp((d - a[0]) / (b[0] - a[0]), 0, 1));
    for (let j = 0; j < 4; j++) A[j][i] = lerp(a[j + 1] || 0, b[j + 1] || 0, u);
  }
  R.pth = A[0]; R.pgr = A[1]; R.pbl = A[2]; R.pbr = A[3];
  R.hilly = P.some(p => p[2]); R.banky = P.some(p => p[3] || p[4]);
  R.bx = th.mode === 'beach' ? 2.4 : th.pathW + .2;        // where the bank or drop beside the path begins
  R.campG = th.mode === 'hill' ? -.26 : 0;                 // the camp on a hill trail sits on a hilltop: the ground falls away beyond it
  if (!R.wb) { R.wb = new Float32Array(65); for (let i = 0; i < 64; i++) R.wb[i] = hash(i * 3.7 + 1) * 2 - 1; R.wb[64] = R.wb[0]; }
  if (!R.Bz) { for (const n of ['Bz', 'By', 'Bc', 'Bs', 'Bd', 'vt', 'vb', 'fb', 'cl', 'bl', 'br']) R[n] = new Float32Array(NS + 3); R.u0 = 1 / ZNEAR; R.du = (1 / ZNEAR - 1 / ZSE) / NS; for (let k = 0; k <= NS; k++) R.Bz[k] = 1 / (R.u0 - k * R.du); R.Bz[NS + 1] = ZSE + .01; }
}
const prf = (a, d) => { const N = RD.pn; let f = d * 2 % N; if (f < 0) f += N; const i = f | 0; return a[i] + (a[i + 1] - a[i]) * (f - i); };
/* the ground beside the path at world distance d: + bank, - drop (lane-widths) */
const bankAt = (x, d) => { const R = RD; if (!R.on || !R.banky) return 0; const ax = Math.abs(x) - R.bx; return ax <= 0 ? 0 : prf(x < 0 ? R.pbl : R.pbr, d) * (ax >= .5 ? 1 : ax * 2); };

/* ---------- once a step: where the road goes from here ---------- */
function roadCalc() {
  const R = RD; if (!R.on) return;
  const d0 = G.dist, still = G.reduce, F = still ? 13 : R.F, Wd = still ? 7 : 4.5, X = R.X, Y = R.Y, cb = R.cb, t0 = prf(R.pth, d0 + ZP), hilly = R.hilly || cb > 0;
  let x = 0, y = 0, tr = 0, g = 0, any = 0;
  for (let i = 0; i <= NR; i++) {
    const z = RZ0 + i * RSTEP;
    if (z > F) {
      const w = z >= F + Wd ? 1 : smooth((z - F) / Wd), dd = still ? 30 + z : d0 + z;       // reduced motion: no bends, and the hills keep one still shape
      tr = still ? 0 : w * (prf(R.pth, dd) - t0) * (1 - cb); x += tr * RSTEP;
      if (hilly) { g = w * lerp(prf(R.pgr, dd), R.campG, cb) * (still ? .5 : 1); y += g * RSTEP; if (g) any = 1; }
    }
    X[i] = x; Y[i] = y;
  }
  R.dx = tr; R.dy = g; R.hill = any; R.t0 = still ? 0 : t0;
}
function roadStep(dt) {
  const R = RD; if (!R.on) return;
  let ft = ZP + .4, camp = 0;
  for (const o of G.objs) { const k = o.k; if (k === 'camp') camp = 1; if ((k === 'gate' || k === 'row' || k === 'wild' || k === 'find' || k === 'camp') && o.z < 13.5) { const m = o.z + (k === 'camp' ? 2.4 : 1.6); if (m > ft) ft = m; } }
  R.F += clamp(ft - R.F, -(G.v + 1.5) * dt, 5 * dt);         // straighten quickly as something to read comes in; let the bends come back gently
  R.cb = clamp(R.cb + (camp ? dt * .7 : -dt), 0, 1);
  roadCalc(); lifeStep();
}
function roadReset() { RD.F = ZP + .4; RD.cb = 0; roadCalc(); lifeReset(); }

/* ---------- once a frame: the ground in slices, and which of them a crest hides ---------- */
function roadFrame() {
  const R = RD, d = G.dpr, Bz = R.Bz, By = R.By, Bc = R.Bc, Bs = R.Bs, Bd = R.Bd, vt = R.vt, vb = R.vb, fb = R.fb, cl = R.cl, bank = R.banky, W = G.W;
  for (let k = 0; k <= NS + 1; k++) { const z = Bz[k]; By[k] = Math.round(PY(z) * d) / d; Bc[k] = PX(0, z); Bs[k] = S(z); Bd[k] = G.dist + z; if (bank) { const tp = z > 17 ? Math.max(0, (25 - z) / 8) : 1; R.bl[k] = prf(R.pbl, Bd[k]) * tp; R.br[k] = prf(R.pbr, Bd[k]) * tp; } }      // banks ease away into the distance
  let ymin = 1e9, c = 1e9;
  fb[NS] = 0; cl[NS] = 1e9;
  for (let k = 0; k < NS; k++) {
    const top = By[k + 1], bot = By[k]; if (bot < c) c = bot; cl[k] = c;
    if (top < ymin - .4) { vt[k] = top; if (bot <= ymin) { vb[k] = bot; fb[k] = 1; } else { vb[k] = ymin; fb[k] = (ymin - top) / (bot - top); } ymin = top; } else fb[k] = 0;
  }
  R.top = ymin; cl[NS] = Math.min(c, By[NS]);
  const van = R.dx * G.lanePx * ZH;                         // where the far end of the path has swung to
  if (R.one) { R.ax = clamp(van * .7, -R.mx, R.mx); R.ay = clamp(ymin - G.hy, -R.ext, R.mt) - R.mt; }
  else { R.ax = clamp(-R.t0 * W * .3, -R.mx, R.mx); R.ay = 0; R.bxo = clamp(van * .85 - G.camX * W * .04, -R.mxB, R.mxB); }
}
/* how far below the nearest crest the ground at depth z lies (0: in plain view) */
function hidden(z) { const R = RD; if (!R.hill) return 0; const k = clamp(((R.u0 - 1 / z) / R.du) | 0, 0, NS), h = PY(z) - R.cl[k]; return h > 0 ? h : 0; }
/* quads along the road between two offsets from its middle (lane-widths), for every slice in view; fill them yourself */
function rquads(xa, xb) {
  const R = RD, Bc = R.Bc, Bs = R.Bs, vt = R.vt, vb = R.vb, fb = R.fb, H = G.H;
  for (let k = 0; k <= NS; k++) {
    const f = fb[k]; if (!f || vt[k] > H) continue;
    const cF = Bc[k + 1], sF = Bs[k + 1], aF = cF + xa * sF, bF = cF + xb * sF; let aN = Bc[k] + xa * Bs[k], bN = Bc[k] + xb * Bs[k];
    if (f < 1) { aN = aF + (aN - aF) * f; bN = bF + (bN - bF) * f; }
    ctx.moveTo(aF, vt[k]); ctx.lineTo(bF, vt[k]); ctx.lineTo(bN, vb[k] + .3); ctx.lineTo(aN, vb[k] + .3); ctx.closePath();
  }
}
const wob = d => { let f = d * .9 % 64; const i = f | 0; f -= i; f = f * f * (3 - 2 * f); return RD.wb[i] + (RD.wb[i + 1] - RD.wb[i]) * f; };
/* the path itself: uneven edges that belong to the ground they cross. From `inn` (a fixed offset; 0 = the whole width) out to the wavering edge at hw;
   near slices get only their two margins, because the painted strip covers the middle. */
function pathQuads(hw, amp, inn, zt, far, only) {
  const R = RD, Bc = R.Bc, Bs = R.Bs, Bd = R.Bd, vt = R.vt, vb = R.vb, fb = R.fb, H = G.H, W = G.W;
  let lF = hw * (1 + amp * wob(Bd[NS + 1])), rF = hw * (1 + amp * wob(Bd[NS + 1] + 21.3));
  for (let k = NS; k >= 0; k--) {
    const lN = hw * (1 + amp * wob(Bd[k])), rN = hw * (1 + amp * wob(Bd[k] + 21.3)), f = fb[k];
    if (f && vt[k] <= H && (only === undefined || only === k)) {
      const cF = Bc[k + 1], sF = Bs[k + 1], cN = Bc[k], sN = Bs[k], aF = cF - lF * sF, bF = cF + rF * sF, y0 = vt[k], y1 = vb[k] + .3; let aN = cN - lN * sN, bN = cN + rN * sN;
      if (f < 1) { aN = aF + (aN - aF) * f; bN = bF + (bN - bF) * f; }
      if (!inn || R.Bz[k] > zt || f < 1) { if (far) { ctx.moveTo(aF, y0); ctx.lineTo(bF, y0); ctx.lineTo(bN, y1); ctx.lineTo(aN, y1); ctx.closePath(); } }
      else if (!far) {
        const iF = inn * sF, iN = inn * sN;
        if (cF - iF > 0 || cN - iN > 0) { ctx.moveTo(aF, y0); ctx.lineTo(cF - iF, y0); ctx.lineTo(cN - iN, y1); ctx.lineTo(aN, y1); ctx.closePath(); }
        if (cF + iF < W || cN + iN < W) { ctx.moveTo(cF + iF, y0); ctx.lineTo(bF, y0); ctx.lineTo(bN, y1); ctx.lineTo(cN + iN, y1); ctx.closePath(); }
      }
    }
    lF = lN; rF = rN;
  }
}
function roadBase() {
  const d = G.dpr, R = RD, g = G.ground; let h = g.height;
  /* near the traveller the path fills the whole width, so the ground under it need not be painted */
  if (R.tex) { const lim = (G.W / 2 + Math.abs(G.camX) * G.lanePx * 2 + 8) / (G.th.pathW * .78 * G.lanePx * ZH); let k = 0; while (k < NS && R.Bz[k + 1] * lim < 1 && R.fb[k] === 1) k++; if (k > 0) h = Math.min(h, Math.ceil((R.By[k] - R.top) * d) + 2); }
  ctx.setTransform(1, 0, 0, 1, 0, 0); if (h > 0) ctx.drawImage(g, 0, 0, g.width, h, Math.round(G.ox * d), Math.round((R.top + G.oy) * d), g.width, h); baseT();
}
function roadPath() {
  const th = G.th, R = RD, pw = th.pathW, beach = th.mode === 'beach', Bc = R.Bc, Bs = R.Bs, Bd = R.Bd, vt = R.vt, vb = R.vb, fb = R.fb, H = G.H, W = G.W, d = G.dpr;
  const ZT = 17, ZM = 11, T = R.tex, amp = th.road ? 0 : .055;
  /* two fills only (each big shape costs a phone about as much as the whole painted strip): the far path, and the near path's two wavering margins in the darker colour of its edge */
  ctx.fillStyle = G.gr.pfar; ctx.beginPath(); pathQuads(pw, amp, T ? 1 : 0, ZT, 1); ctx.fill();
  if (T) { ctx.fillStyle = G.gr.pedge; ctx.beginPath(); pathQuads(pw + (beach || th.road ? 0 : .05), amp, pw * .78, ZT, 0); ctx.fill(); }
  if (T) {
    /* the painted strip. Each slice of ground is laid as a few thin rows, leaned over to follow the bend, so the strip keeps to the middle of the path
       and its edges run straight instead of in steps. */
    const pt = pw * .9, LT = T.len, lite = !!FX.lite, ox = G.ox, oy = G.oy * d, u0 = R.u0, du = R.du, dist = G.dist; ctx.imageSmoothingEnabled = G.dpr >= 2.75 && !lite;      // plain sampling: several times cheaper on phones without a graphics chip, and the strip is painted fine enough for it
    for (let k = 0; k <= NS; k++) {
      const f = fb[k], z = R.Bz[k]; if (f < 1 || vt[k] > H || z > ZT) continue;
      const sF = Bs[k + 1], sN = Bs[k], y0 = vt[k], dh = vb[k] - y0; if (dh <= 0) continue;
      const dwd = 2 * pt * sF * d, im = dwd > T.t0 ? T.lv[0] : dwd > T.t1 ? T.lv[1] : T.lv[2], ih = im.height, iw = im.width, lean = Math.abs(Bc[k] - Bc[k + 1]) * d > 1, cF = lean ? Bc[k + 1] : (Bc[k] + Bc[k + 1]) / 2, sh = lean ? (Bc[k] - cF) / dh : 0;      // a slice that hardly leans is drawn square: much the cheaper kind of drawing where there is no graphics chip
      const M = lite || d < 2.75 || dh * d < 7 ? 1 : dh * d < 14 ? 2 : 3, uF = u0 - (k + 1) * du;
      ctx.setTransform(d, 0, sh * d, d, (ox - sh * y0) * d, oy);
      let ya = y0, da = dist + R.Bz[k + 1];
      for (let j = 1; j <= M; j++) {
        const q = j / M, yb = j === M ? vb[k] : Math.round((y0 + dh * q) * d) / d, db = j === M ? dist + z : dist + 1 / (uF + du * q), hw = pt * (sF + (sN - sF) * (q - .5 / M)), rh = yb - ya;
        if (rh > 0) {
          const th2 = (da - db) / LT * ih, sy = ih * (1 - frac(da / LT)), x0 = cF - hw;
          if (sy + th2 <= ih) ctx.drawImage(im, 0, sy, iw, th2, x0, ya, 2 * hw, rh);
          else { const a = ih - sy, h1 = Math.round(rh * a / th2 * d) / d; if (a > .5 && h1 > 0) ctx.drawImage(im, 0, sy, iw, a, x0, ya, 2 * hw, h1); if (th2 - a > .5 && rh - h1 > 0) ctx.drawImage(im, 0, 0, iw, th2 - a, x0, ya + h1, 2 * hw, rh - h1); }
        }
        ya = yb; da = db;
      }
    }
    baseT(); ctx.imageSmoothingEnabled = true;
    /* the last few slices before the plain far path take on its colour by degrees, so the painted path does not end at a line */
    ctx.fillStyle = G.gr.pfar;
    for (let k = 0; k <= NS; k++) { const z = R.Bz[k]; if (z <= ZM || z > ZT || fb[k] < 1 || vt[k] > H) continue; ctx.globalAlpha = clamp(((z + R.Bz[k + 1]) / 2 - ZM) / (ZT + 2 - ZM), .1, .9); ctx.beginPath(); pathQuads(pw, amp, 0, ZT, 1, k); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  if (th.road) { ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); rquads(-pw + .1, -pw + .15); rquads(pw - .15, pw - .1); ctx.fill(); }
  /* banks, cut slopes and dunes beside the path; drops on the downhill side */
  if (R.banky) {
    const bx = R.bx, C = G.gr;
    /* three small fills: the cut earth of a bank above the path, the grass that hangs over its top, and the shaded shoulder of a drop below the path */
    for (let pass = 0; pass < 3; pass++) {
      if (pass === 1 && beach) continue;
      const t0 = pass === 1 ? .55 : 0; let any = 0; ctx.fillStyle = pass === 0 ? C.cut : pass === 1 ? C.lip : C.drop; ctx.beginPath();
      for (let k = 0; k <= NS; k++) {
        if (fb[k] < 1 || vt[k] > H) continue;
        for (let s = -1; s <= 1; s += 2) {
          const bF = s < 0 ? R.bl[k + 1] : R.br[k + 1], bN = s < 0 ? R.bl[k] : R.br[k]; if (Math.abs(bF) + Math.abs(bN) < .05 || (bF + bN > 0) === (pass === 2)) continue;
          const sF = Bs[k + 1], sN = Bs[k], cF = Bc[k + 1], cN = Bc[k], ax = cF + s * (bx + .5 * t0) * sF, bx2 = cF + s * (bx + .5) * sF, cx = cN + s * (bx + .5) * sN, dx = cN + s * (bx + .5 * t0) * sN; if (s > 0 ? Math.min(ax, dx) > W + 4 : Math.max(ax, dx) < -4) continue;
          ctx.moveTo(ax, vt[k] - bF * sF * t0); ctx.lineTo(bx2, vt[k] - bF * sF); ctx.lineTo(cx, vb[k] - bN * sN + .3); ctx.lineTo(dx, vb[k] - bN * sN * t0 + .3); ctx.closePath(); any = 1;
        }
      }
      if (any) ctx.fill();
    }
  }
}
/* the finished ground, kept while nothing on it moves */
const keepKey = () => G.v === 0 && !G.ox && !G.oy ? G.dist + RD.F * 7.13 + RD.cb * 3.7 + Math.round(G.camX * G.lanePx * 4) * 1e-3 + G.W * 1e3 + G.dpr : NaN;
function roadKept() {
  const R = RD, key = keepKey(), d = G.dpr; if (!(key === key) || R.kkey !== key || R.kth !== G.th || !R.kc) { R.kn = R.kwant === key ? R.kn + 1 : 0; R.kwant = key; return false; }
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(R.kc, 0, R.ky); baseT(); return true;
}
function roadKeep() {
  const R = RD, d = G.dpr; if (R.kn < 2 || !(R.kwant === R.kwant)) return;                       // two still frames in a row: worth keeping
  const y = Math.max(0, Math.round((R.top - 16) * d)), h = cv.height - y; if (!R.kc || R.kc.width !== cv.width || R.kc.height < h) { R.kc = mkc(cv.width, cv.height); R.kk = R.kc.getContext('2d', { alpha: false }); }
  R.kk.drawImage(cv, 0, y, cv.width, h, 0, 0, cv.width, h); R.ky = y; R.kkey = R.kwant; R.kth = G.th;
}
/* clouds on land trails: each one its own small picture (the same clouds, drifting the same way, far fewer pixels to blend) */
function roadClouds(th) {
  const sk = th.sky, H = G.H, d = G.dpr, r = rng(th.seed + 77), tw = G.clW, ch = G.clH, lit = sk.cl.replace(/[\d.]+\)$/, '1)'), n = Math.max(2, Math.round(sk.cn * .45)); RD.cls = [];
  for (let i = 0; i < n; i++) { const x = (i + .2 + r() * .6) / n * tw, y = ch * (.25 + r() * .5), s = H * (.03 + r() * .028), w = Math.ceil(s * 5.4), h = Math.ceil(s * 2.3), c = mkc(w * d, h * d), k = c.getContext('2d'); k.scale(d, d); cloud(k, w / 2, h * .6, s, rng(th.seed + i * 31), lit, sk.cs); RD.cls.push({ c, x: x - w / 2, y: y - h * .6, w }); }
  if (typeof cvFree === 'function') cvFree(G.cl); G.cl = null;      /* its memory back now (perf.js) */
}
function roadCloudsDraw(t) {
  const sk = G.th.sky, d = G.dpr, tw = G.clW, sh = frac(t * (2.5 + sk.wind * 4) / tw) * tw, y0 = G.hy * .03, W = G.W;
  for (const c of RD.cls) { let x = c.x - sh; if (x + c.w < 0) x += tw; if (x < W) ctx.drawImage(c.c, Math.round(x * d), Math.round((y0 + c.y) * d)); if (x + c.w > tw) ctx.drawImage(c.c, Math.round((x - tw) * d), Math.round((y0 + c.y) * d)); }
}
/* fence wires and power lines: they follow the road */
function roadLines(lines) {
  const R = RD; ctx.strokeStyle = 'rgba(40,36,30,.5)'; ctx.lineWidth = 1; ctx.beginPath();
  for (const l of lines) { let go = 0; for (let k = NS; k >= 0; k--) { const z = R.Bz[k]; if (z > ZFAR) continue; const x = R.Bc[k] + l[0] * R.Bs[k], y = R.By[k] - R.Bs[k] * l[1]; if (go) ctx.lineTo(x, y); else { ctx.moveTo(x, y); go = 1; } } }
  ctx.stroke();
}

/* ---------- painted once for each trail: the far view in two layers, the ground, the surface of the path ---------- */
function bayWater(k, bw, y0, y1, sk, r, glit) {
  const g = k.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, sk.w[0]); g.addColorStop(.55, sk.w[1]); g.addColorStop(1, mixh(sk.w[1], sk.w[2], .6)); k.fillStyle = g; k.fillRect(0, y0, bw, y1 - y0 + 1);
  k.fillStyle = sk.glit; k.fillRect(0, y0, bw, 1.5);
  if (G.sunX != null && glit) { const sx = G.sunX + (bw - G.W) / 2, h = y1 - y0; for (let i = 0; i < glit; i++) { const u = r(), y = y0 + u * h, wd = h * (.02 + r() * .1) * (.4 + u); k.globalAlpha = .35 + r() * .5; k.fillRect(sx + (r() - .5) * h * (.1 + u * .5) - wd / 2, y, wd, 1 + u * 1.2); } k.globalAlpha = 1; }
}
/* a low point of land reaching out into the bay from one side */
function headland(k, bw, y, side, reach, thick, col, sand, r, trees) {
  const x0 = side < 0 ? -4 : bw + 4, x1 = bw / 2 + side * -1 * bw * (reach - .5), n = 14;
  if (sand) { k.fillStyle = sand; k.beginPath(); k.moveTo(x0, y + thick * .5); k.lineTo(x1 - side * -1 * thick * 3, y + thick * .34); k.lineTo(x0, y - thick * .2); k.fill(); }
  k.fillStyle = col; k.beginPath(); k.moveTo(x0, y + thick * .3);
  for (let i = 0; i <= n; i++) { const u = i / n, x = lerp(x1, x0, u); k.lineTo(x, y - thick * (.15 + .85 * Math.pow(u, .6)) * (1 + .18 * Math.sin(u * 9 + y))); }
  k.lineTo(x0, y + thick * .3); k.fill();
  if (trees) treeRow(k, Math.min(x0, lerp(x1, x0, .12)), Math.max(x0, lerp(x1, x0, .12)), trees, x => y - thick * (.15 + .85 * Math.pow(Math.abs(x - x1) / Math.abs(x0 - x1), .6)) + 1, () => thick * .9, col, r);
}
function corridor(k, bw, bh, sk, r, gap, hm) {
  const cx = bw / 2; let g;
  for (let l = 0; l < 3; l++) {
    const col = mixh(sk.hn, sk.fog, .58 - .25 * l), off = bw * (gap * .5 + l * .085), h0 = bh * (.12 + l * .2) * hm, h1 = bh * (.4 + l * .3) * hm;
    for (const s of [-1, 1]) { const xa = cx + s * off, xb = cx + s * (bw / 2 + 30), hf = x => lerp(h0, h1, Math.min(1, Math.abs(x - xa) / (G.W * .56))); k.fillStyle = col; k.beginPath(); k.moveTo(xa, bh + 6); k.lineTo(xa, bh - h0 * .3); k.lineTo(xb, bh - h1 * .3); k.lineTo(xb, bh + 6); k.fill(); treeRow(k, xa, xb, Math.round(10 + (bw / 60) * (1.2 - l * .3)), () => bh, x => hf(x) * .8, col, r); treeRow(k, xa, xb, Math.round(8 + (bw / 90) * (1.2 - l * .3)), () => bh, hf, col, r); }
    k.globalCompositeOperation = 'source-atop'; g = k.createLinearGradient(0, bh * .55, 0, bh); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, .2)); k.fillStyle = g; k.fillRect(0, bh * .55, bw, bh * .45 + 6); k.globalCompositeOperation = 'source-over';
  }
}
/* the far layer: sky, far hills and water. Open country: the horizon is at row bh and the view goes on below it for `ext` rows (seen from crests). */
function roadFarA(k, bw, bh, th, r, H, ext) {
  const sk = th.sky, lk = th.lk, m = th.mode, cx = bw / 2, hazeA = mixh(sk.hf, sk.fog, .35), hazeB = mixh(sk.hf, sk.hn, .45), bot = bh + ext + 2; let g;
  if (m === 'forest') {
    ridge(k, bw, bh + 6, bh * .8, bh * .2, th.seed, hazeA); if (lk.bay) bayWater(k, bw, bh * .88, bh + 6, sk, r, 22); else ridge(k, bw, bh + 6, bh * .9, bh * .1, th.seed + 9, hazeB, 6);
    corridor(k, bw, bh, sk, r, lk.bay ? .2 : .12, .62);
    if (sk.sun && sk.rim > .15) for (let i = 0; i < 14; i++) r();      /* no shafts of light through the trees (no sun rays anywhere); the draws keep everything else where it was */
  } else if (m === 'meadow') {
    ridge(k, bw, bot, bh * .84, bh * .13, th.seed, hazeA); ridge(k, bw, bot, bh * .93, bh * .05, th.seed + 4, hazeB, 3);
    if (lk.bay) { bayWater(k, bw, bh * .925, bot, sk, r, 26); headland(k, bw, bh * .95, -1, .34, bh * .012, mixh(sk.hn, sk.fog, .5), null, r, 0); headland(k, bw, bh * .97, 1, .4, bh * .014, mixh(sk.hn, sk.fog, .4), null, r, 0); }
    else { k.fillStyle = mixh(th.land.far, sk.fog, .6); k.fillRect(0, bh * .975, bw, bot - bh * .975); }
  } else if (m === 'beach') {
    ridge(k, bw, bot, bh * .9, bh * .05, th.seed, hazeA); bayWater(k, bw, bh * .93, bot, sk, r, 26);
    headland(k, bw, bh * .945, -1, .3, bh * .008, hazeB, null, r, 0);
  } else if (lk.bg === 'ridges') {                           /* the Willapa Hills: low, green, ridge behind ridge in the rain */
    for (let i = 0; i < 6; i++) { const y = bh * (.6 + i * .085); ridge(k, bw, bot, y, bh * (.2 - i * .02), th.seed + i * 7, mixh(sk.hf, sk.hn, Math.min(1, i / 4.5)), i > 1 ? 3 + i * 2 : 0); g = k.createLinearGradient(0, y - bh * .02, 0, y + bh * .14); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, .5)); k.fillStyle = g; k.fillRect(0, y - bh * .02, bw, bh * .16); }
  } else {                                                   /* high ground: the bay lies below, point beyond point, out to the far shore */
    const yw = bh * .64, sand = mixh('#d8c698', sk.fog, .35);
    ridge(k, bw, bot, yw - bh * .012, bh * .09, th.seed, hazeA); ridge(k, bw, bot, yw + bh * .004, bh * .035, th.seed + 3, hazeB, 2);
    bayWater(k, bw, yw + bh * .01, bot, sk, r, 60);
    k.fillStyle = sand; for (let i = 0; i < 7; i++) { const u = r(), x = r() * bw, y = yw + bh * (.04 + u * .3); k.globalAlpha = .55; k.beginPath(); k.ellipse(x, y, bh * (.05 + r() * .12) * (.6 + u), 1.2 + u * 2, 0, 0, TAU); k.fill(); } k.globalAlpha = 1;     // sand flats and bars at low water
    const n = 5; for (let i = 0; i < n; i++) { const u = i / (n - 1), y = yw + bh * (.05 + u * u * .3) + ext * u * u * .5, side = (i + th.ti) % 2 ? 1 : -1; headland(k, bw, y, side, .3 + r() * .22 - u * .08, bh * (.012 + u * .03), mixh(sk.hn, sk.fog, .55 - u * .4), i === 1 ? sand : null, r, i > 1 ? 8 + i * 3 : 0); }
    { const y = yw + bh * .1, x = bw * (th.ti % 2 ? .42 : .6), w = bw * .2; k.fillStyle = sand; k.beginPath(); k.ellipse(x, y, w, bh * .006, 0, 0, TAU); k.fill(); treeRow(k, x - w * .7, x + w * .3, 11, () => y - 1, () => bh * .018, mixh(sk.hn, sk.fog, .35), r); }     // a long low sand spit with a few trees
    /* the wooded slope falling away below: seen when the trail tops a rise */
    for (let l = 0; l < 2; l++) { const col = mixh(sk.hn, sk.fog, .22 - l * .14), yf = x => bh + ext * (.3 + l * .34) - ext * .22 * Math.sin(x / bw * 5 + l * 2 + th.ti) - ext * .5 * Math.pow(Math.abs(x - cx) / (bw / 2), 2); k.fillStyle = col; k.beginPath(); k.moveTo(0, bot); for (let x = 0; x <= bw; x += 6) k.lineTo(x, yf(x)); k.lineTo(bw, bot); k.fill(); treeRow(k, 0, bw, Math.round(bw / 13), yf, () => ext * (.2 + l * .1), col, r); }
  }
  g = k.createLinearGradient(0, bh * .55, 0, bh); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, sk.mist ? .85 : m === 'hill' && lk.bg !== 'ridges' ? .22 : .42)); k.fillStyle = g; k.fillRect(0, bh * .55, bw, bh * .45);
  if (ext) { k.fillStyle = rgba(sk.fog, sk.mist ? .7 : m === 'hill' ? .14 : .3); k.fillRect(0, bh, bw, ext + 2); }
}
/* the nearer layer in open country: the trees and rises where the land meets the sky. It slides with the bends, faster than the sky behind it. */
function roadFarB(k, bw, hb, th, r, hy) {
  const sk = th.sky, lk = th.lk, m = th.mode, cx = bw / 2, bot = hb + 3;
  if (m === 'meadow') {
    const col = mixh(sk.hn, sk.fog, .25), y0 = hb - hy * .012, gap = lk.bay ? .17 : .06; ridge(k, bw, bot, hb - hy * .004, hy * .03, th.seed + 5, col);
    treeRow(k, 0, bw * (.5 - gap), Math.round(bw / 22 * (.5 - gap) * 2), () => y0, () => hy * .1, col, r); treeRow(k, bw * (.5 + gap), bw, Math.round(bw / 22 * (.5 - gap) * 2), () => y0, () => hy * .1, col, r);
    const c2 = mixh(sk.hn, sk.fog, .08); treeRow(k, 0, bw * .2, 5, () => hb, () => hy * .15, c2, r); treeRow(k, bw * .8, bw, 5, () => hb, () => hy * .15, c2, r);
  } else if (m === 'beach') {
    if (!th.sea2 || th.sea2 > 5) { const c = mixh(mixh(th.land.far, sk.tint[0], sk.tint[1] * .6), sk.fog, .25), bl = lk.bg === 'bluff', hh = hy * (bl ? .12 : .06), yf = x => hb - hh * Math.pow(Math.max(0, (x - cx - bw * .03) / (bw / 2)), .7) * (1 + .25 * Math.sin(x * .05 + th.seed)); k.fillStyle = c; k.beginPath(); k.moveTo(cx + bw * .03, bot); for (let x = cx + bw * .03; x <= bw; x += 6) k.lineTo(x, yf(x)); k.lineTo(bw, bot); k.fill(); treeRow(k, cx + bw * .1, bw, bl ? 22 : 10, yf, () => hy * (bl ? .12 : .07), mixh(sk.hn, sk.fog, .2), r); }
  } else if (lk.bg === 'ridges') { ridge(k, bw, bot, hb - hy * .01, hy * .1, th.seed + 41, mixh(sk.hn, sk.fog, .12), 12); }
  else for (let l = 0; l < 2; l++) { const col = mixh(sk.hn, sk.fog, .32 - l * .28), yf = x => hb - hy * (.2 - l * .04) * Math.pow(Math.abs(x - cx) / (G.W * .58), 1.5 + l) * (1 + .15 * Math.sin(x * .03 + l)) - hy * (.012 - l * .01); k.fillStyle = col; k.beginPath(); k.moveTo(0, bot); for (let x = 0; x <= bw; x += 6) k.lineTo(x, yf(x)); k.lineTo(bw, bot); k.fill(); treeRow(k, 0, bw, Math.round(bw / 16), yf, x => hy * (.035 + l * .03 + .05 * Math.min(1.3, Math.abs(x - cx) / (G.W * .58))), col, r); }
  k.globalCompositeOperation = 'source-atop'; const g = k.createLinearGradient(0, hb * .5, 0, hb); g.addColorStop(0, rgba(sk.fog, 0)); g.addColorStop(1, rgba(sk.fog, sk.mist ? .7 : .3)); k.fillStyle = g; k.fillRect(0, hb * .5, bw, hb); k.globalCompositeOperation = 'source-over';
}
function roadCaches(th, r) {
  const sk = th.sky, W = G.W, H = G.H, hy = G.hy, d = G.dpr, R = RD, tn = c => mixh(c, sk.tint[0], sk.tint[1] * .6); let g;
  const ext = R.ext = Math.round(Math.min(G.lanePx * ZH * .36, H * .22) + G.K / ZSE), forest = th.mode === 'forest', one = R.one = forest;      // forest: one opaque far layer (sky, ridge and the wall of trees) that follows the end of the path; a second see-through layer that tall costs too much on a phone
  const mx = R.mx = Math.round(one ? Math.min(W * .22, G.lanePx * ZH * .28) : W * .11), mt = R.mt = one ? ext : 0, bw = W + 2 * mx, bh = hy + 2;
  const b = G.back = mkc(bw * d, (mt + bh + (one ? 4 : ext)) * d), k = b.getContext('2d'); k.scale(d, d);
  if (mt) { k.fillStyle = sk.top; k.fillRect(0, 0, bw, mt + 1); k.translate(0, mt); }
  paintSky(k, bw, bh, th, r, H); roadFarA(k, bw, bh, th, r, H, one ? 0 : ext); k.setTransform(d, 0, 0, d, 0, 0); vign(k, mx, mt, bw, mt + bh + (one ? 4 : ext));
  G.bw = bw; G.bh = bh; G.farB = null;
  if (!one) { const mxB = R.mxB = Math.round(Math.min(W * .3, G.lanePx * ZH * .36)), hb = R.hb = Math.round(hy * .36), bwB = W + 2 * mxB, fb = G.farB = mkc(bwB * d, (hb + 3) * d), fk = fb.getContext('2d'); fk.scale(d, d); roadFarB(fk, bwB, hb, th, r, hy); }
  /* ground: tall enough to start above the horizon when the trail climbs */
  const gh = H - hy + ext, gc = G.ground = mkc(cv.width, Math.round(gh * d)), q = gc.getContext('2d'); q.scale(d, d);
  g = q.createLinearGradient(0, 0, 0, gh); g.addColorStop(0, mixh(th.land.far, th.mode === 'hill' || forest ? mixh(sk.fog, sk.hn, .35) : sk.fog, th.mode === 'hill' && th.lk.bg !== 'ridges' ? .45 : .62)); g.addColorStop(.1, mixh(th.land.far, sk.fog, .28)); g.addColorStop(.26, tn(th.land.far)); g.addColorStop(1, tn(th.land.near)); q.fillStyle = g; q.fillRect(0, 0, W, gh);
  const r2 = rng(th.seed + 5); for (let i = 0; i < 90; i++) { const u = Math.pow(r2(), 1.6), y = u * gh, s = (.08 + u) * W * (.05 + r2() * .12); E(q, r2() * W, y, s, s * .12, i % 2 ? 'rgba(255,255,230,.05)' : 'rgba(10,30,20,.06)'); }
  vign(q, 0, -hy, W, gh); q.globalCompositeOperation = 'source-over'; q.globalAlpha = .4; q.fillStyle = grainPat(q); q.fillRect(0, 0, W, gh); q.globalAlpha = 1;
  if (th.lk.canopy) { roadCanopy(th); R.canFor = th; } else R.can = null;
}
/* colours for banks, and the painted surface of the path (made once for each trail, not for each screen size) */
function roadColours(th) {
  const sk = th.sky, tn = c => mixh(c, sk.tint[0], sk.tint[1] * .6), C = G.gr, beach = th.mode === 'beach';
  C.cut = tn(beach ? '#e2d09f' : mixh(th.pathCol === '#7d7c79' ? '#8a7256' : th.pathCol, '#2a180c', th.mode === 'forest' ? .5 : .38)); C.drop = tn(beach ? '#c4ae7c' : mixh(mixh(th.land.near, th.land.far, .25), '#16281c', .2)); C.lip = tn(mixh(mixh(th.land.near, th.land.far, .45), '#16281c', .07));
  C.pedge = beach || th.road ? C.path : mixh(C.path, C.edge, .7); C.pfar = mixh(C.path, th.mode === 'forest' || th.mode === 'hill' ? mixh(sk.fog, sk.hn, .4) : sk.fog, .3);
  if (RD.texFor !== th) { RD.texFor = th; RD.tex = paintPathTex(th, C.path, C.pedge); }
}
function paintPathTex(th, base, edge) {
  const sk = th.sky, m = th.mode, HI = G.dpr >= 2.75 ? 3 : 1, TW = 512, TH = 768, LT = 8, VQ = 2, c = mkc(TW * HI, TH * VQ * HI), k = c.getContext('2d'), r = rng(th.seed * 13 + 7), tn = c2 => mixh(c2, sk.tint[0], sk.tint[1] * .6);
  const road = th.road, beach = m === 'beach', forest = m === 'forest', rain = !!sk.rain, px = TW / (th.pathW * 1.8), py = TH / LT;       // pixels for one lane-width across, and along
  k.scale(HI, HI * VQ); k.fillStyle = base; k.fillRect(0, 0, TW, TH);
  const wrap = (y, h, fn) => { fn(y); if (y + h > TH) fn(y - TH); if (y - h < 0) fn(y + TH); };
  const blob = (x, y, rx, ry, col, rot) => wrap(y, Math.max(rx, ry), yy => E(k, x, yy, rx, ry, col, rot));
  for (let i = 0; i < 70; i++) blob(r() * TW, r() * TH, 30 + r() * 80, 12 + r() * 36, i % 2 ? 'rgba(255,240,210,.06)' : beach ? 'rgba(60,40,16,.045)' : 'rgba(30,18,8,.07)', (r() - .5) * .5);
  if (road) {
    for (let i = 0; i < 900; i++) { k.fillStyle = i % 3 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.12)'; k.fillRect(r() * TW, r() * TH, 1 + r() * 2, 1 + r() * 1.5); }
    for (const x of [.3, .7]) for (const lw of [.5, .3]) { k.strokeStyle = 'rgba(255,255,255,.035)'; k.lineWidth = px * lw; k.beginPath(); for (let y = -40; y <= TH + 40; y += 8) k.lineTo(TW * x + Math.sin(y / TH * TAU * 2) * 6, y); k.stroke(); }     // worn wheel tracks
    for (let i = 0; i < 4; i++) { const x = TW * (.2 + r() * .6), y = r() * TH, w = px * (.3 + r() * .5), h = py * (.3 + r() * .5); blob(x, y, w * .6, h * .28, 'rgba(20,20,22,.1)'); blob(x, y, w * .45, h * .2, 'rgba(20,20,22,.1)'); }      // darker mends
    k.strokeStyle = 'rgba(15,15,18,.4)'; k.lineWidth = 1.5; for (let i = 0; i < 9; i++) { let x = TW * (.12 + r() * .76), y = r() * TH; wrap(y, 70, yy => { let xx = x, y2 = yy; k.beginPath(); k.moveTo(xx, y2); for (let j = 0; j < 6; j++) { xx += (hash(i * 9 + j) - .5) * 30; y2 += 6 + hash(i * 5 + j) * 10; k.lineTo(xx, y2); } k.stroke(); }); }
  } else if (beach) {
    k.lineCap = 'round'; for (let i = 0; i < 90; i++) { const x = TW * (.06 + r() * .88), y = r() * TH, w = 26 + r() * 60, s = (r() - .5) * 8; wrap(y, 8, yy => { k.strokeStyle = 'rgba(120,95,55,.2)'; k.lineWidth = 1.6; k.beginPath(); k.moveTo(x - w / 2, yy); k.quadraticCurveTo(x, yy - 3 + s, x + w / 2, yy + 1); k.stroke(); k.strokeStyle = 'rgba(255,248,225,.16)'; k.beginPath(); k.moveTo(x - w / 2, yy + 2.2); k.quadraticCurveTo(x, yy - .8 + s, x + w / 2, yy + 3.2); k.stroke(); }); }
    for (let i = 0; i < 2; i++) { const y0 = r() * TH; for (let x = TW * .08; x < TW * .92; x += 5 + r() * 9) { const y = y0 + Math.sin(x * .02 + i * 2) * 14 + (r() - .5) * 8; blob(x, y, 2 + r() * 6, 1 + r() * 1.6, r() < .3 ? 'rgba(70,72,36,.5)' : 'rgba(70,55,35,.34)', (r() - .5)); } }       // a line of tide wrack
    for (let i = 0; i < 80; i++) blob(TW * (.06 + r() * .88), r() * TH, 1.6 + r() * 2.6, .8 + r() * 1.2, ['rgba(250,246,236,.85)', 'rgba(226,214,196,.8)', 'rgba(170,150,140,.6)'][i % 3], r() * 3);
    for (let i = 0; i < 26; i++) { const x = TW * (.1 + r() * .8), y = r() * TH, s = 2 + r() * 3; blob(x, y + s * .4, s, s * .4, 'rgba(60,45,25,.22)'); blob(x, y, s, s * .45, ['#9a9a94', '#b8b4a8', '#7c7c78'][i % 3]); }
    for (let i = 0; i < 3; i++) { const x = TW * (.2 + r() * .6), y = r() * TH, a = (r() - .5) * 1.2, L = 30 + r() * 40; wrap(y, 20, yy => { k.strokeStyle = 'rgba(60,45,30,.3)'; k.lineWidth = 6; k.beginPath(); k.moveTo(x - Math.cos(a) * L + 2, yy - Math.sin(a) * 8 + 3); k.lineTo(x + Math.cos(a) * L + 2, yy + Math.sin(a) * 8 + 3); k.stroke(); k.strokeStyle = '#b3a690'; k.lineWidth = 5; k.beginPath(); k.moveTo(x - Math.cos(a) * L, yy - Math.sin(a) * 8); k.lineTo(x + Math.cos(a) * L, yy + Math.sin(a) * 8); k.stroke(); k.strokeStyle = '#d6ccba'; k.lineWidth = 1.5; k.beginPath(); k.moveTo(x - Math.cos(a) * L, yy - Math.sin(a) * 8 - 1.4); k.lineTo(x + Math.cos(a) * L, yy + Math.sin(a) * 8 - 1.4); k.stroke(); }); }   // small driftwood
  } else {
    const lite = forest ? 'rgba(255,225,180,.04)' : 'rgba(255,238,200,.055)';
    for (const x of [.33, .67]) {                                                            // two worn tracks
      const fx = y => TW * x + Math.sin(y / TH * TAU * 2 + x * 9) * px * .1 + Math.sin(y / TH * TAU * 5 + x * 4) * px * .035;
      for (const [lw, col] of [[px * .62, lite], [px * .42, lite], [px * .22, forest ? 'rgba(255,225,180,.05)' : 'rgba(255,240,205,.08)']]) { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = 'butt'; k.beginPath(); for (let y = -40; y <= TH + 40; y += 8) k.lineTo(fx(y), y); k.stroke(); }
      k.strokeStyle = 'rgba(40,24,10,.1)'; k.lineWidth = 2; for (const o of [-.33, .33]) { k.beginPath(); for (let y = -40; y <= TH + 40; y += 8) { const yy = y + o * 30; if (hash(Math.floor(yy / 64) + x * 7 + o) < .45) k.moveTo(fx(y) + o * px, y); else k.lineTo(fx(y) + o * px + Math.sin(y * .11) * 2, y); } k.stroke(); }
    }
    if (!forest) for (let i = 0; i < 150; i++) { const x = TW * (.5 + (r() - .5) * .16) + Math.sin(i) * 6, y = r() * TH, h = 5 + r() * 7; wrap(y, h, yy => { k.strokeStyle = [tn('#5f9648'), tn('#7aa856'), tn('#4a7e3c')][i % 3]; k.globalAlpha = .5 + r() * .3; k.lineWidth = 1.6; k.beginPath(); k.moveTo(x, yy); k.lineTo(x + (hash(i) - .5) * 5, yy - h * .5); k.stroke(); k.globalAlpha = 1; }); }       // grass up the middle
    for (let i = 0; i < 60; i++) { const x = TW * (.08 + r() * .84), y = r() * TH, s = 1.6 + r() * 3.4; blob(x, y + s * .35, s, s * .4, 'rgba(0,0,0,.22)'); blob(x, y, s, s * .45, [tn('#8a8a84'), tn('#a8a69c'), tn('#6f706c')][i % 3]); }
    if (forest) {
      for (let i = 0; i < 520; i++) { const x = TW * (.05 + r() * .9), y = r() * TH, a = r() * 3, l = 3 + r() * 5; wrap(y, 6, yy => { k.strokeStyle = ['rgba(120,70,30,.5)', 'rgba(160,110,50,.45)', 'rgba(70,40,18,.5)', 'rgba(190,150,70,.4)'][i % 4]; k.lineWidth = 1.1; k.beginPath(); k.moveTo(x, yy); k.lineTo(x + Math.cos(a) * l, yy + Math.sin(a) * l * .45); k.stroke(); }); }      // needles and leaf litter
      for (let i = 0; i < 12; i++) blob(TW * (i % 2 ? .1 + r() * .16 : .74 + r() * .16), r() * TH, 14 + r() * 26, 6 + r() * 10, i % 3 ? 'rgba(84,140,70,.34)' : 'rgba(110,150,70,.3)');   // moss creeping in
      for (let i = 0; i < 5; i++) { const y = (i + r() * .6) / 5 * TH, s = i % 2 ? 1 : -1, x0 = s > 0 ? TW * .04 : TW * .96, x1 = TW * (.5 + s * (r() * .5 - .1)), h = 10 + r() * 18; wrap(y, 30, yy => { for (const [dy, lw, col] of [[3, 7, 'rgba(20,10,4,.3)'], [0, 6, tn('#4a3320')], [-1.6, 1.8, tn('#8a6a48')]]) { k.strokeStyle = col; k.lineWidth = lw; k.lineCap = 'round'; k.beginPath(); k.moveTo(x0, yy + dy); k.bezierCurveTo(lerp(x0, x1, .3), yy - h + dy, lerp(x0, x1, .7), yy + h + dy, x1, yy + dy + h * .3); k.stroke(); } }); }   // roots across the path
    }
  }
  if (rain && !beach) for (let i = 0; i < 7; i++) { const x = TW * (i % 2 ? .33 : .67) + (r() - .5) * 50, y = (i + r() * .5) / 7 * TH, rx = 26 + r() * 40, ry = 9 + r() * 12; blob(x, y, rx + 4, ry + 3, 'rgba(40,30,20,.22)'); blob(x, y, rx, ry, mixh(sk.w[1], '#2a3a44', .35)); blob(x - rx * .2, y - ry * .2, rx * .55, ry * .4, rgba(sk.bot, .5)); }       // puddles hold the sky
  /* light and shade lying across the path */
  if (!beach && (sk.sun && sk.k >= .4 || forest && sk.sun)) {
    const n = forest ? 8 : 5, a0 = forest ? .2 : .17 + sk.sa * .14, sl = th.L * (forest ? 7 : 12);        // soft-edged, and nearly square to the path so the slices cannot break them into steps
    for (let i = 0; i < n; i++) { const y = (i + r() * .7) / n * TH, h = (forest ? 14 : 10) + r() * 24, sm = 7; wrap(y, h + 40, yy => { for (let j = 0; j < 4; j++) { const e = j * sm / 3; k.fillStyle = `rgba(18,22,50,${(a0 / 4).toFixed(3)})`; k.beginPath(); k.moveTo(0, yy - sl - e); k.lineTo(TW, yy + sl - e); k.lineTo(TW, yy + sl + h * 1.2 + e); k.lineTo(0, yy - sl + h + e); k.fill(); } }); }
    if (forest || sk.rim > .2) for (let i = 0; i < (forest ? 46 : 16); i++) blob(TW * (.06 + r() * .88), r() * TH, 8 + r() * 20, 3 + r() * 6, rgba(sk.warm || '#fff4d0', forest ? .13 : .1), th.L * .2);     // sun flecks
  }
  /* the edges melt into the plain colour of the path, so the strip can sit inside the path's uneven edge */
  for (const s of [0, 1]) { const g = k.createLinearGradient(s ? TW : 0, 0, s ? TW * .9 : TW * .1, 0); g.addColorStop(0, edge); g.addColorStop(.45, edge); g.addColorStop(1, rgba(edge, 0)); k.fillStyle = g; k.fillRect(s ? TW * .9 : 0, 0, TW * .1, TH); }
  const lv = [c];
  for (let i = 1; i < 3; i++) { const q = [1, .5, .25][i] * (HI > 1 ? HI / 2 : 1), cc = mkc(TW * q, TH * VQ * q), kk = cc.getContext('2d'); kk.drawImage(c, 0, 0, cc.width, cc.height); if (i === 2) { kk.globalAlpha = .4; kk.fillStyle = base; kk.fillRect(0, 0, cc.width, cc.height); } lv.push(cc); }
  return { lv, h: TH, len: LT, t0: HI > 1 ? lv[1].width * .8 : 400, t1: HI > 1 ? lv[2].width * .8 : 200 };
}
/* old forest: boughs overhead. Painted once; it slides a little as the trail bends. */
function roadCanopy(th) {
  const W = G.W, H = G.H, d = G.dpr, w = Math.ceil(W * 1.3), h = Math.round(H * .2), c = mkc(w * d, h * d), k = c.getContext('2d'), r = rng(th.seed + 31), sk = th.sky, tn = c2 => mixh(c2, sk.tint[0], sk.tint[1] * .6); k.scale(d, d);
  const g = k.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(8,22,16,.6)'); g.addColorStop(1, 'rgba(8,22,16,0)'); k.fillStyle = g; k.fillRect(0, 0, w, h);
  const cols = [tn('#143226'), tn('#1b4230'), tn('#24553c')];
  for (let i = 0; i < 16; i++) {
    const x = w * (i + r()) / 16, len = h * (.35 + r() * .6) * (1 - .5 * Math.sin(Math.PI * x / w)), lean = (r() - .5) * h * .5;       // longer toward the sides, so the middle of the sky stays open
    k.strokeStyle = tn('#3a2418'); k.lineWidth = 3; k.lineCap = 'round'; k.beginPath(); k.moveTo(x, -4); k.quadraticCurveTo(x + lean * .3, len * .5, x + lean, len); k.stroke();
    for (let j = 0; j < 7; j++) { const t = (j + 1) / 7, px = x + lean * t * t, py = len * t, s = h * (.1 + .08 * (1 - t)); for (const sd of [-1, 1]) E(k, px + sd * s * .8, py + s * .22, s, s * .3, cols[(j + i + (sd > 0 ? 1 : 0)) % 3], sd * .5); }
  }
  RD.can = c; RD.canW = w;
}
function roadOver() {
  const R = RD; if (!R.on || !R.can || R.canFor !== G.th) return; const d = G.dpr;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(R.can, Math.round((-(R.canW - G.W) / 2 + clamp(-R.t0 * G.W * .4, -1, 1) * (R.canW - G.W) / 2 - G.camX * G.W * .05) * d), 0); baseT();
}

/* ---------- the campfire's flames: painted once, hotter toward the heart; the tips waver ---------- */
let FLAME = null, FLAMEN = 0;
function flameSprite() {
  const K = 4, c = FLAME = mkc(70 * K, 62 * K), k = c.getContext('2d'); k.translate(35 * K, 58 * K); k.scale(K, K);
  const body = s => { k.beginPath(); k.moveTo(0, -52 * s); k.bezierCurveTo(30 * s, -28 * s, 30 * s, -4 * s, 0, 0); k.bezierCurveTo(-32 * s, -4 * s, -22 * s, -26 * s, -10 * s, -34 * s); k.bezierCurveTo(-8 * s, -26 * s, -2 * s, -28 * s, 0, -52 * s); };
  const grad = (y0, stops) => { const g = k.createLinearGradient(0, y0, 0, 0); stops.forEach((col, i) => g.addColorStop(i / (stops.length - 1), col)); return g; };
  body(1); k.fillStyle = grad(-52, ['#d63c18', '#ee5a1c', '#f47a20']); k.fill();
  k.save(); k.translate(1, -1); body(.84); k.fillStyle = grad(-44, ['#ef6a1d', '#f8891f', '#fb9c26']); k.fill(); k.restore();
  k.save(); k.translate(1.5, -1.5); body(.68); k.fillStyle = grad(-35, ['#f98f20', '#fda92a', '#ffb62e']); k.fill(); k.restore();
  k.beginPath(); k.moveTo(2, -30); k.bezierCurveTo(17, -16, 14, -2, 0, -2); k.bezierCurveTo(-16, -2, -10, -16, 2, -30); k.fillStyle = grad(-30, ['#ffc228', '#ffd640', '#ffe977']); k.fill();
  k.beginPath(); k.moveTo(1.5, -19); k.bezierCurveTo(10, -11, 8.5, -3.5, 0, -3.5); k.bezierCurveTo(-9.5, -3.5, -6, -11, 1.5, -19); k.fillStyle = grad(-19, ['#ffe66a', '#fff2a8', '#fffbe0']); k.fill();
  return c;
}
function flameDraw(c, x, y, s) {
  const im = FLAME || flameSprite(), n = FLAMEN++, iw = im.width, ih = im.height, w = 70 * s, h = 62 * s, x0 = x - 35 * s, y0 = y - 58 * s;
  if (G.reduce) { c.drawImage(im, x0, y0, w, h); return; }
  /* the lower third stands still; the two parts above lean with the flicker, each joined to the one below, so the outline never breaks */
  const t = G.t * 6.5 + n * 2.1, a1 = .34, a2 = .64, k1 = Math.sin(t) * .1 + Math.sin(t * 2.3 + n) * .04, k2 = k1 + Math.sin(t * 1.6 - .9) * .16, yb = y0 + h, h1 = h * (1 - a2), h2 = h * (a2 - a1), h3 = h * a1;
  c.drawImage(im, 0, ih * (1 - a1), iw, ih * a1, x0, yb - h3, w, h3);
  c.save(); c.transform(1, 0, -k1, 1, k1 * (yb - h3), 0); c.drawImage(im, 0, ih * (1 - a2), iw, ih * (a2 - a1), x0, yb - h3 - h2, w, h2 + .4 * s); c.restore();
  c.save(); c.transform(1, 0, -k2, 1, k2 * (yb - h3 - h2) + k1 * h2, 0); c.drawImage(im, 0, 0, iw, ih * (1 - a2), x0, y0, w, h1 + .4 * s); c.restore();
}
{ const dc0 = drawCamp; drawCamp = function (o) { const f0 = Icons.flame; FLAMEN = 0; Icons.flame = flameDraw; try { dc0(o); } finally { Icons.flame = f0; } }; }

/* tide.js — the tide on the bay, the rivers and the beach. Looks only: nothing here touches scoring, speed or the lanes.
   TIDE.L runs 0 (low water) .. 1 (high water) and moves slowly through a trail; a king tide storm holds it at 1.
   Low water bares wet mud flats beside the channel, along the banks and far across the bay, with eelgrass lying flat, oyster beds,
   small pools, shells and little channels draining to the water. The three lanes always stay open water.
   Test override: window.LQTIDE = 0..1 holds the level (set it to null to let the tide run again). */
const TIDE = { L: .5, ph: 0, dir: 1, per: 170, th: null, w: 0, h: 0, d: 0, mud: null, art: null, regs: [], hide: 0, sx: 0, s2: 0 };
const tideOn = th => !!th && !!th.sky && (th.water || th.mode === 'beach');
const tideVn = x => { const i = Math.floor(x), f = x - i; return hash(i) + (hash(i + 1) - hash(i)) * f * f * (3 - 2 * f); };
const tideSm = v => { v = v < 0 ? 0 : v > 1 ? 1 : v; return v * v * (3 - 2 * v); };
/* a new trail: the tide starts somewhere in its cycle, coming in or going out */
function tideStart() { TIDE.ph = Math.random() * TAU; TIDE.hide = 0; tideCalc(0); }
function tideCalc(dt) {
  const T = TIDE, th = G.th, f = window.LQTIDE;
  if (f != null && f !== '' && +f === +f) { T.L = clamp(+f, 0, 1); T.dir = 0; return; }
  if ((th && th.sky && th.sky.rain === 2) || (R && R.journey)) { T.L = 1; T.dir = 0; return; }       // king tide storm, or the canoe journey (the canoes need water under them)               // king tide storm: the water is right up
  if (dt > 0 && dt < .2 && !G.paused && G.run && !G.reduce) T.ph += dt * TAU / T.per;
  T.L = .5 - .5 * Math.cos(T.ph); T.dir = Math.sin(T.ph) >= 0 ? 1 : -1;
}
/* the words for the little tip at the start of a trail; joins the weather tip when there is one */
function tideTip(msg) {
  const th = G.th; msg = msg || ''; if (!tideOn(th) || th.sky.rain === 2) return msg;
  const T = TIDE, s = T.L < .22 ? 'Low tide' : T.L > .78 ? 'High tide' : T.dir < 0 ? 'Tide going out' : T.dir > 0 ? 'Tide coming in' : T.L < .5 ? 'Low tide' : 'High tide';
  return msg ? msg + ' · ' + s : s;
}
function tideTick(dt) {
  const T = TIDE, r = G.run; tideCalc(dt);
  let h = 0; if (r && r.state === 'gather' && r.mo) { const ws = (r.mo.ws || []).concat(r.mo.st && r.mo.st.extra || []); for (const w of ws) if (w && (w.meaning === 'Oyster' || w.meaning === 'Clam')) h = 1; }   // shells stay out of sight while Oyster or Clam is a thing to find
  T.hide += (h - T.hide) * Math.min(1, (dt || 0) * 2.5);
}
(G.hooks || (G.hooks = [])).push(tideTick);

/* ---------- art, painted once for a trail ---------- */
function tideDecal(pw, ph, ww, wh, fn, r, th, n, o) {
  const q = clamp(Math.max(G.dpr * .8, G.lanePx * G.dpr / 230), 1, G.lanePx > 200 ? 1.8 : 1.6), T = th.sky.tint, out = [];      /* big screens (tablets) show these larger: paint them a little sharper there */
  for (let v = 0; v < (n || 2); v++) {
    const c = mkc(pw * q, ph * q), k = c.getContext('2d'); k.scale(q, q); fn(k, pw, ph, r); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'source-atop';
    k.globalAlpha = .8; k.fillStyle = grainPat(k); k.fillRect(0, 0, c.width, c.height); k.globalAlpha = 1;
    if (T[1] > 0) { k.globalAlpha = T[1] * .8; k.fillStyle = T[0]; k.fillRect(0, 0, c.width, c.height); k.globalAlpha = 1; }
    const c1 = mkc(c.width * .5, c.height * .5), k1 = c1.getContext('2d'); k1.drawImage(c, 0, 0, c1.width, c1.height); k1.globalCompositeOperation = 'source-atop'; k1.globalAlpha = th.sky.mist ? .34 : .2; k1.fillStyle = th.sky.fog; k1.fillRect(0, 0, c1.width, c1.height);
    const mir = s => { const m = mkc(s.width, s.height), mk = m.getContext('2d'); mk.translate(s.width, 0); mk.scale(-1, 1); mk.drawImage(s, 0, 0); return m; };
    out.push(Object.assign({ lv: [c, c1], fl: [mir(c), mir(c1)], ww, wh }, o || {}));
  }
  return out;
}
function tideArt(th) {
  const sk = th.sky, r = rng(th.seed * 13 + 5), A = {}, w0 = sk.w[0], w1 = sk.w[1], w2 = sk.w[2];
  const blob = (k, cx, cy, rx, ry, col, wob) => { k.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * TAU, m = 1 + (hash(i % 14 * 3.3 + wob) - .5) * .34, x = cx + Math.cos(a) * rx * m, y = cy + Math.sin(a) * ry * m; if (i) k.lineTo(x, y); else k.moveTo(x, y); } k.closePath(); k.fillStyle = col; k.fill(); };
  /* an oyster bed: grey-white shells crowded on the mud */
  A.oy = tideDecal(230, 60, 1.55, .4, (k, w, h, r) => {
    const wb = r() * 9; blob(k, w * .5, h * .56, w * .46, h * .36, 'rgba(34,28,22,.42)', wb); blob(k, w * .5, h * .52, w * .4, h * .28, 'rgba(58,52,44,.5)', wb + 3);
    for (let i = 0; i < 64; i++) {
      const a = r() * TAU, d = Math.sqrt(r()) * (i < 54 ? .88 : 1.12), x = w * (.5 + Math.cos(a) * d * .4), y = h * (.52 + Math.sin(a) * d * .3), s = w * (.017 + r() * .015), rot = (r() - .5) * 1.6;
      E(k, x + s * .25, y + s * .32, s * 1.05, s * .5, 'rgba(22,18,14,.5)', rot);
      E(k, x, y, s, s * .56, ['#e9e5d8', '#cfcabb', '#b9b3a3', '#f3efe3', '#a69f8f', '#dcd6c6'][i % 6], rot); E(k, x - s * .2, y - s * .12, s * .5, s * .22, 'rgba(255,255,250,.5)', rot);
      if (i % 3 === 0) { k.strokeStyle = 'rgba(96,90,78,.6)'; k.lineWidth = .9; k.beginPath(); k.ellipse(x, y, s * .62, s * .3, rot, .4, 2.6); k.stroke(); }
    }
  }, r, th, 3, { shell: 1 });
  /* eelgrass left lying flat by the falling water, all combed the way the tide ran */
  A.eg = tideDecal(220, 56, 1.5, .38, (k, w, h, r) => {
    blob(k, w * .5, h * .56, w * .44, h * .32, 'rgba(26,34,24,.3)', r() * 9); k.lineCap = 'round';
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 34; i++) {
      const x = w * (.08 + r() * .5), y = h * (.26 + r() * .56), len = w * (.2 + r() * .22), dy = (r() - .5) * h * .3, bend = (r() - .5) * h * .34;
      k.strokeStyle = pass ? ['#5fae5a', '#7cc06a', '#4f9c50'][i % 3] : ['#1f5c36', '#2a7040', '#256638', '#33803f'][i % 4]; k.lineWidth = pass ? 1.1 : 2.6 + r() * 1.4; if (pass && i % 2) continue;
      k.beginPath(); k.moveTo(x, y); k.bezierCurveTo(x + len * .3, y + bend, x + len * .7, y + dy - bend * .4, x + len, y + dy); k.stroke();
    }
  }, r, th, 3, { dir: 1 });
  /* a pool the tide left behind: it shows the sky */
  A.pl = tideDecal(150, 40, .95, .25, (k, w, h, r) => {
    const wb = r() * 9; blob(k, w * .5, h * .54, w * .46, h * .4, 'rgba(30,24,18,.4)', wb); blob(k, w * .5, h * .5, w * .42, h * .34, mixh(w1, w2, .35), wb); blob(k, w * .47, h * .44, w * .33, h * .2, mixh(w1, w0, .45), wb + 2);
    k.strokeStyle = rgba(mixh(w0, '#ffffff', .4), .75); k.lineWidth = 1.4; k.lineCap = 'round'; k.beginPath(); k.ellipse(w * .44, h * .42, w * .2, h * .09, -.05, 3.4, 5.4); k.stroke();
  }, r, th, 3);
  /* loose shells and small stones */
  A.sh = tideDecal(130, 34, .8, .21, (k, w, h, r) => {
    for (let i = 0; i < 9; i++) { const x = w * (.08 + r() * .84), y = h * (.24 + r() * .56), s = w * (.02 + r() * .022), rot = (r() - .5) * 2; E(k, x + s * .25, y + s * .3, s, s * .46, 'rgba(22,18,14,.4)', rot);
      if (i % 3 === 2) E(k, x, y, s * .8, s * .5, ['#5d5a56', '#77726a'][i % 2], rot); else { E(k, x, y, s, s * .55, ['#efeadc', '#d9d2c0', '#c7bfae'][i % 3], rot); E(k, x - s * .2, y - s * .1, s * .45, s * .2, 'rgba(255,255,250,.55)', rot); } }
  }, r, th, 3, { shell: 1 });
  /* river gravel */
  A.pb = tideDecal(130, 34, .8, .21, (k, w, h, r) => {
    for (let i = 0; i < 16; i++) { const x = w * (.06 + r() * .88), y = h * (.22 + r() * .6), s = w * (.016 + r() * .026), rot = (r() - .5) * 2; E(k, x + s * .2, y + s * .3, s, s * .5, 'rgba(18,16,14,.4)', rot); E(k, x, y, s, s * .58, ['#6c6a66', '#8a8378', '#57544f', '#9a917f', '#77705f'][i % 5], rot); E(k, x - s * .2, y - s * .14, s * .45, s * .2, 'rgba(240,238,228,.3)', rot); }
  }, r, th, 2);
  /* a little channel draining to the water: thin at the far end, wider where it runs out */
  A.rv = tideDecal(320, 64, 2.7, .54, (k, w, h, r) => {
    const p1 = r() * 6, p2 = r() * 6, cy = x => h * (.5 + .24 * Math.sin(x / w * 6.2 + p1) + .08 * Math.sin(x / w * 15 + p2)), wd = x => h * (.03 + .2 * Math.pow(1 - x / w, 1.5));
    const rib = (g, col, dy) => { k.beginPath(); for (let x = w * .04; x <= w * .96; x += 6) k.lineTo(x, cy(x) - wd(x) * g + dy); for (let x = w * .96; x >= w * .04; x -= 6) k.lineTo(x, cy(x) + wd(x) * g + dy); k.closePath(); k.fillStyle = col; k.fill(); };
    rib(1.5, 'rgba(30,24,18,.36)', 1.5); rib(1, mixh(w1, w2, .4), 0); rib(.5, mixh(w1, w0, .4), -.6);
    const bx = w * (.34 + r() * .2); k.strokeStyle = mixh(w1, w2, .4); k.lineCap = 'round'; k.lineWidth = h * .05; k.beginPath(); k.moveTo(bx, cy(bx)); k.quadraticCurveTo(bx + w * .08, cy(bx) - h * .16, bx + w * .2, cy(bx) - h * .3); k.stroke();
  }, r, th, 3, { dir: 1, wide: 1 });
  /* ripple marks the water leaves in sand and mud */
  A.rp = tideDecal(200, 44, 1.4, .3, (k, w, h, r) => {
    k.lineCap = 'round'; for (let i = 0; i < 5; i++) { const y = h * (.16 + i * .17), a = w * (.06 + r() * .1), b = w * (.94 - r() * .1), c = (r() - .5) * h * .2;
      k.strokeStyle = 'rgba(34,26,16,.3)'; k.lineWidth = 2; k.beginPath(); k.moveTo(a, y); k.bezierCurveTo(a + (b - a) * .3, y - h * .08 + c, a + (b - a) * .65, y + h * .1 + c, b, y); k.stroke();
      k.strokeStyle = rgba(mixh(w0, '#ffffff', .3), .32); k.lineWidth = 1.2; k.beginPath(); k.moveTo(a, y - 2.2); k.bezierCurveTo(a + (b - a) * .3, y - h * .08 + c - 2.2, a + (b - a) * .65, y + h * .1 + c - 2.2, b, y - 2.2); k.stroke(); }
  }, r, th, 2);
  /* kelp and wrack on the sand */
  A.kp = tideDecal(120, 34, .8, .22, (k, w, h, r) => {
    k.lineCap = 'round'; for (let i = 0; i < 3; i++) { const y = h * (.3 + r() * .4); k.strokeStyle = ['#4f4a22', '#5c5a2a', '#3f3d1e'][i]; k.lineWidth = 2.4 - i * .5; k.beginPath(); k.moveTo(w * (.06 + r() * .1), y); k.bezierCurveTo(w * .3, y - h * .4, w * .55, y + h * .45, w * (.84 + r() * .1), y - h * .1 + r() * h * .2); k.stroke(); }
    E(k, w * .1, h * .5, w * .03, h * .1, '#6a6a30');
  }, r, th, 2);
  return A;
}
/* the wet ground itself: dark near, shining with the sky far off (one picture, laid in through the shape of the flats each frame) */
function tideMud(th, W, hh) {
  const sk = th.sky, d = Math.min(G.dpr, 2), c = mkc(W * d, hh * d), k = c.getContext('2d'), r = rng(th.seed * 5 + 9), beach = th.mode === 'beach', lk = th.lk;
  const tn = col => mixh(col, sk.tint[0], sk.tint[1] * .6);
  const near = beach ? mixh(th.land.path, '#4a3c28', .36) : lk.sand ? '#8a7650' : th.mode === 'river' ? '#514333' : '#4a3a2a', mid = beach ? mixh(th.land.path, sk.w[1], .3) : lk.sand ? '#a8925f' : th.mode === 'river' ? '#78634a' : '#7a6248';
  k.scale(d, d); const g = k.createLinearGradient(0, 0, 0, hh), top = beach ? 40 / hh : 0;
  g.addColorStop(0, mixh(tn(mid), sk.w[0], .36)); g.addColorStop(Math.min(.9, top + .06), mixh(tn(mid), sk.w[0], .3)); g.addColorStop(Math.min(.95, top + .22), mixh(tn(mid), sk.w[1], .1)); g.addColorStop(Math.min(.97, top + .5), tn(mixh(mid, near, .6))); g.addColorStop(1, tn(near)); k.fillStyle = g; k.fillRect(0, 0, W, hh);
  /* long thin gleams and darker damp streaks */
  for (let i = 0; i < 120; i++) { const u = r(), y = hh * (top + (1 - top) * u * u), wd = W * (.06 + r() * .3) * (.5 + u), x = r() * W, th2 = 1 + u * 5 * r(); E(k, x, y, wd, th2, i % 3 ? rgba(mixh(sk.w[0], '#ffffff', .15), .06 + r() * .13 + (1 - u) * .12) : `rgba(24,18,12,${(.05 + r() * .1).toFixed(3)})`); }
  if (th.bank) { const hz = k.createLinearGradient(0, 0, 0, hh * .3); hz.addColorStop(0, rgba(sk.fog, .62)); hz.addColorStop(.35, rgba(sk.fog, .28)); hz.addColorStop(1, rgba(sk.fog, 0)); k.fillStyle = hz; k.fillRect(0, 0, W, hh * .3); }   // banks fade into the distance the same way the shore does
  if (!beach) vign(k, 0, -G.hy, W, hh);
  tideGrain(k, c, d, .5);
  return c;
}
/* which things lie on these flats */
const TIDE_MIX = {
  bay: [['oy', 1.6], ['eg', 2.6], ['pl', 2], ['sh', 1.6], ['rv', 1.4], ['rp', 1.2]],
  3: [['eg', 8], ['pl', 1.6], ['sh', .8], ['rv', 1.2], ['oy', .5]],
  4: [['oy', 7], ['sh', 2], ['pl', 1.4], ['eg', 1], ['rv', 1.1]],
  21: [['sh', 2], ['pl', 2], ['rv', 1.2], ['eg', 1.4], ['rp', 2], ['oy', .6]],
  sand: [['sh', 3], ['pl', 1.6], ['rp', 3], ['eg', 1], ['kp', 1]],
  marsh: [['eg', 2], ['sh', 1.6], ['pl', 2], ['pb', 1], ['oy', .5], ['rp', 1]],
  river: [['pb', 4], ['pl', 1.2], ['rp', 1.4]],
  beach: [['rp', 4], ['sh', 2.2], ['pl', 2], ['rv', 1], ['kp', 1.6]]
};
function tideSetup(th) {
  const T = TIDE, W = G.W, H = G.H, lk = th.lk, r = rng(th.seed * 31 + 7), beach = th.mode === 'beach';
  T.th = th; T.w = W; T.h = H; T.d = G.dpr; T.art = tideArt(th); T.top = beach ? G.hy - 40 : G.hy; T.mud = tideMud(th, W, H - T.top);
  { const d = T.mud.width / W, full = mkc(W * d, H * d); full.getContext('2d').drawImage(T.mud, 0, Math.round(T.top * d)); let ok = false; T.pat = ctx.createPattern(full, 'no-repeat'); try { if (T.pat.setTransform && typeof DOMMatrix === 'function') { T.pat.setTransform(new DOMMatrix([1 / d, 0, 0, 1 / d, 0, 0])); ok = true; } } catch (e) { }
    if (!ok && d !== 1) { const one = mkc(W, H); one.getContext('2d').drawImage(full, 0, 0, W, H); T.pat = ctx.createPattern(one, 'no-repeat'); } T.mud = null; }      // the flats are filled with this picture as a pattern (no clipping needed)
  T.sx = th.seaX; T.s2 = th.sea2;                         // the beach's own waterlines (high water)
  const mixName = beach ? 'beach' : TIDE_MIX[th.ti] ? th.ti : lk.sand ? 'sand' : lk.marsh ? 'marsh' : th.mode === 'river' ? 'river' : 'bay';
  T.mix = TIDE_MIX[mixName].map(e => [T.art[e[0]], e[1]]); T.tw = T.mix.reduce((a, b) => a + b[1], 0);
  T.wet = rgba(mixh(sk0(th), '#ffffff', .12), .3); T.shal = rgba(mixh(th.mode === 'river' ? '#665743' : '#6e604b', th.sky.w[1], .35), 1);
  const regs = T.regs = [], mk = o => { o.z = new Float32Array(TIDE_N + 8); o.a = new Float32Array(TIDE_N + 8); o.b = new Float32Array(TIDE_N + 8); o.ja = new Float32Array(TIDE_N + 8); o.jb = new Float32Array(TIDE_N + 8); o.sd = regs.length * 41.3 + r() * 20; regs.push(o); };
  if (beach) {
    const rough = th.sky.rain === 2 ? 2 : th.sky.wind > .9 ? 1 : 0; T.rec = 2.7; T.rec2 = T.s2 ? (T.s2 < 5 ? Math.max(0, 4.96 - T.s2) : 2.2) : 0;
    mk({ sg: 1, kind: 2, hi: T.sx + .22 + rough * .2 + .1, rec: T.rec, out: T.sx + .22 + rough * .2 + .55, n1: .22, n2: .1, span: T.rec + .5, cnt: 3, dsc: 1 });
    if (T.s2) { const amp = .22 + (T.s2 < 5 ? 2 : 0) * .2; mk({ sg: -1, kind: 2, hi: -(T.s2 - amp - .1), rec: T.rec2, out: -(T.s2 - amp - .55), n1: .2, n2: .1, span: T.rec2 + .5, cnt: T.rec2 > 1 ? 3 : 1, dsc: 1 }); }
  } else if (th.bank) {
    const wid = lk.marsh ? .95 : lk.sand ? .95 : .42, lo = Math.max(1.85, th.bank - wid);
    for (const sg of [-1, 1]) mk({ sg, kind: 1, lo, out: th.bank + .01, n1: .7, n2: .3, span: th.bank - lo, cnt: wid > .6 ? 2 : 1, dsc: wid > .6 ? .62 : .42 });
  } else {
    let a = 2.15 + r() * .3, b = 2.75 + r() * .9; if (th.ti === 21) { a = 3.1; b = 5.3; } else if (r() < .5) { const t = a; a = b; b = t; }
    mk({ sg: -1, kind: 0, lo: a, out: 70, n1: 1.7, n2: .55, span: 6, cnt: 3, dsc: 1 }); mk({ sg: 1, kind: 0, lo: b, out: 70, n1: 1.7, n2: .55, span: 6, cnt: 3, dsc: 1 });
  }
}
const sk0 = th => th.sky.w[0], TIDE_N = 76, TIDE_ZF = 46;
/* where the water's edge and the far side of the flat lie along one side, for every slice in view */
function tideEdges(g, n0, sp, L) {
  const dist = G.dist, k0 = g.kind; let c = 0;
  const base = k0 === 0 ? g.lo + 2.75 * L + 40 * Math.pow(L, 6) : k0 === 2 ? g.hi - g.rec * (1 - L) : 0;
  for (let j = 0; j <= TIDE_N + 3; j++) {
    const n = n0 + j, zr = n * sp - dist + 1.1, far = j > TIDE_N, z = far ? (k0 === 2 ? 27 : [60, 120, 480][j - TIDE_N - 1]) : zr; if (far ? k0 === 2 && j > TIDE_N + 1 : zr > (k0 === 2 ? 26.9 : TIDE_ZF)) { g.ja[j] = 1e6; continue; }      // the beach ground ends where the far view takes over
    const tp = far ? 0 : k0 === 2 ? 1 - tideSm((z - 19) / 7) : 1 - tideSm((z - 30) / (TIDE_ZF - 30)), open = z > 13 ? (z - 13) * .11 : 0, v1 = tideVn(n * .09 + g.sd) - .5, v2 = tideVn(n * .31 + g.sd * 1.7) - .5; let a, b = g.out;
    if (k0 === 0) { const cove = tideSm((tideVn(n * .06 + g.sd * 2.3) - .6) / .25) * 2.4; a = base + open + ((v1 + .32) * g.n1 + v2 * g.n2 + cove) * tp * (1 + L * 2.5); if (a < 2.3) a = 1.9 + .4 * Math.exp((a - 2.3) * 2.5); }      // an uneven edge with coves; never nearer than the lanes
    else if (k0 === 1) a = g.lo + (g.out - g.lo) * clamp(.16 + 1.06 * L + (v1 * g.n1 + v2 * g.n2) * .42 * (.25 + .75 * tp), 0, 1);
    else { a = base; b = g.out + (v1 * g.n1 + v2 * g.n2) * 2 * tp; if (b < a) b = a; }
    g.ja[j] = a; g.jb[j] = b;
    if (!far && zr < 1.3) { if ((n + 1) * sp - dist + 1.1 < 1.3) continue; }
    g.z[c] = Math.max(z, 1.3); g.a[c] = a; g.b[c] = b; c++;
  }
  g.c = c;
}
/* a band along the flat, from da past the water's edge to db past it (db null: right across the flat) */
function tideBand(g, da, db, mn) {
  const c = g.c, sg = g.sg; if (c < 2) return;
  for (let i = 0; i < c; i++) { let u = g.a[i] + da; if (u > g.b[i]) u = g.b[i]; if (mn && u < mn) u = mn; const z = g.z[i], x = PX(sg * u, z), y = PY(z); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
  for (let i = c - 1; i >= 0; i--) { let u = db == null ? g.b[i] : g.a[i] + db; if (u > g.b[i]) u = g.b[i]; if (mn && u < mn) u = mn; const z = g.z[i]; ctx.lineTo(PX(sg * u, z), PY(z)); }
  ctx.closePath();
}
function tideDraw() {
  const th = G.th; if (!tideOn(th) || !G.W) return; const T = TIDE;
  if (T.th !== th || T.w !== G.W || T.h !== G.H || T.d !== G.dpr) tideSetup(th);
  const L = T.L, W = G.W, H = G.H, sp = .62, n0 = Math.floor(G.dist / sp), t = G.reduce ? 0 : G.t, lite = !!FX.lite, beach = th.mode === 'beach';
  const A = beach || th.bank ? 1 : 1 - tideSm((L - .84) / .13); T.vis = 0; if (A <= .004) return;
  if (!beach && th.bank && L >= .999) return;
  const regs = T.regs; for (const g of regs) tideEdges(g, n0, sp, L); T.vis = beach ? 0 : A; T.n0 = n0;
  ctx.save();
  if (!beach) {                                             /* shallow water over the mud, just off the edge */
    ctx.globalAlpha = A * .26; ctx.fillStyle = T.shal; ctx.beginPath(); for (const g of regs) tideBand(g, g.kind ? -.2 : -.6, 0, 1.56); ctx.fill();
    if (!lite) { ctx.globalAlpha = A * .3; ctx.beginPath(); for (const g of regs) tideBand(g, g.kind ? -.09 : -.24, 0, 1.56); ctx.fill(); }
  }
  ctx.globalAlpha = A; ctx.fillStyle = T.pat; ctx.beginPath(); for (const g of regs) tideBand(g, 0, null); ctx.fill();
  if (beach) { ctx.globalAlpha = .4; ctx.fillStyle = G.gr.wet; ctx.beginPath(); for (const g of regs) { const c = g.c, sg = g.sg; for (let i = 0; i < c; i++) { const z = g.z[i], x = PX(sg * g.b[i], z), y = PY(z); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } for (let i = c - 1; i >= 0; i--) { const z = g.z[i]; ctx.lineTo(PX(sg * (g.b[i] + .3), z), PY(z)); } ctx.closePath(); } ctx.fill(); }   // damp sand at the top of the wet
  else {                                                    /* the wet shine where the water has just left, and the lapping edge */
    ctx.globalAlpha = A; ctx.fillStyle = T.wet; ctx.beginPath(); for (const g of regs) tideBand(g, 0, g.kind ? .12 : .34); ctx.fill();
    ctx.globalAlpha = A * .42; ctx.fillStyle = '#fff'; ctx.beginPath(); if (!lite) for (const g of regs) { const c = g.c, sg = g.sg; for (let i = 0; i < c - 5; i++) { const z = g.z[i], z2 = g.z[i + 1]; if (z > 15 || hash(i + n0 + g.sd) < .42) continue; const lap = .02 * Math.sin(t * .9 + (i + n0) * 1.9), a = g.a[i], a2 = g.a[i + 1]; if (g.b[i] - a < .05) continue; const y = PY(z), y2 = PY(z2); ctx.moveTo(PX(sg * (a - .03 + lap), z), y); ctx.lineTo(PX(sg * (a + .012 + lap), z), y); ctx.lineTo(PX(sg * (a2 + .012 + lap), z2), y2); ctx.lineTo(PX(sg * (a2 - .03 + lap), z2), y2); ctx.closePath(); } } ctx.fill();
  }
  /* things lying on the flats: each keeps its own spot, and shows as the water leaves it */
  const hid = 1 - T.hide, hill = RD.hill; ctx.imageSmoothingQuality = 'low';
  for (let j = 40; j >= 0; j--) {
    const n = n0 + j, z1 = n * sp - G.dist + 1.1; if (z1 < 2.4 || z1 > ZFAR - .4) continue; const af = clamp((ZFAR - z1) / 5, 0, 1) * A;
    for (const g of regs) {
      const ea = g.ja[j], eb = g.jb[j], cnt = lite || z1 > 15 ? 1 : g.cnt; if (ea > 1e5 || eb - ea < .08) continue;
      for (let k = 0; k < cnt; k++) {
        const hs = hash(n * 3.17 + k * 7.31 + g.sd), u = (g.kind === 2 ? g.hi - g.rec - .1 : g.lo + .08) + g.span * frac(hs * 13.3); if (u < ea) continue;
        const z = z1 + frac(hs * 31.7) * sp, s = S(z), xs = PX(g.sg * u, z); if (xs < -90 || xs > W + 90) continue;
        let p = frac(hs * 57.1) * T.tw, e = T.mix[0]; for (const it of T.mix) { p -= it[1]; if (p <= 0) { e = it; break; } }
        const arr = e[0], d0 = arr[(hs * 97 | 0) % arr.length], sc = (.78 + frac(hs * 91.3) * .5) * g.dsc * (d0.wide && g.kind === 1 ? .6 : 1), hw = d0.ww * sc * (d0.wide ? .5 : .36);
        let al = clamp((u - hw - ea) / .3, 0, 1) * clamp((eb - u - hw * .4) / .2, 0, 1) * af; if (d0.shell) al *= hid; if (al < .04) continue;
        if (hill && hidden(z) > 1) continue;
        const w = d0.ww * sc * s, h = d0.wh * sc * s, far = z > 8.5 ? 1 : 0; ctx.globalAlpha = al; ctx.drawImage((d0.dir && g.sg > 0 ? d0.fl : d0.lv)[far], xs - w / 2, PY(z) - h * .5, w, h);
      }
    }
  }
  ctx.restore(); ctx.imageSmoothingQuality = 'high';
}
/* laid in straight after the ground and before anything standing on it; on the beach the sea itself draws back first */
{ const dg0 = drawGround; drawGround = function () {
  const th = G.th, T = TIDE; let moved = false;
  if (tideOn(th) && th.mode === 'beach' && G.W) { if (T.th !== th || T.w !== G.W || T.h !== G.H || T.d !== G.dpr) tideSetup(th); const k = 1 - T.L; th.seaX = T.sx - T.rec * k; if (T.s2) th.sea2 = T.s2 + T.rec2 * k; moved = true; }
  dg0();
  if (moved) { th.seaX = T.sx; th.sea2 = T.s2; }
  tideDraw();
}; }

/* ---------- 1.1 polish ---------- */
/* fine grain laid at the screen's own sharpness (the shared grain picture, never blown up into blotches on a sharp screen) */
function tideGrain(k, c, d, a) {
  const gs = d >= 2.5 ? 1.5 : 1; k.save(); k.setTransform(gs, 0, 0, gs, 0, 0); k.globalCompositeOperation = 'source-over'; k.globalAlpha = a; k.fillStyle = grainPat(k); k.fillRect(0, 0, c.width / gs + 1, c.height / gs + 1); k.restore();
}
/* the open water, painted once into the ground picture (world.js buildCaches calls this in place of its plain grain):
   long soft swells of deeper and lighter water, and fine ripple lines that crowd together toward the horizon. No sun path, no glitter. */
function tideWater(q, W, gh, th) {
  const sk = th.sky, r = rng(th.seed * 3 + 41), K = G.K, lp = G.lanePx * ZH, lite = mixh(sk.w[0], '#ffffff', .2), dark = mixh(sk.w[2], '#04101a', .3), soft = sk.mist ? .7 : 1;
  for (let i = 0; i < 34; i++) {                              /* swells */
    const z = 2 + 30 * r() * r(), y = K / z, s = lp / z, w = Math.min(W * .9, s * (1.2 + r() * 2.6)), h = Math.max(.8, s * (.022 + r() * .03)), x = r() * W;
    const nf = clamp((z - 1.6) / 4, .3, 1) * soft; E(q, x, y, w, h, i % 2 ? rgba(dark, (.05 + r() * .05) * nf) : rgba(lite, (.035 + r() * .04) * nf));
  }
  for (let i = 0; i < 520; i++) {                             /* ripples: a dark trough with a thin light crest above it */
    const u = r(), z = 2.7 + 70 * Math.pow(u, 2.1), y = K / z; if (y < 1.2) { r(); r(); r(); continue; }
    const s = lp / z, w = Math.min(70, s * (.08 + r() * .3)), h = clamp(s * .0065, .35, 1.5), x = r() * W, a = (.09 + r() * .12) * clamp((z - 2.2) / 4.5, .3, 1) * clamp(16 / z, .4, 1) * soft;
    E(q, x, y + h * 1.1, w, h, rgba(dark, a)); E(q, x - w * .08, y, w * .8, h * .8, rgba(lite, a * .8));
  }
  tideGrain(q, q.canvas, G.dpr, .25);
}
/* the mirror picture of the far shore is laid on the water; the sun's own mirror image is taken out of it first (no sun on the water) */
function tideNoSun(rk, rf, bh, H) {
  const sk = G.th.sky; if (!sk.sun || G.sunX == null) return; const w = rf.width, h = rf.height, ky = h / (bh * .6), y = (bh - G.sunY) * ky, sr = H * (sk.sun[1] > .6 ? .044 : .032), R = sr * 3.4; if (y > h + R) return;
  const m = mkc(w, h), mk = m.getContext('2d'); mk.translate(G.sunX, y); mk.scale(1, ky); const g = mk.createRadialGradient(0, 0, sr * 1.7, 0, 0, R); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); mk.fillStyle = g; mk.fillRect(-R, -R, R * 2, R * 2);
  /* in its place: the sky and shore found just to the left and right of it, drawn across the gap and blended from one side to the other */
  const xl = clamp(Math.round(G.sunX - R), 0, w - 1), xr = clamp(Math.round(G.sunX + R), 0, w - 1), t = mkc(w, h), k = t.getContext('2d'), t2 = mkc(w, h), k2 = t2.getContext('2d');
  k.drawImage(rf, xl, 0, 1, h, G.sunX - R, 0, R * 2, h); k2.drawImage(rf, xr, 0, 1, h, G.sunX - R, 0, R * 2, h);
  { const lg = k2.createLinearGradient(G.sunX - R, 0, G.sunX + R, 0); lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(1, 'rgba(0,0,0,1)'); k2.globalCompositeOperation = 'destination-in'; k2.fillStyle = lg; k2.fillRect(0, 0, w, h);
    k.globalCompositeOperation = 'destination-out'; k.fillStyle = lg; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'lighter'; k.drawImage(t2, 0, 0); }
  k.globalCompositeOperation = 'destination-in'; k.drawImage(m, 0, 0);
  rk.save(); rk.globalCompositeOperation = 'destination-out'; rk.drawImage(m, 0, 0); rk.globalCompositeOperation = 'lighter'; rk.drawImage(t, 0, 0); rk.restore();
}
/* how far up on bare ground a spot lies, in lane-widths (0 or less: it is in the water) */
function tideDry(x, z) {
  const T = TIDE; if (!(T.vis > .5)) return -1; const f0 = (z - 1.1 + G.dist) / .62 - T.n0, j = Math.floor(f0), f = f0 - j; if (j < 0 || j >= TIDE_N) return -1;
  const sg = x < 0 ? -1 : 1, u = x * sg; for (const g of T.regs) if (g.sg === sg) { const a = g.ja[j], a2 = g.ja[j + 1]; return a > 1e5 || a2 > 1e5 || u > g.jb[j] + .05 ? -1 : u - (a + (a2 - a) * f); }
  return -1;
}
/* things made for the water (floating birds, plants and posts with a reflection) that the tide has left on the bare flats:
   the swimmers go, and whatever stands there loses its reflection */
{ const ds0 = drawSprite; drawSprite = function (o) {
  const sp = o.sp;
  if (sp && sp.wat && TIDE.vis > .5 && G.th.water) {
    const dry = tideDry(o.x, o.z) - .04;
    if (dry > 0) {
      if (sp.bob) { const f = 1 - dry / .2; if (f <= .03 || o.z > ZFAR - 3) return; ctx.globalAlpha = f; ds0(o); ctx.globalAlpha = 1; return; }      // ds0 can return before it draws (off the side of the screen): the fade must not carry over to the traveller
      if (!o.ns) { o.ns = true; ds0(o); o.ns = false; return; }
    }
  }
  ds0(o);
}; }
/* rain on the water: rings that lie flat on the surface and open out, nearer ones larger, each with a small splash as the drop lands.
   (world.js leaves its plain rings to the land trails.) */
const TIDE_RB = new Float32Array(24 * 5);
function tideRain() {
  const th = G.th; if (!th || !th.water || !th.sky || !th.sky.rain || G.reduce || !G.run) return;
  const t = G.t, W = G.W, H = G.H, hy = G.hy, K = G.K, lp = G.lanePx * ZH, storm = th.sky.rain === 2, n = FX.lite ? 8 : storm ? 18 : 13, y0 = hy + K / 20, bk = th.bank ? th.bank - .12 : 0, cx = PX(G.px, ZP), cy = PY(ZP), cs = lp / ZP, dry = TIDE.vis > .5, B = TIDE_RB;
  let m = 0;
  for (let i = 0; i < n; i++) {                             /* where each ring is now */
    const T = .62 + hash(i * 3.1 + 1) * .4, v = t / T + hash(i * 7.7 + 2), fv = Math.floor(v), p = v - fv, c = fv * 13.37 + i * 7.1, u = hash(c + .5), y = y0 + (H + 8 - y0) * u * Math.sqrt(u), z = K / (y - hy), s = lp / z, x = hash(c) * (W + 40) - 20, rr = s * (.02 + .12 * p);
    if (rr < 1.2) continue;
    if (bk || dry) { const wx = (x - W / 2) / s + G.camX; if (bk ? Math.abs(wx) > bk : tideDry(wx, z) > 0) continue; }
    if (Math.abs(x - cx) < cs * .34 && y > cy - cs * .66 && y < cy + cs * .12) continue;      /* not on top of the traveller */
    B[m] = x; B[m + 1] = y; B[m + 2] = rr; B[m + 3] = clamp(.7 * K / (z * lp), .12, .4); B[m + 4] = p; m += 5;
  }
  if (!m) return; ctx.lineCap = 'butt';
  for (let pass = 0; pass < 2; pass++) {                    /* two strokes: fresh rings bright, older ones faint */
    ctx.beginPath(); let any = false;
    for (let q = 0; q < m; q += 5) {
      const p = B[q + 4]; if ((p < .42 ? 0 : 1) !== pass) continue; const x = B[q], y = B[q + 1], rr = B[q + 2], fl = B[q + 3];
      ctx.moveTo(x + rr, y); ctx.ellipse(x, y, rr, rr * fl, 0, 0, TAU);
      if (p > .25 && rr > 8) { ctx.moveTo(x + rr * .5, y); ctx.ellipse(x, y, rr * .5, rr * .5 * fl, 0, 0, TAU); }
      if (p < .16 && rr > 2.4) { const hh = rr * 1.6 * (1 - p * 5); ctx.moveTo(x, y); ctx.lineTo(x, y - hh); }      /* the drop's small splash */
      any = true;
    }
    if (any) { ctx.strokeStyle = pass ? 'rgba(230,241,249,.26)' : 'rgba(238,246,252,.62)'; ctx.lineWidth = pass ? 1.1 : 1.4; ctx.stroke(); }
  }
}
(G.hooks || (G.hooks = [])).push(tideRain);

