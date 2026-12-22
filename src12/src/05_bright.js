/* ===== Language Quest 1.1 — bright stars: something to do after the last trail =====
   Once the game is finished (save.done), any finished trail can be walked again as a mixed-word challenge:
   that trail's own words, asked both ways, mixed with words from the whole game (mostly the ones this player
   finds hardest). No teach cards. Miss one sign or none and the trail keeps a fourth, brighter star.
   Nothing here changes trail stars, unlocks, bright fires or the Canoe Journey. A player who has not finished
   the game sees nothing new at all.
   Saved data (add only): save.bright = { "<trail index>": 1 }.
   This file loads before play2.js / play.js / screens.js, so it wraps their functions and installs the rest
   (the ACT button, the badges) the first time it is safe to. */
const Bright = {
  MISS: 1,                                                   // the kind rule: one miss is forgiven
  SIGNS: 12,
  cur: null, lastI: -1, ready: false,
  on() { return !!(save && save.done); },
  can(i) { return this.on() && i >= 0 && i < TRAILS.length && (save.stars[i] || 0) > 0 && WORDS.filter(known).length >= 6; },
  has(i) { return !!(save.bright && save.bright[i] && (save.stars[i] || 0) > 0); },
  count() { return TRAILS.filter(t => this.has(t.i)).length; },
  /* the next finished trail after i that has no bright star yet (wraps round); -1 when every trail has one */
  next(i) { const T = TRAILS.length; for (let k = 1; k <= T; k++) { const j = (i + k) % T; if (this.can(j) && !this.has(j)) return j; } return -1; },
  repair() {
    const s = save; if (!s || typeof s !== 'object') return;
    if (!s.bright || typeof s.bright !== 'object' || Array.isArray(s.bright)) s.bright = {};
    for (const k in s.bright) { const n = +k; if (!(Math.floor(n) === n && n >= 0 && n < TRAILS.length && String(n) === k) || !s.bright[k]) delete s.bright[k]; else s.bright[k] = 1; }
  },
  /* the challenge: this trail's words asked both ways, the rest from the whole game, hardest first */
  plan(i) {
    this.cur = null; if (!this.can(i)) return null;
    const own = (i * 3 < NW ? Learn.fresh(i) : []).filter(known).slice(0, 3), n = this.SIGNS - own.length * 2;
    const weak = Learn.review(own, Math.max(0, n - 2)), rest = shuffle(WORDS.filter(w => known(w) && !own.includes(w) && !weak.includes(w)));
    const mix = weak.concat(rest.slice(0, n - weak.length));
    let gates = []; own.forEach(w => { gates.push({ t: 'gate', w, qt: 'M', review: true }); gates.push({ t: 'gate', w, qt: 'R', review: true }); });
    mix.forEach(w => { const b = Learn.box(w); gates.push({ t: 'gate', w, qt: b <= 1 ? 'M' : b >= 3 ? 'R' : Math.random() < .5 ? 'M' : 'R', review: true, pic: b >= 3 }); });
    if (gates.length < 6) return null;
    for (let k = 0; k < 30; k++) { gates = shuffle(gates); if (!gates.some((g, j) => j && g.w === gates[j - 1].w)) break; }   // the same word never twice in a row
    const steps = gates.slice(), half = Math.ceil(steps.length / 2); steps.splice(half, 0, { t: 'run', form: 'weave' });   // sparks to rest with, half way
    steps.push({ t: 'camp' });
    return this.cur = { fresh: [], steps, pool: own.concat(mix), bright: true };
  },
  go(a) { const i = Math.floor(+a); if (this.can(i)) startTrail(i, 'bright'); },
  star(on, cls, quiet) {
    return `<span class="brs${on ? ' on' : ''}${cls ? ' ' + cls : ''}"${quiet ? ' aria-hidden="true"' : ` role="img" aria-label="${on ? 'Bright star' : 'No bright star yet'}"`}><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${STARP}"/></svg></span>`;
  },
  /* the ACT button and the two badges are added once play2.js and screens.js have loaded */
  install() {
    if (this.ready) return; let P, A; try { P = Progress; A = ACT; } catch (e) { return; }
    this.ready = true; A.bright = a => Bright.go(a);
    const d0 = P.defs;
    P.defs = function () {
      const d = d0.call(this);
      if (Bright.on()) d.push(['bright1', 'Bright star', 'Earn a bright star on a trail', () => Bright.count() >= 1], ['brightAll', 'Every bright star', 'Earn the bright star on every trail', () => Bright.count() >= TRAILS.length]);
      return d;
    };
  },
  /* trail map: a count, and the bright star beside each trail's fire. Only once the game is finished. */
  map() {
    if (!this.on()) return; this.repair();
    const wrap = scr.querySelector('.mapp .wrap'); if (!wrap) return;
    const n = this.count(), T = TRAILS.length, all = n >= T;
    const line = `<p class="sum sm2 brsum">${this.star(true, '', true)}<span>Bright stars <b>${n}</b> of ${T}</span><small>${all ? 'Every trail has its bright star!' : 'Tap a trail to try for its bright star.'}</small></p>`;
    const j = wrap.querySelector('[data-act="journey"]'), ch = wrap.querySelector('.chap');
    if (j) j.insertAdjacentHTML('afterend', line); else if (ch) ch.insertAdjacentHTML('beforebegin', line);
    wrap.querySelectorAll('.trail.done').forEach(b => {
      const i = +b.dataset.arg, has = this.has(i), f = b.querySelector('.sfm .fm'); if (!f || !this.can(i)) return;
      const row = document.createElement('span'); row.className = 'brrow'; f.parentNode.insertBefore(row, f); row.appendChild(f); row.insertAdjacentHTML('beforeend', this.star(has, '', true));
      if (has) b.setAttribute('aria-label', (b.getAttribute('aria-label') || '') + ', bright star');
    });
    if (this.lastI >= 0) { const b = wrap.querySelector(`.trail[data-arg="${this.lastI}"]`); this.lastI = -1; if (b) try { b.scrollIntoView({ block: 'center' }); } catch (e) { } }
  },
  /* the trail card that was already there carries the one way in */
  intro(i) {
    if (!this.can(i)) return; const c = modal.querySelector('.card.intro'), go = c && c.querySelector('.acts [data-act="go"]'); if (!go) return;
    const has = this.has(i), sf = c.querySelector('.sf'); if (sf) sf.insertAdjacentHTML('beforeend', this.star(has, 'md'));
    go.insertAdjacentHTML('afterend', `<button class="btn brgo" data-act="bright" data-arg="${i}">${this.star(true, '', true)}<span>${has ? 'Bright star again' : 'Try for the bright star'}<small>Words from all the trails</small></span></button>`);
  },
  /* the results card that was already there, with the bright star in place of the three stars */
  card(r) {
    const c = modal.querySelector('.card.res'), cb = c && c.querySelector('.cb'), acts = c && c.querySelector('.acts'); if (!cb || !acts) return;
    const i = r.i, t = TRAILS[i], T = TRAILS.length, n = this.count(), win = !!r.brightWin, m = r.misses, q = s => cb.querySelector(s);
    const eb = q('.eyebrow'), h = q('h2'), st = q('.stars'), lead = q('.lead'), camp = acts.querySelector('.campb');
    if (eb) eb.textContent = 'Bright star · Trail ' + (i + 1); if (h) h.textContent = t.name;
    const big = `<div class="brbig${win ? ' win' : ''}${r.brightNew ? ' new' : ''}">${this.star(win, 'xl')}</div>`;
    if (st) st.outerHTML = big; else if (h) h.insertAdjacentHTML('afterend', big);
    const say1 = r.brightAll ? `All ${T} bright stars. Every trail shines!` : r.brightNew ? (m ? 'Bright star earned! Only one miss.' : 'Bright star earned! Every sign right.') : win ? 'You kept your bright star. Well done!'
      : `${m} misses this time. Miss one or none to earn the bright star. Nothing is lost.`;
    if (lead) lead.innerHTML = esc(say1) + `<span class="brcount">Bright stars <b>${n}</b> of ${T}</span>`;
    const ms = (r.missed || []).slice(0, 6);
    if (ms.length) { cb.insertAdjacentHTML('beforeend', `<h3 class="sub3">${ms.length === 1 ? 'A word to look at again' : 'Words to look at again'}</h3><div class="learns">` + ms.map(w => `<div class="learn">${ico(w.meaning)}<div><div class="word">${esc(w.word)}</div><span>${esc(w.meaning)}</span></div></div>`).join('') + '</div>'); hydrate(cb); }
    const nx = this.next(i), campB = camp ? camp.outerHTML : '';
    acts.innerHTML = (win ? (nx >= 0 ? `<button class="btn pri" data-act="bright" data-arg="${nx}"><span>Next bright star<small>Trail ${nx + 1} · ${esc(TRAILS[nx].name)}</small></span>${svg('next')}</button><button class="btn" data-act="map">Trails</button>`
      : `<button class="btn pri" data-act="map">Trails</button><button class="btn" data-act="title">Home</button>`)
      : `<button class="btn pri" data-act="bright" data-arg="${i}">${svg('play')}Try again</button><button class="btn" data-act="map">Trails</button>`) + campB;
    c.classList.add('brres'); modal.setAttribute('aria-label', `Bright star, trail ${i + 1}. ${say1} Bright stars ${n} of ${T}.`);
    tidy(modal); focusOn(acts.querySelector('.btn.pri'));
    if (r.brightNew) setTimeout(() => { if (R === r && modal.querySelector('.brres')) Snd.play('unlock'); }, 1000);
  }
};

/* ---------- wraps (these functions are declared in files that load later; the names stay the same) ---------- */
{
  const fs0 = fixSave; fixSave = function () { const s = fs0(); Bright.repair(); Bright.install(); return s; };
  const st0 = startTrail;
  startTrail = function (i, practice) {
    Bright.cur = null; if (practice !== 'bright') return st0(i, practice);
    const w0 = window.LQWX; if (!w0) window.LQWX = 'dusk';      // the challenge is walked as evening comes on, when the first stars show
    try { st0(i, 'bright'); } finally { window.LQWX = w0; }
    if (R && Bright.cur && R.steps === Bright.cur.steps) { R.bright = true; Bright.lastI = R.i; tip('Bright star: one miss is okay', 5); $('#pills').classList.add('brp'); $('#pills').classList.remove('out'); }
  };
  const pl0 = pills; pills = function () { pl0(); const el = $('#pills'), on = !!(R && R.bright); el.classList.toggle('brp', on); el.classList.toggle('out', on && R.misses > Bright.MISS); };
  const fr0 = finishRun;
  finishRun = function () {
    const r = R;
    if (r && r.bright) {
      Bright.repair(); save.prac--;                           // a bright star run is not a practice round (finishRun adds one back)
      r.brightWin = r.misses <= Bright.MISS; r.brightNew = r.brightWin && !Bright.has(r.i);
      if (r.brightWin) save.bright[r.i] = 1; r.brightAll = r.brightNew && Bright.count() >= TRAILS.length;
    }
    fr0();
  };
  const rs0 = results; results = function () { rs0(); const r = R; if (r && r.bright) try { Bright.card(r); } catch (e) { } };
  const sm0 = showMap; showMap = function () { sm0(); try { Bright.install(); Bright.map(); } catch (e) { } $('#pills').classList.remove('brp', 'out'); };
  const ic0 = introCard; introCard = function (i) { ic0(i); try { Bright.install(); Bright.intro(+i); } catch (e) { } };
}

