/* Everything that moves on the map: the people at the places and on the streets, cars, bikes, the tram, punts and ducks, the three rides to the zones, small talk, and buildings that grow.
   js/city-view.js calls this file: step() once per frame, then streets(), place() and mist() while it paints through js/city-gl.js. How people look and move is in js/city-folk.js, the vehicles are in js/city-rides.js, the lines in js/city-talk.js.
   It is all decoration on a menu: nothing here teaches, scores or saves, except which growth you have already seen. */
const CityLife = (() => {
const K = CityKit, P = CityPlan, F = CityFolk, R = CityRides, GL = CityGL, { CX, CY, CZ, noise } = K, $ = id => document.getElementById(id), rnd = Math.random, of = l => l[Math.floor(rnd() * l.length)], ease = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
let V = null, t = 0, now = 0, shown = [], lap = 0;
/* Whose picture was not painted yet comes in softly when it is there. got: is there a picture now? */
const soft = (a, got) => { if (V.calm) return 1; if (!got) return a.late = 0; return a.late >= 1 ? 1 : a.late = Math.min(1, (a.late ?? 1) + Math.min(lap, .045) / .22); };

/* ---------- The people who belong to a place. Its picture leaves them out and says where they are ---------- */
const spot2 = c => c.spot2 || ((x, y) => [c.x + x - 7, c.y + y - 7]), PLOT_Y = K.PLOT * CY;
function people(c) {
  const i = c.sh?.info; if (!i?.folk) return c.folk || []; if (c.folk && c.folkKey === c.look) return c.folk; c.folkKey = c.look; const late = c.folk ? 1 : 0, out = spot2(c), h = i.hit, mid = (h[0] + h[2]) / 2, doors = (i.doors || []).filter(d => Math.abs(d[1] - h[3]) < 1.4).sort((a, b) => Math.abs(a[0] - mid) - Math.abs(b[0] - mid));
  const yard = i.open ? null : { box: h.slice(0, 4), round: c.place.id === 'meet', things: i.parts.map(p => p.at).filter(([x, y]) => x > .4 && y > .4 && !(x > h[0] && x < h[2] && y > h[1] && y < h[3])), out, door: c.place.id === 'meet' ? null : doors[0] || null };
  return c.folk = i.folk.map(o => { const [x, y] = out(o.x, o.y); return F.make(o, x, y, { home: c, yard, lx: o.x, ly: o.y, late }); });
}
/* A place comes in layers, from back to front. Its people walk between them, and what moves on it (smoke, water) belongs to its layer. up: the size upwards, for a place that is just landing */
function place(c, s, X, Y, k, up, ox, oy, q, tint, haze, off) {
  const base = c.Y - PLOT_Y, own = off ? [] : people(c).filter(a => !a.gone), parts = s.info.parts || [], at = V.calm ? 1.2 : t; if (own.length > 1) own.sort((a, b) => a.x + a.y - b.x - b.y); let i = 0; const next = d => { while (i < own.length && (own[i].x + own[i].y) * CY - base < d) { const a = own[i++]; body(a, k, ox, oy, q, a.going || a.fade < 1 ? .22 * (1 - a.fade) * CY : 0, a.fade); } }, alive = p => { if (p?.live.length && !off) living(p.live, X, Y, k, at); };
  let done = 0; for (const b of s.bits) { if (b.front) continue; const n = b.part ?? -1; for (; done <= n && done < parts.length; done++) { if (done) alive(parts[done - 1]); next(parts[done].deep); } if (n >= parts.length && done === parts.length) { alive(parts[done - 1]); done++; } GL.put(b, X, Y, k, tint, haze, 0, up); } if (parts.length && done <= parts.length) alive(parts[done - 1]);
  next(1e9);
}

/* ---------- Somebody ---------- */
/* Walking repeats itself. So the 16 poses of a step, and standing and sitting, are a flip book, and who looks alike shares one. Whoever waves, talks or plays is painted fresh in every frame */
const WALK = [...Array(17).keys()], SITS = [17, 18];
function book(a) {
  const rain = V.weather === 'rain', now = V.light + V.season + rain; if (a.book?.now === now) return a.book; const { s, skin, umb, brings, wool, sit, o } = a, { x, y, ...looks } = o, who = { o: looks, s, skin, umb, brings, wool, sit, beast: '', tool: '' };
  return a.book = { now, what: 'man' + now + JSON.stringify([looks, s, skin, wool, sit, rain && brings && umb]), job: { k: 'man', a: who, frames: sit ? SITS : WALK, rain, light: V.light, season: V.season }, from: sit ? 17 : 0 };
}
function body(a, k, ox, oy, q, up = 0, o = 1) {
  const X = (a.x - a.y) * CX, Y = (a.x + a.y) * CY - up, px = ox + X * k, py = oy + Y * k, s = a.s, n = F.frame(a, t); a.X = X; a.Y = Y; if (o > .4) shown.push(a); if (px < -60 * k || px > V.W * V.dpr + 60 * k || py < -30 * k || py > V.H * V.dpr + 110 * k) return;
  if (a.beast === 'duck') { const b = GL.face('duck' + V.light + V.season + a.o.head, q, { k: 'duck', head: a.o.head, light: V.light, season: V.season })?.bits[0], since = a.act ? t - a.act.t0 : -1, hop = V.calm ? 0 : since >= 0 ? 9 * Math.abs(Math.sin(since * 7)) : a.walks ? 1.5 * Math.abs(Math.sin(a.phase)) : 0, m = a.dir && a.dir[0] - a.dir[1] > 0; if (b) m ? GL.quad(b.i, b.x, b.y, b.pw, b.ph, px - b.l * k, py + (b.t - hop) * k, -b.w * k, 0, 0, b.h * k, GL.fade(o), 0) : GL.put(b, px, py - hop * k, k, GL.fade(o)); return; }
  if (n >= 0) { const l = book(a), x = GL.face(l.what, q, l.job, 0, V.steady); if (x) return GL.put(x.bits[0], px, py, k, GL.fade(o * soft(a, true)), 0, n - l.from); }
  const w = 66 * s * k + 2, h = 102 * s * k + 2, f = GL.fresh(w, h), o2 = soft(a, f); if (!f) return; const { g } = f; g.save(); g.beginPath(); g.rect(f.x, f.y, f.bit.pw, f.bit.ph); g.clip(); g.setTransform(k, 0, 0, k, f.x + 1 + 26 * s * k, f.y + 1 + 92 * s * k); F.draw(g, a, { t, rain: V.weather === 'rain', calm: V.calm }); g.restore(); const b = f.bit; GL.quad(b.i, b.x, b.y, b.pw, b.ph, px - 26 * s * k - 1, py - 92 * s * k - 1, b.pw, 0, 0, b.ph, GL.fade(o * o2), 0);
}
/* What moves on buildings and vehicles, put together from dots, lines and small flip books. X, Y: where its picture hangs */
function living(l, X, Y, k, at) {
  const W = V.W * V.dpr, H = V.H * V.dpr, q = GL.level(k), small = (what, job) => GL.face(what, q, job, 1, V.steady)?.bits[0];
  for (const m of l) {
    const x = X + m.x * k, y = Y + m.y * k; if (x < -190 * k || x > W + 190 * k || y < -90 * k || y > H + 150 * k) continue;
    if (m.k === 'smoke') { const u = at + Math.abs(m.x) % 7, n = k < .3 ? 8 : undefined; for (const [f, d, c] of [[1, 0, K.mix(m.c, '#a9b6cc', .24)], [.62, -2.5, m.c]]) { const c2 = GL.tinted(c, .96); if (f < 1 && k < .2) continue; K.puffs(u, V.wind, (a, b, r) => GL.dot(x + (a + d) * k, y + (b + d) * k, r * f * k, c2), n); } }
    else if (m.k === 'flag') { const b = small('flag' + m.c + m.s, { k: 'flag', c: m.c, s: m.s }); if (b) GL.put(b, x, y, k, GL.PLAIN, 0, Math.floor((at / Math.PI * 2 % 1) * 16)); }
    else if (m.k === 'water') { const b = small('water' + m.c + [m.r, m.h, m.d, m.n], { k: 'water', m }); if (b) GL.put(b, x, y, k, GL.PLAIN, 0, Math.floor((at * .9 % 1) * 24)); }
    else if (m.k === 'note') { const u = (at * .28 + m.p) % 1, b = small('note' + m.txt + m.c + m.s, { k: 'note', txt: m.txt, s: m.s || 20, c: m.c }); if (b) GL.put(b, x + (9 * Math.sin(u * 7 + m.p * 6) + (m.dx || 0) * u) * k, y - 58 * u * k, k, GL.fade(Math.sin(Math.PI * u))); }
    else if (m.k === 'clock') { const d = new Date(), h = (d.getHours() % 12 + d.getMinutes() / 60) * Math.PI / 6, n = d.getMinutes() * Math.PI / 30; for (const [g, len, w] of [[h, .5, .17], [n, .76, .11]]) GL.line(x, y, x + Math.sin(g) * m.r * len * k, y - Math.cos(g) * m.r * len * k, Math.max(1.2, m.r * w) * k, GL.tinted('#2c1c40')); }
    else if (m.k === 'sails') K.sails(m, V.calm ? 1.2 : t, (x0, y0, x1, y1, w, c) => GL.line(X + x0 * k, Y + y0 * k, X + x1 * k, Y + y1 * k, w * k, GL.tinted(c)));
    else if (m.k === 'blink') { const v = Math.sin(at * m.v + m.p), o = v > (m.at ?? 0) ? 1 : m.low ?? .25; if (m.r) { if (o) GL.dot(x, y, m.r * k, GL.tinted(m.c, o)); } else { const h = m.h * (.35 + .65 * Math.abs(v)); GL.line(x + m.w / 2 * k, y - m.w / 2 * k, x + m.w / 2 * k, y - (h - m.w / 2) * k, m.w * k, GL.tinted(m.c)); } }
  }
}

/* ---------- The streets. The whole city has its people, cars and bikes from the start, and they go about their day whether you look or not. So nobody has to appear or disappear in front of you ---------- */
const AREA = { quay: 'old', markt: 'old', deck: 'old', kirch: 'old', rosen: 'old', gasse: 'old', linden: 'live', haupt: 'live', park: 'green', west: 'green', quer: 'live', garten: 'live', ufer: 'culture', bank: 'culture', new: 'station', bahn: 'station', platz: 'station', sued: 'station', werft: 'island', mole: 'island', wald: 'forest', tal: 'forest', bach: 'forest', schloss: 'forest', allee: 'gov', spree: 'gov' };
const COATS = ['#c94f7f', '#4f7fae', '#d98a3a', '#5f8f86', '#7f67a8', '#d9574a', '#3f8f86', '#8f3f4f', '#e0a83a', '#4f6fa0'], HAIR = ['#d9a24a', '#4a2f3a', '#3b2a35', '#8a4a2c', '#6b3a2c', '#b9b3bd', '#2f2436'], HATS = ['#3b2a45', '#8a5a3c', '#e9dcc4'];
let street = [], ducks = null, counted = -9, tram = null, seeds = 0, looks = null;
const allowed = w => ({ forest: V.open.forest, gov: V.open.gov, island: V.open.island })[AREA[w.id]] ?? true, cars = w => w.kind === 'road' && w.id !== 'allee' && w.id !== 'spree';
/* On a road that is still a track, carts and tractors go instead of cars */
const rural = w => (V.town.way[w.id] ?? 3) < 2;
/* How many there should be: more in a city that has grown, fewer at night and in the rain. Whoever is too many goes, and whoever is missing comes, where you cannot see it */
function populate(all) {
  if (!all && t - counted < .4) return; counted = t; const ways = P.ways.filter(allowed), len = l => l.reduce((n, w) => n + w.line.length, 0), grown = Math.min(1, V.town.town * 1.15), full = (V.light === 'night' ? .45 : 1) * (V.weather === 'rain' ? .75 : 1), crowd = (.24 + .76 * grown) * full, drive = (.14 + .86 * grown) * full, roads = ways.filter(cars);
  for (const [kind, l, n] of [['walk', ways, len(ways) / 9 * crowd], ['car', roads, len(roads) / 27 * drive], ['bike', roads, len(roads) / 46 * drive * (V.season === 'winter' ? .4 : 1)]]) {
    const have = street.filter(a => a.kind === kind), want = Math.round(n), old = kind === 'car' && have.find(a => a.cart && !rural(a.road.w) && V.hidden(a.x, a.y, 130)); let miss = want - have.length; if (old) { street.splice(street.indexOf(old), 1); miss++; } if (miss < -2) { const off = have.find(a => !a.talk && !a.chat && V.hidden(a.x, a.y, 90)); if (off) street.splice(street.indexOf(off), 1); }
    for (let k = 0; miss > 0 && k < (all ? want * 6 : 12); k++) { let i = Math.floor(rnd() * len(l)), w = l[0]; for (w of l) { if (i < w.line.length) break; i -= w.line.length; } const p = w.line[i]; if (i < 2 || i > w.line.length - 3 || kind !== 'walk' && (p[0] > w.stop - 3 || street.some(b => b.car && Math.hypot(b.x - p[0], b.y - p[1]) < 6)) || !all && !V.hidden(p[0], p[1], 130)) continue; add(kind, w, i, p); miss--; }
  }
}
function add(kind, y, i, [x, z]) {
  looks ||= [...Array(38)].map(() => { const a = F.make({ coat: of(COATS), hair: of(HAIR), bun: rnd() < .35 ? 1 : 0, s: rnd() < .13 ? .74 : 1, hat: rnd() < .12 ? of(HATS) : '' }, 0, 0), { o, s, skin, umb, brings, wool, moves } = a; return { o, s, skin, umb, brings, wool, moves }; }); // who looks alike shares a flip book, and in a crowd nobody notices
  const n = seeds++, d = rnd() < .5 ? 1 : -1, a = F.make({}, x, z, { kind, road: { w: y, i, d }, lane: Math.max(-1, Math.min(1, (rnd() - .5) * 1.7)), until: 0, ...(kind === 'walk' ? of(looks) : { car: 1, bike: kind === 'bike', cart: kind === 'car' && rural(y), v: kind === 'car' ? (rural(y) ? 1.5 + rnd() * .5 : 3 + rnd() * .8) : 1.9 + rnd() * .5, seed: n }) });
  street.push(a); if (a.car) { F.drive(a, 0, V.open); [a.x, a.y] = a.pts.shift(); a.face = undefined; F.drive(a, 0, V.open); } else { F.step(a, .001, t, V.open); if (a.pts.length) [a.x, a.y] = a.pts[0]; } // begins beside the middle of the street
}
/* Nobody drives into the one in front. Who waits too long takes heart */
function clear(a) {
  const [dx, dy] = a.dir || [1, 0]; if (a.brave > t) return true; let ok = true; for (const b of street) { if (b === a || !b.car) continue; const x = b.x - a.x, y = b.y - a.y, on = x * dx + y * dy, side = Math.abs(x * dy - y * dx); if (on < .2 || on > 4.3 || side > 1.05) continue; const [p, q] = b.dir || [1, 0]; if (p * dx + q * dy > -.2 || b.id < a.id) { ok = false; break; } }
  if (ok && tram && !a.bike && a.road.w.id !== 'new' && Math.hypot(tram.x - a.x, tram.y - a.y) < 7.5 && (tram.x - a.x) * dx + (tram.y - a.y) * dy > 0) ok = false; if (ok) a.stuck = 0; else if (!a.stuck) a.stuck = t; else if (t - a.stuck > 5) { a.stuck = 0; a.brave = t + 2; } return ok;
}
function traffic(dt) { // the tram goes to and fro in town, in the shape the way to the government quarter has reached
  const s = V.step('gov'); if (!s.pic) { tram = null; return; } const l = P.way.new.line; tram ||= { u: 6, d: 1, wait: 2, x: 0, y: 0 }; const a = l.findIndex(p => p[0] >= P.TRAM[0]), b = l.findIndex(p => p[0] >= P.TRAM[1]), L = b - a;
  if (tram.wait > 0) tram.wait -= dt; else { const stop = tram.d > 0 ? (tram.u < L / 2 ? L / 2 : L) : (tram.u > L / 2 ? L / 2 : 0), rest = Math.abs(stop - tram.u), v = Math.min(5.5, .5 + rest * 1.6); tram.u += tram.d * Math.min(rest, v * dt); if (rest < .05) { tram.u = stop; tram.wait = 3; if (stop === 0 || stop === L) tram.d *= -1; else tram.u += tram.d * .06; } }
  const q = Math.max(0, Math.min(L - .01, tram.u)), i = a + Math.floor(q), f = q % 1, [x0, y0] = l[i], [x1, y1] = l[i + 1]; tram.x = x0 + (x1 - x0) * f; tram.y = y0 + (y1 - y0) * f; tram.dir = [x1 - x0, y1 - y0];
}
function swim(dt) {
  ducks ||= [[34.2, 9.6], [40.8, 11], [41.2, -12], [34.6, -17], [26, 50.5], [24.4, 92], [71.8, 86], [33, 131], [64, 121]].flatMap(([x, y], i) => [0, 1, 2].slice(0, 2 + i % 2).map(k => F.make({ beast: 'duck', head: k ? '#8a6a4a' : '#2f7a5a' }, x + k * .7, y + k * .5, { at: [x, y], v: .3 + .1 * k, wet: 1 })));
  for (const a of ducks) { if (a.act && t > a.act.t0 + 1.3) a.act = null; if (V.season === 'winter' && !a.act && a.id % 2) continue; if (!a.to || Math.hypot(a.to[0] - a.x, a.to[1] - a.y) < .15) { if (t < a.until) continue; a.until = t + 1 + rnd() * 5; const x = a.at[0] + (rnd() - .5) * 5, y = a.at[1] + (rnd() - .5) * 6; if (P.wet(x, y, -.9)) a.to = [x, y]; continue; } const dx = a.to[0] - a.x, dy = a.to[1] - a.y, d = Math.hypot(dx, dy), go = Math.min(d, a.v * dt * (a.act ? 5 : 1)); a.x += dx / d * go; a.y += dy / d * go; a.dir = [dx, dy]; }
}

/* ---------- The three rides. Each is lock, way and button in one ---------- */
const FOOT = { island: [[1.7, 3.8], [2, 4.8], [2.3, 6], [2.9, 7.6], [3.2, 8], [3.8, 11.2]], forest: [[1, 1], [3.2, 3.2], [3.2, 3.6], [3.2, 5], [3.2, 8]], gov: [[1.7, 3], [2, 7.4], [2, 8.6], [2, 5], [2, 8.6], [2, 8.9], [2, 10.2]] }, TALL = [2.4, 4.6, 3.4, 3.4, 4.2, 5.6];
const rides = Object.fromEntries(Object.values(P.rides).map(r => { const l = r.line, g = Math.atan2(l[2][1] - l[0][1], l[2][0] - l[0][0]); return [r.id, { ...r, u: 0, face: g, out: false, shake: -9 }]; })); let trip = null;
const onLine = (l, u) => { const q = Math.max(0, Math.min(.9999, u)) * (l.length - 1), i = Math.floor(q), f = q - i, a = l[i], b = l[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const seat = r => { const [x, y] = onLine(r.line, r.u); return [x, y]; }, view = r => { const [x, y] = P.px(r.look); return { x, y, s: Math.max(V.W < 700 ? .3 : .42, Math.min(.6, V.W / 2900)) }; };
/* Travels: the thing drives, and the view goes with it. It takes about a second. Tapping again jumps to the end */
function travel(id) {
  const r = rides[id]; if (trip || !V.step(id).open) return; hush(); const from = { ...V.cam }, to = r.out ? r.back || { ...pointOf(r.line[0]), s: Math.max(.45, V.cam.s) } : view(r); if (!r.out) r.back = from.s > .3 ? from : { ...from, s: .45 }; if (r.out && Math.hypot(to.x - P.px(r.look)[0], to.y - P.px(r.look)[1]) < 900) Object.assign(to, pointOf(r.line[0]));
  trip = { r, from, to, t0: performance.now(), ms: V.calm ? 1 : 1150, back: r.out }; r.out = !r.out; V.wake(); V.changed();
}
const pointOf = p => { const [x, y] = P.px(p); return { x, y: y - 60 }; };
/* Where the view is during a trip, or null */
function follow(at) {
  if (!trip) return null; const { r, from, to, back } = trip, u = Math.min(1, (at - trip.t0) / trip.ms), e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2; r.u = back ? 1 - e : e; const [x, y, g] = onLine(r.line, r.u), want = r.id === 'gov' ? g : back ? g + Math.PI : g, turn = Math.atan2(Math.sin(want - r.face), Math.cos(want - r.face)); r.face += turn * Math.min(1, u > .97 ? 1 : .28);
  const on = pointOf([x, y]), a = ease(u * 2.6), b = ease((u - .5) * 2), mid = Math.max(.42, Math.min(.62, (from.s + to.s) / 2)), mix = (p, q, k) => p + (q - p) * k, cam = { x: mix(mix(from.x, on.x, a), to.x, b), y: mix(mix(from.y, on.y, a), to.y, b), s: mix(mix(from.s, mid, a), to.s, b) }; if (u >= 1) { trip = null; counted = -9; V.changed(); } return cam;
}
const skip = () => { if (!trip) return false; trip.t0 = -1e9; V.wake(); return true; };
/* A tap on a ride, its sign, or what bars the way */
function ride(id) { if (V.step(id).open) return travel(id); const r = rides[id]; if (r.due) return; r.due = true; r.shake = t; V.wake(); setTimeout(() => { r.due = false; V.lock(id); }, V.calm ? 0 : 420); }
/* From the button on the page */
function go(id) { if (V.step(id).open) return travel(id); const r = rides[id], p = pointOf(r.line[0]); V.goTo(p.x, p.y, Math.max(.55, V.cam.s)); r.shake = t + (V.calm ? 0 : .9); }
/* What drives and swims is a picture for each direction. While a new direction is being painted, the one before stays. who: keeps it */
const model = (who, o, size = 1) => (m, k, ox, oy, q) => {
  const s = GL.face('thing' + V.light + V.season + JSON.stringify(o), q, { k: 'thing', o, light: V.light, season: V.season }, 0, V.steady) || GL.hold(who.sh), o2 = soft(who, s); if (!s) return; who.sh = s; const z = k * size, X = ox + m.X * k, Y = oy + (m.Y - m.up) * k - PLOT_Y * z, tint = GL.fade((m.o ?? 1) * o2, m.ride && V.hover === 'to-' + m.ride ? 1.08 : 1);
  for (const b of s.bits) if (!b.front) GL.put(b, X, Y, z, tint); if (s.info.live?.length) living(s.info.live, X, Y, z, V.calm ? 1.2 : t); for (const b of s.bits) if (b.front) GL.put(b, X, Y, z, tint);
};
const punts = [{}, {}, {}];

/* ---------- Everything on the streets and on the water right now, in the order in which it is painted ---------- */
function streets(q) {
  const l = []; shown = [];
  for (const a of street) {
    if (V.off(a.x, a.y, 90)) continue; const on = bridgeUnder(a.x, a.y), more = { up: on?.up || 0, on: on?.c, o: on?.o ?? 1 }; if (more.o <= .02) continue;
    if (!a.car) { l.push(P.mover(a.x, a.y, .5, .5, 0, { ...more, a, draw: (m, k, ox, oy, q) => body(a, k, ox, oy, q, m.up, m.o) })); continue; }
    const [dx, dy] = a.dir || [1, 0]; l.push(P.mover(a.x, a.y, a.bike ? .6 : F.CAR.w, a.bike ? 1.8 : F.CAR.len, Math.atan2(dy, dx), { ...more, a, draw: model(a, { kind: a.cart ? 'cart' : a.kind, seed: a.seed % 6, ...R.heading(dx, dy, 4) }, a.bike ? 1 : F.CAR.scale) }));
  }
  if (tram && !V.off(tram.x, tram.y, 300)) { const s = V.step('gov'), [dx, dy] = tram.dir, on = bridgeUnder(tram.x, tram.y); l.push(P.mover(tram.x, tram.y, 2, FOOT.gov[s.pic][1], Math.atan2(dy, dx), { up: on?.up || 0, on: on?.c, draw: model(tram, { kind: 'ride', id: 'gov', step: s.pic, ...R.heading(dx, dy, 3) }) })); }
  for (const a of ducks || []) if (!V.off(a.x, a.y, 60)) l.push(P.mover(a.x, a.y, .6, .6, 0, { low: 1, draw: (m, k, ox, oy, q) => body(a, k, ox, oy, q, K.WATER * CZ) }));
  for (let i = 0; i < 3; i++) { const q = P.punts, L = q.length - 1, at = (((V.calm ? 0 : t * .8) + i * L / 3 + 62) % L) / L, [x, y, g] = onLine(q, at); if (!V.off(x, y, 130)) l.push(P.mover(x, y, 1.6, 5, g, { low: 1, draw: model(punts[i], { kind: 'boat', seed: i, turn: Math.round((g * 180 / Math.PI - 90) / 4) * 4 }) })); } // punts, as on the Neckar
  for (const r of Object.values(rides)) { const m = rideAt(r); if (m) l.push(m); } return P.weave(l);
}
function rideAt(r) {
  const [x, y] = seat(r); if (V.off(x, y, 420)) return null; const s = V.step(r.id), [w, len] = FOOT[r.id][s.pic], since = t - r.shake, wob = since > 0 && since < .9 ? 7 * Math.sin(since * 38) * Math.exp(-since * 5) : 0, moving = trip?.r === r, live = V.calm ? 0 : 1, hop = r.id !== 'island' && s.open && !moving && !r.out && live ? Math.max(0, Math.sin(t * 6)) * (t % 4 < .52 ? 5 : 0) : 0, bob = r.id === 'island' ? live * 2 * Math.sin(t * 1.7) : moving && r.id === 'forest' ? live * 3 * Math.abs(Math.sin(t * 22)) : hop;
  const m = P.mover(x, y, w, len, r.face, { ride: r.id, draw: model(r, { kind: 'ride', id: r.id, step: s.pic, ...R.heading(Math.cos(r.face), Math.sin(r.face)) }), up: bob }); m.X += wob; return m;
}
/* On which bridge somebody is, and how high. o: under the roof of the gate house you cannot see them, so they fade as they go in */
function bridgeUnder(x, y) {
  const b = V.bridge, u = x - b.x + 7; if (u > -1.5 && u < 15.5 && Math.abs(y - b.y) < 1.8) { const n = Math.floor(V.look.bridge.up / 10); return { c: b, up: K.hump(-1.5, 15.5, n > 1 ? 1.15 : n ? 1 : .12)(u) * CZ, o: n > 1 ? Math.max(0, Math.min(1, Math.max(-.4 - u, u - 1.6) / .35)) : 1 }; }
  const s = V.span, w = s.w / 2, v = (x - s.x) * Math.cos(s.turn * Math.PI / 180) + (y - s.y) * Math.sin(s.turn * Math.PI / 180); return Math.abs(v) < w && Math.abs(y - s.y) < s.d ? { c: s, up: K.hump(-w, w, 1)(v) * CZ } : null;
}
/* Mist over a zone that is still shut: long flat clouds, as in the prints. Every step takes some away */
const banks = Object.values(P.rides).map(r => { const [x0, y0, x1, y1] = r.mist; return [r.id, [...Array(14)].map((_, i) => { const n = k => noise(i * 5.1 + k + r.id.length * 9); return { x: x0 + (x1 - x0) * n(1), y: y0 + (y1 - y0) * ((i * 5 % 14) + n(2)) / 14, s: 1.2 + n(3) * 1.1, p: n(4) * 6 }; })]; });
function mist(k, ox, oy) {
  for (const [id, l] of banks) { const s = V.step(id); if (s.open) continue; const n = Math.round(l.length * (1 - .75 * s.step / s.n)), b = GL.face('mist' + V.light, Math.min(2, GL.level(k * 1.8)), { k: 'mist', light: V.light }, 1, V.steady)?.bits[0]; if (b) for (const o of l.slice(0, n)) { if (V.off(o.x, o.y, 420)) continue; const [X, Y] = P.px([o.x, o.y]); GL.put(b, ox + (X + (V.calm ? 0 : 26 * Math.sin(t * .16 + o.p))) * k, oy + (Y - 40) * k, k * o.s, GL.fade(.95)); } }
}

/* ---------- Bubbles: at most two, above whoever speaks. A tap shows every word ---------- */
let bubbles = [], talk = null, quiet = 3; const told = [];
function say(a, line, secs, side = 0) {
  if (!line || !V.near) return; while (bubbles.length > 1 || bubbles.some(b => b.a === a)) drop(bubbles.find(b => b.a === a) || bubbles[0]); const [de, word, mean] = Array.isArray(line) ? line : citySay(line), el = document.createElement('button');
  el.type = 'button'; el.className = 'say'; el.tabIndex = -1; el.innerHTML = `<b lang="de">${esc(de)}</b><span>${esc(word)}</span>${mean && mean !== word ? `<i>${esc(mean)}</i>` : ''}`; const b = { a, el, until: t + secs, side, open: false };
  el.onclick = () => { b.open = !b.open; el.classList.toggle('open', b.open); b.until = b.open ? t + 14 : t + 1.5; b.w = 0; if (talk) talk.next = Math.max(talk.next, b.until + .2); V.wake(); }; $('city-live').append(el); bubbles.push(b); V.wake();
}
const drop = b => { b.el.remove(); bubbles = bubbles.filter(x => x !== b); };
function hush() { bubbles.slice().forEach(drop); if (talk) for (const a of talk.who) { a.chat = 0; a.talk = 0; } talk = null; quiet = t + 2; }
function hang() { // moves the bubbles along
  for (const b of bubbles.slice()) {
    const a = b.a, X = (a.x - a.y) * CX, Y = (a.x + a.y) * CY; if (t > b.until || a.gone || !V.near) { drop(b); continue; } b.w ||= b.el.offsetWidth; b.h = b.el.offsetHeight; const [x, y] = V.screen(X, Y - 64 * a.s - (a.lift || 0)), left = Math.max(6, Math.min(V.W - b.w - 6, x - b.w * (.5 - .32 * b.side))); let top = y - b.h - 9;
    const o = bubbles.find(x => x !== b); if (o && bubbles.indexOf(b) === 0 && o.top !== undefined && left < o.left + o.w + 4 && left + b.w > o.left - 4 && top + b.h > o.top - 4 && top < o.top + o.h) top = o.top - b.h - 5; if (x < -40 || x > V.W + 40 || y < 0 || y > V.H + 80 || V.covered(x, y)) { drop(b); continue; }
    b.left = left; b.top = Math.max(4, top); if (o && bubbles.indexOf(b) === 0 && o.top !== undefined && left < o.left + o.w && left + b.w > o.left && b.top + b.h > o.top && b.top < o.top + o.h) { drop(b); continue; } // no room for both at the upper edge: the older one goes
    b.el.style.transform = `translate(${Math.round(left)}px,${Math.round(b.top)}px)`; b.el.style.setProperty('--at', Math.round(Math.max(12, Math.min(b.w - 16, x - left))) + 'px');
  }
}
/* Small talk: two people who are close to each other, a few lines about what this city has */
function gossip() {
  if (talk) {
    if (t < talk.next) return; if (talk.i >= talk.lines.length || talk.who.some(a => a.act && a.act.name !== 'laugh')) { for (const a of talk.who) { a.chat = 0; a.talk = 0; } talk = null; quiet = t + 3 + rnd() * 5; return; }
    const line = talk.lines[talk.i], a = talk.who[talk.i % talk.who.length], ms = 1.7 + line[0].length * .06; talk.i++; for (const x of talk.who) x.chat = t + ms + 1.5; a.speaks = t + ms - .4; say(a, line, ms + 1.1, a === talk.who[0] ? -1 : 1); talk.next = t + ms; return;
  }
  if (t < quiet || !V.near || trip) return; quiet = t + 1.2; const l = shown.filter(a => !a.beast && !a.calls && !a.act && !a.tool && !a.gone && a.s > .5 && !V.hidden(a.x, a.y, -70) && !V.covered(...V.screen((a.x - a.y) * CX, (a.x + a.y) * CY - 60))), pairs = [];
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) { const a = l[i], b = l[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 3 && d > .5 && (a.home || null) === (b.home || null) && !a.going && !b.going) pairs.push([a, b]); } if (!pairs.length) return;
  const who = of(pairs), id = who[0].home?.place.id || '', area = id ? CITY.by[id].area : AREA[who[0].road.w.id] || 'lanes', chats = cityChats(V.facts(id, area)).filter(c => !told.includes(c)); if (!chats.length) { told.splice(0, 6); return; }
  const here = chats.filter(c => c.at !== 'any'), c = of(here.length && rnd() < .7 ? here : chats); told.push(c); if (told.length > 14) told.shift(); talk = { who: who[0].x - who[0].y < who[1].x - who[1].y ? who : who.reverse(), lines: c.lines, i: 0, next: t + .3 }; for (const a of talk.who) { a.chat = t + 9; a.talk = 1; }
}

/* ---------- Tapping ---------- */
/* Who is under a point of the screen, the ones in front first */
function who(px, py) {
  if (!V.near) return null; const k = V.cam.s, r = Math.max(11, 11 * k * 1.15); let best = null; for (const a of shown) { const [x, y] = V.screen(a.X, a.Y), h = (a.beast ? 26 : 54) * a.s * k; if (Math.abs(px - x) < r && py < y + 5 && py > y - Math.max(h, 24) - 4 && (!best || a.Y > best.Y)) best = a; } return best;
}
function poke(a) { if (a.calls) return a.home.place.id; if (talk?.who.includes(a)) { const [b] = talk.who.filter(x => x !== a); hush(); b.act = { name: 'laugh', t0: t + .4 }; } const line = F.tap(a, t); if (line) say(a, line, 2.4); V.wake(); return ''; }

/* ---------- Growing: what you built since your last visit rises in front of you ---------- */
let grow = null, waiting = [];
/* l: [id, how it looked when you last saw it], the first ones are shown, the rest is simply there */
function news(l) { waiting = l.slice(0, 3); if (V.calm) { waiting = []; return []; } return waiting.map(x => x[0]); }
function growing() {
  if (!grow && waiting.length && !trip && !V.busy) { const [id, was] = waiting.shift(), c = V.cell(id); if (!c) return; grow = { id, c, was, t0: t + .9, done: false, box: !c.hit || c.sh?.info?.open ? [2.6, 3.2, 10.8, 8.4, 3] : c.hit }; V.goTo(c.X, c.Y - 110, Math.max(.6, Math.min(.9, V.cam.s))); }
  if (!grow) return; const u = t - grow.t0; if (u > 1.15 && !grow.done) { grow.done = true; V.risen(grow.id); for (const a of [...(grow.c.folk || []), ...street]) if (Math.hypot(a.x - grow.c.x, a.y - grow.c.y) < 13 && !a.beast && !a.car) F.cheer(a, t + .2); const a = (grow.c.folk || []).find(a => !a.beast) || street.find(a => !a.car && Math.hypot(a.x - grow.c.x, a.y - grow.c.y) < 13); if (a) say(a, of(CITY_HELLO.cheer), 2.4); }
  if (u > 3.4) grow = null;
}
/* How much higher a place is drawn while it lands: a short bounce */
const bounce = id => { if (grow?.id !== id || !grow.done) return 1; const u = t - grow.t0 - 1.15; return u < .55 ? 1 + .07 * Math.sin(u / .55 * Math.PI * 2) * (1 - u / .55) : 1; };
function scaffold(c, k, ox, oy) {
  if (grow?.c !== c) return; const u = t - grow.t0, [x0, y0, x1, y1] = grow.box, h = Math.max(4, Math.min(8, grow.box[4])), up = Math.max(0, Math.min(1, (u + .7) / .8)), fall = Math.max(0, (u - 1.1) / .8), I = (x, y, z) => c.spot(x, y, z), X = ox + c.X * k, Y = oy + c.Y * k; if (fall >= 1.6) return;
  if (fall < 1) { // poles and boards; at the end they tip over and drop
    const put = (a, b, col, w, i) => { const s = fall > 0 ? Math.max(0, fall * 1.3 - noise(i) * .3) : 0, d = s * s * 260, r = s * (noise(i + 9) - .5) * 1.6, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, q = ([x, y]) => [mx + (x - mx) * Math.cos(r) - (y - my) * Math.sin(r) + (noise(i + 3) - .5) * 90 * s, my + (x - mx) * Math.sin(r) + (y - my) * Math.cos(r) + d], [p, e] = [q(a), q(b)]; GL.line(X + p[0] * k, Y + p[1] * k, X + e[0] * k, Y + e[1] * k, w * k, GL.tinted(K.lit(col, 'l'))); }; let i = 0; const H = h * up;
    for (const [p, q] of [[[x0 - .4, y1 + .5], [x1 + .5, y1 + .5]], [[x1 + .5, y1 + .5], [x1 + .5, y0 - .4]]]) { const n = 4; for (let j = 0; j <= n; j++) { const x = p[0] + (q[0] - p[0]) * j / n, y = p[1] + (q[1] - p[1]) * j / n; put(I(x, y, 0), I(x, y, H), '#8f5a3c', 5, i++); } for (let z = 1.8; z < H; z += 1.9) for (let j = 0; j < n; j++) { const at = j => I(p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n, z); put(at(j), at(j + 1), '#e0ad6a', 8, i++); } }
  }
  if (u > 1.05) { const s = Math.min(1, (u - 1.05) / 1.1), c2 = GL.tinted(K.lit('#fff3e2', 't'), .85 * (1 - s)); for (let i = 0; i < 16; i++) { const a = i / 16, [x, y] = I(i % 2 ? x0 + (x1 - x0) * a * 1.05 : x1 + .4, i % 2 ? y1 + .6 : y0 + (y1 - y0) * a * 1.1, 0); GL.dot(X + (x + (noise(i) - .5) * 130 * s) * k, Y + (y - 34 * s * noise(i + 5)) * k, (10 + 26 * s) * k, c2); } }
}

/* ---------- One step in time ---------- */
function step(at, dt) {
  t = at / 1000; now = at; dt = lap = Math.min(.1, dt / 1000); if (V.calm) { hang(); return; } populate(!street.length); for (const a of street) a.car ? F.drive(a, dt, V.open, clear(a)) : F.step(a, dt, t, V.open); traffic(dt); swim(dt); for (const c of V.places()) for (const a of c.folk || []) F.step(a, dt, t, V.open); gossip(); hang(); growing();
}
/* The scene for somebody who does not want movement: everybody is there and stands still */
function still() { if (!V.calm) return; if (!street.length) populate(true); traffic(0); swim(0); }
return { on(v) { V = v; }, step, still, streets, place, living, mist, follow, skip, ride, go, travel, who, poke, say, hush, news, bounce, scaffold, rideAt, get rides() { return rides; }, get trip() { return trip; }, get growing() { return grow?.id || ''; }, get street() { return street; }, get tram() { return tram; }, get shown() { return shown; }, get bubbles() { return bubbles; }, get talk() { return talk; }, reset() { counted = -9; quiet = t + 2; } };
})();
