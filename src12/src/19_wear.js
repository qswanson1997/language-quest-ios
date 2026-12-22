/* ===== Language Quest — Camp: things to wear, carry and paddle =====
   Sources and the reasoning for every item are in STORE_SOURCES.md (kept beside the project, not shipped).
   Rules followed here: everyday things only (nothing ceremonial, nothing that marks rank, no weapons); plain weave
   texture only, no basketry or painted designs; English labels only (no Native-language names are written here).

   ONE SWITCH: set WEAR_REVIEW to false to hide every item marked review:true (the items taken from the historical
   record) until the Tribe's Culture Department has looked at them. Anything already worn from that set falls back
   to the plain default; nothing bought is lost, and it comes back when the switch is turned on again. */
const WEAR_REVIEW = true;
/* SECOND SWITCH (version 1.1): every item marked new11:true stays completely hidden and cannot be bought until this is
   set to true. Leave it false until the Culture Department has approved the new items (see STORE_SOURCES.md).
   With it false the Camp looks and works exactly as version 1.0. A save that holds a hidden item is safe: the item
   falls back to the plain default and comes back, still owned, when the switch is turned on. */
const WEAR_NEW = false;
/* Owner's decision, 26 Nov 2026: the cedar bark hat, white grass hat, cattail bag and rolled mat are live (now marked review, like the
   other historical items). Still hidden behind WEAR_NEW: the long-tip paddle and the modern items (life vest, yellow rain hat, sun hat, dry bag). */
/* the colours of the plain cone hats: [under the brim, brim, cone, weave lines] */
const WEAR_CONE = { hcone: ['#a9803f', '#c9a460', '#d9b877', '#785023'], hcedar: ['#74482a', '#96633a', '#a9744a', '#4a2a14'], hgrass: ['#b9ac84', '#ddd3ae', '#ece4c6', '#8a7c50'] };

const Wear = {
  /* slot: [heading, line under it, word for "use it", word for "using it", word for "stop using it"] */
  SLOTS: {
    hat: ['On your head', '', 'Wear', 'Wearing', 'Take off'],
    body: ['On your shoulders', '', 'Wear', 'Wearing', 'Take off'],
    carry: ['On your back', 'Walking trails.', 'Carry', 'Carrying', 'Put away'],
    canoe: ['Canoe', 'Canoe trails.', 'Use', 'Using', 'Put away'],
    pad: ['Paddle', 'Takes the color you choose in Colors.', 'Use', 'Using', 'Put away'],
    pk: ['Day pack color', 'Walking trails.', 'Use', 'Using', 'Put away']
  },
  /* def: the look the game has always had (free, and what an empty choice means). review: from the historical record, hidden by WEAR_REVIEW = false.
     what: one plain line. src: "Where this comes from". only: 'river' = shown on river trails only. */
  LIST: [
    { id: 'h0', slot: 'hat', def: 1, name: 'Woven rain hat', what: 'The hat you start with. A woven hat with a wide brim and a small knob on top. Men and women wore hats like this to keep off the rain.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938). Meriwether Lewis wrote about the same kind of hat in 1806.' },
    { id: 'hcone', slot: 'hat', at: 4, price: 80, review: true, name: 'Plain cone rain hat', what: 'A woven hat shaped like a cone, with no knob. Worn in wet weather to shed the rain.', src: 'James Swan, The Northwest Coast (1857), written at Shoalwater Bay. He saw this hat on the Quinault and their neighbors to the north.' },
    { id: 'hcedar', slot: 'hat', at: 16, price: 80, review: true, name: 'Cedar bark rain hat', what: 'A rain hat woven of cedar bark. Hats like this were once common on Willapa Bay and on the Columbia River.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938), p. 133. The book does not say what shape they were; it is drawn as the plain cone.' },
    { id: 'hgrass', slot: 'hat', at: 9, price: 80, review: true, name: 'White grass hat', what: 'A hat woven of white grass. People at Shoalwater Bay sometimes made hats and baskets of it.', src: 'James Swan, The Northwest Coast (1857), p. 163, written at Shoalwater Bay. The book does not say what shape they were; it is drawn as the plain cone.' },
    { id: 'hcap', slot: 'hat', at: 1, price: 40, name: 'Ball cap', what: 'A cap like people wear today.' },
    { id: 'hknit', slot: 'hat', at: 2, price: 40, name: 'Knit cap', what: 'A warm cap for cold mornings.' },
    { id: 'hsou', slot: 'hat', at: 2, price: 50, new11: true, name: 'Yellow rain hat', what: 'A rain hat for wet days on the water. The long brim at the back keeps rain off your neck.' },
    { id: 'hsun', slot: 'hat', at: 2, price: 40, new11: true, name: 'Sun hat', what: 'A soft hat with a brim all the way around.' },
    { id: 'hnone', slot: 'hat', price: 0, name: 'No hat', what: 'Nothing on your head.' },

    { id: 'b0', slot: 'body', def: 1, name: 'Just your shirt', what: 'Nothing over your shirt.' },
    { id: 'bcape', slot: 'body', at: 10, price: 120, review: true, name: 'Rush rain cape', what: 'A mat of rushes with an opening for the head. The sides are open, so the arms are free to paddle. Men and women wore it in the rain.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938). The Smithsonian keeps a Quinault rain coat of rushes collected in 1887.' },
    { id: 'bjack', slot: 'body', at: 4, price: 60, coat: '#e2b72b', name: 'Rain jacket', what: 'A yellow rain jacket for wet days.' },
    { id: 'bhood', slot: 'body', at: 3, price: 50, name: 'Hooded sweatshirt', what: 'It takes the color of your shirt.' },
    { id: 'bvest', slot: 'body', at: 4, price: 60, new11: true, name: 'Life vest', what: 'A life vest, like people wear on the water today.' },

    { id: 'c0', slot: 'carry', def: 1, name: 'Day pack', what: 'The pack you start with.' },
    { id: 'cbask', slot: 'carry', at: 6, price: 100, review: true, name: 'Clam basket', what: 'An open-work basket woven of spruce root. It hung on the back while gathering clams, and sometimes carried salmon.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938).' },
    { id: 'cbag', slot: 'carry', at: 8, price: 90, review: true, name: 'Cattail bag', what: 'A flat bag made of cattail, sewn the same way as a mat. Bags like this were used to carry and store dried meat.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938), p. 133 and Plate 5. The Burke Museum keeps a cattail bag of this kind (1999-97/155).' },
    { id: 'cmat', slot: 'carry', at: 14, price: 90, review: true, name: 'Rolled mat', what: 'A mat of cattail rushes, rolled up. Mats were light and shed the rain. People sat and slept on them, and took them along when they traveled.', src: 'James Swan, The Northwest Coast (1857), pp. 161-162, written at Shoalwater Bay. Verne Ray (1938), pp. 126 and 133.' },
    { id: 'cdry', slot: 'carry', at: 3, price: 50, new11: true, name: 'Dry bag', what: 'A bag that rolls shut at the top to keep things dry.' },
    { id: 'cnone', slot: 'carry', price: 0, name: 'Nothing', what: 'Nothing on your back.' },

    { id: 'k0', slot: 'canoe', def: 1, name: 'Cedar canoe', what: 'The canoe you start with.' },
    { id: 'kchin', slot: 'canoe', at: 18, price: 250, review: true, name: 'Chinook-style canoe', what: 'A cedar canoe for the bay and the ocean. It is pointed at both ends and the bow rises up and forward. It was painted black outside and red inside.', src: 'James Swan, The Northwest Coast (1857), written at Shoalwater Bay. Verne Ray, Lower Chinook Ethnographic Notes (1938).' },
    { id: 'kshov', slot: 'canoe', at: 12, price: 200, review: true, only: 'river', name: 'Shovel-nose canoe', what: 'A cedar canoe with blunt, rounded ends, made for rivers and quiet sloughs. You paddle it on the river trails.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938). Chinook Indian Nation, "Sweetwater Canoes" (chinookstory.org).' },

    { id: 'p0', slot: 'pad', def: 1, name: 'Plain paddle', what: 'The paddle you start with.' },
    { id: 'pnotch', slot: 'pad', at: 5, price: 90, review: true, name: 'Notched paddle', what: 'A paddle with a notch cut in the end of the blade. It was used with every canoe except the shovel-nose.', src: 'James Swan, The Northwest Coast (1857): the Chinook paddle "is notched at the end." Verne Ray (1938).' },
    { id: 'ppoint', slot: 'pad', at: 13, price: 90, review: true, name: 'Pointed paddle', what: 'A paddle with a pointed blade. It was used with the shovel-nose canoe.', src: 'Verne Ray, Lower Chinook Ethnographic Notes (1938).' },
    { id: 'pquin', slot: 'pad', at: 8, price: 90, new11: true, name: 'Long-tip paddle', what: 'A paddle with a long, narrow tip. James Swan drew one from the Quinault and wrote that it was the shape used in deep water.', src: 'James Swan, The Northwest Coast (1857), p. 80: picture "Queniult paddle".' },

    { id: 'pk0', slot: 'pk', def: 1, name: 'Teal pack', what: 'The color you start with.', pk: ['#3d6a66', '#4f827c'] },
    { id: 'pkb', slot: 'pk', at: 1, price: 30, name: 'Blue pack', what: 'A plain blue backpack.', pk: ['#2f5f9e', '#4a7dbd'] },
    { id: 'pkr', slot: 'pk', at: 1, price: 30, name: 'Red pack', what: 'A plain red backpack.', pk: ['#a23a2c', '#c0564a'] },
    { id: 'pky', slot: 'pk', at: 2, price: 30, name: 'Yellow pack', what: 'A plain yellow backpack.', pk: ['#c79a1f', '#e0b93f'] },
    { id: 'pkg', slot: 'pk', at: 2, price: 30, name: 'Gray pack', what: 'A plain gray backpack.', pk: ['#5a6068', '#7b828b'] }
  ],
  shown(it) { return !!it && (WEAR_REVIEW || !it.review) && (WEAR_NEW || !it.new11); },
  items(slot) { return this.LIST.filter(it => this.shown(it) && (!slot || it.slot === slot)); },
  item(id) { const it = this.LIST.find(x => x.id === id); return this.shown(it) ? it : null; },
  def(slot) { return this.LIST.find(x => x.slot === slot && x.def); },
  free(it) { return !!it.def || !it.price; },
  owns(it) { return this.free(it) || !!save.shop.own[it.id]; },
  /* 1.1: a thing opens after this many finished trails (it.at), so the shop fills in as the player travels. Anything already owned stays open. */
  done() { return (save.stars || []).filter(Boolean).length; },
  open(it) { return this.owns(it) || !(it.at > 0) || this.done() >= it.at; },
  /* what is in use in a slot: the saved choice if it is still on offer and owned, otherwise the default */
  cur(slot) { const it = this.item(save.shop[slot] || ''); return it && it.slot === slot && this.owns(it) ? it : this.def(slot); },
  using(it) { return this.cur(it.slot).id === it.id; },
  /* one tap: get it (and use it), use it, or put it away (back to the default) */
  tap(id) {
    fixSave(); const it = this.item(id), s = save.shop; if (!it) return 'lock';
    let res;
    if (!this.owns(it)) { if (!this.open(it)) return 'lock'; if (it.price > Camp.bank()) return 'poor'; save.spent += it.price; s.own[it.id] = 1; s[it.slot] = it.id; res = 'got'; }
    else if (this.using(it)) { if (it.def) return 'same'; s[it.slot] = ''; res = 'off'; }
    else { s[it.slot] = it.def ? '' : it.id; res = 'on'; }
    persist(); Camp.apply(); return res;
  },
  /* read the saved choices into what the drawing code uses (world.js: drawTraveller) */
  apply() {
    const W = G.wear || (G.wear = {}), id = k => this.cur(k).id, hat = id('hat'), body = this.cur('body'), carry = id('carry'), canoe = id('canoe'), pad = id('pad'), pk = this.cur('pk');
    W.hat = hat === 'h0' ? undefined : hat === 'hnone' ? null : this.sprite(hat);
    W.body = body.id === 'bcape' ? 'cape' : body.id === 'bvest' ? 'vest' : body.id === 'bjack' || body.id === 'bhood' ? 'hood' : ''; W.coat = body.coat || '';
    W.carry = carry === 'cbask' ? 'basket' : carry === 'cbag' ? 'bag' : carry === 'cmat' ? 'mat' : carry === 'cdry' ? 'dry' : carry === 'cnone' ? 0 : undefined;
    W.hull = canoe === 'kchin' ? this.sprite('kchin') : undefined; W.hullR = canoe === 'kshov' ? this.sprite('kshov') : W.hull;
    W.pad = pad === 'pnotch' ? 'notch' : pad === 'ppoint' ? 'point' : pad === 'pquin' ? 'long' : undefined;
    W.pk1 = pk.def ? '' : pk.pk[0]; W.pk2 = pk.def ? '' : pk.pk[1];
  },
  /* ---------- pictures used in play: hats in the same 128 x 96 frame as the first hat, canoes in the same 160 x 300 frame as the first canoe ---------- */
  _sp: {},
  sprite(id) {
    if (this._sp[id]) return this._sp[id]; let c, k; const hq = G.lanePx * G.dpr > 300 ? 2 : 1;
    if (id === 'hcone' || id === 'hcedar' || id === 'hgrass') {   /* woven cone, no knob: twining rows and warps only. Cedar bark and white grass: the same plain cone in the colour of the material */
      const q = WEAR_CONE[id]; c = mkc(128 * hq, 96 * hq); k = c.getContext('2d'); k.scale(hq, hq); E(k, 64, 62, 61, 27, q[0]); E(k, 64, 60, 59, 25, q[1]);
      k.beginPath(); k.moveTo(8, 58); k.quadraticCurveTo(44, 36, 64, 5); k.quadraticCurveTo(84, 36, 120, 58); k.quadraticCurveTo(64, 82, 8, 58); k.fillStyle = q[2]; k.fill();
      k.save(); k.clip(); k.fillStyle = 'rgba(255,240,200,.3)'; k.fillRect(0, 0, 52, 96); k.fillStyle = 'rgba(90,55,20,.2)'; k.fillRect(84, 0, 44, 96);
      k.strokeStyle = rgba(q[3], .6); k.lineWidth = 2; for (const v of [.2, .4, .6, .8]) { k.beginPath(); k.ellipse(64, 60 - v * 50, (1 - v) * 56, (1 - v) * 20, 0, 0, Math.PI); k.stroke(); }
      k.lineWidth = 1.2; k.strokeStyle = rgba(q[3], .4); for (let i = -6; i <= 6; i++) { k.beginPath(); k.moveTo(64 + i * .6, 6); k.lineTo(64 + i * 10, 80); k.stroke(); } k.restore();
    } else if (id === 'hcap') {                              /* ball cap from behind and above: the bill points away from us */
      c = mkc(128 * hq, 96 * hq); k = c.getContext('2d'); k.scale(hq, hq); E(k, 64, 40, 21, 11, '#1d3352'); E(k, 64, 64, 29, 25, '#27456b');
      k.save(); k.beginPath(); k.ellipse(64, 64, 29, 25, 0, 0, TAU); k.clip(); k.fillStyle = 'rgba(255,255,255,.14)'; k.fillRect(30, 30, 22, 70); k.fillStyle = 'rgba(0,0,0,.2)'; k.fillRect(78, 30, 30, 70);
      k.strokeStyle = 'rgba(10,20,40,.45)'; k.lineWidth = 1.5; for (const d of [-1, 0, 1]) { k.beginPath(); k.moveTo(64, 46); k.quadraticCurveTo(64 + d * 16, 62, 64 + d * 20, 90); k.stroke(); } k.restore();
      E(k, 64, 47, 4, 3, '#16283f'); E(k, 64, 86, 8, 4, '#1d1410');
    } else if (id === 'hknit') {                             /* knit cap: ribbed, with a turned-up band */
      c = mkc(128 * hq, 96 * hq); k = c.getContext('2d'); k.scale(hq, hq); E(k, 64, 60, 29, 28, '#6a7480');
      k.save(); k.beginPath(); k.ellipse(64, 60, 29, 28, 0, 0, TAU); k.clip(); k.fillStyle = 'rgba(255,255,255,.14)'; k.fillRect(30, 20, 20, 80); k.fillStyle = 'rgba(0,0,0,.18)'; k.fillRect(80, 20, 30, 80);
      k.strokeStyle = 'rgba(30,36,44,.4)'; k.lineWidth = 1.5; for (let i = -4; i <= 4; i++) { k.beginPath(); k.moveTo(64 + i * 2, 33); k.quadraticCurveTo(64 + i * 7, 55, 64 + i * 7, 92); k.stroke(); }
      k.fillStyle = '#4f5964'; k.fillRect(30, 76, 68, 16); k.restore();
    } else if (id === 'hsou' || id === 'hsun') {             /* from behind and above. Rain hat: the brim is longer at the back (toward us). Sun hat: an even brim and a plain band */
      const rain = id === 'hsou', a = rain ? '#c2940f' : '#a8966c', b = rain ? '#e2b72b' : '#cdbb92', by = rain ? 66 : 62, bh = rain ? 27 : 23;
      c = mkc(128, 96); k = c.getContext('2d'); E(k, 64, by + 2, rain ? 46 : 48, bh, a); E(k, 64, by, rain ? 44 : 46, bh - 2, b);
      k.save(); k.beginPath(); k.ellipse(64, by, rain ? 44 : 46, bh - 2, 0, 0, TAU); k.clip(); k.fillStyle = 'rgba(255,255,255,.16)'; k.fillRect(14, 30, 26, 70); k.fillStyle = 'rgba(0,0,0,.14)'; k.fillRect(88, 30, 30, 70); k.restore();
      E(k, 64, 57, 28, 23, a); E(k, 64, 55, 26, 22, b);
      k.save(); k.beginPath(); k.ellipse(64, 55, 26, 22, 0, 0, TAU); k.clip(); k.fillStyle = 'rgba(255,255,255,.2)'; k.fillRect(36, 30, 18, 50); k.fillStyle = 'rgba(0,0,0,.15)'; k.fillRect(76, 30, 20, 50);
      k.fillStyle = rain ? 'rgba(110,80,0,.3)' : '#8c7b55'; k.fillRect(30, rain ? 68 : 66, 68, rain ? 5 : 8);
      k.restore();
    } else if (id === 'kchin' || id === 'kshov') {
      c = mkc(160 * hq, 300 * hq); k = c.getContext('2d'); k.scale(hq, hq); const ch = id === 'kchin';
      /* m: how far in from the outside line (1 = outside, .78 = the hollow) */
      const hp = m => {
        const X = v => 80 + v * m, Y = v => 150 + (v - 150) * (m < 1 ? .86 : 1) + (m < 1 ? 4 : 0); k.beginPath();
        if (ch) { k.moveTo(80, Y(22)); k.bezierCurveTo(X(10), Y(70), X(60), Y(120), X(60), Y(178)); k.bezierCurveTo(X(60), Y(236), X(22), Y(272), 80, Y(292)); k.bezierCurveTo(X(-22), Y(272), X(-60), Y(236), X(-60), Y(178)); k.bezierCurveTo(X(-60), Y(120), X(-10), Y(70), 80, Y(22)); }
        else { k.moveTo(X(-30), Y(10)); k.lineTo(X(30), Y(10)); k.bezierCurveTo(X(46), Y(14), X(58), Y(90), X(58), Y(160)); k.bezierCurveTo(X(58), Y(230), X(48), Y(288), X(32), Y(294)); k.lineTo(X(-32), Y(294)); k.bezierCurveTo(X(-48), Y(288), X(-58), Y(230), X(-58), Y(160)); k.bezierCurveTo(X(-58), Y(90), X(-46), Y(14), X(-30), Y(10)); }
      };
      hp(1); k.fillStyle = ch ? '#1b1917' : '#3a1d10'; k.fill(); k.save(); k.clip(); k.fillStyle = ch ? 'rgba(255,255,255,.16)' : 'rgba(210,140,90,.35)'; k.fillRect(0, 0, 46, 300); k.restore();
      hp(.78); const g = k.createLinearGradient(0, 30, 0, 270); if (ch) { g.addColorStop(0, '#a5422c'); g.addColorStop(1, '#6f2a1c'); } else { g.addColorStop(0, '#a5673a'); g.addColorStop(1, '#6f3d20'); } k.fillStyle = g; k.fill(); k.save(); k.clip();
      k.strokeStyle = ch ? 'rgba(50,12,6,.3)' : 'rgba(60,28,10,.3)'; k.lineWidth = 2; for (let i = -3; i <= 3; i++) { k.beginPath(); k.moveTo(80 + i * (ch ? 4 : 9), 30); k.quadraticCurveTo(80 + i * 14, 170, 80 + i * (ch ? 8 : 10), 280); k.stroke(); }
      k.fillStyle = 'rgba(30,12,4,.35)'; k.fillRect(98, 0, 62, 300); k.restore();
      for (const y of ch ? [122, 206] : [112, 212]) { k.fillStyle = ch ? '#2a1712' : '#4a2512'; k.fillRect(30, y, 100, 11); k.fillStyle = ch ? '#7d4a3a' : '#b87a4a'; k.fillRect(30, y, 100, 3); }
      if (ch) {                                              /* the separate bow piece: it rises and reaches forward, away from us; a small raised piece at the stern */
        k.beginPath(); k.moveTo(80, 4); k.lineTo(89, 30); k.lineTo(87, 62); k.lineTo(73, 62); k.lineTo(71, 30); k.closePath(); k.fillStyle = '#1b1917'; k.fill();
        k.beginPath(); k.moveTo(80, 7); k.lineTo(84, 30); k.lineTo(83, 58); k.lineTo(80, 58); k.closePath(); k.fillStyle = 'rgba(255,255,255,.16)'; k.fill();
        k.beginPath(); k.moveTo(80, 299); k.lineTo(88, 280); k.lineTo(80, 268); k.lineTo(72, 280); k.closePath(); k.fillStyle = '#1b1917'; k.fill();
      }
    }
    return this._sp[id] = c || null;
  },
  /* ---------- the Camp picture of each thing, drawn in a 100 x 100 box ---------- */
  _pic: {},
  pic(id, px) {
    const key = id + '|' + px; if (this._pic[key]) return this._pic[key];
    const c = mkc(px, px), k = c.getContext('2d'), it = this.LIST.find(x => x.id === id) || {}; k.scale(px / 100, px / 100); k.lineCap = 'round'; k.lineJoin = 'round';
    const L = (pts, col, w) => { k.beginPath(); k.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) k.lineTo(pts[i], pts[i + 1]); k.strokeStyle = col; k.lineWidth = w; k.stroke(); };
    const P = (pts, col) => { k.beginPath(); k.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) k.lineTo(pts[i], pts[i + 1]); k.closePath(); k.fillStyle = col; k.fill(); };
    const back = (shirt, hair) => { k.fillStyle = shirt; k.beginPath(); k.roundRect(24, 50, 52, 60, 16); k.fill(); k.fillStyle = 'rgba(0,0,0,.13)'; k.beginPath(); k.roundRect(56, 50, 20, 60, 10); k.fill(); if (hair) E(k, 50, 36, 17, 18, '#1d1410'); };
    if (id === 'h0' || WEAR_CONE[id]) {                      /* from the side: brim, cone, and (first hat only) the small knob */
      const knob = id === 'h0', q = WEAR_CONE[id] || WEAR_CONE.hcone; E(k, 50, 72, 44, 10, q[0]); E(k, 50, 70, 42, 8, q[1]);
      k.beginPath(); if (knob) { k.moveTo(9, 69); k.quadraticCurveTo(40, 52, 45, 27); k.lineTo(55, 27); k.quadraticCurveTo(60, 52, 91, 69); } else { k.moveTo(9, 69); k.quadraticCurveTo(38, 52, 50, 14); k.quadraticCurveTo(62, 52, 91, 69); } k.quadraticCurveTo(50, 80, 9, 69); k.fillStyle = q[2]; k.fill();
      k.save(); k.clip(); k.fillStyle = 'rgba(255,240,200,.3)'; k.fillRect(0, 0, 40, 100); k.fillStyle = 'rgba(90,55,20,.18)'; k.fillRect(64, 0, 40, 100);
      k.strokeStyle = rgba(q[3], .6); k.lineWidth = 1.3; for (const v of [0, .22, .44, .64, .82]) { k.beginPath(); k.ellipse(50, 70 - v * 50, 42 * (1 - v) * (1 - v * .25), 7 * (1 - v), 0, 0, Math.PI); k.stroke(); }
      k.lineWidth = .8; k.strokeStyle = rgba(q[3], .42); for (let i = -7; i <= 7; i++) { k.beginPath(); k.moveTo(50 + i * .7, 20); k.lineTo(50 + i * 6.2, 78); k.stroke(); } k.restore();
      if (knob) { E(k, 50, 23, 8, 7, '#c49f5e'); E(k, 48.5, 21, 5, 3.5, '#e2c488'); }
    } else if (id === 'hcap') {
      P([50, 62, 94, 62, 96, 68, 50, 68], '#1d3352'); k.beginPath(); k.moveTo(12, 66); k.bezierCurveTo(12, 22, 74, 22, 74, 66); k.closePath(); k.fillStyle = '#27456b'; k.fill();
      k.save(); k.clip(); k.fillStyle = 'rgba(255,255,255,.14)'; k.fillRect(12, 20, 20, 50); L([43, 33, 30, 66], 'rgba(10,20,40,.45)', 1.2); L([43, 33, 56, 66], 'rgba(10,20,40,.45)', 1.2); k.restore(); E(k, 43, 32, 3.5, 2.5, '#16283f');
    } else if (id === 'hknit') {
      k.beginPath(); k.moveTo(20, 66); k.bezierCurveTo(18, 14, 82, 14, 80, 66); k.closePath(); k.fillStyle = '#6a7480'; k.fill(); k.save(); k.clip(); k.fillStyle = 'rgba(255,255,255,.14)'; k.fillRect(18, 10, 20, 60);
      for (let i = -4; i <= 4; i++) { k.beginPath(); k.moveTo(50 + i * 2, 26); k.quadraticCurveTo(50 + i * 7, 44, 50 + i * 7, 68); k.strokeStyle = 'rgba(30,36,44,.4)'; k.lineWidth = 1.2; k.stroke(); } k.restore();
      k.fillStyle = '#4f5964'; k.beginPath(); k.roundRect(16, 62, 68, 16, 5); k.fill(); for (let x = 22; x < 82; x += 7) L([x, 65, x, 75], 'rgba(20,26,34,.35)', 1.2);
    } else if (id === 'hsou' || id === 'hsun') {             /* from the side, facing right */
      const rain = id === 'hsou', a = rain ? '#c2940f' : '#a8966c', b = rain ? '#e2b72b' : '#cdbb92';
      if (rain) { k.beginPath(); k.moveTo(2, 86); k.quadraticCurveTo(14, 62, 34, 56); k.lineTo(74, 56); k.quadraticCurveTo(88, 60, 95, 72); k.quadraticCurveTo(70, 62, 50, 64); k.quadraticCurveTo(24, 68, 2, 86); k.closePath(); k.fillStyle = a; k.fill(); }
      else { k.beginPath(); k.moveTo(8, 72); k.quadraticCurveTo(24, 58, 36, 58); k.lineTo(64, 58); k.quadraticCurveTo(76, 58, 92, 72); k.quadraticCurveTo(50, 64, 8, 72); k.closePath(); k.fillStyle = a; k.fill(); }
      k.beginPath(); if (rain) { k.moveTo(30, 62); k.bezierCurveTo(30, 30, 76, 30, 76, 62); } else { k.moveTo(28, 62); k.lineTo(31, 34); k.quadraticCurveTo(50, 22, 69, 34); k.lineTo(72, 62); } k.closePath(); k.fillStyle = b; k.fill();
      k.save(); k.clip(); k.fillStyle = 'rgba(255,255,255,.2)'; k.fillRect(26, 20, 14, 46); k.fillStyle = 'rgba(0,0,0,.12)'; k.fillRect(62, 20, 20, 46);
      k.fillStyle = rain ? 'rgba(110,80,0,.3)' : '#8c7b55'; k.fillRect(26, rain ? 56 : 53, 54, rain ? 4 : 6); k.restore();
    } else if (id === 'bvest') {                             /* from the back: a plain life vest with two straps */
      back('#b8402c', true); k.save(); k.translate(50, 0); wearVest(k, 100, 50, .26, .52); k.restore();
    } else if (id === 'cbag') {                              /* a flat cattail bag, wider than it is deep: sewn rushes, a braided edge at the top and the bottom, a cord. Plain: no design */
      k.beginPath(); k.moveTo(22, 34); k.quadraticCurveTo(50, 4, 78, 34); k.strokeStyle = '#7a5a30'; k.lineWidth = 2; k.stroke();
      k.fillStyle = '#c4b273'; k.beginPath(); k.roundRect(14, 32, 72, 58, 3); k.fill(); k.fillStyle = 'rgba(255,255,255,.14)'; k.fillRect(14, 32, 18, 58); k.fillStyle = 'rgba(70,55,20,.14)'; k.fillRect(70, 32, 16, 58);
      for (let x = 17; x < 86; x += 3.3) L([x, 33, x, 89], 'rgba(96,82,34,.5)', .8);
      for (const y of [48, 62, 76]) L([14, y, 86, y], 'rgba(84,62,24,.62)', 1.2);
      L([14, 32, 86, 32], '#8f7a3c', 3); L([14, 90, 86, 90], '#8f7a3c', 3);
    } else if (id === 'cmat') {                              /* a rolled cattail mat tied with two cords: the rushes run along the roll, the end shows the turns */
      k.fillStyle = '#c4b273'; k.beginPath(); k.roundRect(10, 36, 76, 30, 13); k.fill(); k.fillStyle = 'rgba(255,255,255,.16)'; k.fillRect(14, 38, 66, 6); k.fillStyle = 'rgba(70,55,20,.16)'; k.fillRect(14, 56, 66, 8);
      for (let y = 40; y < 66; y += 3.4) L([15, y, 76, y], 'rgba(96,82,34,.45)', .8);
      E(k, 82, 51, 8, 15, '#b09c5c'); for (const r of [.72, .42, .14]) { k.beginPath(); k.ellipse(82, 51, 8 * r, 15 * r, 0, 0, TAU); k.strokeStyle = 'rgba(84,62,24,.7)'; k.lineWidth = 1; k.stroke(); }
      for (const x of [30, 58]) L([x, 36, x, 66], '#7a5a30', 2.2);
    } else if (id === 'cdry') {                              /* a roll-top dry bag */
      k.fillStyle = '#2a8fa8'; k.beginPath(); k.roundRect(28, 24, 44, 68, 12); k.fill(); k.fillStyle = 'rgba(255,255,255,.18)'; k.fillRect(31, 34, 9, 50); k.fillStyle = 'rgba(0,0,0,.14)'; k.fillRect(60, 30, 12, 58);
      k.fillStyle = '#1d6a7e'; k.beginPath(); k.roundRect(24, 14, 52, 16, 6); k.fill(); L([26, 22, 74, 22], 'rgba(255,255,255,.25)', 1.4); k.fillStyle = '#22282e'; k.beginPath(); k.roundRect(44, 17, 12, 10, 2); k.fill();
      k.fillStyle = '#3aa6bf'; k.fillRect(28, 62, 44, 9);
    } else if (id === 'hnone' || id === 'b0' || id === 'cnone') back('#b8402c', true);
    else if (id === 'bcape') {                               /* laid flat: a mat of rushes sewn in rows, a slit in the middle for the head, braided edges */
      k.fillStyle = '#c4b273'; k.beginPath(); k.roundRect(22, 8, 56, 84, 3); k.fill(); k.fillStyle = 'rgba(255,255,255,.14)'; k.fillRect(22, 8, 16, 84); k.fillStyle = 'rgba(70,55,20,.14)'; k.fillRect(64, 8, 14, 84);
      for (let x = 25; x < 78; x += 3.3) L([x, 9, x, 91], 'rgba(96,82,34,.5)', .8);
      for (const y of [22, 36, 64, 78]) L([22, y, 78, y], 'rgba(84,62,24,.62)', 1.2);
      L([22, 8, 78, 8], '#8f7a3c', 2.6); L([22, 92, 78, 92], '#8f7a3c', 2.6); E(k, 50, 50, 13, 3.6, '#4a3a18'); E(k, 50, 50.6, 11, 2.2, '#2a1f0c');
    } else if (id === 'bjack' || id === 'bhood') {
      const col = id === 'bjack' ? '#e2b72b' : '#b8402c'; back(col, false); k.strokeStyle = col; k.lineWidth = 14; k.beginPath(); k.moveTo(28, 60); k.lineTo(14, 96); k.moveTo(72, 60); k.lineTo(86, 96); k.stroke();
      E(k, 50, 44, 20, 17, col); E(k, 50, 47, 14, 11, 'rgba(0,0,0,.22)'); if (id === 'bjack') L([50, 60, 50, 100], 'rgba(0,0,0,.18)', 1.4);
    } else if (it.slot === 'pk' || id === 'c0') {
      const p = it.pk || ['#3d6a66', '#4f827c']; L([36, 22, 36, 12, 64, 12, 64, 22], '#2a2a2a', 3); k.fillStyle = p[0]; k.beginPath(); k.roundRect(22, 18, 56, 70, 14); k.fill();
      k.fillStyle = p[1]; k.beginPath(); k.roundRect(30, 52, 40, 26, 7); k.fill(); k.fillStyle = 'rgba(255,255,255,.16)'; k.fillRect(24, 26, 9, 52); L([30, 44, 70, 44], 'rgba(0,0,0,.25)', 1.6);
    } else if (id === 'cbask') {                             /* open-work: spaced warps and paired rows, wider at the mouth; plain, no design */
      P([16, 28, 84, 28, 68, 86, 32, 86], 'rgba(214,196,150,.5)');
      for (let i = -5; i <= 5; i++) L([50 + i * 6.6, 28, 50 + i * 3.5, 86], '#8a6a3a', 1.5);
      for (const q of [.2, .42, .64, .86]) { const y = 28 + q * 58, w = 34 - q * 16; L([50 - w, y, 50 + w, y], '#9a7a46', 1.3); L([50 - w, y + 2.4, 50 + w, y + 2.4], '#9a7a46', 1.3); }
      L([16, 28, 84, 28], '#a07c45', 4); L([32, 86, 68, 86], '#a07c45', 3); k.beginPath(); k.moveTo(24, 27); k.quadraticCurveTo(50, 2, 76, 27); k.strokeStyle = '#7a5a30'; k.lineWidth = 2; k.stroke();
    } else if (it.slot === 'canoe') {                        /* from the side, on the water */
      k.fillStyle = '#cfe6ee'; k.fillRect(0, 66, 100, 34);
      if (id === 'kchin') { k.beginPath(); k.moveTo(8, 50); k.lineTo(13, 43); k.quadraticCurveTo(40, 57, 76, 50); k.quadraticCurveTo(86, 44, 97, 26); k.lineTo(96, 34); k.quadraticCurveTo(90, 56, 80, 70); k.lineTo(18, 70); k.quadraticCurveTo(10, 62, 8, 50); k.closePath(); k.fillStyle = '#1b1917'; k.fill(); L([14, 46, 40, 55, 76, 52], '#a5422c', 1.6); }
      else if (id === 'kshov') { k.beginPath(); k.moveTo(5, 56); k.quadraticCurveTo(12, 52, 22, 58); k.lineTo(78, 58); k.quadraticCurveTo(88, 52, 95, 56); k.quadraticCurveTo(88, 70, 76, 70); k.lineTo(24, 70); k.quadraticCurveTo(12, 70, 5, 56); k.closePath(); k.fillStyle = '#7b4a28'; k.fill(); L([8, 56, 22, 60, 78, 60, 92, 56], '#b87a4a', 1.5); }
      else { k.beginPath(); k.moveTo(8, 54); k.quadraticCurveTo(40, 60, 78, 55); k.quadraticCurveTo(88, 52, 95, 44); k.quadraticCurveTo(90, 62, 78, 70); k.lineTo(20, 70); k.quadraticCurveTo(10, 64, 8, 54); k.closePath(); k.fillStyle = '#6f3d20'; k.fill(); L([10, 56, 40, 61, 78, 57], '#b87a4a', 1.5); }
      L([6, 72, 24, 72], '#fff', 1.6); L([34, 75, 62, 75], '#fff', 1.6); L([74, 72, 94, 72], '#fff', 1.6);
    } else if (it.slot === 'pad') {                          /* crutch handle at the top, blade at the bottom */
      k.translate(50, 50); k.rotate(.5); L([0, -42, 0, 12], '#7a4a26', 4); L([-8, -43, 8, -43], '#7a4a26', 5);
      bladeAt(k, 0, id === 'pquin' ? 14 : 26, id === 'pquin' ? 9 : 10, id === 'pquin' ? 15 : 19, 0, '#8f5a30', id === 'pnotch' ? 'notch' : id === 'ppoint' ? 'point' : id === 'pquin' ? 'long' : undefined);
    }
    return this._pic[key] = c;
  }
};

/* over the shirt: 'cape' = the rush rain cape, 'hood' = the hood of a jacket or sweatshirt. top: y of the shoulders; hw, h: half width and height of the body, in units of s */
function wearBody(c, kind, s, top, hw, h, shirt) {
  if (kind === 'vest') { c.save(); c.translate(0, top); wearVest(c, s, 0, hw, h); c.restore(); return; }
  if (kind === 'hood') { E(c, 0, top + s * .04, hw * s * .78, s * .065, shirt); E(c, 0, top + s * .05, hw * s * .52, s * .04, 'rgba(0,0,0,.2)'); return; }
  const a = (hw + .012) * s, b = (hw + .03) * s, y0 = top - s * .015, y1 = top + (h + .055) * s, hh = y1 - y0;
  c.beginPath(); c.moveTo(-a, y0 + s * .04); c.quadraticCurveTo(-a, y0, -a + s * .05, y0); c.lineTo(a - s * .05, y0); c.quadraticCurveTo(a, y0, a, y0 + s * .04); c.lineTo(b, y1); c.lineTo(-b, y1); c.closePath(); c.fillStyle = '#c4b273'; c.fill();
  c.fillStyle = 'rgba(70,55,20,.16)'; c.fillRect(a * .35, y0 + s * .01, a * .62, hh - s * .01);
  c.lineWidth = Math.max(.6, s * .008); c.strokeStyle = 'rgba(96,82,34,.5)'; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(i * a * .22, y0 + s * .012); c.lineTo(i * b * .22, y1); } c.stroke();
  c.lineWidth = Math.max(.8, s * .011); c.strokeStyle = 'rgba(84,62,24,.6)'; c.beginPath(); for (const q of [.3, .58, .86]) { const w = a + (b - a) * q; c.moveTo(-w, y0 + hh * q); c.lineTo(w, y0 + hh * q); } c.stroke();
  c.lineWidth = Math.max(1, s * .016); c.strokeStyle = '#8f7a3c'; c.beginPath(); c.moveTo(-b, y1); c.lineTo(b, y1); c.stroke();
}
/* on the back, walking trails: the open-work clam basket */
function wearCarry(c, kind, s, dy) {
  if (kind === 'bag') {                                     /* the flat cattail bag: wider than it is deep, sewn rows, braided edges top and bottom */
    const w = s * .13, y0 = -s * .65 + dy, y1 = -s * .44 + dy; c.lineCap = 'butt'; c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(.8, s * .012); c.beginPath(); c.moveTo(-w * .8, y0); c.lineTo(-s * .11, y0 - s * .05); c.moveTo(w * .8, y0); c.lineTo(s * .11, y0 - s * .05); c.stroke();
    c.fillStyle = '#c4b273'; c.fillRect(-w, y0, w * 2, y1 - y0); c.fillStyle = 'rgba(70,55,20,.16)'; c.fillRect(w * .45, y0, w * .55, y1 - y0);
    c.lineWidth = Math.max(.6, s * .008); c.strokeStyle = 'rgba(96,82,34,.5)'; c.beginPath(); for (let i = -4; i <= 4; i++) { c.moveTo(i * w * .22, y0); c.lineTo(i * w * .22, y1); } c.stroke();
    c.lineWidth = Math.max(.8, s * .01); c.strokeStyle = 'rgba(84,62,24,.6)'; c.beginPath(); for (const q of [.36, .68]) { c.moveTo(-w, y0 + (y1 - y0) * q); c.lineTo(w, y0 + (y1 - y0) * q); } c.stroke();
    c.lineWidth = Math.max(1, s * .018); c.strokeStyle = '#8f7a3c'; c.beginPath(); c.moveTo(-w, y0); c.lineTo(w, y0); c.moveTo(-w, y1); c.lineTo(w, y1); c.stroke(); c.lineCap = 'round'; return;
  }
  if (kind === 'mat') {                                     /* the rolled cattail mat, across the back, tied with two cords */
    const w = s * .175, y0 = -s * .65 + dy, hh = s * .105, r = hh / 2; c.lineCap = 'butt'; c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(.8, s * .012); c.beginPath(); c.moveTo(-s * .07, y0 + r); c.lineTo(-s * .1, y0 - s * .045); c.moveTo(s * .07, y0 + r); c.lineTo(s * .1, y0 - s * .045); c.stroke();
    c.fillStyle = '#c4b273'; c.beginPath(); c.roundRect(-w, y0, w * 2, hh, r); c.fill(); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(-w + r, y0 + hh * .1, w * 2 - r * 2, hh * .2); c.fillStyle = 'rgba(70,55,20,.18)'; c.fillRect(-w + r, y0 + hh * .68, w * 2 - r * 2, hh * .26);
    c.lineWidth = Math.max(.6, s * .007); c.strokeStyle = 'rgba(96,82,34,.45)'; c.beginPath(); for (const q of [.3, .5, .7]) { c.moveTo(-w + r, y0 + hh * q); c.lineTo(w - r * 1.6, y0 + hh * q); } c.stroke();
    E(c, w - r * .8, y0 + r, r * .62, r * .96, '#b09c5c'); c.strokeStyle = 'rgba(84,62,24,.7)'; c.lineWidth = Math.max(.6, s * .006); c.beginPath(); c.ellipse(w - r * .8, y0 + r, r * .3, r * .5, 0, 0, TAU); c.stroke();
    c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(1, s * .014); c.beginPath(); for (const x of [-.07, .07]) { c.moveTo(x * s, y0); c.lineTo(x * s, y0 + hh); } c.stroke(); c.lineCap = 'round'; return;
  }
  if (kind === 'dry') {                                     /* the roll-top dry bag */
    const w = s * .088, y0 = -s * .68 + dy, y1 = -s * .4 + dy; c.fillStyle = '#2a8fa8'; c.beginPath(); c.roundRect(-w, y0 + s * .03, w * 2, y1 - y0 - s * .03, s * .045); c.fill();
    c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(-w + s * .012, y0 + s * .07, s * .03, s * .17); c.fillStyle = '#3aa6bf'; c.fillRect(-w, y0 + s * .17, w * 2, s * .035);
    c.fillStyle = '#1d6a7e'; c.beginPath(); c.roundRect(-w - s * .014, y0, w * 2 + s * .028, s * .055, s * .02); c.fill(); c.fillStyle = '#22282e'; c.fillRect(-s * .02, y0 + s * .012, s * .04, s * .03); return;
  }
  const yt = -s * .68 + dy, yb = -s * .4 + dy, wt = s * .125, wb = s * .072;
  c.lineCap = 'butt'; c.strokeStyle = '#7a5a30'; c.lineWidth = Math.max(.8, s * .012); c.beginPath(); c.moveTo(-wt * .8, yt); c.lineTo(-s * .11, yt - s * .035); c.moveTo(wt * .8, yt); c.lineTo(s * .11, yt - s * .035); c.stroke();
  c.beginPath(); c.moveTo(-wt, yt); c.lineTo(wt, yt); c.lineTo(wb, yb); c.lineTo(-wb, yb); c.closePath(); c.fillStyle = 'rgba(214,196,150,.55)'; c.fill();
  c.strokeStyle = '#8a6a3a'; c.beginPath(); for (let i = -3; i <= 3; i++) { c.moveTo(i * wt / 3, yt); c.lineTo(i * wb / 3, yb); } for (const q of [.3, .55, .8]) { const w = wt + (wb - wt) * q, y = yt + (yb - yt) * q; c.moveTo(-w, y); c.lineTo(w, y); } c.stroke();
  c.strokeStyle = '#a07c45'; c.lineWidth = Math.max(1.2, s * .028); c.beginPath(); c.moveTo(-wt, yt); c.lineTo(wt, yt); c.stroke(); c.lineWidth = Math.max(1, s * .018); c.beginPath(); c.moveTo(-wb, yb); c.lineTo(wb, yb); c.stroke(); c.lineCap = 'round';
}

/* a plain life vest seen from the back, drawn from the shoulders (y = top) down: s = size, hw and h = half width and height of the body in units of s */
function wearVest(c, s, top, hw, h) {
  const w = (hw + .014) * s, y0 = top + s * .012, hh = (h - .075) * s, r = s * .05;
  c.fillStyle = '#ef8a1f'; c.beginPath(); c.roundRect(-w, y0, w * 2, hh, r); c.fill();
  c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.roundRect(w * .38, y0, w * .62, hh, r * .7); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(-w * .82, y0 + hh * .12, w * .2, hh * .7);
  E(c, 0, y0 + s * .006, w * .42, s * .04, 'rgba(0,0,0,.2)');
  c.lineCap = 'butt'; c.strokeStyle = '#2b2f36'; c.lineWidth = Math.max(1, s * .022); c.beginPath(); for (const q of [.5, .8]) { c.moveTo(-w, y0 + hh * q); c.lineTo(w, y0 + hh * q); } c.stroke();
  c.strokeStyle = 'rgba(120,60,0,.35)'; c.lineWidth = Math.max(.7, s * .008); c.beginPath(); c.moveTo(0, y0 + s * .04); c.lineTo(0, y0 + hh); c.stroke(); c.lineCap = 'round';
}
/* the long-tip paddle (Swan 1857, p. 80): widest near the shaft, drawn out to a long narrow tip. Every other blade is drawn as before. */
{ const blade0 = bladeAt; bladeAt = function (c, x, y, rx, ry, rot, col, kind) {
  if (kind !== 'long') return blade0(c, x, y, rx, ry, rot, col, kind);
  c.save(); c.translate(x, y); c.rotate(rot); c.fillStyle = col; c.beginPath(); c.moveTo(0, -ry);
  c.bezierCurveTo(rx * 1.5, -ry * .75, rx * 1.05, ry * .35, rx * .26, ry * 1.05); c.lineTo(rx * .14, ry * 2.1); c.lineTo(-rx * .14, ry * 2.1); c.lineTo(-rx * .26, ry * 1.05); c.bezierCurveTo(-rx * 1.05, ry * .35, -rx * 1.5, -ry * .75, 0, -ry);
  c.fill(); c.restore(); }; }

