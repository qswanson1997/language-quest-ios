/* ===== Language Quest 1.2 — richer grey weather and ground =====
   1. Cloudy, misty, rainy and stormy days keep their mood but get real colour: slate-blue skies, deep green shores, blue-green water,
      and less white haze over the far view. Sunny, golden, dawn, sunset and dusk skies are untouched.
   2. The path underfoot gets packed earth, grit and small stones (sand: grains and damp patches), and darker, wetter ground on rainy days.
   Everything goes into pictures the game already paints once when a trail starts: nothing is added to a frame, and no new picture is kept. */
Object.assign(SKY.overcast, { top: '#4c6980', bot: '#c2d3db', cl: 'rgba(232,239,243,.75)', hf: '#7792a2', hn: '#2e5a50', fog: '#bfd0d7', w: ['#b9cdd5', '#4a7f95', '#1d4f69'], tint: ['#6a8ea6', .11], cs: '#8097a8' });
Object.assign(SKY.mist, { top: '#678fa5', bot: '#cfe0e3', sun: [.62, .46, 'rgba(238,246,246,.5)'], hf: '#8fadb8', hn: '#3f7066', fog: '#cadbde', w: ['#c0d5da', '#5690a1', '#275f75'], tint: ['#a9c8d2', .17], cs: '#a9c0ca' });
Object.assign(SKY.rain, { top: '#3a556b', bot: '#a2b8c2', cl: 'rgba(188,203,213,.7)', hf: '#5f7f90', hn: '#234f46', fog: '#a0b6be', w: ['#a0b6bf', '#3a6c83', '#143f55'], tint: ['#4a7089', .15], cs: '#687f90' });
Object.assign(SKY.storm, { top: '#1b2e41', bot: '#71878f', cl: 'rgba(112,130,143,.8)', hf: '#436070', hn: '#1a3c38', fog: '#72888f', w: ['#7a9099', '#2f586b', '#102f40'], tint: ['#23435e', .27], cs: '#344959' });
{
  const paint0 = paintPathTex;
  paintPathTex = function (th, base, edge) {
    const T = paint0(th, base, edge), beach = th.mode === 'beach', road = th.road, wet = !!th.sky.rain, r = rng(th.seed * 17 + 23), grey = th.wx === 'overcast' || th.wx === 'mist' || wet;
    const n = road ? 700 : beach ? 1500 : 1300, G1 = new Float32Array(n * 5); for (let i = 0; i < n * 5; i++) G1[i] = r();
    const mott = []; for (let i = 0; i < 26; i++) mott.push(r(), r(), r(), r());
    T.lv.forEach((c, li) => { const k = c.getContext('2d'), W = c.width, H = c.height; k.save(); k.setTransform(W / 512, 0, 0, H / 768, 0, 0);
      const at = (y, h, fn) => { fn(y); if (y + h > 768) fn(y - 768); if (y - h < 0) fn(y + 768); }, X = u => 512 * (.085 + u * .83);
      /* broad patches of damp and dry ground */
      for (let i = 0; i < 26; i++) { const x = X(.08 + mott[i * 4] * .84), y = mott[i * 4 + 1] * 768, rx = 22 + mott[i * 4 + 2] * 58, ry = 12 + mott[i * 4 + 3] * 30, dk = i % 3 !== 0, a = (wet ? .05 : grey ? .035 : .028) * (dk ? 1 : .8); for (const m of [1, .74, .48]) at(y, ry, yy => E(k, x, yy, rx * m, ry * m, dk ? (beach ? `rgba(92,66,34,${a})` : road ? `rgba(16,18,26,${a})` : `rgba(46,24,10,${a})`) : `rgba(255,232,190,${a})`)); }
      if (li === 2) { k.restore(); return; }                 // far away only the patches can be seen
      /* clods and small stones pressed into the path: a dark side, a lit side */
      for (let i = 0; i < n; i++) { const o = i * 5, x = X(G1[o]), y = G1[o + 1] * 768, big = G1[o + 2] > .86, s = (big ? 1.7 + G1[o + 3] * 2.4 : .55 + G1[o + 3] * 1.1) * (beach ? .72 : 1), q = G1[o + 4];
        at(y, s, yy => { if (big && !beach) { E(k, x + s * .18, yy + s * .2, s, s * .46, 'rgba(24,14,6,.3)'); E(k, x, yy, s * .92, s * .4, road ? (q < .5 ? 'rgba(150,150,148,.5)' : 'rgba(96,97,100,.5)') : q < .4 ? 'rgba(178,146,104,.62)' : q < .75 ? 'rgba(134,104,70,.62)' : 'rgba(146,142,132,.6)'); E(k, x - s * .22, yy - s * .1, s * .42, s * .14, 'rgba(255,240,212,.32)'); }
          else { k.fillStyle = q < .55 ? (beach ? 'rgba(96,70,38,.26)' : 'rgba(34,18,8,.27)') : beach ? 'rgba(255,248,226,.36)' : 'rgba(255,228,184,.2)'; k.fillRect(x, yy, s * 1.7, s * .8); } }); }
      if (wet && !beach) for (let i = 0; i < 40; i++) { const o = (i * 31 % n) * 5, x = X(G1[o]), y = G1[o + 1] * 768, w = 9 + G1[o + 2] * 20; k.strokeStyle = 'rgba(186,206,216,.1)'; k.lineWidth = 1.3; k.beginPath(); k.moveTo(x - w, y); k.quadraticCurveTo(x, y - 2, x + w, y); k.stroke(); }      // a wet sheen in thin threads
      k.restore(); });
    return T;
  };
}
