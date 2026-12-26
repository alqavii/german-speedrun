/* The drawing kit of the city, without page code. A picture is a list of simple commands (areas, lines, circles, letters) that
   paintOps() puts on a canvas. Everything stands on one grid seen at an angle: x runs to the lower right, y to the lower left, z up.
   Every colour goes through lit(), so the time of day changes all walls, roofs and trees together. The buildings are in js/city-old.js and its sisters, one file for each part of the city. */
const CityKit = (() => {
const CX = 26, CY = 13, CZ = 27, PLOT = 14, DARK = '#1d1440';
const LIGHTS = ['morning', 'day', 'evening', 'night'], SEASONS = ['spring', 'summer', 'autumn', 'winter'];
/* l and r are the walls to the left and right, t is what faces up, s is everything without a side */
const LIGHT = {
  morning: { l: [1.05, .95, .88], r: [.74, .7, .86], t: [1.06, .98, .92], s: [1, .93, .92] },
  day: { l: [1.03, 1.01, .97], r: [.74, .77, .88], t: [1.06, 1.04, 1], s: [1, 1, .98] },
  evening: { l: [1.06, .84, .74], r: [.62, .52, .72], t: [.98, .8, .8], s: [.9, .74, .78] },
  night: { l: [.47, .47, .7], r: [.3, .31, .54], t: [.36, .42, .68], s: [.34, .39, .62] },
};
for (const k of LIGHTS) LIGHT[k].m = LIGHT[k].l.map((v, i) => v * .45 + LIGHT[k].r[i] * .55); // m: the front of a house that looks to the right, a softer shade so it stays friendly
const SKY = { morning: ['#7fb0dc', '#f7c9c4', '#ffe3b8'], day: ['#4fa3dc', '#a5d6ec', '#e6f5ee'], evening: ['#3b4a94', '#d0739a', '#ffb478'], night: ['#0f1540', '#26306e', '#51599c'] };

let AWAY = false; // nobody is in: by day the windows only mirror the sky. So a lit window by day says: here you can go in
let CLOSED = false; // shutters shut, early in the morning and late at night
const canvas = (w, h) => { if (typeof document === 'undefined') return new OffscreenCanvas(w, h); const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }; // the painter also works on a thread that has no page
let EVENT = '', MAP = null; // drawn for the city itself: people and dogs are not painted, they are handed over as figures that move (MAP.folk), and the things on the place are kept apart (MAP.parts), so somebody can walk between them
let T = 'day', Q = 'summer', NAP = false, SX = 0, SY = 0, ops = [], live = [], front = []; // light, season, dark windows, where the drawing starts, what is drawn, what moves, what is drawn after the people who walk over it
let TC = 1, TS = 0, MIR = false, SW = false, SEED = 1; // how far the building is turned, whether it is mirrored (then its front looks to the lower right), whether the light changes sides with it, and the shape of its yard
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
const lit = (c, k = 'l') => k === 'e' ? c : hex(rgb(c).map((v, i) => v * LIGHT[T][SW ? k === 'l' ? 'm' : k === 'r' ? 'l' : k : k][i])); // e is its own light: lamps, neon
const noise = s => { const v = Math.sin(s * 12.9898) * 43758.5453; return v - Math.floor(v); };
const snow = () => Q === 'winter', warm = () => T === 'evening' || T === 'night';
/* A building may be mirrored and turned a little around the middle of its plot, so it can follow its street */
const aim = (turn = 0, mirror = false) => { TC = Math.cos(turn * Math.PI / 180); TS = Math.sin(turn * Math.PI / 180); MIR = SW = !!mirror; };
const I = (x, y, z = 0) => { let u = x + SX - PLOT / 2, v = y + SY - PLOT / 2; if (MIR) [u, v] = [v, u]; const a = u * TC - v * TS, b = u * TS + v * TC; return [(a - b) * CX, (a + b + PLOT) * CY - z * CZ]; };
const at = (x, y, fn) => { const a = SX, b = SY; SX += x; SY += y; fn(); SX = a; SY = b; };

/* Whether you see a side from outside. The points as somebody in front of it sees them: lower left, lower right, upper right */
const sees = (a, b, c) => { const [p, q, r] = [a, b, c].map(v => I(...v)); return ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])) * (MIR ? -1 : 1) < -1; };

/* ---------- Commands ---------- */
const poly = (a, c, k = 'l', o = 1) => ops.push({ t: 'p', a, c: lit(c, k), o });
const dark = (a, o) => ops.push({ t: 'p', a, c: DARK, o });
const line = (a, c, w, k = 'l', o = 1) => ops.push({ t: 'l', a, c: lit(c, k), w, o });
const circ = (x, y, r, c, k = 's', o = 1) => ops.push({ t: 'c', x, y, r, c: lit(c, k), o });
const ell = (x, y, a, b, c, k = 't', o = 1) => ops.push({ t: 'e', x, y, a, b, c: lit(c, k), o });
const path = (d, c, k = 's', o = 1) => ops.push({ t: 'd', d, c: lit(c, k), o });
const stroke = (d, c, w, k = 's', o = 1) => ops.push({ t: 'd', d, c: lit(c, k), w, o });
const fade = (a, c0, c1, o = 1, side = 0) => ops.push({ t: 'g', a, c0, c1, o, side }); // an area that runs from one colour to another, downwards or sideways
const halo = (x, y, r, c = '#ffd77a', o = .6, sy = 1) => ops.push({ t: 'h', x, y, r, c, o, sy });
const f = n => Math.round(n * 10) / 10;
/* How much room some shapes take up: [left, top, right, bottom], or null when nothing is there */
function room(list) {
  let l = 1e9, t = 1e9, r = -1e9, b = -1e9; const see = (x, y, m = 0, n = m) => { l = Math.min(l, x - m); r = Math.max(r, x + m); t = Math.min(t, y - n); b = Math.max(b, y + n); }, NEED = { m: 2, l: 2, t: 2, h: 1, v: 1, q: 4, s: 4, c: 6, a: 7, z: 0 };
  for (const o of list) {
    const m = (o.w || 0) / 2 + 1; if (o.a?.forEach) o.a.forEach(p => see(p[0], p[1], m)); else if (o.t === 'e') see(o.x, o.y, o.a + 1, o.b + 1); else if (o.r) see(o.x, o.y, o.r + 1); else if (o.t === 't') see(o.x, o.y, (o.max || o.txt.length * o.s) / 2 + 4, o.s * 2);
    if (o.t !== 'd') continue; let x = 0, y = 0;
    for (const [, k, nums] of o.d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
      const c = k.toLowerCase(), v = (nums.match(/-?\d*\.?\d+/g) || []).map(Number), n = NEED[c], rel = k === c;
      for (let i = 0; n && i + n <= v.length; i += n) { const p = v.slice(i, i + n), X = rel ? x : 0, Y = rel ? y : 0; if (c === 'h') x = X + p[0]; else if (c === 'v') y = Y + p[0]; else { if (c === 'a') see(x, y, 2 * p[0] + m); else for (let j = 0; j < n - 2; j += 2) see(X + p[j], Y + p[j + 1], m); x = X + p[n - 2]; y = Y + p[n - 1]; } see(x, y, c === 't' ? m + 12 : m); }
    }
  }
  return l < r ? [l, t, r, b] : null;
}
function paintOps(ctx, list) {
  const pts = a => { ctx.beginPath(); a.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); }; let inside = 0;
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const o of list) {
    ctx.globalAlpha = o.o ?? 1;
    if (o.t === 'p') { pts(o.a); ctx.fillStyle = o.c; ctx.fill(); }
    else if (o.t === '(') { ctx.save(); pts(o.a); ctx.clip(); inside++; } else if (o.t === ')') { ctx.restore(); inside--; }
    else if (o.t === 'l') { pts(o.a); ctx.strokeStyle = o.c; ctx.lineWidth = o.w; ctx.stroke(); }
    else if (o.t === 'c') { ctx.beginPath(); ctx.arc(o.x, o.y, Math.max(0, o.r), 0, 7); ctx.fillStyle = o.c; ctx.fill(); }
    else if (o.t === 'e') { ctx.beginPath(); ctx.ellipse(o.x, o.y, o.a, o.b, 0, 0, 7); ctx.fillStyle = o.c; ctx.fill(); }
    else if (o.t === 'd') { const p = o.p ||= new Path2D(o.d); if (o.w) { ctx.strokeStyle = o.c; ctx.lineWidth = o.w; ctx.stroke(p); } else { ctx.fillStyle = o.c; ctx.fill(p); } }
    else if (o.t === 'g') {
      const xs = o.a.map(p => p[0]), ys = o.a.map(p => p[1]), g = o.side ? ctx.createLinearGradient(Math.min(...xs), 0, Math.max(...xs), 0) : ctx.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys));
      g.addColorStop(0, o.c0); g.addColorStop(1, o.c1); pts(o.a); ctx.fillStyle = g; ctx.fill();
    } else if (o.t === 'h') {
      ctx.save(); ctx.translate(o.x, o.y); ctx.scale(1, o.sy); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, o.r); g.addColorStop(0, o.c); g.addColorStop(1, o.c + '00');
      ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = o.o * .55; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, o.r, 0, 7); ctx.fill(); ctx.restore();
    } else if (o.t === 't') {
      ctx.save(); ctx.transform(o.m[0], o.m[1], 0, 1, o.x, o.y); ctx.font = `${o.b || 900} ${o.s}px Vollkorn, Georgia, serif`; ctx.textAlign = 'center'; ctx.fillStyle = o.c; if ('letterSpacing' in ctx) ctx.letterSpacing = (o.sp || 0) + 'px';
      const w = ctx.measureText(o.txt).width; if (o.max && w > o.max) ctx.scale(o.max / w, o.max / w); ctx.fillText(o.txt, 0, 0); ctx.restore();
    }
  }
  while (inside-- > 0) ctx.restore(); ctx.globalAlpha = 1;
}
/* Draws only inside an area */
const within = (a, fn) => { ops.push({ t: '(', a }); fn(); ops.push({ t: ')' }); };
/* What fn draws comes in front of the people on the place, for example the near side of a bridge */
const before = fn => { const o = ops; ops = front; fn(); ops = o; };

/* ---------- Walls ---------- */
const box = (x0, y0, x1, y1, z0, z1, c, top) => {
  poly([I(x0, y1, z0), I(x1, y1, z0), I(x1, y1, z1), I(x0, y1, z1)], c, 'l'); poly([I(x1, y1, z0), I(x1, y0, z0), I(x1, y0, z1), I(x1, y1, z1)], c, 'r');
  poly([I(x0, y0, z1), I(x1, y0, z1), I(x1, y1, z1), I(x0, y1, z1)], top || c, 't');
};
const snowTop = (x0, y0, x1, y1, z, d = .12) => { if (snow()) box(x0, y0, x1, y1, z, z + d, '#ffffff'); };
const shadow = (x0, y0, x1, y1, s) => dark(MIR ? [I(x1, y0), I(x1, y1), I(x0, y1), I(x0 - s * .35, y1 + s), I(x1 - s * .35, y1 + s), I(x1, y1)] : [I(x0, y1), I(x1, y1), I(x1, y0), I(x1 + s, y0 - s * .35), I(x1 + s, y1 - s * .35), I(x1, y1)], .16);
/* A wall as a sheet to draw on: u runs left to right as you see it, v up, o towards you */
const LW = (x0, y1) => ({ k: 'l', p: (u, v, o = 0) => I(x0 + u, y1 + o, v), at: (u, o) => [x0 + u + SX, y1 + o + SY] }), RW = (x1, y1) => ({ k: 'r', p: (u, v, o = 0) => I(x1 + o, y1 - u, v), at: (u, o) => [x1 + o + SX, y1 - u + SY] }); // at: where on the ground
const rect = (w, a, b, c, d, col, o = 0, k) => poly([w.p(a, c, o), w.p(b, c, o), w.p(b, d, o), w.p(a, d, o)], col, k || w.k);
const bump = (w, a, b, c, d, o, col) => { // something that stands out from the wall
  poly([w.p(a, d, 0), w.p(b, d, 0), w.p(b, d, o), w.p(a, d, o)], col, 't'); const e = w.k === 'l' ? b : a;
  poly([w.p(e, c, 0), w.p(e, d, 0), w.p(e, d, o), w.p(e, c, o)], col, w.k === 'l' ? 'r' : 'l'); rect(w, a, b, c, d, col, o);
};
const arch = (w, a, b, c, d, r, o = 0) => { const m = (a + b) / 2, h = (b - a) / 2, pts = [w.p(a, c, o), w.p(b, c, o)]; for (let i = 0; i <= 12; i++) { const t = Math.PI * i / 12; pts.push(w.p(m + h * Math.cos(t), d - r + r * Math.sin(t), o)); } return pts; };
/* Letters that belong to the wall. max is the width they may take, in grid steps */
const say = (w, u, v, txt, s, col, { o = 0, k, max = 0, sp = 0, b } = {}) => { const [x, y] = w.p(u, v, o), [p, q] = w.p(u + 1, v, o), g = (p < x ? -1 : 1) / 29.07; ops.push({ t: 't', m: [(p - x) * g, (q - y) * g], x, y, txt, s, c: k === 'e' ? col : lit(col, k || w.k), max: max * CX / .894, sp, b }); };
/* Plain letters that belong to no wall */
const write = (x, y, txt, s, col, max) => ops.push({ t: 't', m: [1, 0], x, y, txt, s, c: lit(col), b: 900, max });
const glass = (a, k = 'l') => { const n = T === 'day' ? .22 : 0; if (NAP) return poly(a, '#4a4468', k); if (AWAY && T !== 'evening' && T !== 'night') return fade(a, k === 'l' ? '#d5e2e6' : '#c3d3dc', k === 'l' ? '#a3b8c6' : '#93a9ba'); k === 'l' ? fade(a, mix('#fff0b0', '#ffffff', n), mix('#ffb450', '#ffe6b8', n)) : fade(a, mix('#ffe39a', '#ffffff', n), mix('#f09a44', '#ffdca8', n)); };

const FLOWER = { spring: ['#ff9ec4', '#ffd84f', '#ffffff'], summer: ['#ef3b4c', '#ff6f91', '#ffd23f'], autumn: ['#e8792b', '#c23a4b', '#f3b03d'], winter: ['#d3263a', '#2f7d5b', '#d3263a'] };
const GREEN = { spring: '#6fae5e', summer: '#4f9a55', autumn: '#a08a3c', winter: '#3f7a62' }, LAWN = { spring: '#9ccb84', summer: '#7dba66', autumn: '#bba75f', winter: '#dde6f5' };
function flowers(w, a, b, v, o) {
  const n = Math.max(3, Math.round((b - a) / .2));
  for (let i = 0; i <= n; i++) { const [x, y] = w.p(a + (b - a) * i / n, v + .06 + noise(i + a * 9) * .12, o); circ(x, y + 1, 4, GREEN[Q], w.k); }
  if (!NAP) for (let i = 0; i <= n; i++) { const [x, y] = w.p(a + (b - a) * (i + .3) / n, v + .16 + noise(i * 3 + a) * .2, o + .05); circ(x, y, 2.5, FLOWER[Q][i % 3], 't'); }
  if (snow()) for (let i = 0; i <= n; i += 2) { const [x, y] = w.p(a + (b - a) * i / n, v + .28, o); circ(x, y, 3, '#ffffff', 't'); }
}
/* arch, shut (colour of the shutters), box (flowers), hood (a ledge above), plain (no curtains) */
function win(w, u, v, wd, h, o = {}) {
  const a = u - wd / 2, b = u + wd / 2, r = o.arch ? wd * .5 : .001, tr = o.trim || '#fff8ea';
  if (o.shut && CLOSED) { const z1 = v + h; bump(w, a - .22, b + .22, v - .2, v - .05, .18, tr); for (const [p, q] of [[a - .1, u - .02], [u + .02, b + .1]]) { rect(w, p, q, v, z1, o.shut, .07); for (let i = 1; i < 8; i++) { const z = v + h * i / 8; line([w.p(p + .06, z, .07), w.p(q - .06, z, .07)], mix(o.shut, DARK, .28), 1, w.k); } } return; }
  if (o.shut) {
    const s = wd * .46, z1 = v + h - (o.arch ? r * .5 : 0);
    for (const [p, q] of [[a - s - .1, a - .1], [b + .1, b + s + .1]]) { rect(w, p, q, v, z1, o.shut, .07); for (let i = 1; i < 8; i++) { const z = v + (z1 - v) * i / 8; line([w.p(p + .06, z, .07), w.p(q - .06, z, .07)], mix(o.shut, DARK, .28), 1, w.k); } }
  }
  poly(arch(w, a - .14, b + .14, v - .05, v + h + .14, o.arch ? r + .14 : .001, .05), tr, w.k);
  glass(o.glass ? arch(w, a, b, v, v + h, r, .05) : arch(w, a, b, v, v + h, r, .05), w.k);
  if (!NAP && !o.plain) for (const s of [0, 1]) poly([w.p(s ? b : a, v + h - r, .05), w.p(s ? b - wd * .34 : a + wd * .34, v + h - r, .05), w.p(s ? b : a, v + h * .3, .05)], '#fffaf0', 'e', .55);
  dark([w.p(a, v + h - r, .05), w.p(a + .09, v + h - r, .05), w.p(a + .09, v, .05), w.p(a, v, .05)], .22);
  line([w.p(u, v, .06), w.p(u, v + h - .04, .06)], tr, 2.2, w.k); line([w.p(a, v + h * .6, .06), w.p(b, v + h * .6, .06)], tr, 2, w.k);
  bump(w, a - .22, b + .22, v - .2, v - .05, .18, tr); if (o.hood) bump(w, a - .2, b + .2, v + h + .18, v + h + .32, .2, tr);
  if (o.box) { bump(w, a - .12, b + .12, v - .52, v - .18, .32, '#8f5a3c'); flowers(w, a - .05, b + .05, v - .16, .3); }
  if (snow()) bump(w, a - .22, b + .22, v - .05, v + .06, .2, '#ffffff');
}
function awning(w, a, b, v, o, dr, c1, c2) {
  dark([w.p(a, v), w.p(b, v), w.p(b, v - dr - .75), w.p(a + .25, v - dr - .75)], .2); const n = Math.max(3, Math.round((b - a) / .46)), st = (b - a) / n;
  w.k === 'l' ? poly([w.p(b, v, 0), w.p(b, v - dr, o), w.p(b, v - dr, 0)], mix(c1, DARK, .4), 'r') : poly([w.p(a, v, 0), w.p(a, v - dr, o), w.p(a, v - dr, 0)], mix(c1, DARK, .25), 'l');
  for (let i = 0; i < n; i++) {
    const p = a + i * st, q = p + st, c = i % 2 ? c2 : c1; poly([w.p(p, v), w.p(q, v), w.p(q, v - dr, o), w.p(p, v - dr, o)], c, w.k === 'l' ? 't' : 'l');
    const A = w.p(p, v - dr, o), B = w.p(q, v - dr, o), C = w.p((p + q) / 2, v - dr - .52, o);
    path(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}Q${f(B[0])} ${f(B[1] + 8)} ${f(C[0])} ${f(C[1])}Q${f(A[0])} ${f(A[1] + 8)} ${f(A[0])} ${f(A[1])}z`, mix(c, DARK, .1), w.k);
  }
  if (snow()) poly([w.p(a, v + .12), w.p(b, v + .12), w.p(b, v - dr * .55, o * .6), w.p(b - (b - a) * .25, v - dr * .75, o * .8), w.p((a + b) / 2, v - dr * .55, o * .6), w.p(a + (b - a) * .2, v - dr * .8, o * .85), w.p(a, v - dr * .6, o * .6)], '#ffffff', 't');
}
function door(w, u, h, col, o = {}) {
  const wd = o.w || 1.1, a = u - wd / 2, b = u + wd / 2, v = o.v || 0; poly(arch(w, a - .2, b + .2, v, v + h + .2, o.arch ? wd / 2 + .2 : .001, .05), o.trim || '#fff8ea', w.k); poly(arch(w, a, b, v, v + h, o.arch ? wd / 2 : .001, .05), col, w.k);
  if (!o.solid) glass(arch(w, a + .18, b - .18, v + h * .48, v + h - .16, o.arch ? wd / 2 - .18 : .001, .06), w.k); rect(w, a + .18, b - .18, v + .2, v + h * .4, mix(col, DARK, .2), .06);
  if (MAP && w.at && !v) MAP.doors.push(w.at(u, .1)); // people go in and out here
  if (o.two) line([w.p(u, v, .07), w.p(u, v + h - .05, .07)], mix(col, DARK, .4), 2, w.k); const [x, y] = w.p(b - .12, v + h * .44, .08); circ(x, y, 2, '#f4c04c', 't');
  if (!v) for (let n = o.steps ?? 1, i = 0; i < n; i++) bump(w, a - .25 - i * .15, b + .25 + i * .15, 0, .14 * (n - i), .35 + i * .3, '#d9cbd0');
}
/* Beams of a timbered wall */
function timber(w, L, z0, z1, n = 4, c = '#6b4640', cross = true) {
  const m = (a, b, p, q) => line([w.p(a, b, .02), w.p(p, q, .02)], c, 5, w.k), u = z1 - z0;
  for (let i = 0; i <= n; i++) m(.1 + (L - .2) * i / n, z0 + .1, .1 + (L - .2) * i / n, z1 - .05); m(.1, z1 - .08, L - .1, z1 - .08); m(.1, z0 + u * .33, L - .1, z0 + u * .33);
  if (cross) { m(.15, z0 + .2, (L - .2) / n * .5, z0 + u * .33); m(L - .15, z0 + .2, L - (L - .2) / n * .5, z0 + u * .33); }
}

/* ---------- Roofs. All give back at what height something on the front slope stands ---------- */
const tileRow = (A, r, n, cols, x0, step) => { let d = ''; for (let i = 0; i < cols; i++) { const p = A(x0 + (i + (r % 2) * .5) * step, r / n), q = A(x0 + (i + 1 + (r % 2) * .5) * step, r / n); d += `M${f(p[0])} ${f(p[1])}q${f((q[0] - p[0]) * .5)} ${f((q[1] - p[1]) * .5 + 4)} ${f(q[0] - p[0])} ${f(q[1] - p[1])}`; } return d; };
/* A side of a roof that only shows when the house is turned: lower left, lower right, upper right, upper left, as seen from outside. Nothing is drawn if you cannot see it */
function slope(a, b, c, d, col, k = 'l', bare = false) {
  if (!sees(a, b, c)) return false; const at = (u, t) => I(...a.map((_, j) => (d[j] + (c[j] - d[j]) * u) * (1 - t) + (a[j] + (b[j] - a[j]) * u) * t)), len = (p, q) => Math.hypot(...p.map((v, j) => v - q[j])), W = Math.max(len(a, b), len(c, d)), n = Math.max(3, Math.round(len(a, d) * 2.2)), cols = Math.max(2, Math.round(W / .42));
  poly([at(0, 1), at(1, 1), at(1, 0), at(0, 0)], snow() ? mix(col, '#fbfcff', .9) : col, k); if (snow()) { line([at(0, 1), at(1, 1)], '#c3cdea', 3, 't'); return true; }
  let s = ''; if (!bare) for (let r = 1; r < n; r++) for (let i = 0; i < cols; i++) { const u = (i + (r % 2) * .5) / cols, v = Math.min(1, u + 1 / cols), p = at(u, r / n), q = at(v, r / n); s += `M${f(p[0])} ${f(p[1])}q${f((q[0] - p[0]) * .5)} ${f((q[1] - p[1]) * .5 + 3)} ${f(q[0] - p[0])} ${f(q[1] - p[1])}`; } stroke(s, DARK, 1.1, 'e', .22); line([at(0, 1), at(1, 1)], mix(col, DARK, .3), 3.5, k); return true;
}
/* Gable roof with the ridge along the front and fish scale tiles */
function roof(x0, y0, x1, y1, z, h, c, wall, o = {}) {
  const e = .42, m = (y0 + y1) / 2, sl = h / (y1 - m), A = (x, t, up = 0) => I(Math.min(x1 + e, x), m + (y1 + e - m) * t, z + h - (h + e * sl) * t + up);
  poly([I(x1, y1, z - .05), I(x1, y0, z - .05), I(x1, y0, z), I(x1, m, z + h), I(x1, y1, z)], wall, 'r'); // a little over the wall, so no seam shows
  if (o.timber) { line([I(x1, m, z + .1), I(x1, m, z + h * .9)], '#6b4640', 5, 'r'); line([I(x1, m + (y1 - m) * .55, z + .1), I(x1, m, z + h * .6), I(x1, m - (y1 - m) * .55, z + .1)], '#6b4640', 4, 'r'); }
  if (o.oculus) { const [a, b] = I(x1, m, z + h * .4); ell(a, b, 9, 12, '#fff8ea', 'r'); const g = [...Array(16)].map((_, i) => [a + 6.5 * Math.cos(i * Math.PI / 8), b + 9 * Math.sin(i * Math.PI / 8)]); glass(g, 'r'); }
  const flat = sl < .36, by = flat ? y0 - e : y0 + .22, bz = z + h - (m - by) * sl, far = slope([x1 + e, by, bz], [x0 - e, by, bz], [x0 - e, m, z + h], [x1 + e, m, z + h], mix(c, DARK, .16), 'r') && flat ? y0 - e : y0 + .22, end = up => I(x1 + e, far, z + h - (m - far) * sl + up); // a steep roof hides its back: then back and edge end at the wall instead of sticking out
  poly([A(x0 - e, 0), A(x1 + e, 0), A(x1 + e, 1), A(x0 - e, 1)], c, 'l');
  const n = Math.max(4, Math.round((y1 - m + e) * 2.5)), cols = Math.round((x1 - x0 + 2 * e) / .42);
  for (let r = 1; r < n; r++) {
    for (let i = 0; i < cols; i++) if (noise(i * 7 + r * 13) < .13) { const g = k => x0 - e + (i + k + (r % 2) * .5) * .42; poly([A(g(0), (r - 1) / n), A(g(1), (r - 1) / n), A(g(1), r / n), A(g(0), r / n)], mix(c, noise(i + r) < .5 ? '#ffffff' : DARK, .12), 'l'); }
    stroke(tileRow(A, r, n, cols, x0 - e, .42), DARK, 1.1, 'e', .26);
  }
  line([A(x0 - e, 1), A(x1 + e, 1)], mix(c, DARK, .35), 4, 'l'); line([A(x0 - e, 0), A(x1 + e, 0)], mix(c, '#ffffff', .25), 4, 't'); line([I(x1 + e, y1 + e, z - e * sl), I(x1 + e, m, z + h), end(0)], o.verge || '#fff8ea', 4, 'l');
  if (snow()) {
    const pts = []; for (let i = 0; i <= 80; i++) pts.push(A(x1 + e - (x1 - x0 + 2 * e) * i / 80, .95 + .05 * Math.sin(i * .62) + .03 * Math.sin(i * .23 + 1), .16));
    poly([A(x0 - e, 0, .24), A(x1 + e, 0, .24), ...pts], '#fbfcff', 't'); line(pts, '#c3cdea', 3.5, 't'); line([A(x1 + e, 0, .2), end(.2)], '#fbfcff', 6, 't');
  }
  return { A, zAt: y => z + h - (y - m) * sl, m, sl, top: z + h };
}
/* Roof that slopes on all sides, up to a short ridge or (ridge 0) to a point */
function hip(x0, y0, x1, y1, z, h, c, o = {}) {
  const e = o.e ?? .42, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, rl = o.ridge ?? Math.max(0, (x1 - x0) - (y1 - y0)) / 2, a = [x0 - e, y1 + e], b = [x1 + e, y1 + e], d = [x1 + e, y0 - e], zb = z - .12, P = [mx - rl, my], R = [mx + rl, my];
  const g = [x0 - e, y0 - e]; slope([...d, zb], [...g, zb], [...P, z + h], [...R, z + h], mix(c, DARK, .16), 'r', true); slope([...g, zb], [...a, zb], [...P, z + h], [...P, z + h], mix(c, DARK, .06), 'l', true); if (sees([...d, zb], [...g, zb], [...P, z + h]) && rl) line([I(...P, z + h), I(...R, z + h)], mix(c, '#ffffff', .25), 4, 't');
  poly([I(...a, zb), I(...b, zb), I(...R, z + h), I(...P, z + h)], c, 'l'); poly([I(...b, zb), I(...d, zb), I(...R, z + h)], c, 'r');
  const n = Math.max(3, Math.round(h * 1.6)); for (let r = 1; r < n; r++) { const t = r / n, w = (p, q) => I(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, zb + (z + h - zb) * t); line([w(a, P), w(b, R)], DARK, 1.1, 'e', .22); line([w(b, R), w(d, R)], DARK, 1.1, 'e', .22); }
  line([I(...a, zb), I(...b, zb), I(...d, zb)], mix(c, DARK, .35), 4, 'l'); line([I(...b, zb), I(...R, z + h)], mix(c, '#ffffff', .22), 2.5, 't'); if (rl) line([I(...P, z + h), I(...R, z + h)], mix(c, '#ffffff', .25), 4, 't');
  if (snow()) { const t = .12, w = (p, q, s) => I(p[0] + (q[0] - p[0]) * s, p[1] + (q[1] - p[1]) * s, zb + (z + h - zb) * s + .1), wave = (p, q, r, s) => [...Array(13)].map((_, i) => { const u = i / 12; return w([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u], [r[0] + (s[0] - r[0]) * u, r[1] + (s[1] - r[1]) * u], t + .05 * Math.sin(i * 1.9)); });
    poly([...wave(a, b, P, R), I(...R, z + h + .15), I(...P, z + h + .15)], '#fbfcff', 't'); poly([...wave(b, d, R, R), I(...R, z + h + .15)], '#dfe6fa', 'r'); }
  const sl = (h + .12) / (y1 + e - my); return { top: z + h, mx, my, m: my, sl, zAt: y => z + h - (y - my) * sl };
}
function dormer(R, x, yd, c, wall = '#fff1dc') {
  const wd = 1.15, zb = R.zAt(yd), zt = zb + 1.05, yt = yd - 1.05 / R.sl, ya = yd - 1.75 / R.sl, a = x - wd / 2, b = x + wd / 2, w = LW(a, yd), cap = snow() ? '#fbfcff' : '';
  poly([I(b, yd, zb), I(b, yd, zt), I(b, yt, zt)], wall, 'r'); poly([I(a, yd, zb), I(b, yd, zb), I(b, yd, zt), I(x, yd, zt + .62), I(a, yd, zt)], wall, 'l'); win(w, wd / 2, zb + .2, .56, .8, { arch: 1 });
  poly([I(b + .16, yd + .2, zt - .12), I(x, yd + .2, zt + .72), I(x, ya, zt + .72), I(b + .16, yt, zt - .12)], cap ? '#dfe6fa' : c, 'r'); poly([I(a - .16, yd + .2, zt - .12), I(x, yd + .2, zt + .72), I(x, ya, zt + .72), I(a - .16, yt, zt - .12)], cap || mix(c, '#ffffff', .1), 't');
}
function chimney(x, y, z) { box(x - .3, y - .3, x + .3, y + .3, z, z + 1.3, '#b0604c'); box(x - .38, y - .38, x + .38, y + .38, z + 1.3, z + 1.48, '#d9cbd0', snow() ? '#ffffff' : ''); const [a, b] = I(x, y, z + 1.7); if (!NAP) live.push({ k: 'smoke', x: a, y: b, c: lit('#ffffff', 't') }); }
/* Round tower: walls with rings and rows of windows, then a cap: onion, cone or none */
function tower(cx, cy, rr, z1, c, o = {}) {
  const [a] = I(cx, cy), Y = z => I(cx, cy, z)[1], RX = rr * CX * 1.414, RY = rr * CY * 1.414, tr = o.trim || '#fffaf0', z0 = o.z0 || 0;
  const side = (r, y0, y1, extra = 0) => { const p = []; for (let i = 0; i <= 16; i++) { const t = Math.PI * i / 16; p.push([a - r * Math.cos(t), y0 + (RY + extra) * Math.sin(t)]); } p.push([a + r, y1], [a - r, y1]); return p; };
  const own = o.own && warm() && !NAP; fade(side(RX, Y(z0), Y(z1)), own ? c : lit(c), own ? mix(c, '#e8964a', .3) : lit(c, 'r'), 1, 1); // own: a room full of light
  for (const [z, t, col] of o.rings || []) { const p = []; for (let i = 0; i <= 16; i++) { const g = Math.PI * i / 16; p.push([a - (RX + 3) * Math.cos(g), Y(z) + (RY + 1.5) * Math.sin(g)]); } for (let i = 16; i >= 0; i--) { const g = Math.PI * i / 16; p.push([a - (RX + 3) * Math.cos(g), Y(z + t) + (RY + 1.5) * Math.sin(g)]); } fade(p, lit(col || tr), lit(col || tr, 'r'), 1, 1); }
  for (const [z, hh] of o.wins || []) for (const t of o.at || [-.95, 0, .95]) {
    const X = a + Math.sin(t) * RX, y = Y(z) + Math.cos(t) * RY, ww = 9 * Math.cos(t) + 1.5, hp = hh * CZ, sh = m => { const p = [[X - ww - m, y + m], [X + ww + m, y + m]]; for (let i = 0; i <= 8; i++) { const g = Math.PI * i / 8; p.push([X + (ww + m) * Math.cos(g), y - hp + ww - (ww + m) * Math.sin(g)]); } return p; };
    poly(sh(2.6), tr, t > 0 ? 'r' : 'l'); glass(sh(0)); line([[X, y], [X, y - hp + 2]], tr, 1.8); line([[X - ww, y - hp * .55], [X + ww, y - hp * .55]], tr, 1.8);
  }
  const y = Y(z1 + .1), w = RX + 5, cc = o.roof || '#6dbfae'; if (o.lid) ell(a, Y(z1), RX, RY, snow() ? '#ffffff' : o.lid);
  if (o.cap === 'cone') { const h = (o.h || 3) * CZ, base = side(w, y, y).slice(0, 17); fade([...base, [a, y - h]], lit(cc), lit(cc, 'r'), 1, 1); for (const k of [-.55, 0, .55]) line([[a + k * w, y + RY * Math.cos(k * 1.3)], [a, y - h]], DARK, 1.2, 'e', .22); if (snow()) poly([[a - w * .62, y - h * .3], [a - w * .3, y - h * .22], [a, y - h * .32], [a + w * .3, y - h * .22], [a + w * .55, y - h * .34], [a, y - h]], '#fbfcff', 't'); finial(a, y - h); return y - h; }
  if (o.cap === 'onion') {
    const p = [...side(w, y, y).slice(0, 17)], R = (x0, y0, x1, y1, x2, y2, x3, y3) => { for (let i = 1; i <= 8; i++) { const t = i / 8, u = 1 - t; p.push([u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]); } };
    R(a + w, y, a + w + 6, y - 46, a + 22, y - 52, a + 11, y - 78); p.push([a - 11, y - 78]); R(a - 11, y - 78, a - 22, y - 52, a - w - 6, y - 46, a - w, y); fade(p, lit(cc), lit(mix(cc, DARK, .2), 'r'), 1, 1);
    for (const k of [-.6, 0, .6]) stroke(`M${f(a + k * w)} ${f(y + RY * Math.cos(k * 1.3))}Q${f(a + k * w * 1.15)} ${f(y - 34)} ${f(a + k * 11)} ${f(y - 77)}`, mix(cc, DARK, .45), 1.5, 'l', .7);
    poly([[a - 9, y - 78], [a + 9, y - 78], [a + 9, y - 94], [a - 9, y - 94]], tr, 'l'); for (const k of [-5, 1]) poly([[a + k, y - 79], [a + k + 4, y - 79], [a + k + 4, y - 91], [a + k, y - 91]], NAP ? '#4a4468' : '#ffd97a', NAP ? 'l' : 'e'); path(`M${f(a - 12)} ${f(y - 93)}q12-18 24 0z`, mix(cc, DARK, .15), 'l'); finial(a, y - 101);
    if (snow()) path(`M${f(a - w + 3)} ${f(y - 22)}C${f(a - 30)} ${f(y - 52)} ${f(a - 20)} ${f(y - 56)} ${f(a - 11)} ${f(y - 79)}h20C${f(a + 18)} ${f(y - 60)} ${f(a + 26)} ${f(y - 54)} ${f(a + 34)} ${f(y - 40)}q-14-4-20 8q-14-8-24 6q-14-8-24 10z`, '#ffffff', 't'); return y - 120;
  }
  return y;
}
const finial = (x, y, s = 1) => { line([[x, y], [x, y - 20 * s]], '#f4c04c', 2.5 * s, 't'); circ(x, y - 6 * s, 3.6 * s, '#f4c04c', 't'); };
/* Four sided spire on a square tower */
function spire(x0, y0, x1, y1, z, h, c, e = .25) {
  const m = [(x0 + x1) / 2, (y0 + y1) / 2], a = I(x0 - e, y1 + e, z), b = I(x1 + e, y1 + e, z), d = I(x1 + e, y0 - e, z), t = I(...m, z + h), up = (p, k) => [p[0] + (t[0] - p[0]) * k, p[1] + (t[1] - p[1]) * k];
  poly([a, b, t], c, 'l'); poly([b, d, t], c, 'r'); for (let i = 1; i < 9; i++) line([up(a, i / 9), up(b, i / 9), up(d, i / 9)], DARK, 1, 'e', .2); line([b, t], mix(c, '#ffffff', .25), 2, 't');
  if (snow()) { poly([up(a, .3), up([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 3], .24), up(b, .3), t], '#fbfcff', 't'); poly([up(b, .3), up([(b[0] + d[0]) / 2, (b[1] + d[1]) / 2 + 3], .25), up(d, .32), t], '#dfe6fa', 'r'); } finial(t[0], t[1], .9); return t;
}

/* ---------- Trees and small things ---------- */
const LEAF = { spring: ['#c96f9b', '#f29dc0', '#ffd0e0'], summer: ['#2f7a52', '#4f9f5d', '#8cc872'], autumn: ['#b3441f', '#e5782a', '#fbb040'], winter: ['#5a4152', '#5a4152', '#5a4152'] };
function tree(x, y, s = 1, seed = 1, leaf = LEAF[Q]) {
  const [a, b] = I(x, y); ell(a + 10 * s, b + 1, 30 * s, 10 * s, DARK, 'e', .15);
  if (snow()) {
    const br = (X, Y, an, len, wd) => { const x2 = X + Math.cos(an) * len, y2 = Y - Math.sin(an) * len; line([[X, Y], [x2, y2]], '#5a4152', wd, 'l'); if (wd < 4.2) line([[X, Y - wd * .45], [x2, y2 - wd * .45]], '#ffffff', wd * .6, 't'); if (len > 9 * s) { br(x2, y2, an + .32 + noise(seed + len) * .28, len * .74, wd * .66); br(x2, y2, an - .32 - noise(seed + len + 3) * .28, len * .74, wd * .66); } };
    return br(a, b, 1.57, 30 * s, 6.5 * s);
  }
  line([[a, b], [a, b - 34 * s]], '#6b4640', 7 * s); line([[a, b - 24 * s], [a - 12 * s, b - 42 * s]], '#6b4640', 4 * s); line([[a, b - 26 * s], [a + 12 * s, b - 44 * s]], '#6b4640', 4 * s);
  const P = [[0, -74, 25], [-21, -58, 20], [22, -58, 21], [-9, -50, 18], [12, -46, 18], [0, -60, 24]].map(([d, e, r], i) => [d + noise(seed + i) * 5 - 2.5, e + noise(seed + i + 9) * 6 - 3, r]);
  for (const [d, e, r] of P) circ(a + d * s + 3 * s, b + e * s + 4 * s, r * s, leaf[0]); for (const [d, e, r] of P) circ(a + d * s - s, b + e * s - s, r * .86 * s, leaf[1]); for (const [d, e, r] of P.slice(0, 3)) circ(a + d * s - 6 * s, b + e * s - 7 * s, r * .48 * s, leaf[2], 't');
}
function fir(x, y, s = 1) {
  const [a, b] = I(x, y); ell(a + 8 * s, b, 22 * s, 7 * s, DARK, 'e', .15); line([[a, b], [a, b - 10 * s]], '#6b4640', 6 * s);
  for (let i = 0; i < 4; i++) {
    const y0 = b - 8 * s - i * 17 * s, w = (27 - i * 5.5) * s, h = 27 * s;
    path(`M${f(a - w)} ${f(y0)}Q${f(a - w * .4)} ${f(y0 - h * .4)} ${f(a)} ${f(y0 - h)}Q${f(a + w * .4)} ${f(y0 - h * .4)} ${f(a + w)} ${f(y0)}Q${f(a)} ${f(y0 + 9 * s)} ${f(a - w)} ${f(y0)}z`, '#2f7360');
    path(`M${f(a)} ${f(y0 - h)}Q${f(a + w * .4)} ${f(y0 - h * .4)} ${f(a + w)} ${f(y0)}Q${f(a + w * .5)} ${f(y0 + 6 * s)} ${f(a + w * .1)} ${f(y0 + 4 * s)}z`, '#235a50');
    if (snow()) path(`M${f(a - w * .72)} ${f(y0 - 3 * s)}Q${f(a - w * .3)} ${f(y0 - h * .45)} ${f(a)} ${f(y0 - h - 1)}Q${f(a + w * .25)} ${f(y0 - h * .5)} ${f(a + w * .45)} ${f(y0 - h * .28)}Q${f(a)} ${f(y0 - h * .2)} ${f(a - w * .72)} ${f(y0 - 3 * s)}z`, '#ffffff', 't');
  }
}
/* People: a long coat, a small head and no face, like the figures in the prints. wave: the arm that waves is drawn by the map, so it can move */
function person(x, y, o = {}) {
  if (MAP && !o.z && !o.paint) return MAP.folk.push({ x: x + SX, y: y + SY, ...o });
  const [a, b] = I(x, y, o.z || 0), s = o.s || 1, c = o.coat || '#c94f4f', hr = o.hair || '#4a2f3a', leg = '#3a2b4a'; if (!o.sit) ell(a + 5 * s, b, 11 * s, 4 * s, DARK, 'e', .18);
  if (!o.sit) { line([[a - 3 * s, b - 15 * s], [a - 3.5 * s, b - 2]], leg, 4 * s); line([[a + 3 * s, b - 15 * s], [a + 3.5 * s, b - 2]], leg, 4 * s); } else line([[a - 2 * s, b - 13 * s], [a + 8 * s, b - 10 * s], [a + 9 * s, b - 1]], leg, 4 * s);
  path(`M${f(a - 8 * s)} ${f(b - 12 * s)}C${f(a - 7 * s)} ${f(b - 24 * s)} ${f(a - 6.5 * s)} ${f(b - 35 * s)} ${f(a)} ${f(b - 35 * s)}S${f(a + 7 * s)} ${f(b - 24 * s)} ${f(a + 8 * s)} ${f(b - 12 * s)}Q${f(a)} ${f(b - 9 * s)} ${f(a - 8 * s)} ${f(b - 12 * s)}z`, c, 'l');
  path(`M${f(a + s)} ${f(b - 35 * s)}C${f(a + 6.5 * s)} ${f(b - 34 * s)} ${f(a + 7 * s)} ${f(b - 24 * s)} ${f(a + 8 * s)} ${f(b - 12 * s)}L${f(a + 3 * s)} ${f(b - 10.5 * s)}z`, c, 'r');
  if (o.apron) path(`M${f(a - 5 * s)} ${f(b - 29 * s)}h${8 * s}l${2.5 * s} ${17 * s}q${-7 * s} ${2 * s} ${-13 * s} 0z`, '#fff8ea', 'l');
  const arm = (g, X, Y) => { line([[a + g * 5.5 * s, b - 31 * s], [a + X * s, b + Y * s]], mix(c, DARK, .12), 4.2 * s); circ(a + X * s, b + Y * s, 2.5 * s, '#f3c6a5', 'l'); };
  if (o.wave) live.push({ k: 'wave', x: a - 5.5 * s, y: b - 31 * s, s, c: lit(mix(c, DARK, .12)), skin: lit('#f3c6a5') }); else arm(-1, ...(o.left || [-9, -19])); arm(1, ...(o.right || [9, -19]));
  if (snow() && !o.apron) line([[a - 4.5 * s, b - 34 * s], [a + 4.5 * s, b - 34 * s]], o.scarf || '#f0b445', 4 * s, 't'); circ(a, b - 41 * s, 6.2 * s, '#f3c6a5', 'l');
  path(`M${f(a - 7 * s)} ${f(b - 39 * s)}C${f(a - 8 * s)} ${f(b - 50 * s)} ${f(a + 8 * s)} ${f(b - 50 * s)} ${f(a + 7 * s)} ${f(b - 39 * s)}Q${f(a + 4 * s)} ${f(b - 44 * s)} ${f(a - s)} ${f(b - 44 * s)}T${f(a - 7 * s)} ${f(b - 39 * s)}z`, hr, 'l');
  if (o.tool === 'violin') { line([[a - 12, b - 29], [a - 1, b - 33]], '#8a4a2c', 5); line([[a - 14, b - 40], [a + 4, b - 22]], '#f7e8d0', 1.4); }
  if (o.tool === 'accordion') { poly([[a - 9, b - 31], [a - 3, b - 31], [a - 3, b - 17], [a - 9, b - 17]], '#c2403c', 'l'); poly([[a + 3, b - 31], [a + 9, b - 31], [a + 9, b - 17], [a + 3, b - 17]], '#c2403c', 'r'); poly([[a - 3, b - 30], [a + 3, b - 30], [a + 3, b - 18], [a - 3, b - 18]], '#fff8ea', 'l'); }
  if (o.bun) circ(a + 2 * s, b - 49 * s, 3.6 * s, hr, 'l'); if (o.hat) { ell(a, b - 45 * s, 10 * s, 3 * s, o.hat, 'l'); path(`M${f(a - 6 * s)} ${f(b - 45 * s)}q${f(6 * s)} ${f(-15 * s)} ${f(12 * s)} 0z`, o.hat, 'l'); }
}
/* A dog. Bruno is brown */
function dog(x, y, c = '#8a5a3c') { if (MAP) return MAP.folk.push({ x: x + SX, y: y + SY, beast: 'dog', coat: c }); const [a, b] = I(x, y); ell(a + 3, b, 12, 4, DARK, 'e', .16); for (const d of [-7, -3, 4, 8]) line([[a + d, b - 9], [a + d, b - 1]], mix(c, DARK, .2), 3); path(`M${f(a - 10)} ${f(b - 8)}q-1-9 9-9h6q6 0 6 8q-10 4-21 1z`, c, 'l'); circ(a - 11, b - 17, 5.5, c, 'l'); path(`M${f(a - 14)} ${f(b - 21)}l-3 8 4-2z`, mix(c, DARK, .35), 'l'); ell(a - 16, b - 15, 3.5, 2.5, c, 'l'); circ(a - 19, b - 16, 1.3, DARK, 'l'); stroke(`M${f(a + 11)} ${f(b - 14)}q7-3 6-10`, c, 3, 'l'); }
const UMB = (a, b, c) => {
  const t = b - 82, R = 40, n = 10, pt = i => { const g = Math.PI * 2 * i / n + .15; return [a + Math.cos(g) * R, t + 17 + Math.sin(g) * 13]; }; line([[a, b - 19], [a, t]], '#8f5a3c', 3);
  if (NAP) return path(`M${f(a)} ${f(t - 6)}q7 24 5 46q-5 4-10 0q-2-22 5-46z`, c, 'l');
  const seg = [...Array(n).keys()].sort((p, q) => Math.sin(Math.PI * 2 * (p + .5) / n + .15) - Math.sin(Math.PI * 2 * (q + .5) / n + .15));
  for (const i of seg) { const p = pt(i), q = pt(i + 1), m = Math.PI * 2 * (i + .5) / n + .15, front = Math.sin(m) > 0; path(`M${f(a)} ${f(t)}L${f(p[0])} ${f(p[1])}${front ? `Q${f((p[0] + q[0]) / 2)} ${f((p[1] + q[1]) / 2 + 9)} ${f(q[0])} ${f(q[1])}` : `L${f(q[0])} ${f(q[1])}`}z`, snow() ? (i % 2 ? '#ffffff' : '#eef2ff') : i % 2 ? '#fff8ea' : c, front ? (Math.cos(m) > 0 ? 'r' : 'l') : 't'); }
  circ(a, t - 1, 2.5, '#f4c04c', 't');
};
function table(x, y, o = {}) {
  const [a, b] = I(x, y), ch = o.chair || '#c98a5a', cup = X => path(`M${f(X)} ${f(b - 25)}h7v4q-3.5 3-7 0z`, '#ffffff', 'l'); ell(a + 4, b + 2, 24, 10, DARK, 'e', .15);
  if (!o.high) for (const d of [-1, 1]) { const X = a + d * 21, Y = b + (d > 0 ? 4 : -4); line([[X - 4, Y], [X - 4, Y - 11]], '#6b4640', 2); line([[X + 4, Y], [X + 4, Y - 11]], '#6b4640', 2); ell(X, Y - 12, 8, 3.8, ch); if (o.fancy) line([[X + d * 7, Y - 12], [X + d * 8, Y - 27]], ch, 3); if (NAP) { line([[X - 3, Y - 14], [X - 3, Y - 24]], '#6b4640', 2); line([[X + 4, Y - 14], [X + 4, Y - 24]], '#6b4640', 2); } }
  line([[a, b], [a, b - 18]], '#6b4640', 3); if (o.cloth) path(`M${f(a - 16)} ${f(b - 20)}l-2 13q9 5 18 5t18-5l-2-13z`, o.cloth === 1 ? '#fff8ea' : o.cloth, 'l'); ell(a, b - 19, 17, 7.5, o.cloth ? '#ffffff' : '#e0a878'); if (snow() && NAP) ell(a, b - 21, 15, 6, '#ffffff');
  if (!NAP) { cup(a - 8); cup(a + 3); if (o.cloth) circ(a, b - 26, 3, FLOWER[Q][0], 't'); } if (o.umb) UMB(a, b, o.umb);
}
/* Long table with two benches, along x */
function longTable(x, y, L, o = {}) {
  const c = o.c || '#c98f52'; for (const d of [-.75, .75]) { box(x, y + d - .16, x + L, y + d + .16, .42, .54, mix(c, DARK, .12)); }
  box(x, y - .36, x + L, y + .36, .78, .92, o.cloth || c); line([I(x + .3, y + .3, 0), I(x + .3, y + .3, .8)], '#6b4640', 3); line([I(x + L - .3, y + .3, 0), I(x + L - .3, y + .3, .8)], '#6b4640', 3);
  if (o.cloth) for (let i = 0; i < L * 2; i++) if (i % 2) poly([I(x + i * .5, y - .36, .92), I(x + i * .5 + .5, y - .36, .92), I(x + i * .5 + .5, y + .36, .92), I(x + i * .5, y + .36, .92)], '#ffffff', 't', .8);
  if (!NAP) for (let i = 0; i < L; i++) { const [a, b] = I(x + .5 + i, y + (i % 2 ? .1 : -.1), .92); poly([[a - 3.5, b - 9], [a + 3.5, b - 9], [a + 3, b], [a - 3, b]], '#f4b83c', 'l'); ell(a, b - 9.5, 4, 2.2, '#ffffff', 't'); } else snowTop(x, y - .36, x + L, y + .36, .92, .08);
}
function lamp(x, y) {
  const [a, b] = I(x, y), on = !NAP; ell(a + 4, b, 9, 3.5, DARK, 'e', .18); line([[a, b], [a, b - 66]], '#3a2b4a', 4); line([[a - 4, b - 2], [a + 4, b - 2]], '#3a2b4a', 5);
  if (on && warm()) { halo(a, b - 78, 46); halo(a, b, 60, '#ffd77a', .35, .4); } poly([[a - 6, b - 68], [a - 9, b - 85], [a + 9, b - 85], [a + 6, b - 68]], on ? '#ffe08a' : '#9a93ae', on ? 'e' : 'l'); line([[a - 6, b - 68], [a - 9, b - 85], [a + 9, b - 85], [a + 6, b - 68], [a - 6, b - 68]], '#3a2b4a', 2); path(`M${f(a - 12)} ${f(b - 85)}q12-14 24 0z`, '#3a2b4a', 'l');
  if (snow()) path(`M${f(a - 11)} ${f(b - 87)}q11-13 22 0q-11-4-22 0z`, '#ffffff', 't');
}
function lights(p, q, sag, cols = ['#ffe48f']) {
  const n = Math.max(6, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 17)), pt = i => { const t = i / n; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + Math.sin(t * Math.PI) * sag]; }; line([...Array(n + 1)].map((_, i) => pt(i)), '#3a2b4a', 1.3);
  for (let i = 1; i < n; i++) { const [a, b] = pt(i); if (!NAP && warm()) halo(a, b + 4, 11, cols[i % cols.length]); circ(a, b + 4, 3, NAP ? '#8d86a4' : cols[i % cols.length], NAP ? 's' : 'e'); }
}
function bunting(p, q, sag, cols = ['#ef5b4c', '#ffd23f', '#3f9f8f', '#fff8ea']) { const n = Math.max(5, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 15)), pt = i => { const t = i / n; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + Math.sin(t * Math.PI) * sag]; }; line([...Array(n + 1)].map((_, i) => pt(i)), '#3a2b4a', 1.2); for (let i = 0; i < n; i++) { const a = pt(i + .15), b = pt(i + .85); poly([a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 12]], cols[i % cols.length], 'l'); } }
function planter(x, y, s = 1) { const [a, b] = I(x, y); path(`M${f(a - 9 * s)} ${f(b - 14 * s)}h${18 * s}l${-3 * s} ${14 * s}q${-6 * s} ${3 * s} ${-12 * s} 0z`, '#c9694a', 'l'); for (const [d, e, r] of [[0, -26, 10], [-7, -20, 7], [7, -20, 7]]) circ(a + d * s, b + e * s, r * s, GREEN[Q]); for (let i = 0; i < 6; i++) circ(a + (noise(i + x) * 18 - 9) * s, b - (17 + noise(i * 5 + y) * 16) * s, 2.4 * s, snow() ? '#ffffff' : FLOWER[Q][i % 3], 't'); }
function board(x, y, a1, a2) { const [a, b] = I(x, y); path(`M${f(a - 13)} ${f(b - 34)}h22l4 32h-24z`, '#8f5a3c', 'l'); path(`M${f(a - 10.5)} ${f(b - 31)}h17.5l3 25h-19z`, '#3b3a4a', 'l'); for (const [t, y1] of [[a1, -21], [a2, -12]]) ops.push({ t: 't', m: [1, 0], x: a - .5, y: b + y1, txt: t, s: 7.5, c: lit('#fff8ea'), b: 700, max: 17 }); }
/* A bench with its middle at x, y. to: where somebody on it looks, 0 along y (lower left), 1 along x (lower right), 2 and 3 the other way round */
function bench(x, y, L = 2, to = 0, c = '#a8683f') {
  const s = to > 1 ? 1 : -1, P = to % 2 ? (u, v, z) => I(x + v, y + u, z) : (u, v, z) => I(x + u, y + v, z), h = L / 2, back = () => { for (const u of [-h + .3, h - .3]) line([P(u, s * .26, .5), P(u, s * .3, 1.2)], '#3a2b4a', 3); for (const z of [.7, .96]) poly([P(-h, s * .28, z), P(h, s * .28, z), P(h, s * .3, z + .19), P(-h, s * .3, z + .19)], c, to % 2 ? 'r' : 'l'); if (snow()) line([P(-h, s * .3, 1.2), P(h, s * .3, 1.2)], '#ffffff', 3.5, 't'); };
  const [a, b] = I(x, y); ell(a + 3, b + 1, 18 * L / 2, 8 * L / 2, DARK, 'e', .13); for (const u of [-h + .3, h - .3]) line([P(u, 0, 0), P(u, 0, .48)], '#3a2b4a', 3.4); if (s < 0) back(); to % 2 ? box(x - .24, y - h, x + .24, y + h, .44, .55, c) : box(x - h, y - .24, x + h, y + .24, .44, .55, c); to % 2 ? snowTop(x - .24, y - h, x + .24, y + h, .55, .08) : snowTop(x - h, y - .24, x + h, y + .24, .55, .08); if (s > 0) back();
}
function crate(x, y, fruit, s = 1, z = 0) { box(x, y, x + .9 * s, y + .7 * s, z, z + .4 * s, '#c98f52'); line([I(x, y + .7 * s, z + .2 * s), I(x + .9 * s, y + .7 * s, z + .2 * s), I(x + .9 * s, y, z + .2 * s)], '#8f5a3c', 1.2); if (NAP) return poly([I(x, y, z + .42 * s), I(x + .9 * s, y, z + .42 * s), I(x + .9 * s, y + .7 * s, z + .42 * s), I(x, y + .7 * s, z + .42 * s)], '#e9dcc4', 't'); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const [a, b] = I(x + (.14 + i * .2) * s, y + (.12 + j * .22) * s, z + .45 * s); circ(a, b, 3.6 * s, mix(fruit, '#ffffff', noise(i + j * 5) * .22), 't'); } }
function flag(x, y, z, cols, s = 1) { const [a, b] = I(x, y, z); line([[a, b], [a, b - 46 * s]], '#d9cbd0', 2.6 * s); live.push({ k: 'flag', x: a, y: b - 45 * s, s, c: cols.map(c => lit(c)) }); }
/* German street sign on a post */
function streetSign(x, y, txt) { const [a, b] = I(x, y), w = 6 + txt.length * 7.4; line([[a, b], [a, b - 58]], '#8d86a4', 3.4); poly([[a - w / 2, b - 74], [a + w / 2, b - 74], [a + w / 2, b - 57], [a - w / 2, b - 57]], '#2c56a0', 'l'); line([[a - w / 2 + 2, b - 72], [a + w / 2 - 2, b - 72], [a + w / 2 - 2, b - 59], [a - w / 2 + 2, b - 59], [a - w / 2 + 2, b - 72]], '#ffffff', 1); ops.push({ t: 't', m: [1, 0], x: a, y: b - 61.5, txt, s: 12, c: lit('#ffffff'), b: 700, max: w - 8 }); if (snow()) line([[a - w / 2 + 2, b - 75], [a + w / 2 - 2, b - 75]], '#ffffff', 3.5, 't'); }
function snowman(x, y) { const [a, b] = I(x, y); circ(a, b - 11, 13, '#ffffff', 'l'); circ(a, b - 30, 9.5, '#ffffff', 'l'); circ(a, b - 44, 7, '#ffffff', 'l'); path(`M${f(a)} ${f(b - 44)}l11 2-11 2z`, '#ef7d2d'); circ(a - 2, b - 46, 1.2, DARK); circ(a + 3, b - 46, 1.2, DARK); path(`M${f(a - 8)} ${f(b - 49)}h16v-2h-3v-9h-10v9h-3z`, '#2c1c40'); line([[a - 7, b - 37], [a + 7, b - 37]], '#d3263a', 4); }
function hedge(x0, y0, x1, y1, h = .8) { box(x0, y0, x1, y1, 0, h, GREEN[Q], snow() ? '#ffffff' : mix(GREEN[Q], '#ffffff', .12)); }
/* A round area with a soft, uneven edge. p: 2 is a circle, more comes closer to a square */
const patch = (cx, cy, rx, ry, p = 3, seed = SEED) => [...Array(48)].map((_, i) => { const g = Math.PI * i / 24, a = Math.cos(g), b = Math.sin(g), k = (Math.abs(a) ** p + Math.abs(b) ** p) ** (-1 / p) * (p === 2 ? 1 : 1 + .03 * Math.sin(3 * g + seed) + .025 * Math.sin(5 * g + seed * 2.3) - .02); return I(cx + rx * k * a, cy + ry * k * b); });
/* Paving: a colour, and slabs of size g */
function pave(x0, y0, x1, y1, c, g = 1, o = {}) {
  if (x1 - x0 >= PLOT && !o.in) { // in the city a place stands on the floor of its street. Only its picture on a sheet brings a patch of that floor
    if (MAP) return; c = '#dcc9b8'; g = 1; o = { round: o.round };
    const a = patch(7, (y0 + y1) / 2, 6.9, (y1 - y0) / 2 - .1, o.round ? 2 : 3), col = snow() ? mix(c, '#dfe6f4', .74) : c; poly(a, col, 't'); within(a, () => pave(x0, y0, x1, y1, c, g, { ...o, in: 1 })); return line([...a, a[0]], mix(col, o.round ? '#8a6a60' : '#ffffff', .3), 3, 't', .8);
  }
  poly([I(x0, y0), I(x1, y0), I(x1, y1), I(x0, y1)], snow() ? mix(c, '#dfe6f4', .74) : c, 't');
  if (o.check && !snow()) for (let i = 0, x = x0; x < x1 - .01; i++, x += g) for (let j = 0, y = y0; y < y1 - .01; j++, y += g) if ((i + j) % 2) poly([I(x, y), I(Math.min(x1, x + g), y), I(Math.min(x1, x + g), Math.min(y1, y + g)), I(x, Math.min(y1, y + g))], o.check, 't', .5);
  let d = ''; for (let x = x0 + g; x < x1 - .01; x += g) { const p = I(x, y0), q = I(x, y1); d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; } for (let y = y0 + g; y < y1 - .01; y += g) { const p = I(x0, y), q = I(x1, y); d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; } if (d) stroke(d, '#4a3560', 1, 'e', snow() ? .06 : .12);
}
const lawn = (x0, y0, x1, y1) => { poly([I(x0, y0), I(x1, y0), I(x1, y1), I(x0, y1)], LAWN[Q], 't'); for (let i = 0; i < (x1 - x0) * (y1 - y0) / 3; i++) { const [a, b] = I(x0 + noise(i + x0) * (x1 - x0), y0 + noise(i + 77 + y0) * (y1 - y0)); snow() ? ell(a, b, 12, 3, '#ffffff') : line([[a - 2, b], [a - 3, b - 5], [a, b], [a + 1, b - 6]], mix(LAWN[Q], '#1d4a3a', .3), 1.4, 't'); } };
/* Things on the ground, drawn from back to front */
function scene(list) { const deep = p => I(p[0], p[1])[1]; list.sort((p, q) => deep(p) - deep(q)).forEach(([x, y, fn]) => { const from = ops.length, was = live.length; fn(x, y); if (MAP && ops.length > from) MAP.parts.push({ at: [x, y], deep: deep([x, y]), from, to: ops.length, live: live.slice(was) }); }); }

/* A house that shows its gable to the front, the ridge runs back. steps: the stepped gable of the old trading towns */
function gable(x0, y0, x1, y1, z, h, c, wall, o = {}) {
  const w = LW(x0, y1), L = x1 - x0, m = (x0 + x1) / 2, e = o.steps ? 0 : .4, sl = h / (x1 - m), B = (y, t, up = 0) => I(m + (x1 + e - m) * t, y, z + h - (h + e * sl) * t + up), back = y0 - .3, front = y1 + (o.steps ? -.1 : .35);
  slope([x0 - e, back, z - e * sl], [x0 - e, front, z - e * sl], [m, front, z + h], [m, back, z + h], mix(c, '#ffffff', .06), 'l'); poly([B(back, 0), B(front, 0), B(front, 1), B(back, 1)], c, 'r'); line([B(back, 0), B(front, 0)], mix(c, '#ffffff', .22), 3.5, 't'); const n = Math.max(4, Math.round((x1 - m) * 2.4)), D = front - back;
  for (let r = 1; r < n; r++) { let d = ''; for (let i = 0; i < D / .42; i++) { const p = B(front - (i + (r % 2) * .5) * .42, r / n), q = B(Math.max(back, front - (i + 1 + (r % 2) * .5) * .42), r / n); d += `M${f(p[0])} ${f(p[1])}q${f((q[0] - p[0]) * .5)} ${f((q[1] - p[1]) * .5 + 4)} ${f(q[0] - p[0])} ${f(q[1] - p[1])}`; } stroke(d, DARK, 1.1, 'e', .24); }
  line([B(front, 1), B(back, 1)], mix(c, DARK, .35), 4, 'r'); if (snow()) { const pts = []; for (let i = 0; i <= 50; i++) pts.push(B(back + D * i / 50, .93 + .05 * Math.sin(i * .7), .15)); poly([B(front, 0, .2), B(back, 0, .2), ...pts], '#e6ecfb', 'r'); line(pts, '#c3cdea', 3, 'r'); }
  if (o.steps) {
    const k = o.steps, out = [], st = L / 2 / (k + .5), up = (h + .7) / k; for (let i = 0; i <= k; i++) out.push([i * st, z + i * up], [i * st, z + (i + 1) * up]); const a = [[0, z - .02], ...out.slice(1, -1)], pts = [...a, ...a.map(([u, v]) => [L - u, v]).reverse()];
    for (let i = 0; i < k; i++) { const u = L - i * st, v = z + i * up; poly([w.p(u, v, 0), w.p(u, v + up, 0), w.p(u, v + up, -.4), w.p(u, v, -.4)], wall, 'r'); poly([w.p(u - st, v + up, 0), w.p(u, v + up, 0), w.p(u, v + up, -.4), w.p(u - st, v + up, -.4)], snow() ? '#ffffff' : o.trim || '#fffaf0', 't'); poly([w.p(i * st, v + up, 0), w.p((i + 1) * st, v + up, 0), w.p((i + 1) * st, v + up, -.4), w.p(i * st, v + up, -.4)], snow() ? '#ffffff' : o.trim || '#fffaf0', 't'); }
    poly([w.p(k * st, z + k * up, 0), w.p(L - k * st, z + k * up, 0), w.p(L - k * st, z + k * up, -.4), w.p(k * st, z + k * up, -.4)], snow() ? '#ffffff' : o.trim || '#fffaf0', 't'); poly(pts.map(([u, v]) => w.p(u, v)), wall, 'l');
    for (let i = 0; i < k; i++) { const v = z + (i + 1) * up; line([w.p(i * st, v), w.p((i + 1) * st, v)], o.trim || '#fffaf0', 3); line([w.p(L - i * st, v), w.p(L - (i + 1) * st, v)], o.trim || '#fffaf0', 3); } line([w.p(k * st, z + k * up), w.p(L - k * st, z + k * up)], o.trim || '#fffaf0', 3);
    return { w, top: z + k * up, m, sl, zAt: x => z + h - Math.abs(x - m) * sl };
  }
  poly([w.p(0, z - .05), w.p(L, z - .05), w.p(L, z), w.p(L / 2, z + h), w.p(0, z)], wall, 'l'); if (o.timber) { line([w.p(L / 2, z + .1, .02), w.p(L / 2, z + h * .9, .02)], '#6b4640', 5); line([w.p(L * .24, z + .1, .02), w.p(L / 2, z + h * .6, .02), w.p(L * .76, z + .1, .02)], '#6b4640', 4); }
  const v = o.verge || '#fff8ea'; line([w.p(-.4, z - .4 * sl, .36), w.p(L / 2, z + h, .36), w.p(L + .4, z - .4 * sl, .36)], v, 5); if (snow()) line([w.p(-.4, z - .4 * sl + .15, .3), w.p(L / 2, z + h + .15, .3), w.p(L + .4, z - .4 * sl + .15, .3)], '#ffffff', 5, 't');
  return { w, top: z + h, m, sl, zAt: x => z + h - Math.abs(x - m) * sl };
}
/* A round roof, like a market hall or a station: the arch faces the front, the roof runs back */
function vault(x0, y0, x1, y1, z, rz, c, o = {}) {
  const m = (x0 + x1) / 2, R = (x1 - x0) / 2, P = (t, y, k = 1) => I(m + R * k * Math.cos(t), y, z + rz * k * Math.sin(t)), n = 14, T0 = Math.PI * .62;
  for (let i = 0; i < n; i++) { const a = T0 * (1 - i / n), b = T0 * (1 - (i + 1) / n), k = i / n; poly([P(a, y0), P(a, y1), P(b, y1), P(b, y0)], mix(c, k < .45 ? '#ffffff' : DARK, k < .45 ? .3 * (1 - k / .45) : .22 * (k - .45)), k < .55 ? 't' : 'r'); }
  if (o.rib) { for (let j = 0; j <= (o.ribs || 7); j++) { const y = y0 + (y1 - y0) * j / (o.ribs || 7); line([...Array(n + 1)].map((_, i) => P(T0 * (1 - i / n), y)), o.rib, 2.2, 'r'); } for (let i = 1; i < n; i += 3) line([P(T0 * (1 - i / n), y0), P(T0 * (1 - i / n), y1)], o.rib, 1.6, 'r'); }
  if (snow()) { const pts = [...Array(31)].map((_, i) => P(T0 * (.42 + .05 * Math.sin(i * 1.3)), y0 + (y1 - y0) * i / 30, 1.015)); poly([P(T0, y0, 1.015), P(T0, y1, 1.015), ...pts.reverse()], '#fbfcff', 't'); }
  return { P, front: (k = 1, a = 0, b = Math.PI, N = 24) => [...Array(N + 1)].map((_, i) => P(a + (b - a) * i / N, y1, k)), m, R };
}
/* Rows of bricks on a wall */
function bricks(w, a, b, z0, z1, c, o = 0) { let d = ''; const n = Math.round((z1 - z0) / .22); for (let r = 0; r <= n; r++) { const v = z0 + (z1 - z0) * r / n, p = w.p(a, v, o), q = w.p(b, v, o); d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; } stroke(d, mix(c, DARK, .28), 1, w.k, .5); for (let i = 0; i < (b - a) * (z1 - z0) * 1.3; i++) { const u = a + noise(i + z0) * (b - a - .4), v = z0 + (z1 - z0) / n * Math.floor(noise(i + 60 + a) * n); rect(w, u, u + .36, v, v + (z1 - z0) / n, mix(c, noise(i + 3) < .5 ? '#ffffff' : DARK, .13), o); } }
/* Shining letters */
function neon(w, u, v, txt, s, col, o = {}) { const [x, y] = w.p(u, v + .3, o.o || .06); if (!NAP) { halo(x, y, s * txt.length * .5, col, warm() ? .75 : .3, .6); say(w, u, v, txt, s, mix(col, '#ffffff', warm() ? .55 : .25), { ...o, k: 'e' }); } else say(w, u, v, txt, s, '#6d6788', o); }
/* A clock face. The map paints the hands, so it tells the real time */
function clock(x, y, r, k = 'l', c = '#fffaf0') { circ(x, y, r + 2.4, '#3a2b4a', k); circ(x, y, r, NAP ? '#8d86a4' : warm() ? '#ffeeb8' : c, warm() && !NAP ? 'e' : k); for (let i = 0; i < 12; i++) { const g = i * Math.PI / 6; line([[x + Math.sin(g) * r * .8, y - Math.cos(g) * r * .8], [x + Math.sin(g) * r * .92, y - Math.cos(g) * r * .92]], '#3a2b4a', i % 3 ? 1 : 1.8); } live.push({ k: 'clock', x, y, r }); }
function barrel(x, y, s = 1) { const [a, b] = I(x, y); ell(a + 4, b, 13 * s, 5 * s, DARK, 'e', .16); path(`M${f(a - 9 * s)} ${f(b - 24 * s)}q${-4 * s} ${12 * s} 0 ${22 * s}q${9 * s} ${5 * s} ${18 * s} 0q${4 * s} ${-10 * s} 0 ${-22 * s}z`, '#a8683f', 'l'); ell(a, b - 24 * s, 9 * s, 4 * s, '#c98f52'); for (const d of [-18, -7]) stroke(`M${f(a - 11 * s)} ${f(b + d * s)}q${11 * s} ${6 * s} ${22 * s} 0`, '#4a3a4a', 2 * s, 'l'); }
/* An ordinary house from the shared parts. L is the length of the front, all sizes in grid steps */
function house(x0, y0, x1, y1, o) {
  const { g = 3.2, fl = 1, u = 2.6, wall = '#fbead2', trim = '#fffaf0', roofC = '#a8424a', rh = 2.4, n = 3, m = 2, ground = true } = o, h = g + fl * u, w = LW(x0, y1), r = RW(x1, y1), L = x1 - x0, D = y1 - y0;
  shadow(x0, y0, x1, y1, 2.6); box(x0, y0, x1, y1, 0, h, wall); fade([w.p(0, 0), w.p(L, 0), w.p(L, 1.4), w.p(0, 1.4)], '#5a2f5a00', '#5a2f5a33'); bump(w, 0, L, 0, .42, .08, '#cdbcc0'); bump(r, 0, D, 0, .42, .08, '#cdbcc0');
  if (ground) o.front?.(w, L, g, h); if (ground) for (let i = 0; i < m; i++) win(r, D * (i + .5) / m, 1, 1.2, 1.6, { trim, arch: o.arch });
  for (let k = 0; k < fl; k++) {
    const z = g + k * u; if (o.timber) { for (const [W, X] of [[w, L], [r, D]]) { bump(W, -.05, X + .05, z - .05, z + .16, .1, '#6b4640'); timber(W, X, z, z + u, W === w ? n : m); } } else { bump(w, -.05, L + .05, z - .05, z + .16, .14, trim); bump(r, -.05, D + .05, z - .05, z + .16, .14, trim); }
    for (let i = 0; i < n; i++) win(w, o.timber ? .1 + (L - .2) * (i + .5) / n : L * (i + .5) / n, z + .9, .9, u - 1.4, { trim, shut: o.shut, box: o.box && (o.box === 2 || i % 2 === k % 2), arch: o.arch, hood: o.hood }); for (let i = 0; i < m; i++) win(r, D * (i + .5) / m, z + .9, .9, u - 1.4, { trim, shut: o.shut, arch: o.arch, hood: o.hood });
  }
  dark([w.p(0, h), w.p(L, h), w.p(L, h - .5), w.p(0, h - .36)], .16); if (!o.timber) { bump(w, -.05, L + .05, h - .26, h, .2, trim); bump(r, -.05, D + .05, h - .26, h, .2, trim); }
  if (o.flat) { box(x0 - .1, y0 - .1, x1 + .1, y1 + .1, h, h + .35, trim, snow() ? '#ffffff' : mix(wall, DARK, .2)); return { w, r, L, D, h }; }
  const R = o.hip ? hip(x0, y0, x1, y1, h, rh, roofC) : roof(x0, y0, x1, y1, h, rh, roofC, wall, { timber: o.timber, oculus: o.oculus, verge: o.timber ? '#6b4640' : trim }); return { w, r, L, D, h, R };
}

/* ---------- Over the water ---------- */
/* A stone bridge along x, from x0 to x1. The water lies WATER lower than the ground. The near side goes to the front, so people walk behind its wall */
const WATER = -.85, hump = (x0, x1, rise) => x => { const t = Math.max(0, Math.min(1, (x - x0) / (x1 - x0))); return rise * Math.sin(Math.PI * t) ** 1.2; };
function bridge(x0, x1, y0, y1, o = {}) {
  const { a = x0 + 3, b = x1 - 3, n = 3, rise = 1.1, c = '#d99a86', top = '#e2cdbd', wall = .72, pier = .95 } = o, up = hump(x0, x1, rise), N = 28, xs = [...Array(N + 1)].map((_, i) => x0 + (x1 - x0) * i / N), trim = mix(c, '#ffffff', .45), cap = snow() ? '#ffffff' : trim;
  dark([I(a, y0, WATER), I(b, y0, WATER), I(b + 1.6, y1 - .6, WATER), I(a + 1.6, y1 - .6, WATER)], .16);
  poly([...xs.map(x => I(x, y0, up(x) + wall)), ...xs.slice().reverse().map(x => I(x, y0, up(x)))], c, 'l'); line(xs.map(x => I(x, y0, up(x) + wall)), cap, 5, 't');
  poly([...xs.map(x => I(x, y0, up(x))), ...xs.slice().reverse().map(x => I(x, y1, up(x)))], snow() ? '#eef2fb' : top, 't'); if (!snow()) { let d = ''; for (let i = 1; i < 34; i++) { const x = x0 + (x1 - x0) * i / 34, p = I(x, y0 + .1, up(x)), q = I(x, y1 - .1, up(x)); d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; } stroke(d, '#4a3560', 1, 'e', .13); }
  if (o.road) { poly([...xs.map(x => I(x, y0 + .7, up(x))), ...xs.slice().reverse().map(x => I(x, y1 - .7, up(x)))], snow() ? '#cfd3e2' : '#8f88a0', 't'); for (let i = 1; i < N; i += 3) line([I(xs[i], (y0 + y1) / 2, up(xs[i])), I(xs[i + 1], (y0 + y1) / 2, up(xs[i + 1]))], '#fff3dc', 2, 't'); }
  before(() => {
    const w = (b - a - pier * (n - 1)) / n, spans = [...Array(n)].map((_, i) => [a + i * (w + pier), a + i * (w + pier) + w]), low = x => x < a - .3 || x > b + .3 ? -.05 : WATER;
    poly([...xs.map(x => I(x, y1, up(x) + wall)), I(x1, y1, -.05), I(b + .35, y1, -.05), I(b + .35, y1, WATER), I(a - .35, y1, WATER), I(a - .35, y1, -.05), I(x0, y1, -.05)], c, 'l');
    let d = ''; for (let r = 0; r < 9; r++) { const z = WATER + .25 + r * .3; for (let i = 0; i < 40; i++) { const x = x0 + (x1 - x0) * (i + (r % 2) * .5) / 40; if (z > up(x) + wall - .15 || z < low(x) + .1) continue; const p = I(x, y1, z), q = I(x + (x1 - x0) / 44, y1, z); d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; } } stroke(d, mix(c, DARK, .45), 1, 'l', .35);
    for (const [p, q] of spans) {
      const m = (p + q) / 2, h = (q - p) / 2, H = up(m) - .3 - WATER, ar = (k = 0) => [...Array(17)].map((_, i) => { const t = Math.PI * i / 16; return I(m - (h + k) * Math.cos(t), y1, WATER + (H + k) * Math.sin(t)); });
      poly([...ar(.24), ...ar().reverse()], trim, 'l'); poly(ar(), snow() ? '#5d86a4' : '#3a728f', 't'); within(ar(), () => { poly([I(p, y1, WATER), I(p, y0, WATER), I(p, y0, WATER + H + 1), I(p, y1, WATER + H + 1)], mix(c, DARK, .45), 'r'); });
    }
    for (const [, q] of spans.slice(0, -1)) { const m = q + pier / 2, z = .1; poly([I(q, y1, WATER), I(m, y1 + .75, WATER), I(m, y1 + .75, z), I(q, y1, z)], mix(c, '#ffffff', .12), 'l'); poly([I(m, y1 + .75, WATER), I(q + pier, y1, WATER), I(q + pier, y1, z), I(m, y1 + .75, z)], c, 'r'); poly([I(q, y1, z), I(m, y1 + .75, z), I(q + pier, y1, z), I(m, y1, z + .45)], snow() ? '#ffffff' : trim, 't'); }
    line(xs.map(x => I(x, y1, up(x) + .05)), trim, 3, 'l'); line(xs.map(x => I(x, y1, up(x) + wall)), cap, 6, 't');
  });
  return up;
}
/* A piece of river, for a picture without the map around it */
const LAND = -46; // where the land behind it ends
function water(x0, x1) { const a = -40, b = 40; within([[-1200, LAND], [1200, LAND], [1200, 1200], [-1200, 1200]], () => stream(x0, x1, a, b)); }
function stream(x0, x1, a, b) { poly([I(x0, a), I(x1, a), I(x1, b), I(x0, b)], '#c9b4aa', 'r'); within([I(x0, a), I(x1, a), I(x1, b), I(x0, b)], () => { poly([I(x0, a, WATER), I(x1 + 2, a, WATER), I(x1 + 2, b, WATER), I(x0, b, WATER)], snow() ? '#8db9d4' : '#5fa6c4', 't'); for (let i = 0; i < 70; i++) { const [p, q] = I(x0 + 1 + noise(i) * (x1 - x0 - 1), a + noise(i + 40) * (b - a), WATER); stroke(`M${f(p)} ${f(q)}q14-6 28 0`, snow() ? '#d6e8f4' : '#a6d6e2', 2.5, 't'); } }); line([I(x0, a), I(x0, b)], '#efe2d4', 5, 't'); line([I(x1, a), I(x1, b)], '#efe2d4', 5, 't'); }

/* ---------- One place, ready to paint ---------- */
const ART = {};
/* o: up (picture * 10 + extras), light, season, dark, wave, step (how far its lock is, or -1), name ("das Café"), turn (degrees), mirror, alone (not on the map: a bridge then brings its own river) */
function art(place, o = {}) {
  T = o.light || 'day'; Q = o.season || 'summer'; NAP = !!o.dark; EVENT = o.event || ''; MAP = o.map ? { folk: [], parts: [], doors: [] } : null; SX = SY = 0; ops = []; live = []; front = []; aim(o.turn, o.mirror); SEED = [...place.id].reduce((n, x) => n * 1.7 + x.charCodeAt(0), 0) % 6.28;
  const a = ART[place.id], pic = Math.floor((o.up || 0) / 10), extra = (o.up || 0) % 10, locked = o.step >= 0, name = o.name || place.de, open = locked ? !a?.lock : !a || !pic && !a.plot; let hit = null;
  if (o.alone) a?.alone?.();
  if (open) { CityKit.wild(place, name, locked ? o.step : -1); hit = [1, 1.5, 13, 12.6, 1.5]; } else if (locked) a.lock(o.step); else if (!pic) a.plot(name);
  else { const got = a.draw(Math.min(pic, place.look.length), { extra: Math.min(3, extra), done: extra === 9, wave: !!o.wave }); if (Array.isArray(got)) hit = got; }
  const r = { ops, live, front, folk: MAP?.folk || [], parts: MAP?.parts || [], doors: MAP?.doors || [], hit: hit || a.hit, open: +open, top: a?.top || 460, high: open ? 4 : a?.high?.(pic) ?? (hit ? hit[4] + 2 : undefined), land: a?.alone ? LAND : PLOT * CY - 40 }; MAP = null; aim(); return r;
}
/* Round things and people look alike from all sides: the light stays on their left, also at a mirrored house */
const round = fn => (...a) => { const s = SW; SW = false; const r = fn(...a); SW = s; return r; };
tower = round(tower); tree = round(tree); fir = round(fir); person = round(person); dog = round(dog); table = round(table); lamp = round(lamp); planter = round(planter); board = round(board); streetSign = round(streetSign); snowman = round(snowman); barrel = round(barrel); { const wall = clock, post = round(clock); clock = (x, y, r, k, c) => k ? wall(x, y, r, k, c) : post(x, y, r, k, c); } // on a wall it is lit like the wall
/* What moves, painted over a picture. t is in seconds */
function cloud(ctx, m, t, wind) { // one flat cloud, as in the prints: its puffs grow, drift with the wind and shrink away
  for (const [k, dx, o] of [[1, 0, .8], [.62, -2.5, .75]]) { ctx.globalAlpha = o; ctx.fillStyle = k < 1 ? '#ffffff' : m.c; ctx.beginPath(); puffs(t, wind, (x, y, r) => { x += m.x + dx; y += m.y + dx; ctx.moveTo(x + r * k, y); ctx.arc(x, y, r * k, 0, 7); }); ctx.fill(); }
}
function puffs(t, wind, fn, n = Math.round(8 + 6 * wind)) { for (let i = 0; i < n; i++) { const u = ((t + i * 8.1 / n) % 8.1) / 8.1, r = (4 + 17 * u ** .7) * Math.min(1, u * 14) * Math.min(1, (1 - u) * 2.6) ** .7; if (r > 0) fn(wind * 92 * u ** 1.4 + 9 * u * Math.sin(i * 1.7 + t * .3), -108 * u ** .9, r); } }
/* The four sails of a windmill as lines: cloth, frame, spar. n: a wheel with so many plain blades instead */
/* Also a big wheel (cab: the colours of its cabins) and a carousel with chairs on chains (seats) */
function sails(m, t, put) {
  if (m.cab) { const n = m.cab.length, q = m.q || 1, all = m.cab.map((c, i) => { const g = t * m.v + i * 2 * Math.PI / n; return [m.x + Math.cos(g) * m.r * m.ax, m.y + Math.cos(g) * m.r * m.ay - Math.sin(g) * m.r, c]; }); for (const [a, b] of all) put(m.x, m.y, a, b, m.w || 2, m.c); put(m.x - .4, m.y, m.x + .4, m.y, m.hub || 12, m.c2); for (const [a, b, c] of all) { put(a, b, a, b + 6 * q, 1.8, m.c); put(a - 5 * q, b + 11 * q, a + 5 * q, b + 11 * q, 10 * q, c); put(a - 3.6 * q, b + 9.6 * q, a + 3.6 * q, b + 9.6 * q, 3.6 * q, m.lit); put(a - 6.4 * q, b + 5.4 * q, a + 6.4 * q, b + 5.4 * q, 2.6 * q, m.c2); } return; }
  if (m.seats) { const n = m.seats.length; let pole = 0; for (const [s, c, i] of m.seats.map((_, i) => { const g = t * m.v + i * 2 * Math.PI / n; return [Math.sin(g), Math.cos(g), i]; }).sort((a, b) => a[0] - b[0])) { if (s > 0 && !pole++) put(m.x, m.y, m.x, m.y + m.h + m.r * .3, m.w, m.c2); const a = m.x + c * m.r, b = m.y + s * m.r * .5 + m.h; for (const d of [-3, 3]) put(m.x + c * m.r * .66 + d, m.y + s * m.r * .33, a + d, b, 1.3, m.c); put(a - 4, b + 1, a + 4, b + 1, 3.4, m.c); if (m.ride) { put(a, b - 1, a, b - 9, 7, m.seats[i]); put(a - .4, b - 14, a + .4, b - 14, 6.4, m.skin); put(a + 3, b + 1, a + 5, b + 8, 2.6, '#3a2b4a'); } } return; }
  if (m.figs) { m.figs.map((c, i) => { const g = t * m.v + i * 2 * Math.PI / m.figs.length; return [Math.sin(g), Math.cos(g), c]; }).sort((a, b) => a[0] - b[0]).forEach(([s, c, col]) => { if (s < -.1) return; const a = m.x + c * m.r, b = m.y + s * m.r * .5, q = m.q || 1; put(a, b, a, b - 11 * q, 8 * q, col); put(a - 3 * q, b - 14 * q, a + 3 * q, b - 14 * q, 6 * q, m.skin); put(a - 3.8 * q, b - 18 * q, a + 3.8 * q, b - 18 * q, 3 * q, m.c); }); return; } // figures that walk round in a tower
  if (m.posts) { for (let i = 0; i < m.posts; i++) { const g = t * m.v + i * 2 * Math.PI / m.posts, s = Math.sin(g); if (s > 0) put(m.x + Math.cos(g) * m.r, m.y + s * m.r * .5, m.x + Math.cos(g) * m.r, m.y + s * m.r * .5 - m.h, m.w || 3, m.c); } return; } // the window bars of a round room that turns
  if (m.swing) { const g = m.swing * Math.sin(t * m.v), a = m.x + Math.sin(g) * m.r, b = m.y + Math.cos(g) * m.r; put(m.x, m.y, a, b, 1.8, m.c); for (let i = -4; i <= 4; i++) { const h = Math.sqrt(98 - i * i * 4.8); put(a - h, b + i * 2.2, a + h, b + i * 2.2, 2.7, m.c2); } put(a - 5, b - 4, a - .5, b - 4, 3.4, m.lit); return; } // a pendulum
  if (m.n) { for (let i = 0; i < m.n; i++) { const g = t * m.v + i * 2 * Math.PI / m.n, c = Math.cos(g), s = Math.sin(g); for (const [u, w] of [[1, 3], [.8, 5], [.5, 7]]) put(m.x, m.y, m.x + c * m.r * u, m.y + s * m.r * u, w, m.c); } return; } // a wind turbine
  for (let i = 0; i < 4; i++) { const g = t * m.v + i * Math.PI / 2, c = Math.cos(g), s = Math.sin(g), at = (u, v) => [m.x + (c * u - s * v) * m.r, m.y + (s * u + c * v) * m.r], l = (a, b, d, e, w, col) => put(...at(a, b), ...at(d, e), w, col); l(.24, .115, .98, .115, m.r * .17, m.c2); for (const u of [.24, .425, .61, .795, .98]) l(u, 0, u, .2, 2, m.c); l(.24, .2, .98, .2, 2.4, m.c); l(0, 0, 1, 0, 5, m.c); }
}
function paintLive(ctx, list, t, wind = .6) {
  for (const m of list) {
    if (m.k === 'smoke') cloud(ctx, m, t + Math.abs(m.x) % 7, wind);
    else if (m.k === 'wave') {
      const g = -.35 + .4 * Math.sin(t * 6), X = m.x - 9.5 * m.s, Y = m.y - 16 * m.s, rot = (x, y) => [m.x + (x - m.x) * Math.cos(g) - (y - m.y) * Math.sin(g), m.y + (x - m.x) * Math.sin(g) + (y - m.y) * Math.cos(g)], [a, b] = rot(X, Y); ctx.globalAlpha = 1; ctx.lineCap = 'round';
      ctx.strokeStyle = m.c; ctx.lineWidth = 4.2 * m.s; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(a, b); ctx.stroke(); ctx.fillStyle = m.skin; ctx.beginPath(); ctx.arc(a, b, 2.8 * m.s, 0, 7); ctx.fill();
      ctx.strokeStyle = '#ffe39a'; ctx.lineWidth = 2.6; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(a, b, 9 * m.s, d < 0 ? 3.5 : 4.9, d < 0 ? 4.4 : 5.8); ctx.stroke(); }
    } else if (m.k === 'flag') {
      const n = m.c.length, W = 30 * m.s, H = 18 * m.s; ctx.globalAlpha = 1; for (let k = 0; k < n; k++) { ctx.fillStyle = m.c[k]; ctx.beginPath(); for (let i = 0; i <= 8; i++) { const x = W * i / 8, y = H * k / n + Math.sin(t * 4 - i * .7) * 2.2 * i / 8; i ? ctx.lineTo(m.x + x, m.y + y) : ctx.moveTo(m.x, m.y + H * k / n); } for (let i = 8; i >= 0; i--) ctx.lineTo(m.x + W * i / 8, m.y + H * (k + 1) / n + Math.sin(t * 4 - i * .7) * 2.2 * i / 8 + .4); ctx.fill(); }
      if (n === 2 && m.c[0] === m.c[1]) { ctx.fillStyle = '#ffd84f'; for (let i = 0; i < 12; i++) { const g = i * Math.PI / 6, x = W / 2 + H * .3 * Math.sin(g); ctx.beginPath(); ctx.arc(m.x + x, m.y + H / 2 - H * .3 * Math.cos(g) + Math.sin(t * 4 - x / W * 5.6) * 2.2 * x / W, 1.15 * m.s, 0, 7); ctx.fill(); } } // the same colour twice: the flag of Europe
    } else if (m.k === 'water') { ctx.strokeStyle = m.c; ctx.lineWidth = m.w || 2; for (let i = 0; i < m.n; i++) { const g = 2 * Math.PI * i / m.n, u = (t * .9 + i * .37) % 1; ctx.globalAlpha = .75; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.quadraticCurveTo(m.x + Math.cos(g) * m.r * .55, m.y - m.h, m.x + Math.cos(g) * m.r, m.y + m.d + Math.sin(g) * m.r * .5); ctx.stroke(); ctx.globalAlpha = .9 * (1 - u); ctx.fillStyle = m.c; const v = 1 - u; ctx.beginPath(); ctx.arc(m.x + Math.cos(g) * m.r * u, m.y - 4 * m.h * .5 * u * v + (m.d + Math.sin(g) * m.r * .5) * u, 1.8, 0, 7); ctx.fill(); } }
    else if (m.k === 'note') { const u = (t * .28 + m.p) % 1; ctx.globalAlpha = Math.sin(Math.PI * u); ctx.fillStyle = m.c; ctx.font = `700 ${m.s || 20}px Vollkorn, Georgia, serif`; ctx.textAlign = 'center'; ctx.fillText(m.txt, m.x + 9 * Math.sin(u * 7 + m.p * 6) + (m.dx || 0) * u, m.y - 58 * u); }
    else if (m.k === 'clock') { const d = new Date(), h = (d.getHours() % 12 + d.getMinutes() / 60) * Math.PI / 6, n = d.getMinutes() * Math.PI / 30; ctx.globalAlpha = 1; ctx.strokeStyle = '#2c1c40'; ctx.lineCap = 'round'; for (const [g, l, w] of [[h, .5, .17], [n, .76, .11]]) { ctx.lineWidth = Math.max(1.2, m.r * w); ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x + Math.sin(g) * m.r * l, m.y - Math.cos(g) * m.r * l); ctx.stroke(); } }
    else if (m.k === 'sails') { ctx.globalAlpha = 1; ctx.lineCap = 'butt'; sails(m, t, (x0, y0, x1, y1, w, c) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); }); ctx.lineCap = 'round'; }
    else if (m.k === 'blink') { ctx.globalAlpha = Math.sin(t * m.v + m.p) > (m.at ?? 0) ? 1 : m.low ?? .25; ctx.fillStyle = m.c; if (m.r) { ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 7); ctx.fill(); } else { const h = m.h * (.35 + .65 * Math.abs(Math.sin(t * m.v + m.p))); ctx.globalAlpha = 1; ctx.fillRect(m.x, m.y - h, m.w, h); } }
  }
  ctx.globalAlpha = 1;
}
return {
  CX, CY, CZ, PLOT, DARK, LIGHTS, get MIRR() { return MIR; }, SEASONS, SKY, LIGHT, FLOWER, GREEN, LAWN, LEAF, ART, get T() { return T; }, get Q() { return Q; }, get NAP() { return NAP; }, set NAP(v) { NAP = v; }, move: m => live.push(m), get map() { return !!MAP; }, get event() { return EVENT; }, set CLOSED(v) { CLOSED = v; }, set AWAY(v) { AWAY = v; }, start(light, season, dark = false, turn = 0, mirror = false) { MAP = null; T = light; Q = season; NAP = dark; SX = SY = 0; ops = []; live = []; front = []; aim(turn, mirror); return { ops, live, front }; },
  canvas, puffs, sails, sees, slope, mix, lit, noise, snow, warm, I, aim, at, within, before, patch, f, poly, dark, line, circ, ell, path, stroke, fade, halo, paintOps, paintLive, room, box, snowTop, shadow, LW, RW, rect, bump, arch, say, write, glass, flowers, win, awning, door, timber, roof, hip, dormer, chimney, tower, finial, spire,
  tree, fir, person, dog, table, longTable, lamp, lights, bunting, planter, board, bench, crate, flag, streetSign, snowman, hedge, pave, lawn, scene, house, gable, vault, bricks, neon, clock, barrel, art, bridge, water, hump, WATER,
};
})();
/* For the tests and the map: the picture of a place */
const cityArt = (place, o) => CityKit.art(place, o);
