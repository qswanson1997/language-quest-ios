/* ===== Language Quest 1.2: learners on one device, the word list, the Teacher view =====
   Loads after screens.js and before main.js.
   The save stays ONE blob. The learner who is playing is at the top level, exactly where 1.1 code expects it; the others wait in
   save.learners[i].data. A save with one player has no save.learners at all.
     save.learners = [{ id, name, mark, data }]   (data is absent for the learner in save.who)
   Device-wide (stays put on a switch): sound, music, vib (the device and the room), wn (the "What's new" card), rst, learners, who.
   Per learner (everything else, including anything added later): progress, pace, Large text, tips, Camp, Daily Tide, time played.
   Names stay on the device and are never put on the share picture. */
const Learners = {
  MAX: 6, LEN: 14, DEV: ['sound', 'music', 'vib', 'wn', 'rst', 'learners', 'who', 'lqw'],
  MARKS: ['Salmon', 'Eagle', 'Whale', 'Elk', 'Beaver', 'Rabbit', 'Raccoon', 'Strawberries'],      // word pictures; never a person
  all() { return Array.isArray(save.learners) ? save.learners : []; },
  many() { return this.all().length > 1; },
  cur() { return this.all().find(l => l.id === save.who) || null; },
  name(l) { return l ? l.name || 'Learner ' + l.id : 'Learner 1'; },
  clean(v) { return String(v == null ? '' : v).replace(/[<>&"`\\\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim().slice(0, this.LEN); },
  freeId(a) { let n = 1; while (a.some(l => l.id === n)) n++; return n; },
  freeMark(a) { return this.MARKS.find(m => !a.some(l => l.mark === m)) || this.MARKS[0]; },
  blank(big) { return { stars: [], unlocked: 0, mi: {}, sparks: 0, pace: '', big: !!big, tut: 0, v12: 'new' }; },
  /* repair gently: progress is never thrown away here */
  repair() {
    const s = save; if (!('learners' in s)) { delete s.who; return; }
    const obj = v => v && typeof v === 'object' && !Array.isArray(v);
    const a = Array.isArray(s.learners) ? s.learners.filter(obj) : [];
    if (!a.length) { delete s.learners; delete s.who; return; }
    const seen = [];
    for (const l of a) {
      if (!(l.id > 0 && l.id === Math.floor(l.id)) || seen.includes(l.id)) l.id = this.freeId(a);
      seen.push(l.id); l.name = this.clean(l.name); if (!this.MARKS.includes(l.mark)) l.mark = this.freeMark(a);
    }
    let cur = a.find(l => l.id === s.who);
    if (!cur) { cur = a.find(l => !l.data); if (!cur) { cur = { id: this.freeId(a), name: '', mark: this.freeMark(a) }; a.unshift(cur); } s.who = cur.id; }
    if (obj(cur.data)) a.push({ id: this.freeId(a), name: cur.name, mark: this.freeMark(a), data: cur.data });
    delete cur.data;
    for (const l of a) if (l !== cur && !obj(l.data)) l.data = {};
    s.learners = a;
  },
  add(name, mark) {
    if (this.all().length >= this.MAX) return null;
    if (!this.all().length) { save.learners = [{ id: 1, name: '', mark: this.MARKS[0] }]; save.who = 1; }
    const a = save.learners, l = { id: this.freeId(a), name: this.clean(name), mark: this.MARKS.includes(mark) ? mark : this.freeMark(a), data: this.blank(save.big) };
    a.push(l); persist(); return l;
  },
  split() { const dev = {}, data = {}; for (const k in save) (this.DEV.includes(k) ? dev : data)[k] = save[k]; return { dev, data }; },
  /* only from a menu, never during a trail */
  switchTo(id) {
    const cur = this.cur(), nx = this.all().find(l => l.id === id); if (R || !cur || !nx || nx === cur) return false;
    const p = this.split(), d = nx.data || {}; cur.data = p.data; delete nx.data;
    save = Object.assign(this.blank(p.data.big), d, p.dev); save.who = nx.id;
    this.fresh(); persist(); return true;
  },
  /* forget everything that was worked out for the learner before */
  fresh() {
    fixSave(); this.stamp(); Progress.last = null; Progress._extra = 0; Daily.cur = null; Daily.shown = -1; Bright.cur = null; Bright.lastI = -1;
    afterTeach = null; M = null; campFrom = ''; campTab = 'pal'; Camp.apply(); palSync();
    document.documentElement.classList.toggle('big', !!save.big);
  },
  /* the two ways anything is ever erased: both raise save.rst, so the app's backup follows */
  remove(id) {
    const l = this.all().find(x => x.id === id); if (!l || !this.many()) return false;
    if (id === save.who && !this.switchTo(this.all().find(x => x.id !== id).id)) return false;
    save.learners = this.all().filter(x => x.id !== id);
    if (window.Native) window.Native.didReset(save); persist(); return true;
  },
  eraseOne() {
    const p = this.split(); save = Object.assign(this.blank(p.data.big), p.dev);
    this.fresh(); if (window.Native) window.Native.didReset(save); persist();
  },
  /* run fn as if this learner were playing (on a copy: nothing is changed) */
  as(l, fn) {
    if (!l || l.id === save.who || !l.data) return fn();
    const keep = save; try { save = JSON.parse(JSON.stringify(l.data)); fixSave(); return fn(); } finally { save = keep; }
  },
  /* a save that was played before 1.2 may still count things picked up as right answers: remember that, once */
  stamp() { if (save.v12 == null) save.v12 = save.plays > 0 ? 'old' : 'new'; }
};
Learners.repair(); Learners.stamp();

/* ---------- time on trails: the gaps between taps while a trail is open, a minute at most each (idle time is not counted) ---------- */
{
  let at = 0;
  const tick = () => { if (!R) { at = 0; return; } const now = Date.now(); if (at) save.tp = Math.round(((+save.tp || 0) + Math.min(60000, Math.max(0, now - at)) / 1000) * 10) / 10; at = now; };
  window.addEventListener('pointerdown', tick, true); window.addEventListener('keydown', tick, true); window.addEventListener('click', tick, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { tick(); at = 0; } else at = R ? Date.now() : 0; });
  const st0 = startTrail; startTrail = function (i, practice) { st0(i, practice); at = R ? Date.now() : 0; };
}

/* ---------- title: with two or more learners, one tap on your picture ---------- */
const whoChip = l => `<button class="lc${l.id === save.who ? ' on' : ''}" data-act="lqwho" data-arg="${l.id}" aria-pressed="${l.id === save.who}">${ico(l.mark)}<span data-fit>${esc(Learners.name(l))}</span>${l.id === save.who ? `<i aria-hidden="true">${svg('check')}</i>` : ''}</button>`;
{
  const st0 = showTitle;
  showTitle = function () {
    st0();
    const t = scr.querySelector('.title'), menu = t && t.querySelector('.menu'); if (!menu || !Learners.many()) return;
    const a = Learners.all(); t.classList.add('haswho');
    menu.insertAdjacentHTML('afterbegin', `<div class="who${a.length > 2 ? ' more' : ''}" role="group" aria-label="Who is playing?"><p>Who is playing?</p><div>${a.map(whoChip).join('')}</div></div>`);
    hydrate(menu); fit(menu);
  };
}

/* ---------- the pages of this file: same header as the game's own, but Back goes where you came from ---------- */
let lqBack = null;
function lqPage(title, body, cls, back, focusSel) {
  lqBack = back; toast(''); card(''); R = G.run = null; hud.classList.remove('on');
  screen(`<div class="page lqp ${cls}"><header class="bar"><button class="rb" data-act="lqback" aria-label="Back">${svg('back')}</button><h2 tabindex="-1">${title}</h2></header><main class="wrap">${body}</main></div>`);
  tidy(scr); focusOn((focusSel && scr.querySelector(focusSel)) || scr.querySelector('header h2'));
}
/* the same page drawn again (a choice on it changed): keep the place */
function lqKeep(fn, sel) { const y = scr.scrollTop; fn(); scr.scrollTop = y; const el = sel && scr.querySelector(sel); if (el) focusOn(el); }

/* ---------- learners: add, rename, remove ---------- */
let playersFrom = 'settings';
const toPlayersFrom = () => { if (playersFrom === 'teacher') showTeacher(); else showSettings('[data-act="lqplayers"]'); };
const counts = () => ({ words: WORDS.filter(known).length, trails: save.stars.filter(Boolean).length });
function showPlayers() {
  const a = Learners.all(), list = a.length ? a : [{ id: 1, name: '', mark: Learners.MARKS[0] }];
  const rows = list.map(l => { const c = Learners.as(l, counts), now = !a.length || l.id === save.who;
    return `<li class="pl">${ico(l.mark)}<div class="pi"><b>${esc(Learners.name(l))}</b><span>${c.words} ${c.words === 1 ? 'word' : 'words'} · ${c.trails} ${c.trails === 1 ? 'trail' : 'trails'}${now && a.length > 1 ? ' · playing now' : ''}</span></div>
    <div class="pa"><button class="btn line" data-act="lqedit" data-arg="${l.id}" aria-label="Change the name or picture of ${esc(Learners.name(l))}">Change name</button>${a.length > 1 ? `<button class="btn line" data-act="lqremove" data-arg="${l.id}" aria-label="Remove ${esc(Learners.name(l))}">Remove</button>` : ''}</div></li>`; }).join('');
  lqPage('Learners', `<p class="sum sm2">Each learner keeps their own stars, words and Camp things on this device.${a.length > 1 ? ' Pick who is playing on the first screen.' : ''}</p>
  <ul class="pls">${rows}</ul>${list.length < Learners.MAX ? `<button class="btn pri" data-act="lqedit" data-arg="new">Add a learner</button>` : `<p class="more">This device has room for ${Learners.MAX} learners.</p>`}`, 'lqpl', toPlayersFrom);
}
let editId = 'new', editMark = '';
function showEdit(id) {
  const a = Learners.all(), l = id === 'new' ? null : a.find(x => x.id === +id) || { id: 1, name: '', mark: Learners.MARKS[0] };
  editId = l ? l.id : 'new'; editMark = l ? l.mark : a.length ? Learners.freeMark(a) : Learners.MARKS[1];
  lqPage(l ? 'Change name' : 'New learner', `<form id="lqform" autocomplete="off" novalidate><label for="lqname">Name</label><input id="lqname" type="text" maxlength="${Learners.LEN}" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done" value="${l ? esc(l.name) : ''}" placeholder="First name">
  <p id="lqmk">Pick a picture</p><div class="marks" role="group" aria-labelledby="lqmk">${Learners.MARKS.map(m => `<button type="button" class="mk${m === editMark ? ' on' : ''}" aria-pressed="${m === editMark}" data-act="lqmark" data-arg="${m}" aria-label="${m}">${ico(m)}</button>`).join('')}</div>
  <button type="submit" class="btn pri">Save</button><button type="button" class="btn line" data-act="lqback">Cancel</button><p class="sum sm2">The name stays on this device.</p></form>`, 'lqed', showPlayers);
  scr.querySelector('#lqform').addEventListener('submit', e => {
    e.preventDefault(); const name = scr.querySelector('#lqname').value;
    if (editId === 'new') Learners.add(name, editMark);
    else {
      if (!Learners.all().length) { save.learners = [{ id: 1, name: '', mark: Learners.MARKS[0] }]; save.who = 1; }
      const x = Learners.all().find(y => y.id === editId); if (x) { x.name = Learners.clean(name); x.mark = editMark; persist(); }
    }
    Snd.play('tap'); showPlayers();
  });
}
function removeCard(id) {
  const l = Learners.all().find(x => x.id === id); if (!l) return; const n = esc(Learners.name(l));
  dlg('Remove ' + Learners.name(l) + '?', `${ico(l.mark)}<h2>Remove ${n}?</h2><p class="lead">All of ${n}’s stars, words and Camp things on this device will be erased. This cannot be undone.</p>`,
    `<button class="btn pri" data-act="close">No, keep</button><button class="btn red" data-act="lqremoveyes" data-arg="${l.id}">Yes, remove</button>`, 'lqrm');
}

/* ---------- the word list: every word, grouped as My words groups them; real text, so it prints ---------- */
let listFrom = 'teacher';
const canPrint = () => typeof window.print === 'function' && !(window.Native && window.Native.has());      // the iPhone app's web view cannot print
function showList() {
  const cats = CATS.concat([...new Set(WORDS.map(w => w.category))].filter(c => !CATS.includes(c)));
  const secs = cats.map(c => { const ws = WORDS.filter(w => w.category === c); if (!ws.length) return '';
    return `<section class="wlc"><h3>${esc(CATNAME[c] || c)}</h3><ul>${ws.map(w => `<li>${ico(w.meaning)}<div><b class="wlw">${esc(w.word)}</b><span class="wlm">${esc(w.meaning)}</span><span class="wll">${esc(w.lang || '')}</span>${w.note ? `<small>${esc(w.note)}</small>` : ''}</div></li>`).join('')}</ul></section>`; }).join('');
  lqPage('Word list', `<div class="wlph"><h1>Language Quest: word list</h1><p>Learn the words of Shoalwater Bay · ${NW} words</p></div>
  <p class="sum sm2 wlsc">All ${NW} words in the game, with meaning, language and notes.</p>${canPrint() ? `<button class="btn line wlsc" data-act="lqprint">Print this list</button>` : ''}
  ${secs}<p class="more">Created by Quintin Johnson-Swanson</p>`, 'lqwl', () => { if (listFrom === 'about') showAbout(); else showTeacher(); });
}
{
  const ab0 = showAbout;
  showAbout = function () {
    ab0(); const h = scr.querySelector('.prose h3.sub3'); if (!h) return;
    h.insertAdjacentHTML('beforebegin', `<button class="btn line" data-act="lqlist" data-arg="about">See all ${NW} words</button>`);
  };
}

/* ---------- Teacher view ---------- */
/* strength and due words come from the learning code (Learn.strength / dueCount / summary when it has them) */
const strongW = w => { const v = typeof Learn.strength === 'function' ? Learn.strength(w) : Progress.strength(w); return v === 'strong' || v >= 3; };
function lqStats() {
  const rows = WORDS.map(w => { const s = save.mi[w.id] || {}, c = s.c || 0, m = s.m || 0; return { w, c, m, n: c + m, met: known(w) }; });
  const met = rows.filter(r => r.met), tc = rows.reduce((a, r) => a + r.c, 0), tn = rows.reduce((a, r) => a + r.n, 0);
  let sum = null; try { if (typeof Learn.summary === 'function') sum = Learn.summary(); } catch (e) { }
  const num = (k, f) => sum && typeof sum[k] === 'number' ? sum[k] : f();
  return { rows, met: met.length, strong: num('strong', () => met.filter(r => strongW(r.w)).length), due: num('due', () => Learn.dueCount()),
    hard: rows.filter(r => r.m > 0).sort((a, b) => b.m / b.n - a.m / a.n || b.m - a.m).slice(0, 12), well: rows.filter(r => r.n && !r.m).length, not: NW - met.length,
    tc, tn, pct: tn ? Math.round(tc / tn * 100) : 0, trails: save.stars.filter(Boolean).length, stars: totalStars(), days: save.days || 0, tp: +save.tp || 0, last: save.lastDay || 0, plays: save.plays || 0, old: save.v12 === 'old' };
}
function lqTime(d) { if (!d.tp) return d.plays ? '–' : '0 min'; const m = Math.round(d.tp / 60); return m < 1 ? 'under 1 min' : m < 60 ? m + ' min' : Math.floor(m / 60) + ' h ' + m % 60 + ' min'; }
function lqDate(day) {
  if (!day) return 'Not yet'; const ago = Progress.day() - day; if (ago === 0) return 'Today'; if (ago === 1) return 'Yesterday';
  return new Date(day * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
/* everyone on the device: one entry each, and the class added up */
function lqClass() {
  const a = Learners.all(), list = (a.length ? a : [null]).map(l => ({ l, name: Learners.name(l), d: Learners.as(l, lqStats) }));
  const words = WORDS.map((w, i) => { let c = 0, m = 0, met = false, who = 0; for (const p of list) { const r = p.d.rows[i]; c += r.c; m += r.m; met = met || r.met; if (r.m) who++; } return { w, c, m, n: c + m, met, who }; });
  const tc = list.reduce((s, p) => s + p.d.tc, 0), tn = list.reduce((s, p) => s + p.d.tn, 0);
  return { list, met: words.filter(r => r.met).length, tn, pct: tn ? Math.round(tc / tn * 100) : 0, tp: list.reduce((s, p) => s + p.d.tp, 0), plays: list.reduce((s, p) => s + p.d.plays, 0),
    hard: words.filter(r => r.m > 0).sort((x, y) => y.who - x.who || y.m / y.n - x.m / x.n || y.m - x.m).slice(0, 8) };
}
teacherText = function () {
  const C = lqClass(), many = Learners.many(), L = ['Language Quest report', new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })];
  const missed = r => `- ${r.w.word} (${r.w.meaning}): missed ${r.m} of ${r.n}`;
  if (many) { L.push('', `All learners (${C.list.length})`, `Words met by at least one: ${C.met} of ${NW}`, `Signs answered: ${C.tn} (${C.pct}% right)`, 'Words to practice together:'); if (C.hard.length) C.hard.forEach(r => L.push(missed(r))); else L.push('- none yet'); }
  for (const p of C.list) {
    const d = p.d; L.push('');
    if (many || (p.l && p.l.name)) L.push(p.name);
    L.push(`Trails finished: ${d.trails} of ${TRAILS.length}`, `Stars: ${d.stars}`, `Words met: ${d.met} of ${NW}`, `Strong words: ${d.strong}`, `Words due for review: ${d.due}`, `Signs answered: ${d.tn} (${d.pct}% right)`, `Time on trails: ${lqTime(d)}`, `Days played: ${d.days}`, `Last played: ${d.last ? new Date(d.last * 864e5).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : 'Not yet'}`, 'Words to practice more:');
    if (d.hard.length) d.hard.forEach(r => L.push(missed(r))); else L.push('- none yet');
    L.push(`Words always answered right: ${d.well}`, `Words not met yet: ${d.not}`);
  }
  return L.join('\n');
};
let tvId = 0;
showTeacher = function (copied) {
  if (copied == null) tvId = 0;
  const C = lqClass(), many = Learners.many(), p = C.list.find(x => x.l && x.l.id === (tvId || save.who)) || C.list[0], d = p.d;
  const hs = (n, l) => `<div class="hs"><b>${n}</b><span>${l}</span></div>`, row = (r, extra) => `<div class="tvr">${ico(r.w.meaning)}<div><b>${esc(r.w.word)}</b><span>${esc(r.w.meaning)}</span></div><em>missed ${r.m} of ${r.n}${extra || ''}</em></div>`;
  const all = !many ? '' : `<h3 class="sub3">All learners</h3><div class="chero hstat">${hs(C.list.length, 'learners')}${hs(C.met, 'of ' + NW + ' words met')}${hs(C.tn ? C.pct + '%' : '–', 'signs right')}</div>
    <p class="sum sm2">Tap a name to see that learner below.</p><div class="pls">${C.list.map(x => `<button class="pl pick${x === p ? ' on' : ''}" aria-pressed="${x === p}" data-act="lqsee" data-arg="${x.l.id}">${ico(x.l.mark)}<span class="pi"><b>${esc(x.name)}</b><span>${x.d.met} words · ${x.d.trails} ${x.d.trails === 1 ? 'trail' : 'trails'} · ${x.d.tn ? x.d.pct + '% right' : 'no signs yet'}</span><span>Last played: ${lqDate(x.d.last)}</span></span></button>`).join('')}</div>
    <h3 class="sub3">Words to practice together</h3>${C.hard.length ? C.hard.map(r => row(r, r.who > 1 ? '<br>' + r.who + ' learners' : '')).join('') : '<p class="sum sm2">No missed words yet.</p>'}<h3 class="sub3 tvn">${esc(p.name)}</h3>`;
  page('Teacher view', `${all}<div class="chero hstat" role="group" aria-label="Words for ${esc(p.name)}">${hs(d.met, 'of ' + NW + ' words met')}${hs(d.strong, 'strong')}${hs(d.due, 'due to review')}</div>
  <div class="chero hstat">${hs(d.trails, 'of ' + TRAILS.length + ' trails')}${hs(d.tn ? d.pct + '%' : '–', 'signs right')}${hs(d.days, d.days === 1 ? 'day played' : 'days played')}</div>
  <p class="sum sm2">Time on trails: <b>${lqTime(d)}</b><br>Last played: <b>${lqDate(d.last)}</b> · Stars: <b>${d.stars}</b></p>
  <h3 class="sub3">Words to practice more</h3>${d.hard.length ? d.hard.map(r => row(r)).join('') : '<p class="sum sm2">No missed words yet.</p>'}
  <h3 class="sub3">The rest</h3><p class="sum sm2"><b>${d.well}</b> words always answered right · <b>${d.not}</b> not met yet</p>
  <button class="btn pri" data-act="tcopy">${copied === 'yes' ? 'Copied' : 'Copy report'}</button>${copied === 'no' ? `<textarea class="tvt" readonly rows="10" aria-label="Report text">${esc(teacherText())}</textarea>` : ''}
  <p class="sum sm2">Paste the report into a message or note to keep a record.</p>
  <button class="btn line tvb" data-act="lqlist" data-arg="teacher">Word list</button><button class="btn line tvb" data-act="lqplayers" data-arg="teacher">${many ? 'Learners' : 'Add a learner'}</button>
  <p class="sum sm2 tvf">Signs right counts word questions only.${d.old ? ' Pictures picked up on trails before this update may still be counted.' : ''}${d.tp || !d.plays ? '' : ' Time is counted from now on.'} All of this stays on this device.</p>`, 'setp tvp', copied ? '[data-act="tcopy"]' : '');
  /* Back goes to Settings, where the teacher came from */
  const b = scr.querySelector('.bar .rb'); if (b) { b.dataset.act = 'lqback'; b.setAttribute('aria-label', 'Back to Settings'); }
  lqBack = () => showSettings('[data-act="teacher"]');
};

/* ---------- Settings: who is playing, and what Erase means when there are several ---------- */
{
  const ss0 = showSettings;
  showSettings = function (focusSel) {
    ss0(focusSel); const tb = scr.querySelector('[data-act="teacher"]'); if (!tb) return;
    const many = Learners.many(), l = Learners.cur(), n = esc(Learners.name(l));
    tb.closest('.set').insertAdjacentHTML('beforebegin', `<div class="set"><h3>${many ? 'Who is playing' : 'More than one player?'}</h3><button class="btn line" data-act="lqplayers" data-arg="settings">${many ? 'Learners' : 'Add a learner'}</button><p>${many ? `Playing now: <b>${n}</b>. Pace and Text size are just for ${n}; Sound and Music are for this device.` : 'Each learner keeps their own stars and words.'}</p></div>`);
    if (many) {
      const d = scr.querySelector('.set.danger');
      if (d) d.innerHTML = `<h3>Start over</h3>` + (resetArm
        ? `<p class="warn" role="alert">What should be erased? This cannot be undone.</p><div class="lqer"><button class="btn" data-act="reset" data-arg="no">Nothing, keep it all</button><button class="btn red" data-act="lqerase1">Erase only ${n}</button><button class="btn red" data-act="reset" data-arg="yes">Erase all ${Learners.all().length} learners</button></div>`
        : `<button class="btn line" data-act="reset">Erase progress</button><p>For ${n} only, or for everyone on this device.</p>`);
    }
    const f = typeof focusSel === 'string' && focusSel && scr.querySelector(focusSel); if (f) focusOn(f);
  };
}

/* ---------- buttons ---------- */
{ const rs0 = ACT.reset; ACT.reset = function (a, b) { rs0(a, b); Learners.stamp(); }; }      /* a save started afresh here has nothing from before 1.2 */
/* ACT was built holding the functions as they were then: look them up by name so the wraps above are used */
Object.assign(ACT, {
  title() { showTitle(); }, about() { showAbout(); },
  lqwho(a) { if (Learners.switchTo(+a)) showTitle(); focusOn(scr.querySelector('.who .lc.on')); },
  lqback() { const f = lqBack; lqBack = null; if (f) f(); else showTitle(); },
  lqplayers(a) { playersFrom = a === 'teacher' ? 'teacher' : 'settings'; showPlayers(); },
  lqedit(a) { showEdit(a); },
  lqmark(a) { editMark = a; scr.querySelectorAll('.mk').forEach(b => { const on = b.dataset.arg === a; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); },
  lqremove(a) { removeCard(+a); },
  lqremoveyes(a) { card(''); if (Learners.remove(+a)) { showPlayers(); toast('Learner removed.'); } },
  lqerase1() { if (!resetArm) return; resetArm = false; const n = Learners.name(Learners.cur()); Learners.eraseOne(); showTitle(); toast(n + ': progress erased.'); },
  lqsee(a) { tvId = +a; lqKeep(() => showTeacher(false), '[data-act="lqsee"][data-arg="' + a + '"]'); },
  lqlist(a) { listFrom = a === 'about' ? 'about' : 'teacher'; showList(); },
  lqprint() { try { window.print(); } catch (e) { } }
});
/* Escape goes back one page (before screens.js sends it to the title) */
window.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || modal.classList.contains('on') || !scr.classList.contains('on')) return;
  const b = scr.querySelector('.bar [data-act="lqback"]'); if (b) { e.preventDefault(); e.stopPropagation(); ACT.lqback(); }
}, true);
