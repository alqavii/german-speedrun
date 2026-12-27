/* How the app decides what comes next: memory, pace, rival patterns, ink and unlocks.
   DOM-free, so test/check.js can run it in Node. Loaded after engine.js. */

/* ---------- Memory: every word has its own strength (days until it starts to fade) and difficulty (1 to 10) ----------
   The formulas and weights are FSRS-5, an open spaced-repetition model fitted on millions of real reviews.
   A word is stored as [box, due, last, misses, strength, difficulty]. The box (0 to 7) is only for showing and for picking card types. */
const DAY_MS = 864e5;
const KEEP = .85; // ask again when the chance of remembering has dropped to this. A little hard is what makes it stick, and later reviews leave room for more new words.
const FSRS = [.40255, 1.18385, 3.173, 15.69105, 7.1949, .5345, 1.4604, .0046, 1.54575, .1192, 1.01925, 1.9395, .11, .29605, 2.2698, .2315, 2.9898];
const hold = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const recallChance = (days, strength) => (1 + 19 / 81 * Math.max(0, days) / Math.max(.05, strength)) ** -.5;
const gapDays = (strength, fit = 1) => strength * fit * 81 / 19 * (KEEP ** -2 - 1);
const BOX_DAYS = [0, 0, 1.5, 5, 13, 32, 80, 185]; // what a box from an older save is worth
const boxOf = s => s <= 0 ? 1 : 2 + [3.2, 9, 22, 55, 130].filter(x => s >= x).length;
const strengthOf = ws => !ws ? 0 : ws[4] ?? BOX_DAYS[ws[0]] ?? 0;
const firstDiff = g => hold(FSRS[4] - Math.exp(FSRS[5] * (g - 1)) + 1, 1, 10);

function fade(strength, diff, grade, days) {
  const w = FSRS, r = recallChance(days, strength);
  const d = hold(w[7] * firstDiff(4) + (1 - w[7]) * (diff - w[6] * (grade - 3) * (10 - diff) / 9), 1, 10);
  if (days < .5) return [grade === 1 ? strength * .5 : Math.max(strength, Math.min(1.2, strength * 1.4)), d]; // repeating it the same day proves little
  if (grade === 1) return [Math.max(.4, Math.min(strength, w[11] * diff ** -w[12] * ((strength + 1) ** w[13] - 1) * Math.exp(w[14] * (1 - r)))), d];
  return [strength * (1 + Math.exp(w[8]) * (11 - diff) * strength ** -w[9] * (Math.exp(w[10] * (1 - r)) - 1) * (grade === 2 ? w[15] : grade === 4 ? w[16] : 1)), d];
}

/* grade: 1 missed, 2 slow or with help, 3 good, 4 quick. recall: false when the answer was picked from a list, which proves less. */
function reviewWord(ws, grade, { recall = true, now = Date.now(), fit = 1, roll = .5 } = {}) {
  const box = ws?.[0] ?? 0, miss = (ws?.[3] || 0) + (grade === 1 ? 1 : 0), old = strengthOf(ws);
  const out = (b, days, s, d) => [b, Math.round(now + days * DAY_MS), now, miss, Math.round(s * 100) / 100, Math.round(d * 10) / 10];
  if (!(old > 0)) { // still learning it
    if (grade === 1) return out(0, 0, 0, 0);
    if (!recall && box < 1) return out(1, 10 / 1440, 0, 0); // recognised, not yet recalled: it comes back in a few cards
    const g = recall ? Math.min(grade, ws ? 3 : 4) : 2, s = FSRS[g - 1] * .7; // minutes after seeing the answer, a right answer is worth less
    return out(boxOf(s), Math.max(.8, gapDays(s, fit)) * (.95 + .1 * roll), s, firstDiff(g));
  }
  const days = (now - ws[2]) / DAY_MS;
  let [s, d] = fade(old, ws[5] || 5, grade, days);
  if (grade === 1) return out(Math.max(1, Math.min(box - 1, boxOf(s))), 10 / 1440, s, d);
  if (!recall) s = old + (s - old) * .55;
  const next = out(boxOf(s), Math.max(.8, gapDays(s, fit)) * (.95 + .1 * roll), s, d);
  if (days < .5) next[1] = Math.max(next[1], ws[1]);
  return next;
}
/* Your own memory against the average: remembering more than predicted stretches every gap, forgetting shrinks them. */
function fitAfter(fit, ws, ok, now = Date.now()) {
  const s = strengthOf(ws), days = ws ? (now - ws[2]) / DAY_MS : 0;
  if (!(s > 0) || days < .8) return fit;
  return Math.round(hold(fit * Math.exp(.07 * ((ok ? 1 : 0) - recallChance(days, s * fit))), .4, 3) * 1000) / 1000;
}
/* How many of the words you have met you would still know a month from now. Only real learning moves it. */
const knownInAMonth = (state, now = Date.now()) => Math.round(Object.values(state.w || {}).reduce((n, ws) => { const s = strengthOf(ws); return s > 0 ? n + recallChance((now - ws[2]) / DAY_MS + 30, s * (state.fit || 1)) : n; }, 0));

/* ---------- Tempo: a quick right answer is known, a slow one is worked out ---------- */
function expectedMs(card, touch = false) {
  const q = (card.q || '').length, a = String(Array.isArray(card.a) ? card.a[0] : card.a || '').length;
  const ms = card.kind === 'type' ? 2600 + a * (touch ? 430 : 300) : card.kind === 'build' ? 2600 + (card.need ?? card.toks.length) * 1000
    : card.kind === 'speak' ? 5500 : card.kind === 'fix' ? 5500 : 2300 + Math.min(q, 90) * 38;
  return ms + (card.hear ? 2200 : 0);
}
/* Tiles show you every word, so building a sentence proves the order, not that you could have found the word. */
function gradeOf(card, ok, { ms = 0, helped = false, touch = false } = {}) {
  const recall = isRecall(card) && !(card.kind === 'build' && card.src?.t === 'w'), pace = ms > 0 ? ms / expectedMs(card, touch) : 1.2;
  return { recall, quick: ok && !helped && pace < 1, grade: !ok ? 1 : helped || pace > 2.6 ? 2 : recall && pace < 1 ? 4 : 3 };
}
const isRecall = card => ['type', 'build', 'speak'].includes(card.kind);

/* ---------- Patterns: crack them, then review them ---------- */
const PATTERN_GAPS = [20, 72, 168, 384, 720, 1440, 2160].map(h => h * 36e5);
const hits = h => [...String(h)].filter(x => x === '1').length;
// Cracked by 5 out of 5, by 7 of the last 8, or by a quick streak: five fast right answers, or three when you had to type or build them.
const cracks = (s, id) => (isShift(PAT[id]) && s.n === 3 && s.ok === 3) || (s.n === 5 && s.ok === 5) || (s.n >= 8 && hits(s.h.slice(-8)) >= 7) || (s.q || 0) >= 5;
function stepPattern(s, id, { ok, quick = false, recall = false, now = Date.now(), fit = 1 }) {
  s.n++; s.ok += ok ? 1 : 0; s.h = (s.h + (ok ? 1 : 0)).slice(-10); s.t = now;
  s.q = !ok ? 0 : quick ? Math.min(9, (s.q || 0) + (recall ? 2 : 1)) : s.q || 0;
  const later = b => now + PATTERN_GAPS[b] * hold(fit, .7, 2);
  if (!s.c) {
    if (!cracks(s, id)) return false;
    s.c = now; s.box = isShift(PAT[id]) ? 4 : 1; s.due = later(s.box); // a sound shift is one idea and needs no drilling
    return true;
  }
  s.box = ok ? Math.min(6, (s.box || 0) + (quick && recall ? 2 : 1)) : Math.max(0, (s.box || 1) - 2);
  s.due = ok ? later(s.box) : now + 6e5;
  return false;
}
/* Rivals: patterns that are easy to mix up. Meeting them side by side teaches you to tell them apart, not just to repeat one. */
const RIVALS = [
  ['g1', 'g2', 'g6', 'g9', 'g3', 'g4', 'g7'], ['g5', 'g10', 'g8', 'g11'], ['v1', 'v2', 'v3', 'v4', 'v11'], ['c1', 'c3', 'c9', 'c16', 'c6', 'c14'], ['c4', 'c5', 'c6', 'x9', 'c17', 'c20'],
  ['c2', 'c7', 'c11', 'c19', 'c21'], ['a1', 'a2', 'a3', 'c18'], ['c8', 'c10', 'x7', 'p5'], ['p1', 'p2', 'p3', 'p4'], ['t1', 't2', 't3', 't5'], ['t4', 't6', 't7', 't8'], ['s1', 's2', 's3', 's4', 's5', 's6', 't9'],
  ['w1', 'w2', 'w5', 'v5', 'w7'], ['w3', 'w4', 'w10', 'w12', 'w11'], ['w8', 'w13', 'w14'], ['x3', 'x8', 'x13', 'w9'], ['n1', 'n2'], ['n3', 'n5'], ['b2', 'b3', 'b4', 'v7', 'b11'], ['b1', 'b5', 'b6', 'b10'], ['x1', 'x6', 'x12'], ['x2', 'x11', 'x14', 'v8'],
];
const rivalsOf = id => uniq(RIVALS.filter(g => g.includes(id)).flat()).filter(x => x !== id);
const metRivals = (state, id) => rivalsOf(id).filter(x => state.p?.[x]?.n > 0);
/* The first cards of a pattern come with solved examples, some from a rival, so you can work the rule out instead of guessing blind. */
function clues(p, card, state) {
  const from = (q, n) => { const seen = new Set(); for (let i = 0; i < 24 && seen.size < n; i++) { const c = patternCard(q); if (c.ev !== card.ev && bare(c.ev) !== bare(card.full) && !bare(c.ev).includes(bare(String(Array.isArray(card.a) ? card.a[0] : card.a)) + ' =')) seen.add(c.ev); } return [...seen]; };
  const rival = metRivals(state, p.id)[0];
  return shuffle([...from(p, rival ? 3 : 4), ...(rival ? from(PAT[rival], 1) : [])]);
}

/* ---------- Extra practice goes where the misses are ---------- */
function weakTag(state) {
  const l = Object.entries(state.conf || {}).map(([tag, v]) => { const r = String(v.r || ''), n = r.length; return { tag, n: v.n || 0, rate: n >= 8 ? (n - hits(r) + .5) / (n + 2) : ((v.miss || 0) + .5) / ((v.n || 0) + 2) }; }).filter(x => x.n >= 8).sort((a, b) => b.rate - a.rate);
  return l[0] && l[0].rate > .12 ? { ...l[0], share: hold((l[0].rate - .08) * .9, .05, .25) } : null;
}

/* ---------- Ink: colour is paid for by new learning ----------
   Counted in quarter colours (4 = 1 colour, 20 colours finish a print).
   Reviews of already-learned words, sentences or cracked patterns add no ink.
   Picking a new or learning card prints ¼ colour, recalling it prints ½ colour, and cracking a pattern prints 1 more. */
const INK_PER_COLOUR = 4;
const inkFor = (card, { ws = null, review = !!(ws && strengthOf(ws) > 0), cracked = false } = {}) => (review && !cracked ? 0 : (isRecall(card) ? 2 : 1)) + (cracked ? INK_PER_COLOUR : 0);

/* ---------- Landscapes: the later ones are unlocked by cracking patterns ---------- */
const crackedCount = state => PATTERNS.filter(p => state.p?.[p.id]?.c).length;
const isOpen = (print, n) => n >= (print.need || 0);
/* The next print: unlocked, never printed before if there is one, and a landscape you have never had first of all. Numbers only go up, so devices still merge. */
function nextSeed(state) {
  const n = crackedCount(state), base = s => printPlace(s).land, at = s => printPlace(s).ed * PRINTS.length + base(s), start = Math.max(state.seed, printNo(0) - 1), done = [...(state.posters || []), state.seed];
  let best = start + 1, low = Infinity;
  for (let s = start + 1; s <= start + TOTAL_EDITIONS; s++) {
    if (!isOpen(PRINTS[base(s)], n)) continue;
    const cost = done.filter(x => at(x) === at(s)).length * 1e4 + (done.some(x => base(x) === base(s)) ? 1e3 : 0) + Math.floor(at(s) / PRINTS.length) * 100 + (s - start) / 100;
    if (cost < low) { low = cost; best = s; }
  }
  return best;
}

/* ---------- What comes next ----------
   stage: 'review' (only what is due), 'new' (only new ground) or 'mix'. Returns 'due-word', 'due-pattern', 'new-word', 'pattern' or 'ahead'. */
function nextKind({ stage = 'mix', dueWords = 0, duePatterns = 0, newLeft = 0, frontier = false, roll = Math.random }) {
  const due = dueWords + duePatterns, pickDue = () => roll() < dueWords / due ? 'due-word' : 'due-pattern';
  if (due && stage !== 'new' && (stage === 'review' || roll() < (due > 25 ? .7 : .5))) return pickDue();
  if (newLeft > 0) return !frontier || roll() < .62 ? 'new-word' : 'pattern'; // words are what most of the way is made of
  if (due) return pickDue();
  const r = roll(); // today's new words are done: mostly patterns, some early practice, a few extra words
  return frontier && r < .6 ? 'pattern' : r < .82 ? 'ahead' : 'new-word';
}
/* Nothing due: the word that is closest to fading */
function fadingWord(state, now = Date.now(), skip = () => false) {
  let best = null, low = 2;
  for (const [id, ws] of Object.entries(state.w || {})) { const s = strengthOf(ws), r = s > 0 ? recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) : .5; if (r < low && WORD[id] && !skip(id)) { low = r; best = WORD[id]; } }
  return best;
}

/* ---------- Closed-loop calibration from cold transfer probes (damped & avalanche-safe) ---------- */
function recordSingleProbe(state, { ok, pred = .85 } = {}, now = Date.now()) {
  state.transfer ||= { r: '', pred: 0, gap: 0, at: 0 };
  const tr = state.transfer;
  const prevR = String(tr.r || ''), prevN = prevR.length;
  const r = (prevR + (ok ? '1' : '0')).slice(-36);
  const p = hold(Number.isFinite(+pred) ? +pred : .85, .1, .99);
  const wPred = prevN > 0 ? (tr.pred * Math.min(prevN, 35) + p) / Math.min(prevN + 1, 36) : p;
  const actual = hits(r) / Math.max(1, r.length);
  tr.r = r;
  tr.pred = Math.round(wPred * 1000) / 1000;
  tr.gap = Math.round((actual - wPred) * 1000) / 1000;
  tr.at = now;
  // Every 12th silent probe gives a tiny damped nudge to personal memory fit
  if (r.length >= 12 && r.length % 12 === 0) {
    const mult = hold(1 + .08 * (actual - wPred), .94, 1.04);
    state.fit = Math.round(hold((state.fit || 1) * mult, .4, 3) * 1000) / 1000;
  }
  return { actual, expected: wPred, gap: tr.gap };
}

function calibrateFromProbe(state, outcomes = [], now = Date.now()) {
  const fitBefore = state.fit || 1;
  state.transfer ||= { r: '', pred: 0, gap: 0, at: 0 };
  let lapsed = 0, predSum = 0, okCnt = 0;
  for (const o of outcomes) {
    const ok = !!o.ok, p = hold(Number.isFinite(+o.pred) ? +o.pred : .85, .1, .99);
    predSum += p; if (ok) okCnt++;
    recordSingleProbe(state, { ok, pred: p }, now);
    // Staggered lapse re-queue: max 3 due immediately, then day +1, then day +2
    if (!ok && o.src) {
      const staggerDays = lapsed < 3 ? 0 : lapsed < 6 ? 1 : 2;
      const dueAt = now + staggerDays * DAY_MS;
      lapsed++;
      if (o.src.t === 'w' && state.w?.[o.src.id]) {
        const nw = reviewWord(state.w[o.src.id], 1, { recall: true, now, fit: fitBefore });
        nw[1] = dueAt;
        state.w[o.src.id] = nw;
      } else if (o.src.t === 's' && state.s?.[o.src.id]) {
        const ns = reviewWord(state.s[o.src.id], 1, { recall: true, now, fit: fitBefore });
        ns[1] = dueAt;
        state.s[o.src.id] = ns;
      } else if (o.src.t === 'p' && state.p?.[o.src.id]) {
        const ps = state.p[o.src.id];
        ps.box = Math.max(0, (ps.box || 1) - 2);
        ps.due = dueAt;
        ps.t = now;
      }
    }
  }
  const n = outcomes.length;
  const actual = n ? okCnt / n : 0;
  const expected = n ? predSum / n : 0;
  const r = String(state.transfer.r || '');
  const rollActual = r.length ? hits(r) / r.length : actual;
  const rollPred = state.transfer.pred || expected;
  if (n >= 6 && r.length >= 12) {
    const mult = hold(1 + .15 * (rollActual - rollPred), .88, 1.08);
    state.fit = Math.round(hold(fitBefore * mult, .4, 3) * 1000) / 1000;
  }
  return {
    actual: Math.round(actual * 1000) / 1000,
    expected: Math.round(expected * 1000) / 1000,
    gap: Math.round((actual - expected) * 1000) / 1000,
    fitBefore,
    fitAfter: state.fit || 1,
    lapsed,
  };
}

/* A quiet hint on the last page of a day that a checkup or a level exam would be worth it. Before you know about 120 words there is nothing to measure. */
const CHECKUP_WORDS = 120;
function checkupDue(state, now = Date.now()) {
  if (!state || (state.ans || 0) < 25 || !(LEVEL_IDX[state.wordFloor] || 0) && Object.values(state.w || {}).filter(w => strengthOf(w) > 0).length < CHECKUP_WORDS) return null;
  const list = Array.isArray(state.checkups) ? state.checkups : [];
  const last = list.length ? Math.max(...list.map(c => c.at || 0)) : 0;
  if (!last && state.ans >= 40) {
    return { reason: 'baseline', label: 'See how well it sticks: your first checkup takes five minutes.' };
  }
  // The exam of your level: most of its patterns are cracked, most of its words are known, and it is not passed yet
  const lvIdx = maxUnlockedLevelIdx(state), curLv = LEVEL_ORDER[lvIdx], enough = wordsKnown(state, LEVEL_WORDS) >= .8 * (LEVEL_WORDS[LEVEL_ORDER[lvIdx + 1]] || 6000);
  const lvPats = PATTERNS.filter(p => p.level === curLv && !isShift(p));
  const crackedLv = lvPats.filter(p => state.p?.[p.id]?.c).length;
  const passedBoss = list.some(c => c.kind === 'boss' && c.lv === curLv && c.passed);
  if (enough && lvPats.length && crackedLv / lvPats.length >= 0.6 && !passedBoss) {
    return { reason: 'exam', level: curLv, label: `You could take the ${curLv} exam now. Pass it, and the next level opens.` };
  }
  const daysSince = (now - last) / DAY_MS;
  const playedRecent = Object.keys(state.days || {}).some(k => {
    const dt = Date.parse(k + 'T12:00:00Z');
    return Number.isFinite(dt) && now - dt <= 3 * DAY_MS;
  });
  if (last && daysSince >= 10 && playedRecent) {
    return { reason: 'weekly', label: 'Ten days since the last checkup. Five minutes show what has changed.' };
  }
  return null;
}
