// node test/sim.js [goal] [days] : a learner runs the real course (js/course.js) day after day, and we count what sticks.
// Without arguments it runs a year at all four goals, side by side. It prints a table and fails when a promise of the course is broken.
//
// The learner has a memory of their own that the app cannot see. Every card is right or wrong by that memory, not by a fixed rate.
// It is kinder to no one: a word that only turned up inside a sentence sticks half as well for the learner as the app believes (WORTH),
// and not at all if they had forgotten it.
const fs = require('fs'), path = require('path');
const code = require('./files.js').map(f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8')).join('\n');
const body = `
const WORTH = .5, DAY = DAY_MS, T0 = 1766000000000;
let seed = 7 + goal; const roll = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296); Math.random = roll;
const S = { from: 0, p: {}, w: {}, s: {}, own: {}, made: {}, conf: {}, stories: {}, fit: 1, rw: '', ans: 0, set: { goal }, wordFloor: 'A1', stage: 1 }, set = { type: true, audio: true, speak: true };
const truth = {}, marks = [], out = { stall: 0, cards: 0, lines: 0, read: 0, credits: 0, own: 0, repeats: 0, misses: 0 };
function lookalikes() { return WORDS.slice(5, 8).map(w => w.en); } // which wrong answers are offered changes nothing here, and finding good ones is slow
let t = T0, idle = 0; const kinds = out.kinds = {}, tally = k => kinds[k] = (kinds[k] || 0) + 1;
const chance = id => { const m = truth[id]; return m ? recallChance((t - m.at) / DAY, m.s) : 0; };
const learnt = (id, grade, recall = true, share = 1) => {
  const m = truth[id]; if (!m) { truth[id] = { s: grade > 1 && recall ? 1.4 : .5, d: 5.5, at: t }; return; }
  const [s, d] = fade(m.s, m.d, grade, (t - m.at) / DAY); m.s = grade === 1 ? s : m.s + (s - m.s) * share * (recall ? 1 : .55); m.d = d; m.at = share === 1 ? t : m.at + (t - m.at) * share;
};
const side = (de, weight, skip) => { const before = {}; for (const id of wordsIn(de)) before[id] = chance(id); const l = creditSentence(S, de, weight, { now: t, skip }); out.credits += l.length; for (const id of l) if (roll() < before[id]) learnt(id, 3, true, weight * WORTH); };
const word = (id, exIdx) => {
  const ws = S.w[id], card = wordCard(WORD[id], ws?.[0] ?? 0, { ...set, exIdx }), known = chance(id), pick = !isRecall(card), ok = !ws ? roll() < .75 : roll() < known + (1 - known) * (pick ? .35 : .1);
  const g = gradeOf(card, ok); if (ws && !ok) out.misses++; if (g.recall) S.fit = fitAfter(S.fit, ws, ok, t);
  if (ws && strengthOf(ws) > 0) S.rw = (S.rw + (ok ? 1 : 0)).slice(-40);
  S.w[id] = reviewWord(ws, g.grade, { recall: g.recall, now: t, fit: S.fit, roll: roll() }); learnt(id, ok ? 3 : 1, g.recall); if (!ok) truth[id].s = Math.max(truth[id].s, .5);
  if (ok && (card.contextDe || card.sent)) side(bare(card.contextDe || card.full), CREDIT[card.kind] || .25, id);
  return !(S.w[id][4] > 0);
};
for (let day = 1; day <= days; day++) {
  const due = Object.keys(S.w).filter(id => S.w[id][1] <= t).length + dueSents(S, t).length + Object.keys(S.p).filter(id => S.p[id].c && S.p[id].due <= t).length;
  const plan = runPlan(goal, due), pace = newWordPace(S, due, goal), recent = []; let fresh = 0, queue = [], n = 0;
  if (!frontierInfo(S).id && frontierInfo(S).blockedBy) idle++; else idle = 0; out.stall = Math.max(out.stall, idle);
  for (const [stage, count] of [['review', plan.review], ['new', plan.fresh], ['talk', plan.talk]]) for (let i = 0; i < count; i++, n++, t += 25000) {
    out.cards++; S.ans++;
    const at = queue.findIndex(q => q[0] <= n); let x = null;
    if (at >= 0) { x = { t: 'w', w: WORD[queue.splice(at, 1)[0][1]], exIdx: -1 }; out.repeats++; } else x = courseNext(S, { stage, now: t, recent: recent.slice(-8), newLeft: pace - fresh, room: count - i, roll });
    tally(at >= 0 ? 'again' : x.t === 'w' ? S.w[x.w.id] ? 'old word' : 'new word' : x.t === 's' ? S.s[x.key] && !isOpenBend(S, x.key) ? 'old sentence' : 'new sentence' : x.t === 'tag' ? 'weak spot' : S.p[x.id]?.c ? 'old pattern' : 'new pattern');
    if (x.t === 's') { const c = sentCard(S, x.key, set), ok = roll() < .88, first = !S.s[x.key]; if (first) out.own++; S.s[x.key] = reviewSent(S.s[x.key], c, ok ? 3 : 1, { recall: isRecall(c), now: t, fit: S.fit }); if (ok) side(bare(c.full), CREDIT[c.kind] || .25, ''); recent.push(x.key); continue; }
    if (x.t === 'p' || x.t === 'tag') { const id = x.id || frontierInfo(S).id || Object.keys(S.p)[0]; if (!id) continue; const s = S.p[id] ||= { n: 0, ok: 0, h: '', c: 0, t: 0, box: 0, due: 0 }; const c = patternCard(PAT[id], -1, s.n >= 2 && roll() < .6, true); stepPattern(s, id, { ok: roll() < .86, recall: isRecall(c), now: t }); recent.push(id); continue; }
    if (!S.w[x.w.id]) fresh++; recent.push('w:' + x.w.id); if (word(x.w.id, x.exIdx)) queue.push([n + 5, x.w.id]);
  }
  for (const [, id] of queue) { word(id, -1); t += 15000; } // the ones still open at the end of the run come once more
  let lines = 0; const done = [];
  while (lines < plan.speak && done.length < 4) { const k = nextDialog(S, done, t); if (!k) break; const steps = dialogSteps(S, k, plan.speak); let right = 0; for (const s of steps) { const c = sentCard(S, k, { ...set, step: s.turn, mode: s.how }); const ok = roll() < .85; if (ok) right++; if (ok && s.how === 'cue') side(c.a[0], CREDIT[c.kind], ''); lines++; t += 12000; } finishDialog(S, k, right, steps.length, { now: t, fit: S.fit }); done.push(k); }
  out.lines += lines;
  let read = 0; while (read < plan.read) { const s = nextStory(S, [], t); if (!s) break; S.stories[s.id] = { done: true, at: t }; for (const st of s.sentences) { side(st.de, CREDIT.read, ''); t += 5000; } read += storyWords(s); }
  out.read += read; if (!read && !out.dry) out.dry = day;
  t = T0 + day * DAY;
  if ([30, 90, 180, 365].includes(day) || day === days) marks.push({ day, met: Object.keys(S.w).length, know: Math.round(Object.keys(S.w).reduce((a, id) => a + chance(id), 0)), app: knownInAMonth(S, t), patterns: Object.keys(S.p).filter(id => S.p[id].c).length, due, right: Math.round([...S.rw].filter(x => x === '1').length / Math.max(1, S.rw.length) * 100), fit: S.fit });
}
return { goal, days, marks, ...out, sents: Object.keys(S.s).length, allSents: Object.keys(SENT).length, all: WORDS.length };
`;
const run = (goal, days) => new Function('goal', 'days', code + body)(goal, days);
if (process.argv[2]) { console.log(JSON.stringify(run(+process.argv[2], +process.argv[3] || 365))); process.exit(0); }
const { spawn } = require('child_process');
Promise.all([15, 30, 50, 100].map(goal => new Promise((ok, no) => { let o = ''; const c = spawn(process.execPath, [__filename, goal, 365]); c.stdout.on('data', d => o += d); c.stderr.on('data', d => process.stderr.write(d)); c.on('close', code => code ? no(Error('goal ' + goal + ' crashed')) : ok(JSON.parse(o))); }))).then(all => {
  const least = { 15: 650, 30: 1200, 50: 1850, 100: 3700 }; let bad = 0; const fail = m => { console.log('  FAILED: ' + m); bad++; }; // known after a year. The course before this one, with the same learner: 464, 975, 1411, 2437, and grammar stood still for up to 206 days
  for (const r of all) {
    console.log('\ngoal ' + r.goal + ': ' + r.cards + ' cards, ' + r.lines + ' spoken lines, ' + r.read + ' words read, ' + r.sents + ' of ' + r.allSents + ' sentence tasks met, ' + r.credits + ' words refreshed inside sentences');
    for (const m of r.marks) console.log('  day ' + String(m.day).padStart(3) + ': ' + m.met + ' words met, ' + m.know + ' known today (the app thinks ' + m.app + ' in a month), ' + m.patterns + ' patterns, ' + m.right + '% right, ' + m.due + ' waiting');
    const end = r.marks.at(-1);
    if (end.know < least[r.goal]) fail('only ' + end.know + ' words known, expected ' + least[r.goal]);
    if (end.know < end.met * .8) fail('too much forgotten: ' + end.know + ' of ' + end.met);
    if (r.stall > 14) fail('grammar stood still for ' + r.stall + ' days');
    if (end.due > r.goal * 3) fail('reviews pile up: ' + end.due);
  }
  console.log(bad ? '\n' + bad + ' promises broken' : '\nAll good.'); process.exit(bad ? 1 : 0);
}).catch(e => { console.error(e); process.exit(1); });
