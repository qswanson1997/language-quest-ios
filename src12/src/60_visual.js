/* ===== Language Quest 1.2 — fonts on the canvas, Large-text hint, storm water (visual) =====
   HOW TO SHOW A NATIVE-LANGUAGE WORD: on a page, put the whole word in class="word" or "nw" (or leave it in the normal text font), never in a heading font (--fd);
   on a canvas, set the font with FONT. Both start with "LQ Sans", which is carried inside this file (00_fonts.css) and holds every letter and mark. */

/* --- fonts: text on a page redraws by itself when a font arrives; text on a canvas does not. So the fonts are asked for at once, and any sign that was
       drawn in the first moments, before they were ready, is drawn again. --- */
const LQFonts = {
  ready: false, early: [],
  redo() {
    this.ready = true;
    if (this.early.length) {
      const now = new Map(); for (const e of this.early) now.set(e.c, e); this.early = [];
      const fix = g => { if (g && g.signs) g.signs.forEach((c, i) => { const e = now.get(c); if (e) try { g.signs[i] = makeSign(e.a[0], e.a[1], e.a[2]); } catch (err) { } }); };
      G.objs.forEach(fix); if (G.run) fix(G.run.gate);
    }
    try { G.dirty = 2; hintFit(); cardFit(); } catch (e) { }
  },
  go() {
    const fs = document.fonts; if (!fs || !fs.load) { this.ready = true; return; }
    const t = 'aq\u0313x\u0323\u0259\u0294\u02b7';
    Promise.all(['400', '600', '700', '800'].map(w => fs.load(w + ' 40px "LQ Sans"', t)).concat(fs.load('800 40px "LQ Head"', 'Aa'))).then(() => this.redo(), () => this.redo());
  }
};
{
  const ms0 = makeSign; makeSign = function (opt, kind, state) { const c = ms0(opt, kind, state); if (!LQFonts.ready) LQFonts.early.push({ c, a: [opt, kind, state] }); return c; };
  LQFonts.go();
}

/* --- Large text never makes the hint at the bottom smaller than it is with regular text --- */
{
  const hf0 = hintFit;
  hintFit = function () {
    hf0(); const root = document.documentElement, st = hintEl.style, fsz = () => parseFloat(getComputedStyle(hintEl).fontSize) || 0; st.bottom = '';
    if (!save || !save.big || !hintEl.classList.contains('on') || !root.classList.contains('big')) return;
    const big = fsz(), emc = hud.classList.contains('emc'), keep = [st.fontSize, st.maxWidth, st.padding];
    root.classList.remove('big'); hf0(); const cs = getComputedStyle(hintEl), reg = parseFloat(cs.fontSize) || 0, pad = [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join(' '), bot = cs.bottom, emr = hud.classList.contains('emc');
    root.classList.add('big');
    if (big >= reg) { [st.fontSize, st.maxWidth, st.padding] = keep; hud.classList.toggle('emc', emc); return; }
    st.fontSize = reg + 'px'; st.padding = pad; st.bottom = bot; hud.classList.toggle('emc', emr || emc); st.maxWidth = '';
    if (hud.classList.contains('hasem') && emberEl) { const r = emberEl.getBoundingClientRect(); if (r.width) st.maxWidth = Math.max(90, r.left - hintEl.offsetLeft - 6) + 'px'; }
  };
}

/* --- storm water ---
   washOver(): on Empire Spit in a storm, a thin sheet of water runs up the sand from the sea with a curling foam edge, then drains back and fades (it was a flat bar across the screen).
   sprayDraw(): spray thrown up by a breaking wave: a slanted burst of fine streaks that opens and falls (it was round dots).
   Both are small pictures drawn once and kept; each frame only places them. */
const StormFX = {
  sheet: null, key: '', up: null, fall: null,
  makeSheet(col) {
    const W = 640, H = 200, c = mkc(W, H), k = c.getContext('2d'), r = rng(91), edge = [], N = 46;
    for (let i = 0; i <= N; i++) { const u = i / N, m = Math.pow(Math.sin(u * Math.PI), .42); edge.push([W * (.2 + .7 * m) + (Math.sin(u * 19 + 1) * 17 + Math.sin(u * 43) * 8) * m, H * (.05 + .9 * u) + Math.sin(u * 30) * 3]); }
    const line = (g, dx, sc) => { edge.forEach((p, i) => { const x = p[0] * sc + dx, y = H / 2 + (p[1] - H / 2) * sc; if (i) { const q = edge[i - 1], px = q[0] * sc + dx, py = H / 2 + (q[1] - H / 2) * sc; g.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2); } else g.moveTo(x, y); }); };
    k.beginPath(); k.moveTo(0, H * .05); line(k, 0, 1); k.lineTo(0, H * .95); k.closePath();
    let g = k.createLinearGradient(0, 0, W * .9, 0); g.addColorStop(0, rgba(col, 0)); g.addColorStop(.3, rgba(col, .5)); g.addColorStop(1, rgba(col, .34)); k.fillStyle = g; k.fill();
    const foam = al => { const q = k.createLinearGradient(W * .3, 0, W * .92, 0); q.addColorStop(0, 'rgba(240,246,248,0)'); q.addColorStop(.55, `rgba(240,246,248,${al * .3})`); q.addColorStop(1, `rgba(240,246,248,${al})`); return q; };      // foam gathers at the front of the sheet, not along its sides
    k.lineCap = k.lineJoin = 'round'; k.strokeStyle = foam(.42); k.lineWidth = 15; k.beginPath(); line(k, -6, 1); k.stroke();
    k.strokeStyle = foam(.8); k.lineWidth = 4; k.beginPath(); line(k, 0, 1); k.stroke();
    k.strokeStyle = foam(.45); k.lineWidth = 3; k.setLineDash([34, 15, 12, 22]); k.beginPath(); line(k, -34, .86); k.stroke(); k.lineWidth = 2.4; k.beginPath(); line(k, -84, .7); k.stroke(); k.setLineDash([]);
    for (let i = 0; i < 70; i++) { const p = edge[4 + (r() * (N - 8) | 0)], d = Math.pow(r(), 1.6) * 150; k.fillStyle = `rgba(244,249,250,${(.5 * (1 - d / 170)).toFixed(2)})`; k.beginPath(); k.ellipse(p[0] - 10 - d, p[1] + (r() - .5) * 10, 3 + r() * 9, 1 + r() * 1.8, 0, 0, TAU); k.fill(); }
    k.globalCompositeOperation = 'destination-in'; g = k.createLinearGradient(0, 0, W * .34, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, '#000'); k.fillStyle = g; k.fillRect(0, 0, W, H);
    return c;
  },
  makeSpray(fall) {
    const W = 220, H = 220, c = mkc(150, 150), k = c.getContext('2d'), r = rng(fall ? 27 : 12), bx = W / 2, by = H * .94; k.scale(150 / W, 150 / H); k.lineCap = 'round';
    if (!fall) for (let i = 0; i < 9; i++) { const x = bx + (r() - .5) * 96, y = by - 6 - r() * 46, q = 20 + r() * 22, g = k.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, 'rgba(240,246,250,.2)'); g.addColorStop(1, 'rgba(240,246,250,0)'); k.fillStyle = g; k.fillRect(x - q, y - q, q * 2, q * 2); }
    for (let i = 0; i < (fall ? 120 : 150); i++) {
      const a = (r() + r() - 1) * .95, sp = Math.pow(r(), .7), L = H * (fall ? .3 + .58 * sp : .16 + .7 * sp) * (1 - Math.abs(a) * .42), x = bx + Math.sin(a) * L * .95 + (r() - .5) * 26, y = by - Math.cos(a) * L, dx = Math.sin(a), dy = fall ? .9 : -Math.cos(a), n = fall ? 4 + r() * 7 : 6 + r() * 17 * (1.1 - sp);
      k.strokeStyle = `rgba(${230 + r() * 18 | 0},${240 + r() * 10 | 0},250,${(fall ? .3 + r() * .35 : .28 + r() * .5 * (1.2 - sp)).toFixed(2)})`; k.lineWidth = .9 + r() * (fall ? 1 : 1.7); k.beginPath(); k.moveTo(x, y); k.lineTo(x + (fall ? dx * .5 + .25 : dx) * n, y + dy * n); k.stroke();
    }
    return c;
  }
};
function washOver(n, hs, z, sp, t) {
  const th = G.th, sk = th.sky; if (StormFX.key !== sk.w[1]) { StormFX.key = sk.w[1]; StormFX.sheet = StormFX.makeSheet(sk.w[1]); }
  const right = th.sea2 && hash(n * 3.3 + 1) > .5, e = right ? th.sea2 : -th.seaX, p = G.reduce ? .45 : frac(t * .13 + hs * 9.1), up = p < .34, q = up ? p / .34 : (p - .34) / .66;
  const r = up ? 1 - (1 - q) * (1 - q) : 1 - q * q * .55, a = (up ? Math.min(1, q * 3) : 1 - q * q) * clamp((ZFAR - z) / 4, 0, 1); if (a < .03) return;
  const s = S(z), far = PY(z + 1.35), near = PY(z), len = (e + .35 + hash(n * 5.9) * .8 - .5) * r * 1.12 * s, x = PX(right ? e + .5 : -e - .5, z);
  ctx.globalAlpha = a; if (right) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(StormFX.sheet, 0, far, len, near - far); ctx.restore(); } else ctx.drawImage(StormFX.sheet, x, far, len, near - far); ctx.globalAlpha = 1;
}
function sprayDraw() {
  const th = G.th; if (!th || !th.sky || th.sky.rain !== 2 || G.reduce || G.paused || !(th.water || th.mode === 'beach')) return;
  if (!StormFX.up) { StormFX.up = StormFX.makeSpray(false); StormFX.fall = StormFX.makeSpray(true); }
  const t = G.t, nn = FX.lite ? 2 : 3;
  for (let i = 0; i < nn; i++) {
    const v = t * .36 + i * .27, ph = frac(v), hs = hash(Math.floor(v) * 7 + i * 13), side = hs > .5 ? 1 : -1, z = 4 + frac(hs * 9.7) * 7.5;
    const x = th.water ? side * (th.bank ? th.bank - .25 : 2.3 + frac(hs * 4.1) * 2.5) : (side > 0 && th.sea2 ? th.sea2 + .3 : (th.seaX || -4.4) - .3);
    const s = S(z), X = PX(x, z), Y = PY(z); if (X < -s * 1.5 || X > G.W + s * 1.5) continue;
    /* one picture at a time: the burst going up, then the same water falling; they only overlap for a moment */
    const u = Math.min(1, ph / .4), h = s * (1 + frac(hs * 3.7) * .4) * (1 - (1 - u) * (1 - u)), w = s * (.85 + ph * .5), a1 = ph < .5 ? Math.min(.85, ph * 9, (.5 - ph) * 5) : 0, a2 = ph > .4 ? .75 * Math.min((ph - .4) * 8, (1 - ph) * 1.7, 1) : 0;
    E(ctx, X, Y, s * .5 * (.5 + ph), s * .05, `rgba(240,246,250,${(.3 * (1 - ph)).toFixed(2)})`);
    if (a1 > .04) { ctx.globalAlpha = a1; ctx.drawImage(StormFX.up, X - w / 2, Y - h, w, h * 1.04); }
    if (a2 > .04) { const d = (ph - .4) * (ph - .4) * s * 1.6; ctx.globalAlpha = a2; ctx.drawImage(StormFX.fall, X - w * .55, Y - h + d, w * 1.1, Math.max(1, h - d)); }
    ctx.globalAlpha = 1;
  }
  ctx.globalAlpha = 1;
}
{ const i = G.hooks.indexOf(drawSpray); if (i >= 0) G.hooks[i] = sprayDraw; else G.hooks.push(sprayDraw); }

