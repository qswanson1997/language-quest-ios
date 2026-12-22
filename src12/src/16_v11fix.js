/* ===== Language Quest 1.1 — play-test fixes that need a little code of their own =====
   1. cardFit(): every card is checked when it opens. A results card that does not fit is first drawn tighter;
      a card that still has to scroll ends just above a whole line or picture, never through the middle of one,
      and shows a small arrow above its buttons until the reader reaches the end.
   2. "What's new": one small card, shown once on the title screen to a player who comes back from version 1.0.
      Saved (add only): save.wn = 11 once it has been closed (a brand-new player gets it set quietly and never sees the card).
   Loads before play.js and screens.js; everything here runs only after the game has booted. */
function cardFit() {
  const c = modal.firstElementChild, cb = c && c.querySelector ? c.querySelector('.cb') : null; if (!cb || !modal.classList.contains('on')) return;
  cb.style.maxHeight = ''; cb.onscroll = null; c.classList.remove('more', 'tight');
  const over = () => cb.scrollHeight > cb.clientHeight + 1;
  if (!over()) return;
  if (c.classList.contains('res')) { c.classList.add('tight'); if (!over()) return; }
  if (getComputedStyle(cb).overflowY === 'visible') return;      // a card that scrolls as one piece (the first card)
  c.classList.add('more'); modal.classList.add('meas');          // .meas: no opening animation while measuring
  const top = cb.getBoundingClientRect().top, lim = top + cb.clientHeight, rs = [], tw = document.createTreeWalker(cb, NodeFilter.SHOW_TEXT, null), rg = document.createRange();
  let n, y = lim;
  while ((n = tw.nextNode())) { if (!n.nodeValue || !n.nodeValue.trim()) continue; rg.selectNodeContents(n); const q = rg.getClientRects(); for (let i = 0; i < q.length; i++) if (q[i].height > 2 && q[i].bottom > top) rs.push(q[i]); }
  cb.querySelectorAll('canvas,svg,button,.learn,.sparkline,.newbest,.dtrow,.chip,.fin,.stats,.seg,.brs').forEach(e => { const q = e.getBoundingClientRect(); if (q.height > 2) rs.push(q); });
  for (let k = 0; k < 40; k++) { let cut = 1e9; for (const q of rs) if (q.top < y - 1 && q.bottom > y + 1 && q.top < cut) cut = q.top; if (cut === 1e9) break; y = cut - 3; }
  modal.classList.remove('meas');
  if (y < lim && y - top > 56) cb.style.maxHeight = Math.round(y - top) + 'px';
  cb.onscroll = () => { c.classList.toggle('more', cb.scrollTop + cb.clientHeight < cb.scrollHeight - 6); };
}
const WhatsNew = {
  V: 12, ready: false,      // 1.2: the card tells a returning player what version 1.2 brought
  install() {
    if (this.ready) return; let A; try { A = ACT; } catch (e) { return; } this.ready = true;
    A.wnok = () => { save.wn = WhatsNew.V; persist(); card(''); focusOn(scr.querySelector('.go')); };
    const sb0 = A.setbig; if (sb0) A.setbig = function (a, b) { sb0(a, b); try { cardFit(); } catch (e) { } };      // Large text switched on a card (pause): fit it again
  },
  /* only on the title screen, only with no other card up, never for a brand-new player, never again once closed */
  maybe() {
    this.install(); if (!this.ready || !save || (save.wn | 0) >= this.V) return;
    if (isNew()) { save.wn = this.V; persist(); return; }
    if (R || modal.classList.contains('on') || !scr.querySelector('.title')) return;
    const li = (pic, t) => `<li><span class="wni">${pic}</span><span>${t}</span></li>`;
    dlg('What’s new in Language Quest. Words come back on the day you need them. New kinds of signs on the later trails. Add learners so everyone keeps their own progress. A new look for the traveller and the animals.',
      `<div class="eyebrow">Language Quest</div><h2>What’s new</h2>${WAVE}<ul class="wnl">${li('<svg class="ic wnt" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4.5 13c2.5-3.4 5-3.4 7.5 0s5 3.4 7.5 0"/></svg>', 'Words <b>come back</b> on the day you need them')}${li(Bright.star(true, '', true), '<b>New kinds of signs</b> on the later trails')}${li(ico('Hand'), '<b>Add learners</b> so everyone keeps their own progress')}${li(ico('Elk'), 'A <b>new look</b> for the traveller and the animals')}</ul>`,
      `<button class="btn pri" data-act="wnok">OK</button>`, 'wn', '.btn.pri');
  }
};
{
  const st0 = showTitle; showTitle = function () { st0(); try { WhatsNew.maybe(); } catch (e) { } };
  const ic0 = introCard; introCard = function (i) { ic0(i); try { cardFit(); } catch (e) { } };      // the bright-star button is added to the trail card after it opens: fit it again
  let ft = 0; window.addEventListener('resize', () => { clearTimeout(ft); ft = setTimeout(() => { try { cardFit(); } catch (e) { } }, 180); });
  try { if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { cardFit(); } catch (e) { } }); } catch (e) { }
}

