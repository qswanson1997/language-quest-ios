/* ===== Language Quest — screens, cards, ease of use ===== */

/* ---------- small drawn icons (no font glyphs, no emoji) ---------- */
const STARP = 'M12 2.8l2.75 5.75 6.3.85-4.6 4.4 1.15 6.25L12 17.05 6.4 20.05l1.15-6.25-4.6-4.4 6.3-.85z';
const SPARKP = 'M12 2.5c.8 5.6 3.4 8.5 9.5 9.5-6.1 1-8.700 3.9-9.5 9.500-.8-5.6-3.400-8.5-9.500-9.5 6.100-1 8.700-3.900 9.500-9.500z';
const SVGP = {
  back: '<path d="M14.5 5 7.500 12l7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  next: '<path d="M5 12h13M12.500 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="M5 12.800l4.600 4.600L19 7.500" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>',
  close: '<path d="M6.500 6.500l11 11M17.500 6.500l-11 11" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  star: `<path d="${STARP}" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"/>`,
  spark: `<path class="spk" d="${SPARKP}"/>`,
  lock: '<rect x="5" y="10.500" width="14" height="10" rx="2.600"/><path d="M8.300 10.500V8a3.700 3.700 0 0 1 7.400 0v2.500" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>',
  gear: '<circle cx="12" cy="12" r="7.600" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="2.980 2.980"/><circle cx="12" cy="12" r="5.200" fill="none" stroke="currentColor" stroke-width="3"/>',
  sound: '<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.600 6.500a7.800 7.800 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  mute: '<path d="M4 9.500h3.500L12 5.500v13l-4.500-4H4z"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  map: '<circle cx="5.500" cy="18.500" r="3"/><path d="M18 2.500a4.300 4.300 0 0 1 4.300 4.300c0 3-4.300 6.700-4.300 6.700s-4.300-3.700-4.300-6.700A4.300 4.300 0 0 1 18 2.500z"/><path d="M9.500 18.500h3.500a3 3 0 0 0 0-6h-2.500a3 3 0 0 1 0-6h1" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round" stroke-dasharray="2.600 3.400"/>',
  book: '<path d="M3.500 6.200c3-1.200 5.800-1 8.500.800 2.700-1.800 5.500-2 8.500-.8v12c-3-1.200-5.800-1-8.500.8-2.700-1.800-5.500-2-8.500-.8z" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/><path d="M12 7.200v11.600" stroke="currentColor" stroke-width="2.200"/>',
  help: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.200"/><path d="M9.300 9.600a2.800 2.800 0 1 1 4.300 2.300c-1 .7-1.600 1.200-1.600 2.300" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round"/><circle cx="12" cy="17.200" r="1.400"/>',
  play: '<path d="M8 5.200v13.600a1 1 0 0 0 1.500.9l11-6.800a1 1 0 0 0 0-1.800l-11-6.800A1 1 0 0 0 8 5.200z"/>',
  fire: '<path d="M12 2.500c.6 3.600 5 5.600 5 10.300a5 5 0 0 1-10 0c0-2 .9-3.300 1.900-4.300.3 1.600 1 2.300 1.800 2.500-.4-3 .1-6.200 1.300-8.500z"/><path d="M5 20.200l14-2.400M5 17.800l14 2.400" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>'
};
SVGP.flame = `<path d="${FLAMEP}" stroke="currentColor" stroke-width="1.500" stroke-linejoin="round"/>`;
const flameMark = on => `<span class="fm${on ? ' on' : ''}" role="img" aria-label="${on ? 'Bright fire' : 'No bright fire yet'}">${svg('flame')}</span>`;
const totalFires = () => TRAILS.filter(t => save.fires && save.fires[t.i]).length;
const svg = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SVGP[n] || ''}</svg>`;
const starsHtml = (n, c) => `<span class="stars ${c || ''}" role="img" aria-label="${n} of 3 stars">${[0, 1, 2].map(i => `<svg class="star ${i < n ? 'on' : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${STARP}"/></svg>`).join('')}</span>`;
const WAVE = `<svg class="wave" viewBox="0 0 120 10" aria-hidden="true" focusable="false"><path d="M2 6c7-6 12-6 19 0s12 6 19 0 12-6 19 0 12 6 19 0 12-6 19 0 12 6 19 0" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>`;
/* little pictures for "how it works" */
const PICS = {
  steer: `<svg viewBox="0 0 80 64" aria-hidden="true" focusable="false"><rect x="3" y="4" width="74" height="56" rx="10" fill="#bfe0e2"/><path d="M28 6 20 58M52 6l8 52" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 5"/><path d="M40 26c6 7 7 17 0 26-7-9-6-19 0-26z" fill="#6b3a1c"/><circle cx="64" cy="40" r="9" fill="none" stroke="#17757c" stroke-width="2.500"/><circle cx="64" cy="40" r="4.500" fill="#17757c"/></svg>`,
  signs: `<svg viewBox="0 0 80 64" aria-hidden="true" focusable="false"><g fill="#6b3a1c"><rect x="8" y="34" width="3" height="20"/><rect x="18" y="34" width="3" height="20"/><rect x="34" y="34" width="3" height="20"/><rect x="44" y="34" width="3" height="20"/><rect x="60" y="34" width="3" height="20"/><rect x="70" y="34" width="3" height="20"/></g><g fill="#fffaf0" stroke="#a8622f" stroke-width="3"><rect x="3.500" y="10" width="22" height="28" rx="4"/><rect x="55.500" y="10" width="22" height="28" rx="4"/></g><rect x="29" y="9" width="23" height="30" rx="4.500" fill="#fffaf0" stroke="#f3b62a" stroke-width="4.500"/><g fill="#c9a877"><circle cx="14.500" cy="24" r="4.500"/><circle cx="66.500" cy="24" r="4.500"/></g><path d="M35 24.500l4 4 7.500-8.500" fill="none" stroke="#1f6b3a" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  fire: `<svg viewBox="0 0 80 64" aria-hidden="true" focusable="false"><path d="M40 6c2 10 14 15 14 28a14 14 0 0 1-28 0c0-6 3-10 6-13 .500 4 2 6 4 7-1-8 .500-16 4-22z" fill="#f3b62a"/><path d="M40 26c1 5 6 7 6 13a6 6 0 0 1-12 0c0-3 1.500-5 3-6.500.500 2 1 3 2 3.500-.500-4 0-7 1-10z" fill="#d9622b"/><path d="M16 58l48-9M16 49l48 9" stroke="#6b3a1c" stroke-width="6" stroke-linecap="round"/><path d="${STARP}" transform="translate(58 4) scale(.62)" fill="#f3b62a" stroke="#b97a0b" stroke-width="1.600" stroke-linejoin="round"/></svg>`
};
const stepPic = k => `<span class="spic">${PICS[k] || k}</span>`;

/* ---------- helpers ---------- */
const langShort = w => esc((w.lang || '').split(' · ').slice(0, 2).join(' · '));
const srcText = w => w.source === 'community' ? 'Community word list supplied for Language Quest' : w.source === 'ode' ? 'Oregon Dept. of Education Chinuk Wawa handout, adapted from Grand Ronde’s language app' : w.source || '';
const isNew = () => Object.keys(save.mi).length === 0 && !save.stars.some(Boolean);
const totalStars = () => save.stars.reduce((a, b) => a + (b || 0), 0);
function badgeList() { try { if (typeof Progress !== 'undefined' && Progress && typeof Progress.badges === 'function') { const b = Progress.badges(); return Array.isArray(b) ? b : null; } } catch (e) { } return null; }
/* shrink a line only when one long word cannot fit (words are never broken in the middle) */
function fit(root) {
  if (!root) return;
  root.querySelectorAll('.word,.big,[data-fit]').forEach(el => {
    el.style.fontSize = ''; if (!el.clientWidth) return;
    const base = parseFloat(getComputedStyle(el).fontSize); let k = 1;
    while (el.scrollWidth > el.clientWidth + 1 && k > .56) { k -= .06; el.style.fontSize = (base * k).toFixed(1) + 'px'; }
  });
}
function tidy(root) { root.querySelectorAll('canvas[data-ico]').forEach(c => c.setAttribute('aria-hidden', 'true')); fit(root); if (root === modal) try { cardFit(); } catch (e) { } }
const focusOn = el => { if (el) try { if (!modal.classList.contains('on')) { scr.removeAttribute('inert'); hud.removeAttribute('inert'); } el.focus({ preventScroll: true }); } catch (e) { } };
let lastFocus = null;
/* every card goes through here: label for screen readers, scrolling body, buttons that stay in view */
function dlg(label, body, acts, cls, focusSel) {
  if (!modal.classList.contains('on')) { const a = document.activeElement; lastFocus = a && a !== document.body && a.closest && a.closest('#app') ? a : null; }
  toast(''); card(`<div class="cb">${body}</div>${acts ? `<div class="acts">${acts}</div>` : ''}`);
  const c = modal.firstElementChild; if (c && cls) c.className += ' ' + cls;
  modal.setAttribute('aria-label', label); tidy(modal);
  if (focusSel) focusOn(modal.querySelector(focusSel));
}
const head = t => `<header class="bar"><button class="rb" data-act="title" aria-label="Back to the start">${svg('back')}</button><h2 tabindex="-1">${t}</h2></header>`;
function page(title, body, cls, focusSel) {
  toast(''); screen(`<div class="page ${cls || ''}">${head(title)}<main class="wrap">${body}</main></div>`); tidy(scr);
  focusOn((focusSel && scr.querySelector(focusSel)) || scr.querySelector('header h2'));
}
let toastT = 0;
function toast(t) { const el = $('#toast'); if (!el) return; clearTimeout(toastT); if (!t) { el.classList.remove('on'); return; } el.textContent = t; el.classList.add('on'); toastT = setTimeout(() => { el.classList.remove('on'); }, 2600); }

/* ---------- cards ---------- */
function wordCardHtml(w, eyebrow, plain) {
  return `<div class="wc"><div class="wcp">${ico(w.meaning, 'pic')}</div><div class="wct"><div class="eyebrow">${eyebrow}</div><div class="teachw word">${esc(w.word)}</div><div class="means">means</div><div class="teachm">${esc(w.meaning)}</div>
  <div class="chip">${esc(w.lang || '')}</div>${w.audio ? `<button class="btn teal" data-act="say" data-arg="${w.i}">${svg('sound')}Listen</button>` : ''}${w.note && !plain ? `<p class="note">${esc(w.note)}</p>` : ''}</div></div>`;
}
let afterTeach = null;
function teachCard(w, n, cb) {
  afterTeach = cb; const old = known(w);
  dlg(`${old ? 'A word you know' : n < 0 ? 'Bonus word' : 'New word'}: ${w.word} means ${say(w)}`, wordCardHtml(w, old ? 'A word you know' : n < 0 ? 'Bonus word' : `New word ${n + 1} of ${R && R.fresh && R.fresh.length || 3}`, true), `<button class="btn pri" data-act="taught">Got it${svg('next')}</button>`, 'teach');
}
function results() {
  const r = R, i = r.i, stars = Learn.stars(r);
  const L = Progress.last && Progress.last.i === i && Progress.last.practice === r.practice ? Progress.last : null, LAST = TRAILS.length - 1, un0 = save.unlocked;
  save.sparks += r.sparks; if (r.fetch) { save.shop.fed = 0; }
  const pw = Pet.cur(), pl0 = pw ? Pet.lv(pw) : 0; let petLine = '';
  if (pw) { Pet.add(pw, 2 + (r.fetched ? 1 : 0)); const pl = Pet.lv(pw), gift = Pet.GIFT[pl]; if (gift) { save.sparks += gift; petLine += `<p class="campnew">${esc(Pet.call(pw))} brought you ${gift} sparks.</p>`; } if (pl > pl0) petLine += `<p class="campnew">${esc(Pet.call(pw))} is now your ${Pet.NAMES[pl]}!</p>`; }
  if (!r.practice) { save.stars[i] = Math.max(save.stars[i] || 0, stars); save.unlocked = Math.max(save.unlocked, Math.min(LAST, i + 1)); if (i === LAST) save.done = true; }
  persist(); hud.classList.remove('on'); hint('');
  /* one soft tone as each star lands, then a different one if a new trail has opened */
  for (let k = 0; k < stars; k++) setTimeout(() => { if (R === r && modal.querySelector('.res')) Snd.play('star'); }, 120 + k * 220);
  if (save.unlocked > un0) setTimeout(() => { if (R === r && modal.querySelector('.res')) Snd.play('unlock'); }, 1150);
  const jr = r.journey ? NW - new Set(r.missed).size : 0; if (r.journey) save.jn = (save.jn || 0) + 1;
  const line = r.journey ? `You carried all ${NW} words across the bay. <b>${Math.max(0, jr)}</b> right the first time.<br>You landed together.` : r.warm ? Daily.line(r) : stars === 3 ? 'Every sign right the first time!' : r.practice ? 'Good practice. See you on the trail.' : 'Well done. For three stars, get every sign right the first time.';
  const fireLine = r.practice ? `<div class="sparkline">${svg('spark')}<b>${r.sparks}</b> ${r.sparks === 1 ? 'spark' : 'sparks'} caught</div>`
    : r.lit ? `<div class="sparkline lit">${svg('flame')}<span>Bright fire! <b>${r.sparks}</b> sparks</span></div>`
      : `<div class="sparkline">${svg('flame')}<span>Campfire: <b>${r.sparks}</b> of ${r.goal} sparks</span></div>`;
  const bank = Camp.bank(), campNew = Camp.fresh().length > 0;
  const bankLine = `<div class="bankline">${flameSvg()}<span>Fire points to spend: <b>${bank}</b></span></div>` + (r.fetched ? `<p class="campnew">${esc(Pet.call(Pet.cur()))} fetched ${r.fetched} ${r.fetched === 1 ? 'spark' : 'sparks'}.</p>` : '') + petLine + (campNew ? '<p class="campnew cgo">You can get something at Camp.</p>' : '');
  const campBtn = `<button class="btn campb${campNew ? ' new' : ''}" data-act="camp" data-arg="run">${svg('fire')}Camp${campNew ? '<i class="ndot" aria-hidden="true"></i>' : ''}</button>`;
  const best = L && L.newBest ? '<div class="newbest">New best!</div>' : '';
  const earned = L && L.badges && L.badges.length ? `<div class="earned">${svg('star')}<span>${L.badges.length > 3 ? '<b>' + L.badges.length + ' new badges!</b> See them in My words.' : (L.badges.length > 1 ? 'Badges' : 'Badge') + ' earned: <b>' + L.badges.map(b => esc(b.name)).join(', ') + '</b>'}</span></div>` : '';
  const list = r.practice || !r.fresh.length ? '' : `<h3 class="sub3">${i * 3 >= NW ? 'Words you practiced' : r.newN === r.fresh.length ? 'Your ' + r.fresh.length + ' new words' : 'Words on this trail'}</h3><div class="learns">` + r.fresh.map(w => `<div class="learn">${ico(w.meaning)}<div><div class="word">${esc(w.word)}</div><span>${esc(w.meaning)}</span></div></div>`).join('') + '</div>';
  const next = r.warm ? `<button class="btn pri" data-act="title">Home</button>` + (campNew ? campBtn : '')
    : r.journey ? `<button class="btn pri" data-act="title">Home</button><button class="btn" data-act="journey">Paddle again</button>` + (campNew ? campBtn : '')
    : r.practice ? `<button class="btn pri" data-act="practice">Practice again</button><button class="btn" data-act="title">Home</button>` + (campNew ? campBtn : '')
    : (i % 5 === 4 ? `<button class="btn pri" data-act="match">Campfire match${svg('next')}</button>` : `<button class="btn pri" data-act="story">Sit by the fire${svg('next')}</button>`) + campBtn;
  dlg(`${r.journey ? 'Canoe Journey' : r.practice ? 'Practice done' : 'Trail ' + (i + 1) + ' done'}. ${stars} of 3 stars.`,
    `<div class="eyebrow">${r.warm ? 'Daily Tide' : r.journey ? 'Canoe Journey' : r.practice ? 'Practice done' : 'Trail ' + (i + 1) + ' done'}</div><h2>${r.warm ? 'Tide done!' : r.journey ? 'Journey complete!' : r.practice ? 'Well practiced!' : esc(TRAILS[i].name)}</h2>${starsHtml(stars, 'lg')}${best}
  <p class="lead">${line}</p>${harvestLine(r)}${fireLine}${bankLine}${earned}${list}`, next, (list ? 'res res2' : 'res') + (r.practice ? '' : ' res3'));
}
function storyCard() {
  const i = R.i, s = STORIES[i] || { title: '', text: '' }, endCh = i % 10 === 9, end = i >= 29, ch = TRAILS[i].ch;
  const chStars = save.stars.slice(ch * 10, ch * 10 + 10).reduce((a, b) => a + (b || 0), 0);
  const chFires = TRAILS.filter(t => t.ch === ch && save.fires[t.i]).length;
  const fin = endCh && !end ? `<div class="fin">${svg('star')}<div><b>Chapter ${ch + 1} complete</b><span>${esc(CHAPTERS[ch])}</span><span>${chStars} of 30 stars${chFires ? ' · ' + chFires + (chFires === 1 ? ' bright fire' : ' bright fires') : ''}</span></div></div>` : '';
  const btn = !end ? `<button class="btn pri" data-act="go" data-arg="${i + 1}">Next trail${svg('next')}</button><button class="btn" data-act="map">Trails</button>` : `<button class="btn pri" data-act="finale">Next${svg('next')}</button>`;
  dlg(`Campfire story ${i + 1} of ${STORIES.length}: ${s.title}`, `<div class="eyebrow">${svg('fire')}Campfire story ${i + 1} of ${STORIES.length}</div><h2>${esc(s.title)}</h2>${WAVE}<p class="tale">${esc(s.text)}</p>${fin}`, btn, 'book');
}
/* after the last story: one closing card */
function finaleCard() {
  const nb = (badgeList() || []).filter(b => b.got).length, st = (n, l) => `<div><b>${n}</b><span>${l}</span></div>`;
  dlg(`You finished all ${TRAILS.length} trails. ${WORDS.filter(known).length} words, ${totalStars()} stars.`, `<div class="finale">${stepPic('fire')}<h2>You finished all ${TRAILS.length} trails</h2>${WAVE}
  <div class="stats">${st(WORDS.filter(known).length, 'words met')}${st(totalStars(), 'of ' + TRAILS.length * 3 + ' stars')}${st(totalFires(), totalFires() === 1 ? 'bright fire' : 'bright fires')}</div>${nb ? `<p class="note">${nb} ${nb === 1 ? 'badge' : 'badges'} earned</p>` : ''}
  <p class="lead">${esc(TRAILS[TRAILS.length - 1].note)}</p></div>`, `<button class="btn pri" data-act="map">Trails</button><button class="btn" data-act="journal">My words</button>`, 'book fin2');
  setTimeout(() => { if (modal.querySelector('.finale')) Snd.play('unlock'); }, 250);
}
/* campfire match: pair each word with its meaning */
let M = null;
const mcLabel = (c, n, st) => `Card ${n + 1}: ${st === 'down' ? 'face down' : (c.k === 'w' ? c.w.word : say(c.w)) + (st === 'done' ? ', paired' : '')}`;
function matchCard() {
  const i = R.i, pool = [], add = w => { if (!pool.includes(w)) pool.push(w); };
  for (let t = Math.max(0, i - 4); t <= i; t++) if (t * 3 < NW) Learn.fresh(t).forEach(add);
  (R.fresh || []).forEach(add); if (pool.length < 6) shuffle(WORDS.filter(known)).forEach(w => { if (pool.length < 6) add(w); });
  const pick = shuffle(pool).slice(0, 6), cards = shuffle(pick.flatMap(w => [{ w, k: 'w' }, { w, k: 'm' }]));
  M = { cards, open: [], done: 0, lock: false, n: pick.length };
  dlg('Campfire match. Find the pairs: match each word with its meaning.', `<div class="eyebrow">${svg('fire')}Campfire match</div><h2>Find the pairs</h2><p class="lead" id="mprog" role="status">Match each word with its meaning.</p>
  <div class="match">${cards.map((c, n) => `<button class="mc" data-act="flip" data-arg="${n}" aria-label="${esc(mcLabel(c, n, 'down'))}"><span class="in">${c.k === 'w' ? `<span class="word">${esc(c.w.word)}</span>` : `${ico(c.w.meaning)}${/^\d+$/.test(c.w.meaning) ? '' : `<span class="mm" data-fit>${esc(c.w.meaning)}</span>`}`}</span></button>`).join('')}</div>`,
    `<button class="btn" data-act="story">Skip to the story</button>`, 'wide', '.mc');
}
function flip(n) {
  const m = M; if (!m || m.lock) return; const els = modal.querySelectorAll('.mc'), el = els[n], c = m.cards[n]; if (!el || c.up || m.open.includes(n)) return;
  Snd.play('flip'); el.classList.add('up'); el.setAttribute('aria-label', mcLabel(c, n, 'up')); m.open.push(n); fit(el);
  if (m.open.length === 2) {
    const [a, b] = m.open, A = m.cards[a], B = m.cards[b], pr = modal.querySelector('#mprog');
    if (A.w === B.w && A.k !== B.k) {
      A.up = B.up = true; [a, b].forEach(k => { els[k].classList.add('done'); els[k].setAttribute('aria-label', mcLabel(m.cards[k], k, 'done')); }); m.open = []; m.done++; Snd.play('match');
      if (pr) pr.textContent = m.done >= m.n ? 'All pairs found!' : `${m.done} of ${m.n} pairs found`;
      if (m.done >= m.n) { const st = modal.querySelector('.acts'); if (st) { st.innerHTML = `<button class="btn pri" data-act="story">Sit by the fire${svg('next')}</button>`; focusOn(st.querySelector('button')); } setTimeout(() => { if (M === m) Snd.play('star'); }, 450); }
    }
    else { m.lock = true; setTimeout(() => { if (M !== m) return; [a, b].forEach(k => { if (els[k]) { els[k].classList.remove('up'); els[k].setAttribute('aria-label', mcLabel(m.cards[k], k, 'down')); } }); m.open = []; m.lock = false; }, 1300); }
  }
}

/* ---------- screens ---------- */
function showTitle() {
  R = G.run = null; G.paused = false; hud.classList.remove('on'); card(''); hint('');
  const nx = Math.min(save.unlocked, 29); setTheme(save.done ? 29 : nx); resetWorld(); G.vT = 1.5;
  const dw = Progress.daily(), w = dw ? dw.w : WORDS[0], fresh = isNew(), campNew = Camp.fresh().length > 0; Camp.apply(); palSync();
  const main = fresh ? `<button class="btn pri go" data-act="play">${svg('play')}<span>Start</span></button>`
    : save.done ? `<button class="btn pri go" data-act="play">${svg('map')}<span>Choose a trail</span></button>`
      : `<button class="btn pri go" data-act="play">${svg('play')}<span>Continue<small>Trail ${nx + 1} · ${esc(TRAILS[nx].name)}</small></span></button>`;
  screen(`<div class="title${fresh ? ' fresh' : ''}"><button class="rb gear" data-act="settings" aria-label="Settings">${svg('gear')}</button>
  <div class="hero"><h1>Language Quest</h1>${WAVE}<p class="sub">Learn the words of Shoalwater Bay</p></div>
  <div class="menu">${fresh ? '' : Daily.on() ? Daily.entry() : `<button class="wod" data-act="word" data-arg="${w.i}">${ico(w.meaning)}<span class="wt"><span class="lbl">Word of the day</span><span class="word">${esc(w.word)}</span><span class="lbl">${esc(w.meaning)} · ${langShort(w)}</span></span></button>`}
  ${main}
  <div class="tiles t4"><button class="tile" data-act="map">${svg('map')}Trails</button><button class="tile" data-act="journal">${svg('book')}My words</button><button class="tile${campNew ? ' new' : ''}" data-act="camp"${campNew ? ' aria-label="Camp. There is something new you can get."' : ''}>${svg('fire')}Camp${campNew ? '<i class="ndot" aria-hidden="true"></i>' : ''}</button><button class="tile" data-act="help">${svg('help')}How to play</button></div>
  <div class="foot"><button class="lnk" data-act="about">About the words</button><div class="credit">Created by Quintin Johnson-Swanson</div></div></div></div>`);
  tidy(scr); focusOn(scr.querySelector('.go'));
}
function showMap() {
  R = G.run = null; hud.classList.remove('on'); card('');
  const nd = save.stars.filter(Boolean).length, nxt = Math.min(save.unlocked, 29);
  const nf = totalFires(), left = nd * 3 - totalStars(), fl = nd - nf;
  let h = `<div class="chero hstat" role="group" aria-label="Your progress"><div class="hs"><b>${nd}</b><span>of ${TRAILS.length} trails</span></div><div class="hs"><b>${svg('star')}${totalStars()}</b><span>${totalStars() === 1 ? 'star' : 'stars'}</span></div><div class="hs"><b>${svg('flame', 'fmi')}${nf}</b><span>bright ${nf === 1 ? 'fire' : 'fires'}</span></div></div>`
    + (nd && (left || fl) ? `<p class="sum sm2">Still to earn on your trails: ${left ? '<b>' + left + '</b> ' + (left === 1 ? 'star' : 'stars') : ''}${left && fl ? ' and ' : ''}${fl ? '<b>' + fl + '</b> bright ' + (fl === 1 ? 'fire' : 'fires') : ''}</p>` : '');
  if (save.done) h += `<button class="btn pri practice" data-act="journey" style="margin:.2rem 0 1rem">${svg('play')}<span>Canoe Journey<small>Paddle the bay with all ${NW} words</small></span></button>`;
  else if (save.unlocked >= 24) h += `<p class="sum sm2">Finish trail ${TRAILS.length} to open the <b>Canoe Journey</b>.</p>`;
  CHAPTERS.forEach((cn, c) => {
    const ts = TRAILS.filter(t => t.ch === c), cd = ts.filter(t => save.stars[t.i]).length;
    h += `<section class="chap"><div class="chh"><div class="eyebrow">Chapter ${c + 1}</div><h3>${esc(cn)}</h3><span class="chp">${cd} of ${ts.length}</span></div><ol class="path">`;
    ts.forEach(t => {
      const i = t.i, lock = i > save.unlocked, st = save.stars[i] || 0, next = i === nxt && !st;
      h += `<li${st ? ' class="d"' : ''}><button class="trail${lock ? ' lock' : ''}${next ? ' next' : ''}${st ? ' done' : ''}" data-act="intro" data-arg="${i}"${lock ? ' aria-disabled="true"' : ''} aria-label="Trail ${i + 1}: ${esc(t.name)}. ${lock ? 'Locked' : next ? 'Next trail' : st ? st + ' of 3 stars' + (save.fires[i] ? ', bright fire' : '') : 'Open'}"><span class="n">${lock ? svg('lock') : i + 1}</span><span class="nm" data-fit>${next ? '<small>Next trail</small>' : ''}${esc(t.name)}</span>${lock ? '' : next ? `<span class="goic">${svg('play')}</span>` : st ? `<span class="sfm">${starsHtml(st, 'sm')}${flameMark(!!save.fires[i])}</span>` : starsHtml(st, 'sm')}</button></li>`;
    });
    h += '</ol></section>';
  });
  page('Trails', h, 'mapp');
  const n = save.done ? null : scr.querySelector('.trail.next') || scr.querySelectorAll('.trail.done')[nd - 1]; if (n) try { n.scrollIntoView({ block: 'center' }); } catch (e) { }
}
function introCard(i) {
  if (i > save.unlocked) return; const t = TRAILS[i];
  if (!save.pace) return paceCard(i);
  const st = save.stars[i] || 0, hasNew = i * 3 < NW, ws = hasNew ? Learn.fresh(i) : [], by = t.mode === 'bay' || t.mode === 'river' ? 'by canoe' : 'on foot';   // the last trails bring back words already met
  dlg(`Trail ${i + 1}: ${t.name}`, `<div class="eyebrow">Trail ${i + 1} · ${esc(CHAPTERS[t.ch])}</div><h2>${esc(t.name)}</h2>${st ? `<div class="sf">${starsHtml(st, 'md')}${flameMark(!!save.fires[i])}</div>` : ''}<p class="lead">${esc(t.note)}</p>
  ${ws.length ? `<div class="peek" aria-label="${ws.length} words on this trail">${ws.map(w => ico(w.meaning)).join('')}</div>` : ''}<p class="note">${ws.length ? ws.length + (st || ws.some(known) ? ' words' : ' new words') : 'Words to practice'} · ${by}</p>`,
    `<button class="btn pri" data-act="go" data-arg="${i}">${svg('play')}${st ? 'Go again' : 'Start'}</button><button class="btn" data-act="close">Not now</button>`, 'intro');
}
/* first time only: three pictures, then one choice */
function paceCard(i) {
  const w = wordsFor(i)[0];
  dlg('How it works. Then pick your pace: Easy or Fast.', `<h2>How it works</h2><ol class="steps3"><li>${stepPic(ico(w.meaning))}<span>Meet a new word</span></li><li>${stepPic('signs')}<span>Tap the sign that matches</span></li><li>${stepPic('fire')}<span>Read a story by the fire</span></li></ol><button class="rb x" data-act="close" aria-label="Close">${svg('close')}</button>`,
    `<h3 class="sub3" id="pacel">Pick your pace</h3><div class="paces" role="group" aria-labelledby="pacel"><button class="opt rec" data-act="pace" data-arg="easy|${i}"><span class="tag">Best to start</span><b>Easy</b><small>No rush. The trail waits for you.</small></button><button class="opt" data-act="pace" data-arg="fast|${i}"><b>Fast</b><small>Keeps moving. Dodge the logs.</small></button></div>
  <p class="note">You can change this later in Settings.</p>`, 'first', '.opt.rec');
}
const CATS = ['Colors', 'Numbers', 'Weather', 'Animals', 'Birds', 'Shore', 'Plants', 'Nature', 'Family', 'Body', 'Home', 'Describing', 'Actions'];
const CATNAME = { Shore: 'From the shore', Describing: 'Describing words', Actions: 'Action words', Body: 'The body', Home: 'Home' };
function showJournal(tab) {
  tab = tab || 'words'; R = G.run = null; hud.classList.remove('on'); card('');
  const nk = WORDS.filter(known).length, ns = save.stars.filter(Boolean).length, bl = badgeList(); let body = '';
  if (tab === 'badges' && !bl) tab = 'words';
  if (tab === 'words') {
    const cats = CATS.concat([...new Set(WORDS.map(w => w.category))].filter(c => !CATS.includes(c)));
    if (!nk) body = `<div class="empty">${stepPic('signs')}<p>Your words will be kept here. Walk the first trail to find three.</p><button class="btn pri" data-act="play">${svg('play')}Start</button></div>`;
    else {
      body = nk >= 3 ? `<button class="btn pri practice" data-act="practice">${svg('play')}<span>Practice my words<small>A quick trail with the words you find hardest</small></span></button>` : '';
      cats.forEach(c => {
        const ws = WORDS.filter(w => w.category === c); if (!ws.length) return; const kn = ws.filter(known); if (!kn.length) return;
        body += `<section class="catb"><div class="cat"><h3>${esc(CATNAME[c] || c)}</h3><span>${kn.length} of ${ws.length}</span></div><div class="wgrid">` + kn.map(w => `<button class="wrow" data-act="word" data-arg="${w.i}">${ico(w.meaning)}<span class="wt"><span class="word">${esc(w.word)}</span><span class="mean">${esc(w.meaning)}</span><span class="lang">${langShort(w)}</span></span></button>`).join('') + `</div></section>`;
      });
      if (nk < NW) body += `<p class="more">${NW - nk} more words are waiting on the trails.</p>`;
    }
  } else if (tab === 'stories') {
    body = STORIES.map((s, i) => save.stars[i] ? `<article class="story"><div class="eyebrow">Part ${i + 1} · ${esc(TRAILS[i].name)}</div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>` : '').join('');
    body = body ? `<div class="bookp">${body}</div>` + (ns < STORIES.length ? `<p class="more">${STORIES.length - ns} more parts to come. Finish a trail to read the next one.</p>` : '')
      : `<div class="empty">${stepPic('fire')}<p>Finish a trail to read the first part of the Shoalwater Bay story.</p><button class="btn pri" data-act="play">${svg('play')}${isNew() ? 'Start' : 'Continue'}</button></div>`;
  } else {
    body = `<div class="badges">` + bl.map(b => `<div class="badge${b.got ? ' got' : ''}"><span class="bi">${svg(b.got ? 'star' : 'lock')}</span><span><b>${esc(b.name || '')}</b><small>${b.got ? 'Earned' : esc(b.hint || 'Not yet earned')}</small></span></div>`).join('') + `</div>`;
  }
  const tb = (k, l, n) => `<button class="${tab === k ? 'on' : ''}" aria-pressed="${tab === k}" data-act="journal" data-arg="${k}">${l}<span class="cnt">${n}</span></button>`;
  page('My words', `<div class="chero hbar">${window.Native ? window.Native.shareBtn() : ''}<div><p class="cbank"><b>${nk}</b> of ${NW} words met</p><span class="ubar" role="img" aria-label="${nk} of ${NW} words"><i style="width:${Math.round(nk / Math.max(1, NW) * 100)}%"></i></span></div></div><div class="tabs" role="group" aria-label="What to show">${tb('words', 'Words', nk + ' of ' + NW)}${tb('stories', 'Story', ns + ' of ' + STORIES.length)}${bl ? tb('badges', 'Badges', bl.filter(b => b.got).length + ' of ' + bl.length) : ''}</div>${body}`, 'jour', arguments.length && arguments[0] ? '.tabs .on' : '');
}
function showHelp() {
  const w = WORDS[0];
  page('How to play', `<ol class="howto">
  <li>${stepPic('steer')}<div><b>Travel the trail</b><p>You travel by canoe or on foot and keep moving by yourself. Tap or drag left and right to steer. Catch the gold sparks: they feed your campfire.</p></div></li>
  <li>${stepPic(ico(w.meaning))}<div><b>Meet each new word</b><p>A card shows the word, a picture and what it means before you are asked about it.</p></div></li>
  <li>${stepPic('signs')}<div><b>Tap the sign that matches</b><p>Three cedar signs come up. Tap the one that matches the question at the top. If you miss, the right sign lights up and the word comes back later.</p></div></li>
  <li>${stepPic(svg('flame', 'bigf'))}<div><b>Feed the fire</b><p>Sometimes pictures float on the trail instead of signs. Go to the one that matches. Catch enough sparks and your campfire burns bright.</p></div></li>
  <li>${stepPic('fire')}<div><b>Rest by the fire</b><p>Each trail ends at a campfire with the next part of the Shoalwater Bay story. Every fifth trail has a matching game.</p></div></li></ol>
  <div class="panel"><p><b>Easy pace</b> waits at every sign. There is no timer.</p><p><b>Fast pace</b> keeps moving and adds logs to dodge.</p><p>Change the pace any time in Settings.</p></div>
  <div class="panel"><p><b>Fire points:</b> every spark you catch is a fire point. Spend them at Camp on an animal to travel with you, a color for your shirt, or things to wear and paddle.</p><p><b>Ember:</b> on Easy pace, tap Ember to fade out one wrong sign. It costs ${Camp.EMBER} fire points. A sign you get right with an ember still counts toward three stars.</p></div>
  <div class="panel"><p><b>On a keyboard:</b> arrow keys steer. Press 1, 2 or 3 to pick a sign. Press E for an ember. Escape pauses.</p></div>
  <p class="more">${TRAILS.length} trails · ${NW} words · ${STORIES.length} campfire stories</p><button class="btn pri" data-act="title">Ready</button>`, 'prose');
}
function showAbout() {
  const links = [['Lower Chehalis vocabulary · Snow (1969)', 'https://kuscholarworks.ku.edu/handle/1808/26715'], ['Robertson (2015), ICSNL 50 · Lower Chehalis Language Project', 'https://lingpapers.sites.olt.ubc.ca/files/2018/01/16-Robertson_ICSNL_final-34.pdf'], ['Shoalwater Bay number translations · Master Plan, page 13', 'https://red-plains.github.io/sbit_master_plan/SBIT_MasterPlan250715.pdf#page=13'], ['Chinuk Wawa fruit vocabulary', 'https://bcchinookjargon.ca/wp-content/uploads/2021/07/Chinook-Jargon-The-Language-of-the-Northwest-Coast-History.pdf'], ['Chinuk Wawa handout · Oregon Dept. of Education', 'https://www.oregon.gov/ode/students-and-family/equity/NativeAmericanEducation/Documents/SB13%20Curriculum/Materials_Chinuk%20Wawa%20Words%20Phrases_Handout.pdf'], ['Grand Ronde Language Program', 'https://www.grandronde.org/government/education-department/language-program/'], ['Shoalwater Bay tribal history', 'https://www.shoalwaterbay-nsn.gov/about-the-tribe/history/'], ['Chief George Charley’s fishing crew', 'https://www.oregonhistoryproject.org/articles/historical-records/chief-george-charley39s-seining-crew/']];
  page('About the words', `<div class="eyebrow">Learning with care</div><h3 class="h3big">Our languages. Our story.</h3>${WAVE}
  <p>Language Quest brings together Chinuk Wawa and <span class="nw">Łəw̓ál̕məš</span>. Chinuk Wawa served as a trade language among Tribes in the region. <span class="nw">Łəw̓ál̕məš</span> (Lower Chehalis) is also part of Shoalwater Bay’s language heritage.</p>
  <p>The supplied word spellings are kept exactly. Every word card names its language.</p>
  <p>The Chinuk Wawa animal and plant words follow the Oregon Department of Education handout, adapted from Grand Ronde’s language app. Thirty-seven Lower Chehalis words come from David Robertson’s published work with the Lower Chehalis Language Project and on chinookjargon.com. Spellings vary across resources.</p>
  <p>The game has no recordings yet, but the education department is working with a linguist to obtain recordings and they will be introduced into the game at a later date.</p>
  <h3 class="sub3">Sources</h3><ul class="links">${links.map(l => `<li><a href="${l[1]}" target="_blank" rel="noopener noreferrer"><span>${l[0]}</span><span class="ext" aria-hidden="true">${svg('next')}</span><span class="sr"> (opens in a new tab)</span></a></li>`).join('')}</ul>
  ${typeof Wear !== 'undefined' && Wear.items().some(it => it.src) ? `<h3 class="sub3">Things at Camp</h3><ul class="links srcs">${Wear.items().filter(it => it.src).map(it => `<li><span><b>${esc(it.name)}.</b> ${esc(it.src)}</span></li>`).join('')}</ul>` : ''}
<p class="more">Created by Quintin Johnson-Swanson. Every picture and sound was made for Language Quest.</p><p class="more">Music: original music made for this game. It is not a traditional song.</p>`, 'prose');
}
const seg = (label, act, cur, opts) => `<div class="seg" role="group" aria-label="${label}">${opts.map(o => `<button class="${cur === o[0] ? 'on' : ''}" aria-pressed="${cur === o[0]}" data-act="${act}" data-arg="${o[0]}">${cur === o[0] ? svg('check') : ''}${o[1]}</button>`).join('')}</div>`;
function settingsHtml(short) {
  return `<div class="set"><h3>Pace</h3>${seg('Pace', 'setpace', save.pace || 'easy', [['easy', 'Easy'], ['fast', 'Fast']])}<p>${(save.pace || 'easy') === 'easy' ? 'The trail waits at each sign. No timer.' : 'The trail keeps moving, with logs to dodge.'}</p></div>
  <div class="set"><h3>Sound</h3>${seg('Sound', 'setsound', save.sound ? 'on' : 'off', [['on', 'On'], ['off', 'Off']])}</div>
  <div class="set"><h3>Music</h3>${seg('Music', 'setmusic', save.music !== false ? 'on' : 'off', [['on', 'On'], ['off', 'Off']])}${save.sound ? '' : '<p>Turn Sound on to hear the music.</p>'}</div>
  ${short ? '' : `<div class="set"><h3>Text size</h3>${seg('Text size', 'setbig', save.big ? 'big' : 'std', [['std', 'Regular'], ['big', 'Large']])}</div>${window.Native ? window.Native.setHtml() : ''}`}`;
}
let resetArm = false;
/* teacher view: how the player on this device is doing, word by word */
function teacherData() {
  const rows = WORDS.map(w => { const s = save.mi[w.id] || {}, c = s.c || 0, m = s.m || 0; return { w, c, m, n: c + m }; }), met = rows.filter(r => r.n > 0);
  const hard = met.filter(r => r.m > 0).sort((a, b) => b.m / b.n - a.m / a.n || b.m - a.m).slice(0, 12), tc = met.reduce((a, r) => a + r.c, 0), tn = met.reduce((a, r) => a + r.n, 0);
  return { rows, met, hard, well: met.filter(r => !r.m).length, not: rows.filter(r => !r.n), pct: tn ? Math.round(tc / tn * 100) : 0, tn, trails: save.stars.filter(Boolean).length };
}
function teacherText() {
  const d = teacherData(), L = ['Language Quest report', `Trails finished: ${d.trails} of ${TRAILS.length}`, `Stars: ${totalStars()}`, `Words met: ${d.met.length} of ${NW}`, `Signs answered: ${d.tn} (${d.pct}% right)`, '', 'Words to practice more:'];
  if (d.hard.length) d.hard.forEach(r => L.push(`- ${r.w.word} (${r.w.meaning}): missed ${r.m} of ${r.n}`)); else L.push('- none yet');
  L.push('', `Words always answered right: ${d.well}`, `Words not met yet: ${d.not.length}`); return L.join('\n');
}
function showTeacher(copied) {
  const d = teacherData(), row = r => `<div class="tvr">${ico(r.w.meaning)}<div><b>${esc(r.w.word)}</b><span>${esc(r.w.meaning)}</span></div><em>missed ${r.m} of ${r.n}</em></div>`;
  page('Teacher view', `<div class="chero hstat" role="group" aria-label="Summary"><div class="hs"><b>${d.met.length}</b><span>of ${NW} words met</span></div><div class="hs"><b>${d.trails}</b><span>of ${TRAILS.length} trails</span></div><div class="hs"><b>${d.tn ? d.pct + '%' : '–'}</b><span>signs right</span></div></div>
  <p class="sum sm2">This shows the player on this phone or computer only.</p>
  <h3 class="sub3">Words to practice more</h3>${d.hard.length ? d.hard.map(row).join('') : '<p class="sum sm2">No missed words yet.</p>'}
  <h3 class="sub3">The rest</h3><p class="sum sm2"><b>${d.well}</b> words always answered right · <b>${d.not.length}</b> not met yet</p>
  <button class="btn pri" data-act="tcopy">${copied === 'yes' ? 'Copied' : 'Copy report'}</button>${copied === 'no' ? `<textarea class="tvt" readonly rows="10" aria-label="Report text">${esc(teacherText())}</textarea>` : ''}
  <p class="sum sm2">Paste the report into a message or note to keep a record.</p>`, 'setp tvp');
}
function showSettings(focusSel) {
  if (typeof focusSel !== 'string') { focusSel = ''; resetArm = false; }
  page('Settings', `${settingsHtml()}<div class="set"><h3>For teachers and families</h3><button class="btn line" data-act="teacher">Teacher view</button><p>See which words need more practice.</p></div><div class="set danger"><h3>Start over</h3>${resetArm ? `<p class="warn" role="alert">Erase all stars and words on this device? This cannot be undone.</p><div class="two"><button class="btn" data-act="reset" data-arg="no">No, keep them</button><button class="btn red" data-act="reset" data-arg="yes">Yes, erase</button></div>` : `<button class="btn line" data-act="reset">Erase my progress</button><p>This only erases progress saved on this phone or computer.</p>`}</div>`, 'setp', focusSel);
}
function renderPause(focusSel) {
  G.paused = true;
  const what = R.journey ? 'Canoe Journey' : R.bright ? 'Bright star' : R.warm ? 'Daily Tide' : R.practice ? 'Practice' : '';
  dlg('Paused. ' + (what || 'Trail ' + (R.i + 1)), `<div class="eyebrow">Paused${what && !R.journey && (R.bright || R.warm) ? ' · ' + what : ''}</div><h2>${R.journey || (R.practice && !R.bright && !R.warm) ? what : esc(TRAILS[R.i].name)}</h2><div class="pset">${settingsHtml(true)}</div>`, `<button class="btn pri" data-act="resume">${svg('play')}Keep going</button><button class="btn" data-act="map">Leave trail</button>`, 'pausec', focusSel);
}
function pauseCard() { if (!R || R.state === 'pause' || modal.classList.contains('on')) return; cardAt = 0; renderPause(); }

/* ---------- buttons ---------- */
const ACT = {
  play() { Snd.init(); const i = Math.min(save.unlocked, 29); if (save.done) showMap(); else introCard(i); },
  title: showTitle, map: showMap, help: showHelp, about: showAbout, settings() { showSettings(); },
  journal(a) { showJournal(a); }, intro(a) { Snd.init(); introCard(+a); }, close() { card(''); },
  pace(a) { const [p, i] = a.split('|'); save.pace = p; persist(); if (isNew()) startTrail(+i, false); else introCard(+i); },
  go(a) { startTrail(+a, false); }, teacher() { showTeacher(); }, tcopy() { const t = teacherText(); try { navigator.clipboard.writeText(t).then(() => showTeacher('yes'), () => showTeacher('no')); } catch (e) { showTeacher('no'); } }, journey() { if (save.done) startTrail(0, 'journey'); }, practice() { if (WORDS.filter(known).length >= 3) startTrail(0, true); },
  taught() { card(''); const f = afterTeach; afterTeach = null; if (f) f(); },
  story() { M = null; storyCard(); }, finale: finaleCard, match: matchCard, flip(a) { flip(+a); },
  pause: pauseCard, resume() { card(''); G.paused = false; },
  camp(a) { showCamp(a === 'run' ? 'run' : 'title'); }, campget(a) { campGet(a); }, campback() { campBack(); }, campfeed() { campFeed(); }, camptab(a) { campTabGo(a); }, wearget(a) { campWear(a); }, upget(a) { campUp(a); }, ember() { useEmber(); },
  word(a) { const w = WORDS[+a]; dlg(`${w.word} means ${say(w)}`, wordCardHtml(w, esc(CATNAME[w.category] || w.category || '')) + `<p class="note src"><b>Source:</b> ${esc(srcText(w))}</p>`, (false && Progress.warmDue() ? `<button class="btn pri" data-act="warm">${svg('play')}Warm up: 3 words</button><button class="btn" data-act="close">Close</button>` : `<button class="btn pri" data-act="close">Close</button>`), 'teach'); },
  warm() { Daily.start(); },
  say(a) { const w = WORDS[+a]; try { if (Snd.say) Snd.say(w.audio); else new Audio(w.audio).play().catch(() => { }); } catch (e) { } },
  setpace(a) { save.pace = a; persist(); refreshSet('setpace', a); }, setsound(a) { Snd.init(); Snd.set(a === 'on'); refreshSet('setsound', a); },
  setmusic(a) { Snd.init(); Music.set(a === 'on'); refreshSet('setmusic', a); },
  setbig(a) { save.big = a === 'big'; persist(); document.documentElement.classList.toggle('big', save.big); refreshSet('setbig', a); },
  reset(a) {
    if (a === 'yes' && resetArm) { resetArm = false; save = { stars: [], unlocked: 0, mi: {}, sparks: 0, sound: save.sound, music: save.music, pace: '', big: save.big, tut: 0 }; fixSave(); Camp.apply(); palSync(); Progress.last = null; if (window.Native) window.Native.didReset(save); persist(); showTitle(); toast('Progress erased.'); return; }
    resetArm = a !== 'no'; showSettings(resetArm ? '[data-act="reset"][data-arg="no"]' : '[data-act="reset"]');
  }
};
function refreshSet(act, arg) { const sel = `[data-act="${act}"][data-arg="${arg}"]`; if (modal.classList.contains('on') && R) renderPause(sel); else showSettings(sel); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) { if (e.target === modal && modal.querySelector('[data-act="close"]')) ACT.close(); return; }
  if (b.getAttribute('aria-disabled')) { if (b.classList.contains('lock')) toast(`Finish trail ${Math.min(save.unlocked, 29) + 1} first.`); return; }
  const f = ACT[b.dataset.act]; if (f) { if (!['flip', 'taught', 'go', 'campget', 'campfeed', 'wearget', 'upget', 'ember'].includes(b.dataset.act)) Snd.play('tap'); f(b.dataset.arg, b); }
});

/* ---------- keyboard, focus and screen readers ---------- */
const focusables = root => Array.prototype.filter.call(root.querySelectorAll('button,a[href],[tabindex="0"]'), el => !el.disabled && el.offsetParent !== null);
document.addEventListener('keydown', e => {
  const mOn = modal.classList.contains('on'), btn = e.target && e.target.closest ? e.target.closest('button,a') : null;
  if (e.key === 'Tab') {            /* keep focus inside the open card or page */
    const root = mOn ? modal : scr.classList.contains('on') ? scr : null; if (!root) return;
    const f = focusables(root); if (!f.length) { e.preventDefault(); return; }
    const a = document.activeElement, inside = root.contains(a) && a !== root.querySelector('h2[tabindex]');
    if (e.shiftKey && (!inside || a === f[0])) { e.preventDefault(); focusOn(f[f.length - 1]); }
    else if (!e.shiftKey && (!inside || a === f[f.length - 1])) { e.preventDefault(); focusOn(f[0]); }
  } else if (e.key === 'Escape') {
    if (mOn) { if (modal.querySelector('[data-act="resume"]')) return; e.stopPropagation(); const c = modal.querySelector('[data-act="close"]'); if (c) ACT.close(); }
    else if (scr.classList.contains('on') && G.covered) { e.stopPropagation(); if (scr.querySelector('.campp')) campBack(); else showTitle(); }
  } else if ((e.key === 'Enter' || e.key === ' ') && btn) e.stopPropagation();   /* a focused button gets the key, not the canoe */
  else if (mOn || (scr.classList.contains('on') && G.covered)) { if (!e.ctrlKey && !e.metaKey && !e.altKey) e.stopPropagation(); }
}, true);
/* when a card opens the rest is set aside; when it closes focus goes back where it was */
function syncModal() {
  const on = modal.classList.contains('on');
  [scr, hud].forEach(el => { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); });
  if (!on && lastFocus) { const f = lastFocus; lastFocus = null; if (hud.contains(f)) { const a = document.activeElement; if (a && a !== document.body && a.blur) a.blur(); } else if (document.contains(f) && f.offsetParent !== null) focusOn(f); }
}
/* the HUD is filled by the game; here it is tidied for reading and for screen readers */
function syncPills() { const el = $('#pills'); if (!el) return; const all = el.children.length, d = el.querySelectorAll('.ok,.no').length; el.setAttribute('aria-label', all ? `Sign ${Math.min(d + 1, all)} of ${all}` : 'Signs on this trail'); }
function syncPrompt() {
  fit(promptEl); promptEl.querySelectorAll('canvas').forEach(c => c.setAttribute('aria-hidden', 'true'));
  const box = $('#choices'); if (!box) return; const g = R && R.gate && !R.gate.done ? R.gate : null, go = !g && R && R.state === 'shown' && !R.ok && !fast(), key = g ? g.q.opts.map(o => o.i).join() + g.q.qt + (g.cut == null ? '' : 'c' + g.cut) : go ? 'go' + R.si : '';
  if (box.dataset.k === key) return; box.dataset.k = key;
  box.innerHTML = go ? '<button data-lane="0">Keep going</button>' : g ? g.q.opts.map((o, n) => g.cut === n ? '' : `<button data-lane="${n - 1}">Sign ${n + 1}: ${esc(g.q.qt === 'M' ? say(o) : o.word)}</button>`).join('') : '';
}
try {
  new MutationObserver(syncModal).observe(modal, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(syncPills).observe($('#pills'), { childList: true });
  new MutationObserver(syncPrompt).observe(promptEl, { childList: true });
} catch (e) { }
{ const box = $('#choices'); if (box) box.addEventListener('click', e => { const b = e.target.closest('button[data-lane]'); if (b && typeof steer === 'function') steer(+b.dataset.lane); }); }
let fitT = 0;
window.addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(() => { fit(modal); fit(scr); fit(promptEl); }, 120); });

