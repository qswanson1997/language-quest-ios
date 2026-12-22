/* ===== Language Quest — Upgrades: things at Camp that make the trail a little easier =====
   Each one opens up as the player gets further (trails finished, stars, words met, bright fires), then costs fire points.
   Levels are kept in save.shop.up = { id: level }.  Up.lv(id) is read by the trail code. */
const Up = {
  LIST: [
    { id: 'reach', name: 'Long reach', ic: 'reach', lv: [
      { need: ['trails', 3], price: 60, what: 'Catch sparks from a little farther away.' },
      { need: ['trails', 9], price: 120, what: 'Catch sparks from farther away.' },
      { need: ['trails', 18], price: 200, what: 'Catch sparks from much farther away.' }] },
    { id: 'bright', name: 'Bright sparks', ic: 'spark', lv: [
      { need: ['trails', 10], price: 350, what: 'Every spark gives 1 more fire point.' },
      { need: ['trails', 20], price: 450, what: 'Every spark gives 2 more fire points.' }] },
    { id: 'fire', name: 'Dry wood', ic: 'fire', lv: [
      { need: ['fires', 3], price: 80, what: 'Your campfire burns bright with fewer sparks.' },
      { need: ['fires', 10], price: 160, what: 'Your campfire burns bright with far fewer sparks.' }] },
    { id: 'pouch', name: 'Ember pouch', ic: 'pouch', lv: [
      { need: ['words', 24], price: 40, what: 'One free ember on every trail.' },
      { need: ['words', 48], price: 80, what: 'Two free embers on every trail.' }] },
    { id: 'friend', name: 'Good friend', ic: 'heart', lv: [
      { need: ['trails', 6], price: 120, what: 'Each spark your fed friend fetches gives 1 more fire point.' }] },
    { id: 'lucky', name: 'Lucky spark', ic: 'big', lv: [
      { need: ['stars', 30], price: 120, what: 'A big spark worth 20 waits on every trail.' }] },
    { id: 'steady', name: 'Steady feet', ic: 'feet', lv: [
      { need: ['trails', 12], price: 80, what: 'On Fast pace, the first log you bump does not slow you down.' }] },
    /* version 1.1: two late boosts. 'last' is read by Up.last() (play.js: sparkLine), 'chain' by Up.chainAt() (play.js: sparkMult) */
    { id: 'last', name: 'Big spark', ic: 'last', lv: [
      { need: ['trails', 22], price: 300, what: 'The last spark in every line is a big one worth 5.' },
      { need: ['trails', 30], price: 500, what: 'The last spark in every line is a big one worth 10.' }] },
    { id: 'chain', name: 'Quick chain', ic: 'chain', lv: [
      { need: ['stars', 60], price: 300, what: 'Sparks count double after 3 in a row. It used to take 5.' },
      { need: ['stars', 80], price: 500, what: 'Sparks count triple after 8 in a row. It used to take 12.' }] }
  ],
  IC: {
    reach: '<path d="M4 12h10"/><path d="M11 7l5 5-5 5"/><path d="M20 5v14"/>',
    spark: '<path d="M12 2.500l2.300 6.700 6.700 2.300-6.700 2.300-2.300 6.700-2.300-6.700L3 11.500l6.700-2.300z" fill="currentColor" stroke="none"/>',
    fire: '<path d="M12 3c.600 3.600 4.700 5.600 4.700 10a4.700 4.700 0 0 1-9.400 0c0-1.900.800-3.100 1.800-4.100.200 1.400 1 2.200 1.700 2.400-.400-2.900.100-6 1.200-8.300z" fill="currentColor" stroke="none"/><path d="M5 21h14"/>',
    pouch: '<path d="M8.500 8.500C5.500 11 4.500 14 5 17a3.500 3.500 0 0 0 3.500 3h7A3.500 3.500 0 0 0 19 17c.500-3-.500-6-3.500-8.500z"/><path d="M8.500 8.500h7"/><path d="M9.500 8.500L8 5h8l-1.500 3.500"/>',
    heart: '<path d="M12 20.500s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.600a4.300 4.300 0 0 1 7.500 2.700c0 5.600-7.500 10.200-7.500 10.200z" fill="currentColor" stroke="none"/>',
    big: '<path d="M12 2l2.800 7.200L22 12l-7.200 2.800L12 22l-2.800-7.200L2 12l7.200-2.800z" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2.200" fill="#fff8e8" stroke="none"/>',
    last: '<circle cx="5" cy="17" r="1.600" fill="currentColor" stroke="none"/><circle cx="10" cy="13.500" r="1.600" fill="currentColor" stroke="none"/><path d="M17 3l1.700 4.300L23 9l-4.300 1.700L17 15l-1.700-4.300L11 9l4.300-1.700z" fill="currentColor" stroke="none"/>',
    chain: '<rect x="2.500" y="8.500" width="9" height="7" rx="3.500"/><rect x="12.500" y="8.500" width="9" height="7" rx="3.500"/><path d="M9 12h6"/>',
    feet: '<path d="M7 4c2 0 3 2.500 3 5.500S9.500 15 7.500 15 5 12.500 5 9.500 5.500 4 7 4z"/><path d="M16.500 9c2 0 3 2.500 3 5.500s-.5 5.500-2.500 5.500-2.500-2.500-2.500-5.500.5-5.500 2-5.500z"/>'
  },
  stat(k) {
    if (k === 'trails') return save.stars.filter(s => s > 0).length;
    if (k === 'stars') return save.stars.reduce((a, s) => a + (s > 0 ? s : 0), 0);
    if (k === 'words') return WORDS.filter(known).length;
    if (k === 'fires') return TRAILS.filter(t => save.fires && save.fires[t.i]).length;
    return 0;
  },
  needShort(n) { const k = n[0]; return k === 'trails' ? `Finish ${n[1]} trails` : k === 'stars' ? `Earn ${n[1]} stars` : k === 'words' ? `Meet ${n[1]} words` : `Light ${n[1]} bright fires`; },
  needText(n) { return this.needShort(n) + ` to open this. You have ${this.stat(n[0])}.`; },
  /* the last spark of a line of sparks becomes a big one (level 1: worth 5, level 2: worth 10) */
  last(isLast, o) { const l = isLast ? this.lv('last') : 0; if (l) { o.big = true; if (l > 1) o.val = 10; } return o; },
  /* how many sparks in a row before each one counts m times (m = 2 or 3) */
  chainAt(m) { const l = this.lv('chain'); return m === 3 ? (l > 1 ? 8 : 12) : (l > 0 ? 3 : 5); },
  lv(id) { const u = save.shop && save.shop.up; return u && u[id] > 0 ? u[id] : 0; },
  next(it) { return it.lv[this.lv(it.id)] || null; },
  open(it) { const n = this.next(it); return !!n && this.stat(n.need[0]) >= n.need[1]; },
  /* next levels that are open now, as things with a price (for the "something new at Camp" dot) */
  offers() { fixSave(); return this.LIST.filter(it => this.open(it)).map(it => ({ id: 'u_' + it.id + '_' + (this.lv(it.id) + 1), price: this.next(it).price })); },
  get(id) {
    fixSave(); const it = this.LIST.find(x => x.id === id), n = it && this.next(it); if (!n) return 'none';
    if (!this.open(it)) return 'lock'; if (n.price > Camp.bank()) return 'poor';
    save.spent += n.price; save.shop.up[it.id] = this.lv(it.id) + 1; persist(); return 'ok';
  }
};
function upRow(it) {
  const lv = Up.lv(it.id), max = it.lv.length, n = Up.next(it), bank = Camp.bank(), cur = lv ? it.lv[lv - 1] : null;
  const pips = max > 1 ? `<span class="pips" aria-label="Level ${lv} of ${max}">${it.lv.map((_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span>` : '';
  let b;
  if (!n) b = `<span class="btn wb on">${svg('check')}You have it all</span>`;
  else if (!Up.open(it)) { const have = Math.min(Up.stat(n.need[0]), n.need[1]); b = `<div class="ulock" role="img" aria-label="${esc(Up.needText(n.need))}">${svg('lock')}<span class="ult"><b>${esc(Up.needShort(n.need))}</b><span class="ubar"><i style="width:${Math.round(have / n.need[1] * 100)}%"></i></span></span><span class="uct">${have} of ${n.need[1]}</span></div>`; }
  else if (n.price > bank) b = `<button class="btn wb poor" data-act="upget" data-arg="${it.id}" aria-label="${esc(it.name)}. Costs ${n.price} fire points. You need ${n.price - bank} more.">${flameSvg()}<b>${n.price}</b><small>Need ${n.price - bank} more</small></button>`;
  else b = `<button class="btn wb get" data-act="upget" data-arg="${it.id}" aria-label="${lv ? 'Make ' + esc(it.name) + ' stronger' : 'Get ' + esc(it.name)} for ${n.price} fire points">${lv ? 'Make it stronger' : 'Get'}<i></i>${flameSvg()}<b>${n.price}</b></button>`;
  const text = n ? n.what : cur.what, have = n && cur ? `<span class="uhave">Now: ${esc(cur.what)}</span>` : '';
  return `<div class="wi up${lv ? ' has' : ''}${n && !Up.open(it) ? ' lk' : ''}" data-up="${it.id}"><span class="upic" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24" focusable="false">${Up.IC[it.ic] || ''}</svg></span><div class="wt"><b>${esc(it.name)}</b>${pips}<span>${n && cur ? 'Next: ' : ''}${esc(text)}</span>${have}</div>${b}</div>`;
}
function upSec() { return `<h3 class="sub3">Boosts</h3><p class="csub">These open up as you go further. Once you get one, it works on every trail.</p><div class="wlist">${Up.LIST.map(upRow).join('')}</div>`; }
function campUp(id) {
  const res = Up.get(id), it = Up.LIST.find(x => x.id === id);
  if (res === 'poor') { toast((Up.next(it).price - Camp.bank()) + ' more fire points to go. Catch sparks on the trails.'); return; }
  if (res !== 'ok') return; Snd.play('unlock'); showCamp(null, true);
  const el = scr.querySelector('.wi[data-up="' + id + '"]'); if (el) el.classList.add('pop');
}

