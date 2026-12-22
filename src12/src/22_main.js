/* ===== Language Quest — input, frame loop, boot ===== */
/* which lane a tap means: the sign under the finger when signs are close, otherwise the left / middle / right third of the screen */
let onSign = false;                                         // was the last tap on (or close to) a sign?
function laneAt(x, y) {
  const g = R.gate, live = g && !g.done, hold = R.state === 'hold'; onSign = false;
  let c = G.W / 2, w = Math.min(S(ZP), G.W / 3);
  if (live && g.z < 7) {
    const s = S(g.z), base = PY(g.z) - (G.th.water ? 0 : s * .2), top = base - s * 1.13, c0 = PX(0, g.z);
    onSign = y > top - s * .3 && y < base + s * .22 && Math.abs(x - c0) < s * 1.75;      // a generous band around the three signs; gaps go to the nearest sign
    if (hold) { const pr = promptEl.getBoundingClientRect(); if (y < pr.bottom + 4 && x > pr.left - 4 && x < pr.right + 4) onSign = false; if (!onSign) return null; }   // anywhere else is not an answer
    if (onSign) { c = c0; w = s; }
  }
  return x < c - w / 2 ? -1 : x > c + w / 2 ? 1 : 0;
}
let ptr = null;
cv.addEventListener('pointerdown', e => {
  Snd.init(); if (!R || G.paused) return;
  if (e.isPrimary === false || (e.pointerType === 'mouse' && e.button !== 0)) return;
  e.preventDefault();
  if (typeof palTap === 'function' && palTap(e.clientX, e.clientY)) return;      // a tap on your companion pets it and does not steer
  if (typeof harvestTap === 'function' && harvestTap(e.clientX, e.clientY)) return;      // a tap on a clam show, berry bush, school of smelt or piece of driftwood picks it
  const l = laneAt(e.clientX, e.clientY); if (l == null) return;
  const p = ptr = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), lane0: G.lane, hold: R.state === 'hold' };
  /* 1.2: a touch on a sign answers at once. A touch anywhere else waits a moment to see whether it is the start of a slide,
     so beginning a slide on one side of the screen no longer throws the traveller to that side first. */
  if (onSign || p.hold) steer(l, false, !onSign);
  else { p.tapL = l; p.tm = setTimeout(() => { if (ptr === p && !p.drag && p.tapL != null) { p.tapL = null; p.tapped = true; steer(l, false, true); } }, 130); }
});
/* slide: hold a finger down and slide. Each lane takes the same short slide (about an eighth of the screen), measured from where the last
   move happened, so going back the other way is as easy as going forward, and sliding on past the edge lane is never "saved up". */
function slideStep(p, s) { const l = clamp(G.lane + s, -1, 1); p.moved = true; if (l !== G.lane) steer(l, true); }
cv.addEventListener('pointermove', e => {
  const p = ptr; if (!p || e.pointerId !== p.id || p.hold || !R || G.paused) return;
  const x = e.clientX, dx = x - p.x, dy = e.clientY - p.y;
  if (!p.drag) {
    if (Math.abs(dx) < 16 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    p.drag = true; clearTimeout(p.tm); p.tapL = null; p.ax = p.x; p.dir = 0; p.ext = x;
    if (p.tapped && G.lane !== p.lane0) steer(p.lane0, true);      // the touch had already moved the traveller: the slide starts from where they were
    try { cv.setPointerCapture(e.pointerId); } catch (err) { }
  }
  e.preventDefault();
  const T = clamp(G.W * .13, 44, 84), T0 = T * .7, TR = T * .8;
  for (let k = 0; k < 4; k++) {
    if (!p.dir) { const d = x - p.ax; if (Math.abs(d) < T0) break; p.dir = d > 0 ? 1 : -1; p.ax += p.dir * T0; p.ext = x; slideStep(p, p.dir); continue; }
    if ((x - p.ext) * p.dir > 0) p.ext = x;
    if ((x - p.ax) * p.dir >= T) { p.ax += p.dir * T; slideStep(p, p.dir); }
    else if ((p.ext - x) * p.dir >= TR) { p.dir = -p.dir; p.ax = p.ext + p.dir * TR; p.ext = x; slideStep(p, p.dir); }
    else break;
  }
});
const ptrEnd = e => {
  if (!ptr || e.pointerId !== ptr.id) return; const p = ptr; ptr = null; clearTimeout(p.tm);
  if (e.type !== 'pointerup' || p.hold || !R || G.paused) return;
  if (!p.drag) { if (p.tapL != null) steer(p.tapL, false, true); return; }      // a plain tap away from the signs steers to that side
  if (!p.moved) { const dx = e.clientX - p.x; if (Math.abs(dx) >= 16 && performance.now() - p.t < 300) steer(clamp(G.lane + (dx > 0 ? 1 : -1), -1, 1), true); }      // a short quick flick
};
cv.addEventListener('pointerup', ptrEnd); cv.addEventListener('pointercancel', ptrEnd);
cv.addEventListener('contextmenu', e => e.preventDefault());
/* a card that opens by itself (new word, results) must not be closed by a tap that was meant for steering */
document.addEventListener('click', e => { if (performance.now() - cardAt < 450 && e.target && e.target.closest && e.target.closest('#modal')) { e.stopPropagation(); e.preventDefault(); } }, true);

window.addEventListener('keydown', e => {
  const k = e.key, cardOpen = modal.classList.contains('on');
  if (k === 'Escape' || ((k === 'p' || k === 'P') && R && !cardOpen)) { if (e.repeat) return; if (R && !G.paused && !cardOpen) pauseCard(); else if (R && modal.querySelector('[data-act="resume"]')) ACT.resume(); return; }
  if (!R || G.paused || cardOpen || e.ctrlKey || e.metaKey || e.altKey) return;
  if ((k === 'Enter' || k === ' ') && e.target && e.target.closest && e.target.closest('button,a')) return;   // a focused button gets the key
  const game = k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'a' || k === 'A' || k === 'd' || k === 'D' || k === '1' || k === '2' || k === '3' || k === 'Enter' || k === ' ' || k === 'e' || k === 'E';
  if (!game) return; e.preventDefault();                   // also stops Enter / Space from pressing a focused button (pause)
  if (e.repeat) return;
  const ae = document.activeElement; if (ae && ae !== document.body && ae.blur) ae.blur();
  if (k === 'ArrowLeft' || k === 'a' || k === 'A') { G.lane = clamp(G.lane - 1, -1, 1); if (R.state === 'gate' && R.pend != null) R.pend = G.lane; }
  else if (k === 'ArrowRight' || k === 'd' || k === 'D') { G.lane = clamp(G.lane + 1, -1, 1); if (R.state === 'gate' && R.pend != null) R.pend = G.lane; }
  else if (k === 'e' || k === 'E') useEmber();
  else if (k === '1' || k === '2' || k === '3') steer(+k - 2);
  else if (R.state === 'hold') choose(G.lane);
  else if (R.state === 'shown') steer(G.lane);
  if (R && R.state === 'shown' && !R.ok && (k.indexOf('Arrow') === 0 || /^[adAD]$/.test(k))) steer(G.lane);
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { ptr = null; if (R && !G.paused && R.state !== 'camp' && R.state !== 'pause') pauseCard(); persist(); } });
window.addEventListener('pagehide', () => persist());

/* ---------- go ---------- */
let last = 0, wander = 3, ema = .016, nfr = 0;
/* The title screen draws its moving picture all the time. Left alone (no touch or key for 20 seconds) it is drawn at half the rate, and after 3 minutes it
   holds still, until the next touch. Nothing changes while anyone is playing or touching the screen. */
let awake = performance.now(), napSkip = false;
const wake = () => { awake = performance.now(); };
['pointerdown', 'touchstart', 'keydown'].forEach(n => window.addEventListener(n, wake, true)); window.addEventListener('resize', wake); document.addEventListener('visibilitychange', wake);
function frame(ts) {
  const nap = R || G.covered ? 0 : performance.now() - awake;
  if (nap > 180000 || (nap > 20000 && (napSkip = !napSkip))) { requestAnimationFrame(frame); return; }      /* 'last' is left as it was, so the next frame drawn covers the time */
  const dt = Math.min(.05, (ts - last) / 1000 || 0); last = ts;
  if (!G.covered && G.th) {
    if (!G.paused && dt > 0 && nap < 20000) qualityTick(dt);      /* slow frames: step the quality down (perf.js); a napping title screen is not judged */
    if (!G.paused) { G.t += dt; stepWorld(dt); if (R) updateRun(dt); else { wander -= dt; if (wander < 0) { wander = 3 + Math.random() * 3; G.lane = Math.floor(Math.random() * 3) - 1; } } }
    /* a card is open and the world's clock is stopped: every frame would be the same picture, so it is drawn only when something changed */
    if (!G.paused) { G.dirty = 2; render(dt); } else if (G.dirty > 0 || G.shake > 0 || G.flash > 0) { G.dirty--; render(dt); }
  }
  requestAnimationFrame(frame);
}
document.documentElement.classList.toggle('big', !!save.big);
perfBoot(); Camp.apply(); resize(); showTitle(); requestAnimationFrame(frame);
/* for the test tools. ff(seconds) runs the game clock forward without drawing. */
window.LQ = { G, save: () => save, start: startTrail, steer, R: () => R, Learn, Progress, Camp,
  ff(secs) { for (let t = 0; t < secs && R && !G.paused; t += 1 / 30) { G.t += 1 / 30; stepWorld(1 / 30); updateRun(1 / 30); } } };


