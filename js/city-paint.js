/* The painter of the city: turns an order ("the café, this built, at night, this large") into one or more small pictures, cut to their true outline.
   It knows nothing of the page. js/city-worker.js runs it on a thread of its own, so painting never holds up a frame; where that is not possible js/city-gl.js calls it on the page.
   A picture is { cv, l, t, w, h }: the canvas, and where it lies and how large it is in points of the map, counted from the point the thing hangs on. */
const CityPaint = (() => {
const K = CityKit, P = CityPlan, G = CityGround, R = CityRides, F = CityFolk, { CX, CY, PLOT, noise } = K, HALF = PLOT * CY;
const TILE = 510, RIM = 1, MOST = 2040; // the ground is painted in squares of TILE pixels with a rim of one, so two of them meet without a seam. MOST: no picture is larger
const sheet = (w, h) => { const cv = K.canvas(w, h); return { cv, g: cv.getContext('2d', { willReadFrequently: true }) }; };

/* ---------- What stands in the city. A thing of its own is a cell; things that look alike share their name and so their picture ---------- */
const FAR = { place: [460, 700, 245], house: [290, 360, 150], tree: [85, 190, 30], lamp: [66, 134, 34], wall: [126, 240, 60], bit: [126, 90, 80], span: [430, 270, 270], post: [190, 100, 30], gate: [420, 330, 240], deco: [270, 340, 140] }; // how much room to the side, above and below a picture may need
let all = null, cells = [], rooted = [];
function plan() {
  if (all) return all; all = P.items; all.forEach((c, i) => {
    c.at = i; c.far = FAR[c.kind]; if (c.place) c.spot = P.turned(c);
    c.name = c.place ? c.place.id : c.kind === 'tree' ? 'tree' + [+c.fir, c.size, c.seed] : c.kind === 'lamp' ? 'lamp' : c.kind === 'wall' ? 'wall' + [+c.tower, c.turn, +c.mirror, c.seed] : c.kind === 'bit' ? c.what + [c.seed, c.turn, c.to] : c.kind === 'post' || c.kind === 'gate' ? c.kind + c.id + (c.part || '') : c.kind === 'deco' ? c.what + c.seed : c.kind + c.seed;
  }); root(); return all;
}
/* Most trees stand where nobody ever walks behind them. Those belong to the ground and are painted into its squares, so a wood of a thousand trees costs nothing while you look around.
   A tree stays a thing of its own when a street, the river or anything else that is painted in front of the ground lies behind it */
function root() {
  const size = c => ({ tree: [49 * c.size, (c.seed === 6 ? 134 : 108) * c.size, 14 * c.size], lamp: [18, 102, 8], bush: [24, 24, 9], hay: [30, 27, 10] })[c.what || c.kind] || c.far, trodden = new Set(), S = 60; for (const l of [...P.ways.map(w => w.line), ...Object.values(P.rides).map(r => r.line)]) for (const p of l) { const [X, Y] = P.px(p); trodden.add(Math.floor(X / S) + ',' + Math.floor(Y / S)); }
  const free = c => { if (c.kind !== 'tree' && !['bush', 'hay'].includes(c.what)) return false; const [w, h] = size(c); for (let X = c.X - w - 60; X < c.X + w + 60 + S; X += S) for (let Y = c.Y - h - 30; Y < c.Y + 30 + S; Y += S) if (trodden.has(Math.floor(X / S) + ',' + Math.floor(Y / S))) return false; for (const a of [-1, 0, 1]) for (const b of [0, .4, .8, 1.2]) if (P.wet(...P.uv([(c.X + a * (w + 20)) / CX, (c.Y - b * h) / CY]))) return false; return true; };
  for (const c of all) c.root = free(c); const queue = all.filter(c => !c.root), may = all.filter(c => c.root);
  for (let n; n = queue.pop();) { const [w, h, d] = size(n); for (const c of may) { if (!c.root || c.at < n.at) continue; const [a, b, e] = size(c); if (Math.abs(c.X - n.X) < a + w && c.Y - b < n.Y + d && c.Y + e > n.Y - h) { c.root = false; queue.push(c); } } }
  rooted = all.filter(c => c.root); cells = all.filter(c => !c.root);
}

/* ---------- Cutting ---------- */
/* Paints commands on a canvas that is just large enough, with a clear rim of one pixel */
function cut(ops, z, more) {
  const b = ops.length ? K.room(ops) : null; if (!b) return null; z = Math.min(z, MOST / (b[2] - b[0]), MOST / (b[3] - b[1])); const { cv, g } = sheet(Math.ceil((b[2] - b[0]) * z) + 2, Math.ceil((b[3] - b[1]) * z) + 2);
  g.setTransform(z, 0, 0, z, 1 - b[0] * z, 1 - b[1] * z); K.paintOps(g, ops); return { cv, l: b[0] - 1 / z, t: b[1] - 1 / z, w: cv.width / z, h: cv.height / z, ...more };
}
/* The same for something painted by hand: x, y, w, h say how much room it takes. frames: a flip book, its pages side by side */
function draw(z, x, y, w, h, fn, frames = 1, cols = frames) {
  z = Math.min(z, MOST / w, MOST / h); const fw = Math.ceil(w * z) + 2, fh = Math.ceil(h * z) + 2; cols = Math.min(cols, Math.floor(MOST / fw)) || 1; const { cv, g } = sheet(fw * Math.min(cols, frames), fh * Math.ceil(frames / cols));
  for (let i = 0; i < frames; i++) { g.save(); g.setTransform(z, 0, 0, z, (i % cols) * fw + 1 - x * z, Math.floor(i / cols) * fh + 1 - y * z); fn(g, i, z); g.restore(); }
  return { cv, l: x - 1 / z, t: y - 1 / z, w: fw / z, h: fh / z, fw, fh, cols };
}

/* ---------- The orders ---------- */
const prints = new Map(); let printed = '';
const JOBS = {
  /* One square of the ground, with the trees that are rooted in it */
  tile({ i, j, z, light, season, town }) {
    const { cv, g } = sheet(TILE + 2 * RIM, TILE + 2 * RIM), s = TILE / z, x0 = i * s, y0 = j * s, e = RIM / z, to = (a, b) => g.setTransform(z, 0, 0, z, RIM + (a - x0) * z, RIM + (b - y0) * z), hills = P.WORLD.hills, now = P.grown(town || ''); plan(); K.start(light, season); to(0, 0); g.save(); // the ground ends at the hills, but the trees on it reach above
    if (y0 < hills + 40) { g.beginPath(); g.moveTo(x0 - 9, y0 + s + 9); for (let x = x0 - 9; x <= x0 + s + 20; x += 12) g.lineTo(x, hills + 12 * Math.sin(x / 210) + 7 * Math.sin(x / 83 + 2)); g.lineTo(x0 + s + 20, y0 + s + 9); g.closePath(); g.clip(); }
    G.paint(g, z, x0 - e, y0 - e, x0 + s + e, y0 + s + e, now); g.restore();
    const key = z + light + season; if (printed !== key) { prints.clear(); printed = key; }
    for (const c of rooted) {
      if (!now.on[c.no] || c.X + c.far[0] < x0 - e || c.X - c.far[0] > x0 + s + e || c.Y + c.far[2] < y0 - e || c.Y - c.far[1] > y0 + s + e) continue;
      if (c.kind !== 'tree') { to(c.X, c.Y - HALF); K.paintOps(g, G.thing(c, light, season).ops); continue; }
      let a = prints.get(c.name); if (!a) prints.set(c.name, a = cut(G.thing(c, light, season).ops, z)); // trees that look alike share one print
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(a.cv, Math.round(RIM + (c.X + a.l - x0) * z), Math.round(RIM + (c.Y - HALF + a.t - y0) * z));
    }
    return { bits: [{ cv, l: x0 - e, t: y0 - e, w: s + 2 * e, h: s + 2 * e }] };
  },
  /* Something that stands in the city. A place comes in layers: what lies at the back, then thing after thing towards you, so its people can walk in between */
  cell({ at, o, z, light, season }) {
    const c = plan()[at], r = c.place ? K.art(c.place, { ...o, light, season, turn: c.turn, mirror: c.mirror, map: 1 }) : c.kind === 'post' ? R.thing({ kind: 'post', left: c.left, name: o.name, shut: o.shut }, light, season) : c.kind === 'gate' ? R.thing({ kind: 'gate', id: c.id, part: c.part, mirror: c.mirror, step: o.step, last: o.last }, light, season) : c.kind === 'deco' ? R.thing(c, light, season) : G.thing({ ...c, ...o }, light, season), bits = [], parts = r.parts || [], add = (ops, more) => { const b = cut(ops, z, more); if (b) bits.push(b); };
    if (parts.length) { add(r.ops.slice(0, parts[0].from)); parts.forEach((p, i) => add(r.ops.slice(p.from, parts[i + 1]?.from ?? p.to), { part: i })); add(r.ops.slice(parts.at(-1).to), { part: parts.length }); } else add(r.ops);
    if (r.front.length) add(r.front, { front: 1 }); K.NAP = false; if (!c.place) return { bits, info: { live: r.live } };
    const own = new Set(parts.flatMap(p => p.live)); return { bits, info: { live: r.live.filter(m => !own.has(m)), parts: parts.map(p => ({ at: p.at, deep: p.deep, live: p.live })), folk: r.folk, doors: r.doors, hit: r.hit, open: r.open } };
  },
  /* What drives and swims */
  thing({ o, z, light, season }) { const r = o.kind === 'boat' ? G.thing(o, light, season) : R.thing(o, light, season); return { bits: [cut(r.ops, z), cut(r.front || [], z, { front: 1 })].filter(Boolean), info: { live: r.live } }; },
  /* Somebody as a flip book: the poses of F.frame() that are asked for */
  man({ a, frames, rain, z, light, season }) { K.start(light, season); const s = a.s, q = { ...a, phase: 0 }, [x, y, w, h] = rain && a.brings ? [-20, -86, 54, 94] : [-17, -63, 36, 70]; return { bits: [draw(z, x * s, y * s, w * s, h * s, (g, i) => F.draw(g, F.posed(q, frames[i]), { t: F.moment(q, frames[i]), rain, calm: false }), frames.length, 9)] }; },
  duck({ head, z, light, season }) { K.start(light, season); return { bits: [draw(z, -17, -17, 34, 22, g => F.draw(g, { beast: 'duck', o: { head }, s: 1, phase: 0 }, { t: 0, calm: true }))] }; },
  /* A round white dot of so many pixels. It becomes smoke, snow, stars, lines and the sun: the colour is added while it is drawn */
  dot({ r }) { const { cv, g } = sheet(2 * r + 4, 2 * r + 4); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(r + 2, r + 2, r, 0, 7); g.fill(); return { bits: [{ cv, l: -1 - 2 / r, t: -1 - 2 / r, w: 2 + 4 / r, h: 2 + 4 / r, r }] }; },
  ripple({ z, light, season }) { K.start(light, season); return { bits: [draw(z, -28, -7, 56, 10, g => { g.strokeStyle = K.lit(season === 'winter' ? '#e6f1f8' : '#c3e8ef', 't'); g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-26, 0); g.quadraticCurveTo(0, -7, 26, 0); g.stroke(); })] }; },
  sky({ light, wet }) { const c = K.SKY[light].map(x => wet ? K.mix(x, light === 'night' ? '#2a3050' : '#c3cbd9', .45) : x), { cv, g } = sheet(4, 512), s = g.createLinearGradient(0, 1, 0, 511); s.addColorStop(0, c[0]); s.addColorStop(.58, c[1]); s.addColorStop(1, c[2]); g.fillStyle = s; g.fillRect(0, 0, 4, 512); return { bits: [{ cv, l: 0, t: 0, w: 1, h: 1 }] }; },
  glow({ light }) { const { cv, g } = sheet(260, 260), s = g.createRadialGradient(130, 130, 128 * .6 / 3.4, 130, 130, 128); s.addColorStop(0, light === 'night' ? '#cdd8ff66' : light === 'day' ? '#fff6d0aa' : '#ffcf9caa'); s.addColorStop(1, '#ffffff00'); g.fillStyle = s; g.fillRect(0, 0, 260, 260); return { bits: [{ cv, l: -3.45, t: -3.45, w: 6.9, h: 6.9 }] }; },
  moon() { return { bits: [draw(150, -1, -1, 2, 2, g => { g.fillStyle = '#fdf3d3'; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.fillStyle = '#e9dcb4'; for (const [a, b, r] of [[-.3, -.2, .2], [.25, .3, .26], [.3, -.35, .13]]) { g.beginPath(); g.arc(a, b, r, 0, 7); g.fill(); } })] }; },
  /* Long flat clouds, as in the prints: in the sky, and as mist over a zone that is still shut */
  cloud({ light, wet, z }) { const tone = { morning: ['#ffffff', '#ffdccb'], day: ['#ffffff', '#d8eef8'], evening: ['#ffc7a8', '#c46f94'], night: ['#46508f', '#343c78'] }[light]; return { bits: [draw(z, -172, -62, 340, 82, g => strokes(g, [[0, 0, 230, 34, 1], [30, -24, 150, 34, 0], [-52, -10, 90, 26, 0], [70, -44, 62, 28, 0]], i => wet ? K.mix(tone[i], '#8f98ad', .35) : tone[i]))] }; },
  mist({ light, z }) { const tone = { morning: ['#ffd9cc', '#fff4ee'], day: ['#d9eaf4', '#ffffff'], evening: ['#e79a9a', '#ffd2b4'], night: ['#3a4380', '#525da0'] }[light]; return { bits: [draw(z, -168, -54, 364, 78, g => strokes(g, [[14, 9, 330, 26, 0], [0, 0, 300, 30, 1], [70, -20, 150, 28, 1], [-84, -13, 90, 22, 1], [52, -40, 60, 24, 1]], i => tone[i]))] }; },
  /* The name of a district, written across the ground */
  name({ text, light, z }) { const font = '900 132px Vollkorn, Georgia, serif', { g: m } = sheet(1, 1), space = g => { g.font = font; g.textAlign = 'center'; if ('letterSpacing' in g) g.letterSpacing = '6px'; }; space(m); const w = m.measureText(text).width / 2 + 14; return { bits: [draw(z, -w * .894, -w * .447 - 125, w * 1.788, w * .894 + 175, g => { g.transform(.894, .447, 0, 1, 0, 0); space(g); g.globalAlpha = .5; g.fillStyle = K.DARK; g.fillText(text, 5, 11); g.globalAlpha = 1; g.fillStyle = light === 'night' ? '#ffe39a' : '#fffaf0'; g.fillText(text, 0, 0); })] }; },
  /* What moves on a building and cannot be put together from dots and lines */
  flag({ c, s, z }) { return { bits: [draw(z, -2 * s, -4 * s, 35 * s, 27 * s, (g, i) => K.paintLive(g, [{ k: 'flag', x: 0, y: 0, s, c }], i / 16 * Math.PI / 2), 16)] }; },
  water({ m, z }) { return { bits: [draw(z, -m.r - 4, -m.h - 4, 2 * m.r + 8, m.h + m.d + m.r * .5 + 8, (g, i) => K.paintLive(g, [{ ...m, x: 0, y: 0 }], i / 24 / .9), 24, 6)] }; },
  note({ txt, s, c, z }) { return { bits: [draw(z, -s * .6, -s, 1.2 * s, 1.4 * s, g => { g.fillStyle = c; g.font = `700 ${s}px Vollkorn, Georgia, serif`; g.textAlign = 'center'; g.fillText(txt, 0, 0); })] }; },
  /* The mountains far away, and the three rows of hills in pieces of WIDE points */
  alp({ i, z, light, season }) {
    const { h, w } = ALPS[i], tone = toneOf(light, season), y = -h; return { bits: [draw(z, -w, y - 3, 2 * w, h + 63, g => { const f = (c, ...p) => { g.fillStyle = c; g.beginPath(); for (let k = 0; k < p.length; k += 2) g.lineTo(p[k], p[k + 1]); g.closePath(); g.fill(); };
      f(tone('#8d9ccb', .45), -w, 60, 0, y, w * .16, y + h * .45, w * .12, 60); f(tone('#6d7bb0', .4), 0, y, w, 60, w * .12, 60, w * .16, y + h * .45); f(tone('#ffffff', .12), 0, y, -w * .3, y + h * .26, -w * .17, y + h * .22, -w * .1, y + h * .34, w * .02, y + h * .24, w * .07, y + h * .3); f(tone('#c9d2ee', .15), 0, y, w * .3, y + h * .26, w * .2, y + h * .24, w * .12, y + h * .33, w * .07, y + h * .3); })] };
  },
  hill({ n, i, z, light, season }) {
    const tone = toneOf(light, season), x0 = i * WIDE, [base, amp] = HILLS[n], body = { spring: '#7fb07a', summer: '#5f9f6a', autumn: '#b98a4a', winter: '#dfe7f6' }[season], top = base - amp * 1.1 - (n === 2 ? 62 : 2), more = 3 / z; return { bits: [draw(z, -more, top, WIDE + 2 * more, -585 - top, g => {
      g.fillStyle = tone(K.mix(body, '#4f7fa0', [.5, .28, .05][n]), [.4, .22, .04][n]); g.beginPath(); g.moveTo(-9, -500); for (let x = -9; x <= WIDE + 9; x += 9) g.lineTo(x, ridge(n, x0 + x)); g.lineTo(WIDE + 9, -500); g.fill(); if (n < 2) return;
      g.fillStyle = tone(season === 'winter' ? '#6f8fa0' : '#2f6f5a', .1); for (let k = Math.floor((x0 - 60 + 8800) / 68) - 1; k * 68 - 8800 < x0 + WIDE + 60; k++) { if (noise(k * 3) >= .62) continue; const x = k * 68 - 8800 + noise(k) * 40, y = ridge(2, x) + 19, h = 34 + noise(k + 5) * 26; g.beginPath(); g.moveTo(x - x0 - 11, y); g.lineTo(x - x0, y - h); g.lineTo(x - x0 + 11, y); g.fill(); } })] };
  },
};
const WIDE = 900, HILLS = [[-700, 150, 1, .5], [-660, 110, 4, .72], [-625, 70, 7.5, .9]]; // height, how steep, shape, how much it moves along with the city
const ridge = (n, x) => { const [base, amp, s] = HILLS[n]; return base - amp * (.5 + .3 * Math.sin(x / 610 + s) + .2 * Math.sin(x / 233 + s * 3) + .06 * Math.sin(x / 71 + s)); };
const ALPS = [...Array(34)].map((_, i) => ({ x: -8200 + i * 500 + noise(i) * 260, h: 110 + noise(i + 40) * 170, w: 380 + noise(i + 80) * 200 }));
const toneOf = (light, season) => { K.start(light, season); return (c, t) => K.mix(K.lit(c, 's'), K.SKY[light][2], t); };
const strokes = (g, l, tone) => { g.lineCap = 'round'; for (const [x, y, w, h, i] of l) { g.strokeStyle = tone(i); g.lineWidth = h; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.stroke(); } };
const run = job => JOBS[job.k](job);
return { run, plan, TILE, WIDE, HILLS, ALPS, get cells() { plan(); return cells; }, get rooted() { plan(); return rooted; } };
})();
