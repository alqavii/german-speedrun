/* The plan of the city, laid out by hand: the river, the streets, which street every place belongs to, the ordinary houses in between, trees and lamps.
   No page code. All numbers are steps on the slanted grid of js/city-draw.js: x runs to the lower right, y to the lower left, and [0, 0] is on the market square.
   You always look at the lower left and lower right side of a house. So the streets run along x or along y, with gentle bends, and the places stand on their upper side, where you see the front.
   A place has no position of its own: it says which street it belongs to and how far along. Then it stands straight to that street, and always at the same distance.
   js/city-ground.js paints the ground, js/city-view.js puts it all on the page. */
const CityPlan = (() => {
const K = CityKit, uv = ([u, v]) => [(u + v) / 2, (v - u) / 2], px = ([x, y]) => [(x - y) * K.CX, (x + y) * K.CY];
const rnd = s => K.noise(s * 1.37 + 5.1);

/* ---------- By hand ---------- */
/* The middle of the river, from the hills down, and how wide it is there. Below the old bridge it opens into the harbour, with the shipyard island in it */
const RIVER = [[47, -150, 8], [45, -120, 8], [42, -96, 9], [39.5, -70, 9.5], [38.6, -44, 10.5], [37.8, -18, 11], [37.5, 3.5, 11], [37.4, 18, 11.5], [38.4, 32, 14], [41.5, 46, 27], [45.5, 60, 46], [47.5, 76, 54], [47.5, 92, 56], [46, 108, 54], [41, 124, 44], [32, 141, 29], [23, 158, 21], [14, 178, 18], [5, 202, 18], [-6, 236, 18], [-16, 262, 18]];
/* Quays have straight edges and corners, and three piers reach into the water */
const ISLAND = [[30.4, 60], [34, 56], [50, 55.2], [50, 51.4], [54, 51.4], [54, 55.6], [62, 57.6], [67.6, 63.6], [68.2, 84], [67.8, 107], [63.6, 116], [58, 119.4], [58, 125.6], [54, 125.6], [54, 120.6], [44, 121], [44, 127.4], [40, 127.4], [40, 120.4], [34, 118], [29.2, 111], [28.4, 100], [28.4, 66]];
/* Streets. kind: road (cars), lane (cobbles), path (gravel). up and low: which ordinary houses stand on the upper and on the lower side. tram: with rails. stop: cars turn round here */
const WAYS = [
  // the old town
  { id: 'quay', kind: 'lane', w: 2.8, up: 'old', p: [[30.5, -66], [29.5, -40], [29.2, -20], [29, 3.5], [29.2, 16], [29.5, 28.4]] },
  { id: 'markt', kind: 'lane', w: 2.8, up: 'old', low: 'old', p: [[29.5, 28.4], [14, 27.2], [-4, 26.4], [-23, 27]] },
  { id: 'deck', kind: 'lane', w: 2.8, p: [[11.5, 3.2], [20, 3.3], [30, 3.5], [45.5, 3.5]] },
  { id: 'kirch', kind: 'lane', w: 2, up: 'old', low: 'old', p: [[1, -8], [1.1, -18], [1.4, -27]] },
  { id: 'rosen', kind: 'lane', w: 2.2, up: 'old', low: 'old', p: [[29.3, -26.8], [14, -26.2], [1.4, -27], [-11, -28.6]] },
  { id: 'gasse', kind: 'lane', w: 2.2, up: 'old', low: 'old', p: [[-8, 8.5], [-22, 8.8], [-35, 10.2], [-48.5, 12]] },
  // where people live
  { id: 'linden', kind: 'road', w: 3, up: 'live', low: 'live', p: [[-23, 27], [-36, 25.6], [-50, 24]] },
  { id: 'haupt', kind: 'road', w: 3.2, up: 'live', low: 'live', p: [[-23, 27], [-22, 45], [-23.5, 64], [-26.5, 82], [-27.5, 100], [-25.5, 118], [-22, 136]] },
  { id: 'park', kind: 'road', w: 2.8, up: 'live', low: 'live', p: [[-48.5, 12], [-50, 24], [-51.5, 40], [-54, 58], [-55.5, 76], [-55, 95], [-52.5, 112], [-52, 126]] },
  { id: 'west', kind: 'road', w: 2.6, up: 'live', low: 'live', p: [[-82, 53], [-83.5, 68], [-84, 80], [-83, 91], [-81, 106], [-80.5, 119]] },
  { id: 'quer', kind: 'road', w: 2.6, up: 'live', low: 'live', p: [[13.7, 63], [-4, 64.6], [-23.5, 64], [-40, 61], [-54, 58], [-68, 55.5], [-82, 53]] },
  { id: 'garten', kind: 'road', w: 2.6, up: 'live', low: 'live', p: [[11.8, 98], [-8, 100.6], [-27.5, 100], [-42, 97.4], [-55, 95], [-70, 93], [-83, 91]] },
  // culture, along the river
  { id: 'ufer', kind: 'lane', w: 2.6, up: 'live', p: [[14, 27.2], [14.6, 45], [13.7, 63], [12, 80], [11.8, 98], [13.2, 116], [13.5, 132]] },
  { id: 'bank', kind: 'path', w: 1.8, p: [[29.5, 28.4], [27.5, 37], [22.5, 47], [18.8, 60], [17.4, 76], [16.4, 92], [16.4, 108], [16, 126], [13.5, 132], [9, 150], [0, 172], [-10, 200], [-24, 240]] },
  // around the station
  { id: 'new', kind: 'road', w: 5.4, tram: 1, stop: 124, up: 'city', low: 'city', p: [[29.5, -40], [45, -41.4], [68, -42], [97, -42], [127, -41], [143, -42.5]] },
  { id: 'bahn', kind: 'road', w: 3.4, up: 'city', low: 'city', p: [[62, -106], [65, -84], [66.6, -62], [68, -42], [68, -24], [67, -8], [67, 5.4]] },
  { id: 'platz', kind: 'road', w: 3.2, up: 'city', low: 'city', p: [[93, -104], [95.4, -84], [96, -62], [97, -42], [98.5, -24], [98, -8], [97, 6.2]] },
  { id: 'sued', kind: 'road', w: 3, up: 'city', low: 'city', p: [[123, -82], [125.4, -60], [127, -41], [128, -22], [127, -6], [126.5, 7]] },
  // workshops, over the bridge
  { id: 'bruecke', kind: 'lane', w: 2.8, up: 'lanes', low: 'lanes', p: [[45.5, 3.5], [67, 5.4], [97, 6.2], [126.5, 7], [142, 6]] },
  { id: 'werk', kind: 'lane', w: 2.8, up: 'lanes', low: 'lanes', p: [[67, 5.4], [68.2, 16], [69.8, 29], [72.5, 41]] },
  { id: 'mitte', kind: 'lane', w: 2.6, up: 'lanes', low: 'lanes', p: [[72.5, 41], [86, 40.6], [100, 40.6], [114, 42], [128, 41]] },
  { id: 'zunft', kind: 'lane', w: 2.8, up: 'lanes', low: 'lanes', p: [[97, 6.2], [98.2, 20], [100, 40.6], [103, 56], [105.2, 72], [106, 88], [104.5, 104]] },
  { id: 'anger', kind: 'lane', w: 2.6, up: 'lanes', low: 'lanes', p: [[126.5, 7], [127.4, 22], [128, 41], [126, 58]] },
  { id: 'kai', kind: 'path', w: 1.8, p: [[45.5, 3.5], [47, 18], [49.5, 32], [57, 44], [69, 54], [76, 66], [78.5, 80], [78.5, 95], [76, 111], [67, 128], [54, 145], [44, 164], [34, 190], [24, 220], [12, 260]] },
  // the shipyard island
  { id: 'werft', kind: 'lane', w: 2.6, p: [[36, 59.5], [46, 60], [47.2, 74], [47.6, 90], [47, 105], [46.5, 117]] },
  { id: 'mole', kind: 'lane', w: 2.2, p: [[46, 60], [58, 61.5], [63.5, 66], [64.6, 80], [64.8, 95], [63, 110], [54, 117], [46.5, 117]] },
  // behind the hedge
  { id: 'wald', kind: 'path', w: 1.8, p: [[-80.5, 119], [-82, 128], [-85, 139], [-86, 151]] },
  { id: 'tal', kind: 'path', w: 2, p: [[-86, 151], [-84.5, 164], [-83, 178], [-83, 194]] },
  { id: 'bach', kind: 'path', w: 2, p: [[-86, 151], [-70, 152.5], [-56, 153]] },
  { id: 'schloss', kind: 'path', w: 2, p: [[-56, 153], [-55, 168], [-54.5, 182], [-56, 196]] },
  // behind the city gate
  { id: 'allee', kind: 'road', w: 5.4, tram: 1, p: [[143, -42.5], [160, -44], [178, -44], [196, -42.5]] },
  { id: 'spree', kind: 'road', w: 3, p: [[196, -42.5], [198, -28], [197, -15], [178, -14.5], [160, -15], [150, -15.4], [146.8, -18], [146.4, -30], [146.6, -42.7]] },
];
/* The sides of the market square. Places stand along them as along a street */
const EDGES = [{ id: 'nord', kind: 'edge', w: 0, p: [[-18, -7.6], [0, -8.3], [18, -9]] }, { id: 'abend', kind: 'edge', w: 0, p: [[-8.9, -8], [-8.4, 8], [-8.2, 26]] }];
/* id: [street, how far along: x on a street that runs along x, y on one that runs along y] */
const SPOT = {
  // the old town: church, town hall, café and inn look at the square, market hall and kiosk close it on the fourth side
  church: ['nord', -7.6], townhall: ['nord', 8.8], cafe: ['abend', .3], inn: ['abend', 17.3], market: ['markt', 1.5], kiosk: ['markt', 17.2], club: ['gasse', -30.6], hair: ['rosen', 14.5],
  // where people live
  home: ['haupt', 37], health: ['haupt', 52.6], school: ['haupt', 73.2], hobby: ['haupt', 88.4], family: ['quer', -11.6], mind: ['garten', -11.6], uni: ['park', 82.5], hospital: ['park', 67.4], build: ['park', 104.5], diy: ['haupt', 109.5],
  // the green side
  nature: ['park', 34], zoo: ['park', 49], weather: ['west', 63], farm: ['west', 78], recycle: ['west', 102], love: ['bahn', -66.5], party: ['bahn', -81.5], airport: ['platz', -82], sport: ['sued', -66],
  // culture
  film: ['ufer', 37], music: ['ufer', 52.5], art: ['ufer', 73.2], books: ['ufer', 87.8], news: ['ufer', 108], feelings: ['ufer', 122.6],
  // around the station
  hotel: ['bahn', -51.6], shop: ['bahn', -32.8], town: ['bahn', -17.9], train: ['platz', -51.6], work: ['platz', -66.5], bank: ['platz', -32.8], phone: ['platz', -17.2], police: ['sued', -50.7], startup: ['sued', -31.6], car: ['sued', -16.8],
  // workshops
  gender: ['bruecke', 56.4], cases: ['bruecke', 85.5], verbs: ['bruecke', 114.5], plural: ['werk', 14.2], past: ['werk', 29], clock: ['zunft', 15], star: ['zunft', 29.9], doing: ['zunft', 51.5], paint: ['zunft', 66], sew: ['zunft', 81], order: ['anger', 16], build2: ['anger', 31],
  // the zones
  dock: ['werft', 68.3], data: ['werft', 82], energy: ['werft', 96.5], lab: ['werft', 109.6], physics: ['mole', 73], ocean: ['mole', 88], space: ['mole', 103],
  castle: ['tal', 160], dialect: ['tal', 175], sayings: ['tal', 190], tales: ['schloss', 162], poet: ['schloss', 177], philosophy: ['schloss', 192.6],
  parliament: ['allee', 154], court: ['allee', 169.5], economy: ['allee', 185], society: ['spree', 156], history: ['spree', 171], embassy: ['spree', 186],
};
/* Places that stand free: x, y, turned by */
const FREE = { meet: [2.4, 1.6, 0], bridge: [37.5, 3.5, 0] };
/* One floor for each part of the city. Everything on it stands on the same stone */
const OLD = [[-8, -33], [8, -42], [24, -46], [33, -44], [33, -20], [32.6, 4], [32.8, 22], [31, 31], [16, 33.5], [-6, 32.5], [-26, 31], [-37, 27], [-42, 14], [-41, -2], [-30, -13], [-18, -23]];
const PAVED = [[[49, -54], [72, -56], [104, -57], [133, -52], [136, -36], [134, -14], [131, 9], [108, 12], [84, 10], [61, 9], [49, 8], [47.5, -14], [48.5, -38]], [[49, 0], [74, -2], [106, 0], [132, 0], [133, 20], [133, 44], [122, 47], [108, 50], [111, 72], [110, 92], [99, 96], [88, 88], [84, 66], [80, 50], [66, 40], [56, 32], [51, 18]]];
/* Fields around the city: x, y, half as long, half as wide, turned */
const FIELDS = [[-112, 84, 9, 13, 4], [-110, 114, 8, 11, -4], [-24, 160, 13, 9, 4], [-28, 182, 14, 9, -3], [-10, 146, 9, 6, 6], [148, 26, 10, 9, 3], [150, 50, 11, 10, -4], [128, 78, 11, 9, 6], [128, 100, 12, 9, -3], [92, 122, 11, 9, 5], [68, 156, 11, 9, 2]];
/* Small greens: x, y, half as long, half as wide, turned */
const GREENS = [[-20, -13.5, 4, 3, 40], [21.6, -5.2, 4.4, 5, 0], [22, -17.5, 3, 4.2, 0], [-27.5, 17.5, 4, 4, 0], [81, -30, 3.2, 9, 3], [111.5, -10.5, 5, 2.6, 0], [84.5, -7, 3, 2, 0], [80, 22, 3.2, 8, 4], [112, 26, 3, 9, 2], [108, -29, 3.2, 7.2, -3], [76, -10, 3, 6.8, 3], [76, -52, 4.2, 4, 0], [105, -53, 4, 4.2, 0], [49, -26, 2.1, 3.2, 0], [85, 59, 2.5, 4.6, 4], [87, 73, 2.5, 4.4, -3], [94, 90, 4.4, 2.4, 0], [83, 48, 3.2, 3.2, 0], [104, 31, 2.4, 4.6, 3]];
/* Names over the ground when you are far away: [area, x, y] */
const NAMES = [['old', 3, 1], ['live', -40, 84], ['station', 88, -30], ['green', -66, 36], ['green', 96, -76], ['culture', 8, 78], ['lanes', 96, 32], ['island', 48, 88], ['forest', -72, 172], ['gov', 172, -32]];
/* The edges of the map in points. While a zone is shut, you can look as far as its gate */
const WORLD = { l: -7900, r: 6800, t: -1560, b: 3000, hills: -735, home: { l: -5900, r: 5250 } };
/* What the three zones are reached by: the way it takes from where it waits to where it arrives, what you look at there, the sign that shows the way (3: points to the left),
   what bars the way (the hedge, the city gate), and where the mist lies while the zone is shut */
const RIDES = {
  island: { p: [[34.2, 20.5], [34.6, 30], [31.5, 43], [27.4, 56], [25.7, 66], [25.8, 76]], look: [44, 82], post: [30.9, 13.6, 1], mist: [27, 54, 68, 122] },
  forest: { p: [[-80.8, 113], [-82, 128], [-85, 139], [-85.8, 149]], look: [-74, 172], post: [-78.2, 117, 1], gate: [-82.9, 131], mist: [-104, 137, -46, 202] },
  gov: { p: [[134.2, -41.7], [143, -42.5], [160, -44], [169, -44]], look: [171, -34], post: [131.6, -37.8, 0], gate: [141.6, -42.4], mist: [146, -62, 202, -10] },
};
/* The way of the punts, through the harbour on the far side of the island, and of the tram that goes to and fro in town */
const PUNTS = [[45, -120], [42, -96], [39.5, -70], [38.6, -44], [37.8, -18], [37.5, 3.5], [38, 18], [43, 31], [52.5, 43], [62.5, 50.5], [69.8, 60], [71.6, 76], [71.6, 94], [70, 110], [62, 123], [46, 132], [32, 142], [23, 158], [14, 178], [5, 202], [-6, 236], [-14, 256]], TRAM = [50, 118];
/* What stands here before anybody has learned anything: a few cottages around the green, and farms out in the fields next to these points */
const VILLAGE = { at: [1, 5], n: 12, farms: [[-44, 19], [-29, 58], [-60, 84], [20, 74], [74, -48], [104, 14]] };
/* Landmarks: what, x, y, how wide, seed, when they come (share of the whole town) */
const MARKS = [['mill', -47, -4, 3, 0, 0], ['mill', -103, 99, 3, 1, 0], ['tank', 113, -74, 3, 0, .22]];
/* Things in the harbour: what, x, y, as wide, as deep, seed, mirrored, when they come (share of the whole town) */
const HARBOUR = [['crane', 66.8, 79, 2, 3, 0, 1, .2], ['crane', 66.8, 99, 2, 3, 1, 1, .44], ['crane', 42, 125, 3, 3, 0, 0, .52], ['crane', 52, 53.2, 3, 3, 1, 1, .3], ['boxes', 41, 57.4, 4.4, 2.8, 1, 0, .24], ['lighthouse', 56, 123.6, 3.2, 3.2, 0, 0, 0]];

/* ---------- Lines: smooth curves through the points of the plan ---------- */
function curve(pts, step = 1) { // Catmull-Rom, cut into short steps of about the same length. A third number (width) runs along
  const l = pts, out = [l[0]];
  for (let i = 0; i < l.length - 1; i++) {
    const a = l[i - 1] || l[i], b = l[i], c = l[i + 1], d = l[i + 2] || c, n = Math.max(1, Math.round(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let k = 1; k <= n; k++) { const t = k / n; out.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); }
  }
  return out;
}
const near = (line, x, y) => { let best = 1e9, at = 0; for (let i = 0; i < line.length; i++) { const d = (line[i][0] - x) ** 2 + (line[i][1] - y) ** 2; if (d < best) { best = d; at = i; } } return [Math.sqrt(best), at]; };
const inside = (poly, x, y) => { let on = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) if ((poly[i][1] > y) !== (poly[j][1] > y) && x < (poly[j][0] - poly[i][0]) * (y - poly[i][1]) / (poly[j][1] - poly[i][1]) + poly[i][0]) on = !on; return on; };
const loop = l => { const n = l.length, out = []; for (let i = 0; i < n; i++) { const a = l[(i + n - 1) % n], b = l[i], c = l[(i + 1) % n], d = l[(i + 2) % n]; for (let k = 0; k < 8; k++) { const t = k / 8; out.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t))); } } return out; };
const river = curve(RIVER), ways = WAYS.map(w => ({ ...w, line: curve(w.p) })), way = Object.fromEntries(ways.map(w => [w.id, w])), edges = Object.fromEntries(EDGES.map(w => [w.id, { ...w, line: curve(w.p) }]));
const old = loop(OLD), paved = PAVED.map(loop), island = ISLAND.flatMap(([a, b], i) => { const [c, d] = ISLAND[(i + 1) % ISLAND.length], n = Math.ceil(Math.hypot(c - a, d - b) / 1.5); return [...Array(n)].map((_, k) => [a + (c - a) * k / n, b + (d - b) * k / n]); });
const rides = Object.fromEntries(Object.entries(RIDES).map(([id, r]) => [id, { ...r, id, line: curve(r.p, .5) }])), punts = curve(PUNTS);
const inRiver = (x, y, more = 0) => river.some(p => Math.abs(p[1] - y) < p[2] / 2 + more && Math.hypot(p[0] - x, p[1] - y) < p[2] / 2 + more);
const wet = (x, y, more = 0) => inRiver(x, y, more) && !(inside(island, x, y) && (more <= 0 || island.every(([a, b]) => Math.hypot(a - x, b - y) > more)));
/* Where on its street a place stands: the middle, how it is turned, and whether it is mirrored, because it looks to the lower right */
const GAP = { road: 1.5, lane: .5, path: .5, edge: 0 }, DEEP = 6.9;
function lotOn(id, at) {
  const w = way[id] || edges[id], L = w.line, a0 = L[0], b0 = L.at(-1), along = Math.abs(b0[0] - a0[0]) > Math.abs(b0[1] - a0[1]) && id !== 'spree' && id !== 'mole' || id === 'spree' ? 0 : 1; let i = 0, d = 1e9;
  L.forEach((p, k) => { const q = L[Math.min(L.length - 1, k + 1)], o = L[Math.max(0, k - 1)], runs = Math.abs(q[0] - o[0]) > Math.abs(q[1] - o[1]) ? 0 : 1, e = Math.abs(p[along] - at); if (runs === along && (e < d - 1e-9)) { d = e; i = k; } });
  const a = L[Math.max(0, i - 5)], b = L[Math.min(L.length - 1, i + 5)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const T = Math.hypot(tx, ty) * ((along ? ty : tx) < 0 ? -1 : 1); tx /= T; ty /= T;
  const off = w.w / 2 + GAP[w.kind] + DEEP, nx = along ? -ty : ty, ny = along ? tx : -tx; return { x: L[i][0] + nx * off, y: L[i][1] + ny * off, turn: Math.round((along ? Math.atan2(-tx, ty) : Math.atan2(ty, tx)) * 1800 / Math.PI) / 10, mirror: !!along, street: w };
}

/* ---------- Things that stand on the ground. Each has a footprint, so nothing overlaps and everything is drawn in the right order ---------- */
const box4 = (x, y, w, d, turn) => { const c = Math.cos(turn * Math.PI / 180), s = Math.sin(turn * Math.PI / 180); return [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, b]) => [x + (a * c - b * s) / 2, y + (a * s + b * c) / 2]); };
/* A plot with its corners cut off, because the yards are round */
const yard = (x, y, turn) => { const q = 6.7, k = 4.6, c = Math.cos(turn * Math.PI / 180), n = Math.sin(turn * Math.PI / 180); return [[-k, -q], [k, -q], [q, -k], [q, k], [k, q], [-k, q], [-q, k], [-q, -k]].map(([a, b]) => [x + a * c - b * n, y + a * n + b * c]); };
const apart = (A, B) => { for (const P of [A, B]) for (let i = 0; i < P.length; i++) { const [a, b] = P[i], [c, d] = P[(i + 1) % P.length], nx = d - b, ny = a - c, s = l => { let lo = 1e9, hi = -1e9; for (const [x, y] of l) { const v = x * nx + y * ny; if (v < lo) lo = v; if (v > hi) hi = v; } return [lo, hi]; }, [p, q] = s(A), [r, t] = s(B); if (q <= r + 1e-6 || t <= p + 1e-6) return true; } return false; };
/* What is near a point, found through squares of eight steps, so the whole city is worked out in a moment */
const CELL = 8, cellsOf = (x, y, r, fn) => { for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) for (let j = Math.floor((y - r) / CELL); j <= Math.floor((y + r) / CELL); j++) if (fn(i * 1000 + j) === false) return false; return true; };
const file = (map, k, v) => (map.get(k) || map.set(k, []).get(k)).push(v), trail = new Map(), shore = new Map(), stands = new Map();
for (const w of ways) w.line.forEach(([a, b], i) => file(trail, Math.floor(a / CELL) * 1000 + Math.floor(b / CELL), [a, b, w, i])); for (const p of river) for (let i = Math.floor((p[0] - p[2] / 2 - 9) / CELL); i <= Math.floor((p[0] + p[2] / 2 + 9) / CELL); i++) for (let j = Math.floor(p[1] / CELL) - 1; j <= Math.floor(p[1] / CELL) + 1; j++) shore.set(i * 1000 + j, 1);
const splash = (x, y, more) => cellsOf(x, y, 1, k => !shore.has(k)) ? false : wet(x, y, more);
const nextWay = (x, y, r) => { let best = null, d = 1e9; cellsOf(x, y, r, k => { for (const p of trail.get(k) || []) { const q = Math.hypot(p[0] - x, p[1] - y); if (q < d) { d = q; best = p; } } }); return [d, best]; };
const items = [], add = o => { [o.X, o.Y] = px([o.x, o.y]); const l = o.foot.map(px); o.x0 = Math.min(...l.map(p => p[0])); o.x1 = Math.max(...l.map(p => p[0])); o.y0 = Math.min(...l.map(p => p[1])); o.y1 = Math.max(...l.map(p => p[1])); o.shape = l; items.push(o); file(stands, Math.floor(o.x / CELL) * 1000 + Math.floor(o.y / CELL), o); return o; };
const settle = () => {
  for (const [id, [w, at]] of Object.entries(SPOT)) if (CITY.by[id]) { const l = lotOn(w, at); const o = add({ kind: 'place', place: CITY.by[id], ...l, foot: yard(l.x, l.y, l.turn) }), c = Math.cos(l.turn * Math.PI / 180), n = Math.sin(l.turn * Math.PI / 180); o.spot2 = (x, y) => { let p = x - 7, q = y - 7; if (o.mirror) [p, q] = [q, p]; return [o.x + p * c - q * n, o.y + p * n + q * c]; }; }
  for (const [id, [x, y, turn]] of Object.entries(FREE)) add({ kind: 'place', place: CITY.by[id], x, y, turn, mirror: false, foot: id === 'bridge' ? box4(x, y, 16.5, 4.4, turn) : yard(x, y, turn) });
  for (const r of Object.values(rides)) { // the sign (its board is wide, so its footprint is too), and what bars the way
    add({ kind: 'post', id: r.id, x: r.post[0], y: r.post[1], left: !!r.post[2], w: .5, d: .5, foot: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => { const u = (a < 0) === !!r.post[2] ? a * 6 : a * .6; return [r.post[0] + (u + b * .4) / 2, r.post[1] + (b * .4 - u) / 2]; }) }); if (!r.gate) continue; const [x, y] = r.gate;
    if (r.id === 'forest') { add({ kind: 'gate', id: r.id, x, y, w: 18.6, d: 1.8, foot: box4(x, y, 18.6, 1.8, 0) }); continue; }
    add({ kind: 'gate', id: r.id, part: 1, x, y, w: 2.6, d: 7.6, mirror: true, foot: box4(x, y - 1.4, 2.6, 7.6, 0) }); add({ kind: 'gate', id: r.id, part: 2, x, y, w: 3, d: 10.4, mirror: true, foot: box4(x, y + 3.7, 3, 3, 0) });
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) add({ kind: 'wall', tower: k === 5, x, y: y + s * (6.6 + 3.1 * k), w: .8, d: 3.1, turn: 0, mirror: k !== 5, foot: box4(x, y + s * (6.6 + 3.1 * k), k === 5 ? 2.6 : .8, k === 5 ? 2.6 : 3.1, 0), seed: k % 3 });
  }
  for (const [what, x, y, w, d, seed, m, from] of HARBOUR) add({ kind: 'deco', what, x, y, w, d, seed, mirror: !!m, foot: box4(x, y, w, d, 0), from });
  for (const [what, x, y, w, seed, from] of MARKS) add({ kind: 'deco', what, x, y, w, d: w, seed, from, mirror: false, foot: box4(x, y, w, w, 0) });
};
const free = (foot, x, y, r, { way: skip, gap = .3 } = {}) => {
  if (x > -9 && x < 14 && y > -9 && y < 12 || foot.some(([a, b]) => splash(a, b, 1.2)) || splash(x, y, 1.2)) return false;
  const street = cellsOf(x, y, r + 3, key => { for (const [a, b, w] of trail.get(key) || []) { if (w === skip || Math.abs(a - x) > r + 3 || Math.abs(b - y) > r + 3) continue; if (inside(foot, a, b)) return false; for (let k = 0; k < foot.length; k++) { const [p, q] = foot[k], [s, t] = foot[(k + 1) % foot.length], L = (s - p) ** 2 + (t - q) ** 2 || 1, m = Math.max(0, Math.min(1, ((a - p) * (s - p) + (b - q) * (t - q)) / L)); if (Math.hypot(a - p - (s - p) * m, b - q - (t - q) * m) < w.w / 2 + .25) return false; } } }); if (!street) return false;
  return cellsOf(x, y, r + 7.5, key => { for (const o of stands.get(key) || []) if (o.kind === 'place' ? !apart(o.foot, foot) : !apart(gap ? box4(o.x, o.y, (o.w || 1) + gap, (o.d || 1) + gap, o.turn || 0) : o.foot, foot)) return false; });
};
/* The ordinary houses: rows along the streets, each a little different. They stand straight to their street, and all houses of one kind at the same distance from it */
const HOUSE = { // width, depth, how far apart, how far from the street, how many of 100 spots stay empty
  old: { w: [3.8, 5.4], d: [4, 4.8], gap: [0, .15], back: .6, bare: 0 }, live: { w: [4.4, 6], d: [4, 4.6], gap: [1.8, 3.4], back: 2.6, bare: 6 }, city: { w: [5, 7.2], d: [4.6, 5.4], gap: [.1, 1], back: 1.6, bare: 4 }, lanes: { w: [3.8, 5.6], d: [4, 4.8], gap: [.05, .5], back: .6, bare: 4 },
};
/* An ordinary house never stands right in front of a place, or you could not see it */
const hides = (x, y, style) => Object.values(rides).some(r => { const [a, b] = r.line[4], du = Math.abs(x - y - a + b), dv = x + y - a - b; return dv > -3 && du < 13 && dv < 24 - du * .6; }) || items.some(o => { if (o.kind !== 'place') return false; const du = Math.abs((x - y) - (o.x - o.y)), dv = (x + y) - (o.x + o.y), big = o.place.id === 'meet'; return dv > 0 && du < (big ? 13 : 9.5) && dv < (big ? 24 : style === 'city' ? 20 : 15) - du * .4; });
/* The side of a street you look at from the front is the upper one: there the houses show their doors */
const sideOf = (line, m, up, reach = 2) => { const a = line[Math.max(0, m - reach)], b = line[Math.min(line.length - 1, m + reach)], T = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / T, ty = (b[1] - a[1]) / T, k = (ty - tx < 0) === up ? 1 : -1; return [ty * k, -tx * k, tx, ty]; };
function rows() {
  let n = 0;
  for (const w of ways) for (const side of ['up', 'low']) if (w[side]) {
    const h = HOUSE[w[side]], pick = ([a, b], s) => a + (b - a) * rnd(s), L = w.line.length; let i = 0;
    while (i < L - 1) {
      n++; const wd = pick(h.w, n), dp = pick(h.d, n + .3), m = Math.min(L - 1, Math.round(i + wd / 2)); if (m + wd / 2 > L) break;
      const [x, y] = w.line[m], [nx, ny, tx, ty] = sideOf(w.line, m, side === 'up', 3), off = w.w / 2 + h.back + dp / 2, X = x + nx * off, Y = y + ny * off, across = Math.abs(ty) > Math.abs(tx), g = across ? Math.atan2(-tx, ty) * 180 / Math.PI : Math.atan2(ty, tx) * 180 / Math.PI, turn = Math.round((g > 90 ? g - 180 : g < -90 ? g + 180 : g) * 2) / 2;
      const foot = across ? box4(X, Y, dp, wd, turn) : box4(X, Y, wd, dp, turn), py1 = px([X, Y])[1];
      if (Math.abs(turn) < 25 && rnd(n + .7) * 100 >= h.bare && !hides(X, Y, w[side]) && free(foot, X, Y, 4.4, { way: w, gap: h.gap[0] > 1 ? .8 : 0 }) && near(w.line, X, Y)[0] > dp / 2 + w.w / 2 - .2 && py1 > WORLD.hills + 60) {
        add({ kind: 'house', style: w[side], x: X, y: Y, w: across ? dp : wd, d: across ? wd : dp, len: wd, deep: dp, turn, mirror: across, door: side === 'up', foot, seed: n }); i += wd + pick(h.gap, n + .9);
      } else i += .7;
    }
  }
}
/* Every ordinary house belongs to the place next to it: each step of that place brings the next of its houses (need: how far the place must be). A few are there from the beginning, each on its own and not in a row */
const homes = [];
function belong() {
  const houses = items.filter(o => o.kind === 'house'), places = items.filter(o => o.place && o.place.id !== 'bridge' && !CITY.areas?.[o.place.area]?.need?.length), dist = (a, x, y) => Math.hypot(a.x - x, a.y - y), own = new Map(places.map(p => [p, []]));
  for (const h of houses) { let best = places[0]; for (const p of places) if (dist(p, h.x, h.y) < dist(best, h.x, h.y)) best = p; h.by = best.place.id; h.near = places.slice().sort((a, b) => dist(a, h.x, h.y) - dist(b, h.x, h.y)).slice(0, 5).map(p => p.place.id); own.get(best).push(h); }
  for (const [p, l] of own) l.sort((a, b) => dist(a, p.x, p.y) - dist(b, p.x, p.y)).forEach((h, k) => { h.need = .1 + .8 * k / l.length; });
  const [cx, cy] = VILLAGE.at, first = []; for (const h of houses.slice().sort((a, b) => dist(a, cx, cy) - dist(b, cx, cy))) if (first.length < VILLAGE.n && !first.some(o => dist(o, h.x, h.y) < 9)) { h.need = 0; first.push(h); } for (const [x, y] of VILLAGE.farms) { const h = houses.filter(a => !first.some(o => dist(o, a.x, a.y) < 12)).reduce((a, b) => dist(a, x, y) < dist(b, x, y) ? a : b); h.need = 0; first.push(h); } homes.push(...houses);
}
/* Fields lie between the streets as long as nobody builds there: x, y, half as long, half as wide, turned. till: the places that take their land */
const crofts = [];
function sow() {
  const yards = items.filter(o => o.place || o.kind === 'gate' || o.kind === 'deco'), core = [2, 4];
  for (let i = 0; i < 2600 && crofts.length < 46; i++) {
    const x = -96 + rnd(i + 21000) * 232, y = -84 + rnd(i + 22000) * 208, a = 4.5 + rnd(i + 23000) * 4.5, b = 4 + rnd(i + 24000) * 4, turn = Math.round((rnd(i + 25000) - .5) * 12), r = Math.hypot(a, b); if (Math.hypot(x - core[0], y - core[1]) < 31 || x + y < -50 || inside(island, x, y)) continue;
    const foot = box4(x, y, a * 1.7, b * 1.7, turn); if (foot.some(([p, q]) => splash(p, q, 3)) || splash(x, y, 3) || crofts.some(c => Math.hypot(c[0] - x, c[1] - y) < 24 && !apart(foot, box4(c[0], c[1], c[2] * 1.8, c[3] * 1.8, c[4]))) || FIELDS.some(c => Math.hypot(c[0] - x, c[1] - y) < 34 && !apart(foot, box4(c[0], c[1], c[2] * 1.9, c[3] * 1.9, c[4])))) continue;
    if (!cellsOf(x, y, r + 2, k => !(trail.get(k) || []).some(([p, q, w]) => Math.abs(p - x) < r + 3 && Math.abs(q - y) < r + 3 && !apart(foot, box4(p, q, w.w + 1.4, w.w + 1.4, 0)))) || yards.some(o => Math.abs(o.x - x) < 22 && Math.abs(o.y - y) < 22 && !apart(o.foot, foot))) continue;
    const near = yards.filter(o => o.place && o.place.id !== 'bridge').sort((p, q) => Math.hypot(p.x - x, p.y - y) - Math.hypot(q.x - x, q.y - y)).slice(0, 2).map(o => o.place.id); crofts.push(Object.assign([x, y, a, b, turn], { till: near, foot, houses: homes.filter(h => Math.abs(h.x - x) < 16 && Math.abs(h.y - y) < 16 && !apart(h.foot, foot)) }));
  }
}
const inCroft = (x, y, k = .84) => crofts.find(f => { const c = Math.cos(-f[4] * Math.PI / 180), n = Math.sin(-f[4] * Math.PI / 180), p = (x - f[0]) * c - (y - f[1]) * n, q = (x - f[0]) * n + (y - f[1]) * c; return Math.abs(p) < f[2] * k && Math.abs(q) < f[3] * k; });
/* Where a house will stand one day there is an old fruit tree, a bush or some hay for now */
function wait() {
  for (const h of homes) if (h.need > 0) { const n = rnd(h.seed + 31000), f = inCroft(h.x, h.y, 1); if (f || n > .8) continue; const at = { x: h.x + (rnd(h.seed + 32000) - .5) * 1.6, y: h.y + (rnd(h.seed + 33000) - .5) * 1.6, till: h }, foot = box4(at.x, at.y, 1, 1, 0);
    if (n < .5) add({ kind: 'tree', fir: h.style === 'city' && n < .12, ...at, size: .8 + Math.round(n * 4) / 5, seed: h.seed % 6, w: 1, d: 1, foot }); else add({ kind: 'bit', what: n < .72 ? 'bush' : 'hay', ...at, w: 1, d: 1, turn: 0, to: 0, foot, seed: h.seed % 5 }); }
}
/* What is left of the town wall, on the side of the hills, with its towers */
function rampart() {
  const l = old.filter(([x, y]) => { const u = x - y, v = x + y; return v < -8 && u < 44; }), step = 3; let d = 0, n = 0; const at = []; for (let i = 1; i < l.length; i++) { const L = Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]); if (L > 6) { d = 0; continue; } for (; d < L; d += step) { const t = d / L; at.push([l[i - 1][0] + (l[i][0] - l[i - 1][0]) * t, l[i - 1][1] + (l[i][1] - l[i - 1][1]) * t, Math.atan2(l[i][1] - l[i - 1][1], l[i][0] - l[i - 1][0]) * 180 / Math.PI]); } d -= L; }
  for (const [x, y, a] of at) {
    n++; let g = a, across = false; while (g > 90) g -= 180; while (g <= -90) g += 180; if (g > 45) { g -= 90; across = true; } else if (g < -45) { g += 90; across = true; } const tower = n % 7 === 3, foot = tower ? box4(x, y, 2.6, 2.6, 0) : across ? box4(x, y, .8, 3.1, g) : box4(x, y, 3.1, .8, g);
    if (free(foot, x, y, 2, { gap: 0 }) || !tower && !ways.some(w => near(w.line, x, y)[0] < w.w / 2 + 2) && !items.some(o => o.kind !== 'wall' && Math.abs(o.x - x) < 12 && Math.abs(o.y - y) < 12 && !apart(o.foot, foot))) add({ kind: 'wall', tower, x, y, w: tower ? 2.6 : across ? .8 : 3.1, d: tower ? 2.6 : across ? 3.1 : .8, turn: tower ? 0 : Math.round(g / 5) * 5, mirror: across && !tower, foot, seed: n % 3, area: 'old', from: .26 + .16 * rnd(n + 700) });
  }
}
/* Trees and lamps. They are small, so they find their own room */
const spotFree = (x, y, r) => { const f = box4(x, y, r * 2, r * 2, 0); return free(f, x, y, r, { gap: .5 }); };
const tree = (x, y, s, seed, fir = false, more) => add({ kind: 'tree', fir, x, y, size: Math.round(s * 5) / 5, seed: Math.floor(seed * 7) % 6, w: 1, d: 1, foot: box4(x, y, 1, 1, 0), ...more });
function plant() {
  for (const [i, [a, b, w, d]] of GREENS.entries()) for (const [p, r, z] of [[0, 0, .95], [.6, -.3, .8], [-.6, .35, .85]]) if (spotFree(a + p * w, b + r * d, .5)) tree(a + p * w, b + r * d, z, rnd(i * 3 + p), rnd(i + z) < .2);
  for (const [id, up, step, off] of [['bank', true, 6.5, 1.5], ['quay', false, 6, .9], ['kai', false, 7, 1.5], ['kai', true, 9, 1.7], ['ufer', false, 7, 1.1], ['mole', false, 9, 1], ['werft', false, 12, 1], ['new', true, 6, .95], ['new', false, 6, .95], ['bahn', false, 7, .95], ['platz', false, 7, .95], ['sued', false, 7, .95], ['haupt', false, 6, .95], ['haupt', true, 9, .95], ['park', false, 6, .95], ['park', true, 9, .95], ['west', false, 7, 1], ['west', true, 9, 1], ['quer', false, 7, .95], ['garten', false, 7, .95], ['linden', false, 5, .95], ['linden', true, 6, .95], ['zunft', false, 10, .9], ['werk', false, 10, .9], ['anger', false, 10, .9], ['bruecke', false, 11, .9], ['allee', true, 5, 1], ['allee', false, 5, 1], ['spree', false, 6, 1]]) {
    const w = way[id], l = w.line; for (let i = 3; i < l.length - 3; i += step) { const k = Math.round(i), [nx, ny] = sideOf(l, k, up), x = l[k][0] + nx * (w.w / 2 + off), y = l[k][1] + ny * (w.w / 2 + off); if (spotFree(x, y, .5)) tree(x, y, .7 + rnd(i + step) * .2, rnd(i * 3 + step), false, { ...(['new', 'allee', 'kai'].includes(id) ? { seed: 6 } : ['zunft', 'werk', 'anger', 'bruecke'].includes(id) ? { seed: 7 } : {}), ...(['bank', 'kai'].includes(id) || rnd(i + 41000) < .3 ? {} : { way: id, grade: rnd(i + 42000) < .5 ? 1 : 2 }) }); }
  }
  for (let i = 0; i < 6400; i++) { // groves: thick along the hills, behind the hedge and at the edge of the map, thin between the houses
    const u = -302 + rnd(i) * 566, v = -56 + rnd(i + 2000) * 286, x = (u + v) / 2, y = (v - u) / 2, wood = u < -214, edge = Math.max(0, Math.min(1, (-36 - v) / 12), wood ? .85 : (-u - 196) / 20, (u - 240) / 20, (v - 196) / 20), wild = .5 + .5 * Math.sin(u / 13 + 1.3) * Math.cos(v / 11), green = GREENS.some(q => Math.hypot((x - q[0]) / q[2], (y - q[1]) / q[3]) < .85), yes = green ? 1 : inside(old, x, y) ? .3 : edge > 0 ? .25 + edge * .6 : .06 + wild ** 3 * .6;
    if (rnd(i + 4000) > yes || inside(island, x, y) && rnd(i) > .3 || FIELDS.some(f => Math.hypot((x - f[0]) / f[2], (y - f[1]) / f[3]) < .95) || paved.some(p => inside(p, x, y)) && !green && rnd(i) > .2 || !spotFree(x, y, .8)) continue; const field = inCroft(x, y); tree(x, y, (wood ? .95 : .8) + rnd(i + 6000) * .45, rnd(i + 7000), rnd(i + 8000) < (wood ? .72 : .2 + edge * .5), { ...(rnd(i + 9000) < .1 ? { seed: 7 } : {}), ...(field ? { after: field } : {}) });
  }
}
function lamps() {
  for (const [id, step] of [['quay', 11], ['markt', 12], ['gasse', 13], ['rosen', 14], ['kirch', 12], ['werk', 14], ['zunft', 14], ['bruecke', 14], ['anger', 14], ['mitte', 14], ['linden', 13], ['haupt', 15], ['park', 15], ['ufer', 14], ['new', 14], ['bahn', 15], ['platz', 15], ['sued', 15], ['werft', 14], ['allee', 12], ['spree', 13]]) { const w = way[id], l = w.line; let up = true; for (let i = 4; i < l.length - 3; i += step) { up = id === 'quay' ? false : !up; const [nx, ny] = sideOf(l, i, up), x = l[i][0] + nx * (w.w / 2 + .35), y = l[i][1] + ny * (w.w / 2 + .35), f = box4(x, y, .3, .3, 0); if (!wet(x, y, .4) && !items.some(o => Math.abs(o.x - x) < 11 && Math.abs(o.y - y) < 11 && !apart(o.foot, f)) && !(x > -9 && x < 13 && y > -9 && y < 11)) add({ kind: 'lamp', x, y, w: .3, d: .3, foot: f, ...(id === 'allee' || id === 'spree' ? {} : { way: id, grade: 2 }) }); } }
}
/* Small things: benches, tubs of flowers, bushes, hay, sheep on the meadows, boats at the quay */
function bits() {
  const put = (what, x, y, r, seed = 0, turn = 0, to = 0, more) => { const f = box4(x, y, r * 2, r * 2, 0); if (free(f, x, y, r, { gap: .2 })) return add({ kind: 'bit', what, x, y, w: r * 2, d: r * 2, turn, to, foot: f, seed, ...more }); };
  /* a bench stands along its path and looks across it, or over the water */
  const seat = (id, up, step, off, water) => { const w = way[id], l = w.line; for (let i = 6; i < l.length - 4; i += step) { const [nx, ny, tx, ty] = sideOf(l, i, up, 3), along = Math.abs(ty) > Math.abs(tx), g = along ? Math.atan2(-tx, ty) * 180 / Math.PI : Math.atan2(ty, tx) * 180 / Math.PI, turn = Math.round((g > 90 ? g - 180 : g < -90 ? g + 180 : g) / 5) * 5; if (Math.abs(turn) <= 40) put('bench', l[i][0] + nx * (w.w / 2 + off), l[i][1] + ny * (w.w / 2 + off), .5, 0, turn, (along ? 1 : 0) + (up !== !!water ? 0 : 2), ['ufer', 'spree', 'bank'].includes(id) ? { way: id, grade: 1 } : {}); } };
  seat('bank', true, 12, .8); seat('kai', true, 15, .8, true); seat('ufer', false, 16, .8, true); seat('mole', false, 13, .8, true); seat('tal', false, 16, .8); seat('spree', false, 12, .8);
  for (const [id, up, step] of [['gasse', true, 9], ['rosen', false, 8], ['kirch', false, 7], ['markt', false, 9], ['werk', false, 9], ['zunft', false, 11], ['mitte', false, 10]]) { const w = way[id], l = w.line; for (let i = 5; i < l.length - 3; i += step) { const [nx, ny] = sideOf(l, i, up); put('tub', l[i][0] + nx * (w.w / 2 + .5), l[i][1] + ny * (w.w / 2 + .5), .3, i % 3, 0, 0, { way: id, grade: 2 }); } }
  /* gardens beside the houses where people live: washing on the line, beds, a shed for the tools */
  for (const h of homes) if (h.style === 'live') { const c = Math.cos(h.turn * Math.PI / 180), s = Math.sin(h.turn * Math.PI / 180), k = rnd(h.seed + 51000), side = h.len / 2 + 1.5, [p, q] = h.mirror ? [.3, side] : [side, .3]; put(k < .3 ? 'wash' : k < .75 ? 'beds' : 'shed', h.x + p * c - q * s, h.y + p * s + q * c, .7, h.seed % 5, h.turn, h.mirror ? 1 : 0, { home: h, mirror: h.mirror }); }
  for (let i = 0; i < 900; i++) { const u = -290 + rnd(i + 11000) * 540, v = -54 + rnd(i + 12000) * 270, x = (u + v) / 2, y = (v - u) / 2; if (inside(old, x, y) || paved.some(p => inside(p, x, y)) || inside(island, x, y)) continue; if (FIELDS.some(f => Math.hypot((x - f[0]) / f[2], (y - f[1]) / f[3]) < .7)) { if (i % 2) put('hay', x, y, .7, i % 3); } else if (inCroft(x, y)) { if (i % 3 === 0) put('hay', x, y, .7, i % 3, 0, 0, { with: inCroft(x, y) }); } else put(v < 20 && u < -120 && u > -200 && i % 3 ? 'sheep' : 'bush', x, y, .5, i % 5); }
  for (const [i, [a, b, w, d]] of GREENS.entries()) for (let k = 0; k < 7; k++) { const g = k * .9 + i; put('bush', a + Math.cos(g) * w * .72, b + Math.sin(g) * d * .72, .4, (i + k) % 5); }
  for (const [x, y, turn] of [[32.8, -14, -1], [32.8, -24, 2], [33.2, -31, 3], [32.4, 9.4, 0], [42.2, -9, 1], [43.2, 13, -4], [23.4, 55, 14], [38.2, 124.4, 0], [60, 123.2, 0]]) add({ kind: 'bit', what: 'boat', x, y, w: 1, d: 4, turn, foot: box4(x, y, 1.2, 4.6, turn), seed: 0 });
}
/* The other bridge: plain stone, for the cars */
const span = () => { for (const [id, arches] of [['new', 3]]) {
  const l = way[id].line, k = l.map((p, i) => [i, near(river, p[0], p[1])]).filter(([i, [d, j]]) => d < river[j][2] / 2 + .4), a = l[k[0][0]], b = l[k.at(-1)[0]], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, L = Math.hypot(b[0] - a[0], b[1] - a[1]) + 2, turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; add({ kind: 'span', id, x, y, w: L, d: way[id].w + 1, turn, arches, foot: box4(x, y, L, way[id].w + 1.2, turn) });
} };

/* ---------- Which thing stands in front of which. Two things that share a stretch of the screen from left to right are compared there, everything else is free ---------- */
function reach(o, x) { let lo = 1e9, hi = -1e9; const l = o.shape; for (let i = 0; i < l.length; i++) { const [a, b] = l[i], [c, d] = l[(i + 1) % l.length]; if (a === c ? Math.abs(a - x) > .01 : (x < Math.min(a, c) - .01 || x > Math.max(a, c) + .01)) continue; const y = a === c ? b : b + (d - b) * (x - a) / (c - a); lo = Math.min(lo, y, a === c ? d : y); hi = Math.max(hi, y, a === c ? d : y); } return (lo + hi) / 2; }
const behind = (a, b) => { const x = (Math.max(a.x0, b.x0) + Math.min(a.x1, b.x1)) / 2; return reach(a, x) < reach(b, x); };
function order() {
  const l = items.slice().sort((a, b) => a.x0 - b.x0), after = new Map(l.map(o => [o, []])), left = new Map(l.map(o => [o, 0]));
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length && l[j].x0 < l[i].x1 - .5; j++) { const [p, q] = behind(l[i], l[j]) ? [l[i], l[j]] : [l[j], l[i]]; after.get(p).push(q); left.set(q, left.get(q) + 1); }
  const ready = l.filter(o => !left.get(o)).sort((a, b) => b.Y - a.Y), out = [];
  while (ready.length) { const o = ready.pop(); out.push(o); for (const q of after.get(o)) { left.set(q, left.get(q) - 1); if (!left.get(q)) { let i = ready.length; while (i && ready[i - 1].Y < q.Y) i--; ready.splice(i, 0, q); } } }
  return out;
}
/* Something that moves: its middle, how wide and long it is, and which way it looks */
function mover(x, y, w, len, g, more) { const c = Math.cos(g), s = Math.sin(g), [X, Y] = px([x, y]), shape = [[-len, -w], [len, -w], [len, w], [-len, w]].map(([a, b]) => px([x + (a * c - b * s) / 2, y + (a * s + b * c) / 2])), xs = shape.map(p => p[0]), ys = shape.map(p => p[1]); return { X, Y, x, y, shape, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), up: 0, ...more }; }
/* Puts everything that moves in the order in which it is painted. It comes right before the first thing that stands in front of it (slot: the number of that thing; for somebody on a bridge right after the bridge).
   Two that pass each other are compared where they overlap on the screen, not by their middles: a long car on a slanted street is often in front of something whose middle is further down */
let columns = null; const COLUMN = 120;
function weave(l) {
  if (!columns) { columns = new Map(); build().forEach((c, i) => { c.at = i; if (!c.root) for (let k = Math.floor(c.x0 / COLUMN); k <= Math.floor(c.x1 / COLUMN); k++) file(columns, k, c); }); }
  const first = m => { let at = Infinity; for (let k = Math.floor(m.x0 / COLUMN); k <= Math.floor(m.x1 / COLUMN); k++) for (const c of columns.get(k) || []) { if (c.at >= at) break; if (c.off || c.x0 >= m.x1 || c.x1 <= m.x0) continue; if (m.low && (c.kind === 'span' || c.place?.id === 'bridge') ? reach(c, Math.max(c.x0 + .1, Math.min(c.x1 - .1, m.X))) + 70 > m.Y : m.y1 < c.y0 || m.y0 < c.y1 && behind(m, c)) { at = c.at; break; } } return at; };
  for (const m of l) m.slot = m.on ? m.on.at + .5 : first(m); const s = l.slice().sort((a, b) => a.x0 - b.x0), pairs = [], back = new Map(), out = [], seen = new Set();
  for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length && s[j].x0 < s[i].x1; j++) if (s[i].y0 < s[j].y1 + 130 && s[j].y0 < s[i].y1 + 130) pairs.push(behind(s[i], s[j]) ? [s[i], s[j]] : [s[j], s[i]]);
  for (let k = 0, again = true; again && k < 8; k++) { again = false; for (const [a, b] of pairs) if (a.slot > b.slot && !a.on) { a.slot = b.slot; again = true; } } // whoever is behind somebody is painted no later than they are
  for (const [a, b] of pairs) file(back, b, a); const put = m => { if (seen.has(m)) return; seen.add(m); for (const a of back.get(m) || []) if (a.slot === m.slot) put(a); out.push(m); }; l.sort((a, b) => a.slot - b.slot || a.Y - b.Y).forEach(put); return out;
}
/* ---------- From village to town. Everything follows from how far the places are built, and nothing ever gets less ---------- */
const HOOD = { old: ['quay', 'markt', 'deck', 'kirch', 'rosen', 'gasse'] }, GRADE = [.04, .2, .42], LEAST = { markt: 1, gasse: 1, deck: 1, linden: 1, bank: 1, kai: 1, tal: 2, bach: 2, wald: 2, schloss: 2, werft: 1, mole: 1, allee: 3, spree: 3 }, ZONES = ['island', 'forest', 'gov'];
const stage = (v, l = GRADE) => l.filter(x => v >= x).length; let ids = null, around = null; const towns = new Map();
/* One digit for every place: which of its pictures it has reached. up(id) gives its number from js/city.js */
const keyOf = up => (ids ||= Object.keys(CITY.by)).map(id => Math.min(9, Math.floor((up(id) || 0) / 10))).join('');
function grown(key) {
  let g = towns.get(key); if (g) return g; build(); ids ||= Object.keys(CITY.by); const s = Object.fromEntries(ids.map((id, i) => [id, Math.min(1, (+key[i] || 0) / CITY.by[id].look.length)])), mean = l => l.length ? l.reduce((n, id) => n + s[id], 0) / l.length : 0;
  around ||= Object.fromEntries(ways.map(w => [w.id, all.filter(o => o.place && o.place.id !== 'bridge' && !(ZONES.includes(o.place.area) && !LEAST[w.id]) && near(w.line, o.x, o.y)[0] < 15).map(o => o.place.id)]));
  const area = {}; for (const a of new Set(ids.map(id => CITY.by[id].area))) area[a] = mean(ids.filter(id => CITY.by[id].area === a)); const town = mean(ids.filter(id => !ZONES.includes(CITY.by[id].area)));
  const isle = stage(Math.max(area.island, (town - .2) / 2), [.06, .2, .46]), way = Object.fromEntries(ways.map(w => [w.id, Math.max(LEAST[w.id] || 0, stage(mean(around[w.id])), w.id === 'werft' || w.id === 'mole' ? isle : 0)])), field = crofts.map(f => mean(f.till) < .28 && !f.houses.some(h => h.need && s[h.by] >= h.need)), on = new Uint8Array(all.length);
  for (const [i, o] of all.entries()) if (o.kind === 'house') on[i] = s[o.by] >= o.need ? mean(o.near) >= .16 + .3 * rnd(o.seed + 61000) ? 2 : 1 : 0; // 1: a cottage, 2: a house with all its floors
  for (const [i, o] of all.entries()) if (o.kind !== 'house') on[i] = o.till ? +!on[o.till.no] : o.home ? +(on[o.home.no] > 0) : o.after ? +!field[crofts.indexOf(o.after)] : o.with ? +field[crofts.indexOf(o.with)] : o.way ? +(way[o.way] >= o.grade) : o.from ? +((o.area ? area[o.area] : town) >= o.from) : 1;
  g = { key, share: s, area, town, way, field, on, isle, old: stage(area.old, [.08, .3, .52]), station: stage(area.station, [.08, .26, .46]), lanes: stage(area.lanes, [.08, .26, .46]), quay: area.old >= .28, quay2: (area.station + area.lanes) / 2 >= .28 }; towns.set(key, g); if (towns.size > 6) towns.delete(towns.keys().next().value); return g;
}
/* Everything in the city, from back to front. Worked out once, when it is first needed */
let all = null; const build = () => { if (!all) { settle(); span(); rows(); belong(); sow(); rampart(); wait(); plant(); lamps(); bits(); all = order(); all.forEach((o, i) => { o.no = i; }); } return all; };
return { grown, keyOf, get crofts() { build(); return crofts; }, SPOT, FREE, ISLAND, RIDES, rides, punts, TRAM, FIELDS, GREENS, NAMES, WORLD, river, ways, way, edges, old, paved, island, sideOf, lotOn, get items() { return build(); }, uv, px, near, wet, inside, apart, reach, behind, weave, mover, box4, yard, turned: o => { const c = Math.cos((o.turn || 0) * Math.PI / 180), n = Math.sin((o.turn || 0) * Math.PI / 180); return (x, y, z = 0) => { let u = x - 7, v = y - 7; if (o.mirror) [u, v] = [v, u]; const a = u * c - v * n, b = u * n + v * c; return [(a - b) * K.CX, (a + b) * K.CY - z * K.CZ]; }; } };
})();
