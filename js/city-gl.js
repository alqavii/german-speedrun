/* Puts the city on the screen with the graphics card. All pictures lie on a few large sheets, and a whole frame is one single order to the card: a list of rectangles, each with a piece of a sheet.
   Pictures come from js/city-paint.js, which works on a thread of its own (js/city-worker.js). Until one arrives, the nearest size of it does. What nobody has looked at for a while gives its room back.
   Positions here are pixels of the screen. js/city-view.js and js/city-life.js decide what is drawn. */
const CityGL = (() => {
const SIDE = 2048, STEP = 44, PLAIN = 0xff808080 | 0; // tint: 0x80 is the picture as it is, more is brighter
let gl = null, prog = null, size = null, bytes = null, F = null, U = null, I = null, buf = null, vao = null, room = 0, n = 0, W = 0, H = 0, frame = 0, most = 6, wake = () => { }, wide = true;

/* ---------- The card ---------- */
const VERT = `#version 300 es
layout(location=0) in vec2 c; layout(location=1) in vec2 o; layout(location=2) in vec4 m; layout(location=3) in vec4 r; layout(location=4) in vec4 t; layout(location=5) in vec4 h; layout(location=6) in float p;
uniform vec2 s; out highp vec2 v; flat out int q; out vec4 a; out vec4 b;
void main() { vec2 d = o + m.xy * c.x + m.zw * c.y; gl_Position = vec4(d.x * s.x - 1., 1. - d.y * s.y, 0., 1.); v = mix(r.xy, r.zw, c) / 32768.; q = int(p); a = t; b = h; }`;
const frag = k => `#version 300 es
precision mediump float; uniform sampler2D u[${k}]; in highp vec2 v; flat in int q; in vec4 a; in vec4 b; out vec4 o;
void main() { vec4 c; switch (q) { ${[...Array(k)].map((_, i) => `case ${i}: c = textureLod(u[${i}], v, 0.); break;`).join(' ')} default: c = vec4(0.); } o = vec4(mix(c.rgb * a.rgb * 1.9921875, b.rgb * c.a, b.a), c.a) * a.a; }`; // b: a colour to fade towards, as far as b.a says
function build() {
  const k = Math.min(16, gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS)), make = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; }; prog = gl.createProgram(); gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, make(gl.FRAGMENT_SHADER, frag(k))); gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
  gl.useProgram(prog); size = gl.getUniformLocation(prog, 's'); gl.uniform1iv(gl.getUniformLocation(prog, 'u'), [...Array(k).keys()]); vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  for (const [i, c, type, even, at] of [[1, 2, gl.FLOAT, false, 0], [2, 4, gl.FLOAT, false, 8], [3, 4, gl.UNSIGNED_SHORT, false, 24], [4, 4, gl.UNSIGNED_BYTE, true, 32], [5, 4, gl.UNSIGNED_BYTE, true, 36], [6, 1, gl.UNSIGNED_SHORT, false, 40]]) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, c, type, even, STEP, at); gl.vertexAttribDivisor(i, 1); }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); return true;
}
/* Gives back false where there is no such card. o: { files, city, font, wake, local } */
function start(cv, o) {
  gl = cv.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false }); if (!gl || !build()) { gl = null; return false; } order = o; wake = o.wake; if (!room) grow();
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); wide = false; empty(true); }); cv.addEventListener('webglcontextrestored', () => { wide = build(); wake(); }); return true;
}
function grow() { room = room * 2 || 4096; const old = bytes; bytes = new ArrayBuffer(room * STEP); if (old) new Uint8Array(bytes).set(new Uint8Array(old)); F = new Float32Array(bytes); U = new Uint16Array(bytes); I = new Int32Array(bytes); }

/* ---------- The sheets. Each has rows of a fixed height, and in a row lies one picture next to the other ---------- */
const TALL = [12, 16, 24, 32, 40, 48, 64, 80, 96, 112, 128, 160, 192, 224, 256, 304, 352, 432, 512, 640, 768, 896, 1024, 1280, 1536, 1792, 2048], sheets = [];
const give = (l, at, len) => { let i = 0; while (i < l.length && l[i][0] < at) i++; l.splice(i, 0, [at, len]); if (l[i + 1] && at + len === l[i + 1][0]) { l[i][1] += l[i + 1][1]; l.splice(i + 1, 1); } if (i && l[i - 1][0] + l[i - 1][1] === at) { l[i - 1][1] += l[i][1]; l.splice(i, 1); } }; // a free stretch goes back and grows together with its neighbours
function take(w, h) {
  const tall = TALL.find(x => x >= h), cut = (s, r) => { const g = r.free.filter(g => g[1] >= w).sort((a, b) => a[1] - b[1])[0]; if (!g) return null; const x = g[0]; g[0] += w; g[1] -= w; if (!g[1]) r.free.splice(r.free.indexOf(g), 1); r.used++; return { s, r, x, y: r.y, len: w }; };
  const near = TALL[TALL.indexOf(tall) + 1]; for (const h of [tall, near]) for (const s of sheets) for (const r of s && !s.shut && s.rows || []) if (r.h === h) { const a = cut(s, r); if (a) return a; }
  for (const s of sheets) { const g = s && !s.shut && s.gaps.find(g => g[1] >= tall); if (!g) continue; const r = { y: g[0], h: tall, free: [[0, SIDE]], used: 0 }; g[0] += tall; g[1] -= tall; if (!g[1]) s.gaps.splice(s.gaps.indexOf(g), 1); s.rows.push(r); return cut(s, r); }
  return null;
}
function drop(a) { const { s, r } = a; r.used--; if (r.used) return give(r.free, a.x, a.len); s.rows.splice(s.rows.indexOf(r), 1); give(s.gaps, r.y, r.h); }
let dock = null; const from = (tex, fn) => { dock ||= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, dock); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); fn(); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, null, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null); };
const count = () => sheets.reduce((n, s) => n + !!s, 0), taken = s => s.rows.reduce((n, r) => n + r.h * (SIDE - r.free.reduce((m, g) => m + g[1], 0)), 0);
/* A new sheet is wiped by the card itself. Otherwise the browser does it with a buffer of the same size, keeps that, and every sheet costs twice its memory */
function more(limit = most) { let i = 0; while (sheets[i]) i++; if (i >= Math.min(16, limit) || !gl) return false; const tex = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, SIDE, SIDE); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  from(tex, () => { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }); sheets[i] = { i, tex, rows: [], gaps: [[0, SIDE]] }; return true; }

/* ---------- Pictures. One key is one thing in one look, times its size; sizes go in steps of a third of an octave ---------- */
let full = -999; const shots = new Map(), sizes = new Map(), asks = new Map(), away = new Set(); let come = [];
let soft = .95; const level = z => Math.ceil(Math.log2(z * soft) * 3 - 1e-6), scale = q => 2 ** (q / 3);
/* The picture `what` in size q, or the nearest there is, or null. job says how to paint it; it is ordered when it is missing. rank: 0 is most urgent. calm false: take what there is, as long as it is not far off */
function face(what, q, job, rank = 0, calm = true) {
  const s = shots.get(what + '@' + q); if (s) { s.used = frame; return s; } const l = sizes.get(what); let best = null; if (l) for (const x of l) if (!best || (x.q > q ? best.q < q || x.q < best.q : best.q < q && x.q > best.q)) best = x;
  if (best) best.used = frame; if (best && frame - full < 12) return best; if (!best || calm || best.q - q > 3 || q - best.q > 2) want(what, q, job, best ? rank + 1 : rank); return best;
}
function want(what, q, job, rank, keep) { const key = what + '@' + q; if (shots.has(key) || away.has(key)) return false; const a = asks.get(key); if (a) { a.rank = Math.min(a.at === frame ? a.rank : 99, rank); a.at = frame; } else asks.set(key, { key, what, q, job, rank, at: frame, keep }); return true; }
const has = (what, q) => shots.get(what + '@' + q) || null;
function forget(s) { for (const b of s.bits) drop(b.slot); shots.delete(s.key); s.gone = true; const l = sizes.get(s.what); l.delete(s); if (!l.size) sizes.delete(s.what); }
/* Finds room, if need be by giving up what has not been looked at for longest */
function lay(w, h, rank = 0) { // what is only painted in advance never pushes out anything else that is in or near the picture
  let a = take(w, h); if (a) return a; if (more()) return take(w, h); const old = [...shots.values()].filter(s => !s.keep && s.used < frame - 1 && (rank < 2 || s.near < frame - 1)).sort((a, b) => a.used - b.used);
  for (const s of old) { forget(s); if ((a = take(w, h))) return a; } if (rank < 2 && more(rank < 1 ? 16 : most + 2)) return take(w, h); full = frame; return null;
}
function land({ ask, bits, info }) {
  const s = { key: ask.key, what: ask.what, q: ask.q, keep: ask.keep, info, used: frame, near: frame, bits: [] }; away.delete(ask.key); if (!gl || !wide || shots.has(ask.key)) { for (const b of bits) b.pic?.close?.(); return 0; } let px = 0;
  for (const { pic, cv, pw, ph, ...b } of bits) { const src = pic || cv, w = pw || cv.width, h = ph || cv.height, slot = lay(w, h, ask.rank); if (!slot) { for (const b of s.bits) drop(b.slot); for (const b of bits) b.pic?.close?.(); return px; } gl.activeTexture(gl.TEXTURE0 + slot.s.i); gl.texSubImage2D(gl.TEXTURE_2D, 0, slot.x, slot.y, gl.RGBA, gl.UNSIGNED_BYTE, src); pic?.close?.(); if (cv) cv.width = 0; s.bits.push({ ...b, slot, i: slot.s.i, x: slot.x, y: slot.y, pw: w, ph: h }); px += w * h; }
  shots.set(s.key, s); (sizes.get(s.what) || sizes.set(s.what, new Set()).get(s.what)).add(s); return px;
}

/* ---------- The painter ---------- */
let order = null, hand = null, ready = false, load = 0, alone = false;
function hire() { // one thread of its own, or the page itself
  if (hand || alone) return; if (order.local || typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') { alone = true; return; }
  const fail = () => { alone = true; hand = null; for (const [, a] of sent) asks.set(a.key, a); sent.clear(); away.clear(); load = 0; wake(); };
  try { hand = new Worker(order.url || 'js/city-worker.js'); hand.onerror = e => { e.preventDefault?.(); console.warn('city: painting on the page, ' + (e.message || 'no thread')); hand?.terminate(); fail(); }; hand.onmessage = hear; hand.postMessage({ files: order.files, city: order.city, font: order.font }); const mine = hand; setTimeout(() => { if (hand === mine && !ready) { mine.terminate(); fail(); } }, 5000); } catch { fail(); }
}
const sent = new Map();
function hear({ data: m }) { if (m.ready) ready = true; else if (m.letters) order.letters?.(); else { load--; const ask = sent.get(m.key); sent.delete(m.key); if (ask) come.push({ ask, bits: m.bits, info: m.info }); feed(0); } wake(); }
/* Hands out the most urgent orders. Orders nobody has repeated since the last frame are void, unless they are meant to be kept */
function feed(ms) {
  hire(); const t0 = performance.now(); if (!alone && !ready) return; let first = true;
  while (asks.size && (alone ? first || performance.now() - t0 < ms : load < 4 && come.length < 40)) {
    let a = null; for (const x of asks.values()) { if (x.at < frame - 1 && !x.keep) { asks.delete(x.key); continue; } if (!a || x.rank < a.rank) a = x; } if (!a) return; if (alone && ms < 0) return; first = false;
    asks.delete(a.key); away.add(a.key); const job = { ...a.job, z: scale(a.q) }; if (alone) { const r = CityPaint.run(job); come.push({ ask: a, bits: r.bits, info: r.info }); } else { load++; sent.set(a.key, a); hand.postMessage({ key: a.key, job }); }
  }
}
/* What has arrived goes onto the sheets, only so much in one frame */
function unpack(px) { while (come.length && px > 0) px -= land(come.shift()) + 2e4; }

/* ---------- One frame ---------- */
function begin(w, h, ground, px = 1.6e6) { frame++; W = w; H = h; n = 0; most = Math.max(4, Math.min(11, Math.round(3.6 + w * h / 1.1e6))); pack(); unpack(px); gl.viewport(0, 0, w, h); const c = [16, 8, 0].map(s => (parseInt(ground.slice(1), 16) >> s & 255) / 255); gl.clearColor(...c, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
function quad(i, x, y, w, h, ox, oy, ax, ay, bx, by, tint, haze) { if (n === room) grow(); const k = n++ * 11, u = k * 2 + 12; F[k] = ox; F[k + 1] = oy; F[k + 2] = ax; F[k + 3] = ay; F[k + 4] = bx; F[k + 5] = by; U[u] = x * 16; U[u + 1] = y * 16; U[u + 2] = (x + w) * 16; U[u + 3] = (y + h) * 16; I[k + 8] = tint; I[k + 9] = haze; I[k + 10] = i; }
/* One picture. x, y: where the point it hangs on is; k: pixels to a point of the map. f: the page of a flip book. ky: when it is stretched upwards */
function put(b, x, y, k, tint = PLAIN, haze = 0, f = 0, ky = k) {
  const X = x + b.l * k, Y = y + b.t * ky, w = b.w * k, h = b.h * ky; if (X > W || Y > H || X + w < 0 || Y + h < 0) return; const u = b.cols ? b.fw : b.pw, v = b.cols ? b.fh : b.ph, p = w / u / 2, r = h / v / 2; // half a pixel less on every side, or the neighbour on the sheet shines in
  quad(b.i, b.x + .5 + (b.cols ? f % b.cols * u : 0), b.y + .5 + (b.cols ? Math.floor(f / b.cols) * v : 0), u - 1, v - 1, X + p, Y + r, w - 2 * p, 0, 0, h - 2 * r, tint, haze);
}
/* A colour as a tint for white pictures, and as a haze */
const tones = new Map(), tone = c => { let v = tones.get(c); if (v === undefined) { v = parseInt(c.slice(1), 16); v = (v & 255) << 16 | v & 0xff00 | v >> 16; tones.set(c, v); } return v; }, tinted = (c, o = 1) => tone(c) >> 1 & 0x7f7f7f | Math.round(o * 255) << 24, fade = (o, light = 1) => { const v = Math.min(255, Math.round(128 * light)); return v | v << 8 | v << 16 | Math.round(o * 255) << 24; }, haze = (c, o) => tone(c) | Math.round(o * 255) << 24;
const DOTS = [2, 3, 5, 8, 12, 18, 27, 40, 60, 90, 140, 230], dots = r => { let q = 0; while (q < DOTS.length - 1 && DOTS[q] < r) q++; let s = has('dot', q); if (s) { s.used = frame; return s.bits[0]; } want('dot', q, { k: 'dot', r: DOTS[q] }, 0, true); for (const x of sizes.get('dot') || []) s = x; return s?.bits[0]; };
function dot(x, y, r, tint, ry = r, turn = 0) { if (x + r < 0 || y + r < 0 || x - r > W || y - r > H) return; const b = dots(r); if (!b) return; const e = (1 + 2 / b.r) * (1 - 1 / b.pw), c = Math.cos(turn), s = Math.sin(turn), ax = 2 * r * e * c, ay = 2 * r * e * s, bx = -2 * ry * e * s, by = 2 * ry * e * c; quad(b.i, b.x + .5, b.y + .5, b.pw - 1, b.ph - 1, x - (ax + bx) / 2, y - (ay + by) / 2, ax, ay, bx, by, tint, 0); }
/* A line with round ends: the two halves of a dot, and its middle drawn out */
function line(x0, y0, x1, y1, w, tint) {
  const b = dots(w / 2), L = Math.hypot(x1 - x0, y1 - y0); if (!b) return; if (L < .5) return dot(x0, y0, w / 2, tint); const r = w / 2 * (1 + 2 / b.r) * (1 - 1 / b.pw), dx = (x1 - x0) / L, dy = (y1 - y0) / L, bx = -dy * 2 * r, by = dx * 2 * r, m = b.pw / 2, Y = b.y + .5, H = b.ph - 1, sx = dy * r, sy = -dx * r; // half a pixel less at the edges here too
  quad(b.i, b.x + .5, Y, m - .5, H, x0 + sx - dx * r, y0 + sy - dy * r, dx * r, dy * r, bx, by, tint, 0); quad(b.i, b.x + m, Y, 0, H, x0 + sx, y0 + sy, x1 - x0, y1 - y0, bx, by, tint, 0); quad(b.i, b.x + m, Y, m - .5, H, x1 + sx, y1 + sy, dx * r, dy * r, bx, by, tint, 0);
}
const stretch = (b, x, y, w, h, tint = PLAIN) => quad(b.i, b.x + 1, b.y + 1, b.pw - 2, b.ph - 2, x, y, w, 0, 0, h, tint, 0);
function end(ms = 6) {
  if (n) { gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(bytes, 0, n * STEP), gl.STREAM_DRAW); gl.uniform2f(size, 2 / W, 2 / H); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); } feed(ms); if (frame % 120 === 0) tidy();
}
/* Wide looks around leave the sheets full of holes. Then the emptiest one is cleared out, a few pictures in each frame: the card copies them to the others, nothing is painted again */
let leaving = null, later = 0;
function pack() {
  if (!leaving) { if (frame < later) return; const l = sheets.filter(Boolean), full = l.reduce((n, s) => n + taken(s), 0), over = l.length > most; if (l.length < 2 || !over && (frame % 90 || full > (l.length - 1) * SIDE * SIDE * .72)) return; if (over) tidy(40); leaving = l.filter(s => s.rows.length).sort((a, b) => taken(a) - taken(b))[0]; if (!leaving) return tidy(); leaving.shut = true; }
  const s = leaving; let px = 0, stuck = false; if (strip?.slot.s === s) { const slot = take(1024, 512); if (slot) { drop(strip.slot); strip.slot = slot; } else stuck = true; }
  if (!stuck) from(s.tex, () => { for (const x of shots.values()) { for (const b of x.bits) { if (b.slot.s !== s) continue; const to = take(b.pw, b.ph); if (!to) { stuck = true; return; } gl.activeTexture(gl.TEXTURE0 + to.s.i); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, to.x, to.y, b.x, b.y, b.pw, b.ph); drop(b.slot); b.slot = to; b.i = to.s.i; b.x = to.x; b.y = to.y; px += b.pw * b.ph; } if (px > 1.2e6) return; } });
  if (!s.rows.length) { if (sheets[s.i] === s) { gl.deleteTexture(s.tex); sheets[s.i] = null; } leaving = null; } else if (stuck) { s.shut = false; leaving = null; later = frame + 45; }
}
/* Gives back what has not been seen for a while, and every sheet that is empty */
function tidy(idle = 600) { for (const s of [...shots.values()]) if (!s.keep && s.used < frame - idle) forget(s); let kept = 0; sheets.forEach((s, i) => { if (s && !s.rows.length && kept++) { gl.deleteTexture(s.tex); sheets[i] = null; } }); }

/* ---------- A strip for everything that is painted anew in every frame: people who wave, talk or play ---------- */
let strip = null;
function fresh(w, h) { // room for one of them: the canvas to paint on, and the picture to put
  w = Math.ceil(w); h = Math.ceil(h); if (!strip || strip.lost) { const slot = lay(1024, 512); if (!slot) return null; const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512; strip = { slot, cv, g: cv.getContext('2d', { willReadFrequently: true }), x: 0, y: 0, h: 0, at: frame }; }
  if (strip.at !== frame) Object.assign(strip, { x: 0, y: 0, h: 0, at: frame, dirty: 0 }); if (strip.x + w > 1024) { strip.x = 0; strip.y += strip.h; strip.h = 0; } if (strip.y + h > 512) return null; const x = strip.x, y = strip.y; strip.x += w; strip.h = Math.max(strip.h, h); strip.dirty = strip.y + strip.h; strip.g.setTransform(1, 0, 0, 1, 0, 0); strip.g.clearRect(x, y, w, h); return { g: strip.g, x, y, bit: { i: strip.slot.s.i, x: strip.slot.x + x, y: strip.slot.y + y, pw: w, ph: h } };
}
const fixed = () => { if (!strip?.dirty || strip.at !== frame) return; gl.activeTexture(gl.TEXTURE0 + strip.slot.s.i); gl.texSubImage2D(gl.TEXTURE_2D, 0, strip.slot.x, strip.slot.y, 1024, strip.dirty, gl.RGBA, gl.UNSIGNED_BYTE, strip.cv); };

/* Pictures that were to be kept, but belong to another hour or season */
const loosen = test => { for (const s of shots.values()) if (s.keep && s.what !== 'dot' && !test(s.what)) s.keep = false; };
/* Gives everything back: nobody is looking at the city any more */
function empty(lost) { for (const s of [...shots.values()]) forget(s); asks.clear(); for (const c of come) for (const b of c.bits) b.pic?.close?.(); come = []; if (strip) { drop(strip.slot); strip.cv.width = 0; strip = null; } sheets.forEach((s, i) => { if (s && !lost) gl.deleteTexture(s.tex); sheets[i] = null; }); sheets.length = 0; leaving = null; if (lost) dock = null; else gl?.flush(); away.clear(); sent.clear(); if (hand) { hand.terminate(); hand = null; ready = false; load = 0; } }
return { set soft(v) { soft = v; }, start, hire, begin, end(ms) { fixed(); end(ms); }, face, want, has, level, scale, put, quad, stretch, dot, line, tinted, fade, haze, fresh, loosen, empty, PLAIN, get on() { return !!gl && wide; }, hold: s => { if (!s || s.gone) return null; s.used = s.near = frame; return s; }, get full() { return frame - full < 90; }, near: s => { s.near = frame; }, get waiting() { return asks.size + away.size + come.length; }, urgent: () => { for (const a of asks.values()) if (a.rank < 1 && a.at >= frame - 1) return true; for (const a of sent.values()) if (a.rank < 1) return true; return come.some(c => c.ask.rank < 1); }, // something in view has no picture at all yet
  get facts() { return { sheets: sheets.filter(Boolean).length, most, shots: shots.size, drawn: n, asks: asks.size, alone, frame, get kinds() { const o = {}; for (const s of shots.values()) { const k = (s.keep ? 'keep ' : '') + (/^g(day|morning|evening|night)/.test(s.what) ? 'ground' : /^(man|thing|dot|hill|alp)/.exec(s.what)?.[0] || 'cell'); let n = 0; for (const b of s.bits) n += b.pw * b.ph; o[k] = Math.round(((o[k] || 0) + n / 1e6) * 100) / 100; } return o; } }; } };
})();
