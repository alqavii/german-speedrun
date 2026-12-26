// node test/city.js : the plan of the city against the app's own words, patterns, stories and conversations, then the rules, then every drawing.
// It lists the levels that have no content yet. Add --json file to get the plan as JSON.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), assert = require('assert/strict');
const src = require('./files.js').map(f => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n');
const app = new Function(src + `\n;return { THEMES, PATTERNS, WORLDS, STORIES, DIALOGS, WORD, CITY, CITY_BAD, CITY_LV, cityShare, cityDone, cityEmpty, cityLevel, cityNow, cityUp, cityCare, cityNeglect, cityLock, cityShut, cityTest,
  cityKeep, cleanCity, freshCity, cityFocus, cityFocusText, mergeStates, cityArt, CityKit, CityPlan, CityGround, CityRides, CityFolk, CITY_TALK, CITY_HELLO, cityChats, citySay }`)();
const { THEMES, PATTERNS, WORLDS, STORIES, DIALOGS, WORD, CITY, CITY_LV: LV } = app, { areas, list: T, by: topics } = CITY, bad = [...app.CITY_BAD];

/* ---------- The plan ---------- */
const once = (what, all, key) => {
  const seen = {}; T.forEach(t => t[key].forEach(x => (seen[x] ??= []).push(t.id)));
  Object.entries(seen).forEach(([x, w]) => { if (!all.includes(x)) bad.push(`${w}: no ${what} "${x}"`); if (w.length > 1) bad.push(`${what} "${x}" is in ${w.join(' and ')}`); });
  all.filter(x => !seen[x]).forEach(x => bad.push(`${what} "${x}" has no place`));
};
once('theme', [...new Set(THEMES.map(t => t.name))], 'themes'); once('story', STORIES.map(s => s.id), 'reads'); once('conversation', DIALOGS.map(d => d.id), 'talks');
WORLDS.forEach(w => { const n = T.filter(t => t.world === w[0]).length; if (n !== 1) bad.push(`world ${w[0]} is in ${n} places`); });
T.forEach(t => {
  t.also.forEach(id => { if (!WORD[id]) bad.push(`${t.id}: no word "${id}"`); });
  THEMES.filter(x => t.themes.includes(x.name) && !t.plan[x.level]).forEach(x => bad.push(`${t.id}: theme "${x.name}" is ${x.level}, but the plan has no ${x.level}`));
  PATTERNS.filter(p => p.world === t.world && !t.plan[p.level]).forEach(p => bad.push(`${t.id}: pattern ${p.id} is ${p.level}, but the plan has no ${p.level}`));
  if (t.look.length !== t.lv.length) bad.push(`${t.id}: ${t.lv.length} levels, ${t.look.length} looks`);
  if (t.lv.length && LV.indexOf(t.lv.at(-1)) - LV.indexOf(t.lv[0]) !== t.lv.length - 1) bad.push(`${t.id}: a level is missing in the middle`);
  if (t.lv.at(-1) !== 'C1' && !t.ends) bad.push(`${t.id}: stops at ${t.lv.at(-1)} without saying why`);
  if (t.lv.at(-1) === 'C1' && t.ends) bad.push(`${t.id}: goes to C1 but has an end`);
});
/* Locks: every need exists, one picture per step, no circles, and a level is never asked for before it can be reached */
const patt = Object.fromEntries(PATTERNS.map(p => [p.id, p.level]));
[...T, ...Object.values(areas)].forEach(x => {
  if ((x.need.length || x.lock.length) && x.lock.length !== x.need.length + 1) bad.push(`${x.id}: ${x.need.length} needs want ${x.need.length + 1} pictures, there are ${x.lock.length}`);
  x.need.forEach(n => { const [a, b] = n.split(':'); if (a === 'g' ? !patt[b] : !topics[a]?.plan[b]) bad.push(`${x.id}: need ${n} does not exist`); });
});
const opens = {}, openAt = (id, trail = []) => {
  if (trail.includes(id)) { bad.push('circle: ' + [...trail, id].join(' > ')); return 0; }
  return opens[id] ??= Math.max(0, ...[...topics[id].need, ...areas[topics[id].area].need].map(n => { const [a, b] = n.split(':'); if (a === 'g') return LV.indexOf(patt[b]); return topics[a] ? Math.max(LV.indexOf(b), openAt(a, [...trail, id])) : 0; }));
};
T.forEach(t => { const first = LV.indexOf(t.lv[0]), after = openAt(t.id); if (after > first) bad.push(`${t.id}: starts at ${LV[first]} but its lock asks for ${LV[after]}`); });

/* ---------- The rules ---------- */
const { cafe, club, meet } = topics, now = 1e12, day = 864e5, learner = () => ({ w: {}, p: {}, city: app.freshCity() });
const know = (s, t, lv, share, box = 3) => { const l = t.has[lv].words; l.slice(0, Math.ceil(l.length * share - 1e-9)).forEach(w => { s.w[w.id] = [box, now + day, now, 0]; }); t.has[lv].pats.slice(0, Math.ceil(t.has[lv].pats.length * share - 1e-9)).forEach(p => { s.p[p.id] = { n: 9, h: '1111', c: 1 }; }); return s; };
const test = (name, fn) => { try { fn(); } catch (e) { bad.push(`${name}: ${String(e.message).split('\n').slice(0, 6).join(' ')}`); } };
test('a new learner has only empty plots, and nothing is dark', () => { const s = learner(); T.forEach(t => assert.equal(app.cityNow(s, t), 0, t.id)); assert.deepEqual(app.cityNeglect(s, now), { dark: new Set(), wave: [] }); });
test('a building starts with the first word, met or known', () => { const s = learner(); s.w[cafe.has.A1.words[0].id] = [1, now, now, 0]; assert.equal(app.cityNow(s, cafe), 10); });
test('small extras come at 20, 40 and 60 percent', () => { for (const [share, n] of [[.2, 11], [.4, 12], [.6, 13], [.75, 13]]) assert.equal(app.cityNow(know(learner(), cafe, 'A1', share), cafe), n, String(share)); });
test('at 80 percent the next picture comes', () => { assert.equal(app.cityNow(know(learner(), cafe, 'A1', .8), cafe), 20); assert.equal(app.cityLevel(know(learner(), cafe, 'A1', .8), cafe), 'A2'); });
test('it does not grow into a level nobody has written', () => { const old = [cafe.has.B1, cafe.has.B2, cafe.has.C1]; cafe.has.B1 = cafe.has.B2 = cafe.has.C1 = { words: [], pats: [] }; assert.ok(app.cityEmpty(cafe, 'B1')); assert.equal(app.cityNow(know(know(learner(), cafe, 'A1', 1), cafe, 'A2', 1), cafe), 23); [cafe.has.B1, cafe.has.B2, cafe.has.C1] = old; });
test('an empty level below does not hold a place up', () => { const old = cafe.has.A1; cafe.has.A1 = { words: [], pats: [] }; assert.equal(app.cityNow(know(learner(), cafe, 'A2', .5), cafe), 22); cafe.has.A1 = old; });
test('finished means every planned level is written and done', () => { const t = T.find(x => x.lv.every(l => !app.cityEmpty(x, l))), s = learner(); t.lv.forEach(l => know(s, t, l, 1)); assert.equal(app.cityNow(s, t), 10 * t.lv.length + 9); });
test('nothing ever shrinks', () => { const s = know(learner(), cafe, 'A1', 1); assert.ok(app.cityKeep(s).includes('cafe')); s.w = {}; assert.equal(app.cityNow(s, cafe), 0); assert.equal(app.cityUp(s, cafe), 20); assert.deepEqual(app.cityKeep(s), []); });
test('a lock moves with each need, opens, and stays open', () => {
  const s = learner(), [a, b] = club.need, fill = (n, on) => { const [id, l] = n.split(':'); if (app.cityEmpty(topics[id], l)) topics[id].has[l] = { words: [{ id: 'x-' + n, level: l }], pats: [] }; if (on) know(s, topics[id], l, 1); };
  const empty = club.need.find(n => app.cityEmpty(topics[n.split(':')[0]], n.split(':')[1]));
  assert.equal(app.cityLock(s, club).step, 0); assert.equal(app.cityShut(s, club), 'club');
  if (empty) { const x = app.cityLock(s, club).need.find(n => n.need === empty); assert.equal(x.empty, true); assert.equal(x.met, false); assert.ok(!app.cityTest(s, club).words.some(w => w.id.startsWith('x-'))); }
  const old = [topics.music.has.A2]; fill(a, true); fill(b, false); assert.equal(app.cityLock(s, club).step, 1); assert.equal(app.cityLock(s, club).open, false);
  fill(b, true); assert.equal(app.cityLock(s, club).open, true); assert.ok(app.cityKeep(s).includes('club')); s.w = {}; assert.equal(app.cityLock(s, club).open, true); assert.equal(app.cityShut(s, club), '');
  topics.music.has.A2 = old[0];
});
test('a place in a shut zone is shut by the zone, then by itself', () => { const s = learner(); assert.equal(app.cityShut(s, topics.economy), 'gov'); s.city.open.gov = 1; assert.equal(app.cityShut(s, topics.economy), 'economy'); assert.equal(app.cityShut(s, topics.parliament), ''); });
test('neglected places: at most eight dark, three wave, the worst first', () => {
  const s = learner(), l = T.filter(t => t.area !== 'gov' && !t.need.length && !areas[t.area].need.length && t.lv.flatMap(x => t.has[x].words).length > 25).slice(0, 12);
  l.forEach((t, i) => t.lv.flatMap(x => t.has[x].words).slice(0, 5 + i).forEach(w => { s.w[w.id] = [3, now - 4 * day, now - 9 * day, 0]; }));
  const n = app.cityNeglect(s, now); assert.equal(n.dark.size, 8); assert.deepEqual(n.wave, l.slice(-3).reverse().map(t => t.id)); assert.ok(!n.dark.has(l[0].id));
  const four = learner(); cafe.has.A1.words.slice(0, 4).forEach(w => { four.w[w.id] = [3, now - 4 * day, 0, 0]; }); assert.equal(app.cityNeglect(four, now).dark.size, 0);
  const soon = learner(); cafe.has.A1.words.forEach(w => { soon.w[w.id] = [3, now - 2 * day, 0, 0]; }); assert.equal(app.cityNeglect(soon, now).dark.size, 0);
});
test('a chosen place becomes a list to practise', () => {
  const f = app.cityFocus('c:cafe:A1:'); assert.equal(f.words.length, cafe.has.A1.words.length); assert.equal(app.cityFocusText('cafe', ['A1']), 'c:cafe:A1:');
  const i = THEMES.findIndex(t => t.name === 'Baking and sweets'), g = app.cityFocus(app.cityFocusText('cafe', ['A2'], [i])); assert.deepEqual(g.words, THEMES[i].words);
  assert.ok(app.cityFocus('c:cases:A1:').pats.length > 1); const c = app.cityFocus('c:clock:A1:g'); assert.ok(c.pats.length && !c.words.length); assert.ok(app.cityFocus('c:clock::').words.length);
  const oldB1 = cafe.has.B1; cafe.has.B1 = { words: [], pats: [] };
  for (const x of ['', 'c:', 'c:nowhere:A1:', 'c:cafe:A9:', 'c:cafe:A1:0', 'c:cafe:A1:999', 'c:cafe:B1:', 'cg:x', 'c:cafe:A1::x', null, undefined, 7]) assert.equal(app.cityFocus(x), null, String(x));
  cafe.has.B1 = oldB1;
});
test('a broken save becomes a clean one', () => {
  for (const x of [undefined, null, 7, 'x', [], { up: 3, open: [1] }]) assert.deepEqual(app.cleanCity(x), app.freshCity());
  assert.deepEqual(app.cleanCity({ up: { cafe: 23, nowhere: 10, meet: 99, zoo: 1.5, inn: 15 }, seen: { cafe: 19 }, open: { club: 1, cafe: 1, forest: true }, test: { club: '2026-12-25', gov: 'x' } }), { up: { cafe: 23 }, seen: { cafe: 19 }, open: { club: 1, forest: 1 }, test: { club: '2026-12-25' } });
});

/* ---------- The ground: everything stands on dry land, off the streets, apart from each other, and is drawn from back to front ---------- */
const { CityPlan: P, CityGround } = app, all = P.items, spots = all.filter(o => o.kind === 'place'), said = o => o.place?.id || `${o.kind} at ${Math.round(o.X / 26)}, ${Math.round(o.Y / 13)}`;
test('every place has one spot', () => { assert.deepEqual([...Object.keys(P.SPOT), ...Object.keys(P.FREE)].sort(), T.map(t => t.id).sort()); assert.equal(spots.length, T.length); });
test('places stand straight to their street, all of a kind at the same distance', () => {
  for (const o of spots.filter(o => o.street)) {
    const l = o.street.line, runs = l.filter((p, i) => { const a = l[Math.max(0, i - 2)], b = l[Math.min(l.length - 1, i + 2)]; return Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) === o.mirror; }), [d, k] = P.near(runs, o.x, o.y), i = l.indexOf(runs[k]), a = l[Math.max(0, i - 5)], b = l[Math.min(l.length - 1, i + 5)], way = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, off = ((way - o.turn - (o.mirror ? 90 : 0)) % 180 + 270) % 180 - 90, want = o.street.w / 2 + { road: 1.5, lane: .5, path: .5, edge: 0 }[o.street.kind] + 6.9;
    if (Math.abs(d - want) > .6) bad.push(`${said(o)} is ${d.toFixed(1)} steps from the middle of ${o.street.id}, not ${want.toFixed(1)}`); if (Math.abs(off) > 7) bad.push(`${said(o)} stands ${off.toFixed(0)} degrees askew to ${o.street.id}`); if (Math.abs(o.turn) > 14) bad.push(said(o) + ' is turned too far to show its front');
  }
});
test('a bench stands along its path', () => { for (const o of all.filter(o => o.what === 'bench')) { const ok = P.ways.some(w => { const [d, i] = P.near(w.line, o.x, o.y), a = w.line[Math.max(0, i - 3)], b = w.line[Math.min(w.line.length - 1, i + 3)], g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, off = ((g - o.turn - (o.to % 2 ? 90 : 0)) % 180 + 270) % 180 - 90; return d < w.w / 2 + 2 && Math.abs(off) < 14; }); if (!ok) bad.push(said(o) + ' (bench) stands askew'); } });
test('the ways to the zones: a picture for every step, on the water or on the road, and nothing stands in front', () => {
  for (const r of Object.values(P.rides)) {
    assert.equal(app.CityRides.steps[r.id], areas[r.id].need.length + 1, r.id); const [x, y] = r.line[0], X = (x - y) * 26, Y = (x + y) * 13;
    for (const [a, b] of r.line) assert.equal(P.wet(a, b, r.id === 'island' ? -1.6 : 0), r.id === 'island', `${r.id} at ${a.toFixed(0)}, ${b.toFixed(0)}`); for (const h of all) if (h.kind === 'house' && Math.abs(h.X - X) < 150 && h.Y > Y && h.Y - Y < 200) bad.push(`${said(h)} hides the way to ${r.id}`);
  }
  for (const [a, b] of P.punts) if (!P.wet(a, b, -.8)) bad.push(`the punts run aground at ${a.toFixed(0)}, ${b.toFixed(0)}`);
});
test('nothing stands on top of something else, only what waits for a house is on its spot', () => {
  const solid = all.filter(o => ['place', 'house', 'span', 'wall', 'gate', 'deco'].includes(o.kind)), row = o => o.kind === 'wall' || o.kind === 'gate', small = all.filter(o => !solid.includes(o)); solid.forEach((a, i) => { for (const b of [...solid.slice(i + 1), ...small]) if (!(row(a) && row(b)) && b.till !== a && Math.abs(a.x - b.x) < 24 && Math.abs(a.y - b.y) < 24 && !P.apart(a.foot, b.foot)) bad.push(`${said(a)} and ${said(b)} overlap`); });
});
test('everything is on dry land, the bridges cross the river', () => {
  for (const o of all) { const over = o.place?.id === 'bridge' || o.kind === 'span', wet = (o.kind === 'post' ? [[o.x, o.y]] : o.foot).filter(p => P.wet(...p)).length; if (over) { assert.ok(P.wet(o.x, o.y), said(o) + ' is not over the river'); assert.equal(wet, 0, said(o) + ' ends in the river'); } else if (wet && o.what !== 'boat') bad.push(said(o) + ' stands in the river'); }
});
test('no place blocks a street, and every place is near one', () => { for (const o of spots) { if (o.place.id !== 'bridge') for (const w of P.ways) if (w.line.filter(([x, y]) => P.inside(o.foot, x, y)).length) bad.push(`${said(o)} stands on the way ${w.id}`); const d = Math.min(...P.ways.map(w => P.near(w.line, o.x, o.y)[0])); assert.ok(d < 19, `${said(o)} is ${Math.round(d)} steps from the next street`); } });
test('what stands in front is drawn later', () => { all.forEach((a, i) => { for (let j = i + 1; j < all.length; j++) { const b = all[j]; if (b.x0 < a.x1 - .5 && a.x0 < b.x1 - .5 && P.behind(b, a)) return bad.push(`${said(b)} is drawn after ${said(a)}, but stands behind it`); } }); });
test('no ordinary house hides a place', () => { for (const o of spots) for (const h of all) if (h.kind === 'house' && Math.abs(h.X - o.X) < 130 && h.Y > o.Y && h.Y - o.Y < 130) bad.push(`${said(h)} hides ${said(o)}`); });

/* ---------- The pictures: every drawn place in every state, light and season, without a broken number and inside its frame ---------- */
const { ART, LIGHTS, SEASONS } = app.CityKit, at = Object.fromEntries(spots.map(o => [o.place.id, o])); let drawn = 0;
const broken = o => Object.values(o).some(v => typeof v === 'number' ? !Number.isFinite(v) : typeof v === 'string' ? /NaN|undefined|Infinity/.test(v) : Array.isArray(v) ? v.includes(undefined) || broken(v) : false);
const frame = (o, top) => { const pts = o.a && Array.isArray(o.a) ? o.a : o.x !== undefined ? [[o.x, o.y]] : []; return o.t === 'h' || pts.every(([x, y]) => x > -452 && x < 452 && y > -top && y < 425); }; // the size the map keeps for a plot
for (const id in ART) if (!topics[id]) bad.push('a picture without a place: ' + id);
for (const t of T.filter(t => ART[t.id])) {
  const states = [{ up: 0 }, ...t.look.flatMap((_, i) => [0, 1, 2, 3, 9].map(x => ({ up: 10 * (i + 1) + x }))), ...t.lock.map((_, step) => ({ up: 0, step }))];
  states.forEach((s, n) => LIGHTS.forEach((light, i) => SEASONS.forEach((season, j) => { // dark windows and somebody waving take turns with the ordinary picture
    const turn = (n + i + j) % 3, o = { step: -1, ...s, light, season, dark: turn > 0, wave: turn > 1, name: t.de, turn: at[t.id].turn, mirror: at[t.id].mirror }, what = `picture of ${t.id} ${JSON.stringify(o)}: `; let a; drawn++;
    try { a = app.cityArt(t, o); } catch (e) { return bad.push(what + e.message); }
    if (!a.ops.length) bad.push(what + 'empty'); const no = [...a.ops, ...a.front, ...a.live].find(broken), out = [...a.ops, ...a.front].find(x => !frame(x, a.top)); if (no) bad.push(what + 'broken ' + JSON.stringify(no).slice(0, 120)); if (out) bad.push(what + 'outside its frame ' + JSON.stringify(out).slice(0, 160));
    if (turn > 1 && s.up && !a.live.some(m => m.k === 'wave')) bad.push(what + 'nobody waves'); if (turn > 0 && s.up && a.live.some(m => m.k === 'smoke')) bad.push(what + 'smoke from a dark house');
  })));
}
/* Before you begin: open country with a sign */
const { wild } = app.CityKit; let open = 0;
for (const t of T) {
  if (t.id !== 'bridge' && !wild.ids.includes(t.id)) bad.push(t.id + ': nothing stands there before you begin'); if (!ART[t.id]) bad.push(t.id + ': no drawing of its own');
  const states = [{ up: 0 }, ...(t.need.length ? t.lock.slice(1).map((_, step) => ({ up: 0, step })) : [])];
  states.forEach((s, n) => SEASONS.forEach((season, j) => { const o = { step: -1, ...s, light: LIGHTS[(n + j) % 4], season, dark: j === 1, wave: j === 2, name: t.de, turn: at[t.id].turn, mirror: at[t.id].mirror, map: j % 2 }, what = `the country at ${t.id} ${JSON.stringify(o)}: `; let a; open++; try { a = app.cityArt(t, o); } catch (e) { return bad.push(what + e.message); }
    const no = [...a.ops, ...a.front, ...a.live].find(broken), out = [...a.ops, ...a.front].find(x => !frame(x, a.top)); if (!a.ops.length) bad.push(what + 'empty'); if (no) bad.push(what + 'broken ' + JSON.stringify(no).slice(0, 120)); if (out) bad.push(what + 'outside its frame'); if (t.id !== 'bridge' && !a.open) bad.push(what + 'no open country'); if (!(a.hit?.length === 5)) bad.push(what + 'you cannot tap it'); }));
}
const kinds = new Map(); for (const o of all) if (!o.place) kinds.set([o.kind, o.what, o.style, o.seed, o.size, o.fir, o.tower, o.turn, o.mirror].join(), o); kinds.set('boat', { kind: 'boat', seed: 1, turn: 12 });
for (const o of [...kinds.values()]) if (o.kind === 'house') kinds.set([o.seed, 'small'].join(), { ...o, small: 1 }); else if (o.kind === 'span') kinds.set('wood' + o.x, { ...o, wood: 1 });
for (const o of kinds.values()) LIGHTS.forEach((light, i) => { const season = SEASONS[(i + (o.seed || 0)) % 4]; drawn++; try { const a = ['post', 'gate', 'deco'].includes(o.kind) ? app.CityRides.thing({ ...o, name: areas[o.id]?.name, shut: i % 2, step: i, last: 3 }, light, season) : CityGround.thing({ ...o, nap: i % 2 }, light, season), [l, t, w, h] = a.box, no = [...a.ops, ...a.front, ...a.live].find(broken), out = a.ops.find(x => x.t === 'p' && x.a.some(([x, y]) => x < l || x > l + w || y - 182 < t || y - 182 > t + h)); if (!a.ops.length && o.what !== 'hay') bad.push('nothing drawn for ' + said(o)); if (no) bad.push('broken picture of ' + said(o)); if (out) bad.push(`${said(o)} does not fit its picture ${JSON.stringify(a.box.map(Math.round))} ${JSON.stringify(out).slice(0, 300)}`); } catch (e) { bad.push(`picture of ${said(o)}: ${e.message}`); } });
for (const [id, n] of Object.entries(app.CityRides.steps)) for (let step = 0; step < n; step++) for (const [i, d] of [[0, 1], [0, -1], [1, 0], [-1, 0], [.5, 1], [-1, .4]].entries()) { drawn++; const a = app.CityRides.thing({ kind: 'ride', id, step, ...app.CityRides.heading(...d) }, LIGHTS[i % 4], SEASONS[(i + step) % 4]), no = [...a.ops, ...a.live].find(broken); if (no || !a.ops.length) bad.push(`the way to ${id}, step ${step}: ${JSON.stringify(no)?.slice(0, 120)}`); }
/* ---------- What moves: cars that pass each other do not touch, and whoever is nearer to you is painted on top ---------- */
const { CityFolk: F } = app, car = (x, y, g, more) => P.mover(x, y, F.CAR.w, F.CAR.len, g, more), over = (a, b) => { const lo = Math.max(a.x0, b.x0), hi = Math.min(a.x1, b.x1); if (hi - lo < 4) return 0; let n = 0; for (let k = 1; k < 8; k++) n += Math.sign(P.reach(a, lo + (hi - lo) * k / 8) - P.reach(b, lo + (hi - lo) * k / 8)); return Math.abs(n) === 7 ? Math.sign(n) : 0; }; // 1: a is nearer in every column of the screen that both of them share
const drives = P.ways.filter(w => w.kind === 'road'), seated = (w, i, d) => { const a = { car: 1, road: { w, i, d }, x: w.line[i][0], y: w.line[i][1], v: 3, pts: [], was: w.id + i }; F.drive(a, 0); a.x = a.pts[0][0]; a.y = a.pts[0][1]; a.pts.shift(); a.face = undefined; F.drive(a, 0); return a; };
test('cars on opposite sides of a street pass without touching', () => { for (const w of drives) for (let i = 6; i < w.line.length - 6; i += 3) { const a = seated(w, i, 1); for (const e of [-2, -1, 0, 1, 2]) { const b = seated(w, i + e, -1); if (a.road.w === w && b.road.w === w && !P.apart(P.box4(a.x, a.y, F.CAR.len, F.CAR.w, a.face * 180 / Math.PI), P.box4(b.x, b.y, F.CAR.len, F.CAR.w, b.face * 180 / Math.PI))) return bad.push('cars touch in ' + w.id + ' at ' + i); } } });
test('of two that pass each other the nearer one is painted on top', () => {
  let seen = 0; const wrong = new Set(); for (const w of drives) for (let i = 6; i < w.line.length - 6; i += 2) for (const e of [-3, -2, -1, 0, 1, 2, 3]) { const [a, b] = [seated(w, i, 1), seated(w, i + e, -1)].map(c => car(c.x, c.y, c.face)), way = over(a, b); if (!way) continue; seen++; const l = P.weave([a, b]); if ((l.indexOf(a) > l.indexOf(b) ? 1 : -1) !== way) wrong.add(w.id); } assert.ok(seen > 300, seen + ' meetings'); for (const id of wrong) bad.push('the wrong car is on top in ' + id);
  const w = P.way.haupt, crowd = []; for (let i = 4; i < w.line.length - 4; i++) for (const d of [1, -1]) if (i % 5 === (d > 0 ? 0 : 2)) { const c = seated(w, i, d); crowd.push(car(c.x, c.y, c.face), P.mover(c.x + 2.2, c.y + .4, .5, .5, 0)); } const l = P.weave(crowd.slice()); assert.equal(l.length, crowd.length); let mixed = 0; for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (over(l[i], l[j]) > 0 && Math.abs(l[i].Y - l[j].Y) < 130) mixed++; assert.equal(mixed, 0, mixed + ' of a crowd are painted in the wrong order');
});
test('what moves is painted before the houses in front of it and after those behind it', () => { let n = 0; for (const w of drives) for (let i = 6; i < w.line.length - 6; i += 4) { const c = seated(w, i, 1), m = car(c.x, c.y, c.face); P.weave([m]); for (const h of all) if (h.kind === 'house' && h.x0 < m.x1 - 6 && h.x1 > m.x0 + 6 && Math.abs(h.Y - m.Y) < 400) { n++; const near = over(h, m); if (near && (m.slot <= h.at ? 1 : -1) !== near) return bad.push(said(h) + ' and a car in ' + w.id); } } assert.ok(n > 200, n + ' pairs'); });
test('a car at the end of its street turns round without a jump', () => { for (const w of drives) for (const d of [1, -1]) { const a = seated(w, d > 0 ? w.line.length - 9 : 8, d); let face = a.face, x = a.x, y = a.y; for (let k = 0; k < 900; k++) { F.drive(a, 1 / 60); const turn = Math.abs(Math.atan2(Math.sin(a.face - face), Math.cos(a.face - face))) * 180 / Math.PI, go = Math.hypot(a.x - x, a.y - y); if (turn > 6 || go > .09) return bad.push(`a car in ${w.id} jumps: ${turn.toFixed(0)} degrees, ${go.toFixed(2)} steps`); face = a.face; x = a.x; y = a.y; } } });
test('people go in and out through a door, not through a wall', () => { for (const id of ['cafe', 'inn', 'townhall', 'church', 'hair']) { const t = topics[id], a = app.cityArt(t, { up: 10 * t.look.length, step: -1, name: t.de, map: 1 }); assert.ok(a.doors.length, id + ' has no door'); for (const [x, y] of a.doors) assert.ok(x > 0 && x < 14 && y > 0 && y < 14, id + ': a door at ' + [x, y]); } });
test('a place on the map hands over its people, so they can walk', () => { let n = 0; for (const t of T.filter(t => ART[t.id])) { const a = app.cityArt(t, { up: 10 * t.look.length + 3, step: -1, name: t.de, map: 1 }); n += a.folk.length; let to = 0; for (const p of a.parts) { assert.ok(p.from >= to && p.to > p.from && p.to <= a.ops.length, t.id + ': parts out of order'); to = p.to; } } assert.ok(n > 25, n + ' people'); });

/* ---------- From village to town ---------- */
test('the town begins as a village and ends as a city', () => {
  const of = f => P.grown(P.keyOf(f)), top = t => 10 * topics[t].look.length, none = of(() => 0), full = of(id => top(id) + 9), homes = g => all.filter((o, i) => o.kind === 'house' && g.on[i]).length, whole = all.filter(o => o.kind === 'house');
  assert.ok(homes(none) > 8 && homes(none) < 26, homes(none) + ' houses at the beginning'); assert.ok(all.every((o, i) => o.kind !== 'house' || none.on[i] < 2), 'at the beginning there are only cottages'); assert.equal(homes(full), whole.length); assert.ok(all.every((o, i) => o.kind !== 'house' || full.on[i] === 2), 'at the end every house has all its floors');
  assert.equal(none.town, 0); assert.equal(full.town, 1); assert.deepEqual([none.old, none.station, none.lanes, none.isle, none.quay, none.quay2], [0, 0, 0, 0, false, false]); assert.deepEqual([full.old, full.station, full.lanes, full.isle, full.quay, full.quay2], [3, 3, 3, 3, true, true]); assert.ok(none.field.filter(Boolean).length > 15); assert.equal(full.field.filter(Boolean).length, 0); assert.ok(P.ways.every(w => w.kind === 'path' || full.way[w.id] === 3), 'every street is finished at the end');
  const early = all.filter((o, i) => o.kind === 'house' && none.on[i]); early.forEach((a, i) => { for (const b of early.slice(i + 1)) if (Math.hypot(a.x - b.x, a.y - b.y) < 8) bad.push('two cottages of the village stand wall to wall at ' + said(a)); });
});
test('nothing in the town ever gets less, whatever you learn next', () => {
  const rnd = app.CityKit.noise, waits = o => o.till || o.with; for (let run = 0; run < 6; run++) { const up = {}; let was = P.grown(P.keyOf(() => 0)); for (let n = 0; n < 130; n++) { const open = T.filter(t => (up[t.id] || 0) < t.look.length), t = run ? open[Math.floor(rnd(run * 1000 + n) * open.length)] : open[0]; if (!t) break; up[t.id] = (up[t.id] || 0) + 1; const g = P.grown(P.keyOf(id => 10 * (up[id] || 0)));
    for (const k of ['town', 'old', 'station', 'lanes', 'isle']) assert.ok(g[k] >= was[k], `${k} after ${t.id}`); for (const k of ['quay', 'quay2']) assert.ok(g[k] >= was[k], k); for (const id in g.way) assert.ok(g.way[id] >= was.way[id], 'the way ' + id); g.field.forEach((f, i) => assert.ok(f <= was.field[i], 'a field came back')); all.forEach((o, i) => { if (waits(o) ? g.on[i] > was.on[i] : g.on[i] < was.on[i]) assert.fail(`${said(o)} ${waits(o) ? 'came back' : 'went away'} after ${t.id}`); }); was = g; } }
});
test('a house and what waits on its spot are never there together', () => { for (const n of [0, 1, 2, 3, 4, 5]) { const g = P.grown(P.keyOf((id) => 10 * Math.min(n, topics[id].look.length))); all.forEach((o, i) => { if (o.till && g.on[i] && g.on[o.till.no]) bad.push(said(o) + ' stands in a house'); }); } });
test('early on there are carts, not cars', () => { for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1]]) { const a = app.CityRides.thing({ kind: 'cart', seed: 1, ...app.CityRides.heading(x, y) }, 'day', 'summer'); assert.ok(a.ops.length && !a.ops.find(broken)); } });

/* ---------- Small talk ---------- */
test('every line can be read word by word, and every condition means something', () => {
  const words = s => s.split(/\s+/).filter(w => /[\p{L}\d]/u.test(w)).length, line = ([de, word, mean], where) => { if (!de || !word) return bad.push(where + ': a line without its words: ' + de); if (/[=/|]/.test(de + word + mean)) bad.push(where + ': a sign too many in ' + de); if (!/^what|, as they/.test(word) && words(de) !== words(word)) bad.push(`${where}: ${words(de)} words, ${words(word)} explained: ${de} = ${word}`); };
  for (const c of app.CITY_TALK) { const where = c.lv + ' ' + c.at; if (!LV.includes(c.lv)) bad.push(where + ': no such level'); if (c.at !== 'any' && !topics[c.at] && !areas[c.at]) bad.push(where + ': no such place'); c.lines.forEach(l => line(l, where)); for (const w of c.when) { const n = /^(\w+)>=\d+$/.exec(w), [a, z] = w.split(':'); if (!(n ? n[1] === 'built' || topics[n[1]] || areas[n[1]]?.need.length : z ? ['open', 'shut'].includes(a) && areas[z]?.need.length : ['dark', 'xmas', 'rain', 'snow', 'leaves', 'petals', 'clear', ...LIGHTS, ...SEASONS].includes(w))) bad.push(where + ': what is "' + w + '"?'); } }
  for (const [k, l] of Object.entries(app.CITY_HELLO)) l.forEach(s => line(app.citySay(s), 'hello ' + k));
});
test('people always have something to say, and never something above your level', () => {
  const facts = (level, area) => ({ level, place: '', area, light: 'day', season: 'summer', weather: 'clear', event: '', dark: 0, built: 0, up: () => 0, step: () => 0, open: () => false });
  for (const lv of LV) for (const a in areas) { const l = app.cityChats(facts(lv, a)); if (l.length < 4) bad.push(`only ${l.length} talks in ${a} at ${lv}`); if (l.some(c => LV.indexOf(c.lv) > LV.indexOf(lv))) bad.push('too hard for ' + lv); }
  const built = c => c.when.some(w => /bridge/.test(w)); assert.ok(!app.cityChats(facts('C1', 'old')).some(built), 'they talk about a bridge that is not there');
});
console.log(app.CITY_TALK.length, 'small talks,', app.CITY_TALK.reduce((n, c) => n + c.lines.length, 0), 'lines');
console.log(spots.length, 'places on the map between', all.length - spots.length, 'houses, trees and small things');
console.log(drawn, 'pictures drawn of', Object.keys(ART).length, 'places,', open, 'of the open country before them');

/* ---------- What is left to write ---------- */
const out = process.argv.indexOf('--json'); if (out > 0) fs.writeFileSync(process.argv[out + 1], JSON.stringify({ areas: Object.values(areas), topics: T.map(({ has, ...t }) => ({ ...t, has: Object.fromEntries(Object.entries(has).map(([l, h]) => [l, [h.words.length, h.pats.length]])) })), opens }, null, 1));
const empty = T.flatMap(t => t.lv.filter(l => app.cityEmpty(t, l)).map(l => t.id + ':' + l));
Object.values(areas).forEach(a => { const own = T.filter(t => t.area === a.id); console.log(a.name.padEnd(18), String(own.length).padStart(2), 'places,', own.filter(t => t.need.length).length, 'with their own lock'); });
console.log(T.length, 'places,', T.reduce((n, t) => n + t.lv.length, 0), 'levels,', empty.length, 'still empty');
console.log('empty:', T.map(t => [t.id, t.lv.filter(l => app.cityEmpty(t, l))]).filter(x => x[1].length).map(([id, l]) => id + ' ' + l.join('+')).join(', '));
console.log('locks that wait for an empty level:', [...new Set([...T, ...Object.values(areas)].flatMap(x => x.need).filter(n => empty.includes(n)))].join(' ') || 'none');
console.log(bad.length ? '\n' + bad.join('\n') + `\n${bad.length} problems` : 'PASS');
process.exit(bad.length ? 1 : 0);
