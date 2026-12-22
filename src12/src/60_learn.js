/* ===== Language Quest 1.2 — learning screens =====
   The rules (what is due, what is strong, how a missed word comes back) are in play2.js. This file holds what the player sees of them:
   1. the language under a "Which word…" question, and a word's own note on its first card when there is room
   2. a second try that is still missed comes back with one wrong sign faded (Easy pace)
   3. listening questions: asleep until a word has a real recording (w.audio, set by the recordings list in world.js). Never made-up speech.
   4. "Do you remember this word?": one card on the Daily Tide, only for a word that is already strong
   Loads last before main.js; it wraps functions and never changes the word data. Saved (add only): save.say = false when new words should not play by themselves. */

/* ---------- 1 and 2: the question card ---------- */
const Hear = {
  /* a word can be listened to: a real recording, and the sound is on */
  can(w) { return !!(w && w.audio && save.sound); },
  any() { return WORDS.some(w => w.audio); },
  auto() { return save.say !== false; },
  /* every other "what does this word mean" sign on a trail becomes "listen". Not a picture row, not a second try, and not on Fast pace, where there is no time to listen again */
  ask(q, st) { if (q.qt !== 'M' || q.pickRow || !st || st.again || fast() || !this.can(q.w)) return false; R.hears = (R.hears || 0) + 1; return R.hears % 2 === 1; },
  written(q) { return `<div class="big word">${esc(q.w.word)}</div><div class="lang">${esc(q.w.lang || '')}</div>`; },
  prompt(q) {
    q.hear = true; const btn = `<button data-act="say" data-arg="${q.w.i}">${svg('sound')}Listen</button>`;
    promptEl.innerHTML = `<div class="eyebrow">Listen. What does it mean?</div><div class="hear">${btn}<button class="wr" data-act="hearw">Show the word</button></div>`;
    const g = R.gate, f0 = Rec.st.failed, s0 = Rec.st.started; let n = 0; Rec.say(q.w.audio);
    const look = () => {                                     // the recording did not start (missing file, no permission to play): the written word is there within three seconds
      if (!R || R.gate !== g || g.done || q.shown) return; if (Rec.st.started > s0) return;
      if (Rec.st.failed > f0 || ++n > 9) this.show(); else setTimeout(look, 300);
    }; setTimeout(look, 300);
  },
  show() {
    const g = R && R.gate, q = g && g.q; if (!q || g.done || !q.hear || q.shown) return; q.shown = true;
    promptEl.innerHTML = `<div class="eyebrow">What does this word mean?</div>${this.written(q)}<div class="hear"><button data-act="say" data-arg="${q.w.i}">${svg('sound')}Listen</button></div>`;
  }
};
ACT.hearw = () => Hear.show();
{
  const sp0 = setPrompt;
  setPrompt = function (q) {
    sp0(q); const g = R && R.gate, st = g && g.st;
    if (g && +st.again >= 2 && g.cut == null && !fast()) { const wrong = [0, 1, 2].filter(i => i !== q.ci); g.cut = wrong[Math.floor(Math.random() * 2)]; }
    if (q.qt === 'R' && !q.pickRow && q.w.lang) promptEl.insertAdjacentHTML('beforeend', `<div class="lang rl">${esc(q.w.lang)}</div>`);
    if (Hear.ask(q, st)) Hear.prompt(q);
    for (const o of G.objs) if (o.k === 'wild' && o.gate === g) o.top = promptEl.offsetTop + promptEl.offsetHeight;      // the animal keeps clear of the question card as it is now
  };
  /* sound switched off in the middle of a listening question: the written word */
  const set0 = Snd.set; Snd.set = function (on) { const r = set0.apply(Snd, arguments); if (!on) Hear.show(); return r; };
  const rs0 = resolve; resolve = function (l) { const g = R && R.gate; if (g && !g.done && g.q.hear) Rec.stop(); rs0(l); };
  /* things picked up along the lanes cannot be missed, so they are not counted as signs answered right */
  const gh0 = gatherHit; gatherHit = function (o) { const c = mi(o.w).c; gh0(o); mi(o.w).c = c; };
}

/* ---------- the new-word card: its note, and its recording ---------- */
{
  const tc0 = teachCard;
  teachCard = function (w, n, cb) {
    const fresh = !known(w); tc0(w, n, cb);
    const c = modal.querySelector('.card.teach'), box = c && c.querySelector('.wct'), cb0 = c && c.querySelector('.cb');
    if (fresh && w.note && box) {
      box.insertAdjacentHTML('beforeend', `<p class="note nt">${esc(w.note)}</p>`);
      const over = () => cb0.scrollHeight > cb0.clientHeight + 1; cb0.style.maxHeight = ''; c.classList.remove('more');
      if (over()) { c.classList.add('slim'); if (over()) { c.classList.remove('slim'); box.querySelector('.nt').remove(); } }      // no room: the note is on the word's page in My words
      tidy(modal);
    }
    if (Hear.can(w) && Hear.auto()) setTimeout(() => { if (afterTeach === cb && modal.contains(c)) Rec.say(w.audio); }, 350);
  };
  const tk0 = ACT.taught; ACT.taught = function () { if (Rec.cur) Rec.stop(); tk0(); };
  /* Settings: only once there is something to hear */
  const sh0 = settingsHtml; settingsHtml = function (short) { const h = sh0(short); return Hear.any() ? h + `<div class="set"><h3>Say new words</h3>${seg('Say new words', 'setsay', Hear.auto() ? 'on' : 'off', [['on', 'On'], ['off', 'Off']])}</div>` : h; };
  ACT.setsay = a => { save.say = a === 'on'; persist(); refreshSet('setsay', a); };
}

/* ---------- 4: remember, look, tell ----------
   The picture and the meaning; the player thinks of the word, taps "Show me", then says how it went. No typing, no clock, no score.
   Only a word that signs have already shown to be strong gets this card, so tapping through can never make a word strong. */
const Recall = {
  cur: null,
  /* one of the day's signs (never a picture row or the animal) becomes the card: the same number of words, the same length */
  put(plan) {
    if (!plan || !plan.daily) return plan;
    const at = plan.steps.findIndex((s, k) => k > 0 && s.t === 'gate' && !s.pick && !s.wild && Learn.box(s.w) >= 3);
    if (at > 0) plan.steps[at] = { t: 'recall', w: plan.steps[at].w }; return plan;
  },
  open(st) {
    const r = R, w = st.w; this.cur = st; r.state = 'pause'; G.paused = true; tip(''); promptEl.className = ''; cardAt = performance.now();
    dlg(`Do you remember the word for ${say(w)}?`, `<div class="wc"><div class="wcp">${ico(w.meaning, 'pic')}</div><div class="wct"><div class="eyebrow">Do you remember this word?</div><div class="teachm">${esc(w.meaning)}</div><div class="chip">${esc(w.lang || '')}</div><p class="ask">Think of the word. Then look.</p></div></div>`,
      `<button class="btn pri" data-act="rshow">Show me</button>`, 'teach recall');
  },
  show() {
    const st = this.cur, w = st && st.w; if (!w) return; cardAt = performance.now();
    dlg(`${w.word} means ${say(w)}. Did you know it?`, wordCardHtml(w, 'Here it is', true) + '<p class="ask">Did you know it?</p>', `<div class="two2"><button class="btn" data-act="rsay" data-arg="0">Not yet</button><button class="btn" data-act="rsay" data-arg="1">I knew it</button></div>`, 'teach recall');
    const e = modal.querySelector('.teachw'); if (e) { e.tabIndex = -1; e.style.outline = 'none'; focusOn(e); }      // neither answer is picked out for the player
    if (Hear.can(w) && Hear.auto()) Rec.say(w.audio);
  },
  /* "Not yet" is as good an answer as "I knew it": the same sparks. The word is simply asked again tomorrow, as a sign. */
  say(yes) {
    const r = R, st = this.cur; if (!r || !st) return; this.cur = null; if (Rec.cur) Rec.stop(); card('');
    const m = mi(st.w), day = Progress.day(); if (yes) Learn.mark(st.w, true); else { m.b = 1; m.g = day; m.t = save.plays; m.d = day; }
    r.sparks += 2; setSparks(); st.done = true; persist(); r.si++; r.state = 'cruise'; r.wait = .6; G.paused = false; tip(yes ? 'You remembered!' : 'It will come round again', 2.2);
  }
};
Object.assign(ACT, { rshow() { Recall.show(); }, rsay(a) { Recall.say(a === '1'); } });
{
  const dp0 = Daily.plan; Daily.plan = function () { return Recall.put(dp0.call(this)); };
  const ns0 = nextStep; nextStep = function () { const st = R && R.steps[R.si]; if (st && st.t === 'recall') Recall.open(st); else ns0(); };
}
fixSave();
