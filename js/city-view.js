/* The City page: the map, the list of places, and the sheets that open when you tap one. It is a menu: practising itself happens on Play.
   The rules are in js/city.js, the plan of the ground in js/city-map.js, the pictures in js/city-draw.js and the files next to it, and everything that moves in js/city-life.js. js/city-gl.js puts it on the screen. app.js fills CITY_APP.
   For looking around, nothing of it is saved: #city?all opens every door, #city?p35 shows the city at 35 percent of the whole way from A1 to C1, #city?winter,night,39 sets season, light and how far every place is built, s3 how many steps the three zones have got, and xmas puts the Christmas market on the square. */
const CITY_APP = { state: () => ({}), $: id => document.getElementById(id) };
const CityMap = (() => {
const K = CityKit, P = CityPlan, L = CityLife, GL = CityGL, { CX, CY, PLOT, LIGHTS, SEASONS } = K, { WORLD, NAMES } = P, $ = id => document.getElementById(id), S = () => CITY_APP.state();
/* The city moves unless you stop it with its own button. It does not follow the setting of the computer: Windows without window animations would freeze it for good, and nobody would know why */
const quiet = () => S().set?.still === true;

/* ---------- Everything that stands in the city, from back to front (js/city-map.js, js/city-paint.js). A place has .place, the rest is houses, trees and lamps ---------- */
const HALF = PLOT * CY; let cells = [], bridge = null, span = null, room = null; // room: left, right, top and bottom of every cell, one after the other, because every frame asks for all of them
function settle() { cells = CityPaint.cells; room = new Float32Array(cells.length * 4); cells.forEach((c, i) => room.set([c.X - c.far[0], c.X + c.far[0], c.Y - c.far[1], c.Y + c.far[2]], i * 4)); bridge = cells.find(c => c.place?.id === 'bridge'); span = cells.find(c => c.kind === 'span'); }

/* ---------- Light, season, weather: from the clock and the date ---------- */
let light = 'day', season = 'summer', weather = 'clear', event = '', look = {}, only = '', built = 0; const zone = {}, open = {}, before = {}; // zone: how far the way to each zone is. before: how a place looked until it has grown in front of you
const asked = () => { const l = (location.hash.split('?')[1] || '').split(','); return { all: l.includes('all'), light: l.find(x => LIGHTS.includes(x)), season: l.find(x => SEASONS.includes(x)), weather: l.find(x => ['clear', 'rain', 'snow', 'leaves', 'petals'].includes(x)), up: +l.find(x => /^\d\d$/.test(x)) || 0, bare: l.includes('0'), step: +(l.find(x => /^s\d$/.test(x)) || 's-1').slice(1), event: l.includes('xmas') ? 'xmas' : '', part: l.some(x => /^p\d+$/.test(x)) ? Math.min(1, l.find(x => /^p\d+$/.test(x)).slice(1) / 100) : -1 }; };
/* The city at some part of the whole way, 0 to 1: when each level is learned, and how far a place is by then */
const PART = { A1: [0, .2], A2: [.2, .42], B1: [.42, .68], B2: [.68, .9], C1: [.9, 1] }, metAt = n => { const [a, b] = n.split(':'); return PART[a === 'g' ? PATTERNS.find(p => p.id === b)?.level : b]?.[1] ?? 1; };
const upAt = (t, part) => { let up = 0; const s = [...t.id].reduce((n, x) => n * 1.7 + x.charCodeAt(0), 0) % 97; t.lv.forEach((l, i) => { const [a, b] = PART[l], from = a + (b - a) * K.noise(s + i * 9) * .75; if (part > from) up = 10 * (i + 1) + Math.min(3, Math.floor((part - from) / (b - a) * 5)); }); return part >= 1 ? 10 * t.lv.length + 9 : up; };
const hourNow = () => { const q = asked().light, d = new Date(); return q && q !== lightAt() ? { morning: 8, day: 12.5, evening: 18.6, night: 22.6 }[q] : d.getHours() + d.getMinutes() / 60; };
/* Ordinary houses wake up and go to bed one after the other */
const asleep = n => { const h = hourNow(), k = K.noise(n * 2.3 + 1); return light === 'morning' ? h < 6 + 2.4 * k : light === 'evening' ? h < 17 + 2.4 * k : light === 'night' && k > (h >= 20 ? .9 - .24 * (h - 21) : h < 5 ? .14 : .3); };
const lightAt = (h = new Date().getHours()) => h < 6 || h >= 21 ? 'night' : h < 10 ? 'morning' : h < 17 ? 'day' : 'evening';
const seasonAt = (m = new Date().getMonth()) => SEASONS[m < 2 || m > 10 ? 3 : m < 5 ? 0 : m < 8 ? 1 : 2];
function weatherAt(q, d = new Date()) { const n = K.noise(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()); return q === 'winter' ? (n < .72 ? 'snow' : 'clear') : q === 'spring' ? (n < .5 ? 'petals' : n < .72 ? 'rain' : 'clear') : q === 'autumn' ? (n < .6 ? 'leaves' : n < .85 ? 'rain' : 'clear') : n < .16 ? 'rain' : 'clear'; }
/* How every place looks right now */
function readState() {
  const q = asked(), st = S(), care = cityNeglect(st); light = q.light || lightAt(); season = q.season || seasonAt(); weather = q.weather || weatherAt(season); event = q.event || (!q.season && new Date().getMonth() === 11 ? 'xmas' : ''); look = {};
  for (const a of Object.values(CITY.areas)) { const l = cityLock(st, a); if (!l) continue; const n = l.need.length, step = q.all ? n : q.part >= 0 ? a.need.filter(x => q.part >= metAt(x)).length : q.step >= 0 ? Math.min(n, q.step) : l.step, pics = CityRides.steps[a.id], free = q.all || (q.part >= 0 || q.step >= 0 ? step === n : l.open); open[a.id] = free; zone[a.id] = { step, n, open: free, pic: free ? pics - 1 : Math.floor(step / n * (pics - 1) + 1e-9) }; }
  for (const t of CITY.list) {
    if (q.part >= 0) { const own = t.need.length && !q.all ? t.need.filter(x => q.part >= metAt(x)).length : -1, shut = open[t.area] === false ? t.area : own >= 0 && own < t.need.length ? t.id : ''; look[t.id] = { up: shut ? 0 : upAt(t, q.part), shut, step: shut === t.id ? own : -1, dark: false, wave: false }; continue; }
    let shut = !q.all && cityShut(st, t); if (shut === t.area && open[shut]) shut = ''; const top = 10 * t.look.length + 9, up = q.bare ? 0 : q.up ? Math.min(q.up, top) : before[t.id] ?? cityUp(st, t);
    look[t.id] = { up, shut, step: shut === t.id && !q.up ? cityLock(st, t).step : -1, dark: !q.up && !shut && care.dark.has(t.id), wave: !q.up && !shut && care.wave.includes(t.id) };
  }
  built = Object.values(look).filter(l => l.up).length; rebase();
}
const options = t => ({ ...look[t.id], light, season, name: t.de });

/* ---------- Pictures. js/city-gl.js keeps them and has them painted; here it says which one a thing needs ---------- */
const lookOf = c => JSON.stringify(look[c.place.id]) + (c.place.id === 'meet' ? event : ''); let sort = '', letters = 0;
/* town: how far the city has grown (js/city-map.js). floor: the name of the ground as it is now, shown: the last one that was complete on the screen, was: the one before a change, fading: while the new one comes in softly */
let town = null, floor = '', shown = '', was = '', fading = null; const tags = [], tag = key => { if (!tags.includes(key)) tags.push(key); return '#' + tags.indexOf(key); };
/* What everything looks like now: base is the name of its picture, job how to paint it */
function rebase() {
  if (!look.meet) return; const now = light + season + letters, key = P.keyOf(id => look[id].shut ? 0 : look[id].up), live = here && shownYet && !quiet() && !!town, grew = live && town.key !== key, at = performance.now() / 1000; if (now !== sort) { sort = now; whole = false; }
  town = P.grown(key); if (floor !== sort + tag(key)) { was = shown || was; floor = sort + tag(key); fading = live && was ? { at } : null; whole = false; } sawAt = '';
  for (const c of cells) {
    const on = town.on[c.no], first = c.off === undefined, late = at + 1.1 * K.noise((c.till || c).no * 1.3 + 7); if (!first && c.off !== !on && grew) c.pop = { at: on ? late + .25 : late, d: on ? 1 : -1 }; c.off = !on; if (!on) { c.base = ''; continue; }
    const s = zone[c.id], nap = c.kind === 'house' && asleep(c.seed), small = c.kind === 'house' && on === 1, wood = c.kind === 'span' && town.way.new < 2, more = c.place ? lookOf(c) : c.kind === 'house' ? (nap ? 'z' : '') + (small ? 's' : '') : wood ? 'w' : s && c.kind !== 'deco' ? s.step + '' + s.open : '', base = c.name + '|' + sort + more; if (base === c.base) continue; whole = false; if (live && !c.pop && c.sh && (c.place ? c.look !== more && L.growing !== c.place.id : c.small !== small)) { c.swap = c.sh; c.due = grew ? late : at; } c.small = small;
    c.base = base; if (c.place) c.look = more; c.job = { k: 'cell', at: c.at, light, season, o: c.place ? { ...options(c.place), event } : c.kind === 'post' ? { name: CITY.areas[c.id].name, shut: !s.open } : c.kind === 'gate' ? { step: s.step, last: s.n } : { nap, small, wood } };
  }
}
/* How tall a thing is drawn while it comes or goes: a new house rises out of the ground, what stood there sinks away, and one that got larger stretches up */
/* A house that gets larger keeps its old picture until its turn comes, then the new one stretches up from there. Whoever was not looking just finds it there */
function turning(c, s, t) {
  const old = c.swap, ready = s && s !== old && s.what === c.base; if (old.gone || t > c.due + 2) c.swap = null; else if (ready && t >= c.due) { c.swap = null; c.pop = { at: t, d: 2 }; } else { old.used = GL.facts.frame; glowing = true; return old; } return s;
}
function popping(c, t) {
  const u = t - c.pop.at, d = c.pop.d; glowing = true; if (u < 0) return d < 0 ? 1 : 0; if (u > (d < 0 ? .3 : .75)) { c.pop = null; sawAt = ''; return d < 0 ? 0 : 1; } if (d < 0) return 1 - (u / .3) ** 2; const v = u / .75; return v < .45 ? (d > 1 ? .74 + .33 * Math.sin(v / .45 * 1.571) : 1.07 * Math.sin(v / .45 * 1.571)) : 1 + .07 * Math.cos((v - .45) / .55 * 7.85) * (1 - v) / .55;
}
/* Its picture in size q, or the nearest there is, or the one from before the change. rank: how urgent */
function pic(c, q, rank = 0) { const s = GL.face(c.base, q, c.job, rank, calm); if (s) { if (s.info?.hit) c.hit = s.info.hit; return c.sh = s; } if (c.sh?.gone) c.sh = null; else if (c.sh) c.sh.used = GL.facts.frame; return c.sh; }
/* The ground is kept in squares, which you never see. Every size has its own. Until all squares of a size are there, the last size and the overview show through */
let floors = [], calm = true, whole = false; const OVER = -8, squares = (q, mx = 0, my = mx) => { const s = CityPaint.TILE / GL.scale(q), w = W / cam.s / 2 + mx, h = H / cam.s / 2 + my, [l, r] = edge(), out = []; for (let j = Math.floor(Math.max(cam.y - h, WORLD.hills - 190) / s); j * s < Math.min(cam.y + h, WORLD.b); j++) for (let i = Math.floor(Math.max(cam.x - w, l) / s); i * s < Math.min(cam.x + w, r); i++) out.push([i, j]); return out; };
const square = (q, i, j, of = floor) => 'g' + of + '/' + q + '|' + i + ',' + j, squareJob = (i, j) => ({ k: 'tile', i, j, light, season, town: town.key });
function ground(q, k, ox, oy, t) {
  if (!floors.length || calm || Math.abs(q - floors[0]) > 2) { if (floors[0] !== q) { fading = null; floors = [q, ...floors.filter(x => x !== q)].slice(0, 3); } } else q = floors[0];
  const put = (q, i, j, of, o = 1) => { const s = GL.has(square(q, i, j, of), q); if (!s) return false; s.used = GL.facts.frame; if (o > 0) GL.put(s.bits[0], ox, oy, k, GL.fade(o)); return true; }, l = squares(q), gap = l.filter(([i, j]) => !GL.has(square(q, i, j), q));
  if (fading && t - fading.at > 8) fading = null;
  if (fading) { // when the city has grown, the old ground stays until the new one is complete, and then gives way softly
    if (!gap.length) fading.from ??= t; const o = fading.from ? Math.min(1, (t - fading.from) / .9) : 0; glowing = true; for (const [i, j] of squares(OVER)) put(OVER, i, j, was) || put(OVER, i, j); for (const [i, j] of l) put(q, i, j, floor, put(q, i, j, was) ? o : 1); if (o === 1) { fading = null; shown = floor; }
  } else if (gap.length) { for (const [i, j] of squares(OVER)) put(OVER, i, j) || put(OVER, i, j, was); for (const x of floors.slice(1).reverse()) for (const [i, j] of squares(x)) put(x, i, j); if (was) for (const [i, j] of gap) put(q, i, j, was); } else shown = floor;
  for (const [i, j] of l) (fading ? !gap.length || !gap.some(g => g[0] === i && g[1] === j) : put(q, i, j)) || GL.want(square(q, i, j), q, squareJob(i, j), Math.hypot(((i + .5) * CityPaint.TILE / GL.scale(q) - cam.x) / 1e5, ((j + .5) * CityPaint.TILE / GL.scale(q) - cam.y) / 1e5));
}
/* What comes into view next is painted before you see it: a border all around, wider on the side you are moving to. When nothing else is left to do, everything once very small: that is what you see for a moment when you jump or zoom out */
function ahead(q) {
  const m = 330 / cam.s / dpr + 60, dx = spin ? -spin.x * 420 / cam.s : 0, dy = spin ? -spin.y * 420 / cam.s : 0; if (!calm) return; const at = cam; cam = { x: at.x + dx, y: at.y + dy, s: at.s };
  for (const [i, j] of squares(floors[0], m)) { const s = GL.has(square(floors[0], i, j), floors[0]); if (s) GL.near(s); else if (!GL.full) GL.want(square(floors[0], i, j), floors[0], squareJob(i, j), 3); }
  const w = W / cam.s / 2 + m, h = H / cam.s / 2 + m; for (const c of cells) if (!c.off && Math.abs(c.X - cam.x) < w + c.far[0] && c.Y - c.far[1] < cam.y + h && c.Y + c.far[2] > cam.y - h) { const s = GL.has(c.base, q); if (s) GL.near(s); else if (!GL.full) GL.want(c.base, q, c.job, 2); } cam = at;
  if (whole || GL.waiting > 2) return; let n = 0; const names = new Set(), s = CityPaint.TILE / GL.scale(OVER), [l, r] = edge(); GL.loosen(x => /^g(day|m|e|n)/.test(x) ? x.startsWith('g' + floor + '/') : x.includes(sort)); for (let j = Math.floor((WORLD.hills - 190) / s); j * s < WORLD.b; j++) for (let i = Math.floor(l / s); i * s < r; i++) if (n < 6 && GL.want(square(OVER, i, j), OVER, squareJob(i, j), 1.8, true)) n++;
  for (const c of cells) if (n < 40 && !c.off && !names.has(c.base)) { names.add(c.base); if (GL.want(c.base, OVER, c.job, 1.9, true)) n++; } whole = !n;
}

/* ---------- The view: where you look, and how close ---------- */
let W = 0, H = 0, dpr = 1, cv = null, cam = null, zoomed = 0, raf = 0, dirty = true, fly = null, spin = null, pull = null, stepped = 0, here = false, peek = false, shownYet = false, began = 0, rest = 0; // pull: where the zoom is heading
const edge = () => [open.forest ? WORLD.l : WORLD.home.l, open.gov ? WORLD.r : WORLD.home.r], least = () => { const [l, r] = edge(); return Math.max(W / (r - l), H / (WORLD.b - WORLD.t)); }, most = 1.15, clamp = (v, a, b) => a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v));
function hold() { cam.s = clamp(cam.s, least(), most); const w = W / cam.s / 2, h = H / cam.s / 2; const [l, r] = edge(); cam.x = clamp(cam.x, l + w, r - w); cam.y = clamp(cam.y, WORLD.t + h, WORLD.b - h); }
let sawAt = '', saw = []; const seen = () => { const at = [cam.x, cam.y, cam.s, W, H].join(); if (at === sawAt) return saw; sawAt = at; const w = W / cam.s / 2, h = H / cam.s / 2, l = cam.x - w, r = cam.x + w, a = cam.y - h, b = cam.y + h; saw = []; for (let i = 0, k = 0; i < cells.length; i++, k += 4) if (room[k] < r && room[k + 1] > l && room[k + 2] < b && room[k + 3] > a && (!cells[i].off || cells[i].pop)) saw.push(cells[i]); return saw; };
const world = (px, py) => [cam.x + (px - W / 2) / cam.s, cam.y + (py - H / 2) / cam.s];
function zoomAt(px, py, k) { const [x, y] = world(px, py); cam.s = clamp(cam.s * k, least(), most); cam.x = x - (px - W / 2) / cam.s; cam.y = y - (py - H / 2) / cam.s; hold(); zoomed = performance.now(); wake(); }
/* The wheel and the buttons set a goal, and the view glides there */
function zoomTo(x, y, k) { fly = spin = null; if (quiet()) return zoomAt(x, y, k); pull = { x, y, s: clamp((pull?.s || cam.s) * k, least(), most) }; wake(); }
function goTo(x, y, s = cam.s) { spin = pull = null; const to = { x, y, s }; if (quiet()) { cam = to; hold(); zoomed = 0; return wake(); } const far = Math.hypot(x - cam.x, y - cam.y) * cam.s; fly = { from: { ...cam }, to, t0: performance.now(), ms: Math.min(1100, 380 + far * .5) }; wake(); }
const showPlace = (id, s) => { const c = cells.find(x => x.place?.id === id); if (c) goTo(c.X, c.Y - 90, s || Math.max(cam.s, app.matches ? .42 : .55)); };
/* The place under a point. Buildings stand in front of what is behind them, so the front ones are asked first */
const around = l => { // the outline of some points
  l = l.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const half = l => { const o = []; for (const p of l) { while (o.length > 1 && (o.at(-1)[0] - o.at(-2)[0]) * (p[1] - o.at(-2)[1]) - (o.at(-1)[1] - o.at(-2)[1]) * (p[0] - o.at(-2)[0]) <= 0) o.pop(); o.push(p); } o.pop(); return o; }; return [...half(l), ...half(l.reverse())];
};
function under(px, py) {
  const [x, y] = world(px, py), l = seen().filter(c => c.place).reverse();
  for (const c of l) { const [x0, y0, x1, y1, h] = c.hit || [2, 2, 12, 9, 2.4]; if (P.inside(around([x0, x1].flatMap(a => [y0, y1].flatMap(b => [0, h].map(z => c.spot(a, b, z))))), x - c.X, y - c.Y)) return c.place; }
  return l.find(c => P.inside(c.shape, x, y))?.place || null;
}
/* The way to a zone under a point: the ride itself, its sign, and what bars the way. Gives back the id of the zone */
function rideUnder(px, py) {
  const [x, y] = world(px, py), tall = (l, h) => around([...l, ...l.map(([a, b]) => [a, b - h * K.CZ])]);
  for (const r of Object.values(L.rides)) { const m = L.rideAt(r); if (m && (P.inside(tall(m.shape, r.id === 'gov' ? 2.6 : 3), x, y) || Math.hypot(m.X - x, m.Y - 24 - y) < 24 / cam.s)) return r.id; }
  for (const c of seen()) if (c.kind === 'post' ? Math.abs(c.X + (c.left ? -50 : 50) - x) < 95 && y > c.Y - 78 && y < c.Y + 8 : c.kind === 'gate' && !open[c.id] && P.inside(tall(c.shape, 3.6), x, y)) return c.id; return '';
}

/* ---------- Sky and hills. Pixels of the screen, k of them to a point of the map ---------- */
const CLOUDS = [...Array(9)].map((_, i) => ({ x: i * .125 + K.noise(i) * .06, y: .16 + K.noise(i + 3) * .5, s: .7 + K.noise(i + 6) * .7, v: .6 + K.noise(i + 9) * .8 })), MORE = CLOUDS.concat(CLOUDS.map(x => ({ ...x, x: x.x + .06, y: x.y * .8, s: x.s * 1.3 })));
const one = (what, q, job) => GL.face(what, q, job, .5, calm)?.bits[0];
function sky(top, t, k) { // top: where the hills begin
  const w = cv.width, wet = weather === 'rain' || weather === 'snow', night = light === 'night', deep = Math.max(top, 620 * k), back = one('sky' + light + wet, 0, { k: 'sky', light, wet }); if (back) GL.stretch(back, 0, top - deep, w, deep + 60 * k + 2);
  const h = new Date(), q = asked().light, hour = q ? { morning: 8, day: 12.5, evening: 18.6, night: 23.5 }[q] : h.getHours() + h.getMinutes() / 60, part = night ? ((hour + 24 - 21) % 24) / 9 : (hour - 6) / 15, R = (night ? 74 : light === 'day' ? 88 : 124) * Math.max(k, .3 * dpr);
  const room = Math.min(top, 700 * k), X = w * (.12 + .76 * part) - cam.x * k * .06, Y = top - room * (.34 + .42 * Math.sin(Math.PI * part)) - (light === 'day' ? 0 : -30 * k);
  if (night) for (let i = 0; i < 130; i++) { const x = ((K.noise(i) * 1.3 * w - cam.x * k * .05) % (w * 1.3) + w * 1.3) % (w * 1.3), y = top - K.noise(i + 200) * Math.max(room, top) * 1.05 - 40 * k; GL.dot(x, y, (K.noise(i + 9) * 1.1 + .4) * dpr, GL.tinted('#fff6dc', .35 + .55 * Math.abs(Math.sin(t * .7 + i)))); }
  if (!wet) { const glow = one('glow' + light, 0, { k: 'glow', light }); if (glow) GL.put(glow, X, Y, R); if (night) { const m = one('moon', 0, { k: 'moon' }); if (m) GL.put(m, X, Y, R); } else GL.dot(X, Y, R, GL.tinted(light === 'day' ? '#ffe9a0' : light === 'morning' ? '#fff0c4' : '#ff8a5c')); }
  const cloud = one('cloud' + light + wet, Math.min(4, GL.level(k * 1.3)), { k: 'cloud', light, wet }), wide = w + 900 * k; if (cloud) for (const o of wet ? MORE : CLOUDS) GL.put(cloud, ((o.x * wide + t * o.v * 5 * dpr - cam.x * k * .14) % wide + wide) % wide - 450 * k, top - room * (.2 + o.y), o.s * k * 1.15, GL.fade(wet ? .75 : .92));
}
function hills(q, k) {
  const y0 = cv.height / 2 - (cam.y - WORLD.hills - 610) * k, at = p => cv.width / 2 - cam.x * k * p, X = at(.3); q = Math.min(q, -1); // they are far away and soft
  CityPaint.ALPS.forEach(({ x, w }, i) => { if (X + (x + w) * k > 0 && X + (x - w) * k < cv.width) { const b = one('alp' + sort + i, q, { k: 'alp', i, light, season }); if (b) GL.put(b, X + x * k, y0 - 700 * k, k); } });
  CityPaint.HILLS.forEach((h, n) => { const X = at(h[3]), s = CityPaint.WIDE * k; for (let i = Math.floor(-X / s); X + i * s < cv.width; i++) { const b = one('hill' + sort + n + ',' + i, q, { k: 'hill', n, i, light, season }); if (b) GL.put(b, X + i * s, y0, k); } });
}

/* ---------- One frame ---------- */
const FLAKES = [...Array(120)].map((_, i) => [K.noise(i), K.noise(i + 500), .4 + K.noise(i + 900) * .6, K.noise(i + 1300) * 6]);
function fall(t) { // snow, rain, leaves or petals, in front of everything
  if (weather === 'clear') return; const n = Math.min(120, Math.round(W * H / 6500)), k = weather, sz = Math.max(.7, Math.min(1.3, W / 1000)) * dpr, dx = -cam.x * cam.s * .5, dy = -cam.y * cam.s * .5, col = (k === 'rain' ? [light === 'night' ? '#9fb0e0' : '#eef6ff'] : k === 'snow' ? [light === 'night' ? '#c3cff5' : '#ffffff'] : (k === 'petals' ? ['#ffc1d8', '#ffe1ec', '#f79bbf'] : ['#e5782a', '#fbb040', '#b3441f']).map(c => K.lit(c, 's')));
  for (let i = 0; i < n; i++) {
    const [a, b, d, p] = FLAKES[i], v = k === 'rain' ? 620 : k === 'snow' ? 34 : 26, x = ((((a * W * 1.1 + dx * d + (k === 'rain' ? -t * 90 : Math.sin(t * .8 + p) * 22 + t * (k === 'snow' ? 6 : 16))) % W) + W) % W) * dpr, y = ((((b * H + dy * d + t * v * d) % (H + 20)) + H + 20) % (H + 20) - 10) * dpr, c = col[i % col.length];
    if (k === 'rain') GL.line(x, y, x + 3 * dpr, y - 17 * d * dpr, 1.3 * dpr, GL.tinted(c, .4 * d)); else if (k === 'snow') GL.dot(x, y, (1.1 + d * 2.4) * sz, GL.tinted(c, .9)); else GL.dot(x, y, 4.6 * d * sz, GL.tinted(c, .9), (1 + 1.6 * Math.abs(Math.sin(t * 2 + p))) * sz, p + t);
  }
}
function names(k, ox, oy) { // far away, the districts are written across the ground
  const a = clamp((.27 - cam.s) / .06, 0, 1), z = Math.max(k, .13 * dpr); if (a) for (const [id, x, y] of NAMES) { const b = one('name' + id + light + letters, GL.level(z), { k: 'name', text: CITY.areas[id].name, light }); if (b) GL.put(b, ox + (x - y) * CX * k, oy + (x + y) * CY * k, z, GL.fade(a)); }
}
const wind = () => ({ rain: 1.5, snow: .9, leaves: 1.3 })[weather] || .6, hopOf = (c, t) => { const u = t - c.act; if (u > 1.2) { c.act = 0; return 0; } return quiet() ? 0 : 10 * Math.abs(Math.sin(u * 7)) * (1 - u / 1.3); };
/* The places you can practise at stand out a little: the ordinary houses around them are a shade paler. The one you point at comes a touch nearer and brighter */
const PALE = { day: .05, morning: .05, evening: .05, night: .04 }; let hover = '', glowing = false;
function shine(c, dt) { const to = hover === c.place.id ? 1 : 0; c.glow ??= 0; if (c.glow !== to) { c.glow += (to - c.glow) * Math.min(1, dt * 14); if (Math.abs(c.glow - to) < .01) c.glow = to; else glowing = true; } return c.glow; }
function paint(t, dt = 0) {
  calm = performance.now() - zoomed > 160; glowing = false; const lawn = K.lit((K.start(light, season), K.LAWN[season]), 't'), k = cam.s * dpr, ox = cv.width / 2 - cam.x * k, oy = cv.height / 2 - cam.y * k, top = cv.height / 2 + (WORLD.hills - cam.y) * k, q = GL.level(k), at = quiet() ? 1.2 : t, w = W / cam.s / 2, h = H / cam.s / 2; GL.begin(cv.width, cv.height, lawn, drags.size || spin || fly ? 8e5 : 2.4e6); L.still();
  if (top > -260 * k) { sky(Math.max(top, 0), t, k); hills(q, k); } ground(q, k, ox, oy, performance.now() / 1000);
  const rip = one('ripple' + sort, q, { k: 'ripple', light, season }); if (rip) CityGround.waves(quiet() ? 3 : t, cam.x - w, cam.y - h, cam.x + w, cam.y + h, (x, y, long, o) => { const X = ox + x * k, Y = oy + y * k; GL.quad(rip.i, rip.x, rip.y, rip.pw, rip.ph, X - rip.w * k * long / 104, Y + rip.t * k, rip.w * k * long / 52, 0, 0, rip.h * k, GL.fade(o), 0); });
  const movers = L.streets(q), pale = GL.haze(K.lit(season === 'winter' ? '#dfe3ee' : '#e3d6c6', 't'), PALE[light]), gone = GL.haze(K.lit(K.mix(K.LAWN[season], '#e6dccb', .5), 't'), .66); let i = 0; const upTo = s => { while (i < movers.length && (s === Infinity || movers[i].slot < s)) { const m = movers[i++]; m.draw(m, k, ox, oy, q); } };
  for (const c of seen()) {
    upTo(c.at + .25); let s = c.off ? c.sh?.gone ? null : c.sh : pic(c, q); if (c.swap) s = turning(c, s, t); if (!s) { if (c.pop?.d > 0) c.pop.at = Math.max(c.pop.at, t + .05); continue; } const high = c.pop ? popping(c, t) : 1; if (high <= .01) continue; const X = ox + c.X * k, hop = c.act ? hopOf(c, t) : 0, off = only && c.place && cityEmpty(c.place, only), g = c.place ? shine(c, dt) : 0, up = high * (c.place ? k * L.bounce(c.place.id) * (1 + .014 * g) : k), Y = oy + (c.Y - hop) * k - HALF * up, tint = GL.fade(1, 1 + .075 * g), haze = off ? gone : c.kind === 'house' ? pale : 0;
    if (c.place) { L.place(c, s, X, Y, k, up, ox, oy, q, tint, haze, off); if (!off) L.scaffold(c, k, ox, oy); } else for (const b of s.bits) if (!b.front) GL.put(b, X, Y, k, tint, haze, 0, up); if (s.info.live.length && !off && high === 1) L.living(s.info.live, X, Y, k, at + (c.seed || 0) % 9);
    upTo(c.at + .75); for (const b of s.bits) if (b.front) GL.put(b, X, Y, k, tint, haze, 0, up);
  }
  upTo(Infinity); L.mist(k, ox, oy); names(k, ox, oy); fall(quiet() ? 3 : t); ahead(q); GL.end(); if (!shownYet && (!GL.urgent() && GL.facts.shots > 20 || performance.now() - began > 4000)) { shownYet = true; cv.classList.remove('soon'); }
}
const on = () => cv && GL.on && (here || peek) && W > 0 && !$('v-city').hidden && !document.hidden && $('city-list').hidden && !$('sheet').open;
function wake() { dirty = true; if (!raf && on()) raf = requestAnimationFrame(tick); }
function tick(now) {
  raf = 0; if (!on()) return; let move = false; const dt = Math.min(100, now - (stepped || now)); L.step(now, dt); stepped = now;
  const ride = L.follow(now); if (ride) { cam = ride; hold(); fly = spin = pull = null; zoomed = performance.now(); move = true; }
  else if (fly) { const u = Math.min(1, (now - fly.t0) / fly.ms), e = u < .5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2; for (const q of ['x', 'y', 's']) cam[q] = fly.from[q] + (fly.to[q] - fly.from[q]) * e; if (fly.to.s !== fly.from.s) zoomed = performance.now(); hold(); if (u >= 1) fly = null; move = true; }
  else if (pull) { const f = 1 - Math.exp(-dt / 70), left = pull.s / cam.s; zoomAt(pull.x, pull.y, Math.abs(left - 1) < .0015 ? left : left ** f); if (Math.abs(pull.s / cam.s - 1) < .0015) pull = null; move = true; }
  else if (spin) { const e = Math.min(40, now - spin.t); spin.t = now; cam.x -= spin.x * e / cam.s; cam.y -= spin.y * e / cam.s; const f = Math.exp(-e / 260); spin.x *= f; spin.y *= f; hold(); if (Math.hypot(spin.x, spin.y) < .02) spin = null; move = true; }
  dirty = false; paint(now / 1000, dt / 1000);
  if (peek && !here && shownYet && !GL.waiting) peek = false; if (!raf && (move || !quiet() || GL.waiting || glowing || !calm || dirty)) raf = requestAnimationFrame(tick); // somebody may have woken it already in this very frame: two of these would paint everything twice
}

/* ---------- Fingers, mouse, keys ---------- */
const drags = new Map(); let way = 0, pinch = 0, tip = null;
const spot = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
function down(e) { if (e.button > 0) return; if (L.skip()) { way = 99; return; } fly = spin = pull = null; const [x, y] = spot(e); if (!drags.size) way = 0; drags.set(e.pointerId, { x, y, vx: 0, vy: 0, t: e.timeStamp }); try { cv.setPointerCapture(e.pointerId); } catch { } pinch = 0; hint(null); if (e.pointerType !== 'mouse') hover = under(x, y)?.id || ''; }
function drag(e) {
  const p = drags.get(e.pointerId), [x, y] = spot(e); if (!p) { if (e.pointerType === 'mouse') point(x, y); return; }
  const dx = x - p.x, dy = y - p.y, dt = Math.max(1, e.timeStamp - p.t); way += Math.hypot(dx, dy);
  if (drags.size === 1) { if (way > 6) { hover = ''; cam.x -= dx / cam.s; cam.y -= dy / cam.s; hold(); cv.classList.add('grab'); } p.vx = .7 * dx / dt + .3 * p.vx; p.vy = .7 * dy / dt + .3 * p.vy; }
  p.x = x; p.y = y; p.t = e.timeStamp;
  if (drags.size === 2) { const [a, b] = [...drags.values()], dist = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; way = 99; if (pinch) { cam.x -= (mx - pinch.mx) / cam.s; cam.y -= (my - pinch.my) / cam.s; zoomAt(mx, my, dist / pinch.dist); } pinch = { dist, mx, my }; }
  wake();
}
function up(e) {
  const p = drags.get(e.pointerId); if (!p) return; drags.delete(e.pointerId); pinch = 0; hover = ''; cv.classList.remove('grab');
  if (e.type === 'pointercancel') return wake();
  if (way <= 6 && !drags.size) { pick(p.x, p.y); return wake(); }
  if (!drags.size && !quiet() && way < 90 + 1e9 && e.timeStamp - p.t < 60 && Math.hypot(p.vx, p.vy) > .15) spin = { x: p.vx, y: p.vy, t: performance.now() }; wake();
}
function wheel(e) { e.preventDefault(); fly = spin = null; hint(null); const [x, y] = spot(e), pad = !e.ctrlKey && e.deltaMode === 0 && (e.deltaX !== 0 || Math.abs(e.deltaY) < 40 || e.deltaY % 1); if (pad) { pull = null; cam.x += e.deltaX / cam.s; cam.y += e.deltaY / cam.s; hold(); wake(); } else zoomTo(x, y, Math.exp(-(e.deltaMode ? e.deltaY * 33 : e.deltaY) * (e.ctrlKey ? .01 : .0016))); }
function keys(e) {
  const step = 140 / cam.s, go = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key]; if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (go) { const to = fly?.to || cam; goTo(clamp(to.x + go[0], WORLD.l, WORLD.r), clamp(to.y + go[1], WORLD.t, WORLD.b), to.s); if (fly) fly.ms = 260; } else if (e.key === '+' || e.key === '=') zoomTo(W / 2, H / 2, 1.25); else if (e.key === '-') zoomTo(W / 2, H / 2, .8);
  else if (e.key === 'Enter' || e.key === ' ') pick(W / 2, H / 2, true); else return; e.preventDefault(); e.stopPropagation();
}
const tap = id => { const s = look[id].shut; s ? openLock(s) : openPlace(id); };
/* A tap: somebody who stands there, a ride, a sheep, or a place. plain: only what leads somewhere, for the keyboard */
function pick(x, y, plain) {
  const a = !plain && L.who(x, y); if (a) { const id = L.poke(a); if (id) tap(id); return; } const r = rideUnder(x, y); if (r) return L.ride(r);
  const [X, Y] = world(x, y), sheep = !plain && cam.s > .3 && seen().find(c => c.what === 'sheep' && Math.abs(c.X - X) < 22 && Y < c.Y + 6 && Y > c.Y - 32); if (sheep) { sheep.act = performance.now() / 1000; return L.say({ x: sheep.x, y: sheep.y, s: .5 }, CITY_HELLO.sheep[0], 1.8); }
  const t = under(x, y); if (t) tap(t.id);
}
const rideHint = id => { const z = zone[id], a = CITY.areas[id]; return { id: 'to-' + id, en: L.rides[id].out ? 'Back to the city' : a.name, line: z.open ? (L.rides[id].out ? 'Tap and it takes you home' : 'Open. Tap and it takes you there') : `${z.step} of ${z.n} done. Tap to see what is missing` }; };
const point = (x, y) => { if (L.who(x, y)) { if (tip || hover) hint(null); cv.style.cursor = 'pointer'; return; } const r = rideUnder(x, y); hint(r ? rideHint(r) : under(x, y), x, y); };
/* Pointing at a building shows its topic in English */
function hint(t, x, y) {
  const el = $('city-tip'), id = t?.id || ''; cv.style.cursor = t ? 'pointer' : ''; if (hover !== id) { hover = id; wake(); } if (!t) { el.hidden = true; tip = null; return; }
  if (tip !== t.id) { tip = t.id; el.innerHTML = `<b>${esc(t.en)}</b><span>${esc(t.line || state(t))}</span>`; el.hidden = false; }
  el.style.transform = `translate(${Math.round(Math.max(8, Math.min(W - el.offsetWidth - 8, x + 16)))}px,${Math.round(Math.max(8, y - el.offsetHeight - 12))}px)`;
}

/* ---------- What a place says about itself ---------- */
const count = (t, lv) => { const { words, pats } = t.has[lv], st = S(); return [words.filter(w => cityKnown(st, w)).length + pats.filter(p => cityCracked(st, p.id)).length, words.length + pats.length]; };
const several = (n, one, many) => `${n} ${n === 1 ? one : many}`;
function state(t) { // one short line for the pointer and the list
  const l = look[t.id]; if (l.shut) return l.shut === t.id ? 'Locked' : `Locked, in ${CITY.areas[t.area].name}`; const lv = cityLevel(S(), t); if (!lv) return 'Being written';
  if (l.dark) return 'Needs care'; if (!l.up) return cityEmpty(t, 'A1') ? `Starts at ${lv}` : 'Not started'; const [a, b] = count(t, lv); return cityDone(S(), t, lv) ? `${lv} done` : `${lv}, ${a} of ${b}`;
}
function careText(t) {
  const c = cityCare(S(), t); if (c.score < CARE.from) return ''; const l = [];
  if (c.due.length) l.push(`${several(c.due.length, 'word is', 'words are')} overdue`); if (c.hard.length) l.push(`you often miss ${c.hard.slice(0, 3).map(w => w.de).join(', ')}${c.hard.length > 3 ? ' and more' : ''}`); if (c.weak.length) l.push(`shaky: ${c.weak.slice(0, 2).map(p => p.title).join(', ')}`);
  const s = l.join('. '); return s[0].toUpperCase() + s.slice(1) + '.';
}
/* The picture of one place in a sheet or on Play */
function picture(el, id, o = {}) {
  if (!el) return; if (!look[id]) readState(); const t = CITY.by[id], c = document.createElement('canvas'), art = K.art(t, { ...options(t), alone: 1, ...o }), up = look[id].up, w = Math.max(200, el.clientWidth || 300), h = 210, r = Math.min(2, devicePixelRatio || 1), [x0, y0, x1, y1, z] = art.hit, tall = (art.high || z) * K.CZ - (x0 + y0) * CY + 70, s = Math.min(w / 760, h / (Math.max(90, tall) + 2 * HALF - 30));
  c.width = w * r; c.height = h * r; c.style.cssText = `width:100%;height:${h}px;display:block;object-fit:cover`; c.setAttribute('role', 'img'); c.setAttribute('aria-label', `${t.de}: ${up ? t.look[Math.min(t.look.length, Math.floor(up / 10)) - 1] : 'open country, nothing built yet'}`);
  const x = c.getContext('2d'), sky = x.createLinearGradient(0, 0, 0, c.height * .8), f = K.SKY[light]; sky.addColorStop(0, f[1]); sky.addColorStop(1, f[2]); x.fillStyle = sky; x.fillRect(0, 0, c.width, c.height);
  for (const [a, b, q, m] of [[.18, .5, .5, .5], [.74, .56, .62, .5], [.45, .6, .8, .2]]) { x.fillStyle = K.mix(K.lit(K.mix(K.GREEN[season === 'winter' ? 'spring' : season], '#7f9fc4', season === 'winter' ? .75 : m), 's'), f[2], m); x.beginPath(); x.ellipse(c.width * a, c.height * (b + .3), c.width * q, c.height * .34, 0, 0, 7); x.fill(); }
  x.setTransform(s * r, 0, 0, s * r, w * r / 2, (h - (2 * HALF - 18) * s) * r); x.fillStyle = K.lit(K.LAWN[season], 't'); x.fillRect(-4000, art.land, 8000, 4000); K.paintOps(x, art.ops); K.paintLive(x, art.live, 1.2); K.paintOps(x, art.front); el.replaceChildren(c);
}

/* ---------- The sheet of a place: pick levels and topics, then practise ---------- */
function openPlace(id) {
  readState(); const t = CITY.by[id], st = S(), full = t.lv.filter(l => !cityEmpty(t, l)), start = cityLevel(st, t), pickLv = new Set(start ? [start] : []), pickTh = new Set(), mine = LEVEL_IDX[CITY_APP.level?.() || 'A1'];
  const talks = t.talks.map(x => DIALOGS.find(d => d.id === x)).filter(Boolean), reads = t.reads.map(x => STORIES.find(s => s.id === x)).filter(Boolean), care = careText(t);
  CITY_APP.openSheet(`<div class="pl-pic" id="pl-pic"></div><div class="pl-head"><h2 id="s-title" lang="de">${esc(t.de)}</h2><p class="lead">${esc(t.en)}${t.lit ? `<br><span lang="de">${esc(t.lit.split(' = ')[0])}</span> = ${esc(t.lit.split(' = ')[1])}` : ''}</p></div>
    ${care ? `<p class="pl-care">${esc(care)}</p>` : ''}${full.length && LEVEL_IDX[full[0]] > mine ? `<p class="pl-care">Best from ${full[0]}. You can still try it now.</p>` : ''}
    <div class="pl-lv" style="--n:${t.lv.length}" role="group" aria-label="Levels">${t.lv.map(l => { const none = cityEmpty(t, l), [a, b] = none ? [0, 0] : count(t, l); return `<button type="button" data-lv="${l}"${none ? ' disabled' : ''}><b>${l}</b><i><u style="width:${none ? 0 : Math.round(100 * Math.min(1, cityShare(st, t, l) / CITY_DONE))}%"></u></i><span>${none ? 'being written' : cityDone(st, t, l) ? 'done' : `${a} of ${b}`}</span></button>`; }).join('')}</div>
    <div class="pills" id="pl-th" role="group" aria-label="Topics"></div>${full.length ? '<button class="btn" id="pl-go" type="button"></button>' : '<p>Nobody has written the words for this place yet. Come back later.</p>'}
    ${talks.length || reads.length ? `<div class="pl-more">${talks.map(d => `<button class="plain" type="button" data-talk="${esc(d.id)}"><b>Talk</b> <span lang="de">${esc(d.title)}</span> <small>${d.level}</small></button>`).join('')}${reads.map(s => `<button class="plain" type="button" data-read="${esc(s.id)}"><b>Read</b> <span lang="de">${esc(s.title)}</span> <small>${s.level}</small></button>`).join('')}</div>` : ''}`, 0);
  const box = $('sheet-in'), lvs = () => t.lv.filter(l => pickLv.has(l));
  const show = () => {
    const l = lvs(), th = THEMES.map((x, i) => [x, i]).filter(([x]) => t.themes.includes(x.name) && l.includes(x.level)).map(([x, i]) => [String(i), x.name]); if (l.some(x => t.has[x].pats.length)) th.push(['g', 'Grammar']);
    for (const x of pickTh) if (!th.some(y => y[0] === x)) pickTh.delete(x); box.querySelectorAll('[data-lv]').forEach(b => { b.classList.toggle('on', pickLv.has(b.dataset.lv)); b.setAttribute('aria-pressed', pickLv.has(b.dataset.lv)); });
    const el = $('pl-th'); el.hidden = th.length < 2; el.innerHTML = th.map(([k, n]) => `<button class="pill${pickTh.has(k) ? ' on' : ''}" type="button" data-th="${k}" aria-pressed="${pickTh.has(k)}">${esc(n)}</button>`).join('');
    if ($('pl-go')) { $('pl-go').disabled = !l.length; $('pl-go').textContent = l.length ? `Practise ${l.join(' and ')}` : 'Pick a level'; }
  };
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const { lv, th, talk, read } = b.dataset;
    if (lv) { pickLv.has(lv) ? pickLv.delete(lv) : pickLv.add(lv); show(); } else if (th) { pickTh.has(th) ? pickTh.delete(th) : pickTh.add(th); show(); box.querySelector(`[data-th="${th}"]`)?.focus({ preventScroll: true }); }
    else if (b.id === 'pl-go') { $('sheet').close(); CITY_APP.practise(cityFocusText(id, lvs(), [...pickTh])); } else if (talk) CITY_APP.talk(talk); else if (read) { $('sheet').close(); CITY_APP.read(read); }
  };
  show(); picture($('pl-pic'), id);
}
/* The sheet of a lock: what opens it, and the shortcut */
function openLock(id) {
  readState(); const x = CITY.by[id] || CITY.areas[id], place = CITY.by[id], st = S(), lock = cityLock(st, x), pool = cityTest(st, x), wait = lock.need.some(n => n.empty), today = st.city?.test?.[id] === CITY_APP.today();
  CITY_APP.openSheet(`${place ? '<div class="pl-pic" id="pl-pic"></div>' : ''}<div class="pl-head"><h2 id="s-title" lang="de">${esc(place ? x.de : x.name)}</h2><p class="lead">${esc(place ? x.en : x.about.replace(/^Zone \d\. /, ''))}</p></div>
    <p>This opens by itself while you learn. You need:</p><ul class="lk">${lock.need.map((n, i) => `<li class="${n.met ? 'ok' : ''}"><span>${esc(n.name)}</span><i><u style="width:${Math.round(100 * n.share)}%"></u></i>${n.met ? '<b>done</b>' : n.empty ? '<small>being written</small>' : `<button class="plain" type="button" data-need="${i}">Practise</button>`}</li>`).join('')}</ul>
    <button class="btn alt" id="lk-test" type="button"${wait || today || !(pool.words.length || pool.pats.length) ? ' disabled' : ''}>Open it with a short test</button><p class="fine">${wait ? 'The test comes when everything on this list is written.' : today ? 'You had your try today. The next one is tomorrow.' : '12 cards from what is missing, 10 right open it. One try a day.'}</p>`, 0);
  $('sheet-in').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.id === 'lk-test') { $('sheet').close(); CITY_APP.test(id); } else if (b.dataset.need) { const n = lock.need[b.dataset.need]; $('sheet').close(); CITY_APP.practise(n.pat ? 'p:' + n.pat.id : cityFocusText(n.id, [n.level])); } };
  if (place) picture($('pl-pic'), id);
}

/* ---------- The list: every place by district, for finding things fast, for keys and for screen readers ---------- */
function drawList() {
  const el = $('city-list'); if (el.hidden) return;
  el.innerHTML = Object.values(CITY.areas).map(a => { const l = CITY.list.filter(t => t.area === a.id && (!only || !cityEmpty(t, only))), shut = !asked().all && cityLock(S(), a)?.open === false; return l.length ? `<section><h2 lang="de">${esc(a.name)}</h2><p class="lead">${esc(a.about.replace(/^Zone \d\. /, ''))}</p>${shut ? `<button class="btn alt" type="button" data-lock="${a.id}">What opens it</button>` : ''}<ul>${l.map(t => `<li><button type="button" data-id="${t.id}"${look[t.id].shut ? ' class="shut"' : look[t.id].dark ? ' class="care"' : ''}><b>${esc(t.en)}</b><span lang="de">${esc(t.de)}</span><small>${esc(state(t))}</small></button></li>`).join('')}</ul></section>` : ''; }).join('');
}
function drawBar() {
  const map = GL.on, listed = !$('city-list').hidden, weak = cells.some(c => c.place && look[c.place.id].wave);
  $('city-bar').innerHTML = `${weak && !listed ? '<button class="pill" type="button" data-do="weak">Weak spots</button>' : ''}<span class="lvs" role="group" aria-label="Show one level">${CITY_LV.map(l => `<button class="pill${only === l ? ' on' : ''}" type="button" data-only="${l}" aria-pressed="${only === l}">${l}</button>`).join('')}</span>${map ? `<button class="pill${listed ? ' on' : ''}" type="button" data-do="list" aria-pressed="${listed}">List</button>` : ''}${listed ? '' : '<span class="zm"><button class="pill" type="button" data-do="out" aria-label="Further away">−</button><button class="pill" type="button" data-do="in" aria-label="Closer">+</button></span>'}${listed ? '' : `<button class="pill mv" type="button" data-do="still" aria-label="${quiet() ? 'Let the city move' : 'Stop all movement'}" title="${quiet() ? 'Let the city move' : 'Stop all movement'}"><svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><path fill="currentColor" d="${quiet() ? 'M5 2.5v15l12-7.5z' : 'M4 3h4.5v14H4zM11.5 3H16v14h-4.5z'}"/></svg></button>`}`;
}
/* The three ways as buttons on the page. The picture shows what waits there right now */
let navKey = '';
function drawNav() {
  const el = $('city-nav'), key = JSON.stringify(zone) + light + season + Object.values(L.rides).map(r => +r.out); if (key === navKey) return; navKey = key;
  el.innerHTML = Object.keys(L.rides).map(id => { const z = zone[id], out = L.rides[id].out, name = CITY.areas[id].name; return `<button type="button" data-ride="${id}" class="${out ? 'on' : z.open ? 'open' : ''}" aria-label="${esc(out ? 'Back to the city from ' + name : z.open ? 'Go to ' + name : name + ', locked, ' + z.step + ' of ' + z.n + ' done')}"><canvas width="168" height="112"></canvas><span><b lang="de">${out ? 'Zurück' : esc(name)}</b><small>${out ? 'back to the city' : z.open ? 'open' : `${z.step} of ${z.n}`}</small>${z.open ? '' : `<i>${[...Array(z.n)].map((_, i) => `<u${i < z.step ? ' class="y"' : ''}></u>`).join('')}</i>`}</span></button>`; }).join('');
  for (const b of el.children) { const id = b.dataset.ride, c = b.querySelector('canvas'), x = c.getContext('2d'), z = zone[id], a = CityRides.thing({ kind: 'ride', id, step: z.pic, ...CityRides.heading(...(id === 'gov' ? [1, 0] : [0, 1])) }, light, season), s = { island: [1.35, .95, .8, .68, .62, .43], forest: [1.7, .92, .9, .84, .66], gov: [1.15, .72, .62, .84, .6, .58, .5] }[id][z.pic]; x.fillStyle = K.lit({ island: K.snow() ? '#8db9d4' : '#5fa6c4', forest: K.LAWN[season], gov: '#948da4' }[id], 't'); x.fillRect(0, 0, 168, 112); x.setTransform(s, 0, 0, s, 84, 84 - 182 * s); K.paintOps(x, a.ops); K.paintLive(x, a.live, 1.2); }
}
let weakAt = 0;
function bar(e) {
  const b = e.target.closest('button'); if (!b) return; const { do: d, only: o } = b.dataset;
  if (o) { only = only === o ? '' : o; drawList(); } else if (d === 'list') { $('city-list').hidden = !$('city-list').hidden; drawList(); } else if (d === 'in' || d === 'out') return zoomTo(W / 2, H / 2, d === 'in' ? 1.3 : 1 / 1.3);
  else if (d === 'still') { S().set.still = !quiet(); CITY_APP.save?.(); L.hush(); L.reset(); stepped = 0; drawBar(); $('city-bar').querySelector('[data-do="still"]').focus({ preventScroll: true }); return wake(); } else if (d === 'weak') { const l = cells.filter(c => c.place && look[c.place.id].wave).map(c => c.place.id); if (l.length) showPlace(l[weakAt++ % l.length]); return; }
  drawBar(); $('city-bar').querySelector(o ? `[data-only="${o}"]` : '[data-do="list"]')?.focus({ preventScroll: true }); wake();
}

/* ---------- Start ---------- */
function size() { const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); if (!r.width || r.width === W && r.height === H && d === dpr) return; const first = !cam; W = r.width; H = r.height; dpr = d; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (first) { const s = clamp(H / 1900, .33, .62); cam = { x: W < 700 ? 340 : 230, y: 800 - H / s / 2, s }; } GL.soft = dpr > 1.4 ? .76 : .95; hold(); if (first) { began = performance.now(); cv.classList.add('soon'); } if (on()) paint(performance.now() / 1000); wake(); }
function setUp() {
  settle(); cv = $('city-map'); const pick = t => ({ id: t.id, de: t.de, en: t.en, area: t.area, look: t.look, lv: t.lv, need: t.need }), files = ['draw', 'map', 'ground', 'old', 'lanes', 'wild', 'parts', 'live', 'station', 'green', 'culture', 'craft', 'far', 'rides', 'folk', 'paint'].map(f => `city-${f}.js`);
  GL.start(cv, { url: CITY_APP.painter, local: CITY_APP.painter === '', files: CITY_APP.painter ? [] : files, city: { by: Object.fromEntries(CITY.list.map(t => [t.id, pick(t)])) }, font: document.querySelector('link[href*="fonts.googleapis"]')?.href, wake, letters: () => { letters++; rebase(); } });
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', drag); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', () => { if (!drags.size) hint(null); }); cv.addEventListener('wheel', wheel, { passive: false }); cv.addEventListener('keydown', keys);
  $('city-bar').addEventListener('click', bar); $('city-list').addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.lock) openLock(b.dataset.lock); else if (b?.dataset.id) tap(b.dataset.id); });
  $('city-nav').addEventListener('click', e => { const id = e.target.closest('button')?.dataset.ride; if (id) L.go(id); });
  L.on({ get W() { return W; }, get H() { return H; }, get cam() { return cam; }, get aim() { return fly?.to || cam; }, get light() { return light; }, get season() { return season; }, get weather() { return weather; }, get wind() { return wind(); }, get look() { return look; }, get calm() { return quiet(); }, get built() { return built; }, get town() { return town; }, open, get bridge() { return bridge; }, get span() { return span; },
    get steady() { return calm; }, get dpr() { return dpr; }, get hover() { return hover; }, get near() { return cam.s > .36 && !$('sheet').open; }, get busy() { return GL.urgent() || !!fly || !!pull || drags.size > 0 || $('sheet').open; }, step: id => zone[id], places: () => seen().filter(c => c.place), cell: id => cells.find(c => c.place?.id === id), screen: (x, y) => [(x - cam.x) * cam.s + W / 2, (y - cam.y) * cam.s + H / 2], goTo, wake, lock: openLock, changed: drawNav,
    off: (x, y, r) => { const [a, b] = P.px([x, y]); return Math.abs(a - cam.x) > W / cam.s / 2 + r || Math.abs(b - cam.y) > H / cam.s / 2 + r; }, hidden: (x, y, m = 0) => { const [a, b] = P.px([x, y]); return Math.abs(a - cam.x) * cam.s > W / 2 + m || Math.abs(b - cam.y) * cam.s > H / 2 + m; },
    covered: (x, y) => { const n = $('city-nav'); return x < n.offsetLeft + n.offsetWidth && x > n.offsetLeft && y < n.offsetTop + n.offsetHeight + 6; },
    risen: id => { delete before[id]; readState(); wake(); }, facts: (id, area) => ({ level: CITY_APP.level?.() || 'A1', place: id, area, light, season, weather, event, dark: Object.values(look).filter(l => l.dark).length, built, up: x => look[x]?.up || 0, step: z => zone[z]?.step || 0, open: z => !!zone[z]?.open }) });
  new ResizeObserver(size).observe(cv); document.addEventListener('visibilitychange', () => { if (!document.hidden) again(); }); $('sheet').addEventListener('close', () => { if (!$('sheet').open) $('sheet-in').onclick = null; wake(); }); // the event comes a moment late, and the next sheet may be open by then
  setInterval(again, 30000);
  document.fonts?.load('900 20px Vollkorn', 'Aäß').then(() => { if (GL.facts.alone) { letters++; rebase(); } wake(); }, () => { }); if (!GL.on) { $('city-list').hidden = false; $('v-city').classList.add('flat'); }
}
/* Also runs every half minute, so evening and midnight come by themselves */
function again() { if (!cv || $('v-city').hidden) return; readState(); drawBar(); drawNav(); drawList(); wake(); }
/* What has grown since your last visit: first as you left it, then it rises in front of you, three at most */
function arrivals() {
  for (const id in before) delete before[id]; if (location.hash.includes('?')) return; const c = S().city, l = Object.entries(c.up).map(([id, up]) => [id, c.seen[id] || 0, up]).filter(([id, was, up]) => up > was && !cityShut(S(), CITY.by[id])).sort((a, b) => Math.floor(b[2] / 10) - Math.floor(b[1] / 10) - Math.floor(a[2] / 10) + Math.floor(a[1] / 10) || b[2] - a[2]);
  Object.assign(c.seen, c.up); const show = L.news(l); for (const [id, was] of l) if (show.includes(id)) before[id] = was; if (l.length) CITY_APP.save?.();
}
/* A phone draws the pages next door in advance. That is no visit: one picture for the swipe, nothing moves and nothing counts as seen */
function enter() { if (!cv) setUp(); cityKeep(S()); const visit = location.hash.startsWith('#city'); if (visit && !here) arrivals(); here = visit; peek = !visit; clearTimeout(rest); if (!shownYet) began = performance.now(); if (peek) sleepSoon(); readState(); drawBar(); drawNav(); drawList(); L.reset(); stepped = 0; size(); wake(); }
/* After a while without a look at it, the city gives all its memory back */
const sleepSoon = () => { clearTimeout(rest); rest = setTimeout(() => { if (here) return; peek = false; GL.empty(); whole = false; cv.width = cv.height = 1; W = 0; shownYet = false; cv.classList.add('soon'); }, 45000); };
function leave() { here = peek = false; cancelAnimationFrame(raf); raf = 0; drags.clear(); fly = spin = pull = null; hint(null); L.hush(); sleepSoon(); }
return { enter, leave, warm() { if (!cv) setUp(); if (GL.on) GL.hire(); }, picture, openPlace, openLock, showPlace, get cam() { return cam; }, set cam(c) { cam = c; hold(); zoomed = 0; wake(); }, under, rideUnder, get zone() { return zone; }, get town() { return town; }, get cells() { return cells; }, readState, get look() { return look; }, get ready() { return whole; }, get sharp() { return calm && !fly && !pull && GL.waiting === 0; } };
})();
/* Pointing at the word City is enough to wake the painter: then the map is there when you arrive */
addEventListener('pointerover', e => { if (e.target.closest?.('a[href="#city"]')) CityMap.warm(); }, { passive: true });
const enterCity = () => CityMap.enter(), leaveCity = () => CityMap.leave(), cityPicture = (el, id) => CityMap.picture(el, id);
