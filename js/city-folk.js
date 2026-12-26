/* The people of the city: how they are drawn, how they walk, and what they do when you tap them. No page code.
   js/city-view.js asks step() to move everybody and draw() to paint one of them. Positions are steps on the slanted grid, t is in seconds. */
const CityFolk = (() => {
const K = CityKit, P = CityPlan, { DARK, mix, lit, noise } = K, rnd = Math.random, of = l => l[Math.floor(rnd() * l.length)];
const SKIN = ['#f3c6a5', '#f3c6a5', '#e3ab84', '#c98e66', '#9a6444'], UMB = ['#c2403c', '#3f74b8', '#f0b445', '#4f8f86', '#7f67a8'], WOOL = ['#c2403c', '#3f74b8', '#f0b445', '#4f8f5a', '#fff8ea'];

/* ---------- What they do when you tap them: how long it takes and how the body moves. u runs from 0 to 1, t in seconds. l and r are the hands ---------- */
const up = u => Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
const MOVES = {
  wave: [1500, (p, t) => { p.r = [12 + 3.5 * Math.sin(t * 13), -47]; }],
  jump: [1700, (p, t) => { p.hop = p.sit ? 0 : 15 * Math.abs(Math.sin(t * 5.5)); p.l = [-12 - 2 * Math.sin(t * 14), -46]; p.r = [12 + 2 * Math.sin(t * 14), -47]; }],
  kiss: [2100, (p, t, u) => { p.r = u < .38 ? [3, -38] : [6 + 9 * up((u - .3) / .9), -36]; p.lean = 3 * up(u); p.heart = u > .38 ? (u - .38) / .62 : 0; }],
  hat: [1500, (p, t, u) => { const k = up(u); p.r = [8 + 3 * k, -46 - 11 * k]; p.hat = 13 * k; p.lean = 4 * k; }],
  bow: [1500, (p, t, u) => { const k = up(u); p.lean = 14 * k; p.r = [3, -24]; p.l = [-9 - 3 * k, -20 - 3 * k]; p.head = [2 * k, 5 * k]; }],
  dance: [2700, (p, t) => { const k = Math.sin(t * 7.5); p.lean = 5 * k; p.hop = p.sit ? 0 : 4 * Math.abs(k); p.l = [-12, -30 + 14 * k]; p.r = [12, -30 - 14 * k]; p.note = (t * .8) % 1; }],
  laugh: [1700, (p, t) => { const k = Math.sin(t * 17); p.hop = p.sit ? 0 : 1.6 * Math.abs(k); p.head = [0, 1.6 * k]; p.l = [-4, -22]; p.r = [5, -22]; }],
  start: [1300, (p, t, u) => { p.hop = p.sit ? 0 : 17 * up(u * 3); p.l = [-13, -36]; p.r = [13, -36]; p.mark = u < .8 ? 1 : 0; }],
  photo: [2000, (p, t, u) => { p.l = [-4.5, -41]; p.r = [5, -41]; p.camera = 1; p.flash = u > .5 && u < .62 ? 1 : 0; }],
  shy: [1700, (p, t, u) => { p.l = [-3, -40]; p.r = [3.5, -40]; p.lean = -3 * up(u); p.blush = 1; }],
  shrug: [1400, (p, t, u) => { const k = up(u); p.l = [-12, -24 - 7 * k]; p.r = [12, -24 - 7 * k]; p.head = [1.5 * k, 1.5 * k]; }],
  cheer: [2400, (p, t) => { p.hop = p.sit ? 0 : 11 * Math.abs(Math.sin(t * 6.4)); p.l = [-11, -48]; p.r = [11, -48]; }],
};
/* Everybody has their own way: three things one after the other */
const STYLE = [['wave', 'jump', 'kiss'], ['laugh', 'dance', 'jump'], ['shy', 'wave', 'kiss'], ['photo', 'wave', 'jump'], ['start', 'laugh', 'wave'], ['shrug', 'bow', 'dance'], ['kiss', 'shy', 'laugh']], HATTED = [['hat', 'bow', 'wave'], ['hat', 'laugh', 'dance']];

/* ---------- Somebody ---------- */
let ids = 0;
function make(o, x, y, more = {}) {
  const n = ++ids, seed = noise(n * 3.7 + (o.coat || '').length), k = i => noise(n * 1.31 + i * 7.7);
  return { id: n, o, x, y, s: o.s || 1, beast: o.beast || '', sit: !!o.sit, tool: o.tool || '', calls: !!o.wave, skin: SKIN[Math.floor(k(1) * SKIN.length)], umb: UMB[Math.floor(k(2) * 5)], brings: k(3) < .72, wool: k(4) < .45 && !o.hat ? WOOL[Math.floor(k(5) * 5)] : '', moves: o.hat ? HATTED[n % 2] : STYLE[Math.floor(k(6) * STYLE.length)], v: .75 + .45 * k(7), pts: [], fade: 1, until: k(8) * 7, taps: 0, tapped: -99, act: null, chat: 0, walks: false, phase: seed * 6, ...more };
}
/* What a tap sets off. Gives back the line to say, or '' */
function tap(a, t) {
  if (t - a.tapped > 9) a.taps = 0; a.tapped = t; const n = a.taps++; if (a.beast) { a.act = { name: 'start', t0: t }; return of(CITY_HELLO[a.beast] || ['']); }
  const name = a.moves[n % 3]; a.act = { name, t0: t }; return n >= 3 ? CITY_HELLO.again[(n - 3) % CITY_HELLO.again.length] : name === 'laugh' ? CITY_HELLO.laugh[0] : name === 'start' ? CITY_HELLO.start[0] : n === 0 && rnd() < .55 ? of(CITY_HELLO.hello) : '';
}
const cheer = (a, t) => { if (!a.beast) a.act = { name: 'cheer', t0: t + rnd() * .3 }; };

/* ---------- Walking ---------- */
/* Which streets meet where, worked out once: at every point of a way, the ways that start there */
let turns = null;
function crossings() {
  turns = new Map(P.ways.map(w => [w, new Map()])); const put = (w, i, x) => (turns.get(w).get(i) || turns.get(w).set(i, []).get(i)).push(x);
  for (const b of P.ways) for (const end of [0, b.line.length - 1]) for (const a of P.ways) { if (a === b) continue; const [d, i] = P.near(a.line, ...b.line[end]); if (d > 4.5) continue; put(a, i, { w: b, i: end, d: end ? -1 : 1 }); put(b, end, { w: a, i, d: 0 }); }
}
const allowed = (w, open) => !['wald', 'tal', 'bach', 'schloss'].includes(w.id) || open.forest, zoned = (w, open) => allowed(w, open) && (!['allee', 'spree'].includes(w.id) || open.gov) && (!['werft', 'mole'].includes(w.id) || open.island);
/* Cars and bikes keep to the right, so far that two cars pass without touching. A car is as large as its picture times CAR.scale. In a bend it swings its nose and tail over the middle, so there the lanes are further apart (i: the place on the line) */
const CAR = { scale: .9, w: 1.41, len: 3 }, bend = (L, i) => { const a = L[Math.max(0, i - 3)], b = L[i], c = L[Math.min(L.length - 1, i + 3)], t = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]); return Math.abs(Math.atan2(Math.sin(t), Math.cos(t))); };
const beside = (a, w, i) => a.bike ? w.w * .36 : w.tram ? w.w * .34 : .82 + (i > 2 && i < w.line.length - 3 ? Math.min(.3, bend(w.line, i) * .34) : 0);
/* The next point of somebody on the street: along it, and at a crossing sometimes into another one */
function onward(a, open) {
  if (!turns) crossings(); const r = a.road; let i = r.i + r.d; const L = a.car && r.w.stop ? r.w.line.findIndex(p => p[0] > r.w.stop) : r.w.line.length, l = (turns.get(r.w).get(r.i) || []).filter(x => zoned(x.w, open) && (!a.car || x.w.kind === 'road' && !['allee', 'spree'].includes(x.w.id))), end = i < 0 || i >= L;
  if (l.length && (end || rnd() < .4) && a.was !== r.w.id + r.i) { const x = of(l); a.was = x.w.id + x.i; const d = x.d || (x.i < 4 ? 1 : x.i > x.w.line.length - 5 ? -1 : rnd() < .5 ? 1 : -1); a.road = { w: x.w, i: x.i, d }; i = x.i + d; if (i < 0 || i >= x.w.line.length) { a.road.d = -d; i = x.i - d; } } else if (end) { r.d = -r.d; i = r.i + r.d; }
  const q = a.road, w = q.w, p = w.line[i], o = w.line[i - q.d] || p, T = Math.hypot(p[0] - o[0], p[1] - o[1]) || 1, side = a.car ? beside(a, w, i) : (w.kind === 'road' ? w.w / 2 + .75 : (w.w / 2 - .5) * a.lane); q.i = i; // right-hand traffic: the side is counted from the way you go
  return [p[0] - (p[1] - o[1]) / T * side, p[1] + (p[0] - o[0]) / T * side];
}
/* Inside a place people walk where nothing stands: beside the building and around the tables */
function stroll(a, door) {
  const y = a.yard; if (!y) return null;
  for (let k = 0; k < (door ? 1 : 9); k++) {
    const u = door ? door[0] : 1 + rnd() * 12, v = door ? door[1] + .7 : 1 + rnd() * 12.2, hit = (p, q) => p > y.box[0] - .5 && p < y.box[2] + .5 && q > y.box[1] - .5 && q < y.box[3] + .6 || !y.round && q < y.box[3] || y.things.some(([m, n]) => Math.hypot(m - p, n - q) < 1.15); if (hit(u, v)) continue;
    const n = Math.ceil(Math.hypot(u - a.lx, v - a.ly) / .4); let ok = n > 2; for (let i = 3; i < n && ok; i++) if (hit(a.lx + (u - a.lx) * i / n, a.ly + (v - a.ly) * i / n)) ok = false; if (ok) return [u, v];
  }
  return null;
}
/* Moves somebody by dt seconds */
function step(a, dt, t, open = {}) {
  if (a.act && t > a.act.t0 + MOVES[a.act.name][0] / 1000) a.act = null; a.walks = false; if (a.act && t >= a.act.t0 || a.chat > t) return;
  if (a.road) { if (t < a.until) return; if (!a.pts.length) { a.pts.push(onward(a, open)); if (!a.car && rnd() < .012) { a.until = t + 2 + rnd() * 4; return; } } }
  else if (a.going) { a.fade = Math.max(0, Math.min(1, a.fade + a.going * dt / .38)); if (a.fade > 0 && a.fade < 1) return; a.gone = a.going < 0; a.going = 0; a.until = t + (a.gone ? 3 + rnd() * 9 : .1); return; } // in the doorway
  else if (!a.pts.length) { if (t < a.until || a.sit || a.calls || a.tool) return; if (a.gone) { a.gone = false; a.going = 1; return; } const door = !a.beast && a.yard?.door && rnd() < .22 && a.yard.door, to = rnd() < .75 && stroll(a, door); a.until = t + 3 + rnd() * 8; if (!to) return; a.pts.push(a.yard.out(...to)); [a.lx, a.ly] = to; if (door) a.pts.push(a.yard.out(...door)); a.enters = !!door; }
  const [x, y] = a.pts[0], d = Math.hypot(x - a.x, y - a.y), go = a.v * dt * (a.car ? 1 : 1.15); a.walks = true; a.dir = [x - a.x, y - a.y]; a.phase += go * 5.4; if (d <= go) { a.x = x; a.y = y; a.pts.shift(); if (!a.road && !a.pts.length) { a.until = t + 3 + rnd() * 9; if (a.enters) { a.going = -1; a.enters = false; } } } else { a.x += (x - a.x) / d * go; a.y += (y - a.y) / d * go; }
}

/* Cars and bikes gather speed, slow down in bends and behind others (clear: nobody is in the way), and turn their nose no faster than a car can. At the end of a street they turn round in a half circle */
const round = a => Math.atan2(Math.sin(a), Math.cos(a));
function ahead(a, open) {
  const was = a.road, d = was.d, from = a.pts.at(-1) || [a.x, a.y], p = onward(a, open), r = a.road; if (r.w === was.w && r.d === d) return [p]; const L = was.w.line;
  if (r.w === was.w) { const e = L[r.i - r.d] || L[r.i], q = L[r.i], T = Math.hypot(e[0] - q[0], e[1] - q[1]) || 1, u = [(e[0] - q[0]) / T, (e[1] - q[1]) / T], s = beside(a, r.w); return [0, 1, 2, 3, 4, 5, 6].map(k => { const g = Math.PI * k / 6, c = s * Math.cos(g), f = s * 1.25 * Math.sin(g); return [e[0] - u[1] * c + u[0] * f, e[1] + u[0] * c + u[1] * f]; }).concat([p]); }
  const g = a.pts.length > 1 ? Math.atan2(from[1] - a.pts.at(-2)[1], from[0] - a.pts.at(-2)[0]) : a.face ?? 0, l = r.w.line, i = r.i, j = Math.max(0, Math.min(l.length - 1, i + r.d)), h = Math.atan2(l[j][1] - l[i][1], l[j][0] - l[i][0]), D = Math.sin(h - g), v = Math.hypot(p[0] - from[0], p[1] - from[1]); if (Math.abs(D) < .3) return [p]; // into another street: along a curve that starts the way it was going and ends the way it goes on
  const k = ((p[0] - from[0]) * Math.sin(h) - (p[1] - from[1]) * Math.cos(h)) / D, m = ((p[0] - from[0]) * Math.sin(g) - (p[1] - from[1]) * Math.cos(g)) / D; if (k < 0 || m > 0 || k > v * 2 || m < -v * 2) return [p]; const c = [from[0] + Math.cos(g) * k, from[1] + Math.sin(g) * k]; return [1, 2, 3, 4, 5, 6].map(n => { const t = n / 6, u = 1 - t; return [0, 1].map(z => u * u * from[z] + 2 * u * t * c[z] + t * t * p[z]); });
}
function drive(a, dt, open = {}, clear = true) {
  while (a.pts.length < 3) a.pts.push(...ahead(a, open)); const to = () => Math.atan2(a.pts[0][1] - a.y, a.pts[0][0] - a.x); a.face ??= to(); a.go ??= a.v; const turn = round(to() - a.face), goal = clear ? a.v * (1 - .62 * Math.min(1, Math.abs(turn) / .9)) : 0; a.go += Math.max(-7 * dt, Math.min(2.4 * dt, goal - a.go)); if (a.go < .02 && !clear) { a.go = 0; return; }
  let left = a.go * dt; while (left > 0) { const [x, y] = a.pts[0], d = Math.hypot(x - a.x, y - a.y); if (d > left) { a.x += (x - a.x) / d * left; a.y += (y - a.y) / d * left; break; } a.x = x; a.y = y; left -= d; a.pts.shift(); if (a.pts.length < 2) a.pts.push(...ahead(a, open)); }
  const most = (.6 + a.go * 1.5) * dt, by = turn * Math.min(1, dt * 8); a.turn = turn; a.face = round(a.face + Math.max(-most, Math.min(most, by))); a.dir = [Math.cos(a.face), Math.sin(a.face)];
}

/* ---------- Drawing. The feet are at 0, 0 ---------- */
function tint(a) {
  const key = K.T + K.Q; if (a.key === key) return a.c; a.key = key; const c = a.o.coat || '#c94f4f', L = (x, k = 'l') => x ? lit(x, k) : '';
  return a.c = { l: L(c), r: L(c, 'r'), arm: L(mix(c, DARK, .12)), skin: L(a.skin), hair: L(a.o.hair || '#4a2f3a'), leg: L('#3a2b4a'), apron: L('#fff8ea'), scarf: L(a.o.scarf || '#f0b445', 't'), hat: L(a.o.hat), wool: L(a.wool), pom: L('#fff8ea', 't'), umb: L(a.umb), umb2: L(a.umb, 'r'), wood: L('#8a4a2c'), red: L('#c2403c'), red2: L('#c2403c', 'r'), dark: L(DARK) };
}
const line = (g, c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); };
const dot = (g, c, x, y, r) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const blob = (g, c, fn) => { g.fillStyle = c; g.beginPath(); fn(); g.closePath(); g.fill(); };
const heart = (g, x, y, s) => blob(g, '#ef4f6b', () => { g.moveTo(x, y + 5 * s); g.bezierCurveTo(x - 9 * s, y - 1 * s, x - 5 * s, y - 8 * s, x, y - 3 * s); g.bezierCurveTo(x + 5 * s, y - 8 * s, x + 9 * s, y - 1 * s, x, y + 5 * s); });
function pose(a, t, calm) {
  const p = { hop: 0, lean: 0, l: [-9, -19], r: [9, -19], head: [0, 0], hat: 0, sit: a.sit };
  if (a.act && t >= a.act.t0) { const [ms, fn] = MOVES[a.act.name], s = t - a.act.t0; fn(p, calm ? .25 : s, calm ? .5 : s * 1000 / ms); return p; }
  if (a.calls) { p.r = [12 + 3 * Math.sin(t * 7), -46]; p.call = 1; return p; }
  if (a.tool === 'violin') { p.l = [-13, -28]; p.r = [6 + 4 * Math.sin(t * 5), -27]; return p; } if (a.tool === 'accordion') { const k = 2 * Math.sin(t * 3); p.l = [-10 - k, -24]; p.r = [10 + k, -24]; p.wide = k; return p; }
  if (a.walks) { const s = Math.sin(a.phase); p.step = s; p.hop = Math.abs(Math.cos(a.phase)) * 1.1; p.l = [-8.5 + 2.5 * s, -18]; p.r = [8.5 + 2.5 * s, -18]; return p; }
  if (a.chat > t && a.speaks > t) { p.r = [11 + 1.5 * Math.sin(t * 5), -25 + 3.5 * Math.sin(t * 6.5)]; p.head = [0, .6 * Math.sin(t * 9)]; return p; }
  const k = Math.sin(t * 1.3 + a.phase); p.head = [0, .35 * k]; if (a.sit && Math.sin(t * .5 + a.phase) > .82) p.r = [5, -35]; return p; // now and then a sip
}
/* The poses of a flip book: 0 to 15 are one step, then standing, sitting and sitting with a sip. -1: this one has to be painted fresh */
const STEP = 16, FRAMES = STEP + 3, sips = (a, t) => Math.sin(t * .5 + a.phase) > .82;
function frame(a, t) { if (a.beast || a.act || a.calls || a.tool || a.chat > t && a.speaks > t) return -1; return a.walks ? Math.floor(((a.phase / 2 / Math.PI) % 1 + 1) % 1 * STEP) : a.sit ? (sips(a, t) ? STEP + 2 : STEP + 1) : STEP; }
const posed = (a, n) => ({ ...a, walks: n < STEP, phase: n < STEP ? (n + .5) / STEP * 2 * Math.PI : a.phase, act: null, chat: 0 }), moment = (a, n) => ((n === STEP + 2 ? .5 : -.5) * Math.PI - a.phase) / .5 + 0;
/* o: { t, rain, calm } */
function draw(g, a, o) {
  if (a.beast) return beast(g, a, o); const C = tint(a), p = pose(a, o.t, o.calm), S = p.step || 0; g.save(); g.scale(a.s, a.s); g.lineCap = g.lineJoin = 'round';
  if (!p.sit) { g.globalAlpha = .18 - p.hop * .005; g.fillStyle = DARK; g.beginPath(); g.ellipse(5, 0, 11, 4, 0, 0, 7); g.fill(); g.globalAlpha = 1; } g.translate(0, -p.hop);
  if (p.sit) line(g, C.leg, 4, -2, -13, 8, -10, 9, -1); else { line(g, C.leg, 4, -3, -15, -3.5 + 3.6 * S, -2 - Math.max(0, -S) * 1.6); line(g, C.leg, 4, 3, -15, 3.5 - 3.6 * S, -2 - Math.max(0, S) * 1.6); }
  if (p.lean) { const k = p.lean / 25; g.transform(1, 0, -k, 1, -12 * k, 0); }
  blob(g, C.l, () => { g.moveTo(-8, -12); g.bezierCurveTo(-7, -24, -6.5, -35, 0, -35); g.bezierCurveTo(6.5, -35, 7, -24, 8, -12); g.quadraticCurveTo(0, -9, -8, -12); }); blob(g, C.r, () => { g.moveTo(1, -35); g.bezierCurveTo(6.5, -34, 7, -24, 8, -12); g.lineTo(3, -10.5); });
  if (a.o.apron) blob(g, C.apron, () => { g.moveTo(-5, -29); g.lineTo(3, -29); g.lineTo(5.5, -12); g.quadraticCurveTo(-1.5, -10, -7.5, -12); });
  if (a.tool === 'violin') { line(g, C.wood, 5, -12, -29, -1, -33); line(g, C.apron, 1.4, p.r[0] - 16, -40, p.r[0] - 1, -24); }
  if (a.tool === 'accordion') { const k = p.wide || 0; g.fillStyle = C.red; g.fillRect(-9 - k, -31, 6 + k * .5, 14); g.fillStyle = C.red2; g.fillRect(3 + k * .5, -31, 6 + k * .5, 14); g.fillStyle = C.apron; g.fillRect(-3 - k * .5, -30, 6 + k, 12); }
  const wet = o.rain && a.brings && !p.sit && !a.act && !a.tool && !a.calls, r = wet ? [7, -30] : p.r, late = p.camera || p.blush; // hands before the face are painted last
  const hands = () => { line(g, C.arm, 4.2, -5.5, -31, ...p.l); dot(g, C.skin, ...p.l, 2.5); line(g, C.arm, 4.2, 5.5, -31, ...r); dot(g, C.skin, ...r, 2.6); }; if (!late) hands();
  if (K.Q === 'winter' && !a.o.apron) line(g, C.scarf, 4, -4.5, -34, 4.5, -34);
  g.save(); g.translate(...p.head); dot(g, C.skin, 0, -41, 6.2); blob(g, C.hair, () => { g.moveTo(-7, -39); g.bezierCurveTo(-8, -50, 8, -50, 7, -39); g.quadraticCurveTo(4, -44, -1, -44); g.quadraticCurveTo(-5, -43.5, -7, -39); }); if (a.o.bun) dot(g, C.hair, 2, -49, 3.6);
  if (C.hat) { g.translate(p.hat * .4, -p.hat); g.fillStyle = C.hat; g.beginPath(); g.ellipse(0, -45, 10, 3, 0, 0, 7); g.fill(); blob(g, C.hat, () => { g.moveTo(-6, -45); g.quadraticCurveTo(0, -60, 6, -45); }); }
  else if (K.Q === 'winter' && C.wool) { blob(g, C.wool, () => { g.moveTo(-7, -43); g.bezierCurveTo(-7, -53, 7, -53, 7, -43); g.quadraticCurveTo(0, -45.5, -7, -43); }); dot(g, C.pom, 0, -51.5, 2.5); }
  g.restore(); if (late) hands(); if (p.blush) { g.globalAlpha = .5; dot(g, '#ff8fa3', -7, -38, 2); dot(g, '#ff8fa3', 7.5, -38, 2); g.globalAlpha = 1; } if (p.camera) { g.fillStyle = C.dark; g.fillRect(-5.5, -45, 11, 7.5); dot(g, C.pom, 0, -41.3, 2.3); }
  if (wet) { line(g, C.wood, 1.8, 7, -28, 7, -64); blob(g, C.umb, () => { g.moveTo(-15, -56); g.quadraticCurveTo(7, -82, 29, -56); g.quadraticCurveTo(22, -60, 14.5, -56); g.quadraticCurveTo(7, -60, -.5, -56); g.quadraticCurveTo(-8, -60, -15, -56); }); blob(g, C.umb2, () => { g.moveTo(7, -69); g.quadraticCurveTo(22, -68, 29, -56); g.quadraticCurveTo(22, -60, 14.5, -56); g.quadraticCurveTo(12, -63, 7, -69); }); }
  g.restore(); g.save(); g.scale(a.s, a.s);
  if (p.heart) { const v = p.heart; g.globalAlpha = Math.min(1, 3 * (1 - v)); heart(g, 17 + 5 * Math.sin(v * 8), -40 - 34 * v, .75 + .6 * v); if (v > .25) heart(g, 25 - 4 * Math.sin(v * 9), -34 - 26 * (v - .25), .5); }
  if (p.note !== undefined) { g.globalAlpha = Math.sin(Math.PI * p.note); g.fillStyle = K.T === 'night' ? '#ffe9b8' : '#3b2a35'; g.font = '700 16px Vollkorn, Georgia, serif'; g.fillText('♪', 13, -48 - 18 * p.note); }
  if (p.mark || p.call) { g.globalAlpha = 1; g.strokeStyle = p.call ? '#ffe39a' : '#f2543d'; g.lineWidth = 2.6; g.lineCap = 'round'; for (const k of [-1, 0, 1]) { const u = -Math.PI / 2 + k * .5, z = p.call ? [p.r[0], p.r[1], 6, 11] : [0, -42 - p.hop, 15, 21]; g.beginPath(); g.moveTo(z[0] + Math.cos(u) * z[2], z[1] + Math.sin(u) * z[2]); g.lineTo(z[0] + Math.cos(u) * z[3], z[1] + Math.sin(u) * z[3]); g.stroke(); } }
  if (p.flash) { g.globalAlpha = .9; blob(g, '#ffffff', () => { for (let i = 0; i < 16; i++) { const u = i * Math.PI / 8, q = i % 2 ? 6 : 17; g.lineTo(q * Math.cos(u), -41 + q * Math.sin(u)); } }); }
  g.restore(); g.globalAlpha = 1;
}
/* Dogs, sheep and ducks */
function beast(g, a, o) {
  const s = a.act && o.t >= a.act.t0 ? o.t - a.act.t0 : -1, hop = o.calm ? 0 : s >= 0 ? 9 * Math.abs(Math.sin(s * 7)) : a.walks ? 1.5 * Math.abs(Math.sin(a.phase)) : 0, wag = o.calm ? 0 : Math.sin(o.t * (s >= 0 ? 24 : 7)) * (s >= 0 ? 4 : 1.5), key = K.T + K.Q, flip = a.dir && a.dir[0] - a.dir[1] > 0 ? -1 : 1;
  if (a.key !== key) { a.key = key; const w = a.beast === 'dog' ? a.o.coat || '#8a5a3c' : a.beast === 'duck' ? '#f7efe2' : '#fbf4ea'; a.c = { b: lit(w), d: lit(mix(w, DARK, .22)), e: lit(mix(w, DARK, .4)), k: lit('#f0a13a'), h: lit(a.o.head || '#2f7a5a'), dark: lit(DARK) }; }
  const C = a.c; g.save(); g.lineCap = g.lineJoin = 'round'; if (a.beast !== 'duck') { g.globalAlpha = .16; g.fillStyle = DARK; g.beginPath(); g.ellipse(3, 0, 12, 4, 0, 0, 7); g.fill(); g.globalAlpha = 1; } g.translate(0, -hop); g.scale(flip, 1);
  if (a.beast === 'dog') { const k = a.walks ? 2 * Math.sin(a.phase * 1.5) : 0; for (const [d, q] of [[-7, k], [-3, -k], [4, k], [8, -k]]) line(g, C.d, 3, d, -9, d + q, -1); blob(g, C.b, () => { g.moveTo(-10, -8); g.quadraticCurveTo(-11, -17, -2, -17); g.lineTo(5, -17); g.quadraticCurveTo(11, -17, 11, -8); g.quadraticCurveTo(1, -4.5, -10, -8); }); dot(g, C.b, -11, -17, 5.5); blob(g, C.e, () => { g.moveTo(-14, -21); g.lineTo(-17, -13); g.lineTo(-13, -15); }); g.fillStyle = C.b; g.beginPath(); g.ellipse(-16, -15, 3.5, 2.5, 0, 0, 7); g.fill(); dot(g, C.dark, -19, -16, 1.3); g.strokeStyle = C.b; g.lineWidth = 3; g.beginPath(); g.moveTo(11, -14); g.quadraticCurveTo(17, -16 - Math.abs(wag), 16 + wag, -24); g.stroke(); }
  else if (a.beast === 'duck') { g.globalAlpha = .25; g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(1, 0, 13, 3.5, 0, 0, 7); g.fill(); g.globalAlpha = 1; blob(g, C.b, () => { g.moveTo(-9, -4); g.quadraticCurveTo(-7, 2, 4, 1); g.quadraticCurveTo(10, 0, 12, -7); g.quadraticCurveTo(5, -5, 2, -7); g.quadraticCurveTo(-6, -9, -9, -4); }); dot(g, C.h, -7, -10, 4.2); line(g, C.k, 2.6, -10.5, -9.5, -14, -9); }
  g.restore();
}
return { make, tap, cheer, step, drive, CAR, draw, frame, posed, moment, FRAMES, MOVES, STYLE, get turns() { if (!turns) crossings(); return turns; } };
})();
