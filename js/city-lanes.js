/* The workshop lanes (Werkstattgassen), across the river. Drawn so far: the old bridge that leads there. See look: in js/city.js.
   The bridge runs along x, the river below it along y. Its near side is drawn last, so people walk behind the wall. */
(K => {
const { ART, DARK, FLOWER, I, LW, RW, mix, lit, snow, warm, poly, dark, line, circ, path, halo, box, rect, bump, arch, say, glass, win, tower, person, dog, lamp, bunting, planter, scene, bridge, water, hump, before, stroke, clock, f } = K;
const X0 = -1.5, X1 = 15.5, Y0 = 5.2, Y1 = 8.8;
/* A lantern on a post, standing at height z */
const lantern = (x, y, z, h = 1.5) => { const [a, b] = I(x, y, z), t = b - h * 27; line([[a, b], [a, t]], '#3a2b4a', 3.2); if (!K.NAP && warm()) halo(a, t - 7, 40); poly([[a - 5, t], [a - 7, t - 14], [a + 7, t - 14], [a + 5, t]], K.NAP ? '#9a93ae' : '#ffe08a', K.NAP ? 'l' : 'e'); line([[a - 5, t], [a - 7, t - 14], [a + 7, t - 14], [a + 5, t], [a - 5, t]], '#3a2b4a', 1.7); path(`M${f(a - 9)} ${f(t - 14)}q9-11 18 0z`, snow() ? '#ffffff' : '#3a2b4a', 'l'); };
const wood = '#b07a48', beam = '#8f5a3c';
/* The wooden bridge. rough: only boards and ropes, before anything is built */
function planks(rough) {
  const rise = rough ? .12 : 1, up = hump(X0, X1, rise), N = 34, xs = [...Array(N + 1)].map((_, i) => X0 + (X1 - X0) * i / N), post = (x, y, top) => line([I(x, y, K.WATER), I(x, y, top)], beam, 6);
  dark([I(1.6, Y0, K.WATER), I(12.4, Y0, K.WATER), I(13.8, Y1 - .6, K.WATER), I(3, Y1 - .6, K.WATER)], .14);
  const rail = y => { const p = rough ? 5 : 11; for (let i = 0; i <= p; i++) { const x = X0 + .6 + (X1 - X0 - 1.2) * i / p; line([I(x, y, up(x)), I(x, y, up(x) + .95)], beam, rough ? 4 : 4.6); } if (rough) { for (let i = 0; i < p; i++) { const a = X0 + .6 + (X1 - X0 - 1.2) * i / p, b = X0 + .6 + (X1 - X0 - 1.2) * (i + 1) / p, [p1, q1] = I(a, y, up(a) + .85), [p2, q2] = I(b, y, up(b) + .85); stroke(`M${f(p1)} ${f(q1)}Q${f((p1 + p2) / 2)} ${f((q1 + q2) / 2 + 11)} ${f(p2)} ${f(q2)}`, '#d9b98a', 3, 'l'); } } else { for (const [h, w] of [[.5, 3], [.95, 5]]) line(xs.map(x => I(x, y, up(x) + h)), h > .6 ? (snow() ? '#ffffff' : '#c98f52') : wood, w, h > .6 ? 't' : 'l'); } };
  for (const x of [3.4, 7, 10.6]) post(x, Y0 + .1, up(x)); rail(Y0 + .1);
  poly([...xs.map(x => I(x, Y0, up(x))), ...xs.slice().reverse().map(x => I(x, Y1, up(x)))], snow() ? '#e6ebf8' : '#c9965e', 't'); let d = ''; for (let i = 1; i < 46; i++) { const x = X0 + (X1 - X0) * i / 46, p = I(x, Y0, up(x)), q = I(x, Y1, up(x)); d += `M${f(p[0])} ${f(p[1])}L${f(q[0])} ${f(q[1])}`; } stroke(d, '#5a3a2f', 1.4, 'e', snow() ? .14 : .34);
  before(() => { for (const x of [3.4, 7, 10.6]) { post(x, Y1 - .1, up(x)); if (!rough) { line([I(x, Y1 - .1, up(x) - .7), I(x + 1.1, Y1 - .1, up(x + 1.1) - .08)], beam, 4); line([I(x, Y1 - .1, up(x) - .7), I(x - 1.1, Y1 - .1, up(x - 1.1) - .08)], beam, 4); } } poly([...xs.map(x => I(x, Y1, up(x))), ...xs.slice().reverse().map(x => I(x, Y1, up(x) - .26))], wood, 'l'); rail(Y1 - .1); });
  return up;
}
/* The gate house at the end of the town: two white towers and an arch between them */
function gate(done) {
  const x = 1.1, c = '#f7efe4', cap = done ? '#4f9a8c' : '#5f6f86', o = { roof: cap, cap: 'onion', rings: [[2.5, .22], [4.9, .3]], wins: [[1.2, .7], [3.3, .9]], at: [-.5, .55] }; tower(x, Y0 - .5, 1.02, 5.2, c, o);
  const w = RW(x + .55, Y1), L = Y1 - Y0; box(x - .55, Y0, x + .55, Y1, 2.5, 4.3, c); const pts = [w.p(0, 0), w.p(0, 2.6), w.p(L, 2.6), w.p(L, 0), w.p(L - .55, 0), ...arch(w, .55, L - .55, 0, 2.2, 1).slice(2), w.p(.55, 0)]; poly(pts, c, 'r'); poly([I(x - .55, Y0 + .55, 0), I(x + .55, Y0 + .55, 0), I(x + .55, Y0 + .55, 1.3), I(x - .55, Y0 + .55, 1.3)], '#d9c9c4', 'l');
  bump(w, 0, L, 2.45, 2.62, .12, '#e3cfc0'); for (const u of [.9, L / 2, L - .9]) win(w, u, 2.95, .5, .85, { arch: 1, plain: 1, trim: '#e3cfc0' }); K.hip(x - .55, Y0, x + .55, Y1, 4.3, 1.3, cap, { ridge: 0, e: .22 });
  if (done) { const [a, b] = w.p(L / 2, 2.32, .16); path(`M${f(a - 8)} ${f(b - 9)}l16-8v13q-3 9-8 12q-6-2-8-8z`, '#c2403c', 'r'); }
  before(() => tower(x, Y1 + .5, 1.02, 5.2, c, o));
}
/* A stone figure on the wall */
const figure = (x, y, z, k) => { const [a, b] = I(x, y, z), c = '#efe3dd', d = '#cbbcc0'; poly([[a - 7, b], [a + 7, b], [a + 6, b - 12], [a - 6, b - 12]], d, 'l'); path(`M${f(a - 8)} ${f(b - 12)}q2-18 3-24q5-5 10 0q2 8 3 24q-8 4-16 0z`, c, 'l'); path(`M${f(a + 1)} ${f(b - 38)}q4 1 4 4q2 8 3 22l-6 2z`, d, 'r'); circ(a, b - 43, 5, c, 'l'); if (k % 2) line([[a + 7, b - 14], [a + 9, b - 54]], '#f0bf45', 2.4, 't'); else line([[a - 4, b - 32], [a - 11, b - 24], [a - 4, b - 20]], c, 3.6, 'l'); if (k > 1) path(`M${f(a - 6)} ${f(b - 47)}l2-6 3 3 2-4 2 4 3-3 1 6z`, '#f0bf45', 'l'); if (snow()) circ(a, b - 48, 3.4, '#ffffff', 't'); };
ART.bridge = {
  top: 330, hit: [-1.5, 4.6, 15.5, 9.4, 2.6], high: n => n > 1 ? 9.6 : 3, alone: () => water(1.5, 12.5),
  plot(name) { planks(1); before(() => K.wild.sign(name, -1.4, 10.4)); },
  draw(n, { extra, done, wave }) {
    const nap = K.NAP, keeper = { coat: '#3f6f8f', hair: '#4a2f3a', hat: '#3b2a45' }, l = [], on = (x, y, fn) => l.push([x, y, fn]); let up;
    if (n === 1) {
      up = planks(); const at = [[.2, 4.5], [7, 2], [13.8, 1.5]]; for (const [x] of at) lantern(x, Y0 + .1, up(x) + .9, .9); before(() => { for (const [x] of at) lantern(x, Y1 - .1, up(x) + .9, .9); if (extra > 0) for (const x of [3.6, 10.4]) { const w = LW(x - .9, Y1); bump(w, 0, 1.8, up(x) + .1, up(x) + .45, .34, '#8f5a3c'); K.flowers(w, .05, 1.75, up(x) + .45, .3); } if (extra > 1) { bunting(I(.2, Y1 - .1, up(.2) + 2.2), I(7, Y1 - .1, up(7) + 2.2), 20); bunting(I(7, Y1 - .1, up(7) + 2.2), I(13.8, Y1 - .1, up(13.8) + 2.2), 20); } });
      if (extra > 2 && !nap && !K.map) on(10.8, 6.2, (x, y) => dog(...ground(x, y, up)));
    } else {
      up = bridge(X0, X1, Y0, Y1, { a: 1.7, b: 12.3, rise: 1.15 }); gate(done); const at = [4.75, 8.7]; const far = [4.4, 7.2, 10.2];
      for (const [i, x] of far.entries()) done && i !== 1 ? figure(x, Y0, up(x) + .72, i + 1) : (extra > 0 || done) && lantern(x, Y0, up(x) + .7, 1);
      before(() => { for (const [i, x] of at.entries()) done ? figure(x, Y1, up(x) + .72, i * 2 + 1) : extra > 1 && lantern(x, Y1, up(x) + .7, 1); if (done) for (const x of [6.7, 11.6]) lantern(x, Y1, up(x) + .7, 1); if (extra > 2 && !done) for (const x of [6.7]) { const w = LW(x - 1, Y1); bump(w, 0, 2, up(x) + .3, up(x) + .62, .34, '#8f5a3c'); K.flowers(w, .05, 1.95, up(x) + .62, .3); } });
    }
    const man = (x, y, o) => { const [gx, gy] = ground(x, y, up); person(gx, gy, { ...o, paint: 1 }); };
    if (!nap && !K.map) { on(6.4, 6.3, (x, y) => man(x, y, { coat: '#c94f7f', hair: '#d9a24a', bun: 1 })); if (n > 1) on(9.3, 7.4, (x, y) => man(x, y, { coat: '#4f7fae', hair: '#3b2a35', s: .74 })); }
    if (wave) on(11.6, 7.2, (x, y) => man(x, y, { ...keeper, wave: 1, s: 1.35 })); else if (!nap && !K.map) on(12.4, 6.6, (x, y) => man(x, y, keeper)); scene(l);
  },
};
/* A point on the bridge, as the point on flat ground that is drawn at the same height */
const ground = (x, y, up) => { const z = up(x) * K.CZ / (2 * K.CY); return [x - z, y - z]; };
})(CityKit);
