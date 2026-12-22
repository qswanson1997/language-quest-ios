/* ===== Word pictures: every picture is drawn in code, in a 100 x 100 box ===== */
const Icons = (() => {
  const TAU = Math.PI * 2, PI = Math.PI;
  const ell = (c, x, y, rx, ry, f, rot = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fillStyle = f; c.fill(); };
  const rr = (c, x, y, w, h, r, f) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = f; c.fill(); };
  const poly = (c, pts, f) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); c.fillStyle = f; c.fill(); };
  const ln = (c, pts, s, w = 3) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
  const curve = (c, fn, s, w = 3) => { c.beginPath(); fn(c); c.strokeStyle = s; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(); };
  const shape = (c, fn, f) => { c.beginPath(); fn(c); c.closePath(); c.fillStyle = f; c.fill(); };
  const st = (c, s, w) => { c.strokeStyle = s; c.lineWidth = w; c.lineJoin = 'round'; c.stroke(); };
  const eye = (c, x, y, r = 1.8) => { ell(c, x, y, r, r, '#15120f'); ell(c, x + r * .3, y - r * .3, r * .35, r * .35, '#fff'); };
  /* smooth closed blob through a list of points */
  const sm = (c, p, f) => shape(c, k => { const n = p.length / 2, m = i => [(p[2 * (i % n)] + p[2 * ((i + 1) % n)]) / 2, (p[2 * (i % n) + 1] + p[2 * ((i + 1) % n) + 1]) / 2]; let a = m(n - 1); k.moveTo(a[0], a[1]); for (let i = 0; i < n; i++) { a = m(i); k.quadraticCurveTo(p[2 * i], p[2 * i + 1], a[0], a[1]); } }, f);
  /* point on a chain of cubic curves [x0,y0, c1x,c1y, c2x,c2y, x1,y1, c1x,c1y, ...], t = 0..1 */
  const bz = (a, t) => { const n = (a.length - 2) / 6, k = Math.min(n - 1, Math.floor(t * n)), u = t * n - k, v = 1 - u, o = k * 6, f = j => v * v * v * a[o + j] + 3 * v * v * u * a[o + 2 + j] + 3 * v * u * u * a[o + 4 + j] + u * u * u * a[o + 6 + j]; return [f(0), f(1)]; };
  const tube = (c, a, n, rf, col, dx = 0, dy = 0, t0 = 0, t1 = 1) => { for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n, p = bz(a, t), r = rf(t); ell(c, p[0] + dx, p[1] + dy, r, r, col); } };
  /* soft ground shadow: kept out of the outline pass (see get) */
  const shadow = (c, x, y, rx, ry) => { (c._sh || (c._sh = [])).push([x, y, rx, ry]); };
  const INK = '#3a2416';

  /* ---- colors: a splat of paint ---- */
  const swatch = (col, edge, hi) => c => {
    ell(c, 86, 80, 6, 5.4, col); st(c, edge, 2.2); ell(c, 14, 20, 4.4, 4, col); st(c, edge, 2); ell(c, 91, 66, 2.8, 2.6, col); st(c, edge, 1.6);
    sm(c, [50, 8, 70, 14, 88, 22, 84, 42, 92, 58, 74, 68, 70, 88, 52, 82, 34, 94, 26, 76, 8, 70, 16, 50, 6, 32, 26, 28, 32, 10], col); st(c, edge, 3);
    c.save(); c.clip(); ell(c, 62, 70, 40, 26, 'rgba(0,0,0,' + (hi > .6 ? .07 : .13) + ')', -.5); c.restore();
    c.save(); c.globalAlpha = hi; ell(c, 36, 32, 13, 6.5, '#fff', -.5); ell(c, 56, 24, 3.6, 2.6, '#fff', -.3); c.restore();
  };
  /* ---- numbers: big numeral + dots in rows of five ---- */
  const DOTC = ['#c2542d', '#2f7f86', '#d99a1c', '#7a4a8a'];
  const num = n => c => {
    const rows = Math.ceil(n / 5), big = n > 20;
    c.fillStyle = INK; c.font = '800 ' + (n > 99 ? 34 : rows > 2 ? 40 : 46) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), 50, big ? 52 : rows > 2 ? 27 : 32);
    if (big) return;
    const gap = rows > 3 ? 10.6 : 14, r = rows > 3 ? 4.4 : 6, y0 = rows === 1 ? 74 : rows === 2 ? 67 : rows === 3 ? 59 : 55, cnt = n <= 5 ? n : 5;
    for (let i = 0; i < n; i++) { const q = Math.floor(i / 5), x = 50 + (i % 5 - (cnt - 1) / 2) * 16.5, y = y0 + q * gap; ell(c, x, y, r, r, DOTC[q % 4]); ell(c, x - r * .3, y - r * .3, r * .3, r * .3, 'rgba(255,255,255,.45)'); }
  };
  /* ---- weather ---- */
  const cloud = (c, x, y, s, f, f2) => { ell(c, x - 16 * s, y + 4 * s, 13 * s, 11 * s, f); ell(c, x, y - 5 * s, 17 * s, 15 * s, f); ell(c, x + 17 * s, y + 3 * s, 14 * s, 12 * s, f); rr(c, x - 27 * s, y + 3 * s, 56 * s, 12 * s, 6 * s, f); if (f2) { rr(c, x - 25 * s, y + 9 * s, 52 * s, 6 * s, 3 * s, f2); ell(c, x - 4 * s, y - 9 * s, 9 * s, 6 * s, 'rgba(255,255,255,.28)', -.3); } };
  const drop = (c, x, y, s, f) => shape(c, k => { k.moveTo(x + 2 * s, y - 8 * s); k.bezierCurveTo(x + 7 * s, y, x + 4.5 * s, y + 6 * s, x, y + 6 * s); k.bezierCurveTo(x - 5 * s, y + 6 * s, x - 5 * s, y, x + 2 * s, y - 8 * s); }, f);
  const rain = c => { cloud(c, 50, 28, 1.15, '#8496a8', '#6c7f92'); [[24, 58], [41, 60], [58, 58], [75, 60], [31, 79], [48, 81], [65, 79]].forEach(p => { drop(c, p[0], p[1], 1.12, '#2f86d6'); ell(c, p[0] - 1.6, p[1] + 1.6, 1.3, 2, 'rgba(255,255,255,.6)'); }); };
  const sun = c => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ln(c, [50 + Math.cos(a) * 31, 50 + Math.sin(a) * 31, 50 + Math.cos(a) * (i % 2 ? 40 : 44), 50 + Math.sin(a) * (i % 2 ? 40 : 44)], '#f0a020', 5.5); } ell(c, 50, 50, 24, 24, '#ffc83a'); st(c, '#e89a1a', 2); ell(c, 43, 43, 9, 7, 'rgba(255,255,255,.5)', -.6); };
  const leaf = (c, x, y, s, rot, f, v) => { c.save(); c.translate(x, y); c.rotate(rot); shape(c, k => { k.moveTo(-10 * s, 0); k.quadraticCurveTo(0, -8 * s, 10 * s, 0); k.quadraticCurveTo(0, 8 * s, -10 * s, 0); }, f); ln(c, [-13 * s, 0, 8 * s, 0], v || 'rgba(60,40,20,.5)', 1.3 * s); c.restore(); };
  const wind = c => {
    const w = (y, x2, cy, col) => curve(c, k => { k.moveTo(8, y); k.bezierCurveTo(34, y - 9, 54, y + 7, x2, y); k.arc(x2, y - cy, cy, PI / 2, -PI * .95, true); }, col, 6);
    w(30, 62, 9, '#6a9fba'); w(52, 80, 10, '#4f86a4'); w(76, 54, 8, '#6a9fba');
    leaf(c, 84, 24, .85, -.5, '#e0902a'); leaf(c, 78, 74, .95, .5, '#c2542d'); leaf(c, 20, 90, .7, -.2, '#6fa55a');
  };
  const flake = (c, x, y, r, col, w) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + PI / 6, ca = Math.cos(a), sa = Math.sin(a); ln(c, [x, y, x + ca * r, y + sa * r], col, w); for (const d of [-1, 1]) { const b = a + d * .75; ln(c, [x + ca * r * .55, y + sa * r * .55, x + ca * r * .55 + Math.cos(b) * r * .34, y + sa * r * .55 + Math.sin(b) * r * .34], col, w * .85); } } };
  const snow = c => { flake(c, 46, 44, 35, '#3f8fd6', 5.6); ell(c, 46, 44, 5.5, 5.5, '#eaf6ff'); flake(c, 84, 82, 11, '#6fb0e6', 3); flake(c, 86, 18, 8, '#6fb0e6', 2.4); flake(c, 14, 86, 8, '#6fb0e6', 2.4); };
  const hail = c => { cloud(c, 50, 24, 1.12, '#6b7c90', '#56677a'); ln(c, [8, 92, 92, 92], '#8a9a78', 4);
    [[26, 52, 6.5], [50, 60, 8], [74, 50, 6], [36, 74, 7], [66, 78, 7.5], [16, 84, 5], [86, 84, 5.4]].forEach(p => { ell(c, p[0], p[1], p[2], p[2], '#f6fbff'); st(c, '#4f84b0', 2.2); ell(c, p[0] + p[2] * .25, p[1] + p[2] * .25, p[2] * .5, p[2] * .5, 'rgba(120,170,210,.35)'); ell(c, p[0] - p[2] * .3, p[1] - p[2] * .3, p[2] * .25, p[2] * .25, '#fff'); });
    curve(c, k => k.arc(36, 92, 9, PI * 1.15, PI * 1.85), '#4f84b0', 1.8); curve(c, k => k.arc(66, 92, 8, PI * 1.15, PI * 1.85), '#4f84b0', 1.8); };
  const lightning = c => { cloud(c, 50, 26, 1.18, '#4e5a6b', '#3c4756'); poly(c, [56, 36, 30, 68, 47, 68, 36, 97, 74, 58, 55, 58, 68, 36], '#ffd62e'); st(c, '#c98a00', 2); ln(c, [14, 60, 20, 70], '#ffd62e', 2.6); ln(c, [86, 66, 80, 76], '#ffd62e', 2.6); };
  /* ---- nature / plants ---- */
  const flame = (c, x, y, s) => {
    shape(c, k => { k.moveTo(x, y - 52 * s); k.bezierCurveTo(x + 30 * s, y - 28 * s, x + 30 * s, y - 4 * s, x, y); k.bezierCurveTo(x - 32 * s, y - 4 * s, x - 22 * s, y - 26 * s, x - 10 * s, y - 34 * s); k.bezierCurveTo(x - 8 * s, y - 26 * s, x - 2 * s, y - 28 * s, x, y - 52 * s); }, '#f0621f');
    shape(c, k => { k.moveTo(x + 2 * s, y - 30 * s); k.bezierCurveTo(x + 17 * s, y - 16 * s, x + 14 * s, y - 2 * s, x, y - 2 * s); k.bezierCurveTo(x - 16 * s, y - 2 * s, x - 10 * s, y - 16 * s, x + 2 * s, y - 30 * s); }, '#ffcc33');
  };
  const fire = c => { shadow(c, 50, 90, 38, 5); c.save(); c.translate(50, 81); c.rotate(.22); rr(c, -36, -6.5, 72, 13, 6, '#6b4025'); ell(c, 35, 0, 3, 5.4, '#c99a66'); c.rotate(-.44); rr(c, -36, -6.5, 72, 13, 6, '#84532f'); ell(c, -35, 0, 3, 5.4, '#d9ae78'); c.restore(); flame(c, 50, 80, 1.3); ell(c, 22, 30, 2.2, 2.2, '#f0a020'); ell(c, 80, 22, 1.8, 1.8, '#f0a020'); ell(c, 74, 40, 1.5, 1.5, '#f0621f'); };
  const stone = c => { shadow(c, 50, 87, 38, 5); sm(c, [50, 22, 76, 26, 92, 48, 88, 72, 66, 86, 34, 86, 12, 74, 10, 50, 26, 30], '#8d939a'); c.save(); c.clip(); ell(c, 60, 82, 44, 16, 'rgba(40,45,55,.22)'); ell(c, 40, 40, 22, 9, 'rgba(255,255,255,.34)', -.3); c.restore(); [[62, 56], [36, 62], [72, 68], [50, 72], [24, 54]].forEach(p => ell(c, p[0], p[1], 2.2, 1.6, 'rgba(50,55,60,.5)')); curve(c, k => { k.moveTo(58, 26); k.quadraticCurveTo(66, 40, 60, 50); }, 'rgba(50,55,60,.35)', 1.6); };
  const gull = (c, x, y, s, col) => curve(c, k => { k.moveTo(x - 8 * s, y - 2 * s); k.quadraticCurveTo(x - 4 * s, y - 7 * s, x, y); k.quadraticCurveTo(x + 4 * s, y - 7 * s, x + 8 * s, y - 2 * s); }, col, 2.2 * s);
  const panel = (c, fn) => { c.save(); c.beginPath(); c.roundRect(6, 8, 88, 84, 14); c.clip(); fn(); c.restore(); c.beginPath(); c.roundRect(6, 8, 88, 84, 14); st(c, 'rgba(58,36,22,.55)', 2.4); };
  const sky = c => panel(c, () => { const g = c.createLinearGradient(0, 8, 0, 92); g.addColorStop(0, '#1f7fdc'); g.addColorStop(1, '#b4e2fa'); c.fillStyle = g; c.fillRect(0, 0, 100, 100);
    ell(c, 78, 24, 10, 10, '#ffd24a'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ln(c, [78 + Math.cos(a) * 13, 24 + Math.sin(a) * 13, 78 + Math.cos(a) * 17, 24 + Math.sin(a) * 17], '#ffd24a', 2.4); }
    cloud(c, 36, 40, .72, '#fff'); cloud(c, 68, 62, .5, '#f4fbff'); gull(c, 24, 66, .8, '#2a4a6a'); gull(c, 42, 74, .6, '#2a4a6a');
    for (let i = 0; i < 9; i++) poly(c, [i * 11 - 2, 94, i * 11 + 4, 82 - (i * 7) % 5, i * 11 + 10, 94], i % 2 ? '#1f6a45' : '#17573a'); });
  const spruce = (c, x = 50, base = 94, s = 1) => { rr(c, x - 4.5 * s, base - 14 * s, 9 * s, 14 * s, 2, '#5d3b22'); for (let i = 0; i < 5; i++) { const y = base - 11 * s - i * 14.5 * s, w = (33 - i * 5.6) * s; shape(c, k => { k.moveTo(x, y - 25 * s); k.lineTo(x + w, y + 1 * s); k.quadraticCurveTo(x + w * .5, y - 4 * s, x, y - 1 * s); k.quadraticCurveTo(x - w * .5, y - 4 * s, x - w, y + 1 * s); }, i % 2 ? '#1f6a45' : '#17573a'); if (s > .5) curve(c, k => { k.moveTo(x - w * .55, y - 6 * s); k.quadraticCurveTo(x - w * .2, y - 12 * s, x - 2 * s, y - 18 * s); }, 'rgba(120,190,130,.4)', 2 * s); } };
  const berryStraw = (c, x, y, s) => { shape(c, k => { k.moveTo(x, y + 22 * s); k.bezierCurveTo(x - 26 * s, y + 2 * s, x - 18 * s, y - 20 * s, x, y - 14 * s); k.bezierCurveTo(x + 18 * s, y - 20 * s, x + 26 * s, y + 2 * s, x, y + 22 * s); }, '#dc2a36'); c.save(); c.clip(); ell(c, x + 10 * s, y + 6 * s, 10 * s, 20 * s, 'rgba(120,0,20,.22)', -.3); ell(c, x - 8 * s, y - 6 * s, 4 * s, 7 * s, 'rgba(255,255,255,.25)', .4); c.restore(); for (let i = 0; i < 8; i++) ell(c, x + ((i * 37) % 22 - 11) * s, y - 7 * s + ((i * 53) % 21) * s * .9, 1.4 * s, 2 * s, '#ffe08a'); for (let i = -2; i <= 2; i++) poly(c, [x, y - 13 * s, x + i * 7 * s - 3 * s, y - 25 * s, x + i * 7 * s + 4 * s, y - 20 * s], '#2e8b45'); ln(c, [x, y - 18 * s, x + 2 * s, y - 27 * s], '#2e8b45', 2.4 * s); };
  const strawberries = c => { leaf(c, 80, 78, 1.5, .6, '#3d8f48', '#2a6a34'); leaf(c, 20, 26, 1.2, 2.5, '#4a9c50', '#2a6a34'); berryStraw(c, 34, 60, 1.25); berryStraw(c, 70, 44, 1.0); };
  const acorn = (c, x, y, s, rot) => { c.save(); c.translate(x, y); c.rotate(rot); shape(c, k => { k.moveTo(-14 * s, 0); k.bezierCurveTo(-15 * s, 20 * s, -5 * s, 27 * s, 0, 30 * s); k.bezierCurveTo(5 * s, 27 * s, 15 * s, 20 * s, 14 * s, 0); }, '#c98a40'); ell(c, -5 * s, 10 * s, 3.2 * s, 9 * s, 'rgba(255,255,255,.3)'); ell(c, 7 * s, 12 * s, 4 * s, 10 * s, 'rgba(110,60,20,.2)'); shape(c, k => { k.moveTo(-17 * s, 2 * s); k.bezierCurveTo(-18 * s, -20 * s, 18 * s, -20 * s, 17 * s, 2 * s); k.bezierCurveTo(8 * s, 6 * s, -8 * s, 6 * s, -17 * s, 2 * s); }, '#6e4524'); for (let i = -2; i <= 2; i++) { curve(c, k => k.arc(i * 6 * s, -4 * s, 3 * s, PI * .1, PI * .9), 'rgba(40,20,8,.45)', 1.2 * s); curve(c, k => k.arc(i * 6 * s + 3 * s, -10 * s, 3 * s, PI * .1, PI * .9), 'rgba(40,20,8,.35)', 1.1 * s); } ln(c, [0, -13 * s, 3 * s, -22 * s], '#6e4524', 3.6 * s); c.restore(); };
  const acorns = c => { c.save(); c.translate(58, 30); c.rotate(-.5); sm(c, [-34, 0, -28, -9, -20, -5, -14, -14, -4, -8, 4, -16, 12, -8, 22, -12, 30, 0, 22, 12, 12, 8, 4, 16, -4, 8, -14, 14, -20, 5, -28, 9], '#5f9a48'); ln(c, [-40, 0, 26, 0], '#3d6e30', 2); c.restore(); acorn(c, 32, 50, 1.22, -.25); acorn(c, 68, 56, 1.05, .3); };
  const salmonberry = c => {
    ln(c, [50, 30, 52, 6], '#5a7a36', 4);
    const lf = (x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); sm(c, [0, 0, 8, -10, 14, -8, 20, -13, 24, -8, 31, -9, 36, 0, 31, 9, 24, 8, 20, 13, 14, 8, 8, 10], '#3d8f48'); ln(c, [0, 0, 32, 0], '#2a6a34', 1.6); for (let i = 1; i < 4; i++) { ln(c, [i * 8, 0, i * 8 + 5, -6], '#2a6a34', 1); ln(c, [i * 8, 0, i * 8 + 5, 6], '#2a6a34', 1); } c.restore(); };
    lf(48, 22, -2.75); lf(54, 22, -.4);
    const R = [[50, 3, 38], [50, 4, 49], [50, 4, 60], [50, 3, 71], [50, 2, 81]], C = ['#f6a83c', '#f28a2e', '#ee6f2a', '#f59a36'];
    let n = 0; R.forEach((r, j) => { for (let i = 0; i < r[1]; i++) { const x = r[0] + (i - (r[1] - 1) / 2) * 12.5, y = r[2] + (i % 2 ? 1.5 : 0); ell(c, x, y, 8, 8, C[(n * 3 + j) % 4]); st(c, 'rgba(170,60,10,.5)', 1.2); ell(c, x - 2.6, y - 2.8, 2.6, 2, 'rgba(255,255,255,.6)'); n++; } });
    for (let i = -2; i <= 2; i++) poly(c, [50, 34, 50 + i * 8 - 4, 26, 50 + i * 8 + 4, 28], '#4c8a3c');
  };
  const camas = c => { curve(c, k => { k.moveTo(50, 96); k.quadraticCurveTo(48, 50, 50, 12); }, '#4d8a3c', 4); curve(c, k => { k.moveTo(47, 96); k.quadraticCurveTo(22, 80, 12, 50); }, '#5a9a46', 4.6); curve(c, k => { k.moveTo(53, 96); k.quadraticCurveTo(80, 84, 90, 58); }, '#5a9a46', 4.6);
    const fl = (x, y, s, r0) => { ln(c, [50, y + 8 * s, x, y], '#4d8a3c', 2.4); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + r0; c.save(); c.translate(x, y); c.rotate(a); shape(c, k => { k.moveTo(1, 0); k.quadraticCurveTo(9 * s, -5 * s, 17 * s, 0); k.quadraticCurveTo(9 * s, 5 * s, 1, 0); }, i % 2 ? '#5b52cc' : '#6a63dc'); ln(c, [3, 0, 13 * s, 0], 'rgba(40,30,130,.5)', 1); c.restore(); } for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + r0 + .5; ell(c, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 1.5 * s, 1.5 * s, '#f6d54a'); } ell(c, x, y, 2.8 * s, 2.8 * s, '#7fb84a'); };
    [[50, 8, 0], [44, 17, -.5], [56, 19, .5]].forEach(b => ell(c, b[0], b[1], 3.4, 7, '#4a44b4', b[2]));
    fl(34, 36, .95, .2); fl(67, 42, 1, .5); fl(33, 62, 1, .4); fl(66, 70, .9, .1); };
  /* ---- people ---- */
  const SKIN = '#b47c54', SKIN2 = '#9a6442', HAIR = '#241a14', GREY = '#d2d0cb';
  const smile = (c, x, y, r, col = '#4a2414') => curve(c, k => k.arc(x, y, r, PI * .18, PI * .82), col, Math.max(1.2, r * .32));
  const person = (c, x, b, h, o = {}) => { const sk = o.skin || SKIN, top = o.top || '#2f7f86', leg = o.leg || '#3b4a6b', w = o.w || 1, la = o.la || [-.25, -.46], ra = o.ra || [.25, -.46], hy = b - h * .885, hr = h * .118;
    for (const s of [-1, 1]) { ell(c, x + s * h * .085 * w + h * .02 * (o.dir || 0), b - h * .025, h * .085, h * .035, o.shoe || '#3a2a20'); rr(c, x + s * h * .085 * w - h * .065 * w, b - h * .47, h * .13 * w, h * .44, h * .05, leg); }
    if (o.skirt) poly(c, [x - h * .16 * w, b - h * .5, x + h * .16 * w, b - h * .5, x + h * .23 * w, b - h * .15, x - h * .23 * w, b - h * .15], o.skirt);
    const arm = (s, a, e) => { const p = [x + s * h * .15 * w, b - h * .74]; if (e) p.push(x + e[0] * h, b + e[1] * h); p.push(x + a[0] * h, b + a[1] * h); ln(c, p, o.sleeve || top, h * .09); ell(c, x + a[0] * h, b + a[1] * h, h * .052, h * .052, sk); };
    arm(-1, la, o.le); arm(1, ra, o.re);
    rr(c, x - h * .18 * w, b - h * .8, h * .36 * w, h * .4, h * .09, top);
    rr(c, x - h * .045, b - h * .84, h * .09, h * .07, 2, o.skin2 || SKIN2);
    ell(c, x, hy, hr, hr * 1.06, sk);
    const hc = o.hair || HAIR; shape(c, k => { k.arc(x, hy - hr * .12, hr * 1.06, PI * (o.back ? .85 : 1.02), PI * (o.back ? .15 : -.02)); }, hc); if (o.back) ell(c, x, hy - hr * .1, hr * 1.04, hr * 1.02, hc);
    if (o.bun) ell(c, x, hy - hr * 1.15, hr * .5, hr * .42, hc);
    if (!o.back) { const ex = hr * .4; ell(c, x - ex, hy + hr * .12, hr * .12, hr * .14, '#1c120c'); ell(c, x + ex, hy + hr * .12, hr * .12, hr * .14, '#1c120c'); smile(c, x, hy + hr * .28, hr * .42, o.ink); }
  };
  /* a grown man, head and shoulders: short hair, a short beard, a plain work shirt (redrawn for 1.2: the small standing figure read as "a person") */
  const man = c => { const SH = '#2f7f86', BD = '#33241b';
    shape(c, k => { k.moveTo(1, 104); k.bezierCurveTo(1, 80, 16, 74, 38, 69); k.lineTo(62, 69); k.bezierCurveTo(84, 74, 99, 80, 99, 104); }, SH); c.save(); c.clip(); ell(c, 92, 98, 24, 26, 'rgba(10,40,50,.24)'); curve(c, k => { k.moveTo(19, 104); k.quadraticCurveTo(21, 92, 18, 86); }, 'rgba(10,40,50,.4)', 1.8); curve(c, k => { k.moveTo(81, 104); k.quadraticCurveTo(79, 92, 82, 86); }, 'rgba(10,40,50,.4)', 1.8); c.restore();
    shape(c, k => { k.moveTo(39, 56); k.lineTo(61, 56); k.lineTo(62, 72); k.quadraticCurveTo(50, 84, 38, 72); }, SKIN2);
    poly(c, [38, 67, 28, 73, 38, 87, 50, 78], '#256a70'); poly(c, [62, 67, 72, 73, 62, 87, 50, 78], '#256a70'); ln(c, [50, 80, 50, 104], 'rgba(10,40,50,.5)', 1.6); ell(c, 50, 90, 1.6, 1.6, '#dfeeee'); ell(c, 50, 99, 1.6, 1.6, '#dfeeee');
    ell(c, 27.6, 41, 3.8, 6, SKIN); ell(c, 72.4, 41, 3.8, 6, SKIN); ell(c, 27.8, 41.6, 1.8, 3.4, SKIN2); ell(c, 72.2, 41.6, 1.8, 3.4, SKIN2);
    shape(c, k => { k.moveTo(28.6, 30); k.bezierCurveTo(28, 6, 72, 6, 71.4, 30); k.lineTo(71, 46); k.bezierCurveTo(70, 60, 60, 68, 50, 68); k.bezierCurveTo(40, 68, 30, 60, 29, 46); }, SKIN);
    c.save(); shape(c, k => { k.moveTo(28.8, 44); k.bezierCurveTo(30, 60, 39, 68, 50, 68); k.bezierCurveTo(61, 68, 70, 60, 71.2, 44); k.bezierCurveTo(68, 52, 65, 53, 60, 50.6); k.quadraticCurveTo(50, 47.6, 40, 50.6); k.bezierCurveTo(35, 53, 32, 52, 28.8, 44); }, 'rgba(51,36,27,.26)'); c.restore();
    shape(c, k => { k.moveTo(50, 50); k.bezierCurveTo(45, 47.6, 40, 49.4, 38, 55); k.quadraticCurveTo(44, 53.6, 50, 53.8); k.quadraticCurveTo(56, 53.6, 62, 55); k.bezierCurveTo(60, 49.4, 55, 47.6, 50, 50); }, BD); shape(c, k => { k.moveTo(43.4, 63); k.quadraticCurveTo(50, 65, 56.6, 63); k.quadraticCurveTo(56, 70, 50, 70); k.quadraticCurveTo(44, 70, 43.4, 63); }, BD);
    shape(c, k => { k.moveTo(41.6, 55.4); k.quadraticCurveTo(50, 54, 58.4, 55.4); k.quadraticCurveTo(50, 63.4, 41.6, 55.4); }, '#fff'); curve(c, k => { k.moveTo(41.6, 55.4); k.quadraticCurveTo(50, 63.4, 58.4, 55.4); }, '#8e4a38', 1.7);
    shape(c, k => { k.moveTo(27.4, 38); k.bezierCurveTo(22, 4, 44, 2, 54, 4); k.bezierCurveTo(74, 4, 77, 20, 72.6, 38); k.lineTo(70, 30); k.bezierCurveTo(68, 22, 62, 21, 54, 21); k.bezierCurveTo(44, 21, 34, 21, 30.4, 29); }, HAIR); curve(c, k => { k.moveTo(36, 12); k.quadraticCurveTo(48, 6, 60, 10); }, 'rgba(255,255,255,.16)', 2.4);
    for (const x of [40.6, 59.4]) { ell(c, x, 38, 2.5, 2.8, '#1c120c'); ell(c, x + .8, 37, .8, .8, '#fff'); } ln(c, [35.6, 31.6, 45, 31], HAIR, 2.8); ln(c, [55, 31, 64.4, 31.6], HAIR, 2.8); curve(c, k => { k.moveTo(50, 37); k.quadraticCurveTo(47, 45.6, 50.8, 46); }, SKIN2, 2); };
  const grandmother = c => {
    shape(c, k => { k.moveTo(4, 104); k.bezierCurveTo(4, 78, 26, 72, 40, 70); k.lineTo(60, 70); k.bezierCurveTo(74, 72, 96, 78, 96, 104); }, '#8e4a6e');
    poly(c, [40, 70, 50, 86, 60, 70], '#f1e6d0'); ln(c, [40, 70, 50, 86, 60, 70], '#7a3c5c', 2.4); ell(c, 50, 93, 2, 2, '#f3d9a0');
    rr(c, 42, 60, 16, 14, 4, SKIN2);
    ell(c, 50, 13, 12, 9, GREY); st(c, '#a9a7a2', 1.6); ell(c, 50, 42, 27, 27, GREY);
    ell(c, 50, 46, 21, 23.5, SKIN); ell(c, 29, 48, 3.4, 5, SKIN); ell(c, 71, 48, 3.4, 5, SKIN);
    shape(c, k => { k.moveTo(27, 48); k.bezierCurveTo(23, 12, 77, 12, 73, 48); k.bezierCurveTo(68, 34, 60, 27, 50, 26); k.bezierCurveTo(40, 27, 32, 34, 27, 48); }, GREY);
    curve(c, k => { k.moveTo(50, 20); k.quadraticCurveTo(40, 22, 33, 32); }, '#b3b1ac', 1.6); curve(c, k => { k.moveTo(50, 20); k.quadraticCurveTo(60, 22, 67, 32); }, '#b3b1ac', 1.6);
    ell(c, 37, 56, 4.6, 3.2, 'rgba(215,95,80,.4)'); ell(c, 63, 56, 4.6, 3.2, 'rgba(215,95,80,.4)');
    curve(c, k => k.arc(41, 49, 3.2, PI * 1.15, PI * 1.85), '#1c120c', 2); curve(c, k => k.arc(59, 49, 3.2, PI * 1.15, PI * 1.85), '#1c120c', 2);
    for (const x of [41, 59]) { c.beginPath(); c.arc(x, 47.5, 7.4, 0, TAU); c.fillStyle = 'rgba(255,255,255,.2)'; c.fill(); st(c, '#5a3d2e', 1.8); } ln(c, [48.4, 47, 51.6, 47], '#5a3d2e', 1.8); ln(c, [33.6, 46.5, 29, 45], '#5a3d2e', 1.6); ln(c, [66.4, 46.5, 71, 45], '#5a3d2e', 1.6);
    curve(c, k => k.arc(50, 56, 8, PI * .15, PI * .85), '#5a2414', 2.4); curve(c, k => k.arc(38.5, 60, 4, PI * 1.6, PI * 2.1), 'rgba(90,50,30,.45)', 1.2); curve(c, k => k.arc(61.5, 60, 4, PI * .9, PI * 1.4), 'rgba(90,50,30,.45)', 1.2);
  };
  /* a child between its two grandparents, the child in full colour with the gold ring's light and the arrow (redrawn for 1.2) */
  const grandchild = c => { shadow(c, 50, 95, 42, 4);
    const pale = { skin: '#c9a588', skin2: '#b08c70', ink: '#7a5644', shoe: '#8f8580', hair: '#dddbd6' };
    c.save(); c.globalAlpha = .82; person(c, 21, 93, 80, Object.assign({}, pale, { top: '#ab7d97', leg: '#a89cab', bun: 1, skirt: '#9c7089', ra: [.24, -.4], la: [-.24, -.42] })); person(c, 79, 93, 84, Object.assign({}, pale, { top: '#86a3a8', leg: '#8e98a8', la: [-.24, -.4], ra: [.25, -.42] })); c.restore();
    for (const x of [21, 79]) { const hy = x < 50 ? 22.2 : 18.7; c.beginPath(); c.arc(x - 3.9, hy + 1, 3, 0, TAU); st(c, '#7a5644', 1.1); c.beginPath(); c.arc(x + 3.9, hy + 1, 3, 0, TAU); st(c, '#7a5644', 1.1); }
    ell(c, 50, 67, 19.5, 29, '#ffdf8a'); c.beginPath(); c.ellipse(50, 67, 19.5, 29, 0, 0, TAU); st(c, '#f0a81c', 3.2);
    person(c, 50, 93, 50, { top: '#e8782a', leg: '#2f5fa8', la: [-.31, -.6], ra: [.31, -.6], w: 1.16 });
    poly(c, [50, 34, 39, 21, 45.6, 21, 45.6, 5, 54.4, 5, 54.4, 21, 61, 21], '#c2542d'); };
  const hand = c => { const d = 'rgba(110,62,36,.55)';
    rr(c, 36, 80, 28, 24, 6, SKIN); ln(c, [33, 70, 15, 47], SKIN, 12.5);
    [[37, 54, 33, 23, 10.5], [47.5, 52, 46.5, 13, 11], [58, 52, 60, 17, 10.5], [67, 56, 73, 31, 9.5]].forEach(f => ln(c, f.slice(0, 4), SKIN, f[4]));
    rr(c, 30, 46, 43, 44, 15, SKIN); ell(c, 51, 68, 14, 15, 'rgba(255,225,190,.22)'); ell(c, 36, 30, 2, 6, 'rgba(255,225,190,.25)', -.1); ell(c, 48, 22, 2, 7, 'rgba(255,225,190,.25)'); ell(c, 60.5, 25, 2, 6, 'rgba(255,225,190,.25)', .08);
    curve(c, k => { k.moveTo(37, 61); k.quadraticCurveTo(52, 55, 67, 63); }, d, 1.7); curve(c, k => { k.moveTo(40, 58); k.quadraticCurveTo(45, 72, 43, 85); }, d, 1.7); };
  /* two legs in mid-step, seen from the side; a gold ring marks the knee (redrawn for 1.1: the old picture was one leg cut off by the edge) */
  const knee = c => { shadow(c, 50, 94, 32, 4); const shoe = (x, y) => { rr(c, x, y, 27, 11, 5.5, '#3a2a20'); rr(c, x, y + 7.5, 27, 3.5, 1.7, '#e9e2d2'); };
    ln(c, [41, 26, 33, 56, 25, 82], SKIN2, 14.5); shoe(14, 81);
    ln(c, [51, 26, 68, 51], SKIN, 16.5); ln(c, [68, 51, 65, 83], SKIN, 13.5); ell(c, 68, 51, 9.6, 9.6, SKIN); shoe(56, 82);
    sm(c, [29, 3, 65, 3, 67, 22, 61, 37, 48, 28, 41, 38, 27, 32], '#3f6fa8'); rr(c, 29.5, 3, 35.5, 6, 3, '#2f5688'); ln(c, [48, 28, 48.5, 15], '#2f5688', 2.2);
    ell(c, 70.5, 48, 4.2, 4.6, 'rgba(255,225,190,.4)'); curve(c, k => k.arc(68, 52, 6.6, PI * .15, PI * .6), SKIN2, 1.5);
    c.beginPath(); c.arc(68, 51, 17.5, 0, TAU); st(c, '#f0a81c', 4.2); };
  /* ---- home ---- */
  const house = c => { ell(c, 50, 91, 46, 6, '#8fb56a');
    rr(c, 13, 50, 74, 40, 2, '#b98552'); for (let x = 22; x < 86; x += 9.2) ln(c, [x, 52, x, 90], 'rgba(80,50,25,.5)', 1.6); for (let i = 0; i < 8; i++) ell(c, 17.5 + i * 9.2, 60 + (i * 13) % 22, 1.1, 1.8, 'rgba(80,50,25,.35)');
    poly(c, [3, 52, 50, 20, 97, 52, 93, 57, 50, 28, 7, 57], '#5d3a20'); poly(c, [13, 51, 50, 26, 87, 51], '#a0703f'); for (let i = -3; i <= 3; i++) ln(c, [50 + i * 9, 51, 50 + i * 9, 29 + Math.abs(i) * 6.2], 'rgba(80,50,25,.45)', 1.5);
    ln(c, [5, 53.5, 50, 23, 95, 53.5], '#6e4628', 5.5);
    shape(c, k => { k.moveTo(40, 90); k.lineTo(40, 72); k.bezierCurveTo(40, 58, 60, 58, 60, 72); k.lineTo(60, 90); }, '#3a2416'); st(c, '#7a5230', 2.2); };
  const food = c => {
    for (const x of [34, 50, 66]) curve(c, k => { k.moveTo(x, 30); k.bezierCurveTo(x - 7, 22, x + 7, 16, x, 6); }, '#a9b6be', 3.4);
    ell(c, 50, 66, 45, 26, '#9a5a2c'); ell(c, 50, 63, 45, 25, '#c98a4e'); ell(c, 50, 63, 37, 19, '#e6bd84'); curve(c, k => k.ellipse(50, 63, 37, 19, 0, PI * 1.05, PI * 1.95), 'rgba(120,70,30,.4)', 1.6);
    c.save(); c.translate(46, 60); c.rotate(-.12); poly(c, [-20, 0, -33, -10, -30, 0, -33, 10], '#b5652f');
    shape(c, k => { k.moveTo(-23, 0); k.bezierCurveTo(-10, -13, 14, -12, 27, 0); k.bezierCurveTo(14, 12, -10, 13, -23, 0); }, '#e0914a'); c.save(); c.clip(); ell(c, 2, -9, 26, 7, 'rgba(255,220,150,.45)'); for (let i = 0; i < 4; i++) ln(c, [-12 + i * 7, -10, -8 + i * 7, 10], 'rgba(110,50,15,.6)', 2); c.restore();
    curve(c, k => k.arc(15, 0, 8, -1.1, 1.1), 'rgba(110,50,15,.55)', 1.4); ell(c, 20, -2.5, 2, 2, '#fff'); ell(c, 20, -2.5, 1, 1, '#1c120c'); c.restore();
    [[72, 66, '#dc2a36'], [78, 58, '#f28a2e'], [69, 56, '#dc2a36'], [79, 68, '#f28a2e']].forEach(b => { ell(c, b[0], b[1], 4.4, 4.4, b[2]); ell(c, b[0] - 1.3, b[1] - 1.4, 1.3, 1.1, 'rgba(255,255,255,.6)'); });
    leaf(c, 32, 76, .9, .3, '#5f9a48', '#3d6e30'); leaf(c, 46, 79, .8, -.2, '#6fa55a', '#3d6e30'); };
  /* ---- describing / actions ---- */
  const spark = (c, x, y, r, f) => { shape(c, k => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - PI / 2, q = i % 2 ? r * .36 : r; k.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } }, f); };
  const cold = c => {
    for (const s of [-1, 1]) { ln(c, [50 + s * 34, 44, 50 + s * 39, 49, 50 + s * 34, 54, 50 + s * 39, 59, 50 + s * 34, 64], '#3f8fd6', 2.8); ln(c, [50 + s * 43, 50, 50 + s * 47, 54, 50 + s * 43, 58], '#7fb8e8', 2.2); }
    ell(c, 50, 55, 24, 25, SKIN); ell(c, 36, 62, 5.5, 4, 'rgba(110,160,230,.6)'); ell(c, 64, 62, 5.5, 4, 'rgba(110,160,230,.6)');
    ln(c, [36, 50, 42, 53, 36, 56], '#1c120c', 2.2); ln(c, [64, 50, 58, 53, 64, 56], '#1c120c', 2.2);
    rr(c, 41, 63, 18, 8, 3, '#fff'); st(c, '#3a2416', 1.6); ln(c, [41, 67, 59, 67], '#3a2416', 1.2); for (const x of [45.5, 50, 54.5]) ln(c, [x, 63, x, 71], '#3a2416', 1.1);
    shape(c, k => { k.moveTo(24, 46); k.bezierCurveTo(20, 10, 80, 10, 76, 46); k.bezierCurveTo(60, 38, 40, 38, 24, 46); }, '#2f6fb5'); rr(c, 22, 38, 56, 11, 5.5, '#7ec3e6'); for (let x = 29; x < 76; x += 7) ln(c, [x, 40, x, 47], '#2f6fb5', 1.6); ell(c, 50, 13, 8, 8, '#f6fbff'); st(c, '#7ec3e6', 1.6);
    rr(c, 22, 76, 56, 14, 7, '#3f8fd6'); rr(c, 58, 80, 14, 20, 4, '#3f8fd6'); for (let x = 30; x < 74; x += 9) ln(c, [x, 77, x + 3, 89], '#7ec3e6', 2.2); ln(c, [60, 94, 70, 94], '#7ec3e6', 2.2);
    flake(c, 87, 22, 9, '#3f8fd6', 2.4); flake(c, 13, 24, 7, '#6fb0e6', 2); };
  const heart = (c, x, y, s, f) => shape(c, k => { k.moveTo(x, y + 6 * s); k.bezierCurveTo(x - 12 * s, y - 3 * s, x - 5 * s, y - 10 * s, x, y - 4 * s); k.bezierCurveTo(x + 5 * s, y - 10 * s, x + 12 * s, y - 3 * s, x, y + 6 * s); }, f);
  /* a happy face tasting a big swirl lollipop (redrawn for 1.2: the strawberry made it read as "Strawberries") */
  const sweet = c => {
    shape(c, k => { k.moveTo(0, 104); k.bezierCurveTo(0, 90, 14, 86, 32, 85); k.bezierCurveTo(50, 86, 64, 90, 64, 104); }, '#6b5aa8');
    ell(c, 32, 56, 26, 28, SKIN); ell(c, 6.6, 58, 3.4, 5, SKIN);
    shape(c, k => { k.moveTo(5, 54); k.bezierCurveTo(1, 16, 61, 14, 59, 50); k.bezierCurveTo(52, 38, 42, 35, 30, 36); k.bezierCurveTo(20, 37, 11, 42, 5, 54); }, HAIR); curve(c, k => { k.moveTo(17, 32); k.quadraticCurveTo(28, 25, 42, 29); }, 'rgba(255,255,255,.16)', 2.4);
    ell(c, 15.6, 66, 5.6, 4, 'rgba(225,85,75,.5)'); curve(c, k => k.arc(21, 57, 4.6, PI * 1.1, PI * 1.9), '#1c120c', 2.8); curve(c, k => k.arc(41, 57, 4.6, PI * 1.1, PI * 1.9), '#1c120c', 2.8);
    ln(c, [72, 58, 60, 98], '#f4ead6', 5); ln(c, [73.4, 58, 61.4, 98], 'rgba(120,90,60,.35)', 1.4);
    shape(c, k => { k.moveTo(21, 67); k.quadraticCurveTo(34, 72, 47, 66); k.quadraticCurveTo(40, 82, 21, 67); }, '#5a1f1a'); shape(c, k => { k.moveTo(33, 73); k.bezierCurveTo(40, 66, 52, 62, 57, 62.6); k.bezierCurveTo(61, 66, 50, 76, 40, 77.6); }, '#f0808f'); curve(c, k => { k.moveTo(40, 73.6); k.quadraticCurveTo(48, 69, 54, 66.6); }, '#c95a6c', 1.2);
    ell(c, 74, 34, 24.5, 24.5, '#fff4ee'); c.save(); c.beginPath(); c.arc(74, 34, 24.5, 0, TAU); c.clip();
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; shape(c, k => { k.moveTo(74, 34); for (let j = 1; j <= 12; j++) { const r = j / 12 * 27, b = a + j * .13; k.lineTo(74 + Math.cos(b) * r, 34 + Math.sin(b) * r); } for (let j = 12; j >= 1; j--) { const r = j / 12 * 27, b = a + .56 + j * .13; k.lineTo(74 + Math.cos(b) * r, 34 + Math.sin(b) * r); } }, i % 2 ? '#e8436e' : '#f47aa0'); }
    ell(c, 82, 46, 22, 16, 'rgba(120,10,50,.14)', -.6); c.restore(); c.beginPath(); c.arc(74, 34, 24.5, 0, TAU); st(c, '#b32650', 2.4); ell(c, 64, 21, 8, 3.6, 'rgba(255,255,255,.75)', -.7);
    ell(c, 60, 87, 6.4, 5.6, SKIN); for (const y of [84.6, 88.4]) ln(c, [57, y, 62, y + 1], SKIN2, 1.3);
    spark(c, 92, 72, 7, '#f3b62a'); spark(c, 82, 86, 4.6, '#f3b62a'); spark(c, 45, 10, 5.4, '#f3b62a'); };
  const sfish = (c, x, y, s, f, f2, pale) => { c.save(); c.translate(x, y); c.scale(s, s); poly(c, [-26, 0, -42, -14, -37, 0, -42, 14], f2); poly(c, [-6, -12, 6, -22, 14, -11], f2); shape(c, k => { k.moveTo(-30, 0); k.bezierCurveTo(-14, -20, 22, -18, 38, 0); k.bezierCurveTo(22, 18, -14, 20, -30, 0); }, f); if (!pale) { ell(c, 4, -8, 20, 4.5, 'rgba(255,255,255,.35)'); curve(c, k => k.arc(22, 0, 9, -1.1, 1.1), 'rgba(90,40,10,.4)', 1.6); eye(c, 28, -3, 3); } else ell(c, 28, -3, 2.4, 2.4, '#c5cdd2'); c.restore(); };
  /* the same ball twice: a very big one, pale, and a very small one, bright, with the ring and the arrow (redrawn for 1.2: the fish made it read as "fish") */
  const ball = (c, x, y, r, C) => { ell(c, x, y, r, r, C[0]); c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip(); for (let i = 0; i < 3; i++) { c.save(); c.translate(x - r * .22, y - r * .3); c.rotate(i / 3 * TAU + .5); shape(c, k => { k.moveTo(0, 0); k.quadraticCurveTo(r * .9, -r * .62, r * 1.8, -r * .5); k.lineTo(r * 1.8, r * .72); k.quadraticCurveTo(r * .8, r * .44, 0, 0); }, C[1]); c.restore(); } ell(c, x + r * .3, y + r * .52, r * 1.05, r * .66, C[3], -.5); c.restore(); ell(c, x - r * .22, y - r * .3, r * .13, r * .11, C[2]); ell(c, x - r * .48, y - r * .56, r * .2, r * .11, 'rgba(255,255,255,.7)', -.7); c.beginPath(); c.arc(x, y, r, 0, TAU); st(c, C[2], Math.max(1.2, r * .05)); };
  const small = c => { shadow(c, 36, 94, 32, 4); ball(c, 35, 54, 38, ['#eef0ee', '#d3dcdf', '#a9b4b8', 'rgba(70,90,100,.12)']);
    ell(c, 82, 78, 15.5, 15.5, '#ffe49a'); c.beginPath(); c.arc(82, 78, 15.5, 0, TAU); st(c, '#f0a81c', 3.4); ball(c, 82, 78.4, 9.4, ['#fff6e2', '#e2452c', '#8f2114', 'rgba(90,10,0,.18)']);
    poly(c, [82, 59, 71.6, 46, 78, 46, 78, 25, 86, 25, 86, 46, 92.4, 46], '#c2542d'); };
  const far = c => panel(c, () => { const g = c.createLinearGradient(0, 8, 0, 44); g.addColorStop(0, '#6fb4ea'); g.addColorStop(1, '#e4f3fb'); c.fillStyle = g; c.fillRect(0, 0, 100, 100);
    poly(c, [0, 42, 16, 26, 30, 38, 46, 22, 62, 38, 76, 28, 100, 44, 100, 60, 0, 60], '#a9bfd6'); poly(c, [42, 26, 46, 22, 50, 26, 46, 27], '#f4f8fb');
    sm(c, [50, 36, 110, 44, 110, 110, -10, 110, -10, 46], '#8cbf74'); sm(c, [20, 58, 70, 54, 120, 70, 110, 120, -20, 120, -20, 66], '#6faa5c');
    shape(c, k => { k.moveTo(40, 100); k.bezierCurveTo(44, 78, 78, 70, 60, 56); k.bezierCurveTo(52, 50, 66, 46, 69, 42); k.lineTo(71, 42); k.bezierCurveTo(70, 47, 60, 50, 68, 56); k.bezierCurveTo(92, 72, 76, 84, 78, 100); }, '#ead9a6');
    rr(c, 66, 35, 8, 6, 0, '#b98552'); poly(c, [64, 36, 70, 30.5, 76, 36], '#5d3a20'); spruce(c, 80, 41, .17); spruce(c, 60, 41, .13);
    person(c, 22, 102, 50, { top: '#e8862a', back: 1, ra: [.2, -.82], re: [.34, -.66] });
    c.setLineDash([4, 4.4]); curve(c, k => { k.moveTo(34, 50); k.quadraticCurveTo(46, 16, 66, 26); }, '#c2542d', 2.8); c.setLineDash([]); poly(c, [71, 30, 62, 28.5, 67, 22], '#c2542d'); });
  const limb = (c, p, col, w, end, er) => { ln(c, p, col, w); const n = p.length; ell(c, p[n - 2], p[n - 1], er, er, end); };
  const dance = c => { shadow(c, 46, 95, 26, 3.6); const top = '#c2542d', leg = '#3b4a6b';
    limb(c, [44, 62, 36, 78, 40, 92], leg, 9, '#3a2a20', 5); ell(c, 43, 93, 6.5, 3.6, '#3a2a20');
    limb(c, [52, 62, 70, 66, 76, 82], leg, 9, '#3a2a20', 5); ell(c, 79, 84, 6, 3.6, '#3a2a20', .7);
    limb(c, [40, 40, 24, 46, 14, 34], top, 8, SKIN, 4.6); limb(c, [56, 38, 72, 30, 80, 14], top, 8, SKIN, 4.6);
    c.save(); c.translate(48, 50); c.rotate(.12); rr(c, -11, -15, 22, 31, 8, top); c.restore();
    rr(c, 46, 28, 8, 8, 2, SKIN2); ell(c, 51, 20, 10.5, 11, SKIN); shape(c, k => k.arc(51, 18.5, 11.2, PI * 1.02, -.02 * PI), HAIR); shape(c, k => { k.moveTo(41, 16); k.bezierCurveTo(30, 12, 28, 22, 22, 20); k.bezierCurveTo(28, 28, 36, 26, 42, 22); }, HAIR);
    ell(c, 47, 21.5, 1.3, 1.5, '#1c120c'); ell(c, 55.5, 21.5, 1.3, 1.5, '#1c120c'); smile(c, 51.2, 23.5, 4.2);
    curve(c, k => k.arc(84, 76, 12, -.9, .7), '#f0a81c', 3); curve(c, k => k.arc(84, 76, 19, -.7, .5), '#f0a81c', 2.4); curve(c, k => k.arc(12, 44, 12, PI * .55, PI * 1.25), '#f0a81c', 3); curve(c, k => k.arc(86, 20, 11, PI * 1.55, PI * 2.3), '#f0a81c', 3); curve(c, k => k.arc(26, 84, 10, PI * .6, PI * 1.3), '#f0a81c', 2.4); };
  const note = (c, x, y, s, col) => { ell(c, x, y, 6 * s, 4.6 * s, col, -.4); ln(c, [x + 5 * s, y - 1 * s, x + 5 * s, y - 24 * s, x + 16 * s, y - 20 * s], col, 3.2 * s); };
  const sing = c => {
    shape(c, k => { k.moveTo(4, 104); k.bezierCurveTo(4, 88, 20, 84, 36, 84); k.bezierCurveTo(52, 84, 68, 88, 68, 104); }, '#2f7f86');
    ell(c, 36, 56, 25, 27, SKIN); shape(c, k => { k.moveTo(10, 54); k.bezierCurveTo(6, 18, 66, 18, 62, 54); k.bezierCurveTo(56, 40, 44, 36, 36, 36); k.bezierCurveTo(28, 36, 16, 40, 10, 54); }, HAIR);
    ell(c, 22, 62, 5, 3.6, 'rgba(225,95,80,.4)'); ell(c, 50, 62, 5, 3.6, 'rgba(225,95,80,.4)');
    curve(c, k => k.arc(27, 54, 4, PI * 1.12, PI * 1.88), '#1c120c', 2.6); curve(c, k => k.arc(45, 54, 4, PI * 1.12, PI * 1.88), '#1c120c', 2.6);
    ell(c, 36, 69, 7.5, 9, '#5a1f1a'); ell(c, 36, 74, 5, 3.6, '#e2788a'); rr(c, 31.5, 60.6, 9, 3, 1.4, '#fff');
    note(c, 70, 46, 1.25, '#c2542d'); note(c, 82, 76, .95, '#2f7f86'); note(c, 64, 18, .8, '#d99a1c'); };
  /* a grown-up with both arms held out, a child running to them, and an arrow that ends at the grown-up (redrawn for 1.2) */
  const come = c => { shadow(c, 26, 95, 20, 3.4); shadow(c, 80, 95, 13, 2.6); const T = '#2f7f86', L = '#3b4a6b';
    ln(c, [21, 62, 18, 78, 14, 91], L, 9.6); ln(c, [27, 62, 33, 77, 31, 91], L, 9.6); ell(c, 16, 92.4, 7, 3.6, '#3a2a20'); ell(c, 34, 92.4, 7, 3.6, '#3a2a20');
    ln(c, [26, 42, 41, 52, 54, 47], '#256a70', 7.4); ell(c, 57, 45.6, 4.6, 4.2, SKIN); sm(c, [15, 38, 24, 33, 34, 37, 35, 52, 33, 67, 24, 69, 14, 66, 14, 50], T); ln(c, [20, 43, 34, 61, 50, 60], T, 8); ell(c, 53.4, 59.6, 5, 4.4, SKIN); ln(c, [56, 58, 58.4, 55.6], SKIN, 2.6);
    rr(c, 22, 29, 8, 9, 2, SKIN2); ell(c, 28, 20.6, 11, 11.8, SKIN); shape(c, k => { k.moveTo(33, 9.6); k.bezierCurveTo(18, 4, 13, 14, 16.4, 28); k.bezierCurveTo(20, 28, 21, 22, 22, 18.6); k.bezierCurveTo(28, 18, 36, 16, 38, 15); k.bezierCurveTo(37, 12, 35.4, 10.4, 33, 9.6); }, HAIR); ell(c, 21.4, 21.6, 2, 2.8, SKIN2);
    ell(c, 30.4, 20.6, 1.4, 1.7, '#1c120c'); ell(c, 36.4, 20.6, 1.2, 1.7, '#1c120c'); shape(c, k => { k.moveTo(29, 25); k.quadraticCurveTo(33, 26.4, 37, 24.6); k.quadraticCurveTo(33.4, 31, 29, 25); }, '#5a1f1a');
    const O = '#e8782a', B = '#2f5fa8'; ln(c, [83, 75, 90, 80, 97, 77], B, 6.6); ell(c, 97, 75, 3, 4.4, '#3a2a20', .3); ln(c, [80, 75, 73, 82, 71, 91], B, 6.6); ell(c, 68.6, 92.4, 5, 2.8, '#3a2a20'); ln(c, [81, 62, 88, 67, 93, 62], '#c9641e', 5); ell(c, 93.6, 60.6, 2.8, 2.8, SKIN);
    c.save(); c.translate(80, 66); c.rotate(-.24); rr(c, -7, -10.6, 14.4, 21, 6, O); c.restore(); ln(c, [77.4, 61, 70, 63, 64, 57], O, 5.4); ell(c, 63, 55.4, 3, 3, SKIN);
    ell(c, 75.4, 47, 8.6, 9, SKIN); shape(c, k => { k.moveTo(69, 41); k.bezierCurveTo(74, 34, 86, 36, 85, 49); k.bezierCurveTo(83, 54, 81.6, 52, 81, 48); k.bezierCurveTo(77, 46, 72, 45, 69, 41); }, HAIR); ell(c, 70.4, 47.6, 1.1, 1.4, '#1c120c'); ell(c, 74.8, 47.8, 1.1, 1.4, '#1c120c'); smile(c, 72.4, 50.4, 3);
    curve(c, k => { k.moveTo(86, 29); k.bezierCurveTo(78, 11, 62, 9, 53, 19); }, '#c2542d', 6); poly(c, [44.6, 30, 45.6, 11.6, 60, 23.6], '#c2542d'); };
  const fish = (c, o) => { c.save(); c.translate(o.x || 50, o.y || 52); c.rotate(o.rot || 0); c.scale(o.sx || 1, o.sy || o.sx || 1); const fin = o.fin || o.back;
    poly(c, [-30, 0, -47, -16, -41, 0, -47, 16], fin); if (o.tspots) for (let i = 0; i < 5; i++) ell(c, -41 + (i % 2) * 3, -9 + i * 4.4, 1.1, 1.1, o.spots);
    poly(c, [-8, -13, 4, -25, 13, -12], fin); ell(c, -21, -9, 3.6, 2.6, fin, -.4); poly(c, [-2, 12, 2, 22, 10, 12], fin); poly(c, [-20, 8, -19, 16, -11, 9], fin);
    shape(c, k => { k.moveTo(-34, 0); k.bezierCurveTo(-18, -22, 22, -20, 41, -2); k.bezierCurveTo(22, 20, -18, 20, -34, 0); }, o.belly);
    shape(c, k => { k.moveTo(-34, 0); k.bezierCurveTo(-18, -22, 22, -20, 41, -2); k.bezierCurveTo(20, -7, -14, -6, -34, 0); }, o.back);
    if (o.stripe) curve(c, k => { k.moveTo(-28, 2); k.bezierCurveTo(-8, 6, 12, 5, 26, 1); }, o.stripe, o.sw || 5);
    if (o.spots) for (let i = 0; i < (o.ns || 12); i++) ell(c, -27 + (i * 17) % 50, -11 + (i * 7) % (o.sh || 8), 1.5, 1.5, o.spots);
    ell(c, 12, 5, 6, 3, fin, .5); curve(c, k => k.arc(24, 0, 9, -1.1, 1.1), 'rgba(0,0,0,.3)', 1.5); curve(c, k => { k.moveTo(40, -1); k.quadraticCurveTo(35, 2, 32, 2); }, 'rgba(0,0,0,.45)', 1.3);
    if (o.slash) ln(c, [27, 8, 34, 4.5], '#e02a24', 2.6); eye(c, 31, -5, 2.5); c.restore(); };
  const salmon = c => fish(c, { back: '#3f7088', belly: '#e9eef0', fin: '#587686', stripe: 'rgba(240,150,160,.5)', sw: 3.4, spots: '#1c2a32', ns: 9, sh: 5, tspots: 1, sx: 1.07, sy: 1.12 });
  const trout = c => { curve(c, k => k.ellipse(34, 86, 26, 5, 0, 0, TAU), '#4f9fd0', 3); curve(c, k => k.ellipse(34, 86, 14, 2.6, 0, 0, TAU), '#7fc1e6', 2.2); drop(c, 12, 66, .6, '#4f9fd0'); drop(c, 62, 76, .5, '#4f9fd0'); drop(c, 24, 54, .45, '#7fc1e6');
    fish(c, { x: 54, y: 46, rot: -.56, back: '#737f3a', belly: '#f3dc8e', fin: '#b58a3a', stripe: 'rgba(226,90,110,.85)', spots: '#2b2b22', ns: 26, sh: 22, tspots: 1, slash: 1, sx: 1, sy: 1.08 }); };
  const sturgeon = c => { ell(c, 50, 84, 44, 5, '#e3d3a4'); [[20, 84], [44, 86], [70, 83], [84, 85]].forEach(p => ell(c, p[0], p[1], 2.2, 1.4, '#bfae82'));
    c.save(); c.translate(50, 54); c.scale(1, 1.3); const g = '#6f7466', d = '#565b50';
    poly(c, [-30, 0, -49, -22, -42, -3, -46, 7, -35, 3], d); poly(c, [-24, -7, -15, -16, -10, -8], d); poly(c, [16, 6, 10, 16, 25, 8], d); poly(c, [-12, 7, -16, 14, -5, 8], d); poly(c, [-24, 4, -28, 10, -19, 5], d);
    shape(c, k => { k.moveTo(-34, 0); k.bezierCurveTo(-14, -13, 18, -13, 32, -7); k.lineTo(49, -1); k.lineTo(49, 1); k.bezierCurveTo(34, 7, 4, 12, -34, 2); }, '#e7e1cc');
    shape(c, k => { k.moveTo(-34, 0); k.bezierCurveTo(-14, -13, 18, -13, 32, -7); k.lineTo(49, -1); k.bezierCurveTo(26, 0, -6, 1, -34, 0); }, g);
    for (let i = 0; i < 9; i++) poly(c, [-27 + i * 6.6, .5, -24.4 + i * 6.6, -2.6, -21.8 + i * 6.6, .5, -24.4 + i * 6.6, 3.2], '#f3eedb'); for (let i = 0; i < 7; i++) poly(c, [-20 + i * 6.6, -8.2 - (i > 4 ? (4 - i) * 1 : 0), -17.6 + i * 6.6, -12 + (i > 4 ? (i - 4) * 1.6 : 0) - (i < 2 ? i - 2 : 0), -15 + i * 6.6, -8 + (i > 4 ? (i - 4) * 1.2 : 0)], d);
    for (const x of [36, 39, 42]) ln(c, [x, 3, x - .6, 8], '#4e4d44', 1.3); curve(c, k => k.arc(31, 5.4, 2.4, 0, PI), '#4e4d44', 1.2); eye(c, 31, -3.4, 1.9); c.restore(); };
  const EELP = [10, 22, 40, 2, 70, 30, 46, 46, 20, 64, 38, 90, 62, 82, 74, 78, 82, 70, 88, 62];
  const eel = c => { const rf = t => t < .22 ? 2.6 + t * 20 : 7; ell(c, 20, 80, 2.6, 2.6, '#bfe0f2'); st(c, '#6fb0d6', 1.4); ell(c, 12, 68, 1.8, 1.8, '#bfe0f2'); st(c, '#6fb0d6', 1.2); ell(c, 84, 28, 2.4, 2.4, '#bfe0f2'); st(c, '#6fb0d6', 1.4);
    tube(c, EELP, 30, t => rf(t) + 2.6 * Math.sin(Math.min(1, t / .42) * PI), '#3c444e', 0, -1.4, 0, .42); tube(c, EELP, 110, rf, '#5f6976'); tube(c, EELP, 110, t => rf(t) * .42, '#b9b6a2', 0, 2.6, .04, .93); tube(c, EELP, 60, () => 1.3, 'rgba(255,255,255,.22)', -1, -3.4, .2, .9);
    ell(c, 88, 62, 7.6, 7, '#5f6976'); ell(c, 92.6, 63.4, 4, 4.6, '#e9dcc0'); ell(c, 93, 63.6, 2, 2.6, '#3a2a26'); eye(c, 86, 58.6, 1.9); for (let i = 0; i < 7; i++) { const p = bz(EELP, .93 - i * .022); ell(c, p[0], p[1] + .6, 1, 1, '#1e2228'); } };
  const waterline = (c, y, col = '#3f8fc0', w = 4) => { curve(c, k => { k.moveTo(6, y); for (let x = 6; x < 94; x += 22) k.quadraticCurveTo(x + 5.5, y - 5, x + 11, y), k.quadraticCurveTo(x + 16.5, y + 5, x + 22, y); }, col, w); };
  const whale = c => { curve(c, k => { k.moveTo(70, 26); k.quadraticCurveTo(62, 12, 55, 19); }, '#6fb6e0', 3.6); curve(c, k => { k.moveTo(72, 26); k.quadraticCurveTo(80, 10, 87, 19); }, '#6fb6e0', 3.6); drop(c, 71, 12, .5, '#6fb6e0');
    shape(c, k => { k.moveTo(18, 54); k.bezierCurveTo(6, 42, 2, 30, 8, 24); k.bezierCurveTo(13, 34, 17, 37, 20, 40); k.bezierCurveTo(22, 33, 29, 28, 36, 28); k.bezierCurveTo(31, 37, 28, 46, 27, 54); }, '#59646e');
    shape(c, k => { k.moveTo(17, 56); k.bezierCurveTo(30, 32, 78, 26, 94, 52); k.bezierCurveTo(94, 72, 60, 82, 40, 78); k.bezierCurveTo(27, 76, 19, 67, 17, 56); }, '#6b7781');
    shape(c, k => { k.moveTo(94, 56); k.bezierCurveTo(90, 74, 60, 82, 40, 78); k.bezierCurveTo(58, 76, 80, 67, 94, 56); }, '#cdd4d8');
    [[40, 48], [52, 41], [66, 43], [58, 55], [44, 62], [74, 50], [33, 58], [84, 46]].forEach((p, i) => ell(c, p[0], p[1], 2.8 - i % 2, 2.1, 'rgba(238,243,246,.65)'));
    shape(c, k => { k.moveTo(62, 69); k.quadraticCurveTo(60, 89, 46, 87); k.quadraticCurveTo(53, 76, 53, 69); }, '#59646e'); eye(c, 81, 53, 2.2); curve(c, k => { k.moveTo(94, 56); k.quadraticCurveTo(85, 61, 76, 59); }, 'rgba(30,35,40,.55)', 1.7); };
  const otter = c => { rr(c, 4, 56, 92, 36, 12, '#8fd0ee');
    ln(c, [16, 58, 5, 50], '#5a3a28', 8); ell(c, 24, 46, 5.5, 10, '#4a2f20', .5); ell(c, 34, 45, 5.5, 10, '#4a2f20', .3);
    shape(c, k => { k.moveTo(12, 58); k.bezierCurveTo(24, 40, 56, 40, 72, 46); k.bezierCurveTo(72, 62, 40, 66, 12, 62); }, '#6a4530'); ell(c, 44, 50, 20, 6, 'rgba(160,110,70,.5)', -.05);
    ell(c, 76, 44, 14.5, 13.5, '#8a6244'); ell(c, 79, 47, 10, 8.6, '#ead8ba'); ell(c, 66, 33, 3.4, 3.4, '#5a3a28'); ell(c, 86, 33, 3.4, 3.4, '#5a3a28');
    eye(c, 73.6, 41, 1.9); eye(c, 84, 41, 1.9); ell(c, 79, 45.5, 3, 2.3, '#2a1a12'); smile(c, 79, 47.6, 3.6, '#5a3a28'); for (const s of [-1, 1]) { ln(c, [79 + s * 5, 48, 79 + s * 12, 46.6], 'rgba(60,40,28,.6)', .9); ln(c, [79 + s * 5, 49.6, 79 + s * 12, 51], 'rgba(60,40,28,.6)', .9); }
    ell(c, 52, 42, 7.5, 5, '#cdbb8c'); st(c, '#8a7a55', 1.4); curve(c, k => k.arc(52, 44, 5, PI * 1.2, PI * 1.8), '#8a7a55', 1.1); ell(c, 46, 46, 5.5, 4.2, '#4a2f20', .4); ell(c, 59, 46, 5.5, 4.2, '#4a2f20', -.4);
    waterline(c, 64); waterline(c, 79, '#5fa9d6', 3.4); };
  /* ---- shore ---- */
  const crab = c => { const col = '#a8573f', dk = '#8a4636', lg = '#c8794c';
    for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const y = 56 + i * 5.5; ln(c, [50 + s * 24, y, 50 + s * (39 + i * 1.6), y - 5 + i * 5, 50 + s * (45 + i * .6), y + 8 + i * 5.6], lg, 4.4); }
      ln(c, [50 + s * 20, 46, 50 + s * 34, 34], lg, 7.5); ell(c, 50 + s * 36, 25, 10.5, 7.5, col, s * -.7); poly(c, [50 + s * 37, 14, 50 + s * 30, 24, 50 + s * 34, 27], '#f6ecd6'); poly(c, [50 + s * 43, 15, 50 + s * 37, 27, 50 + s * 41, 28], '#f6ecd6'); }
    shape(c, k => { k.moveTo(18, 52); k.bezierCurveTo(24, 36, 76, 36, 82, 52); k.bezierCurveTo(78, 68, 64, 76, 50, 76); k.bezierCurveTo(36, 76, 22, 68, 18, 52); }, col); c.save(); c.clip(); ell(c, 50, 78, 34, 14, 'rgba(90,40,60,.3)'); ell(c, 50, 46, 24, 7, 'rgba(255,200,150,.3)'); c.restore();
    for (let i = -4; i <= 4; i++) if (i) poly(c, [50 + i * 7.6 - 2.6, 44 + Math.abs(i) * 1.5, 50 + i * 7.9, 39.4 + Math.abs(i) * 1.7, 50 + i * 7.6 + 2.6, 44 + Math.abs(i) * 1.5], col);
    curve(c, k => { k.moveTo(40, 56); k.quadraticCurveTo(44, 62, 40, 68); }, dk, 1.6); curve(c, k => { k.moveTo(60, 56); k.quadraticCurveTo(56, 62, 60, 68); }, dk, 1.6); curve(c, k => { k.moveTo(44, 52); k.quadraticCurveTo(50, 55, 56, 52); }, dk, 1.6);
    ln(c, [45, 42, 44, 35], dk, 2.4); ln(c, [55, 42, 56, 35], dk, 2.4); ell(c, 44, 34, 2.7, 2.7, '#15120f'); ell(c, 56, 34, 2.7, 2.7, '#15120f'); };
  const oysterPts = (cx, cy, rx, ry, rot, k) => { const p = []; for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, t = 1 - .3 * Math.max(0, Math.cos(a - PI)), w = 1 + k * (Math.sin(a * 7 + 1) * .07 + Math.sin(a * 11) * .05), x = Math.cos(a) * rx * w * (.82 + .18 * Math.cos(a)), y = Math.sin(a) * ry * w * t; p.push(cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)); } return p; };
  const oyster = c => { shadow(c, 52, 90, 34, 4);
    sm(c, oysterPts(50, 50, 46, 34, -.62, 1), '#77756c'); sm(c, oysterPts(50, 50, 42, 30, -.62, 1.2), '#9a978c'); sm(c, oysterPts(51, 49, 37, 25.5, -.62, .8), '#bdb9ab');
    sm(c, oysterPts(52, 48, 32, 21.5, -.62, .5), '#f6f2e8'); sm(c, oysterPts(54, 47, 22, 13.5, -.62, .9), '#d8c9ac'); sm(c, oysterPts(55, 46, 15, 8.5, -.62, .6), '#e9dcc2');
    ell(c, 42, 60, 5.4, 4.2, '#8f7fa0', -.6); ell(c, 60, 38, 6, 2.4, 'rgba(255,255,255,.75)', -.62); curve(c, k => { k.moveTo(36, 44); k.quadraticCurveTo(46, 30, 62, 26); }, 'rgba(255,255,255,.7)', 1.6); };
  const clam = c => { ell(c, 50, 88, 44, 7, '#e3d3a4'); [[14, 88], [30, 91], [72, 91], [88, 87]].forEach(p => ell(c, p[0], p[1], 2, 1.3, '#bfae82'));
    const P = k => { k.moveTo(50, 20); k.bezierCurveTo(82, 18, 98, 44, 92, 62); k.bezierCurveTo(86, 86, 14, 86, 8, 62); k.bezierCurveTo(2, 44, 18, 18, 50, 20); };
    shape(c, P, '#f0dcae'); st(c, '#a07a44', 2.6); c.save(); c.beginPath(); P(c); c.clip(); ell(c, 50, 92, 50, 18, 'rgba(170,120,60,.28)');
    [.82, .6, .38].forEach((r, i) => { c.save(); c.translate(50, 22); c.scale(r, r * 1.02); c.translate(-50, -20); c.beginPath(); P(c); c.restore(); st(c, i % 2 ? 'rgba(190,140,80,.75)' : 'rgba(150,105,55,.75)', i % 2 ? 3.4 : 2); });
    ell(c, 34, 40, 10, 5, 'rgba(255,255,255,.4)', -.6); c.restore(); ell(c, 50, 21, 7, 4.6, '#d9b77e'); st(c, '#a07a44', 2); };
  const SHR = [72, 40, 62, 14, 22, 20, 22, 48, 22, 70, 40, 84, 58, 76];
  const shrimp = c => { const col = '#f08a66', dk = '#cf5a3a', lt = '#f7b79c';
    curve(c, k => { k.moveTo(76, 36); k.bezierCurveTo(70, 8, 30, 0, 8, 22); }, dk, 1.8); curve(c, k => { k.moveTo(78, 38); k.bezierCurveTo(84, 14, 54, 2, 30, 6); }, dk, 1.8); curve(c, k => { k.moveTo(80, 42); k.quadraticCurveTo(94, 40, 96, 30); }, dk, 1.6);
    for (let i = 0; i < 5; i++) { const p = bz(SHR, .1 + i * .07); ln(c, [p[0] + 4, p[1] + 6, p[0] + 9 - i, p[1] + 17 - i, p[0] + 5 - i, p[1] + 22 - i], dk, 2); } for (let i = 0; i < 4; i++) { const p = bz(SHR, .46 + i * .1); ln(c, [p[0] + 6, p[1] - 1, p[0] + 13, p[1] + 2 - i * 2], dk, 2.2); }
    const e = bz(SHR, 1); for (const a of [-.9, -.2, .5]) ell(c, e[0] + Math.cos(a) * 9, e[1] + Math.sin(a) * 9, 9, 4.2, a === -.2 ? col : dk, a);
    const rf = t => 12 - t * 7; tube(c, SHR, 90, rf, col); tube(c, SHR, 70, t => rf(t) * .45, lt, 0, 0, .12, 1);
    for (let i = 0; i < 7; i++) { const t = .22 + i * .11, p = bz(SHR, t), q = bz(SHR, t + .01), a = Math.atan2(q[1] - p[1], q[0] - p[0]) + PI / 2, r = rf(t); ln(c, [p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r, p[0] - Math.cos(a) * r, p[1] - Math.sin(a) * r], dk, 1.6); }
    ell(c, 71, 37, 13, 11, col, -.5); ell(c, 68, 33, 8, 4, 'rgba(255,255,255,.3)', -.5); poly(c, [78, 28, 96, 22, 82, 36], col); ell(c, 80, 40, 3.2, 3.2, '#15120f'); ell(c, 81, 39, 1, 1, '#fff'); };
  const fly = c => { for (const s of [-1, 1]) { ell(c, 50 + s * 20, 44, 26, 11, 'rgba(175,212,238,.85)', s * .62); st(c, '#5c7f99', 1.4); ln(c, [50 + s * 8, 52, 50 + s * 38, 30], 'rgba(92,127,153,.7)', 1); ln(c, [50 + s * 10, 54, 50 + s * 34, 42], 'rgba(92,127,153,.7)', 1); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) ln(c, [50 + s * 8, 56 + i * 8, 50 + s * 22, 54 + i * 12, 50 + s * 30, 64 + i * 12], '#222', 2.4);
    ell(c, 50, 66, 12, 20, '#2c2f33'); for (let i = 0; i < 4; i++) ln(c, [40.5, 62 + i * 6.5, 59.5, 62 + i * 6.5], '#59626a', 1.5); ell(c, 50, 46, 11, 9.5, '#3a4046'); ell(c, 46, 43, 3, 5, 'rgba(255,255,255,.14)');
    ell(c, 50, 31, 9.5, 8, '#22252a'); ell(c, 42.5, 30, 5.4, 6.2, '#a8382a'); ell(c, 57.5, 30, 5.4, 6.2, '#a8382a'); ell(c, 41, 28, 1.6, 2, 'rgba(255,255,255,.5)'); ell(c, 56, 28, 1.6, 2, 'rgba(255,255,255,.5)'); };
  /* ---- birds ---- */
  const bird = (c, o) => { c.save(); c.translate(o.x || 50, 54); c.scale((o.flip ? -1 : 1) * (o.s || 1), o.s || 1);
    ln(c, [-42, 31, 42, 31], '#6b4a2e', 6.5); ln(c, [-30, 31, -40, 24], '#6b4a2e', 3);
    poly(c, [-12, 6, -42, 22, -34, 32, -6, 20], o.tail);
    ln(c, [-3, 20, -5, 29], o.leg || '#d6a12a', 3.4); ln(c, [6, 20, 6, 29], o.leg || '#d6a12a', 3.4); ln(c, [-9, 29, 0, 29], o.leg || '#d6a12a', 3); ln(c, [2, 29, 11, 29], o.leg || '#d6a12a', 3);
    ell(c, 0, 4, 20, 26, o.body, .55); if (o.chest) ell(c, 8, 6, 11, 18, o.chest, .45);
    if (o.streaks) for (let i = 0; i < 7; i++) ell(c, 4 + (i % 3) * 5, -4 + i * 4, 1.3, 2.6, o.streaks);
    shape(c, k => { k.moveTo(-14, -9); k.bezierCurveTo(-2, -5, 4, 12, -22, 24); k.bezierCurveTo(-26, 10, -21, -3, -14, -9); }, o.wing);
    if (o.bars) for (let i = 0; i < 5; i++) ln(c, [-20 + i * 1.2, 16 - i * 4.4, -9 + i * 1.6, 13 - i * 4.6], o.bars, 1.5); else curve(c, k => { k.moveTo(-13, -4); k.quadraticCurveTo(-5, 4, -17, 16); }, 'rgba(255,255,255,.14)', 2);
    if (o.crest) shape(c, k => { k.moveTo(6, -30); k.quadraticCurveTo(-2, -44, -8, -54); k.quadraticCurveTo(12, -48, 21, -31); }, o.head);
    if (o.hood) ell(c, 8, -12, 13, 12, o.head, .5);
    ell(c, 14, -24, 12.5, 12, o.head);
    if (o.hook) { shape(c, k => { k.moveTo(24, -29); k.quadraticCurveTo(40, -30, 39, -14); k.quadraticCurveTo(33, -20, 24, -19); }, o.beak); ln(c, [25, -24, 34, -23], 'rgba(120,70,0,.5)', 1); }
    else if (o.caw) { poly(c, [24, -30, 41, -31, 25, -23], o.beak); poly(c, [24, -22, 38, -16, 23, -17], o.beak); poly(c, [25, -23.5, 33, -24.5, 25, -21], '#b0403a'); }
    else poly(c, [24, -28, 40, -23, 24, -19], o.beak);
    if (o.brow) ln(c, [12, -29.5, 23, -27.5], o.brow, 2.2);
    if (o.eyec) { ell(c, 18, -26, 2.9, 2.9, o.eyec); ell(c, 18.4, -26, 1.5, 1.5, '#15120f'); } else eye(c, 18, -26, 2.3); c.restore();
    if (o.after) o.after(c); };
  const eagle = c => bird(c, { x: 48, body: '#3d2a1c', wing: '#2a1c12', head: '#fbf8ef', tail: '#fbf8ef', beak: '#f2b21d', hook: 1, s: 1.12, brow: '#8a8478', eyec: '#f2d24a' });
  const crow = c => bird(c, { body: '#1e1f26', wing: '#0c0d14', head: '#1e1f26', tail: '#101118', beak: '#0c0c10', leg: '#2a2a2a', caw: 1, s: 1.0, x: 48, after: k => { curve(k, q => q.arc(88, 30, 7, -1, .6), '#3a3c48', 2.4); curve(k, q => q.arc(88, 30, 12.5, -.8, .4), '#3a3c48', 2.2); } });
  const jay = c => bird(c, { flip: 1, body: '#2459c4', wing: '#1d48a8', bars: '#0e1c44', head: '#1b1d27', hood: 1, tail: '#1b3f9a', beak: '#101014', crest: 1, leg: '#2a2a2a', s: .92, x: 52 });
  const hawk = c => { const br = '#6b4a2e', pale = '#f0e0c0';
    shape(c, k => { k.moveTo(42, 60); k.lineTo(30, 90); k.quadraticCurveTo(50, 98, 70, 90); k.lineTo(58, 60); }, '#b9512c'); for (const x of [38, 44, 50, 56, 62]) ln(c, [50 + (x - 50) * .35, 64, x, 90], 'rgba(110,40,15,.45)', 1.3); curve(c, k => { k.moveTo(31, 87); k.quadraticCurveTo(50, 94, 69, 87); }, '#5a2a14', 2.4);
    for (const s of [-1, 1]) { const X = x => 50 + s * (x - 50);
      shape(c, k => { k.moveTo(X(52), 38); k.bezierCurveTo(X(66), 26, X(82), 20, X(96), 22); k.lineTo(X(99), 28); k.lineTo(X(94), 31); k.lineTo(X(98), 36); k.lineTo(X(92), 38); k.lineTo(X(95), 43); k.lineTo(X(88), 44); k.lineTo(X(89), 49); k.bezierCurveTo(X(76), 54, X(64), 60, X(54), 62); }, pale);
      c.save(); c.clip(); curve(c, k => { k.moveTo(X(52), 39); k.bezierCurveTo(X(62), 30, X(72), 26, X(80), 24); }, br, 6.5); poly(c, [X(84), 14, X(104), 16, X(104), 50, X(86), 50, X(90), 34], '#3a2616'); curve(c, k => { k.moveTo(X(90), 50); k.bezierCurveTo(X(76), 56, X(64), 62, X(52), 64); }, br, 3.4); for (let i = 0; i < 4; i++) ln(c, [X(60 + i * 7), 42 - i * 2, X(62 + i * 7), 53 - i * 3], 'rgba(107,74,46,.45)', 1.4); c.restore(); }
    ell(c, 50, 50, 10.5, 18, pale); for (let i = 0; i < 7; i++) ell(c, 44 + (i * 5) % 13, 51 + (i * 3) % 8, 1.4, 2.6, br); ell(c, 50, 31, 7, 8.4, '#7a5536'); ell(c, 50, 38, 6.4, 3.6, pale);
    poly(c, [47, 25, 50, 17, 53, 25], '#e0b030'); poly(c, [48.8, 20, 50, 16.4, 51.2, 20], '#3a2a20'); };
  /* ---- four-legged animals ---- */
  const quad = (c, o) => { c.save(); c.translate(o.x || 50, o.y || 56); c.scale(o.s || 1, o.s || 1);
    const L = o.leg || 22, by = 0, bw = o.bw || 26, bh = o.bh || 13, lc = o.legc || o.body, hr = o.hr || 9, sn = o.sn || 5;
    if (o.tail) o.tail(c, -bw, by);
    [-bw * .72, -bw * .42, bw * .42, bw * .72].forEach((x, i) => { rr(c, x - o.lw / 2, by + bh * .4, o.lw, L + bh * .6, o.lw / 2, i % 2 ? lc : (o.legf || lc)); if (o.hoof) rr(c, x - o.lw / 2, by + bh + L - 3.5, o.lw, 3.5, 1.2, o.hoof); });
    ell(c, 0, by, bw, bh, o.body); if (o.belly) ell(c, 2, by + bh * .45, bw * .78, bh * .5, o.belly);
    if (o.mark) o.mark(c, bw, bh);
    const nx = bw * .78, ny = by - bh * .3, hx = nx + (o.nl || 10), hy = ny - (o.nh || 14);
    ln(c, [nx - 2, ny + 2, hx - 2, hy + 3], o.neck || o.body, o.nw || 12);
    if (o.ears) o.ears(c, hx, hy);
    ell(c, hx + 2, hy, hr, hr * .86, o.head || o.body);
    ell(c, hx + hr + sn * .5, hy + 2.5, sn, sn * .72, o.snout || o.head || o.body);
    ell(c, hx + hr + sn * 1.25, hy + 1.6, 2, 1.8, '#1b1410');
    if (o.face) o.face(c, hx, hy); eye(c, hx + 4, hy - 2.4, o.er || 1.8); c.restore(); };
  const earRound = (col, r = 3.6, inn) => (c, x, y) => { ell(c, x - 3, y - 7, r, r, col); ell(c, x + 6, y - 8, r, r, col); if (inn) ell(c, x + 6, y - 7.6, r * .5, r * .5, inn); };
  const antler = (k, x, y, ex, col, w) => { const B = [x, y, x - 2, y - 14, x + ex * .6, y - 24, x + ex, y - 31]; curve(k, q => { q.moveTo(B[0], B[1]); q.bezierCurveTo(B[2], B[3], B[4], B[5], B[6], B[7]); }, col, w); [[.1, 11, -5], [.34, 11, -9], [.58, 9, -12], [.8, 6, -12]].forEach(t => { const p = bz(B, t[0]); curve(k, q => { q.moveTo(p[0], p[1]); q.quadraticCurveTo(p[0] + t[1] * .2, p[1] + t[2] * .1, p[0] + t[1], p[1] + t[2]); }, col, w * .85); }); };
  const elk = c => { shadow(c, 44, 95, 36, 3.6); quad(c, { x: 42, y: 65, s: .87, body: '#bd9562', belly: '#8e6a44', neck: '#4f321f', head: '#4f321f', snout: '#3f2718', legc: '#4a2f1d', legf: '#3c2516', hoof: '#1c120c', leg: 20, lw: 6.4, bw: 29, bh: 15, nl: 10, nh: 22, nw: 16, hr: 8.5, sn: 7,
    mark: (k, bw, bh) => { k.save(); k.beginPath(); k.ellipse(0, 0, bw, bh, 0, 0, TAU); k.clip(); ell(k, -bw + 2, -2, 11, 13, '#f6ecd0'); k.restore(); ell(k, -bw + .5, 1, 2.4, 5, '#d9c296'); ell(k, bw * .7, 2, 10.5, 14, '#4f321f'); ell(k, bw * .8, 11, 6, 8, '#4f321f'); ell(k, 0, -bh * .6, bw * .55, bh * .3, 'rgba(255,235,190,.22)'); },
    ears: (k, x, y) => { antler(k, x + 7, y - 6, -8, '#b08e62', 3.4); antler(k, x, y - 6, -25, '#84633e', 4); poly(k, [x - 4, y - 3, x - 16, y - 6, x - 5, y - 9], '#4f321f'); } }); };
  const deer = c => { shadow(c, 50, 93, 24, 3); quad(c, { x: 48, y: 63, s: .88, body: '#9a7c5e', belly: '#e2d3ba', legc: '#8a6e52', legf: '#7a5f47', hoof: '#1c120c', leg: 24, lw: 4, bw: 22, bh: 11, nl: 8, nh: 19, nw: 8.5, hr: 8, sn: 6, snout: '#c2a586', er: 2.4,
    tail: (k, x, y) => { ell(k, x + 1, y + 1, 5, 8, '#f4ecdc', .3); },
    mark: (k, bw) => { ell(k, -bw - 1, 3, 3.6, 9, '#15100c', .32); ell(k, -bw + 3, -1, 4, 6, '#f4ecdc'); },
    ears: (k, x, y) => { ell(k, x - 8, y - 12, 5.4, 12, '#9a7c5e', -.6); ell(k, x - 8, y - 12, 2.6, 8, '#3a2a20', -.6); ell(k, x + 8, y - 14, 5.4, 12, '#9a7c5e', .35); ell(k, x + 8, y - 13, 2.8, 8.5, '#f0d8c0', .35); },
    face: (k, x, y) => { ell(k, x + 2, y + 8, 5, 4, '#f4ecdc'); } }); };
  const coyote = c => { shadow(c, 42, 95, 34, 3.6); const b = '#a59478', lt = '#e9dfc8', ru = '#b5854a'; c.save(); c.translate(-5, 3);
    c.save(); c.translate(26, 86); c.rotate(.1); ell(c, -4, 0, 17, 6.5, b); ell(c, -17, 0, 6, 5, '#2a221a'); c.restore();
    shape(c, k => { k.moveTo(24, 90); k.bezierCurveTo(16, 66, 34, 48, 50, 44); k.lineTo(64, 44); k.bezierCurveTo(68, 60, 66, 78, 66, 90); }, b);
    shape(c, k => { k.moveTo(56, 46); k.bezierCurveTo(66, 54, 64, 76, 62, 90); k.lineTo(52, 90); k.bezierCurveTo(56, 74, 56, 58, 52, 50); }, lt);
    curve(c, k => { k.moveTo(27, 76); k.bezierCurveTo(28, 62, 38, 52, 50, 47); }, 'rgba(70,60,48,.55)', 4.4); ell(c, 36, 82, 12, 9, b); curve(c, k => k.arc(36, 82, 11, PI * 1.05, PI * 1.75), 'rgba(70,60,48,.45)', 1.6);
    rr(c, 55, 62, 7.5, 30, 3.6, ru); rr(c, 47, 66, 7, 26, 3.4, '#9a7440'); ell(c, 40, 90, 11, 3.8, ru); ell(c, 60.5, 91, 6, 3, lt); ell(c, 52, 91, 5.4, 2.8, lt);
    ln(c, [56, 48, 64, 32], b, 16); ln(c, [61, 50, 68, 36], lt, 6);
    poly(c, [58, 26, 49, 9, 64, 18], ru); poly(c, [58, 23, 53, 14, 61, 19], '#f0c8b0'); poly(c, [52, 30, 45, 16, 58, 22], '#8a6a3c');
    ell(c, 64, 27, 10, 9.4, b); shape(c, k => { k.moveTo(62, 19); k.lineTo(85, 3); k.quadraticCurveTo(90, 4, 88, 9); k.lineTo(73, 31); }, '#cdbf9f'); poly(c, [72, 31, 85, 19, 88, 23, 77, 34], lt); poly(c, [75, 27, 86, 12, 85, 20], '#5a1f1a');
    ell(c, 87, 5.6, 2.8, 2.6, '#15120f'); curve(c, k => k.arc(67, 22, 2.6, PI * .1, PI * .9), '#15120f', 1.8);
    curve(c, k => k.arc(88, 12, 8, -.3, 1.2), '#8a7a60', 2.2); curve(c, k => k.arc(88, 12, 13.5, -.2, 1.1), '#8a7a60', 2); c.restore(); };
  const cougar = c => { shadow(c, 50, 82, 36, 3.4); quad(c, { x: 50, y: 52, s: .98, body: '#c9995a', belly: '#f0dfbe', legc: '#c08f52', legf: '#a87a44', leg: 17, lw: 7, bw: 30, bh: 11, nl: 7, nh: 6, nw: 14, hr: 8.8, sn: 4.6, snout: '#f8eeda',
    tail: (k, x, y) => { curve(k, q => { q.moveTo(x + 5, y - 2); q.bezierCurveTo(x - 20, y + 2, x - 24, y + 30, x - 8, y + 33); }, '#c9995a', 7); curve(k, q => { q.moveTo(x - 15.6, y + 29); q.quadraticCurveTo(x - 12, y + 33, x - 8, y + 33); }, '#3a2716', 7); },
    ears: earRound('#a87a44', 4, '#3a2716'), mark: (k, bw, bh) => { ell(k, -2, -bh * .5, bw * .8, bh * .35, 'rgba(120,80,30,.25)'); },
    face: (k, x, y) => { ln(k, [x + 9.5, y - .5, x + 12.5, y + 6], '#3a2716', 1.8); ln(k, [x + 4, y + 6, x + 12, y + 6.6], 'rgba(60,40,22,.5)', 1); for (const d of [0, 2.4]) ln(k, [x + 12, y + 3 + d, x + 20, y + 4 + d * 1.6], 'rgba(255,255,255,.75)', .8); } }); };
  const raccoon = c => { shadow(c, 48, 88, 36, 3.6); const g = '#8d8c88', dk = '#2a2a28';
    const T = [26, 62, 10, 60, 4, 44, 12, 28]; for (let i = 0; i < 7; i++) { const p = bz(T, i / 6.4); ell(c, p[0], p[1], 8.4 - i * .5, 8.4 - i * .5, i % 2 ? dk : '#b4b3ad'); }
    for (const x of [28, 40, 54, 64]) rr(c, x - 3.6, 68, 7.2, 18, 3.6, x === 40 || x === 54 ? '#4a4a48' : dk); ell(c, 44, 64, 25, 16, g); ell(c, 46, 70, 18, 8, '#b4b3ad'); ell(c, 40, 54, 18, 5, 'rgba(60,60,58,.4)');
    ell(c, 59, 38, 6, 6.4, '#6f6f6b'); ell(c, 59, 38.6, 3, 3.4, '#e6e4dc'); ell(c, 85, 38, 6, 6.4, '#6f6f6b'); ell(c, 85, 38.6, 3, 3.4, '#e6e4dc');
    shape(c, k => { k.moveTo(52, 54); k.bezierCurveTo(52, 36, 92, 36, 92, 54); k.bezierCurveTo(90, 64, 80, 70, 72, 70); k.bezierCurveTo(64, 70, 54, 64, 52, 54); }, '#a9a8a2');
    ell(c, 63, 46.4, 7, 2.6, '#f4f2ea', -.25); ell(c, 81, 46.4, 7, 2.6, '#f4f2ea', .25);
    ell(c, 62.6, 52.6, 8.4, 5, dk, .35); ell(c, 81.4, 52.6, 8.4, 5, dk, -.35); rr(c, 68, 50, 8, 5, 2, dk);
    ell(c, 72, 60.6, 7.4, 6.2, '#f4f2ea'); ell(c, 72, 57.6, 3, 2.3, '#15120f'); ln(c, [72, 60, 72, 63], '#15120f', 1.2); smile(c, 72, 62, 3, '#15120f');
    ell(c, 64, 52.4, 2.3, 2.3, '#fff'); ell(c, 64.2, 52.4, 1.3, 1.3, '#000'); ell(c, 80, 52.4, 2.3, 2.3, '#fff'); ell(c, 79.8, 52.4, 1.3, 1.3, '#000'); };
  const skunk = c => { shadow(c, 52, 90, 34, 3.6); quad(c, { x: 54, y: 64, s: 1.08, body: '#1d1d1f', legc: '#111', leg: 9, lw: 5.6, bw: 21, bh: 12, nl: 6, nh: 2, nw: 11, hr: 7.8, sn: 5.2, snout: '#1d1d1f',
    tail: (k, x, y) => { k.save(); k.translate(x + 6, y - 4); k.rotate(1.02); ell(k, -19, 0, 24, 12.5, '#1d1d1f'); ell(k, -21, -1, 20, 6, '#f6f6f2'); ell(k, -38, 0, 7, 7.5, '#f6f6f2'); k.restore(); }, ears: earRound('#1d1d1f', 2.8),
    mark: (k, bw, bh) => { ell(k, -1, -bh * .58, bw * .92, bh * .36, '#f6f6f2'); ell(k, 0, -bh * .5, bw * .5, bh * .14, '#1d1d1f'); }, face: (k, x, y) => { ln(k, [x - 2, y - 7, x + 3, y - 6.6], '#f6f6f2', 4); ln(k, [x + 3, y - 6, x + 10, y + .6], '#f6f6f2', 2.2); ell(k, x + 4, y - 2.4, 2.4, 2.4, '#1d1d1f'); } }); };
  const beaver = c => { shadow(c, 46, 87, 40, 3.6); c.save(); c.translate(48, 58);
    c.save(); c.translate(-24, 20); c.rotate(.06); ell(c, -13, 0, 19, 8.6, '#3b2b20'); c.save(); c.beginPath(); c.ellipse(-13, 0, 19, 8.6, 0, 0, TAU); c.clip(); for (let i = -6; i <= 5; i++) { ln(c, [-13 + i * 5 - 5, -9, -13 + i * 5 + 5, 9], 'rgba(150,120,95,.75)', 1.1); ln(c, [-13 + i * 5 + 5, -9, -13 + i * 5 - 5, 9], 'rgba(150,120,95,.75)', 1.1); } c.restore(); c.restore();
    ln(c, [22, 12, 46, 2], '#9a6a3c', 5.5); poly(c, [44, 0, 50, .6, 46, 5.4], '#ecd9ae'); ln(c, [30, 9, 34, 2], '#9a6a3c', 2.6); leaf(c, 36, -2, .55, -1, '#5f9a48');
    ell(c, -1, 8, 27, 20, '#7a4f2e'); ell(c, 3, 14, 19, 12, '#96683f'); ell(c, -8, -4, 14, 5, 'rgba(255,220,170,.14)'); rr(c, -17, 21, 11, 8, 4, '#3f2818'); rr(c, 8, 21, 11, 8, 4, '#3f2818');
    ell(c, 21, -8, 15, 13.5, '#7a4f2e'); ell(c, 11, -19.5, 4, 4, '#5a3a22'); ell(c, 11, -19, 1.8, 1.8, '#3a2416'); ell(c, 30.6, -3, 8.4, 7.4, '#a2744a'); ell(c, 36.4, -6, 3, 2.5, '#1b1410');
    rr(c, 30, 1.6, 6.4, 7, 1.2, '#f39a2b'); ln(c, [33.2, 2, 33.2, 8.2], '#b5651a', 1); eye(c, 24, -11.6, 2.1); ln(c, [14, 10, 25, 11.4], '#5a3a22', 5); ell(c, 26, 11.6, 3.2, 3, '#3f2818'); c.restore(); };
  const squirrel = c => { shadow(c, 54, 90, 28, 3.4); c.save(); c.translate(54, 60); c.scale(1.08, 1.08);
    shape(c, k => { k.moveTo(-10, 26); k.bezierCurveTo(-42, 26, -46, -14, -25, -31); k.bezierCurveTo(-10, -42, 3, -28, -8, -18); k.bezierCurveTo(-20, -8, -14, 8, -4, 14); }, '#6e4a2c'); curve(c, k => { k.moveTo(-16, 22); k.bezierCurveTo(-38, 18, -38, -12, -22, -26); }, 'rgba(225,170,95,.6)', 2.6); curve(c, k => { k.moveTo(-14, 14); k.bezierCurveTo(-28, 6, -26, -12, -14, -22); }, 'rgba(40,24,12,.4)', 2);
    ell(c, 2, 10, 14, 19, '#7c6238', .1); ell(c, 7, 12, 8, 14, '#eb9440', .1); curve(c, k => { k.moveTo(-1, 2); k.quadraticCurveTo(-3, 14, 3, 25); }, 'rgba(30,20,10,.5)', 1.6); ell(c, 4, 26, 11, 4.6, '#5e4526');
    ell(c, 10, -14, 11, 10, '#7c6238'); poly(c, [2, -19, 1, -33, 9, -23], '#5e4526'); poly(c, [10, -23, 14, -35, 18, -21], '#5e4526'); ell(c, 18.6, -11, 5.4, 4.6, '#eb9440'); ell(c, 23.6, -12.4, 1.8, 1.6, '#1b1410'); ell(c, 12.4, -16, 3.3, 3.3, '#f0d8b0'); eye(c, 12.4, -16, 2.3);
    ln(c, [8, 2, 19, 1], '#5e4526', 4.4); c.save(); c.translate(23, 0); c.rotate(.35); ell(c, 0, 0, 4.4, 7.4, '#6b4a26'); for (let i = -2; i <= 2; i++) ln(c, [-3.4, i * 2.6, 3.4, i * 2.6 - 1.6], 'rgba(30,18,8,.55)', 1); c.restore(); c.restore(); };
  const rabbit = c => { shadow(c, 50, 91, 32, 3.6); c.save(); c.translate(48, 64); c.scale(1.08, 1.08);
    ell(c, -23, 8, 7, 7, '#f6f2ea'); ell(c, -4, 6, 22, 17, '#8f7a64'); ell(c, -10, -2, 12, 6, 'rgba(60,45,32,.22)'); ell(c, -8, 18, 13, 6.4, '#7c6954'); ell(c, 14, 20.6, 6.4, 3.8, '#7c6954');
    ell(c, 11, -31, 4.8, 16, '#7c6954', .12); ell(c, 22, -30, 5, 16, '#8f7a64', .36); ell(c, 22.6, -30, 2.4, 12, '#e8b9a8', .36);
    ell(c, 18, -8, 12.5, 11, '#8f7a64'); ell(c, 26, -4, 6.2, 5.2, '#b5a28a'); ell(c, 30.8, -6.4, 1.9, 1.7, '#5a2f2a'); ell(c, 20, -11, 3.3, 3.3, '#e9dcc8'); eye(c, 20, -11, 2.4); for (const d of [-1.6, 1]) ln(c, [27, -3 + d, 36, -4 + d * 2.4], 'rgba(255,255,255,.8)', .8); c.restore(); };
  const mole = c => { shadow(c, 50, 92, 46, 4); const fur = '#46434c', pk = '#f0a3a8';
    sm(c, [50, 50, 78, 58, 98, 84, 96, 94, 50, 96, 4, 94, 2, 84, 22, 58], '#7a5a3c'); [[14, 80, 7], [28, 70, 6], [84, 78, 7], [72, 68, 6], [22, 90, 6], [78, 90, 6], [50, 92, 7]].forEach(p => ell(c, p[0], p[1], p[2], p[2] * .8, '#8f6c48')); [[10, 62], [90, 60], [18, 50], [84, 48]].forEach(p => ell(c, p[0], p[1], 2.4, 2, '#7a5a3c'));
    ell(c, 50, 68, 26, 11, '#35241a');
    shape(c, k => { k.moveTo(30, 70); k.bezierCurveTo(28, 34, 38, 22, 50, 22); k.bezierCurveTo(62, 22, 72, 34, 70, 70); k.bezierCurveTo(60, 76, 40, 76, 30, 70); }, fur); ell(c, 43, 38, 6, 10, 'rgba(255,255,255,.09)', .3);
    ell(c, 50, 44, 8.6, 9.6, '#5a5660'); ell(c, 50, 38.6, 5, 4.4, pk); ell(c, 48.4, 38, 1, 1.2, '#b55a66'); ell(c, 51.6, 38, 1, 1.2, '#b55a66'); ell(c, 41.6, 34, 1.5, 1.5, '#0c0a0c'); ell(c, 58.4, 34, 1.5, 1.5, '#0c0a0c'); smile(c, 50, 45, 3.4, '#1c1a20');
    for (const s of [-1, 1]) { for (const d of [0, 3.4]) ln(c, [50 + s * 8, 43 + d, 50 + s * 19, 41 + d * 1.8], 'rgba(230,225,235,.7)', .9); c.save(); c.translate(50 + s * 23, 68); c.rotate(s * .5); ell(c, 0, 0, 10, 7, pk); for (let i = -2; i <= 2; i++) poly(c, [i * 3.8 - 1.7, 5, i * 3.8 + s * 1, 14 - Math.abs(i) * 1.2, i * 3.8 + 1.7, 5], '#fbf3e2'); c.restore(); } };

  const MAP = {
    'Red': swatch('#d5312c', '#8a1a16', .32), 'Black': swatch('#1c1a1c', '#000', .3), 'White': swatch('#fffefa', '#7d6f60', .0), 'Yellow': swatch('#f8d32e', '#b58a0c', .5), 'Blue': swatch('#2a6fd6', '#17408a', .32), 'Orange': swatch('#f28a1d', '#a8560c', .36), 'Brown': swatch('#7a4a26', '#44270f', .26),
    'Rain': rain, 'Sun': sun, 'Wind': wind, 'Snow': snow, 'Hail': hail, 'Lightning': lightning,
    'Beaver': beaver, 'Coyote': coyote, 'Elk': elk, 'Deer': deer, 'Eagle': eagle, 'Salmon': salmon, 'Eel': eel, 'Sturgeon': sturgeon,
    'Camas': camas, 'Acorns': acorns, 'Salmonberry': salmonberry, 'Strawberries': strawberries, 'Spruce tree': c => { shadow(c, 50, 94, 26, 3.4); spruce(c); },
    'Crab': crab, 'Oyster': oyster, 'Clam': clam, 'Shrimp': shrimp, 'Whale': whale, 'Sea otter': otter, 'Trout': trout, 'Raccoon': raccoon,
    'Squirrel': squirrel, 'Rabbit': rabbit, 'Skunk': skunk, 'Mole': mole, 'Cougar': cougar, 'Crow': crow, 'Jay': jay, 'Hawk': hawk, 'Fly': fly,
    'Fire': fire, 'Stone': stone, 'Sky': sky, 'Hand': hand, 'Knee': knee, 'Grandmother': grandmother, 'Grandchild': grandchild, 'Man': man,
    'House': house, 'Food': food, 'Cold': cold, 'Sweet': sweet, 'Small': small, 'Far': far, 'Dance': dance, 'Sing': sing, 'Come here!': come
  };
  for (let i = 1; i <= 12; i++) MAP[String(i)] = num(i);
  const generic = c => { spark(c, 50, 50, 32, '#e0a020'); ell(c, 50, 50, 8, 8, '#fff6dc'); };
  /* pictures for future words that have no picture of their own yet: chosen by category */
  const paw = c => { ell(c, 50, 64, 20, 17, '#7a5a3c'); [[24, 44, -.5], [40, 28, -.15], [60, 28, .15], [76, 44, .5]].forEach(p => ell(c, p[0], p[1], 8, 10.5, '#7a5a3c', p[2])); };
  const FALL = {
    'Colors': c => { ell(c, 38, 40, 24, 24, '#d5312c'); ell(c, 64, 44, 22, 22, '#f8d32e'); ell(c, 50, 64, 23, 23, '#2a6fd6'); },
    'Weather': c => { ell(c, 66, 34, 18, 18, '#ffc83a'); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ln(c, [66 + Math.cos(a) * 23, 34 + Math.sin(a) * 23, 66 + Math.cos(a) * 30, 34 + Math.sin(a) * 30], '#f0a020', 4); } cloud(c, 44, 60, 1.1, '#e9f0f5', '#c9d6df'); },
    'Animals': paw,
    'Plants': c => { curve(c, k => { k.moveTo(50, 96); k.quadraticCurveTo(46, 70, 50, 44); }, '#4d8a3c', 4.4); leaf(c, 50, 30, 2.4, -PI / 2, '#5f9a48', '#3d6e30'); leaf(c, 32, 66, 1.6, -2.5, '#6fa55a', '#3d6e30'); leaf(c, 68, 72, 1.6, -.6, '#6fa55a', '#3d6e30'); },
    'Shore': c => { sm(c, [50, 16, 84, 30, 90, 56, 50, 70, 10, 56, 16, 30], '#f0dcae'); st(c, '#a07a44', 2.6); for (const x of [26, 38, 50, 62, 74]) ln(c, [50, 20, x, 62 - Math.abs(x - 50) * .25], 'rgba(150,105,55,.7)', 2); waterline(c, 82); waterline(c, 93, '#5fa9d6', 3.4); },
    'Birds': c => { curve(c, k => { k.moveTo(8, 46); k.quadraticCurveTo(30, 22, 50, 54); k.quadraticCurveTo(70, 22, 92, 46); }, '#3a4656', 8); ell(c, 50, 56, 7, 9, '#3a4656'); poly(c, [46, 62, 50, 72, 54, 62], '#e0b030'); },
    'Nature': c => { ell(c, 74, 26, 12, 12, '#ffc83a'); sm(c, [50, 50, 110, 70, 110, 120, -10, 120, -10, 70], '#7fb069'); spruce(c, 34, 84, .62); },
    'Body': c => { shadow(c, 50, 93, 22, 3.6); person(c, 50, 93, 86, { top: '#e8862a', la: [-.34, -.66], ra: [.34, -.66] }); },
    'Family': c => { person(c, 36, 94, 80, { top: '#2f7f86', ra: [.3, -.5] }); person(c, 70, 94, 52, { top: '#e8862a', la: [-.27, -.55], leg: '#2f5fa8' }); },
    'Home': c => { ln(c, [10, 50, 50, 16, 90, 50], '#6e4628', 7); ln(c, [20, 46, 20, 88, 80, 88, 80, 46], '#b98552', 7); spark(c, 50, 62, 15, '#e0a020'); },
    'Describing': c => { rr(c, 10, 14, 80, 56, 16, '#fff8e8'); st(c, '#7a5230', 3); poly(c, [30, 68, 26, 90, 48, 69], '#fff8e8'); ln(c, [30, 69, 26, 90, 48, 70], '#7a5230', 3); spark(c, 50, 42, 20, '#e0a020'); },
    'Actions': c => { for (const y of [30, 50, 70]) ln(c, [8, y, 30 - Math.abs(y - 50) * .5, y], '#f0a81c', 5); poly(c, [38, 36, 62, 36, 62, 20, 94, 50, 62, 80, 62, 64, 38, 64], '#c2542d'); }
  };
  /* pictures that used to run past the edge of their box (a tail, a wing tip, a music note cut off straight):
     [scale, shift x, shift y] brings the whole drawing back inside. Nothing is redrawn. */
  const FIT = { 'Beaver': [.89, 10.1, 6.8], 'Coyote': [.945, 4.9, 2.8], 'Eagle': [.928, 5.5, 3.8], 'Salmon': [1, 3.2, 0], 'Cougar': [.942, 3.1, 3.4], 'Crow': [.95, .5, 2.6], 'Spruce tree': [.98, 1, 2.9], 'Cold': [.97, 1.4, -1], 'Small': [.94, 4.2, 3], 'Come here!': [.95, 1.2, 3], 'Grandchild': [.93, 3.5, 4], 'Dance': [.89, 4.5, 5.7], 'Sing': [.98, 0, 5] };
  const mk = px => { const v = document.createElement('canvas'); v.width = v.height = px; return v; };
  const cache = new Map(); let held = 0; const BUDGET = 7e6;      /* pixels kept (28 MB): every word picture at journal size at once, or a whole trail's signs and cards; the least recently used go first */
  /* returns a canvas with the picture for a meaning (px = size in device pixels).
     category is optional: it only matters for a meaning that has no picture of its own. */
  function get(meaning, px = 200, category) {
    meaning = String(meaning); const own = MAP[meaning];
    const key = meaning + '|' + px + (own ? '' : '|' + (category || '')); let cv = cache.get(key); if (cv) { cache.delete(key); cache.set(key, cv); /* used again: move to the fresh end */ return cv; }
    cv = mk(px); const c = cv.getContext('2d');
    try {
      const a = mk(px), k = a.getContext('2d'); k.scale(px / 100, px / 100);
      const fn = own || (/^\d+$/.test(meaning) ? num(+meaning) : (category && FALL[category]) || generic), F = own && FIT[meaning];
      if (F) { k.translate(F[1], F[2]); k.scale(F[0], F[0]); }
      try { fn(k); } catch (e) { k.setTransform(px / 100, 0, 0, px / 100, 0, 0); k.clearRect(0, 0, 100, 100); k._sh = null; generic(k); }
      /* soft dark edge all round, so pale things still read on the cream cards and signs */
      const s = mk(px), q = s.getContext('2d'); q.drawImage(a, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = INK; q.fillRect(0, 0, px, px);
      const t = mk(px), u = t.getContext('2d'), r = Math.max(.7, px * .009); for (let i = 0; i < 8; i++) u.drawImage(s, Math.cos(i / 8 * TAU) * r, Math.sin(i / 8 * TAU) * r);
      c.save(); c.scale(px / 100, px / 100); if (F) { c.translate(F[1], F[2]); c.scale(F[0], F[0]); } (k._sh || []).forEach(h => ell(c, h[0], h[1], h[2], h[3], 'rgba(60,40,20,.16)')); c.restore();
      c.globalAlpha = .5; c.drawImage(t, 0, 0); c.globalAlpha = 1; c.drawImage(a, 0, 0);
      a.width = a.height = s.width = s.height = t.width = t.height = 0;      /* the three working canvases give their memory back now (iPhone Safari is slow to collect dropped canvases) */
    } catch (e) { try { c.setTransform(px / 100, 0, 0, px / 100, 0, 0); generic(c); } catch (e2) { } }
    cache.set(key, cv); held += px * px;
    /* every user draws from the cache at once and keeps no picture, so the oldest can be let go; 1 x 1 (not 0) so a stray use draws nothing instead of failing */
    for (const [k2, v] of cache) { if (held <= BUDGET || k2 === key) break; cache.delete(k2); held -= v.width * v.height; v.width = v.height = 1; }
    return cv;
  }
  return { get, has: m => !!MAP[m], names: () => Object.keys(MAP), flame, spark };
})();

