// Joins two saves of the same learner. The page (js/app.js) and the server (api/progress.mjs) both use this one file, so they can never disagree.
// Nothing in here may touch the page, and a save can be from any older version.

/* ---------- Counters per device ---------- */
function ensureDevSlot(state, devId) {
  state.dev ||= {};
  const d = state.dev[devId] ||= { ans: 0, ok: 0, xp: 0, printOk: 0, days: {}, newDays: {}, strands: {}, p: {}, conf: {} };
  d.days ||= {}; d.newDays ||= {}; d.strands ||= {}; d.p ||= {}; d.conf ||= {};
  return d;
}
function hydrateBaseDev(state) {
  state.dev ||= {};
  let sumAns = 0, sumOk = 0, sumXp = 0, sumPrintOk = 0;
  for (const d of Object.values(state.dev)) {
    sumAns += d.ans || 0; sumOk += d.ok || 0; sumXp += d.xp || 0; sumPrintOk += d.printOk || 0;
  }
  const remAns = Math.max(0, (state.ans || 0) - sumAns);
  const remOk = Math.max(0, (state.ok || 0) - sumOk);
  const remXp = Math.max(0, (state.xp || 0) - sumXp);
  const curPrintTotal = (Array.isArray(state.posters) ? state.posters.length : 0) * 20 + (state.fill || 0);
  const remPrint = Math.max(0, curPrintTotal - sumPrintOk);
  if (remAns > 0 || remOk > 0 || remXp > 0 || remPrint > 0) {
    const b = ensureDevSlot(state, '_base');
    b.ans += remAns; b.ok += remOk; b.xp += remXp; b.printOk += remPrint;
  }
  for (const [day, cnt] of Object.entries(state.days || {})) {
    let s = 0; for (const d of Object.values(state.dev)) s += d.days?.[day] || 0;
    if (cnt > s) { const b = ensureDevSlot(state, '_base'); b.days[day] = (b.days[day] || 0) + (cnt - s); }
  }
  for (const [day, cnt] of Object.entries(state.newDays || {})) {
    let s = 0; for (const d of Object.values(state.dev)) s += d.newDays?.[day] || 0;
    if (cnt > s) { const b = ensureDevSlot(state, '_base'); b.newDays[day] = (b.newDays[day] || 0) + (cnt - s); }
  }
  for (const [wk, obj] of Object.entries(state.strands || {})) {
    if (!obj || typeof obj !== 'object') continue;
    for (const ax of ['l', 'i', 'o', 'f']) {
      let s = 0; for (const d of Object.values(state.dev)) s += d.strands?.[wk]?.[ax] || 0;
      const cur = obj[ax] || 0;
      if (cur > s) {
        const b = ensureDevSlot(state, '_base');
        b.strands[wk] ||= { l: 0, i: 0, o: 0, f: 0 };
        b.strands[wk][ax] = Math.round(((b.strands[wk][ax] || 0) + (cur - s)) * 2) / 2;
      }
    }
  }
  for (const [pid, ps] of Object.entries(state.p || {})) {
    let sn = 0, sok = 0;
    for (const d of Object.values(state.dev)) { sn += d.p?.[pid]?.n || 0; sok += d.p?.[pid]?.ok || 0; }
    if ((ps.n || 0) > sn || (ps.ok || 0) > sok) {
      const b = ensureDevSlot(state, '_base');
      b.p[pid] ||= { n: 0, ok: 0 };
      b.p[pid].n += Math.max(0, (ps.n || 0) - sn);
      b.p[pid].ok += Math.max(0, (ps.ok || 0) - sok);
    }
  }
  for (const [tag, cf] of Object.entries(state.conf || {})) {
    let sn = 0, sm = 0;
    for (const d of Object.values(state.dev)) { sn += d.conf?.[tag]?.n || 0; sm += d.conf?.[tag]?.miss || 0; }
    if ((cf.n || 0) > sn || (cf.miss || 0) > sm) {
      const b = ensureDevSlot(state, '_base');
      b.conf[tag] ||= { n: 0, miss: 0 };
      b.conf[tag].n += Math.max(0, (cf.n || 0) - sn);
      b.conf[tag].miss += Math.max(0, (cf.miss || 0) - sm);
    }
  }
  return state;
}

/* ---------- Older saves ---------- */
// Before version 3 there were six landscapes in three editions; now there are eight. clean() in js/app.js does the same for a save on the device.
function upgradeSave(state) {
  if ((state.v || 0) < 3) {
    const move = seed => { if (!(seed > 6)) return seed; const at = (seed - 1) % 18; return Math.floor((seed - 1) / 18) * 24 + Math.floor(at / 6) * 8 + at % 6 + 1; };
    if (state.seed) state.seed = move(state.seed);
    if (Array.isArray(state.posters)) state.posters = state.posters.map(move);
    if (state.set?.pinPrint) state.set.pinPrint = move(state.set.pinPrint);
    if (state.set?.newWords === 6) state.set.newWords = 0;
    state.v = 3;
  }
  if ((state.v || 0) < 4) {
    state.stage ??= 1;
    state.stageAt ??= 0;
    state.transfer ??= { r: '', pred: 0, gap: 0, at: 0 };
    state.checkups ??= [];
    state.strands ??= {};
    state.fluency ??= { bestWpm: 0, runs: 0, lastAt: 0 };
    state.v = 4;
  }
  return state;
}

/* ---------- Sentences: remembered like words (plus how many steps of a bend you have seen), the ones you wrote yourself, what you have written
   about, and your place in each book as [sentence, when, furthest] ---------- */
function mergeSentences(s, a, b) {
  const keys = k => new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})]);
  s.s = {}; s.own = {}; s.made = {}; s.books = {}; s.seen = {};
  for (const k of keys('s')) {
    const x = a.s?.[k], y = b.s?.[k], late = !x ? y : !y ? x : (y[2] || 0) > (x[2] || 0) ? y : x, out = [...late];
    if (x && y) { out[3] = Math.max(x[3] || 0, y[3] || 0); const seen = Math.max(x[6] || 0, y[6] || 0); if (seen) out[6] = seen; }
    s.s[k] = out;
  }
  for (const k of keys('own')) { const x = a.own?.[k], y = b.own?.[k]; s.own[k] = { ...(!x ? y : !y ? x : y.gone ? y : x) }; }
  for (const m of ['made', 'seen']) for (const k of keys(m)) s[m][k] = Math.max(a[m]?.[k] || 0, b[m]?.[k] || 0); // seen: the day you last had a sentence of the chats
  for (const k of keys('books')) { const x = a.books?.[k] || [0, 0, 0], y = b.books?.[k] || [0, 0, 0], late = (y[1] || 0) > (x[1] || 0) ? y : x; s.books[k] = [late[0] || 0, late[1] || 0, Math.max(x[2] || 0, y[2] || 0)]; }
}
/* ---------- Measured level, cold checks, checkups, minutes per week, best talking speed ---------- */
function mergeV4(s, a, b, totStrands) {
  const sa = a.stageAt || 0, sb = b.stageAt || 0;
  if (sb > sa) { s.stage = b.stage || 1; s.stageAt = sb; }
  else if (sa > sb) { s.stage = a.stage || 1; s.stageAt = sa; }
  else { s.stage = Math.max(a.stage || 1, b.stage || 1); s.stageAt = sa; }
  const ta = a.transfer || {}, tb = b.transfer || {};
  s.transfer = (tb.at || 0) > (ta.at || 0)
    ? { r: String(tb.r || '').replace(/[^01]/g, '').slice(-36), pred: +tb.pred || 0, gap: +tb.gap || 0, at: tb.at || 0 }
    : { r: String(ta.r || '').replace(/[^01]/g, '').slice(-36), pred: +ta.pred || 0, gap: +ta.gap || 0, at: ta.at || 0 };
  const byAt = new Map();
  for (const c of [...(Array.isArray(a.checkups) ? a.checkups : []), ...(Array.isArray(b.checkups) ? b.checkups : [])]) {
    if (!c || typeof c !== 'object' || !c.at) continue;
    const prev = byAt.get(c.at);
    if (!prev || Object.keys(c).length >= Object.keys(prev).length) byAt.set(c.at, { ...c });
  }
  s.checkups = [...byAt.values()].sort((x, y) => x.at - y.at).slice(-40);
  const wkKeys = Object.keys(totStrands || {}).sort().slice(-16);
  s.strands = {};
  for (const k of wkKeys) s.strands[k] = totStrands[k];
  const fa = a.fluency || {}, fb = b.fluency || {};
  s.fluency = {
    bestWpm: Math.max(fa.bestWpm || 0, fb.bestWpm || 0),
    runs: Math.max(fa.runs || 0, fb.runs || 0),
    lastAt: Math.max(fa.lastAt || 0, fb.lastAt || 0),
  };
}

/* ---------- The city (js/city.js): what one device has built or opened is there on all of them ---------- */
function mergeCity(s, a, b) {
  const part = (o, k) => o?.city && typeof o.city === 'object' && o.city[k] && typeof o.city[k] === 'object' ? o.city[k] : {};
  s.city = {};
  for (const k of ['up', 'seen', 'open', 'test']) {
    s.city[k] = { ...part(a, k) };
    for (const [id, v] of Object.entries(part(b, k))) if (!(s.city[k][id] >= v)) s.city[k][id] = v; // the higher number, or the later day
  }
}

/* ---------- Today's run ---------- */
const DAY_STAGES = { long: ['review', 'new', 'talk', 'speak', 'story', 'done'], chat: ['again', 'review', 'new', 'chat', 'play', 'done'] }; // the parts of a day, for both kinds of day
/* No list of fields here, so a new one cannot be forgotten: numbers take the higher value, lists are joined, a yes stays a yes,
   and everything else (where you are, what you are reading) comes from the device that is further along. */
function mergeDaily(a, b) {
  if (!a || !b) return a || b || null;
  if (a.day !== b.day) return b.day > a.day ? b : a;
  if ((a.run || 0) !== (b.run || 0)) return (b.run || 0) > (a.run || 0) ? b : a; // a second run on the same day replaces the first one
  const kind = d => d.kind === 'chat' ? 'chat' : 'long', sort = d => kind(d) + (d.unit || 0);
  if (sort(a) !== sort(b)) return (b.n || 0) > (a.n || 0) ? b : a; // two devices started different days: the one with more answers goes on
  const at = d => DAY_STAGES[kind(d)].indexOf(d.stage === 'make' ? 'speak' : d.stage); // 'make' was the writing part in older saves
  const lead = at(b) > at(a) || at(b) === at(a) && (b.n || 0) > (a.n || 0) ? b : a, rest = lead === a ? b : a, out = { ...rest, ...lead };
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[k], y = b[k], one = x ?? y;
    if (Array.isArray(one)) out[k] = [...new Set([...(x || []), ...(y || [])])].slice(0, 60);
    else if (typeof one === 'number') out[k] = k === 'base' ? Math.min(x ?? y, y ?? x) : Math.max(x || 0, y || 0);
    else if (typeof one === 'boolean') out[k] = !!(x || y);
    else if (typeof one === 'string') out[k] = lead[k] || rest[k] || '';
  }
  return out;
}

/* ---------- The whole save. a is this device, b the other one; the order only decides what you are looking at (focus and mode) ---------- */
function mergeStates(aRaw, bRaw) {
  const clone = o => JSON.parse(JSON.stringify(o || {})), join = (x, y) => [...new Set([...(x || []), ...(y || [])])];
  const a = hydrateBaseDev(upgradeSave(clone(aRaw))), b = hydrateBaseDev(upgradeSave(clone(bRaw)));
  const lead = (a.ans || 0) > (b.ans || 0) || ((a.ans || 0) === (b.ans || 0) && (a.at || 0) >= (b.at || 0)) ? a : b;
  const s = clone(lead);
  s.at = Math.max(a.at || 0, b.at || 0);
  s.best = Math.max(a.best || 0, b.best || 0);
  s.combo = (a.at || 0) >= (b.at || 0) ? (a.combo || 0) : (b.combo || 0);

  s.dev = {};
  for (const id of new Set([...Object.keys(a.dev || {}), ...Object.keys(b.dev || {})])) {
    const da = a.dev?.[id] || {}, db = b.dev?.[id] || {};
    const out = {
      ans: Math.max(da.ans || 0, db.ans || 0),
      ok: Math.max(da.ok || 0, db.ok || 0),
      xp: Math.max(da.xp || 0, db.xp || 0),
      printOk: Math.max(da.printOk || 0, db.printOk || 0),
      days: {}, newDays: {}, strands: {}, p: {}, conf: {},
    };
    for (const dk of new Set([...Object.keys(da.days || {}), ...Object.keys(db.days || {})])) {
      out.days[dk] = Math.max(da.days?.[dk] || 0, db.days?.[dk] || 0);
    }
    for (const dk of new Set([...Object.keys(da.newDays || {}), ...Object.keys(db.newDays || {})])) {
      out.newDays[dk] = Math.max(da.newDays?.[dk] || 0, db.newDays?.[dk] || 0);
    }
    for (const wk of new Set([...Object.keys(da.strands || {}), ...Object.keys(db.strands || {})])) {
      const sa = da.strands?.[wk] || {}, sb = db.strands?.[wk] || {};
      out.strands[wk] = { l: Math.max(sa.l || 0, sb.l || 0), i: Math.max(sa.i || 0, sb.i || 0), o: Math.max(sa.o || 0, sb.o || 0), f: Math.max(sa.f || 0, sb.f || 0) };
    }
    for (const pid of new Set([...Object.keys(da.p || {}), ...Object.keys(db.p || {})])) {
      out.p[pid] = { n: Math.max(da.p?.[pid]?.n || 0, db.p?.[pid]?.n || 0), ok: Math.max(da.p?.[pid]?.ok || 0, db.p?.[pid]?.ok || 0) };
    }
    for (const tag of new Set([...Object.keys(da.conf || {}), ...Object.keys(db.conf || {})])) {
      out.conf[tag] = { n: Math.max(da.conf?.[tag]?.n || 0, db.conf?.[tag]?.n || 0), miss: Math.max(da.conf?.[tag]?.miss || 0, db.conf?.[tag]?.miss || 0) };
    }
    s.dev[id] = out;
  }

  let totAns = 0, totOk = 0, totXp = 0, totPrintOk = 0;
  const totDays = {}, totNewDays = {}, totStrands = {}, totP = {}, totConf = {};
  for (const d of Object.values(s.dev)) {
    totAns += d.ans; totOk += d.ok; totXp += d.xp; totPrintOk += d.printOk;
    for (const [k, v] of Object.entries(d.days)) totDays[k] = (totDays[k] || 0) + v;
    for (const [k, v] of Object.entries(d.newDays)) totNewDays[k] = (totNewDays[k] || 0) + v;
    for (const [wk, st] of Object.entries(d.strands || {})) {
      totStrands[wk] ||= { l: 0, i: 0, o: 0, f: 0 };
      for (const ax of ['l', 'i', 'o', 'f']) totStrands[wk][ax] = Math.round((totStrands[wk][ax] + (st?.[ax] || 0)) * 2) / 2;
    }
    for (const [pid, pv] of Object.entries(d.p)) {
      totP[pid] ||= { n: 0, ok: 0 };
      totP[pid].n += pv.n; totP[pid].ok += pv.ok;
    }
    for (const [tag, cv] of Object.entries(d.conf)) {
      totConf[tag] ||= { n: 0, miss: 0 };
      totConf[tag].n += cv.n; totConf[tag].miss += cv.miss;
    }
  }
  s.ans = Math.max(totAns, a.ans || 0, b.ans || 0);
  s.ok = Math.max(totOk, a.ok || 0, b.ok || 0);
  s.xp = Math.max(totXp, a.xp || 0, b.xp || 0);
  s.days = totDays;
  s.newDays = totNewDays;
  s.conf = totConf;

  const finishedPrints = Math.floor(totPrintOk / 20);
  const basePosters = (a.posters?.length || 0) >= (b.posters?.length || 0) ? (a.posters || []) : (b.posters || []);
  const posters = [...basePosters];
  while (posters.length < finishedPrints) posters.push(posters.length % 6 + 1); // one of the six landscapes that are never locked
  s.posters = posters.slice(-400);
  s.seed = Math.max(a.seed || 1, b.seed || 1, posters.length + 1);
  s.fill = totPrintOk % 20;

  s.p = {};
  for (const pid of new Set([...Object.keys(a.p || {}), ...Object.keys(b.p || {})])) {
    const pa = a.p?.[pid], pb = b.p?.[pid];
    const latest = !pa ? pb : !pb ? pa : ((pa.t || 0) >= (pb.t || 0) ? pa : pb);
    const crackedAt = pa?.c && pb?.c ? Math.min(pa.c, pb.c) : (pa?.c || pb?.c || 0);
    s.p[pid] = {
      ...latest,
      n: Math.max(totP[pid]?.n || 0, pa?.n || 0, pb?.n || 0),
      ok: Math.max(totP[pid]?.ok || 0, pa?.ok || 0, pb?.ok || 0),
      c: crackedAt,
    };
  }

  s.w = {};
  for (const wid of new Set([...Object.keys(a.w || {}), ...Object.keys(b.w || {})])) {
    const wa = a.w?.[wid], wb = b.w?.[wid];
    if (!wa) s.w[wid] = [...wb];
    else if (!wb) s.w[wid] = [...wa];
    else {
      const maxMiss = Math.max(wa[3] || 0, wb[3] || 0);
      const base = wb[2] > wa[2] || (wb[2] === wa[2] && wb[0] > wa[0]) ? wb : wa;
      s.w[wid] = [...base]; if (maxMiss > 0) s.w[wid][3] = maxMiss;
    }
  }
  mergeSentences(s, a, b);
  mergeCity(s, a, b);
  mergeV4(s, a, b, totStrands);

  // The memory model's personal settings, and the recent run of right and wrong per topic: the newest device wins
  const late = (a.at || 0) >= (b.at || 0) ? a : b, early = late === a ? b : a;
  for (const k of ['fit', 'rw', 'ink']) if ((late[k] ?? early[k]) !== undefined) s[k] = late[k] ?? early[k];
  for (const k in s.conf) { const r = late.conf?.[k]?.r || early.conf?.[k]?.r; if (r) s.conf[k].r = r; }
  s.v = Math.max(4, a.v || 0, b.v || 0);

  // Mix-ups, trouble spots, bookmarks, streak shields, the level you were placed at
  if (a.pairs || b.pairs) {
    s.pairs = {};
    for (const k of new Set([...Object.keys(a.pairs || {}), ...Object.keys(b.pairs || {})])) s.pairs[k] = Math.max(a.pairs?.[k] || 0, b.pairs?.[k] || 0);
  }
  if (a.misses || b.misses) {
    s.misses = {};
    for (const k of new Set([...Object.keys(a.misses || {}), ...Object.keys(b.misses || {})])) {
      const x = a.misses?.[k], y = b.misses?.[k];
      s.misses[k] = { ...(!x ? y : !y ? x : (y.at || 0) > (x.at || 0) || (y.at || 0) === (x.at || 0) && (y.m || 0) > (x.m || 0) ? y : x) };
    }
  }
  if (a.saved || b.saved) s.saved = { p: join(a.saved?.p, b.saved?.p).slice(0, 200), w: join(a.saved?.w, b.saved?.w).slice(0, 400) };
  if (a.grace || b.grace) s.grace = { used: join(a.grace?.used, b.grace?.used).sort().slice(-90), shields: Math.max(a.grace?.shields || 0, b.grace?.shields || 0) };
  if (a.wordFloor || b.wordFloor) s.wordFloor = ['A1', a.wordFloor, b.wordFloor].filter(Boolean).sort().at(-1); // the higher one
  if (a.bm || b.bm) s.bm = { ...(b.bm || {}), ...(a.bm || {}) };

  s.pb = {};
  for (const k of new Set([...Object.keys(a.pb || {}), ...Object.keys(b.pb || {})])) {
    const ba = a.pb?.[k], bb = b.pb?.[k];
    s.pb[k] = !ba ? bb : !bb ? ba : (ba.s >= bb.s ? ba : bb);
  }
  s.stories = {};
  for (const k of new Set([...Object.keys(a.stories || {}), ...Object.keys(b.stories || {})])) {
    const sa = a.stories?.[k], sb = b.stories?.[k];
    if (!sa) s.stories[k] = { ...sb };
    else if (!sb) s.stories[k] = { ...sa };
    else s.stories[k] = { done: !!(sa.done || sb.done), score: Math.max(sa.score || 0, sb.score || 0), at: Math.max(sa.at || 0, sb.at || 0) };
  }
  s.daily = mergeDaily(a.daily, b.daily);

  const crackedPatterns = x => Object.values(x.p || {}).filter(p => p.c).length;
  s.from = crackedPatterns(a) >= crackedPatterns(b) ? (a.from || 0) : (b.from || 0);
  s.set = { ...((a.at || 0) >= (b.at || 0) ? a.set : b.set) };
  s.focus = a.focus || '';
  s.mode = a.mode || 'daily';
  return s;
}

if (typeof module !== 'undefined' && module.exports) module.exports = { mergeStates, mergeDaily, upgradeSave, DAY_STAGES }; // for the server
