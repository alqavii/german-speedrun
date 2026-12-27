// The interface: state, smart scheduling, cloud sync, Read Studio, Grammar Labs, and all seven views.
{
const $ = id => document.getElementById(id);
const NOW = () => Date.now();
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/* ================= State (v3: words carry a memory strength; v1 and v2 saves still load) ================= */
const KEY = 'german-speedrun';
const DEV_STORE = 'german-speedrun-dev-id';
const TAG_NAME = { vocab: 'Words', gender: 'der, die, das', plural: 'Plurals', verb: 'Verb endings', case: 'Cases', order: 'Word order', past: 'Past', prep: 'Prepositions', adj: 'Adjectives', mood: 'Would and passive' };
const KNOWN_TAGS = new Set([...PATTERNS.map(p => p.tag).filter(Boolean), 'vocab', 'gender', 'plural']);
let devId = '';
try {
  devId = localStorage.getItem(DEV_STORE) || '';
  if (!/^d_[a-f0-9]{8}$/.test(devId)) {
    const b = new Uint8Array(4);
    if (globalThis.crypto?.getRandomValues) crypto.getRandomValues(b);
    else for (let i = 0; i < 4; i++) b[i] = Math.floor(Math.random() * 256);
    devId = 'd_' + [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(DEV_STORE, devId);
  }
} catch { devId = 'd_local000'; }

const fresh = () => ({
  v: 4, at: 0, xp: 0, ans: 0, ok: 0, combo: 0, best: 0, from: 0,
  days: {}, newDays: {}, dev: {}, daily: null,
  p: {}, w: {}, conf: {}, stories: {},
  s: {}, own: {}, made: {}, books: {}, seen: {}, // sentences, your own ones, what you have written about, your place in each book, the day you last had a line of the chats
  saved: { p: [], w: [] },
  misses: {}, pairs: {},
  grace: { used: [], shields: 0 },
  wordFloor: 'A1',
  stage: 1, stageAt: 0,
  transfer: { r: '', pred: 0, gap: 0, at: 0 },
  checkups: [],
  strands: {},
  fluency: { bestWpm: 0, runs: 0, lastAt: 0 },
  seed: 1, fill: 0, ink: 0, posters: [], pb: {},
  city: freshCity(), // js/city.js
  fit: 1, rw: '',
  set: { sound: true, voice: true, voiceName: '', slow: false, type: true, typeMode: 'normal', speak: true, newWords: 0, auto: false, theme: 'auto', goal: 30, vol: 70, onboarded: false, pinPrint: 0, dailyBook: false, still: false, day: 'chat' },
  focus: '', mode: 'daily',
});
const NEW_WORDS = [0, 4, 6, 8, 12, 16, 20, 30];
const num = (v, d = 0) => Number.isFinite(+v) ? Math.max(0, +v) : d;
let cityExam = null; // the short test that opens a lock on the city map: { id, n, ok, left }. It ends when you go away
const validFocus = f => typeof f === 'string' && (
  (f.startsWith('p:') && PAT[f.slice(2)]) ||
  (f.startsWith('t:') && THEMES[f.slice(2)]) ||
  (f.startsWith('w:') && WORLDS.some(x => x[0] === f.slice(2))) ||
  (f.startsWith('tag:') && KNOWN_TAGS.has(f.slice(4))) ||
  (f.startsWith('cg:') && CASUAL_GROUPS.some(g => g[0] === f.slice(3))) ||
  (f.startsWith('c:') && cityFocus(f)) ||
  (f.startsWith('lock:') && cityExam?.id === f.slice(5)) ||
  ['casual', 'due-words', 'gender-words', 'leech-words', 'saved', 'traps', 'blitz-miss'].includes(f)
);
/* The oldest saves counted six landscapes in three editions, then it was eight. Since then a number keeps its meaning, see COUNTS in js/prints.js. */
const moveSeed = (seed, old) => { if (!old || seed <= 6) return seed; const at = (seed - 1) % 18; return Math.floor((seed - 1) / 18) * 24 + Math.floor(at / 6) * 8 + at % 6 + 1; };
/* The run of today as it was saved. Which numbers it has depends on its kind, see newRun() in js/daily.js. */
function cleanDaily(od) {
  if (!od || typeof od !== 'object' || !/^\d{4}-\d\d-\d\d$/.test(od.day || '')) return null;
  const int = k => Math.floor(num(od[k])), some = (l, ok, n) => Array.isArray(l) ? uniq(l.filter(ok)).slice(0, n) : [];
  const kind = od.kind === 'chat' && chatNo(int('unit')) ? 'chat' : 'long', at = od.stage === 'make' ? 'speak' : od.stage, talk = talkFrom(od.talk); // 'make' was the writing part in older saves
  const d = { day: od.day, run: int('run'), kind, short: !!od.short, stage: DAY_STAGES[kind].includes(at) ? at : DAY_STAGES[kind][0] };
  for (const p of kind === 'chat' ? ['again', 'review', 'new', 'chat', 'play'] : ['review', 'new', 'talk', 'speak', 'read']) for (const x of ['Done', 'Target']) d[p + x] = int(p + x);
  for (const k of ['n', 'ok', 'xp', 'base']) d[k] = int(k);
  if (kind === 'chat') Object.assign(d, { unit: int('unit'), late: !!od.late, rested: !!od.rested, again: some(od.again, k => SENT[k]?.path, 4), pats: int('pats'), olds: int('olds'), chats: int('chats'), playOk: int('playOk'), enough: !!od.enough });
  else Object.assign(d, { coldDone: int('coldDone'), read: some(od.read, x => typeof x === 'string', 20), storyId: typeof od.storyId === 'string' && (od.storyId.startsWith('ai-') || STORIES.some(x => x.id === od.storyId)) ? od.storyId : '', storyDone: !!od.storyDone, book: BOOK[od.book] ? od.book : '', storyScore: int('storyScore') });
  Object.assign(d, { dialogs: some(od.dialogs, k => SENT[k], 12), newWordIds: some(od.newWordIds, id => WORD[id], 60), crackedIds: some(od.crackedIds, id => PAT[id], 40), talk: talk ? talkNote(talk) : null });
  return !('run' in od) && d.stage !== 'done' && !d.readTarget ? null : d; // a run from before speaking and reading had their own size: plan it again
}
function clean(o) {
  const s = fresh(); if (!o || typeof o !== 'object') return s;
  for (const k of ['at', 'xp', 'ans', 'ok', 'combo', 'best', 'from', 'seed', 'fill']) s[k] = Math.floor(num(o[k], s[k]));
  const old = num(o.v) < 3;
  s.from %= ROUTE.length; s.fill %= 20; s.seed = moveSeed(s.seed || 1, old); s.ink = Math.max(0, Math.min(INK_PER_COLOUR - 1, Math.floor(num(o.ink))));
  s.fit = o.fit > 0 ? hold(+o.fit, .4, 3) : 1; s.rw = String(o.rw || '').replace(/[^01]/g, '').slice(-40);
  for (const [k, v] of Object.entries(o.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.days[k] = num(v);
  for (const [k, v] of Object.entries(o.newDays || {})) if (/^\d{4}-\d\d-\d\d$/.test(k)) s.newDays[k] = num(v);
  for (const [did, dv] of Object.entries(o.dev || {})) {
    if (!dv || typeof dv !== 'object') continue;
    const out = { ans: Math.floor(num(dv.ans)), ok: Math.floor(num(dv.ok)), xp: Math.floor(num(dv.xp)), printOk: Math.floor(num(dv.printOk)), days: {}, newDays: {}, strands: {}, p: {}, conf: {} };
    for (const [dk, n] of Object.entries(dv.days || {})) if (/^\d{4}-\d\d-\d\d$/.test(dk)) out.days[dk] = Math.floor(num(n));
    for (const [dk, n] of Object.entries(dv.newDays || {})) if (/^\d{4}-\d\d-\d\d$/.test(dk)) out.newDays[dk] = Math.floor(num(n));
    for (const [wk, st] of Object.entries(dv.strands || {})) if (/^\d{4}-W\d\d$/.test(wk) && st && typeof st === 'object') out.strands[wk] = { l: num(st.l), i: num(st.i), o: num(st.o), f: num(st.f) };
    for (const [pid, pv] of Object.entries(dv.p || {})) if (PAT[pid] && pv) out.p[pid] = { n: Math.floor(num(pv.n)), ok: Math.floor(num(pv.ok)) };
    for (const [tk, cv] of Object.entries(dv.conf || {})) if (cv) out.conf[tk] = { n: Math.floor(num(cv.n)), miss: Math.floor(num(cv.miss)) };
    s.dev[String(did).slice(0, 24)] = out;
  }
  s.daily = cleanDaily(o.daily);
  for (const [k, v] of Object.entries(o.own || {})) if (/^[a-z0-9]{1,10}$/.test(k) && v && typeof v === 'object') {
    if (v.gone) s.own[k] = { gone: 1, at: num(v.at) };
    else if (typeof v.de === 'string' && typeof v.en === 'string' && v.de && v.en) s.own[k] = { de: v.de.slice(0, 300), en: v.en.slice(0, 300), at: num(v.at) };
  }
  for (const [k, v] of Object.entries(o.s || {})) if (Array.isArray(v) && sentItem(s, k)) {
    s.s[k] = [Math.min(7, Math.floor(num(v[0]))), num(v[1]), num(v[2]), Math.floor(num(v[3])), num(v[4]), Math.min(10, num(v[5]))];
    if (k[0] === 'b') s.s[k][6] = Math.min(SENT[k].x.steps.length, Math.floor(num(v[6])));
  }
  for (const [k, v] of Object.entries(o.made || {})) if (MAKES.some(m => m.id === k) || (k.startsWith('w:') && WORD[k.slice(2)])) s.made[k] = num(v);
  for (const [k, v] of Object.entries(o.books || {})) if (/^[a-z0-9-]{1,40}$/.test(k) && Array.isArray(v)) s.books[k] = [0, 1, 2].map(i => Math.floor(num(v[i])));
  for (const [k, v] of Object.entries(o.seen || {})) if (k[0] === 'c' && SENT[k]) s.seen[k] = Math.floor(num(v));
  for (const [k, v] of Object.entries(o.p || {})) if (PAT[k] && v) s.p[k] = { n: num(v.n), ok: num(v.ok), h: String(v.h || '').replace(/[^01]/g, '').slice(-10), c: num(v.c), t: num(v.t), box: Math.min(6, num(v.box)), due: num(v.due), q: Math.min(9, num(v.q)) };
  for (const [k, v] of Object.entries(o.w || {})) if (WORD[k] && Array.isArray(v)) {
    s.w[k] = [Math.min(7, Math.floor(num(v[0]))), num(v[1]), num(v[2]), Math.floor(num(v[3])), ...(v.length > 4 ? [num(v[4]), Math.min(10, num(v[5]))] : [])];
  }
  for (const [k, v] of Object.entries(o.conf || {})) if (v && typeof v === 'object') s.conf[k] = { n: num(v.n), miss: num(v.miss), r: String(v.r || '').replace(/[^01]/g, '').slice(-16) };
  for (const [k, v] of Object.entries(o.stories || {})) if (v && typeof v === 'object') s.stories[k] = { done: !!v.done, score: num(v.score), at: num(v.at) };
  if (o.saved && typeof o.saved === 'object') {
    s.saved.p = Array.isArray(o.saved.p) ? uniq(o.saved.p.filter(id => PAT[id])).slice(0, 200) : [];
    s.saved.w = Array.isArray(o.saved.w) ? uniq(o.saved.w.filter(id => WORD[id])).slice(0, 400) : [];
  }
  for (const [k, v] of Object.entries(o.misses || {})) {
    if (v && typeof v === 'object' && num(v.m) > 0) {
      s.misses[k] = { m: Math.min(999, Math.floor(num(v.m))), ok: Math.min(5, Math.floor(num(v.ok))), at: num(v.at), tag: typeof v.tag === 'string' ? v.tag : 'vocab', label: String(v.label || '').slice(0, 48) };
    }
  }
  for (const [k, v] of Object.entries(o.pairs || {})) if (typeof k === 'string' && k.includes(' ↔ ') && num(v) > 0) s.pairs[k.slice(0, 40)] = Math.min(999, Math.floor(num(v)));
  if (Array.isArray(o.posters)) s.posters = o.posters.map(x => moveSeed(Math.floor(num(x)), old)).slice(-400);
  if (o.grace && typeof o.grace === 'object') {
    s.grace.used = Array.isArray(o.grace.used) ? uniq(o.grace.used.filter(k => /^\d{4}-\d\d-\d\d$/.test(k))).slice(-90) : [];
    s.grace.shields = Math.min(3, Math.floor(num(o.grace.shields)));
  } else if (s.posters.length > 0) {
    s.grace.shields = Math.min(2, s.posters.length);
  }
  s.wordFloor = LEVEL_ORDER.includes(o.wordFloor) ? o.wordFloor : 'A1';
  s.stage = hold(Math.floor(num(o.stage, 1)) || 1, 1, 6);
  s.stageAt = num(o.stageAt);
  if (o.transfer && typeof o.transfer === 'object') s.transfer = { r: String(o.transfer.r || '').replace(/[^01]/g, '').slice(-36), pred: Number.isFinite(+o.transfer.pred) ? hold(+o.transfer.pred, 0, 1) : 0, gap: Number.isFinite(+o.transfer.gap) ? hold(+o.transfer.gap, -1, 1) : 0, at: num(o.transfer.at) };
  if (Array.isArray(o.checkups)) s.checkups = o.checkups.filter(c => c && typeof c === 'object' && num(c.at) > 0).map(c => ({ ...c, at: num(c.at) })).slice(-40);
  for (const [wk, st] of Object.entries(o.strands || {})) if (/^\d{4}-W\d\d$/.test(wk) && st && typeof st === 'object') s.strands[wk] = { l: num(st.l), i: num(st.i), o: num(st.o), f: num(st.f) };
  if (o.fluency && typeof o.fluency === 'object') s.fluency = { bestWpm: num(o.fluency.bestWpm), runs: Math.floor(num(o.fluency.runs)), lastAt: num(o.fluency.lastAt) };
  for (const d of DECKS) { const b = o.pb?.[d.id]; if (b) s.pb[d.id] = { s: num(b.s), t: Array.isArray(b.t) ? b.t.map(x => num(x)).slice(0, 200) : [] }; }
  for (const k of ['sound', 'voice', 'slow', 'type', 'speak', 'onboarded']) if (typeof o.set?.[k] === 'boolean') s.set[k] = o.set[k];
  s.set.typeMode = ['off', 'normal', 'more'].includes(o.set?.typeMode) ? o.set.typeMode : (o.set?.type === false ? 'off' : 'normal');
  s.set.type = s.set.typeMode !== 'off';
  s.set.newWords = NEW_WORDS.includes(o.set?.newWords) && !(old && o.set.newWords === 6) ? o.set.newWords : 0; // 6 was the old default, 0 follows how well it is going
  s.set.voiceName = typeof o.set?.voiceName === 'string' ? o.set.voiceName.slice(0, 120) : '';
  s.set.auto = o.set?.auto === true; delete s.set.speed; // older saves had a speed that moved on too soon
  s.set.theme = ['auto', 'light', 'dark'].includes(o.set?.theme) ? o.set.theme : 'auto';
  s.set.goal = [15, 30, 50, 100].includes(o.set?.goal) ? o.set.goal : 30;
  s.set.vol = Number.isFinite(+o.set?.vol) ? Math.max(0, Math.min(100, Math.round(+o.set.vol))) : 70;
  s.set.dailyBook = o.set?.dailyBook === true; s.set.still = o.set?.still === true; // the city map holds still
  s.set.day = o.set?.day === 'long' ? 'long' : 'chat';
  s.set.pinPrint = moveSeed(Math.floor(num(o.set?.pinPrint)), old);
  s.city = cleanCity(o.city);
  s.focus = validFocus(o.focus) && o.focus !== 'blitz-miss' ? o.focus : '';
  s.mode = ['daily', 'mix', 'talk', 'speak', 'write', 'review', 'new', 'weak'].includes(o.mode) ? o.mode : 'daily';
  if (!isOpen(PRINTS[printPlace(s.seed).land], crackedCount(s))) s.seed = nextSeed(s); // adding two devices up can land on a locked landscape
  hydrateBaseDev(s);
  return s;
}
const merge = (a, b) => clean(mergeStates(a, b)); // see js/merge.js
function recordDevAnswer({ ok, xpGain = 0, day = dayKey(), isNewWord = false, patId = '', tag = '', colours = 0 }) {
  const d = ensureDevSlot(S, devId);
  d.ans++;
  if (ok) d.ok++;
  if (xpGain > 0) d.xp += xpGain;
  d.printOk += colours;
  d.days[day] = (d.days[day] || 0) + 1;
  if (isNewWord) d.newDays[day] = (d.newDays[day] || 0) + 1;
  if (patId) {
    d.p[patId] ||= { n: 0, ok: 0 };
    d.p[patId].n++;
    if (ok) d.p[patId].ok++;
  }
  if (tag) {
    d.conf[tag] ||= { n: 0, miss: 0 };
    d.conf[tag].n++;
    if (!ok) d.conf[tag].miss++;
  }
}
function recordDevXp(xpGain) {
  if (xpGain > 0) ensureDevSlot(S, devId).xp += xpGain;
}

/* ================= Blitz decks (11 decks) ================= */
const isArt = c => c.opts?.length === 3 && c.opts[0] === 'der' && c.a.length === 3 && c.ask.startsWith('der');
/* Article and gender-world cards keep their meaning and explanation visible after a right answer. */
const holds = c => isArt(c) || (c.src.t === 'p' && PAT[c.src.id].world === 'gender');
/* An answer stays until you go on. Only with "Next card: by itself" in the settings does the next one come alone, after time to read
   everything on the panel, and never while the voice is still talking. */
function readTime(back) {
  const text = ['.sol', '.note', '.back-ex', '.why', '.lit-row'].flatMap(sel => [...(back?.querySelectorAll(sel) || [])]).map(el => el.textContent).join(' ').trim();
  return Math.min(25000, 2500 + (text ? text.split(/\s+/).length : 0) * 330);
}
const talking = () => !!window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending);
const fromPats = f => { const l = PATTERNS.filter(f); return () => patternCard(any(l.length ? l : PATTERNS)); };
const hasNonBuild = p => p.gen || p.items.some(x => x.k !== 'build');
function pickBlitzCard(list) {
  const safe = list.filter(hasNonBuild);
  const pool = safe.length ? safe : PATTERNS.filter(hasNonBuild);
  const p = any(pool);
  for (let i = 0; i < 20; i++) {
    const c = patternCard(p);
    if (c.kind !== 'build') return c;
  }
  const idx = p.items.findIndex(x => x.k !== 'build');
  return patternCard(p, idx >= 0 ? idx : 0);
}
const DECKS = [
  { id: 'known', name: 'Known reflex', note: 'Only words & patterns you already know. Pure speed.', make() {
    const kw = WORDS.filter(w => (S.w[w.id]?.[0] ?? 0) >= 2);
    const kp = PATTERNS.filter(p => S.p[p.id]?.c && !isShift(p));
    if (kw.length + kp.length < 10) return wordCard(any(WORDS.slice(0, 60)), 1, { tap: true });
    if (kp.length && (!kw.length || Math.random() < .4)) return pickBlitzCard(kp);
    const w = any(kw);
    return wordCard(w, Math.max(2, S.w[w.id]?.[0] || 2), { tap: true });
  } },
  { id: 'art', name: 'der die das', note: 'Three buttons. Pure reflex.', make() { const l = WORDS.filter(w => ART[w.g] && w.level < 'B2'); if (Math.random() < .5) return wordCard(any(l), 1, { forceMode: 'art' }); return patternCard(any(PATTERNS.filter(p => p.world === 'gender' && p.id !== 'g11'))); } },
  { id: 'dec', name: 'Decoder', note: 'Read German words you were never taught.', make: fromPats(p => p.world === 'decode') },
  { id: 'wrd', name: 'Words', note: 'The words you have met, plus the first 250.', make() { const l = WORDS.filter((w, i) => i < 250 || S.w[w.id]); return wordCard(any(l), any([0, 1]), { tap: true }); } },
  { id: 'cas-de', name: 'Casual German', note: 'Sweet talk, slang and what people really say.', make: () => wordCard(any(CASUAL), any([0, 1]), { tap: true }) },
  { id: 'txt', name: 'Texting', note: 'vllt, hdl, kp: read German texts at full speed.', make: () => wordCard(any(groupWords('text')), any([0, 0, 1]), { tap: true }) },
  { id: 'vrb', name: 'Verbs', note: 'Endings, vowel changes, and verbs that split.', make: fromPats(p => p.world === 'verbs') },
  { id: 'cas', name: 'Case endings', note: 'den, dem, des, prepositions and every adjective ending.', make: fromPats(p => p.world === 'cases' && !['c12', 'c13', 'c15'].includes(p.id)) },
  { id: 'ord', name: 'Word order', note: 'Where the verb stands, and what weil and dass do to it.', make: () => pickBlitzCard(PATTERNS.filter(p => p.world === 'order' || p.id === 'x17')) },
  { id: 'str', name: 'Strong verbs', note: 'Every irregular family, and the few that have none.', make: fromPats(p => ['s1', 's2', 's3', 's4', 's5', 's6', 't5', 't9'].includes(p.id)) },
  { id: 'num', name: 'Numbers and clocks', note: '48 or 84? Halb vier? 24-hour schedules.', make: fromPats(p => p.world === 'num') },
  { id: 'adv', name: 'B2 and C1', note: 'Passive, würde and wäre, traps, formal German.', make: () => pickBlitzCard(PATTERNS.filter(p => ['B2', 'C1'].includes(p.level))) },
  { id: 'wk', name: 'Weak spots', note: 'The patterns you miss most.', make: () => { const l = Object.keys(S.p).filter(id => S.p[id].n >= 3 && ones(S.p[id].h) / Math.max(1, S.p[id].h.length) < .85).map(id => PAT[id]); return pickBlitzCard(l.length ? l : PATTERNS); } },
  { id: 'any', name: 'Everything', note: 'All 126 patterns and words, shuffled.', make() { if (Math.random() < .32) return wordCard(any(WORDS.slice(0, 700)), any([0, 1]), { tap: true }); return pickBlitzCard(PATTERNS); } },
];

/* ================= Local Storage + Single-Owner Vercel Private Blob Cloud Save ================= */
let S = fresh(), saveOk = true;
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch { }

const canCloud = /^https?:$/.test(location.protocol);
let syncState = canCloud ? 'idle' : 'local'; // local | idle | busy | synced | error | locked
let syncTimer = 0, syncBusy = false, syncDirty = false, lastSyncedAt = 0, passAsked = false;
/* The passphrase of the cloud save, if the owner has set one (see api/progress.mjs). It stays on this device and never goes into the save. */
const PASS_KEY = 'gsr-pass', savePass = () => { try { return localStorage.getItem(PASS_KEY) || ''; } catch { return ''; } };
const passHead = () => savePass() ? { 'X-Save-Pass': encodeURIComponent(savePass()) } : {};
const answered401 = res => { if (res.status === 401) throw new Error('locked'); if (!res.ok) throw new Error('HTTP ' + res.status); };
const syncFailed = err => { syncState = err?.message === 'locked' ? 'locked' : 'error'; };

function updateSyncHud() {
  const b = $('sync-btn');
  if (!b) return;
  b.classList.remove('is-ok', 'is-busy', 'is-err');
  if (!canCloud) { b.textContent = 'This device'; b.title = 'Progress is saved in this browser'; return; }
  if (syncState === 'busy') { b.textContent = 'Saving'; b.classList.add('is-busy'); }
  else if (syncState === 'synced') { b.textContent = 'Saved'; b.classList.add('is-ok'); b.title = 'Progress saved automatically across all your devices'; }
  else if (syncState === 'locked') { b.textContent = 'Locked'; b.classList.add('is-err'); b.title = 'Type your passphrase to sync. Until then, progress is saved on this device.'; }
  else if (syncState === 'error') { b.textContent = 'Offline'; b.classList.add('is-err'); b.title = 'Could not reach the cloud. Saved on this device.'; }
  else { b.textContent = 'Cloud'; b.title = 'Cloud save ready'; }
}

async function syncPull(silent = true) {
  if (!canCloud) return false;
  syncState = 'busy'; updateSyncHud();
  try {
    const res = await fetch('/api/progress', { cache: 'no-store', headers: passHead() });
    answered401(res);
    const json = await res.json();
    let needsPush = false;
    if (json.found && json.data) {
      const beforeAns = S.ans, beforeOnb = S.set.onboarded, remote = clean(json.data);
      S = merge(S, remote);
      applyGraceIfNeeded(true);
      findVoice();
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
      if (S.ans > remote.ans || (S.set.onboarded && !remote.set.onboarded)) needsPush = true;
      if (S.ans !== beforeAns || S.set.onboarded !== beforeOnb || Object.keys(remote.p).length || Object.keys(remote.w).length) refresh();
    } else if (S.ans > 0 || S.set.onboarded || Object.keys(S.p).length || Object.keys(S.w).length) {
      needsPush = true;
    }
    syncState = 'synced'; lastSyncedAt = NOW(); updateSyncHud();
    if (needsPush) syncPush(false);
    if (!silent) toast(json.found ? 'Synced with cloud' : 'Cloud save ready');
    return true;
  } catch (err) {
    syncFailed(err); updateSyncHud();
    if (syncState === 'locked') { if (!passAsked && !$('sheet').open) openSync(); passAsked = true; }
    else if (!silent) toast('Could not reach the cloud. Saved on this device.');
    return false;
  }
}

async function syncPush(useBeacon = false, reset = false) {
  clearTimeout(syncTimer); syncTimer = 0;
  if (!canCloud || syncState === 'locked') return;
  if (useBeacon && !reset && navigator.sendBeacon) {
    try {
      const blob = new Blob([JSON.stringify({ data: S, pass: savePass() || undefined })], { type: 'application/json' });
      if (navigator.sendBeacon('/api/progress', blob)) { syncDirty = false; return; } // it refuses more than 64 KB; then save the normal way
    } catch { }
  }
  if (syncBusy && !reset) { syncDirty = true; return; }
  syncBusy = true; syncDirty = false; syncState = 'busy'; updateSyncHud();
  try {
    const res = await fetch('/api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...passHead() },
      body: JSON.stringify(reset ? { data: S, reset: true } : { data: S }),
    });
    answered401(res);
    if (!reset) {
      try {
        const json = await res.json();
        if (json?.data && typeof json.data === 'object') {
          const before = S.ans;
          S = merge(S, clean(json.data));
          try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
          if (S.ans !== before) { hud(); drawPrint(false); }
        }
      } catch { }
    }
    syncState = 'synced'; lastSyncedAt = NOW();
  } catch (err) {
    syncFailed(err); syncDirty = true;
  } finally {
    syncBusy = false; updateSyncHud();
    if (syncDirty && syncState === 'synced') syncTimer = setTimeout(() => syncPush(false), 3000);
  }
}

const THEME_ICON_SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
const THEME_ICON_MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
const darkMQ = matchMedia('(prefers-color-scheme:dark)');
const isDarkNow = () => S.set.theme === 'dark' || (S.set.theme === 'auto' && darkMQ.matches);
function applyTheme() {
  if (S.set.theme === 'auto') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = S.set.theme;
  const dark = isDarkNow();
  const tb = $('theme-btn');
  if (tb) {
    tb.innerHTML = dark ? THEME_ICON_SUN : THEME_ICON_MOON;
    tb.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    tb.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? (getComputedStyle(document.documentElement).getPropertyValue('--night').trim() || '#1c1a3b') : '#ffffff';
}
darkMQ.addEventListener('change', applyTheme);
function save() {
  S.at = NOW(); staleViews();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { saveOk = false; }
  if (canCloud) {
    syncDirty = true;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => syncPush(false), 1500);
  }
}
addEventListener('visibilitychange', () => {
  if (document.hidden && syncDirty) syncPush(true);
  else if (!document.hidden && canCloud && syncState !== 'locked' && NOW() - lastSyncedAt > 20000) syncPull(true);
});
addEventListener('pagehide', () => { if (syncDirty) syncPush(true); });
addEventListener('online', () => {
  if (!canCloud) return;
  if (syncDirty) syncPush(false);
  else if (syncState === 'error') syncPull(true);
});

/* ================= Sound, Volume & Voice ================= */
let ac;
const VOL_ICON_ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';
const VOL_ICON_LOW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
const VOL_ICON_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/></svg>';
const volScale = () => (!S.set.sound || S.set.vol <= 0) ? 0 : S.set.vol / 100;
function tone(f, at = 0, len = .12, type = 'triangle', vol = .1) {
  const sc = volScale();
  if (sc <= 0) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(Math.max(.0002, vol * sc), t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch { }
}
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const sfx = {
  ok: n => { tone(392 * 2 ** (SCALE[Math.min(n, SCALE.length - 1)] / 12), 0, .14, 'triangle', .1); tone(587 * 2 ** (Math.min(n, 4) / 24), .06, .16, 'sine', .07); },
  no: () => { tone(190, 0, .14, 'sawtooth', .06); tone(140, .11, .2, 'sawtooth', .06); },
  win: () => [0, 4, 7, 12, 16].forEach((n, i) => tone(392 * 2 ** (n / 12), i * .08, .28, 'triangle', .1)),
};
let voice = null;
const deVoices = () => (window.speechSynthesis?.getVoices() || []).filter(v => /^de/i.test(v.lang));
const findVoice = () => {
  const l = deVoices();
  voice = l.find(v => /google|natural|premium|enhanced/i.test(v.name)) || l[0] || null;
};
if (window.speechSynthesis) {
  findVoice();
  speechSynthesis.addEventListener?.('voiceschanged', () => {
    findVoice();
    if (viewNow === 'progress') drawProgress();
  });
}
const canHear = () => !!voice && S.set.sound && S.set.voice && S.set.vol > 0;
/* Which voice reads line i of a story: each person in the cast keeps their own. */
const lineVoice = (story, i) => castVoice(story.cast[story.sentences[i].by][0], deVoices(), voice);
/* A listening card is read by a different voice each time, so you learn the word and not the voice. Dialogues keep the voice of the person speaking. */
const cardVoice = card => { if (!voice) return null; if (card.voice) return castVoice(card.voice, deVoices(), voice); const l = deVoices().filter(v => !/espeak|eloquence/i.test(v.name)); return l.length > 1 ? { voice: any(l), pitch: 1 } : null; };
function speak(text, asked = false, rate = null, as = null) {
  text = String(text || '').replace(/\s*\.\.\./g, '').replace(/ \/ /g, ', ').replace(/·/g, '');
  if (!text) return;
  if (voice) {
    if (!asked && !canHear()) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.voice = as?.voice || voice; u.lang = u.voice.lang; u.pitch = as?.pitch ?? 1; u.rate = rate ?? (S.set.slow ? 0.7 : 0.95);
    u.volume = S.set.vol > 0 ? S.set.vol / 100 : (asked ? 0.4 : 0);
    speechSynthesis.speak(u);
  } else if (asked) toast('No German voice is installed on this device.');
}
/* High-Variability Phonetic Training (HVPT): scales speech rate by CEFR level and rotates across installed German voices. */
function speakHVPT(text, lv = 'A2', idx = 0, onEnd = null) {
  const clean = String(text || '').replace(/\s*\.\.\./g, '').replace(/·/g, '');
  const rate = { A1: .88, A2: .95, B1: 1.02, B2: 1.08, C1: 1.1 }[lv] || .95;
  const list = deVoices();
  const chosen = list.length ? list[idx % list.length] : voice;
  let fired = false;
  const done = () => { if (!fired) { fired = true; onEnd?.(); } };
  if (!chosen || !clean) { setTimeout(done, 120); return false; }
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(clean);
    u.voice = chosen; u.lang = chosen.lang; u.rate = rate;
    u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.7;
    u.onend = done; u.onerror = done;
    speechSynthesis.speak(u);
    setTimeout(done, Math.min(9000, 1800 + clean.length * 90));
    return true;
  } catch { setTimeout(done, 120); return false; }
}

/* ================= Prints: the landscape on the press, and the page inked to match ================= */
const phone = app; // the phone layout, see shell.js
const shot = (seed, n, box) => `url("${printShot(seed, n, box)}")`;
/* A wide frame shows more landscape at the sides; a narrow one crops them. Never the top or bottom. */
const fitPrint = () => {
  const w = $('print-wrap'), g = w.firstElementChild; if (!g || !w.clientHeight) return;
  if (phone.matches) { g.setAttribute('preserveAspectRatio', 'xMidYMid slice'); g.setAttribute('viewBox', w.clientHeight > w.clientWidth * .7 ? '0 0 400 500' : stripBox(activePrintSeed(), 480, 280)); } // the whole picture where it has the room
  else g.setAttribute('preserveAspectRatio', w.clientWidth / w.clientHeight > .8 ? 'xMidYMid meet' : 'xMidYMid slice');
};
const frame = new ResizeObserver(fitPrint); frame.observe($('print-wrap'));
const activePrintSeed = () => S.set.pinPrint || S.seed;
let pressed = { on: '', blocks: [] }; // what is on the press now
function drawPrint(fresh = 0) {
  const showSeed = activePrintSeed(), showFill = S.set.pinPrint ? 20 : S.fill;
  const { print } = getPrintMeta(showSeed), root = document.documentElement.style;
  root.setProperty('--night', print.inks.night); root.setProperty('--sun', print.accent);
  fresh = S.set.pinPrint ? 0 : +fresh;
  // Only the blocks that changed are drawn again: the whole picture after every answer would be slow on a phone
  const wrap = $('print-wrap'), box = phone.matches ? stripBox(showSeed, 480, 280) : '0 0 400 500', blocks = printBlocks(showSeed, showFill, fresh, 'main'), on = print.id + box, svg = wrap.firstElementChild;
  if (svg && pressed.on === on) { blocks.forEach((b, i) => { if (b !== pressed.blocks[i]) svg.children[i].innerHTML = b; }); svg.setAttribute('aria-label', `${print.title}, ${showFill} of 20 blocks printed`); }
  else wrap.innerHTML = renderPrintSvg(showSeed, showFill, fresh, 'main', box);
  pressed = { on, blocks };
  fitPrint(); $('st-print').textContent = `${formatColours(Math.min(20 * INK_PER_COLOUR, S.fill * INK_PER_COLOUR + S.ink))} of 20 colours`; $('print-name').textContent = print.title;
  if ($('print-sub')) $('print-sub').textContent = print.subtitle;
  $('inks').innerHTML = blockColours(showSeed).map((c, i) => `<i${i < showFill ? ` style="background:${c}"` : ''}${i < showFill && i >= showFill - fresh ? ' class="fresh"' : !S.set.pinPrint && i === showFill && S.ink ? ` class="part" style="--c:${c};--p:${S.ink * 100 / INK_PER_COLOUR}%"` : ''} title="Colour ${i + 1} of 20${i < showFill ? ' (printed)' : ''}"></i>`).join('');
  $('inks').setAttribute('aria-label', `${showFill} of 20 colours printed`);
  applyTheme();
}
function openCurrentPrint() {
  const showSeed = activePrintSeed(), showFill = S.set.pinPrint ? 20 : S.fill;
  const { print } = getPrintMeta(showSeed);
  openSheet(`<img class="full-print" alt="" src="${printShot(showSeed, showFill, '0 0 400 500')}"><h2 id="s-title">${esc(print.title)}</h2><p class="lead">${esc(print.subtitle)}. ${S.set.pinPrint ? 'Pinned theme.' : `${S.fill} of 20 colours printed.`}</p>
    <div class="row"><button class="btn" id="cp-prog" type="button">View collection</button><button class="btn alt" id="s-close" type="button">Close</button></div>`, 0);
  $('cp-prog').onclick = () => { $('sheet').close(); location.hash = 'progress'; };
}
$('print-wrap').onclick = openCurrentPrint;
$('print-wrap').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCurrentPrint(); } };
phone.addEventListener('change', () => { drawPrint(); if (viewNow === 'tables') tableHub(); else if (viewNow in HUB) refresh(); });
function drawStrip() {
  const on = !['play', 'patterns', 'city'].includes(viewNow) && !(viewNow === 'blitz' && run);
  $('strip').hidden = !on;
  const showSeed = activePrintSeed();
  if (on) $('strip').style.backgroundImage = openStoryId && viewNow === 'read' ? shot(storyPrint(openStoryId), S.stories[openStoryId]?.done ? 20 : 11, stripBox(storyPrint(openStoryId))) : openBookId && viewNow === 'read' ? shot(bookPrint(openBookId), 14, stripBox(bookPrint(openBookId))) : shot(showSeed, S.set.pinPrint ? 20 : Math.max(S.fill, 12), stripBox(showSeed));
}
function openSheet(html, seed = activePrintSeed(), n = S.set.pinPrint ? 20 : Math.max(S.fill, 12)) {
  $('sheet-in').onclick = null; $('sheet-in').innerHTML = html; $('sheet-art').hidden = !seed; if (seed) $('sheet-art').style.backgroundImage = shot(seed, n, stripBox(seed, 760, 130));
  cur?.pauseTimer?.(); stopClock();
  // On a phone the buttons at the end stay in place while the pages turn, and the cross closes the sheet
  const d = $('sheet'), last = $('sheet-in').lastElementChild; $('sheet-foot').replaceChildren(); if (app.matches) { if (!last?.querySelector('.stay')) $('s-close')?.remove(); if (last?.matches('.row')) { if (last.children.length) $('sheet-foot').append(last); else last.remove(); } }
  if (!d.open) d.showModal(); $('sheet-in').focus({ preventScroll: true }); d.scrollTop = 0; Pager.first($('sheet-in')); if ($('s-close')) $('s-close').onclick = () => d.close();
}
function openPrint(seed) {
  const { print } = getPrintMeta(seed);
  const pinned = S.set.pinPrint === seed;
  openSheet(`<img class="full-print" alt="" src="${printShot(seed, 20, '0 0 400 500')}"><h2 id="s-title">${esc(print.title)}</h2><p class="lead">${esc(print.subtitle)}</p>
    <div class="row"><button class="btn" id="dl-png" type="button">Download PNG</button><button class="btn alt" id="dl-svg" type="button">Download SVG</button><button class="btn alt" id="pin-print" type="button">${pinned ? 'Auto-rotate theme' : 'Use as theme'}</button><button class="btn alt" id="s-close" type="button">Close</button></div>`, 0);
  $('pin-print').onclick = () => {
    S.set.pinPrint = pinned ? 0 : seed;
    save(); drawPrint(false); drawStrip(); openPrint(seed);
    toast(pinned ? 'Themes now rotate with each print' : `Using ${print.title} as your theme`);
  };
  $('dl-svg').onclick = () => {
    const blob = new Blob([renderPrintSvg(seed, 20)], { type: 'image/svg+xml' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `german-speedrun-${print.id}.svg`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 500);
  };
  $('dl-png').onclick = () => {
    const svgText = renderPrintSvg(seed, 20).replace('<svg ', '<svg width="2400" height="3000" ');
    const svgBlob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 2400; canvas.height = 3000;
        canvas.getContext('2d').drawImage(img, 0, 0, 2400, 3000);
        canvas.toBlob(blob => {
          if (!blob) return toast('Could not export PNG on this browser.');
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `german-speedrun-${print.id}.png`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 500);
        }, 'image/png');
      } catch {
        toast('The PNG did not work. Try Download SVG.');
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); toast('The PNG did not work. Try Download SVG.'); };
    img.src = url;
  };
}

/* ================= Smart Scheduling & SRS ================= */
const HOUR = 36e5;
const pst = id => S.p[id] ||= { n: 0, ok: 0, h: '', c: 0, t: 0, box: 0, due: 0 };
const ones = h => [...h].filter(x => x === '1').length;
const strength = id => { const s = S.p[id]; if (!s?.c) return 0; const good = ones(s.h) / Math.max(1, s.h.length); return s.ok >= 35 && good >= .9 ? 3 : s.ok >= 15 && good >= .8 ? 2 : 1; };
const duePatterns = () => { const now = NOW(); return Object.keys(S.p).filter(id => S.p[id].c && (S.p[id].due || 0) <= now); };
const dueWords = () => { const now = NOW(); return WORDS.filter(w => S.w[w.id] && S.w[w.id][1] <= now); };
const dueCount = () => duePatterns().length + dueWords().length + dueSents(S).length;
const leechWords = () => WORDS.filter(w => { const ws = S.w[w.id]; return ws && (ws[3] || 0) >= 2 && ws[0] < 3; }).sort((a, b) => (S.w[b.id][3] || 0) - (S.w[a.id][3] || 0));
const weakPatterns = () => Object.keys(S.p).filter(id => S.p[id].n >= 4 && ones(S.p[id].h) / Math.max(1, S.p[id].h.length) < .82);
const frontier = () => frontierInfo(S).id;

const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
const canSpeechRec = !!SpeechRec;
let muteAudioSession = false, muteSpeakSession = false, activeRec = null;
const canListenNow = () => canHear() && !muteAudioSession;
const canSpeakNow = () => canSpeechRec && S.set.speak && !muteSpeakSession;

let step = 0, drained = 0, queue = [], recent = [], panels = [], blitzMissQueue = [];
const opt = () => ({ type: S.set.typeMode !== 'off', typeMore: S.set.typeMode === 'more', audio: canListenNow(), speak: canSpeakNow() });
const newWordsToday = () => S.newDays[dayKey()] || 0;
const newWordsGoal = () => S.set.newWords || newWordPace(S, dueCount());
const newWordsNeed = () => Math.max(0, newWordsGoal() - newWordsToday());

/* Stories written for you by the AI live on this device only. They are found by id like the others. */
const AI_KEY = 'german-speedrun-stories';
let aiStories = []; try { const l = JSON.parse(localStorage.getItem(AI_KEY) || '[]'); if (Array.isArray(l)) aiStories = l.filter(isStory).slice(0, 8); } catch { }
const storyById = id => STORIES.find(s => s.id === id) || aiStories.find(s => s.id === id) || null;
/* Unread first, the one you know the most words of. Then one written for you, if there is one, then an old one again. */
const pickDailyStoryId = (not = []) => {
  const s = nextStory(S, not, NOW()), mine = aiStories.find(x => !S.stories[x.id]?.done && !not.includes(x.id));
  return (s && !S.stories[s.id]?.done ? s : mine || s)?.id || '';
};
/* The run of today. Whether you are in the middle of it is not saved: a sync would undo "Pause". */
let openRun = '', lastAnswer = 0, newCards = 0;
const runId = dr => `${dr.day}:${dr.run || 0}`, isOpenRun = dr => !!dr && openRun === runId(dr);
const makeRun = (more = {}) => S.daily = newRun(S, { day: dayKey(), now: NOW(), due: dueCount(), story: pickDailyStoryId, ...more });
/* Nothing answered yet: such a run can still be planned again, with what is waiting now */
const untouched = dr => !dr.run && !dr.n && !dr.talk && dr.stage !== 'done' && dayParts(dr).every(s => !partOf(dr, s).done);
function ensureDailyRun() {
  const dr = S.daily;
  if (dr && (dr.day === dayKey() || isOpenRun(dr) && dr.stage !== 'done' && NOW() - lastAnswer < HOUR)) { // past midnight the run you are in is finished first
    if (dr.kind !== 'chat' && dr.readTarget && !storyById(dr.storyId)) dr.storyId = pickDailyStoryId(dr.read);
    return dr;
  }
  return makeRun();
}
const todaysRun = () => S.mode === 'daily' && !S.focus ? ensureDailyRun() : null;
function openDay(dr) { openRun = runId(dr); lastAnswer = NOW(); queue = []; panels = []; drained = newCards = 0; talk = null; save(); next(); }
/* One more run today. It has a higher number, so another device cannot put the first one back. */
const anotherRun = (more = {}) => { const dr = ensureDailyRun(); openDay(makeRun({ run: (dr.run || 0) + 1, carry: dr, ...more })); };
function pauseDay() { openRun = ''; talk = null; stopStoryAudio(); next(); }
const setRunning = on => $('v-play').classList.toggle('running', on);
/* A new day begins with the daily run, wherever you were last night. What you pick yourself stays for the day. */
let pickedOn = '', drawnOn = '';
const picked = () => { pickedOn = dayKey(); };
function newMorning() {
  if (pickedOn === dayKey() || S.days[dayKey()] || !S.set.onboarded || S.mode === 'daily' && !S.focus) return;
  S.mode = 'daily'; S.focus = '';
}
/* Back at a page that was left open over night: yesterday's last page must not stand there all morning */
addEventListener('visibilitychange', () => {
  if (document.hidden || viewNow !== 'play' || !drawnOn || drawnOn === dayKey() || isOpenRun(S.daily) && NOW() - lastAnswer < HOUR) return;
  openRun = ''; panels = []; queue = []; newMorning(); next();
});
function isSavedSrc(src) {
  if (!src) return false;
  return src.t === 'p' ? S.saved.p.includes(src.id) : S.saved.w.includes(src.id);
}
function updateBookmarkBtn(c) {
  const b = $('bm-btn'); if (!b) return;
  if (!c?.src || c.src.t === 's') { b.hidden = true; return; }
  const on = isSavedSrc(c.src);
  b.hidden = false;
  b.setAttribute('aria-pressed', String(on));
  b.querySelector('span').textContent = on ? 'Saved' : 'Save';
  b.title = on ? 'Remove bookmark (B)' : 'Bookmark this card (B)';
}
function toggleBookmark(src) {
  if (!src || src.t === 's') return false;
  const arr = src.t === 'p' ? S.saved.p : S.saved.w;
  const i = arr.indexOf(src.id);
  const added = i < 0;
  if (added) arr.push(src.id); else arr.splice(i, 1);
  save();
  toast(added ? 'Saved to bookmarks' : 'Removed from bookmarks');
  if (cur?.card?.src?.t === src.t && cur.card.src.id === src.id) updateBookmarkBtn(cur.card);
  drawModeBar();
  return added;
}
function recordOutcome(card, ok, choseText = '') {
  if (!card?.src || card.src.t === 's') return;
  const pat = card.src.t === 'p';
  if (pat && !PAT[card.src.id]) return;
  const tag = pat ? (PAT[card.src.id].tag || 'vocab') : (card.mode === 'art' ? 'gender' : card.mode === 'pl' ? 'plural' : 'vocab');
  S.conf[tag] ||= { n: 0, miss: 0, r: '' };
  S.conf[tag].n++;
  if (!ok) S.conf[tag].miss++;
  S.conf[tag].r = ((S.conf[tag].r || '') + (ok ? '1' : '0')).slice(-16);
  const idx = pat ? itemNo(card.key) : null;
  const missKey = !pat ? 'w:' + card.src.id : PAT[card.src.id].gen ? 'p:' + card.src.id : idx != null ? 'i:' + card.src.id + ':' + idx : 'p:' + card.src.id;
  if (!ok) {
    const prev = S.misses[missKey];
    const label = bare(pat ? (card.full || PAT[card.src.id].title) : (WORD[card.src.id] ? withArt(WORD[card.src.id]) : card.full || '')).slice(0, 48);
    S.misses[missKey] = { m: (prev?.m || 0) + 1, ok: 0, at: NOW(), tag, label };
    const pair = detectConfusion(card, choseText);
    if (pair) S.pairs[pair] = (S.pairs[pair] || 0) + 1;
    const mk = Object.entries(S.misses);
    if (mk.length > 60) {
      mk.sort((a, b) => (b[1].m * 10 + b[1].at / 1e12) - (a[1].m * 10 + a[1].at / 1e12));
      S.misses = Object.fromEntries(mk.slice(0, 60));
    }
    const pk = Object.entries(S.pairs);
    if (pk.length > 24) {
      pk.sort((a, b) => b[1] - a[1]);
      S.pairs = Object.fromEntries(pk.slice(0, 24));
    }
  } else if (S.misses[missKey]) {
    const entry = S.misses[missKey];
    entry.ok = (entry.ok || 0) + 1;
    if (entry.ok >= 2) {
      entry.m = Math.max(0, entry.m - 1);
      entry.ok = 0;
      if (entry.m <= 0) delete S.misses[missKey];
    }
  }
}
/* Words on a card that nobody has shown you yet, with their meaning. Where the German is printed they stand as they do there.
   Where you have to say it yourself you get the plain word, and its form stays your job. Never a word that would give the answer away. */
function freshOn(c) {
  if (c.fresh || c.blind || c.quiz || c.mode === 'dict') return c.fresh || [];
  const id = c.src.id, want = [].concat(c.a)[0], told = (line, skip = '') => newIn(S, bare(line || '').replace(/_+/g, ' '), { skip: bare(skip) }), plain = l => l.map(x => ({ ...x, de: x.base }));
  if (c.src.t === 'w') return c.mode === 'meet' ? told(c.q, (c.marked?.match(/\*(.+?)\*/g) || []).join(' ')) : c.mode === 'sbuild' ? plain(told(c.say)) : [];
  if (c.src.t === 's') {
    if (/[co]/.test(id[0]) || c.how === 'cue') return [];
    if (c.how === 'echo') return told(c.full);
    if (id[0] === 'a') return c.kind === 'pick' ? told(c.line.de) : plain(told(`${c.line.de} ${want}`));
    return c.kind === 'pick' || id[0] === 'e' ? told(c.hear ? c.say : c.q) : plain(told(c.say, c.from?.de));
  }
  if (c.hear || isShift(PAT[id]) || /-(en|no)$/.test(c.dir || '')) return [];
  return c.kind === 'build' || /^en-/.test(c.dir || '') ? want.split(' ').length > 2 ? plain(told(c.say)) : [] : told(c.q);
}
function pcard(id, allowTypeOverride = null) {
  const p = PAT[id], s = pst(id), tm = S.set.typeMode, early = s.n < 2 && !s.c;
  if (!p.gen && early) { const c = patternCard(p, s.n % p.items.length, false, false); return { ...c, clues: clues(p, c, S) }; }
  const canType = allowTypeOverride ?? (tm === 'off' || early ? false : Math.random() < (tm === 'more' ? (s.c ? .95 : .85) : (s.c ? .88 : .7)));
  const allowAudio = canListenNow() && (s.c || (p.world === 'num' && s.n >= 2));
  const allowSpeak = canSpeakNow() && s.c;
  const hideGender = strength(id) >= 2, easy = !storyReady(S);
  let c, low = Infinity;
  for (let i = 0; i < 12 && low > 0; i++) { // one you have not just had, and while your words are few the one with the fewest you have never met
    const x = patternCard(p, -1, canType, allowAudio, { hideGender, allowSpeak, spare: !!s.c }), n = (recent.includes(x.key) ? 50 : 0) + (easy ? freshOn(x).length : 0);
    if (n < low) { low = n; c = x; }
  }
  return early ? { ...c, clues: clues(p, c, S) } : c;
}
/* While you crack a pattern, now and then one it is easy to mix up with comes in between */
function crackCard(id) {
  const rivals = metRivals(S, id);
  return pcard(rivals.length && pst(id).n >= 3 && Math.random() < .25 ? any(rivals) : id);
}
const wordNow = (w, more = {}) => wordCard(w, S.w[w.id]?.[0] ?? 0, { ...opt(), ...more });
const isRecent = w => recent.includes('w:' + w.id);
const scard = (key, more = {}) => sentCard(S, key, { ...opt(), ...more });
const justHad = key => recent.some(k => k === key || k.startsWith(key + ':'));
function wcard(list = WORDS, forceMode = '', preferNew = false) {
  const now = NOW(), due = list.filter(w => S.w[w.id] && S.w[w.id][1] <= now && !isRecent(w)).sort((a, b) => S.w[a.id][1] - S.w[b.id][1]);
  const floorIdx = LEVEL_ORDER.indexOf(S.wordFloor || 'A1');
  const unseenAll = (list === WORDS ? COURSE : list).filter(w => !S.w[w.id] && !isRecent(w));
  const unseenFloor = list === WORDS && floorIdx > 0 ? unseenAll.filter(w => LEVEL_ORDER.indexOf(w.level) >= floorIdx) : unseenAll;
  const next = unseenFloor[0] || unseenAll[0];
  let w;
  if (preferNew && next) w = next;
  else if (due.length && (!next || newWordsNeed() <= 0 || Math.random() < .6)) w = any(due.slice(0, 6));
  else if (next) w = next;
  else { const here = new Set(list.map(x => x.id)); w = fadingWord(S, now, id => !here.has(id) || isRecent(WORD[id])) || any(list); }
  return wordNow(w, { forceMode });
}
/* Practice for one weak topic, from what you have already met */
function tagCard(tag) {
  if (Math.random() < .4) { const mc = pickWeightedMiss(([, v]) => v.tag === tag); if (mc) return mc; }
  const now = NOW(), met = f => WORDS.filter(w => f(w) && S.w[w.id] && S.w[w.id][1] > now && !isRecent(w));
  if (tag === 'gender' && Math.random() < .5) { const l = met(w => ART[w.g]); if (l.length > 3) return wordNow(any(l), { forceMode: 'art' }); }
  if (tag === 'plural' && Math.random() < .5) { const l = met(w => w.pl && w.pl !== '-'); if (l.length > 3) return wordNow(any(l), { forceMode: 'pl' }); }
  const l = PATTERNS.filter(p => p.tag === tag && S.p[p.id]?.n && !isShift(p));
  return l.length ? pcard(any(l).id) : null;
}
function makeMissCard(missKey) {
  if (missKey.startsWith('w:')) {
    const w = WORD[missKey.slice(2)];
    return w ? wordNow(w) : null;
  }
  if (missKey.startsWith('i:')) {
    const [, pid, idxStr] = missKey.split(':');
    const p = PAT[pid], idx = +idxStr;
    if (p && p.items[idx]) return patternCard(p, idx, false, canHear());
    return p ? pcard(pid) : null;
  }
  if (missKey.startsWith('p:')) {
    const pid = missKey.slice(2);
    return PAT[pid] ? pcard(pid) : null;
  }
  return null;
}
function pickWeightedMiss(filterFn = null) {
  let entries = Object.entries(S.misses).filter(([k, v]) => v && v.m > 0 && (!filterFn || filterFn([k, v])));
  if (!entries.length) return null;
  const fresh = entries.filter(([k]) => !recent.includes(k));
  if (fresh.length) entries = fresh;
  const total = entries.reduce((sum, [, v]) => sum + v.m, 0);
  let r = Math.random() * total;
  const picked = entries.find(([, v]) => (r -= v.m) <= 0) || entries[0];
  return makeMissCard(picked[0]);
}
function pick() {
  const i = queue.findIndex(q => q.at <= step); if (i >= 0) return queue.splice(i, 1)[0].make();
  if (S.focus === 'blitz-miss') {
    const nextMiss = blitzMissQueue.shift();
    if (nextMiss) return nextMiss;
    S.focus = ''; save(); toast('Blitz misses reviewed! Back to Mix.');
  }
  if (S.focus === 'saved') {
    const sp = S.saved.p.filter(id => PAT[id]), sw = S.saved.w.filter(id => WORD[id]);
    if (sp.length && (!sw.length || Math.random() < .5)) return pcard(any(sp));
    if (sw.length) return wordNow(WORD[any(sw)]);
    S.focus = ''; save(); toast('Nothing saved is left, so back to Mix.');
  }
  if (S.focus === 'traps') {
    if (Math.random() < .7) { const mc = pickWeightedMiss(); if (mc) return mc; }
    const wp = weakPatterns();
    if (wp.length) return pcard(any(wp));
    const lw = leechWords();
    if (lw.length) return wcard(lw);
    const worst = Object.entries(S.conf).filter(([, v]) => v.n >= 3).sort((a, b) => b[1].miss / b[1].n - a[1].miss / a[1].n)[0]?.[0];
    if (worst) {
      const tp = PATTERNS.filter(p => p.tag === worst);
      if (tp.length) return pcard(any(tp).id);
    }
    S.focus = ''; save(); toast('No trouble spots yet, so back to Mix.');
  }
  if (S.focus.startsWith('tag:')) {
    const tag = S.focus.slice(4);
    if (Math.random() < .5) { const mc = pickWeightedMiss(([, v]) => v.tag === tag); if (mc) return mc; }
    if (tag === 'gender' && Math.random() < .45) return wcard(WORDS.filter(w => ART[w.g]), 'art');
    if (tag === 'plural' && Math.random() < .45) return wcard(WORDS.filter(w => w.pl && w.pl !== '-'), 'pl');
    if (tag === 'vocab' && Math.random() < .5) return wcard();
    const tp = PATTERNS.filter(p => p.tag === tag);
    if (tp.length) return pcard(any(tp).id);
  }
  if (S.focus.startsWith('lock:')) { const c = examCard(); if (c) return c; S.focus = ''; }
  if (S.focus.startsWith('c:')) return placeCard();
  if (S.focus === 'casual') return wcard(CASUAL);
  if (S.focus.startsWith('cg:')) return wcard(groupWords(S.focus.slice(3)));
  if (S.focus === 'due-words') { const dw = dueWords(); return wcard(dw.length ? dw : WORDS); }
  if (S.focus === 'gender-words') return wcard(WORDS.filter(w => ART[w.g]), 'art');
  if (S.focus === 'leech-words') { const lw = leechWords(); return wcard(lw.length ? lw : WORDS); }
  if (S.focus[0] === 'p') return pcard(S.focus.slice(2));
  if (S.focus[0] === 't') return wcard(THEMES[S.focus.slice(2)].words);
  if (S.focus[0] === 'w') { const l = PATTERNS.filter(p => p.world === S.focus.slice(2)); if (l.length) return pcard(any(l).id); }

  let stage = 'mix';
  if (S.mode === 'daily') {
    const dr = ensureDailyRun();
    if (dr.stage === 'review' && (dr.reviewDone >= dr.reviewTarget || !dueCount())) { dr.stage = 'new'; save(); }
    // Quietly inject 1–2 blind Cold Transfer probes during Daily Review
    const coldGoal = dr.reviewTarget >= 8 ? 2 : 1;
    if (dr.stage === 'review' && (dr.coldDone || 0) < coldGoal && dr.reviewDone >= ((dr.coldDone || 0) === 0 ? 2 : 6) && coldEligibility(S).ready) {
      const cp = pickSilentDailyProbe(S, recent, NOW());
      if (cp) return cp;
    }
    stage = dr.stage === 'review' || dr.stage === 'talk' ? dr.stage : 'new';
  }
  if (S.mode === 'review') {
    if (dueCount()) stage = 'review';
    else { S.mode = 'mix'; save(); toast('All due items cleared! Back to Mix.'); }
  }
  if (S.mode === 'weak') {
    if (Math.random() < .6) { const mc = pickWeightedMiss(); if (mc) return mc; }
    const wp = weakPatterns();
    if (wp.length) return pcard(any(wp));
    const lw = leechWords();
    if (lw.length) return wcard(lw);
    const mc = pickWeightedMiss(); if (mc) return mc;
    S.mode = 'mix'; save(); toast('No weak spots left! Back to Mix.');
  }
  if (S.mode === 'new') stage = 'new';
  if (S.mode === 'talk') stage = 'talk';
  return pickNext(stage);
}
/* One place of the city map: its words by the usual picker, and its grammar one card in three */
function placeCard() {
  const { words, pats } = cityFocus(S.focus), now = NOW();
  if (!pats.length || words.length && Math.random() > 1 / 3) return wcard(words);
  const raw = pats.filter(p => !S.p[p.id]?.c), due = pats.filter(p => S.p[p.id]?.c && (S.p[p.id].due || 0) <= now);
  return pcard((raw.length && (!due.length || Math.random() < .6) ? any(raw.slice(0, 2)) : any(due.length ? due : pats)).id);
}
/* The test that opens a lock: what is still missing, asked without help, and nothing is asked twice */
const EXAM = { n: 12, ok: 10 };
function startExam(id) {
  const pool = cityTest(S, CITY.by[id] || CITY.areas[id]); if (!pool.words.length && !pool.pats.length) return;
  cityExam = { id, n: 0, ok: 0, left: shuffle([...shuffle([...pool.words]).slice(0, EXAM.n).map(w => ['w', w.id]), ...pool.pats.flatMap(p => [['p', p.id], ['p', p.id], ['p', p.id]])]).slice(0, EXAM.n) };
  while (cityExam.left.length < EXAM.n) cityExam.left.push(any(cityExam.left));
  S.city.test[id] = dayKey(); S.focus = 'lock:' + id; queue = []; save(); playNow();
}
function examCard() {
  queue = []; const x = cityExam?.left[cityExam.n]; if (!x) return null;
  return x[0] === 'w' ? wordNow(WORD[x[1]], { forceMode: any(['de', 'en']) }) : patternCard(PAT[x[1]], -1, false);
}
function examPanel() {
  const { id, ok } = cityExam, x = CITY.by[id] || CITY.areas[id], won = ok >= EXAM.ok; cityExam = null; S.focus = ''; queue = [];
  if (won) { S.city.open[id] = 1; sfx.win(); }
  save(); $('pname').textContent = x.name || x.de; $('pnote').textContent = '';
  panel(`<h2>${won ? 'It is open' : 'Not yet'}</h2><p>${ok} of ${EXAM.n} right. ${won ? 'The way is free now, and it stays free.' : `${EXAM.ok} open the lock. You can try again tomorrow, or practise what is missing.`}</p>`);
  cur.next = toCity; const go = $('card').querySelector('.go'); go.textContent = 'Back to the city'; go.onclick = toCity;
}
/* Every twelfth card at a place: what is new there, and the way back to the map */
let placeCards = 0;
const toCity = () => { S.focus = ''; placeCards = 0; queue = []; save(); location.hash = 'city'; };
function placePanel() {
  const f = cityFocus(S.focus); if (!f) return next();
  const before = S.city.up[f.place.id] || 0; cityKeep(S); save();
  const grew = (S.city.up[f.place.id] || 0) > before, lv = cityLevel(S, f.place);
  $('pname').textContent = f.place.de; $('pnote').textContent = f.place.en;
  panel(`<div class="win-place" id="win-place"></div><h2 lang="de">${esc(f.place.de)}</h2><p>${grew ? 'Something new was built here. ' : ''}${lv ? `${lv} is ${Math.round(100 * Math.min(1, cityShare(S, f.place, lv)))}% there.` : ''}</p><button class="btn alt" id="pl-city" type="button">Back to the city</button>`);
  $('card').querySelector('.go').textContent = `${PLACE_ROUND} more`; $('pl-city').onclick = toCity; cityPicture($('win-place'), f.place.id);
}
const PLACE_ROUND = 12;
/* What to ask next is decided by courseNext() in js/course.js. This turns the answer into a card. */
function pickNext(stage) {
  const daily = S.mode === 'daily' && !S.focus, want = more => courseNext(S, { stage, now: NOW(), recent, newLeft: S.mode === 'new' ? 9 : newWordsNeed(), room: daily && S.daily.talkTarget ? S.daily.talkTarget - S.daily.talkDone : 99, moreNew: S.mode === 'new', ...more });
  const card = x => x.t === 's' ? scard(x.key) : x.t === 'tag' ? tagCard(x.tag) : x.t === 'p' ? x.clue ? crackCard(x.id) : pcard(x.id) : wordNow(x.w, { exIdx: x.exIdx });
  const x = want(), c = card(x); if (c && !(x.t === 'tag' && recent.includes(c.key))) return c;
  return card(want({ weak: false })) || wcard(WORDS, '', true);
}

/* ================= One card on screen (shared by Play & Blitz) ================= */
let cur = null;
const G = { der: 'r', die: 'e', das: 's' };
const chipped = s => hl(s).replace(/^(der|die|das)(?= )/, m => `<i class="chip ${G[m]}">${m}</i>`);
const ttl = s => hl(s).replace(/(^|[\s(])(-\S+)/g, '$1<span class="nb">$2</span>');
const solved = c => c.src.t === 's' ? hl(c.full) : c.g === 'p' ? hl(c.full).replace(/^die/, '<i class="chip p">die</i>') : c.src.t === 'w' || c.full.match(/^(der|die|das) \S+(,|$)/) ? chipped(c.full) : hl(c.full);

const buildHint = p => {
  if (!p) return 'Tap the tiles in German order.';
  if (['w1', 'w2', 'v5', 'v11'].includes(p.id)) return 'First slot, verb second, rest in the middle, final verb at the end.';
  if (p.id === 'w3') return 'Watch where the verb lands after the connector.';
  if (p.id === 'w4') return 'The first part ends at the comma. Look at what stands right behind it.';
  if (p.id === 'w5') return 'Question word (or verb) goes first.';
  if (p.id === 'w6') return 'Order: when, how, where.';
  return 'Tap the tiles in German order.';
};
function stopSpeechRec() {
  if (activeRec) { try { activeRec.abort(); } catch { } activeRec = null; }
}
const MIC_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>';

/* Which way a card goes. The German side is always the filled block, so it sits left when you read and right when you produce. */
let lastDir = '';
function dirTag(dir) {
  const turned = !!lastDir && !!dir && dir !== lastDir; if (dir) lastDir = dir;
  if (!dir) return '';
  const [a, b] = dir.split('-'), side = k => k === 'de' ? '<b>German</b>' : `<span>${k === 'en' ? 'English' : '123'}</span>`;
  return `<span class="dir${turned ? ' turned' : ''}">${side(a)}<i role="img" aria-label="to">→</i>${side(b)}</span>`;
}

/* The German sentences under an answer explain themselves: tap a word and it says what it means there, and what it is made of */
const litParts = w => { const l = literalOf(w); return l?.parts ? l : null; };
function tapWords(back, card) {
  const same = el => { const c = el.cloneNode(true); c.querySelectorAll('s').forEach(x => x.remove()); return cleanText(c.textContent) === cleanText(card.say || ''); };
  const lines = [...(card.lit && !card.lit.parts ? [] : [...back.querySelectorAll('.sol,.note')].filter(same).slice(0, 1)), ...back.querySelectorAll('.back-ex [lang=de]')].filter(el => lineWords(el.textContent).length > 2 && !/[=:]/.test(el.textContent) && (card.src.t !== 'p' || /[.!?…]$/.test(el.textContent.trim())));
  for (const el of lines) {
    el.classList.add('taps');
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), texts = []; while (walk.nextNode()) if (!walk.currentNode.parentElement.closest('s')) texts.push(walk.currentNode);
    for (const t of texts) { const span = document.createElement('span'); span.innerHTML = esc(t.data).replace(/&#\d+;|[A-Za-zÀ-ÖØ-öø-ÿ]+/g, m => m[0] === '&' ? m : `<span class="sw">${m}</span>`); t.replaceWith(...span.childNodes); }
  }
  if (lines.length) lines.at(-1).closest('p').insertAdjacentHTML('afterend', '<p class="told">Tap a word to see what it means.</p>');
  return lines.length > 0;
}
function tellWord(back, sw) {
  const el = sw.closest('.taps'), sws = [...el.querySelectorAll('.sw')], c = el.cloneNode(true); c.querySelectorAll('s').forEach(x => x.remove());
  const raw = sw.textContent, hit = meaningIn(raw, c.textContent, sws.indexOf(sw)), l = hit && litParts(hit.word);
  back.querySelectorAll('.sw.on').forEach(x => x.classList.remove('on')); sw.classList.add('on');
  back.querySelector('.told').innerHTML = hit ? `<b lang="de">${esc(hit.base)}</b> ${esc(hit.en)}${l ? ` ${litHtml(l)}` : ''}` : `<b lang="de">${esc(raw)}</b>`;
  speak(raw, true);
}

const justDone = c => performance.now() - (c.doneAt || 0) < 350; // the second tap of a double press answers nothing
const TOUCH = matchMedia('(pointer:coarse)');
addEventListener('visibilitychange', () => { if (cur) cur.away = true; }); // a card you left open tells nothing about your speed
/* A small phone: when a card needs more than one page, the picture gives it its room, and comes back with the next card */
const freshCard = () => { $('v-play').classList.remove('tight'); Pager.first($('card-shell')); };
$('card-shell').addEventListener('page', e => { if (e.detail.n > 1 && cur?.card && !cur.done && viewNow === 'play') $('v-play').classList.add('tight'); });
function show(root, card, done, quick) {
  if (root.id === 'card') freshCard();
  clearTimeout(cur?.timer);
  stopSpeechRec();
  stopStoryAudio();
  const typing = card.kind === 'type', build = card.kind === 'build', fix = card.kind === 'fix', speaking = card.kind === 'speak', art = isArt(card), len = card.q.length;
  const q = (card.marked ? hl(card.marked) : esc(card.q)).replace(/___?/g, '<span class="gap">&nbsp;</span>');
  const patObj = card.src.t === 'p' ? PAT[card.src.id] : null;
  const isDePrompt = card.deq !== undefined ? card.deq && !card.hear : !card.hear && !build && !fix && !/[_]/.test(card.q) && !['Say it in German', 'Type it in German', 'Official 24-hour time'].includes(card.ask) && !/^\d/.test(card.q) && !/[a-z] (the|to|it)\b/.test(card.q);
  const dir = card.dir || '', enPrompt = card.quiz ? !card.deq : /^(en|no)-/.test(dir), enAnswers = card.quiz ? !card.say : /-(en|no)$/.test(dir);
  const qTag = `<h2 class="q ${enPrompt ? 'en ' : ''}${fix ? 'fix-wrong' : len > 28 ? 'l' : len > 13 ? 'm' : ''}" ${enPrompt || fix || (speaking && card.ask === 'Say it in German') || /[a-z] (the|to|it)\b/.test(card.q) ? '' : 'lang="de"'}>${q}</h2>`;
  const ctxHtml = card.contextDe ? `<p class="ctx-sent" lang="de">${hl(card.contextDe)}</p>` : '';
  const hearHtml = `<div class="hear-wrap"><button class="hear" type="button"><svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="9" fill="var(--sun)"/><path d="M24 17v30l25-15z" fill="var(--night)"/></svg>Play it again</button><button class="plain hear-slow" type="button">Slow <kbd>S</kbd></button></div>`;
  const dlgHearHtml = `<div class="hear-wrap dlg-hear"><button class="plain hear" type="button">${VOL_ICON_ON}<span>${card.lead ? 'Hear both lines' : card.how === 'echo' ? 'Hear your line' : `Hear ${esc(card.who || 'again')}`}</span> <kbd>R</kbd></button><button class="plain hear-slow" type="button">Slow <kbd>S</kbd></button>${card.log?.some(l => l.now && !l.me) ? '<button class="plain dlg-en" type="button" aria-pressed="false">Show English</button>' : ''}</div>`;
  const cueLabel = card.how === 'echo'
    ? (speaking ? 'Your line — listen, then repeat aloud' : typing ? 'Your line — type what you hear' : build ? 'Your line — build what you hear' : 'Your line — pick what you hear')
    : (speaking ? 'Your reply — say this in German' : typing ? 'Your reply — type this in German' : build ? 'Your reply — build this in German' : 'Your reply — pick the German');
  const dlgCueHtml = `<div class="dlg-cue"><small>${cueLabel}</small>${qTag}${card.sub ? `<p class="sub">${card.sub}</p>` : ''}</div>`;
  const speakHtml = `<div class="speak-box"><button type="button" class="mic-btn" id="mic-btn">${MIC_ICON}<span>Tap to speak</span></button><p class="speak-live" id="speak-live" aria-live="polite"></p><div class="row speak-acts">${card.ask === 'Read it aloud' ? '<button class="plain" type="button" id="sp-hear">Hear example</button>' : ''}<button class="plain" type="button" id="sp-type">Type instead</button><button class="plain" type="button" id="sp-mute">Can’t speak now</button><button class="plain" type="button" id="sp-show">Show me</button></div></div>`;
  const cluesHtml = card.clues?.length ? `<div class="clues"><b>${esc(card.cluesHead || 'Find the rule in these')}</b>${card.clues.map(x => `<span>${hl(x)}</span>`).join('')}</div>` : '';
  const logHtml = card.log?.length ? `<div class="dlg-log">${card.log.map(l => `<button type="button" class="bub${l.me ? ' me' : ''}${l.now ? ' now' : ''}${l.now && card.hear && !l.me ? ' veil' : ''}" data-de="${esc(l.de)}"${l.me ? ' data-me="1"' : ''}><small>${l.me ? 'You' : esc(card.who || '')}</small><b lang="de">${esc(l.de)}</b>${l.now ? `<span class="bub-en" hidden>${esc(l.en)}</span>` : `<span>${esc(l.en)}</span>`}</button>`).join('')}</div>${card.hear && card.log.some(l => l.now && !l.me) ? `<small class="dlg-hint">Listen first — tap ${esc(card.who || 'their')}’s bubble to read it.</small>` : ''}` : '';
  const fromHtml = (card.scene && card.dlg ? `<p class="sub scene">${esc(card.scene)}</p>` : '') + logHtml + (card.from ? `<p class="from"><b lang="de">${esc(card.from.de)}</b><span>${esc(card.from.en)}</span></p>` : '');
  if (card.src.t === 'p' && !card.lit) { card.lit = LIT_ITEM[bare(card.say || '')] || null; card.guess = !!card.lit && dir === 'de-en' && !quick && !card.blind; }
  const guessHtml = card.guess ? `<div class="guess">${litHtml(card.lit)}</div>` : '';
  const freshHtml = card.fresh?.length && !quick ? `<p class="fresh"><small>New here</small>${card.fresh.map(x => `<span><b lang="de">${esc(x.de)}</b> ${esc(x.en)}</span>`).join('')}</p>` : '';
  const wide = card.opts?.some(o => o.length > 30) || card.src.t === 's' && card.opts?.length === 3;
  root.innerHTML = cluesHtml + `<p class="ask"><span>${esc(card.ask || 'Pick one')}${card.nudge ? ' ' + esc(card.nudge) : ''}</span>${dirTag(dir)}</p>` +
    fromHtml + (card.dlg ? (card.hear ? dlgHearHtml : '') + dlgCueHtml : card.hear ? hearHtml + (card.showQ ? qTag : '') : isDePrompt ? `<div class="q-row">${qTag}<button type="button" class="q-say" title="Hear pronunciation (R)" aria-label="Hear pronunciation">${VOL_ICON_ON}</button></div>` : qTag) +
    ctxHtml + guessHtml +
    (card.dlg || (build || card.hear) && !(card.src.t === 's' && card.sub) ? '' : `<p class="sub">${card.sub || (card.en && card.src.t === 'p' && !fix ? esc(card.en) : '')}${card.sub && card.en && dir !== 'de-en' && card.sub.includes('chip') && card.kind !== 'show' ? ' &nbsp; ' + esc(card.en) : ''}</p>`) + freshHtml +
    (card.kind === 'show' ? '' : build ? `<p class="slots-hint${patObj ? '' : card.spare ? ' plainly' : ' plainly bare'}"><span>${esc(buildHint(patObj))} </span>${card.spare ? 'One tile is left over.' : ''}</p><div class="line"></div><div class="tiles"></div><div class="row"><button class="plain" type="button" id="b-undo">Undo</button><button class="plain" type="button" id="b-show">Show me</button></div>` :
      speaking ? speakHtml :
      typing ? `<form class="typed${card.a[0].length > 24 ? ' long' : ''}"><input id="answer" aria-label="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" lang="de"${/^(en|no)-de$/.test(dir) ? ' placeholder="in German"' : ''}><button class="btn" type="submit">Check</button></form><div class="umls">${[...'äöüß'].map(x => `<button type="button" tabindex="-1">${x}</button>`).join('')}<span class="uml-note">ae, oe, ue and ss work too</span>${card.hear ? '<button class="plain" type="button" id="t-nolisten">Can’t listen now</button>' : ''}<button class="plain" type="button" id="t-show">Show me</button></div>${card.needArt ? '<div class="need-art" hidden><span>Right word. Which article?</span><button type="button" class="r">der</button><button type="button" class="e">die</button><button type="button" class="s">das</button></div>' : ''}` :
        `<div class="opts ${art ? 'three' : fix || wide ? 'one' : ''} ${enAnswers || art ? '' : 'de'}">${card.opts.map((o, i) => `<button type="button" class="opt ${art ? G[o] : ''}" data-i="${i}"${enAnswers ? '' : ' lang="de"'}><small>${i + 1}</small>${esc(o)}</button>`).join('')}</div>`) +
    `<div class="back" aria-live="polite"></div>`;
  root.classList.remove('enter'); void root.offsetWidth; root.classList.add('enter');
  const me = cur = { root, card, done: false, ok: false, timer: 0, paused: false, used: [], hinted: false, helped: false, away: document.hidden, t0: performance.now(), ms: 0, nudge: '', choseText: '', promptSay: isDePrompt ? bare(card.q) : '' };
  me.pauseTimer = () => {
    clearTimeout(me.timer); me.timer = 0; me.paused = true;
    const bar = root.querySelector('.back-timer');
    if (bar && !bar.hidden) {
      const fill = bar.querySelector('i');
      if (fill) { fill.style.transform = getComputedStyle(fill).transform; fill.style.transition = 'none'; }
      bar.classList.add('paused');
    }
  };
  me.startTimer = (ms, onDone) => {
    clearTimeout(me.timer); me.timer = 0; me.paused = false;
    if (!ms || ms <= 0) return;
    const back = root.querySelector('.back');
    const bar = back?.querySelector('.back-timer');
    if (bar) {
      bar.hidden = false; bar.classList.remove('paused');
      const fill = bar.querySelector('i');
      if (fill) {
        fill.style.transition = 'none';
        fill.style.transform = 'scaleX(1)';
        void fill.offsetWidth;
        fill.style.transition = `transform ${ms}ms linear`;
        fill.style.transform = 'scaleX(0)';
      }
    }
    const go = since => { if (cur !== me || me.paused) return; if (talking() && since < 40) me.timer = setTimeout(go, 500, since + 1); else onDone(); }; // the voice may finish first
    me.timer = setTimeout(go, ms, 0);
  };
  const qSay = root.querySelector('.q-say');
  if (qSay) qSay.onclick = () => speak(me.promptSay, true, 0.92);
  const finish = (ok, note = '', choseText = '') => {
    if (me.done) return; me.done = true; me.doneAt = performance.now(); me.ok = ok; me.choseText = choseText; me.ms = me.away ? 0 : performance.now() - me.t0; me.helped ||= me.hinted;
    stopSpeechRec();
    stopStoryAudio();
    const mb = root.querySelector('#mic-btn');
    if (mb) { mb.classList.remove('listening'); const sp = mb.querySelector('span'); if (sp) sp.textContent = ok ? 'Heard' : 'Tap to speak'; }
    const hold = me.hold = holds(card);
    root.querySelectorAll('.opt').forEach(b => {
      b.disabled = true;
      const v = card.opts[b.dataset.i];
      if (v === card.a) b.classList.add('yes');
      else if (+b.dataset.i === me.chose) b.classList.add('no');
      else b.classList.add('dim');
    });
    root.querySelectorAll('.tile,.need-art button,.umls button,.typed .btn,#b-undo,#b-show,#t-show,#t-nolisten,#mic-btn,#sp-type,#sp-mute,#sp-show').forEach(b => b.disabled = true);
    const inp = root.querySelector('input');
    if (inp) { inp.readOnly = true; inp.classList.add(ok ? 'is-ok' : 'is-no'); }
    const line = root.querySelector('.line');
    if (line) line.classList.add(ok ? 'is-ok' : 'is-no');

    const back = root.querySelector('.back');
    back.classList.add('on', card.kind === 'show' ? 'new' : ok ? 'yes' : 'no'); if (card.src.t === 's' || card.sent || card.lit) back.classList.add('wide');
    const rule = done(ok, me);
    const fix = choseText && !card.quiz && (!ok && !card.whyBy?.[choseText] || me.slip) ? diagnose(card, choseText) : { notes: [] }, fixed = fix.notes.length > 0; // what is wrong with this very answer
    if (fixed) note = '';
    const why = ok || card.quiz ? card.why || '' : card.whyBy?.[choseText] || (fixed && fix.sure ? fix.notes.length < 2 && card.why || '' : explainMiss(card, choseText, patObj));
    const subNote = note || (card.src.t === 'w' || /=/.test(card.full) ? (card.src.t === 'w' ? card.en : '') : card.en || '');
    const big = s => card.lower ? s[0].toUpperCase() + s.slice(1) : s;
    const answer = card.kind === 'build' ? big( card.a[0]) + card.end : (card.kind === 'type' || card.kind === 'speak') ? card.a[0] : card.a, missed = !ok && choseText;
    const marked = fix.marked && !/['’]/.test(answer) ? fix.marked.replace(/^(\*?)(.)/, (_, s, ch) => s + (card.lower ? ch.toUpperCase() : ch)) + (card.kind === 'build' ? card.end : '') : '';
    const sol = missed ? `<s>${esc(big(choseText))}</s> ${marked ? hl(marked) : esc(answer)}` : solved(card);
    const ex = card.example && card.mode !== 'cloze' && (!card.sent || ['meet', 'show'].includes(card.mode)) ? card.example : null;
    const exHtml = card.line ? `<p class="back-ex"><span lang="de">${esc(card.line.de)}</span> <span class="back-ex-en">${esc(card.line.en)}</span></p>` : ex ? `<p class="back-ex"><span lang="de">${hl(ex.marked)}</span> <span class="back-ex-en">${esc(ex.en)}${ex.fromStory ? ` · <em>${esc(ex.source)}</em>` : ''}</span></p>` : '';
    const twin = ok && choseText && ['type', 'build'].includes(card.kind) && sentToks(choseText).length > 2 && cleanText(choseText) !== cleanText(card.a[0]) && card.a.slice(1).some(x => cleanText(x) === cleanText(choseText));
    const first = ['meet', 'show'].includes(card.mode); // you have just met this word
    const showWhy = (!ok && (why || !fixed && rule)) || (ok && !!why && (hold || (card.note && !quick)));
    const w = me.words, named = l => l.slice(0, 4).map(id => `<b lang="de">${esc(WORD[id].de.replace(/\s*\.\.\./, ''))}</b>`).join(', '); // a sentence that went wrong: which of its words you had, and which come back
    const wordsHtml = !ok && w && !w.blank && (w.full.length || w.missed.length) ? `<p class="note">${w.full.length ? `You remembered ${named(w.full)}. ` : ''}${w.missed.length ? `Coming back soon: ${named(w.missed)}.` : ''}</p>` : '';
    back.innerHTML = `<div class="back-timer" hidden><i></i></div><div class="back-in"><p class="tag">${card.kind === 'show' ? 'A new word' : ok ? (me.quick ? 'Right, and quick' : 'Right') : me.shown ? 'Here it is' : 'Not quite'}${quick ? `${ok ? '' : '<span>−3 seconds</span>'}<span>The clock waits for you</span>` : ''}${ok && card.kind !== 'show' ? `<span>+${me.gained} XP</span>${me.ink > 0 ? `<span class="ink">${colourText(me.ink)}</span>` : ''}${w?.full.length ? `<span>${w.full.length} word${w.full.length > 1 ? 's' : ''} remembered</span>` : me.side && !quick ? `<span>${me.side} other word${me.side > 1 ? 's' : ''} refreshed</span>` : ''}` : ''}</p><p class="sol">${sol}</p>` +
      (fixed ? `<div class="fix">${fix.notes.map(n => `<p>${hl(n)}</p>`).join('')}</div>` : '') +
      (twin ? '<p class="note">Your order is just as right as this one.</p>' : '') +
      (missed && bare(card.full) !== answer && (!card.lit || card.lit.parts) ? `<p class="note">${solved(card)}</p>` : '') + (subNote && (subNote !== answer || first && ok) ? `<p class="note${hold || first && ok ? ' mean' : ''}">${esc(subNote)}</p>` : '') + wordsHtml +
      (card.lit && !(quick && ok) ? `<div class="lit-row">${litHtml(card.lit)}${card.lit.why ? `<p class="why">${esc(card.lit.why)}</p>` : ''}</div>` : '') +
      exHtml + (card.examples ? `<div class="exs">${card.examples.map(x => `<span>${hl(x)}</span>`).join('')}</div>` : '') +
      (showWhy ? `<p class="why">${hl(why || rule)}</p>` : '') + (ok && !quick && patObj && pst(patObj.id).c ? `<p class="rule-line">${esc(patObj.formula || patObj.title)}</p>` : '') +
      `</div><div class="back-btns"><button class="plain say" type="button" aria-label="Hear"><span class="only-wide">Hear <kbd>R</kbd></span><span class="only-phone">${VOL_ICON_ON}</span></button><button class="plain slow" type="button">Slow <kbd>S</kbd></button>${ex && !['meet', 'show'].includes(card.mode) ? '<button class="plain say-ex" type="button">Sentence</button>' : ''}${!ok && choseText && (card.src.t === 's' || card.sent || card.kind === 'build') && ['type', 'speak', 'build'].includes(card.kind) && (!card.hear || (card.dlg && card.how === 'cue')) && canCloud ? `<button class="plain mine-too" type="button">${fix.sure ? 'Is mine right too?' : 'Explain my mistake'}</button>` : ''}<button class="btn go" type="button">${card.kind === 'show' ? 'Got it' : 'Continue'}</button></div>`;

    const canTap = !quick && tapWords(back, card); if (app.matches) foldBack(back);
    back.onclick = e => {
      if (!e.target.closest('button,a') && me.timer) me.pauseTimer();
      const sw = canTap && e.target.closest('.sw'); if (sw) tellWord(back, sw);
    };
    const after = card.sayAfter || card.say;
    back.querySelector('.say').onclick = e => { e.stopPropagation(); me.pauseTimer(); speak(after, true, 0.95); };
    back.querySelector('.slow').onclick = e => { e.stopPropagation(); me.pauseTimer(); speak(after, true, 0.65); };
    const sayEx = back.querySelector('.say-ex');
    if (sayEx && ex) sayEx.onclick = e => { e.stopPropagation(); me.pauseTimer(); speak(ex.de, true, 0.92); };
    const mt = back.querySelector('.mine-too');
    if (mt) mt.onclick = async e => {
      e.stopPropagation(); mt.disabled = true; mt.textContent = 'Checking…';
      const { out, fail } = await askTutor({ job: 'same', en: card.en, want: card.a[0] + (card.end || ''), said: choseText });
      if (cur !== me) return;
      const p = document.createElement('p'); p.className = 'why'; p.textContent = fail || (out.right ? 'Yes, yours is right too. ' : 'Not this time. ') + out.why;
      back.firstElementChild.nextElementSibling.appendChild(p); mt.remove();
      if (out?.right) { back.classList.replace('no', 'yes'); back.querySelector('.tag').textContent = 'Right'; back.querySelector('.sol').textContent = choseText; root.querySelector('input')?.classList.replace('is-no', 'is-ok'); me.regrade?.(); }
    };
    const go = back.querySelector('.go'); if (go) go.onclick = () => me.next?.();
    if (ok && S.set.auto && card.kind !== 'show') me.startTimer(readTime(back), () => me.next?.());
  };
  me.choose = i => { if (me.done || !(i in card.opts)) return; me.chose = i; finish(card.opts[i] === card.a, '', card.opts[i]); };
  me.finish = finish;
  me.reveal = () => { me.shown = true; me.typed = typing ? root.querySelector('#answer').value.trim() : ''; finish(false, 'You will see this one again soon.'); }; // what you had typed so far still counts, see learnFrom()
  if (card.hear) {
    const as = cardVoice(card);
    const play = asked => card.lead ? playLines([[card.lead], [card.say]], .95, () => {}, i => i ? null : as) : speak(card.say, asked, card.rate || null, card.how === 'echo' ? null : as); // in a conversation: first them, then your line
    me.replay = slow => slow ? speak(card.say, true, 0.65, card.how === 'echo' ? null : as) : play(true);
    root.querySelector('.hear').onclick = () => play(true);
    const hs = root.querySelector('.hear-slow'); if (hs) hs.onclick = () => speak(card.say, true, 0.65, card.how === 'echo' ? null : as);
    setTimeout(() => cur === me && play(true), 120);
  }
  root.querySelectorAll('.dlg-log .bub').forEach(b => b.onclick = e => { e.stopPropagation(); if (b.classList.contains('veil')) { b.classList.remove('veil'); if (!root.querySelector('.dlg-log .bub.veil')) { const h = root.querySelector('.dlg-hint'); if (h) h.textContent = 'Tap any bubble to hear it again.'; } return; } speak(b.dataset.de, true, null, b.dataset.me ? null : cardVoice(card)); });
  const dlgEnBtn = root.querySelector('.dlg-en');
  if (dlgEnBtn) dlgEnBtn.onclick = e => {
    e.stopPropagation();
    const on = dlgEnBtn.getAttribute('aria-pressed') !== 'true';
    dlgEnBtn.setAttribute('aria-pressed', on);
    dlgEnBtn.textContent = on ? 'Hide English' : 'Show English';
    root.querySelectorAll('.dlg-log .bub.now .bub-en').forEach(x => { x.hidden = !on; });
    if (on) {
      root.querySelectorAll('.dlg-log .bub.veil').forEach(b => b.classList.remove('veil'));
      const h = root.querySelector('.dlg-hint'); if (h) h.textContent = 'Tap any bubble to hear it again.';
      const dl = root.querySelector('.dlg-log'); if (dl) dl.scrollTop = dl.scrollHeight;
    }
  };
  root.querySelectorAll('.opt').forEach(b => b.onclick = () => me.choose(+b.dataset.i));
  if (typing) {
    const inp = root.querySelector('input'), form = root.querySelector('form');
    form.onsubmit = e => {
      e.preventDefault(); if (me.done) { if (!justDone(me)) me.next(); return; } if (!inp.value.trim()) return;
      const needArt = root.querySelector('.need-art');
      if (articleMissing(inp.value, card) && card.a.some(a => judge(inp.value, [a.replace(/^(der|die|das) /, '')]) !== 'wrong')) { needArt.hidden = false; needArt.classList.remove('nudge'); void needArt.offsetWidth; needArt.classList.add('nudge'); inp.setSelectionRange(0, 0); return; }
      const j = judge(inp.value, card.a, card);
      if (j === 'typo') me.helped = me.slip = true;
      const nudge = typingNudge(inp.value, card.a, card);
      me.nudge = nudge;
      finish(j !== 'wrong' && j !== 'wrong-art', nudge, inp.value.trim());
    };
    root.querySelectorAll('.umls button').forEach(b => {
      if (b.id === 't-show' || b.id === 't-nolisten') return;
      b.onclick = () => { const p = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, p) + b.textContent + inp.value.slice(inp.selectionEnd ?? p); inp.focus(); inp.setSelectionRange(p + 1, p + 1); };
    });
    root.querySelectorAll('.need-art button').forEach(b => { b.onclick = () => { inp.value = b.textContent + ' ' + inp.value.trim(); form.requestSubmit(); }; });
    const ts = root.querySelector('#t-show'); if (ts) ts.onclick = me.reveal;
    const tnl = root.querySelector('#t-nolisten');
    if (tnl) tnl.onclick = () => { muteAudioSession = true; toast('Listening & dictation paused for this session'); me.next?.(); };
    inp.focus({ preventScroll: true });
  }
  if (speaking) {
    const micBtn = root.querySelector('#mic-btn'), live = root.querySelector('#speak-live');
    let listening = false;
    me.toggleMic = () => {
      if (me.done) return;
      if (listening) { stopSpeechRec(); listening = false; micBtn.classList.remove('listening'); micBtn.querySelector('span').textContent = 'Tap to speak'; return; }
      if (!SpeechRec) { toast('Speech recognition is not supported in this browser.'); return; }
      stopStoryAudio();
      const rec = activeRec = new SpeechRec();
      rec.lang = 'de-DE'; rec.interimResults = true; rec.maxAlternatives = 5; rec.continuous = false;
      listening = true;
      micBtn.classList.add('listening');
      micBtn.querySelector('span').textContent = 'Listening…';
      live.textContent = '';
      let gotFinal = false;
      rec.onresult = ev => {
        const res = ev.results[ev.results.length - 1];
        const alts = [...res].map(x => x.transcript.trim()).filter(Boolean);
        if (alts[0]) live.textContent = `“${alts[0]}”`;
        if (res.isFinal) {
          gotFinal = true;
          const judged = judgeSpeech(alts, card.a, card);
          finish(judged.ok, judged.ok ? `Heard: “${judged.best}”` : '', judged.best);
        }
      };
      rec.onerror = ev => {
        listening = false; activeRec = null;
        micBtn.classList.remove('listening');
        micBtn.querySelector('span').textContent = 'Tap to speak';
        if (ev.error === 'not-allowed') { live.textContent = 'Microphone blocked. Tap “Type instead” or allow mic access.'; }
        else if (ev.error !== 'aborted') { live.textContent = 'I didn’t catch that. Tap the mic to try again.'; }
      };
      rec.onend = () => {
        listening = false; if (activeRec === rec) activeRec = null;
        micBtn.classList.remove('listening');
        if (!me.done) {
          micBtn.querySelector('span').textContent = 'Tap to speak';
          if (!gotFinal && live.textContent) {
            const cleaned = live.textContent.replace(/^“|”$/g, '');
            const judged = judgeSpeech([cleaned], card.a, card);
            if (judged.ok) finish(true, `Heard: “${judged.best}”`, judged.best);
          }
        }
      };
      try { rec.start(); } catch { listening = false; micBtn.classList.remove('listening'); }
    };
    micBtn.onclick = me.toggleMic;
    const spHear = root.querySelector('#sp-hear'); if (spHear) spHear.onclick = () => speak(card.say, true, 0.9);
    const spShow = root.querySelector('#sp-show'); if (spShow) spShow.onclick = me.reveal;
    const spMute = root.querySelector('#sp-mute'); if (spMute) spMute.onclick = () => { muteSpeakSession = true; toast('Speaking paused for this session'); me.next?.(); };
    const spType = root.querySelector('#sp-type');
    if (spType) spType.onclick = () => {
      stopSpeechRec();
      const typedCard = card.dlg && card.how === 'echo'
        ? { ...card, kind: 'type', ask: 'Type your reply', dir: 'en-de', q: card.en, deq: false, sub: '' }
        : { ...card, kind: 'type', ask: 'Type it in German', dir: card.dir || 'en-de', q: card.ask === 'Read it aloud' ? bare(card.en || card.q) : card.q };
      const nextMe = show(root, typedCard, done, quick);
      nextMe.next = me.next;
    };
  }
  if (build) {
    const line = root.querySelector('.line'), pool = root.querySelector('.tiles'), need = card.need ?? card.toks.length;
    const draw = () => {
      line.innerHTML = me.used.map((t, i) => `<button type="button" class="tile" data-u="${i}">${esc(card.toks[t])}</button>`).join('') + (me.used.length === need ? `<span>${esc(card.end)}</span>` : '');
      pool.innerHTML = card.toks.map((t, i) => me.used.includes(i) ? '' : `<button type="button" class="tile" data-t="${i}"><small>${i + 1}</small>${esc(t)}</button>`).join('');
    };
    me.put = i => {
      if (me.done || me.used.includes(i) || !(i in card.toks)) return;
      me.used.push(i); draw();
      if (me.used.length === need) {
        const built = me.used.map(t => card.toks[t]).join(' ');
        finish(card.a.includes(built), '', built + card.end);
      }
    };
    me.undo = i => { if (me.done) return; me.used.splice(i ?? me.used.length - 1, 1); draw(); };
    root.onclick = e => { const b = e.target.closest('.tile'); if (!b) return; if (b.dataset.t) me.put(+b.dataset.t); else me.undo(+b.dataset.u); };
    const bu = root.querySelector('#b-undo'); if (bu) bu.onclick = () => me.undo();
    const bs = root.querySelector('#b-show'); if (bs) bs.onclick = me.reveal;
    draw();
  } else root.onclick = null;
  const dlgLog = root.querySelector('.dlg-log');
  if (dlgLog) dlgLog.scrollTop = dlgLog.scrollHeight;
  if (card.kind === 'show') finish(true); // nothing to answer: it is only shown
  return me;
}

/* ================= Play & Companion Panel ================= */
/* Everything one answer changes in your progress. Play and Blitz both come through here. */
const tagOf = c => c.src.t === 's' ? '' : c.src.t === 'p' ? PAT[c.src.id].tag || 'vocab' : c.mode === 'art' ? 'gender' : c.mode === 'pl' ? 'plural' : 'vocab';
const FRAC_QUARTER = ['', '¼', '½', '¾'];
const formatColours = q => { const w = Math.floor(q / INK_PER_COLOUR), r = q % INK_PER_COLOUR; return w ? `${w}${FRAC_QUARTER[r]}` : r ? FRAC_QUARTER[r] : '0'; };
const colourText = q => q <= 0 ? '' : q === INK_PER_COLOUR ? '1 colour' : `${formatColours(q)} ${q < INK_PER_COLOUR ? 'colour' : 'colours'}`;
function learnFrom(c, ok, me, times = 1) {
  const now = NOW(), day = dayKey(), pat = c.src.t === 'p', sen = c.src.t === 's', id = c.src.id, ws = pat ? null : sen ? S.s[id] : S.w[id], isNewWord = !pat && !sen && !ws, free = pat ? pst(id).n < 2 && !pst(id).c : isNewWord;
  const wasCracked = pat && !!pst(id).c, wasSeen = sen && id[0] === 'c' && !!S.seen[id];
  const g = gradeOf(c, ok, { ms: me.ms, helped: me.helped, touch: TOUCH.matches }), how = { recall: g.recall, now, fit: S.fit, roll: Math.random() }, was = { fit: S.fit, rw: S.rw, w: {} };
  S.ans++; S.days[day] = (S.days[day] || 0) + 1; if (isNewWord) S.newDays[day] = (S.newDays[day] || 0) + 1;
  if (!free) recordOutcome(c, ok, me.choseText || ''); // guessing something you have never seen is no weakness
  /* A line of the chats, or your line in a conversation: a whole sentence, and every word in it is judged by itself */
  const own = sen && id[0] === 'c' ? SENT[id].x : c.dlg && c.how === 'cue' ? SENT[id].x.lines[SENT[id].x.mine[c.turn]] : null;
  let cracked = false, xp = ok ? Math.round((g.recall ? 20 : 10) * times) : 0;
  const undo = again => { Object.assign(S.w, was.w); S.fit = was.fit; S.rw = was.rw; again(); queue = queue.filter(q => q.from !== c.key); save(); }; // the tutor says yours was right too: take the verdict back
  if (pat) {
    const s0 = { ...pst(id) }; cracked = stepPattern(pst(id), id, { ok, quick: g.quick, recall: g.recall, now, fit: S.fit });
    me.regrade = () => undo(() => { S.p[id] = { ...s0 }; stepPattern(S.p[id], id, { ok: true, recall: g.recall, now, fit: S.fit }); });
  } else if (own) {
    const wants = [own.de, ...(own.also || [])], t = talk; for (const k of uniq(wants.flatMap(wordsIn))) if (S.w[k]) was.w[k] = S.w[k];
    const judge = right => reviewLine(S, wants, { said: me.choseText || me.typed || '', ok: right, recall: g.recall && c.kind !== 'build', grade: ok ? Math.max(2, g.grade) : 3, weight: CREDIT[c.kind] || CREDIT.read, now, roll: how.roll });
    me.words = !ok && c.kind === 'pick' ? { full: [], missed: [], side: [], blank: true } : judge(ok);
    if (id[0] === 'c') S.seen[id] = dayNo(now);
    me.regrade = () => undo(() => { me.words = judge(true); if (t && c.dlg) t.right++; }); // a conversation is one thing: it is judged at its end, see dialogAnswered()
  } else if (sen) {
    if (!c.dlg) { S.s[id] = reviewSent(ws, c, g.grade, how); me.regrade = () => undo(() => { S.s[id] = reviewSent(ws, c, 3, how); }); }
  } else {
    const held = !ok && ['sbuild', 'sdict'].includes(c.mode) && wordHeld(id, me.choseText, [c.say]); // the sentence went wrong, but the word itself was there
    if (ws) { was.w[id] = ws; if (g.recall) S.fit = fitAfter(S.fit, ws, ok || held, now); S.rw = (S.rw + (ok || held ? 1 : 0)).slice(-40); }
    S.w[id] = reviewWord(ws, held ? 2 : g.grade, { ...how, fit: S.fit });
    me.regrade = () => undo(() => { S.w[id] = reviewWord(ws, 3, how); });
  }
  if (cracked) xp += 100;
  /* A right sentence is a review of the other words in it too */
  const line = own || !ok ? '' : sen ? c.dlg ? [].concat(c.a)[0] : c.full : c.contextDe || (c.sent || pat && /[.!?…]$/.test(bare(c.say || '')) ? c.say : '');
  me.side = own ? me.words.side.length : line ? creditSentence(S, bare(line), c.how === 'echo' ? .2 : c.mode === 'dict' ? CREDIT.dict : CREDIT[c.kind] || CREDIT.read, { now, skip: pat || sen ? '' : id }).length : 0;
  if (ok) S.ok++;
  S.xp += xp;
  // Quarter colours wait in S.ink (4 = 1 colour). The print and this device's counter always go up by the same whole number, or two devices could not be added up.
  const oldest = own ? me.words.full.map(k => was.w[k]).filter(Boolean).sort((a, b) => a[2] - b[2])[0] : ws;
  const hasNewWord = own && me.words.full.some(k => !(strengthOf(was.w[k]) > 0));
  const review = pat ? wasCracked : own ? !hasNewWord && (wasSeen || (!!oldest && strengthOf(oldest) > 0)) : !!(ws && strengthOf(ws) > 0);
  const ink = ok ? inkFor(c, { ws: oldest, review, cracked }) : 0, colours = Math.floor((S.ink + ink) / INK_PER_COLOUR); S.ink = (S.ink + ink) % INK_PER_COLOUR; S.fill += colours;
  recordDevAnswer({ ok, xpGain: xp, day, isNewWord, patId: pat ? id : '', tag: free ? '' : tagOf(c), colours });
  let finished = 0;
  if (S.fill >= 20) {
    finished = S.seed; S.posters.push(finished);
    const extra = S.fill - 20; S.fill = 20; drawPrint(colours);
    S.seed = nextSeed(S); S.fill = extra;
  } else if (ink) drawPrint(colours);
  Object.assign(me, { quick: g.quick, gained: xp, ink });
  return { ws, isNewWord, cracked, xp, finished };
}
/* Landscapes that this pattern has just unlocked */
const justOpened = () => PRINTS.filter(p => p.need && p.need === crackedCount(S));

let round = { n: 0, ok: 0, t: NOW(), xp: 0 };
const racks = {};
const mult = () => 1 + Math.min(4, Math.floor(S.combo / 5));
const level = xp => Math.floor(Math.sqrt(xp / 120)) + 1, levelAt = l => (l - 1) ** 2 * 120;

/* Today in numbers: on a day with a chat the steps of its parts, otherwise your cards against the goal */
function todayShare() {
  const dr = S.daily, l = dr?.kind === 'chat' && dr.day === dayKey() ? dayParts(dr).map(s => partOf(dr, s)) : [], all = l.reduce((n, x) => n + x.target, 0);
  return all ? [dr.stage === 'done' ? all : l.reduce((n, x) => n + Math.min(x.done, x.target), 0), all] : [S.days[dayKey()] || 0, S.set.goal];
}
function hud() {
  const l = level(S.xp);
  $('level').innerHTML = `Rank ${l}<i style="width:${Math.round((S.xp - levelAt(l)) / (levelAt(l + 1) - levelAt(l)) * 100)}%"></i>`;
  $('level').title = `${S.xp.toLocaleString('en')} XP · Next rank at ${levelAt(l + 1).toLocaleString('en')} XP`;
  const d = streakDays(); $('streak').textContent = d ? `Day ${d}` : '';
  const muted = !S.set.sound || S.set.vol <= 0;
  $('mute').innerHTML = muted ? VOL_ICON_OFF : S.set.vol < 45 ? VOL_ICON_LOW : VOL_ICON_ON;
  $('mute').setAttribute('aria-pressed', muted);
  $('mute').setAttribute('aria-label', muted ? 'Unmute audio' : 'Mute audio');
  const vs = $('vol'); if (vs && +vs.value !== (muted ? 0 : S.set.vol)) vs.value = muted ? 0 : S.set.vol;
  const [todayN, todayOf] = todayShare(), pct = Math.min(100, Math.round(todayN / todayOf * 100));
  $('st-today').textContent = `${todayN} of ${todayOf}`;
  if ($('st-goal-bar')) $('st-goal-bar').style.width = `${pct}%`;
  if ($('st-today-m')) $('st-today-m').textContent = `${todayN}/${todayOf}`;
  if ($('st-goal-bar-m')) $('st-goal-bar-m').style.width = `${pct}%`;
  $('st-xp').textContent = S.xp.toLocaleString('en');
  $('combo').textContent = S.combo > 1 ? `${S.combo} in a row${mult() > 1 ? `, ×${mult()}` : ''}` : '';
  updateSyncHud();
  applyTheme();
}

function applyGraceIfNeeded(silent = false) {
  const today = new Date(), todayK = dayKey(today);
  if (S.days[todayK]) return;
  const y = new Date(today); y.setDate(y.getDate() - 1); const yK = dayKey(y);
  if (S.days[yK] || S.grace.used.includes(yK)) return;
  const d2 = new Date(today); d2.setDate(d2.getDate() - 2); const d2K = dayKey(d2);
  if ((S.days[d2K] || S.grace.used.includes(d2K)) && S.grace.shields > 0) {
    S.grace.shields--;
    S.grace.used.push(yK);
    if (S.grace.used.length > 90) S.grace.used = S.grace.used.slice(-90);
    save();
    if (!silent) toast('Streak shield saved yesterday!');
  }
}
const hasDay = k => !!(S.days[k] > 0 || S.grace.used.includes(k));
function streakDays() {
  const d = new Date(); let n = 0;
  if (!hasDay(dayKey(d))) d.setDate(d.getDate() - 1);
  while (hasDay(dayKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* The ways to practise: name, how much waits there, and whether nothing does */
function playModes() {
  const due = dueCount(), wk = weakPatterns().length + Object.keys(S.misses).length;
  const dailyDone = S.daily && S.daily.day === dayKey() && S.daily.stage === 'done';
  return [
    ['daily', 'Today', dailyDone ? '✓' : '', false],
    ['mix', 'Mix', '', false],
    ['talk', 'Sentences', '', false],
    ['speak', 'Speak', '', false],
    ['review', 'Due', due ? String(due) : '', due === 0],
    ['new', 'New', '', false],
    ['weak', 'Weak', wk ? String(wk) : '', wk === 0],
    ...(S.mode === 'write' ? [['write', 'Write', '', false]] : []),
  ];
}
function setMode(m) {
  const none = playModes().find(x => x[0] === m)?.[3]; picked();
  if (none) { S.mode = 'mix'; toast(m === 'review' ? 'Nothing is due right now, so here is Mix.' : 'No weak spots yet, so here is Mix.'); } else S.mode = m;
  S.focus = ''; save(); next();
}
/* A beginner sees today's plan and Mix, and the mode that is on. The other ways to practise are behind More.
   A phone shows only the mode that is on, and a tap on it opens them all, see openModes() in js/phone.js. */
let moreModes = false;
function drawModeBar() {
  const savedCnt = S.saved.p.length + S.saved.w.length, modes = playModes();
  const few = !moreModes && !storyReady(S), shown = few ? modes.filter(([id]) => id === 'daily' || id === 'mix' || id === S.mode) : modes;
  let html = S.focus ? '' : shown.map(([id, label, cnt, empty]) => `<button type="button" class="pill ${S.mode === id && !S.focus ? 'on' : ''} ${empty ? 'empty' : ''}" data-mode="${id}">${label}${cnt ? `<span class="cnt">${cnt}</span>` : ''}</button>`).join('') + (few ? '<button type="button" class="pill" data-more-modes aria-expanded="false">More</button>' : '');
  if (!S.focus && savedCnt > 0) {
    html += `<button type="button" class="pill" data-open-saved="1">Saved<span class="cnt">${savedCnt}</span></button>`;
  }
  if (S.focus) {
    const label = S.focus === 'casual' ? 'Casual German' : S.focus.startsWith('cg:') ? CASUAL_GROUPS.find(g => g[0] === S.focus.slice(3))[1] : S.focus === 'due-words' ? 'Due words'
      : S.focus === 'gender-words' ? 'der, die, das'
      : S.focus === 'leech-words' ? 'Tricky words'
      : S.focus === 'saved' ? 'Saved'
      : S.focus === 'traps' ? 'Trouble spots'
      : S.focus === 'blitz-miss' ? `Blitz misses (${blitzMissQueue.length + 1})`
      : S.focus.startsWith('tag:') ? TAG_NAME[S.focus.slice(4)] || 'Focus'
      : S.focus.startsWith('c:') ? (f => `${f.place.de}, ${f.levels.join(' ')}`)(cityFocus(S.focus))
      : S.focus.startsWith('lock:') ? `Test, ${Math.min(EXAM.n, (cityExam?.n || 0) + 1)} of ${EXAM.n}`
      : S.focus[0] === 'p' ? PAT[S.focus.slice(2)].title
      : S.focus[0] === 't' ? THEMES[S.focus.slice(2)].name
      : WORLDS.find(x => x[0] === S.focus.slice(2))?.[1] || 'Focus';
    html += `<span class="pill on">${esc(label)}</span>`;
  }
  $('mode-bar').innerHTML = html;
  const more = $('mode-bar').querySelector('[data-more-modes]'); if (more) more.onclick = () => { moreModes = true; drawModeBar(); $('mode-bar').querySelector('[data-mode="talk"]')?.focus(); };
  $('mode-bar').querySelectorAll('[data-open-saved]').forEach(b => b.onclick = () => {
    picked(); S.focus = 'saved'; save(); next();
  });
  $('mode-bar').querySelectorAll('[data-mode]').forEach(b => b.onclick = () => app.matches && b.dataset.mode === S.mode ? openModes() : setMode(b.dataset.mode));
}
$('legend').hidden = S.set.onboarded || S.ans > 8;
$('lg-close').onclick = () => { S.set.onboarded = true; save(); $('legend').hidden = true; };
if ($('mb-place')) $('mb-place').onclick = openPlacement;

const daysText = n => n < 1 ? 'today' : n < 2 ? 'a day' : n < 60 ? Math.round(n) + ' days' : Math.round(n / 30) + ' months';
const lastTime = t => { const n = (NOW() - t) / DAY_MS; return n < .8 ? '' : `Last seen ${daysText(Math.max(1, n))} ago.`; };
const nextTime = t => { const n = (t - NOW()) / DAY_MS; return n < .1 ? 'Coming back in a few cards.' : n < .8 ? 'Coming back later today.' : `Coming back in ${daysText(Math.max(1, n))}.`; };
/* The line above a card: what this is, how it stands with you, and how far you are */
const pipRow = (n, on, just = -1) => [...Array(Math.max(0, n))].map((_, i) => `<i class="${i < on ? 'on' : 'gap'}${i === just ? ' just' : ''}"></i>`).join('');
function headLine(name, note, pips = '', label = '', { hint = false, rule = false, mark = null } = {}) {
  $('pname').textContent = name; $('pnote').textContent = note;
  $('pips').innerHTML = pips; if (label) $('pips').setAttribute('aria-label', label); else $('pips').removeAttribute('aria-label');
  $('hint-box').hidden = true; $('hint-btn').hidden = !hint; $('rule').hidden = !rule; $('unfocus').hidden = !S.focus; $('unfocus').textContent = /^(c|lock):/.test(S.focus) ? 'Back to the city' : 'Back to the mix';
  updateBookmarkBtn(mark); drawModeBar();
}
const shortWait = t => { const n = (t - NOW()) / DAY_MS; return n < .1 ? 'in a moment' : n < .8 ? 'later today' : n < 1.6 ? 'tomorrow' : 'in ' + daysText(n); };
function meta(c, answered) {
  const just = on => answered === 'right' ? on - 1 : -1;
  if (c.blind) return headLine('Without help', 'A sentence you have never seen, with no hints. It shows whether the rule works on its own.');
  if (c.src.t === 'p') {
    const p = PAT[c.src.id], s = pst(p.id), h = [...s.h.slice(-8)];
    return headLine(s.c ? p.title : p.teaser, `${p.level}. ` + (s.c ? `${['', 'Cracked', 'Strong', 'Mastered'][strength(p.id)]}, back for review.` : s.n < 2 ? 'New pattern. Misses are free.' : isShift(p) ? '3 right in a row cracks it.' : '7 of 8 right cracks it, or 5 quick ones in a row.'),
      [...Array(8)].map((_, i) => `<i class="${h[i] === '1' ? 'on' : h[i] ? 'no' : 'gap'}${answered === 'right' && i === h.length - 1 ? ' just' : ''}"></i>`).join(''), `${ones(h.join(''))} of the last ${h.length} right.`, { hint: true, rule: true, mark: c });
  }
  if (c.leap) return headLine(`Chat ${SENT[c.src.id].unit}`, answered === 'right' ? 'That chat is behind you.' : answered ? leap?.miss >= LEAP_MISSES ? 'That was the second mistake.' : 'One more from this chat.' : 'Right, and you skip this chat.', pipRow(LEAP_CHATS, leap?.n || 0, just(leap?.n || 0)), `${leap?.n || 0} of ${LEAP_CHATS} chats skipped`);
  if (c.quiz) { // the questions about a chat
    const u = chatNo(SENT[c.src.id].path), n = chatSteps(u).length, on = Math.max(0, (S.daily?.chatDone || 1) - 1), rule = c.key.endsWith(':q0');
    return headLine(c.title, `Chat ${u.n}. ${rule ? 'What is the rule?' : 'Did you follow it?'}`, pipRow(n, on, just(on)), `${on} of ${n} questions`, { hint: rule });
  }
  if (c.own || c.drill && c.src.t === 's') { // new sentences: with the rule of the chat, or with its words
    const dr = todaysRun(), u = chatNo(SENT[c.src.id].unit), n = c.own ? dr?.playTarget || 1 : chatSteps(u).length, on = c.own ? dr?.playDone || 0 : Math.max(0, (dr?.chatDone || 1) - 1);
    return headLine(c.own ? 'Your turn' : u.title, c.own ? 'New sentences with today’s words.' : 'New sentences, same rule.', pipRow(n, on, just(on)), `${on} of ${n}`, { hint: true });
  }
  if (c.dlg) {
    const n = Math.min(talk?.steps.length || 1, 12), i = talk ? talk.i : n, part = todaysRun()?.stage, own = SENT[c.src.id].path;
    return headLine(c.title, own ? c.how === 'echo' ? 'Listen to your line, then say it.' : part === 'again' ? 'From memory, and a little faster.' : 'Your turn: reply in German.' : `${c.level}. ${c.how === 'echo' ? 'Hear your line first, then repeat it.' : S.s[c.src.id] ? 'Now from memory.' : 'Now on your own.'}`, pipRow(n, i), `Line ${Math.min(i + 1, n)} of ${n}`, { hint: true });
  }
  if (c.src.t === 's' && c.src.id[0] === 'c') { // a line of the chats, for the words in it that are waiting
    const due = c.due || [], full = cur?.card === c && cur.words?.full || [], got = due.filter(id => full.includes(id)).length, n = due.length;
    return headLine(`From chat ${SENT[c.src.id].unit}`, answered && full.length ? `Next time: ${full.slice(0, 3).map(id => `${WORD[id].de.replace(/\s*\.\.\./, '')} ${shortWait(S.w[id][1])}`).join(', ')}.` : n > 1 ? `${n} words to remember in this one.` : n ? 'One word to remember in this one.' : 'A sentence you have met.', n > 1 ? pipRow(n, answered ? got : 0, just(got)) : '', n > 1 ? `${answered ? got : 0} of ${n} words` : '', { hint: true });
  }
  if (c.src.t === 's') {
    const id = c.src.id, ws = S.s[id], b = ws?.[0] ?? 0, steps = c.step === undefined ? 0 : SENT[id].x.steps.length, open = steps && isOpenBend(S, id), n = steps && open ? steps : 6, on = steps && open ? stepsSeen(ws) : b;
    return headLine(c.title || { e: 'Everyday German', a: 'Answer them', o: 'Your own sentence' }[id[0]], `${c.mine ? 'You wrote this.' : c.level + '.'} ` + (steps && (open || answered && c.step === steps - 1 && stepsSeen(ws) === steps && ws[2] > NOW() - 5000 && c.step) ? `Sentence ${c.step + 1} of ${steps}.` : !ws ? 'New. Misses are free.' : answered ? nextTime(ws[1]) : strengthOf(ws) > 0 ? lastTime(ws[2]) : 'Now from memory.'),
      pipRow(n, on, just(on)), steps && open ? `Sentence ${c.step + 1} of ${steps}` : `Strength ${b} of 6`, { hint: true });
  }
  const w = WORD[c.src.id], b = S.w[w.id]?.[0] ?? -1;
  if (c.chatNew) { // the new words of today's chat
    const l = chatNo(todaysRun()?.unit)?.words || [], on = l.filter(x => strengthOf(S.w[x.de]) > 0).length;
    return headLine('New words', answered && c.mode !== 'meet' && strengthOf(S.w[w.id]) > 0 ? nextTime(S.w[w.id][1]) : `${on} of ${l.length} remembered.`, pipRow(l.length, on, just(on)), `${on} of ${l.length} new words remembered`, { hint: c.kind !== 'show', mark: c });
  }
  headLine(w.theme, `${w.level}. ` + (b < 0 ? 'New word. Misses are free.' : answered ? nextTime(S.w[w.id][1]) : !(strengthOf(S.w[w.id]) > 0) ? 'You have just met. Now from memory.' : `${b >= 3 ? 'You know this one.' : 'Still learning this one.'} ${lastTime(S.w[w.id][2])}`),
    pipRow(6, Math.max(0, b), answered === 'right' ? Math.max(0, b - 1) : -1), `Word strength ${Math.max(0, b)} of 6`, { hint: true, mark: c });
}
function triggerHint() {
  if (!cur || !cur.card || cur.done) return;
  const c = cur.card, p = c.src.t === 'p' ? PAT[c.src.id] : null;
  if (cur.hinted) { if (p) sheet(p, true); return; }
  cur.hinted = true;
  const h = getHint(c, p);
  $('hint-box').innerHTML = `${esc(h.text)}${p ? ' <small>Press again for the whole rule.</small>' : ''}`;
  $('hint-box').hidden = false;
  if (h.elim.length) h.elim.forEach(idx => {
    const btn = cur.root.querySelector(`.opt[data-i="${idx}"]`);
    if (btn && !btn.disabled) { btn.classList.add('dim'); btn.disabled = true; }
  });
}
$('hint-btn').onclick = triggerHint;
const rackKey = c => c.src.t === 'w' ? 'words' : c.src.t === 's' && c.src.id[0] === 'c' ? 'lines' : c.src.id;
const rackLine = c => c.src.t === 'w' || isArt(c) ? chipped(c.src.t === 'w' ? c.ev : c.full + ' = ' + c.en) : hl(c.ev);
/* The list of solved examples on a wide screen. While a card is open, its own answer is left out. */
const drawRack = c => {
  if (c.blind || c.dlg || c.quiz || c.drill || c.own || c.leap || c.kind === 'show') { $('rack').innerHTML = ''; return; }
  const w = c.src.t === 'w' ? WORD[c.src.id] : null, own = cur?.card === c ? [] : [rackLine(c), ...(w ? [chipped(`${withArt(w)} = ${w.en}`)] : [])];
  $('rack').innerHTML = (racks[rackKey(c)] || []).filter(x => !own.includes(x)).map(x => `<div>${x}</div>`).join('');
};
/* The parts of today's run and how far you are. Parts with nothing in them are left out. */
const PART_NAMES = { again: 'Warm-up', review: 'Review', new: 'New', chat: 'Chat', play: 'Your turn', talk: 'Sentences', speak: 'Speak', story: 'Read' };
function drawDailyBar() {
  const bar = $('daily-bar'); if (!bar) return;
  if (leap?.begun && !leap.over) {
    bar.hidden = false; bar.innerHTML = `<div class="daily-steps" role="status"><span class="dstep now" style="--p:${leap.n / LEAP_CHATS * 100}%" aria-label="${leap.n} of ${LEAP_CHATS} chats skipped"><i></i>Skip ahead <b>${leap.n}/${LEAP_CHATS}</b></span></div><button type="button" class="plain" id="dy-pause">Stop</button>`;
    $('dy-pause').onclick = () => endLeap(false); return;
  }
  const dr = todaysRun(), on = !!dr && isOpenRun(dr) && dr.stage !== 'done';
  bar.hidden = !on; if (!on) return;
  const l = dayParts(dr), at = l.indexOf(dr.stage), blocked = dr.kind === 'chat' ? null : frontierInfo(S).blockedBy, u = dr.kind === 'chat' && chatNo(dr.unit);
  bar.innerHTML = `<div class="daily-steps" role="status">${l.map((st, i) => {
    let { done, target } = partOf(dr, st); if (!target) return '';
    if (u && st === 'new') { target = u.words.length; done = u.words.filter(w => strengthOf(S.w[w.de]) > 0).length; }
    done = Math.min(done, target); const past = i < at, now = i === at;
    return `<span class="dstep ${past ? 'done' : now ? 'now' : ''}" style="--p:${past ? 100 : now ? Math.round(done / target * 100) : 0}%"${now ? ` aria-label="${PART_NAMES[st]}, ${done} of ${target}"` : ''}><i></i>${PART_NAMES[st]}${now && target > 1 ? ` <b>${done}/${target}</b>` : ''}</span>`;
  }).join('')}</div><button type="button" class="plain" id="dy-pause">Pause</button>${blocked ? `<span class="daily-gate">Next pattern at ${blocked.required} words: ${blocked.known}</span>` : ''}`;
  $('dy-pause').onclick = pauseDay;
}

/* A test that is ready. It is only mentioned on the last page of a day. "Not now" holds for a week, on this device. */
const CK_LATER = 'german-speedrun-checkup-later';
const checkupReady = () => { let later = 0; try { later = +localStorage.getItem(CK_LATER) || 0; } catch { } return S.set.onboarded && NOW() - later > 7 * DAY_MS ? checkupDue(S, NOW()) : null; };
function drawCheckupBanner(on = false) {
  const b = $('ck-banner'), due = on ? checkupReady() : null; if (!b) return;
  b.hidden = !due; if (!due) return;
  b.innerHTML = `<span>${esc(due.label)}</span><button class="btn" type="button" id="ckb-go">Take it</button><button class="plain" type="button" id="ckb-x">Not now</button>`;
  $('ckb-go').onclick = () => { ckPendingBoss = due.reason === 'exam' ? due.level : ''; location.hash = 'checkup'; };
  $('ckb-x').onclick = () => { try { localStorage.setItem(CK_LATER, NOW()); } catch { } b.hidden = true; };
}
function setPlayChrome(showChrome) {
  const top = document.querySelector('#v-play .top');
  const mt = document.querySelector('#v-play .meta');
  if (top) top.hidden = !showChrome;
  if (mt) mt.hidden = !showChrome;
  if (!showChrome) {
    $('legend').hidden = true;
    $('hint-box').hidden = true;
    $('rack').innerHTML = '';
    if ($('daily-bar')) $('daily-bar').hidden = true;
    if ($('ck-banner')) $('ck-banner').hidden = true;
  }
}

function showWelcome() {
  setPlayChrome(false);
  $('card').innerHTML = `<div class="welcome">
    <p class="ask">German Speedrun</p>
    <h1>Learn German by spotting patterns</h1>
    <p class="lead x">One small chat a day: hear it, spot the rule in it, then say your side yourself. Every right answer prints colour into a German landscape.</p>
    <p class="welcome-chips"><span><i class="chip r">der</i> <i class="chip e">die</i> <i class="chip s">das</i></span><span>These colours always mean gender.<span class="x"> Green is right, red is wrong.</span></span></p>
    <h2 class="welcome-q">Are you new to German, or do you know some?</h2>
    <div class="welcome-choices">
      <button type="button" class="choice-card primary" id="w-new"><b>I’m new to German</b><span>Start with your first chat: six words, a few lines of everyday German, and what every word in them means.</span></button>
      <button type="button" class="choice-card" id="w-some"><b>I know some German</b><span>Take a 2-minute check (10 quick questions) to skip easy grammar and words and jump to your level.</span></button>
    </div>
  </div>`;
  cur = { root: $('card'), done: false, ok: false, timer: 0 };
  $('w-new').onclick = () => { S.set.onboarded = true; S.mode = 'daily'; save(); next(); };
  $('w-some').onclick = () => openPlacement();
}

/* ================= Your own sentences ================= */
const TUTOR_FAIL = {
  busy: 'Too many at once for the free AI. Try again in a minute.',
  credit: 'Today’s free AI allowance is used up. It fills up again within a day.',
  key: 'The AI key (GEMINI_API_KEY) is missing or was not accepted.',
  offline: 'You are offline, so nobody can check this right now.',
  failed: 'The AI did not answer. Try again in a moment.',
};
async function askTutor(job) {
  if (!canCloud) return { fail: 'Checking only works on the website, not in a local copy.' };
  try {
    const res = await fetch('/api/tutor', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(job), signal: AbortSignal.timeout(50000) });
    const out = await res.json().catch(() => null);
    return res.ok && out ? { out } : { fail: TUTOR_FAIL[out?.error] || TUTOR_FAIL.failed };
  } catch { return { fail: navigator.onLine === false ? TUTOR_FAIL.offline : TUTOR_FAIL.failed }; }
}
/* XP, colours and the day's count for something that is not a card */
function reward(ok, xp, ink) {
  const day = dayKey(), colours = Math.floor((S.ink + ink) / INK_PER_COLOUR);
  S.ans++; if (ok) S.ok++; S.days[day] = (S.days[day] || 0) + 1; S.xp += xp;
  S.ink = (S.ink + ink) % INK_PER_COLOUR; S.fill += colours;
  recordDevAnswer({ ok, xpGain: xp, day, colours });
  round.n++; if (ok) round.ok++; round.xp += xp;
  if (S.fill < 20) return drawPrint(colours);
  const finished = S.seed, extra = S.fill - 20, r = { ...round }, gotShield = S.grace.shields < 3;
  S.posters.push(finished); S.fill = 20; drawPrint(colours); S.seed = nextSeed(S); S.fill = extra; if (gotShield) S.grace.shields++;
  round = { n: 0, ok: 0, t: NOW(), xp: 0 };
  panels.push(() => printPanel(finished, r, gotShield));
}
const MADE = { perfect: ['Perfect', 'Nothing to change.'], good: ['Nearly there', 'They would understand you. This is smoother:'], fix: ['Good try', 'This is how it goes:'], english: ['In German', 'Here is how to say that:'] };
function showMake(task, draft = '') {
  setPlayChrome(true); drawModeBar(); drawDailyBar();
  const count = Object.values(S.own).filter(x => x.de).length;
  $('pname').textContent = 'Your own words'; $('pnote').textContent = `${task.level}. ${count ? `${count} sentence${count > 1 ? 's' : ''} of yours in review.` : 'What you write comes back as a card tomorrow.'}`;
  $('pips').innerHTML = ''; $('rack').innerHTML = '';
  $('rule').hidden = $('hint-btn').hidden = $('hint-box').hidden = true; updateBookmarkBtn(null);
  $('card').innerHTML = `<p class="ask"><span>Write it, or say it</span></p><h2 class="q en l">${esc(task.task)}</h2>
    <form class="make"><textarea id="mk-in" rows="2" maxlength="600" lang="de" aria-label="Your sentence in German" placeholder="auf Deutsch" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" enterkeyhint="done">${esc(draft)}</textarea>
    <div class="row"><button class="btn" type="submit" id="mk-go">Check it</button>${canSpeakNow() ? `<button type="button" class="mic-btn small" id="mk-mic">${MIC_ICON}<span>Speak</span></button>` : ''}<span class="umls">${[...'äöüß'].map(x => `<button type="button" tabindex="-1" data-ch="${x}">${x}</button>`).join('')}</span></div></form>
    <div class="row make-acts">${task.de ? '<button class="plain" type="button" id="mk-ex">Show me one</button>' : ''}<button class="plain" type="button" id="mk-other">Something else</button></div>
    <p class="model" id="mk-model" hidden></p><p class="fine">Checked by Google’s free Gemini. Google may read what is sent, so leave out private details.</p>
    <div class="back" aria-live="polite"></div>`;
  $('card').classList.remove('enter'); void $('card').offsetWidth; $('card').classList.add('enter'); freshCard();
  const root = $('card'), box = $('mk-in'), go = $('mk-go'), back = root.querySelector('.back'), me = cur = { root, done: false, ok: false, timer: 0, making: true };
  const model = () => { const m = $('mk-model'); m.hidden = false; m.innerHTML = `<b lang="de">${esc(task.de)}</b> ${esc(task.en)}`; };
  const leave = () => { stopSpeechRec(); next(); };
  const step1 = () => { S.made[task.id] = NOW(); };
  if ($('mk-ex')) $('mk-ex').onclick = () => { model(); $('mk-ex').hidden = true; };
  $('mk-other').onclick = () => { S.made[task.id] = NOW(); save(); stopSpeechRec(); showMake(nextMake(S, [], 1)); };
  root.querySelector('.umls').onmousedown = e => e.preventDefault();
  root.querySelector('.umls').onclick = e => { const b = e.target.closest('[data-ch]'); if (b) { box.focus(); box.setRangeText(b.dataset.ch, box.selectionStart, box.selectionEnd, 'end'); } };
  box.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (me.done) me.next(); else root.querySelector('form').requestSubmit(); } };
  const mic = $('mk-mic');
  if (mic) mic.onclick = () => {
    if (activeRec) return stopSpeechRec();
    window.speechSynthesis?.cancel();
    const rec = activeRec = new SpeechRec(), had = box.value.trim(), off = () => { if (activeRec === rec) activeRec = null; mic.classList.remove('listening'); mic.querySelector('span').textContent = 'Speak'; };
    rec.lang = 'de-DE'; rec.interimResults = true; rec.continuous = false;
    rec.onresult = ev => { box.value = (had ? had + ' ' : '') + [...ev.results].map(r => r[0].transcript).join(' ').trim(); };
    rec.onerror = ev => { off(); if (ev.error === 'not-allowed') toast('Microphone blocked. Allow it in the browser, or type.'); else if (ev.error !== 'aborted') toast('Didn’t catch that. Tap to try again.'); };
    rec.onend = off;
    try { rec.start(); mic.classList.add('listening'); mic.querySelector('span').textContent = 'Listening…'; } catch { off(); }
  };
  const finish = (verdict, html, keep) => {
    me.done = true; me.ok = verdict === 'perfect' || verdict === 'good';
    box.readOnly = true; go.hidden = true; if (mic) mic.hidden = true; root.querySelectorAll('.make-acts,.umls,.fine').forEach(x => x.hidden = true);
    const kept = keep ? keepOwn(S, keep[0], keep[1], NOW()) : '', xp = verdict === 'perfect' ? 40 : 30; // trying is what counts, so a mistake costs next to nothing
    addStrandMinutes(S, devId, 'o', 2);
    step1(); reward(me.ok, xp, 4); if (me.ok) sfx.ok(2);
    back.className = `back on wide ${me.ok ? 'yes' : 'try'}`; back.innerHTML = `<div class="back-timer" hidden><i></i></div><div class="back-in"><p class="tag">${MADE[verdict]?.[0] || 'Done'}<span>+${xp} XP</span><span>${colourText(4)}</span></p>${html}${kept ? '<p class="note">This sentence comes back tomorrow.</p>' : ''}</div><div class="back-btns">${keep ? '<button class="plain say" type="button">Hear <kbd>R</kbd></button>' : ''}<button class="btn go" type="button">Continue</button></div>`;
    if (keep) { const say = () => speak(keep[0], true, .92); back.querySelector('.say').onclick = say; cur.card = { src: { t: 's', id: 'o:' }, say: keep[0], hear: true }; speak(keep[0]); }
    me.next = leave; back.querySelector('.go').onclick = me.next; save(); hud(); drawDailyBar();
    if (!TOUCH.matches) back.querySelector('.go').focus({ preventScroll: true });
  };
  root.querySelector('form').onsubmit = async e => {
    e.preventDefault(); const said = box.value.replace(/\s+/g, ' ').trim(); if (!said || me.busy || me.done) return;
    stopSpeechRec(); me.busy = true; go.disabled = true; go.textContent = 'Reading…'; back.className = 'back';
    const { out, fail } = await askTutor({ job: 'check', said, task: task.task, word: task.word ? withArt(task.word) : '', level: task.level });
    me.busy = false; if (cur !== me) return; go.disabled = false; go.textContent = 'Check it';
    if (fail) {
      if (task.de) model();
      back.className = 'back on wide try'; back.innerHTML = `<div class="back-timer" hidden><i></i></div><div class="back-in"><p class="tag">Not checked</p><p class="note">${esc(fail)}${task.de ? ' Compare yours with the example above.' : ''}</p></div><div class="back-btns"><button class="plain" type="button" id="mk-again">Try again</button><button class="btn go" type="button">Move on</button></div>`;
      $('mk-again').onclick = () => root.querySelector('form').requestSubmit(); back.querySelector('.go').onclick = () => { step1(); reward(true, 20, 2); save(); hud(); leave(); };
      return;
    }
    const best = out.better || said, [, line] = MADE[out.verdict] || MADE.good;
    finish(out.verdict, `${out.better ? `<p class="note">${line}</p><p class="sol" lang="de">${out.verdict === 'english' ? esc(out.better) : txMarked(said, out.better)}</p>` : `<p class="note">${line}</p>`}<p class="note mean">${esc(out.en)}</p>
      ${out.notes.length ? `<dl class="fixes">${out.notes.map(n => `<div><dt lang="de">${n.said ? `<s>${esc(n.said)}</s> ` : ''}<b>${esc(n.better)}</b></dt><dd>${esc(n.why)}</dd></div>`).join('')}</dl>` : ''}
      ${out.natural ? `<p class="back-ex">A friend would say: <span lang="de">${esc(out.natural)}</span> <span class="back-ex-en">${esc(out.naturalEn)}</span></p>` : ''}`, out.en ? [out.natural && sentToks(out.natural).length >= 3 ? out.natural : best, out.natural && sentToks(out.natural).length >= 3 ? out.naturalEn || out.en : out.en] : null);
  };
  if (!TOUCH.matches) box.focus({ preventScroll: true });
}

/* ================= Speaking: you play one side of a conversation ================= */
let talk = null, talkHad = []; // the conversation you are in: { key, steps, i, right, all, cues, of: the run it belongs to, once: only for fun }
const cueSteps = key => SENT[key].x.mine.map((_, turn) => ({ turn, how: 'cue' }));
/* Which conversation of this run you are in the middle of */
const talkKey = dr => talk?.of === runId(dr) ? talk.key : talkFrom(dr.talk)?.key || '';
/* The line you are at. In the daily run the place is noted in the save, so closing the page loses nothing. */
function talkCard(dr, key, steps) {
  const of = dr ? runId(dr) : '';
  if (talk && (talk.of !== of || talk.key !== key)) talk = null;
  if (!talk && dr) { const was = talkFrom(dr.talk); if (was?.key === key) talk = { ...was, of }; }
  talk ||= { key, steps, i: 0, right: 0, all: 0, cues: steps.some(s => s.how === 'cue'), of };
  if (dr) dr.talk = talkNote(talk);
  const s = talk.steps[talk.i], c = scard(key, { step: s.turn, mode: s.how });
  if (dr?.stage === 'again' && !S.set.slow) c.rate = 1.05; // you know this one, so they talk a little faster
  return c;
}
function dialogCardNow() {
  const dr = todaysRun(), of = dr ? runId(dr) : '', key = talk?.of === of ? talk.key : dr && talkKey(dr) || nextDialog(S, dr ? dr.dialogs : talkHad, NOW());
  if (!key) { talkHad = []; return null; }
  return talkCard(dr, key, dialogSteps(S, key, dr ? Math.max(4, dr.speakTarget - dr.speakDone) : 99));
}
function dialogAnswered(c, ok) {
  const s = talk.steps[talk.i], dr = todaysRun(), chat = dr?.kind === 'chat', cue = s.how === 'cue';
  if (cue || !talk.cues) { talk.all++; if (ok) talk.right++; }
  if (!ok && !s.again) talk.steps.splice(talk.i + 1, 0, { turn: s.turn, how: 'echo', again: true }); // hear it once more and say it after them
  talk.i++;
  if (dr && (cue || !chat)) dr[(chat ? dr.stage : 'speak') + 'Done']++; // on a day with a chat the target is your lines, and hearing one again is on top
  if (talk.i < talk.steps.length) { if (dr) dr.talk = talkNote(talk); return; }
  const t = talk, known = !!S.s[t.key]; talk = null; talkHad.push(t.key);
  if (dr) { dr.talk = null; if (!dr.dialogs.includes(t.key)) dr.dialogs.push(t.key); }
  addStrandMinutes(S, devId, known ? 'f' : 'o', Math.max(1, t.steps.length * .3));
  if (t.once) { S.mode = 'daily'; return; } // once more for fun: when it comes back stays as it is
  const share = finishChat(S, t.key, t.right, t.all, { now: NOW(), recall: t.cues });
  if (chat) return;
  if (dr && dr.speakDone >= dr.speakTarget) dr.stage = 'story';
  panels.push(() => dialogPanel(t, share));
}
/* The whole conversation once more, to hear in one go */
function dialogPanel(t, share) {
  const x = SENT[t.key].x; if (share >= .5) sfx.win();
  $('pname').textContent = x.title; $('pnote').textContent = nextTime(S.s[t.key][1]);
  panel(`<h2>${share >= .9 ? 'You held the whole conversation' : 'That was the whole conversation'}</h2><p>${t.right} of ${t.all} lines right. Here it is in one piece. Tap a line to hear it.</p>
    <div class="dlg-log all">${x.lines.map((l, i) => `<button type="button" class="bub${l.me ? ' me' : ''}" data-i="${i}"><b lang="de">${esc(l.de)}</b><span>${esc(l.en)}</span></button>`).join('')}</div>
    <div class="row"><button class="btn alt" type="button" id="dlg-play">Play it all</button></div>`);
  const bubs = [...$('card').querySelectorAll('.dlg-log .bub')], as = l => l.me ? null : castVoice(x.sex, deVoices(), voice);
  bubs.forEach(b => b.onclick = () => { stopStoryAudio(); const l = x.lines[b.dataset.i]; speak(l.de, true, null, voice ? as(l) : null); });
  $('dlg-play').onclick = () => playLines(x.lines.map(l => [l.de]), .95, i => bubs.forEach((b, k) => b.classList.toggle('speaking', k === i)), i => as(x.lines[i]));
}

/* What a book needs from the app. The save is asked for each time: a sync can replace it while you read. */
const bookUi = more => ({
  S: () => S, save, speak: text => speak(text, true), play: playLines, stop: stopStoryAudio, ask: askTutor,
  gain: xp => { S.xp += xp; recordDevXp(xp); hud(); }, reward: ok => { reward(ok, ok ? 10 : 2, 1); save(); hud(); (ok ? sfx.ok : sfx.no)(); }, win: () => sfx.win(), heard: mins => { addStrandMinutes(S, devId, 'i', mins); save(); }, ...more,
});
/* The reading part of the daily run with a real book: one page, or as many as you like */
const todays = dr => S.daily?.day === dr.day ? S.daily : dr; // a sync replaces the save, and the run in it, while you read
function showDailyBook(dr) {
  setPlayChrome(true); drawModeBar(); drawDailyBar();
  $('pname').textContent = 'Read a page'; $('pnote').textContent = 'One page is enough for today.';
  $('pips').innerHTML = ''; $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);
  $('card').innerHTML = '<div class="daily-story"></div>';
  cur = { root: $('card'), done: false, ok: false, timer: 0, reading: true };
  const open = id => showBook($('card').firstElementChild, id, bookUi({
    open, back: () => {}, other: () => { S.set.dailyBook = false; save(); showDailyStory(dr); },
    done: () => { dr = todays(dr); dr.storyDone = true; dr.stage = 'done'; dr.book = id; dr.readDone = Math.max(dr.readDone, dr.readTarget); dr.xp += 10; addStrandMinutes(S, devId, 'i', 4); save(); hud(); drawDailyBar(); showDailyResults(dr); },
  }));
  open(nextBook(S).id);
}
function showDailyStory(dr) {
  if (S.set.dailyBook) return showDailyBook(dr);
  const story = storyById(dr.storyId);
  if (!story) return showNoStory(dr);
  setPlayChrome(true);
  drawModeBar();
  drawDailyBar();
  $('pname').textContent = `Daily story · ${story.title}`;
  $('pnote').textContent = `${story.level}. ${story.ai ? 'Written for you by AI. ' : ''}Listen first, then read. Tap any word for its meaning. Those words come up next.`;
  $('pips').innerHTML = '';
  $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);

  const dQuiz = {}, dOrder = story.quiz.map(q => shuffle(q.opts));
  const dsTapped = new Set();
  const microCT = makeCTest(story.sentences.map(s => s.de).join(' '), { gaps: 5, skipNames: Object.keys(story.cast || {}) });
  const veil = canListenNow() && !S.stories[story.id]?.done; // a story you have never met is heard before it is read
  let showEn = false, microDone = microCT.gaps.length === 0, quizFolded = false;
  const finishStory = (skipped = false) => {
    let did = null; stopStoryAudio(); dr = todays(dr); if (!dr.read.includes(story.id)) dr.read.push(story.id);
    const sc = Object.values(dQuiz).filter(x => x.ok).length;
    if (!skipped) {
      const prev = S.stories[story.id];
      const prevScore = prev?.done ? prev.score : 0;
      const gain = Math.max(0, sc - prevScore) * 20;
      S.stories[story.id] = { done: true, score: Math.max(sc, prevScore), at: NOW() };
      if (gain > 0) { S.xp += gain; dr.xp += gain; recordDevXp(gain); }
      dr.storyScore = sc; dr.readDone += storyWords(story); did = readStory(S, story, dsTapped, NOW());
      addStrandMinutes(S, devId, 'i', Math.max(2, story.minutes || 2));
    }
    dr.storyDone = true;
    const more = !skipped && dr.readDone < dr.readTarget && storyById(pickDailyStoryId(dr.read));
    if (more) { dr.storyId = more.id; save(); hud(); drawDailyBar(); return showReadMore(dr, story, more, did); }
    dr.stage = 'done';
    save(); hud(); drawDailyBar();
    showDailyResults(dr);
  };
  const maybeEnableFinish = () => {
    if (Object.keys(dQuiz).length === story.quiz.length && microDone && !$('ds-finish')) {
      const wrap = document.createElement('div');
      wrap.className = 'row'; wrap.style.marginTop = '12px';
      wrap.innerHTML = '<button type="button" class="btn" id="ds-finish">Done with this story</button>';
      $('card').querySelector('.story-quiz').appendChild(wrap);
      $('ds-finish').onclick = () => finishStory(false);
      bring(wrap, { block: 'nearest' });
    }
  };
  const microHtml = microCT.gaps.length ? `<div class="micro-ctest" id="ds-mct">
    <h3>Quick grammar check (${microCT.gaps.length} gaps)</h3>
    <p class="lead">Fill the missing second half of each marked word without peeking.</p>
    <div class="ctest-box" lang="de">${renderCTestTokens(microCT, 'dsm')}</div>
    <div class="row"><button type="button" class="btn alt" id="dsm-check">Check gaps</button><span id="dsm-out" class="lead"></span></div>
  </div>` : '';

  $('card').innerHTML = `<div class="daily-story" data-at="story">
    <div class="segs" role="group" aria-label="Parts of the story"><button type="button" data-go="story">Story</button><button type="button" data-go="quiz">Questions</button></div>
    <div class="row tools" data-seg="story">
      <button type="button" class="btn" id="ds-play">Read it to me</button>
      <button type="button" class="btn alt extra" id="ds-slow">Slowly</button>
      <button type="button" class="btn alt" id="ds-stop" hidden>Stop</button>
      <button type="button" class="pill" id="ds-en">Show English</button>
      ${canCloud ? '<button type="button" class="plain extra" id="ds-mine" style="margin-left:auto">A new one with my words</button>' : ''}
      <button type="button" class="plain extra" id="ds-book"${canCloud ? '' : ' style="margin-left:auto"'}>Read ${esc(nextBook(S).who)} instead</button>
      <button type="button" class="plain extra" id="ds-skip">Skip story</button>${MORE_TOOLS}
    </div>
    ${veil ? '<div class="row veil-row" data-seg="story" id="ds-veil"><button type="button" class="btn" id="ds-listen">Listen first</button><button type="button" class="plain" id="ds-show">Show the text</button></div>' : ''}
    <div class="story-body box${veil ? ' veiled' : ''}" id="ds-body" data-seg="story">${story.sentences.map((st, i) => `<div class="sent" data-s="${i}"><div class="sent-top">${whoHtml(story, i)}<div class="sent-de" lang="de">${st.de.replace(WORD_RE, m => `<span class="sw" data-sw="${esc(m)}">${m}</span>`)}</div><div class="sent-acts"><button type="button" class="ico-btn" data-say="${i}" aria-label="Hear"><span class="only-wide">Hear</span><span class="only-phone">${VOL_ICON_ON}</span></button></div></div><div class="sent-en" data-en="${i}" hidden>${enLine(story, i)}</div></div>`).join('')}<button type="button" class="btn to-quiz" id="ds-to-quiz" data-go="quiz">Answer closed-book questions</button></div>
    <div id="ds-pop" class="word-pop" hidden></div>
    <div class="story-quiz box" data-seg="quiz"><div class="ds-fold"><h3>Quick check</h3><button type="button" class="plain" id="ds-peek">${quizFolded ? 'Peek at the story' : 'Hide story while answering'}</button></div>${story.quiz.map((q, qi) => `<div class="sq" data-qi="${qi}"><b>${qi + 1}. ${esc(q.q)}</b><div class="sq-opts">${dOrder[qi].map(o => `<button type="button" data-qo="${esc(o)}">${esc(o)}</button>`).join('')}</div><div class="sq-why" hidden></div></div>`).join('')}${microHtml}</div>
  </div>`;
  setSeg($('card').querySelector('.daily-story'));
  cur = { root: $('card'), done: false, ok: false, timer: 0, reading: true };

  const playDailyAudio = rate => {
    if (!voice) return toast('No German voice is installed on this device.');
    stopStoryAudio();
    const token = {}; readAudio = token;
    $('ds-stop').hidden = false;
    let i = 0;
    const stepSent = () => {
      if (readAudio !== token || viewNow !== 'play') return;
      if (i >= story.sentences.length) { readAudio = null; unveil(); if ($('ds-stop')) $('ds-stop').hidden = true; document.querySelectorAll('#ds-body .sent.speaking').forEach(el => el.classList.remove('speaking')); return; }
      document.querySelectorAll('#ds-body .sent.speaking').forEach(el => el.classList.remove('speaking'));
      const row = document.querySelector(`#ds-body .sent[data-s="${i}"]`);
      if (row) { row.classList.add('speaking'); if (app.matches) bring(row); }
      const u = new SpeechSynthesisUtterance(story.sentences[i].de), as = lineVoice(story, i);
      u.voice = as.voice; u.lang = as.voice.lang; u.pitch = as.pitch; u.rate = rate; u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.4;
      i++;
      u.onend = () => { if (readAudio === token) stepSent(); };
      u.onerror = () => { if (readAudio === token) { readAudio = null; if ($('ds-stop')) $('ds-stop').hidden = true; } };
      speechSynthesis.speak(u);
    };
    stepSent();
  };
  const unveil = () => { $('ds-body')?.classList.remove('veiled'); $('ds-veil')?.remove(); };
  if ($('ds-listen')) $('ds-listen').onclick = () => playDailyAudio(0.92);
  if ($('ds-show')) $('ds-show').onclick = unveil;
  $('ds-play').onclick = () => playDailyAudio(0.92);
  $('ds-slow').onclick = () => playDailyAudio(0.65);
  $('ds-stop').onclick = () => { stopStoryAudio(); if ($('ds-stop')) $('ds-stop').hidden = true; };
  $('ds-en').onclick = () => {
    showEn = !showEn;
    $('ds-en').classList.toggle('on', showEn);
    $('ds-body').dataset.len = showEn ? '1' : '0';
    $('ds-body').querySelectorAll('[data-en]').forEach(el => el.hidden = !showEn);
  };
  $('ds-skip').onclick = () => finishStory(true);
  if ($('ds-mine')) $('ds-mine').onclick = () => { stopStoryAudio(); orderStory(todays(dr), $('ds-mine')); };
  $('ds-book').onclick = () => { stopStoryAudio(); S.set.dailyBook = true; save(); showDailyBook(dr); };
  $('ds-body').onclick = e => {
    const sy = e.target.closest('[data-say]');
    if (sy) { stopStoryAudio(); speak(story.sentences[+sy.dataset.say].de, true, null, lineVoice(story, +sy.dataset.say)); return; }
    const sw = e.target.closest('.sw'); if (!sw) return;
    const raw = sw.dataset.sw, found = tapped(sw, story), pop = $('ds-pop');
    pop.hidden = false;
    if (found) {
      if (found.word) dsTapped.add(found.word.id);
      const { base, g, en } = found, shownBase = base.replace(/^(der|die|das) /i, '');
      pop.innerHTML = `${g && ART[g] ? `<i class="chip ${g}">${ART[g]}</i>` : ''}<b>${esc(g && ART[g] ? shownBase : base)}</b><span class="en">${esc(en)}</span><button type="button" class="plain" id="dsp-say">Hear</button><button type="button" class="plain" id="dsp-x">Close</button>`;
      $('dsp-say').onclick = () => speak(base, true);
    } else {
      pop.innerHTML = `<b>${esc(raw)}</b><button type="button" class="plain" id="dsp-say">Hear</button><button type="button" class="plain" id="dsp-x">Close</button>`;
      $('dsp-say').onclick = () => speak(raw, true);
    }
    $('dsp-x').onclick = () => { pop.hidden = true; };
    speak(raw, true);
  };
  const syncFold = () => {
    $('ds-body').hidden = quizFolded;
    if ($('ds-peek')) $('ds-peek').textContent = quizFolded ? 'Peek at the story' : 'Hide story while answering';
  };
  if ($('ds-peek')) $('ds-peek').onclick = () => { quizFolded = !quizFolded; syncFold(); };
  if ($('ds-to-quiz')) $('ds-to-quiz').onclick = () => { quizFolded = true; syncFold(); };
  const mctBtn = $('dsm-check');
  if (mctBtn) {
    wireCTestEnter($('ds-mct'), mctBtn);
    mctBtn.onclick = () => {
      const inputs = microCT.gaps.map(g => $(`dsm-${g.idx}`)?.value || '');
      const res = gradeCTest(microCT, inputs);
      markCTestUI(microCT, res, 'dsm');
      logGaps(res.items);
      mctBtn.disabled = true;
      $('dsm-out').textContent = `${res.ok} of ${res.total} right`;
      microDone = true;
      maybeEnableFinish();
    };
  }
  $('card').querySelectorAll('.sq').forEach(box => {
    const qi = +box.dataset.qi, q = story.quiz[qi];
    box.querySelectorAll('[data-qo]').forEach(btn => btn.onclick = () => {
      if (dQuiz[qi] !== undefined) return;
      if (!quizFolded && !app.matches && Object.keys(dQuiz).length === 0) { quizFolded = true; syncFold(); }
      const chosen = btn.dataset.qo, ok = chosen === q.a;
      dQuiz[qi] = { chosen, ok };
      box.querySelectorAll('[data-qo]').forEach(x => { x.disabled = true; const cls = x.dataset.qo === q.a ? 'yes' : x === btn ? 'no' : ''; if (cls) x.classList.add(cls); });
      const why = box.querySelector('.sq-why'); why.hidden = false; why.textContent = (ok ? 'Right. ' : 'Not quite. ') + q.why;
      maybeEnableFinish();
    });
  });
}

/* Ask for a new story made of the words you are learning. Only the level and the words are sent. */
async function orderStory(dr, btn) {
  if (btn.disabled) return; const label = btn.textContent; btn.disabled = true; btn.textContent = 'Writing it…';
  const o = storyOrder(S, NOW()), me = cur, plain = w => ({ de: withArt(w), en: w.en });
  const { out, fail } = await askTutor({ job: 'story', level: o.level, due: o.due.map(plain), fresh: o.fresh.map(plain), titles: aiStories.map(s => s.title).slice(0, 5) });
  const story = out && storyFromAI(out, o.level, NOW());
  if (cur !== me) return;
  if (!story) { btn.disabled = false; btn.textContent = label; return toast(fail || TUTOR_FAIL.failed); }
  aiStories = [story, ...aiStories].slice(0, 8); try { localStorage.setItem(AI_KEY, JSON.stringify(aiStories)); } catch { }
  dr = todays(dr); dr.storyId = story.id; save(); showDailyStory(dr);
}
function readPanel(title, html, dr) {
  setPlayChrome(true); drawModeBar(); drawDailyBar();
  $('pname').textContent = 'Reading'; $('pnote').textContent = `${Math.min(dr.readDone, dr.readTarget)} of ${dr.readTarget} words today`;
  $('pips').innerHTML = ''; $('rule').hidden = $('hint-btn').hidden = $('hint-box').hidden = true; $('rack').innerHTML = ''; updateBookmarkBtn(null);
  $('card').innerHTML = `<div class="win"><h2>${title}</h2>${html}</div>`;
  cur = { root: $('card'), done: true, ok: true, timer: 0, reading: true, next: () => $('card').querySelector('.btn')?.click() };
}
const stopReading = dr => { dr = todays(dr); dr.stage = 'done'; save(); hud(); showDailyResults(dr); };
function showReadMore(dr, story, more, did) {
  const coming = (did?.coming || []).map(id => WORD[id]);
  readPanel(`“${esc(story.title)}” is done`, `<p>${did?.refreshed ? `${did.refreshed} words you know were refreshed. ` : ''}${coming.length ? 'The words you looked up come up next:' : ''}</p>
    ${coming.length ? `<div class="exs">${coming.map(w => `<span><b lang="de">${esc(withArt(w))}</b> = ${esc(w.en)}</span>`).join('')}</div>` : ''}
    <p>Reading is a quarter of the way to good German. You know about ${Math.round(coverage(S, more) * 100)}% of the words in the next one.</p>
    <div class="row"><button class="btn" type="button" id="rm-go">Read “${esc(more.title)}” (${more.level})</button><button class="btn alt" type="button" id="rm-stop">That’s enough for today</button></div>`, dr);
  $('rm-go').onclick = () => showDailyStory(todays(dr)); $('rm-stop').onclick = () => stopReading(dr);
}
/* Every story has been read, some of them only days ago */
function showNoStory(dr) {
  const old = [...STORIES].filter(s => LEVEL_IDX[s.level] >= (LEVEL_IDX[S.wordFloor] || 0)).sort((a, b) => (S.stories[a.id]?.at || 0) - (S.stories[b.id]?.at || 0))[0];
  readPanel('You have read every story', `<p>What would you like to read today?</p><div class="row">${canCloud ? '<button class="btn" type="button" id="ns-mine">A new one with my words</button>' : ''}<button class="btn alt" type="button" id="ns-book">A page of ${esc(nextBook(S).who)}</button>${old ? `<button class="btn alt" type="button" id="ns-old">“${esc(old.title)}” again</button>` : ''}</div>${canCloud ? '<p class="fine">Written by Google’s free Gemini from your level and a few of your words. Nothing else is sent.</p>' : ''}<button class="plain" type="button" id="ns-stop">Not today</button>`, dr);
  if ($('ns-mine')) $('ns-mine').onclick = () => orderStory(todays(dr), $('ns-mine'));
  $('ns-book').onclick = () => showDailyBook(todays(dr)); $('ns-stop').onclick = () => stopReading(dr);
  if ($('ns-old')) $('ns-old').onclick = () => { dr = todays(dr); dr.storyId = old.id; save(); showDailyStory(dr); };
}

/* ---------- The first page of the day: what it holds and how long it takes. Nothing starts by itself. ---------- */
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;
/* One line for each part of a run: what you do in it, and how much of it there is */
function partText(dr, s) {
  const u = chatNo(dr.unit), n = partOf(dr, s).target, waiting = dueIds(S, NOW()).length;
  return {
    again: ['An earlier chat, from memory', plural(n, 'line')],
    review: [dr.kind === 'chat' && waiting ? `${plural(waiting, 'word')} waiting` : 'What is waiting', plural(n, 'card')],
    new: [u ? 'Guess, then use' : 'New words and patterns', u ? plural(u.words.filter(w => !(strengthOf(S.w[w.de]) > 0)).length, 'word') : plural(n, 'card')],
    chat: ['Find the rule, then use it', ''],
    play: ['New sentences, no help', plural(n, 'sentence')],
    talk: ['Whole sentences', plural(n, 'card')],
    speak: ['Your side of a conversation', plural(n, 'line')],
    story: ['A story', plural(n, 'word')],
  }[s];
}
const onRoad = () => onChatTrack(S);
const trackLabel = u => { const t = trackOf(u.level); return t ? `${u.level} · Chat ${u.n - t.from + 1} of ${t.to - t.from + 1}` : `Chat ${u.n} of ${PATH_END}`; };
const roadHtml = (u = nextChat(S)) => {
  const t = trackOf(u?.level || S.wordFloor) || PATH_TRACKS[0], total = t.to - t.from + 1, done = trackDone(S, t);
  return `${chatRoad(done, t)}<p class="fine">${done} of ${total} ${t.level} chats, ${trackHeld(S, t)} of ${trackWords(t)} words</p>`;
};
function openTrackSheet() {
  const info = [
    ['A1', 'Chats 1–50 · First 300 words & core grammar'],
    ['A2', 'Chats 51–80 · Everyday & spoken German, dative, reflexives, past'],
    ['B1', 'Chats 81–110 · Work, debates, nuanced spoken & formal German'],
  ];
  openSheet(`<h2 id="s-title">Choose your chat level</h2><p class="lead">Jump straight to the track that fits you. Your saved progress stays intact.</p><div class="choices">${info.map(([lv, desc]) => `<button type="button" class="choice-card${S.wordFloor === lv ? ' on' : ''}" data-pick-track="${lv}"><b>${lv}</b><span>${esc(desc)}</span></button>`).join('')}</div><div class="row"><button class="btn alt" id="s-close" type="button">Close</button></div>`);
  $('sheet').querySelectorAll('[data-pick-track]').forEach(b => b.onclick = () => {
    const lv = b.dataset.pickTrack; S.wordFloor = lv; S.set.day = 'chat'; $('sheet').close();
    const now = ensureDailyRun(); if (untouched(now)) { makeRun(); save(); next(); } else anotherRun();
  });
}
function showStart(dr) {
  if (untouched(dr)) dr = makeRun(); // planned again with what is waiting now
  const u = dr.kind === 'chat' ? chatNo(dr.unit) : null, begun = !!dr.talk || dayParts(dr).some(s => partOf(dr, s).done), mins = runMinutes(dr), at = dayParts(dr).indexOf(dr.stage), waiting = dueIds(S, NOW()).length;
  const rest = u ? { ...dr, newTarget: 0, chatTarget: 0, playTarget: 0 } : { ...dr, newTarget: 0, talkTarget: 0, speakTarget: 0, readTarget: 0 }, only = !dr.short && ['again', 'review'].includes(dr.stage) && dayParts(rest).some(s => partLeft(rest, s)) ? runMinutes(rest) : 0;
  const head = !u ? ['The long run', dr.short ? 'Only what is waiting' : 'Your daily run', dr.short ? '' : 'Reviews first, then new words, then whole sentences.']
    : dr.late ? ['Today', 'The words that are waiting', `${plural(waiting, 'word')} waiting, so today is for them. “${u.title}” comes tomorrow.`]
      : dr.short ? ['Today', 'Only the reviews', `“${u.title}” is there when you want it.`] : [trackLabel(u), u.title, u.scene];
  drawDailyBar(); drawCheckupBanner(); $('rack').innerHTML = '';
  const days = streakDays(); headLine('Today', days > 1 ? `${days} days in a row.` : 'A little every day is what counts.');
  $('card').innerHTML = `<div class="win start"><div><p class="kick">${esc(head[0])}</p><h2>${esc(head[1])}</h2>${head[2] ? `<p class="x">${esc(head[2])}</p>` : ''}</div>
    <button class="btn go" id="dy-go" type="button">${begun ? `Continue, ${plural(mins, 'minute')} left` : `Start, about ${plural(mins, 'minute')}`}</button>${u && !begun && !dr.short ? '<button class="plain" id="dy-leap" type="button">Too easy? Skip ahead</button>' : ''}
    <ol class="parts">${dayParts(dr).map((s, i) => { if (!partOf(dr, s).target) return ''; const [what, much] = partText(dr, s); return `<li class="${i < at ? 'done' : i === at && begun ? 'now' : ''}"><b>${PART_NAMES[s]}</b><span>${esc(what)}</span><small>${i < at ? 'done' : much}</small></li>`; }).join('')}</ol>
    <div class="row alts">${only ? `<button class="plain" id="dy-only" type="button">Only the reviews, ${plural(only, 'minute')}</button>` : ''}${u && dr.short ? '<button class="plain" id="dy-anyway" type="button">The chat anyway</button>' : ''}${u ? '<button class="plain" id="dy-kind" data-to="long" type="button">The long run instead</button>' : onRoad() && nextChat(S) ? '<button class="plain" id="dy-kind" data-to="chat" type="button">The chat instead</button>' : ''}${onRoad() ? `<button class="plain" id="dy-track" type="button">Switch level (${S.wordFloor})</button>` : ''}${pastChats().length ? '<button class="plain" id="dy-past" type="button">The story so far</button>' : ''}</div>
    <button class="btn alt only-phone" id="dy-more" type="button">More</button>
    ${u ? roadHtml(u) : ''}</div>`;
  const go = () => openDay(ensureDailyRun()), on = (id, f) => { if ($(id)) $(id).onclick = f; };
  on('dy-go', go); on('dy-leap', () => startLeap()); on('dy-more', openModes); on('dy-only', () => anotherRun({ short: true })); on('dy-anyway', () => anotherRun({ force: true })); on('dy-track', openTrackSheet); on('dy-past', openPast);
  on('dy-kind', () => { S.set.day = $('dy-kind').dataset.to; const now = ensureDailyRun(); if (untouched(now)) { makeRun(); save(); next(); } else anotherRun(); });
  cur = { root: $('card'), done: true, ok: false, next: go, start: true, timer: 0 }; hud();
}
/* Voices for a chat: the other person keeps theirs, you have the usual one */
const chatVoice = u => l => l && !l.me && voice ? castVoice(u.sex, deVoices(), voice) : null;
const chatUi = (u, more) => ({ hears: canListenNow, stop: stopStoryAudio, speak: (text, l) => speak(text, true, null, chatVoice(u)(l)), play: (rate, onLine) => playLines(u.lines.map(l => [l.de]), rate, onLine, i => chatVoice(u)(u.lines[i])), ...more });
/* Today's chat to hear and read. The questions about it are cards again. */
function showChat(dr, u) {
  drawDailyBar(); drawCheckupBanner(); $('rack').innerHTML = '';
  headLine(u.title, `${trackLabel(u)}, with ${u.who}`);
  $('card').innerHTML = ''; $('card').classList.remove('enter'); freshCard();
  cur = { root: $('card'), done: false, ok: false, timer: 0, reading: true };
  chatPage($('card'), u, chatUi(u, { done: tapped => {
    const now = lastAnswer = NOW(); dr = todays(dr);
    u.lines.forEach((l, i) => { creditSentence(S, l.de, CREDIT.read, { now, missed: tapped }); const k = `c:${u.id}.l${i}`; if (SENT[k]) S.seen[k] = dayNo(now); }); // what you looked up is due again
    addStrandMinutes(S, devId, 'i', 1.5); dr.chatDone = 1; save(); hud(); next();
  } }));
}
/* Your side of a chat once more, for fun. When it comes back stays as it was. */
function sayAgain(key) { talk = { key, steps: cueSteps(key), i: 0, right: 0, all: 0, cues: true, of: '', once: true }; S.mode = 'speak'; S.focus = ''; if ($('sheet').open) $('sheet').close(); playNow(); }
/* Every chat behind you, to hear and read again. Whoever moved up a level keeps those they had. */
const pastChats = () => PATH.filter(u => chatDone(S, u) || (onRoad() && u.n >= trackStart(S) && u.n <= chatsOpen(S)));
function openPast() {
  const l = pastChats().reverse(); if (!l.length) return;
  openSheet(`<h2 id="s-title">The story so far</h2><p class="lead">${l.length === 1 ? 'One chat' : `${l.length} chats`}, the latest first. Tap a word to see what it means.</p><div id="past"></div><div class="row"><button class="btn alt" id="s-close" type="button">Close</button></div>`);
  chatList($('past'), l, u => chatUi(u, { again: () => sayAgain(chatKey(u)) }));
}
/* Skipping ahead: one sentence from each chat to come, see js/daily.js. Not saved, because every chat you get past is behind you at once. */
let leap = null; // { n: chats skipped, miss, asked: keys, all: skipped in the tests before this one, begun, over }
function startLeap(all = 0) { leap = { n: 0, miss: 0, asked: [], all, begun: all > 0 }; queue = []; panels = []; talk = null; next(); }
function endLeap(more) {
  const dr = ensureDailyRun(), go = untouched(dr); leap = null; queue = []; if (!more) dr.enough = dr.stage === 'done';
  if (go) { const plan = makeRun(); if (more) return openDay(plan); } else if (more) return anotherRun({ force: true, skip: true });
  save(); next();
}
function leapNext() {
  const u = nextChat(S), over = leap.begun && (!u || leap.miss >= LEAP_MISSES || leap.n >= LEAP_CHATS), c = !over && leap.begun && leapCard(S, u, leap.asked, opt()); $('rack').innerHTML = '';
  if (c) { leap.asked.push(c.key); return showCard(c); }
  leap.over = leap.begun; drawDailyBar(); if (leap.over) $('daily-bar').hidden = true; drawCheckupBanner(); freshCard();
  const page = (head, text, main, go, alts) => {
    headLine('Skip ahead', ''); $('card').innerHTML = `<div class="win"><h2>${esc(head)}</h2><p>${esc(text)}</p><button class="btn go" id="lp-go" type="button">${esc(main)}</button><div class="row">${alts.map(([id, name]) => `<button class="plain" id="${id}" type="button">${esc(name)}</button>`).join('')}</div></div>`;
    $('lp-go').onclick = go; if ($('lp-chat')) $('lp-chat').onclick = () => endLeap(true); $('lp-stop').onclick = () => endLeap(false); cur = { root: $('card'), done: true, ok: true, next: go, timer: 0 };
  };
  if (!leap.begun) return page('Skip what you know', 'One new sentence from each chat ahead. Get it right and that chat is behind you. The second mistake ends it.', 'Start', () => { leap.begun = true; next(); }, [['lp-stop', 'Not now']]);
  const all = leap.all + leap.n, soon = all ? ' Their words come back in the next days, to make sure.' : ''; save();
  if (!u) return page('That was the last chat', `You skipped ${plural(all, 'chat')}.${soon}`, 'Go on', () => endLeap(true), [['lp-stop', 'Enough for today']]);
  if (leap.miss < LEAP_MISSES && leap.n >= LEAP_CHATS) return page(`${plural(all, 'chat')} skipped`, `You are now at chat ${u.n}.${soon}`, 'Skip more', () => startLeap(all), [['lp-chat', 'Start this chat'], ['lp-stop', 'Enough for today']]);
  page(all ? `${plural(all, 'chat')} skipped` : 'This is the right place', `${all ? 'Here it gets new for you' : 'There is something new for you here'}: “${u.title}”.${soon}`, 'Start this chat', () => endLeap(true), [['lp-stop', 'Enough for today']]);
}
function leapt(c, ok, me) {
  const u = chatNo(SENT[c.src.id].unit), past = () => { leapOver(S, u, c.src.id, NOW()); leap.n++; }, good = ok && !me.hinted;
  if (ok) { S.combo++; S.best = Math.max(S.best, S.combo); sfx.ok(S.combo - 1); } else sfx.no();
  Object.assign(me, { gained: ok ? 20 : 2, ink: ok ? 1 : 0 }); reward(ok, me.gained, me.ink);
  if (good) past(); else { leap.miss++; S.seen[c.src.id] = dayNo(NOW()); const at = leap; me.regrade = () => { if (leap !== at) return; leap.miss--; if (nextChat(S) === u) past(); save(); drawDailyBar(); }; } // the tutor says yours was right too
  save(); hud(); meta(c, good ? 'right' : 'wrong'); drawDailyBar(); if (c.say) speak(c.say);
  return '';
}
/* A good day goes on: the next chat, unless you have had enough */
function showGoOn(dr) {
  const plan = newRun(S, { now: NOW(), force: true, skip: true }), chat = () => anotherRun({ force: true, skip: true }), easy = leapReady(dr), go = easy ? () => startLeap() : chat, long = `about ${plural(runMinutes(plan), 'minute')}`;
  headLine('That went well', `${dr.ok} of ${dr.n} right today.`);
  $('card').innerHTML = `<div class="win"><h2>${easy ? 'Too easy?' : `Next: ${esc(chatNo(plan.unit).title)}`}</h2><p>${easy ? 'You got nearly everything right. Show what you know and skip the chats you don’t need.' : 'You are getting nearly everything right, so there is more for you today.'}</p>${easy ? '<button class="btn go" id="go-leap" type="button">Skip ahead</button>' : ''}<button class="btn ${easy ? 'alt' : 'go'}" id="go-on" type="button">${easy ? 'Next chat' : 'Go on'}, ${long}</button><div class="row"><button class="plain" id="go-stop" type="button">Enough for today</button></div></div>`;
  if (easy) $('go-leap').onclick = go; $('go-on').onclick = chat; $('go-stop').onclick = () => { dr = todays(dr); dr.enough = true; save(); next(); };
  cur = { root: $('card'), done: true, ok: true, next: go, timer: 0 };
}
/* ---------- The last page: what today was, what comes tomorrow, and then it is over ---------- */
function showDailyResults(dr) {
  setPlayChrome(true); setRunning(false); drawDailyBar(); drawCheckupBanner(true); $('rack').innerHTML = '';
  if (isOpenRun(dr)) { openRun = ''; sfx.win(); } // the tune plays when you get here, not each time you look
  const u = dr.kind === 'chat' ? chatNo(dr.unit) : null, ut = u && trackOf(u.level), played = !!u && dr.dialogs.includes(chatKey(u)), fast = storyReady(S), days = streakDays(), later = NOW() + DAY_MS;
  const newW = dr.newWordIds.map(id => WORD[id]).filter(Boolean), cracked = dr.crackedIds.map(id => PAT[id]).filter(Boolean), reads = (dr.read || []).map(storyById).filter(s => s && S.stories[s.id]?.done), spoke = dr.dialogs.map(k => SENT[k]).filter(x => x && !x.path);
  if (played && dayGoesOn(S, dr, NOW())) return showGoOn(dr);
  const month = knownInAMonth(S), more = nextChat(S), rest = dr.short && newRun(S, { now: NOW(), force: true, skip: true, due: 0 }), wait = [...Object.values(S.w).map(w => w[1]), ...Object.values(S.p).filter(p => p.c).map(p => p.due), ...Object.keys(S.s).filter(k => k[0] !== 'd').map(k => S.s[k][1])].filter(t => t <= later).length, plan = newRun(S, { now: later, due: wait });
  const coming = plan.kind !== 'chat' ? wait ? `Tomorrow ${plural(wait, 'card')} will be ready to review.` : 'Nothing is due tomorrow, so it will be all new ground.' : `Tomorrow, about ${plural(runMinutes(plan), 'minute')}: ${plan.late ? 'the words that are waiting' : `“${chatNo(plan.unit).title}”`}${plan.late || !dueIds(S, later).length ? '' : `, and ${plural(dueIds(S, later).length, 'word')} to remember`}.`;
  const native = NATIVE_AUDIO_LINKS.filter(x => LEVEL_IDX[x.level] <= Math.max(LEVEL_IDX[S.wordFloor] || 0, maxUnlockedLevelIdx(S))).at(-1) || NATIVE_AUDIO_LINKS[0], nums = l => `<div class="nums">${l.map(([n, text]) => `<div><b>${n}</b>${text}</div>`).join('')}</div>`;
  headLine('Done for today', days > 1 ? `${days} days in a row.` : 'See you tomorrow.');
  $('card').innerHTML = `<div class="win finish">
    <h2>${dr.short ? 'The reviews are done' : 'That is all for today'}</h2>
    ${nums(u ? [[trackDone(S, ut), `of ${ut.to - ut.from + 1} ${ut.level} chats`], [trackHeld(S, ut), `of ${trackWords(ut)} ${ut.level} words`], ...(newW.length ? [[`+${newW.length}`, 'new today']] : []), [days, days === 1 ? 'day in a row' : 'days in a row']]
    : [[dr.n, 'cards'], [`${dr.n ? Math.round(dr.ok / dr.n * 100) : 100}%`, 'right'], [days, days === 1 ? 'day in a row' : 'days in a row'], [`${month}${month > dr.base ? `<small> +${month - dr.base} today</small>` : ''}`, 'words you would still know in a month']])}
    ${rest && rest.stage !== 'done' ? `<button class="btn" id="dr-go" type="button">${rest.kind === 'chat' ? 'Now the chat' : 'Now the new part'}, about ${plural(runMinutes(rest), 'minute')}</button>` : ''}
    ${played ? `<p class="x"><b>${esc(u.rule.title)}.</b> ${esc(u.rule.why)}</p>` : ''}
    ${newW.length ? `<div class="x"><p class="leads">New today, tap to hear:</p><div class="exs">${newW.map(w => `<button type="button" data-drsay="${esc(withArt(w))}"><b lang="de">${esc(withArt(w))}</b> ${esc(w.en)}</button>`).join('')}</div></div>` : ''}
    ${spoke.length ? `<p class="x">Conversations: ${spoke.map(x => `<b>${esc(x.x.title)}</b>`).join(', ')}</p>` : ''}
    ${cracked.length ? `<p class="x">Patterns cracked: ${cracked.map(p => `<b>${esc(p.title)}</b>`).join(', ')}</p>` : ''}
    ${dr.book ? `<p class="x">You read a page of <b lang="de">${esc(BOOK[dr.book].title)}</b> (${esc(BOOK[dr.book].by)}).</p>` : reads.length ? `<p class="x">Read: ${reads.map(s => `<b>${esc(s.title)}</b> (${s.level})`).join(', ')}</p>` : ''}
    <p class="x">${coming}</p>
    ${u ? roadHtml(u) : ''}
    ${fast ? `<div class="finisher-box x">
      <div><b>One minute for speed</b><small>Only words you know. The aim is to answer without thinking.</small></div>
      <div class="row"><button class="btn alt" id="dr-known-blitz" type="button">Start the minute</button><button class="btn alt" id="dr-speak" type="button">Another conversation</button></div>
    </div>
    <div class="finisher-box x">
      <div><b>Now hear real Germans</b><small><a href="${esc(native.url)}" target="_blank" rel="noopener">${esc(native.name)}</a>. ${esc(native.note)} Most voices here are a computer’s, so this part matters.</small></div>
      <div class="row">${[10, 20].map(n => `<button class="btn alt" data-heard="${n}" type="button">I listened ${n} min</button>`).join('')}</div>
    </div>` : ''}
    <div class="fin-more"><p class="fine only-wide">If you want more:</p><div class="row">
      ${played ? '<button class="btn alt x" id="dr-say" type="button">Say it once more</button>' : ''}
      ${dr.short ? '' : u && more ? '<button class="btn alt" id="dr-more" type="button">One more chat</button>' : '<button class="btn alt" id="dr-again" type="button">One more run</button>'}
      <button class="btn alt x" id="dr-mix" type="button">Free practice</button>
      ${pastChats().length ? '<button class="btn alt x" id="dr-past" type="button">The story so far</button>' : ''}
      <button class="btn alt only-phone" id="dr-open" type="button">More</button>
    </div></div>
  </div>`;
  const on = (id, f) => { if ($(id)) $(id).onclick = f; };
  $('card').querySelectorAll('[data-drsay]').forEach(b => b.onclick = () => speak(b.dataset.drsay, true));
  on('dr-go', () => anotherRun({ force: true, skip: true })); on('dr-more', () => anotherRun({ force: true, skip: true })); on('dr-again', () => anotherRun());
  on('dr-open', () => { $('card').querySelector('.finish').classList.add('open'); $('dr-open').remove(); }); on('dr-say', () => sayAgain(chatKey(u))); on('dr-past', openPast);
  on('dr-mix', () => { S.mode = 'mix'; S.focus = ''; picked(); save(); next(); });
  on('dr-known-blitz', () => {
    location.hash = 'blitz';
    setTimeout(() => { const dk = DECKS.find(d => d.id === 'known'); if (dk && viewNow === 'blitz') startRun(dk); }, 40);
  });
  on('dr-speak', () => { picked(); S.mode = 'speak'; S.focus = ''; talk = null; save(); next(); });
  $('card').querySelectorAll('[data-heard]').forEach(b => b.onclick = () => { addStrandMinutes(S, devId, 'i', +b.dataset.heard); save(); b.disabled = true; b.textContent = 'Noted'; });
  freshCard();
  cur = { root: $('card'), done: true, ok: true, next: null, ended: runId(dr), timer: 0 }; hud(); // the day ends here: no key leads on
}

/* A part with nothing in it is skipped: no reading before the stories are within reach, no reviews when nothing waits */
function skipEmpty(dr) { const l = DAY_STAGES.long; while (dr.stage !== 'done' && !partOf(dr, dr.stage).target) dr.stage = l[l.indexOf(dr.stage) + 1]; }
function next() {
  clearTimeout(cur?.timer);
  stopSpeechRec(); drawnOn = dayKey();
  if (panels.length) return panels.shift()();
  if (!S.set.onboarded && S.ans === 0 && !Object.keys(S.p).length && !Object.keys(S.w).length && !S.focus) { setRunning(false); return showWelcome(); }
  setPlayChrome(true);
  const dr = todaysRun(); if (dr && dr.kind !== 'chat') skipEmpty(dr);
  if (!dr) leap = null;
  setRunning(!!leap || isOpenRun(dr) && dr.stage !== 'done');
  if (leap) return leapNext();
  if (dr) {
    if (dr.stage === 'done') return showDailyResults(dr);
    if (!isOpenRun(dr)) return showStart(dr);
    if (dr.kind === 'chat') return chatNext(dr);
    if ((dr.stage === 'speak' || dr.stage === 'story') && !talk && queue.length && drained++ < 10) queue[0].at = 0; // first the cards that are still waiting to be asked again
    else if (dr.stage === 'speak') { queue = []; const c = dialogCardNow(); if (c) return showCard(c); dr.stage = 'story'; drained = 0; save(); return next(); }
    else if (dr.stage === 'story') { queue = []; drained = 0; return showDailyStory(dr); }
  }
  if (S.mode === 'write' && !S.focus) return showMake(nextMake(S, [], 1));
  if (S.mode === 'speak' && !S.focus) { const c = dialogCardNow() || dialogCardNow(); if (c) return showCard(c); }
  talk = null; // you went somewhere else in the middle of a conversation
  showCard(pick());
}
/* What comes next on a day with a chat. Which words, sentences and new words it is about is decided in js/daily.js. */
function chatNext(dr) {
  const u = chatNo(dr.unit), l = DAY_STAGES.chat, leave = () => { dr.stage = l.slice(l.indexOf(dr.stage) + 1).find(s => s === 'done' || dr[s + 'Target'] > 0); queue = []; drained = newCards = 0; save(); next(); };
  const drain = () => { if (!queue.length || drained++ >= 8) return false; queue[0].at = 0; chatNext(dr); return true; }; // what is to be asked again comes before you go on
  if (dr.stage !== 'again') { const i = queue.findIndex(q => q.at <= step), c = i >= 0 && queue.splice(i, 1)[0].make(); if (c) { c.extra = true; return showCard(c); } }
  if (dr.stage === 'again') { const key = talkKey(dr) || dr.again.find(k => !dr.dialogs.includes(k)); return key ? showCard(talkCard(dr, key, cueSteps(key))) : leave(); }
  if (dr.stage === 'review') {
    const x = dr.reviewDone < dr.reviewTarget && nextReview(S, { now: NOW(), recent, pats: dr.pats, olds: dr.olds, ...opt() });
    const c = x && (x.t === 'p' ? pcard(x.id) : x.t === 'w' ? x.again ? againCard(S, x.id) : wordNow(WORD[x.id], { exIdx: bestExample(S, WORD[x.id], NOW()) }) : scard(x.key, x.way ? { mode: x.way } : {}));
    if (c) return showCard(Object.assign(c, { part: x.t === 'p' ? 'pats' : x.t === 's' && !x.way ? 'olds' : '', due: x.due || [] }));
    return drain() || leave();
  }
  if (dr.stage === 'new') {
    const x = nextNew(S, u, recent.filter(k => k.startsWith('w:')).map(k => k.slice(2)), opt());
    return x && newCards++ < 4 * u.words.length + 4 ? showCard(x.t === 'meet' ? meetCard(S, u, x.id) : x.t === 'guess' ? guessCard(S, u, x.id, opt()) : recallCard(x.id, opt(), S, u)) : leave(); // whoever keeps missing one meets it again tomorrow
  }
  if (dr.stage === 'chat') {
    if (!dr.chatDone) return showChat(dr, u);
    const x = dr.chatDone < dr.chatTarget && chatSteps(u)[dr.chatDone - 1];
    return x ? showCard(x === 'rule' ? askCard(u, 0) : x[0] === 'q' ? askCard(u, +x.slice(1)) : drillCard(S, u, x, opt())) : drain() || leave();
  }
  const k = dr.playDone < dr.playTarget && nextOwn(S, u); if (k) return showCard(ownCard(S, k, opt()));
  if (drain()) return;
  const key = chatKey(u); if (!dr.dialogs.includes(key)) { dr.talk = null; dr.dialogs.push(key); dr.chats = (dr.chats || 0) + 1; finishChat(S, key, dr.playOk, dr.playDone, { now: NOW() }); }
  leave();
}
function showCard(c) {
  if (scrollY) scrollTo(0, 0);
  freshCard();
  step++; recent = [c.key, ...recent].slice(0, 10); c.fresh ||= freshOn(c);
  meta(c); drawDailyBar(); drawCheckupBanner(); drawRack(c);
  const me = show($('card'), c, (ok, me) => answered(c, ok, me)); me.next = next;
}
/* A new word with nothing to guess from is shown, not asked. That is no answer yet: it counts once you pull it out of memory. */
function met(c) {
  const now = NOW(), day = dayKey(), id = c.src.id, dr = todaysRun(), d = ensureDevSlot(S, devId);
  if (!S.w[id]) { S.w[id] = [1, now + 6e5, now, 0, 0, 0]; S.newDays[day] = (S.newDays[day] || 0) + 1; d.newDays[day] = (d.newDays[day] || 0) + 1; }
  if (dr) { dr.newDone++; if (!dr.newWordIds.includes(id)) dr.newWordIds.push(id); }
  save(); hud(); drawDailyBar(); speak(c.sayAfter || c.say); return '';
}
/* The rule of a chat at work counts for its pattern. Once it is cracked, more of the same on that day proves nothing new. */
function stepChatPat(id, ok, dr, recall = false) {
  const s = pst(id); if (s.c && ok && NOW() - s.t < DAY_MS / 2 || !stepPattern(s, id, { ok, recall, now: NOW(), fit: S.fit })) return;
  dr?.crackedIds.push(id); panels.push(() => rulePanel(PAT[id], true));
}
/* The questions about a chat: the rule in it, and what happened */
function quizzed(c, ok, me) {
  const dr = todaysRun(), pat = c.key.endsWith(':q0') && chatNo(SENT[c.src.id].path).rule.pat;
  if (ok) { S.combo++; S.best = Math.max(S.best, S.combo); sfx.ok(S.combo - 1); } else sfx.no();
  Object.assign(me, { gained: ok ? 10 : 2, ink: ok ? 1 : 0 }); reward(ok, me.gained, me.ink);
  if (pat) stepChatPat(pat, ok, dr);
  if (dr) { dr.n++; if (ok) dr.ok++; dr.xp += me.gained; dr.chatDone++; }
  save(); hud(); meta(c, ok ? 'right' : 'wrong'); drawDailyBar(); if (c.say) speak(c.say);
  return '';
}
function answered(c, ok, me) {
  lastAnswer = NOW();
  if (c.kind === 'show') return met(c);
  if (c.quiz) return quizzed(c, ok, me);
  if (c.leap) return leapt(c, ok, me);
  const pat = c.src.t === 'p', s = pat ? pst(c.src.id) : null, free = pat ? s.n < 2 && !s.c : c.src.t === 's' ? !S.s[c.src.id] && c.src.id[0] !== 'c' : !S.w[c.src.id], before = level(S.xp), k = dayKey(), first = !S.days[k];
  if (ok) { S.combo++; S.best = Math.max(S.best, S.combo); sfx.ok(S.combo - 1); } else { if (!free) S.combo = 0; sfx.no(); }
  const { isNewWord, cracked, xp: xpGain, finished } = learnFrom(c, ok, me, mult());
  if (c.cold) recordSingleProbe(S, { ok, pred: c.pred ?? .85 }, NOW());
  if (S.ans % 2 === 0 && !c.dlg) addStrandMinutes(S, devId, 'l', .5);
  round.n++; if (ok) round.ok++; round.xp += xpGain;
  if (S.ans >= 8 && !$('legend').hidden) { S.set.onboarded = true; $('legend').hidden = true; }
  if (pat && !s.c && s.n === 24) panels.push(() => rulePanel(PAT[c.src.id], false));

  const dr = todaysRun(); // how far today's run is
  if (dr) {
    dr.n++; if (ok) dr.ok++; dr.xp += xpGain;
    if (c.cold) dr.coldDone = (dr.coldDone || 0) + 1;
    if (isNewWord && !dr.newWordIds.includes(c.src.id)) dr.newWordIds.push(c.src.id);
    if (cracked && !dr.crackedIds.includes(c.src.id)) dr.crackedIds.push(c.src.id);
    if (dr.kind === 'chat') {
      if (dr.stage === 'review' && !c.extra) { dr.reviewDone++; if (c.part) dr[c.part]++; }
      if (dr.stage === 'new' && c.chatNew && (c.mode === 'meet' || strengthOf(S.w[c.src.id]) > 0)) dr.newDone += c.first ? 2 : 1;
      if (c.drill && !c.extra) { dr.chatDone++; if (c.pat) stepChatPat(c.pat, ok, dr, true); }
      if (c.own && !c.extra) { dr.playDone++; if (ok) dr.playOk++; }
    } else if (dr.stage === 'review') {
      dr.reviewDone++;
      if (dr.reviewDone >= dr.reviewTarget) dr.stage = 'new';
    } else if (dr.stage === 'new') {
      dr.newDone++;
      if (dr.newDone >= dr.newTarget) dr.stage = 'talk';
    } else if (dr.stage === 'talk' && c.src.t === 's') {
      dr.talkDone++;
      if (dr.talkDone >= dr.talkTarget && !openBend(S)) dr.stage = 'speak'; // never stop in the middle of a family
    }
  }
  if (c.dlg && talk) dialogAnswered(c, ok);

  const src = c.src, qid = src.t === 's' ? c.key : src.id, later = (gap, make, id = qid) => queue.push({ at: step + gap + rnd(3), id, from: c.key, make });
  queue = queue.filter(q => q.id !== qid);
  if (c.dlg || c.chatNew) ; // these have their own order
  else if (c.drill) { if (!ok) later(2, () => drillCard(S, chatNo(dr.unit), c.drill, opt())); } // it is about the rule, so the sentence itself comes back
  else if (src.t === 's' && src.id[0] === 'c') { // what was missing comes back word by word, not the whole sentence
    const back = ok || c.hear ? [] : me.words.blank && c.kind !== 'build' ? c.due || [] : me.words.missed;
    if (ok) ;
    else if (c.hear) later(3, () => scard(src.id, { mode: 'hear' }));
    else if (back.length) back.slice(0, 3).forEach((id, i) => { queue = queue.filter(q => q.id !== id); later(3 + i, () => wordNow(WORD[id]), id); });
    else later(3, () => scard(src.id, { mode: 'build' })); // every word was there, so it is about their order
  } else if (src.t === 's') {
    if (!ok) later(3, () => scard(src.id, { step: c.step ?? -1, mode: c.kind === 'pick' && src.id[0] !== 'b' ? c.mode : '' }) || pickNext('talk'));
    else if (src.id[0] !== 'b' && !(strengthOf(S.s[src.id]) > 0)) later(4, () => scard(src.id) || pickNext('talk')); // you spotted it, now say it yourself
  } else if (src.t === 'w') {
    if (!ok) later(3, () => wordNow(WORD[src.id], S.set.type || c.kind !== 'type' ? { forceMode: c.mode } : {})); // the same task again: that is the one you missed
    else if (!(S.w[src.id][4] > 0)) later(4, () => wordNow(WORD[src.id])); // you recognised it, now pull it out of memory
  } else if (!ok) {
    later(3, () => PAT[src.id].gen ? { ...c, clues: undefined } : patternCard(PAT[src.id], +itemNo(c.key), c.kind === 'type'));
  }
  { const key = rackKey(c), html = rackLine(c); racks[key] = [html, ...(racks[key] || []).filter(x => x !== html)].slice(0, 6); }
  if (S.focus.startsWith('lock:') && cityExam) { cityExam.n++; if (ok) cityExam.ok++; if (cityExam.n >= EXAM.n) panels.push(examPanel); }
  else if (S.focus.startsWith('c:') && ++placeCards % PLACE_ROUND === 0) panels.push(placePanel);
  if (cracked) { if (S.focus === 'p:' + c.src.id) S.focus = ''; panels.push(() => rulePanel(PAT[c.src.id], true)); }
  if (finished) {
    const r = { ...round }, gotShield = S.grace.shields < 3;
    if (gotShield) S.grace.shields++;
    round = { n: 0, ok: 0, t: NOW(), xp: 0 };
    panels.push(() => printPanel(finished, r, gotShield));
  }
  if (level(S.xp) > before) toast(`Rank ${level(S.xp)}!`);
  else if (S.days[k] === S.set.goal && S.mode !== 'daily') toast(`Daily goal reached (${S.set.goal})!`);
  else if (first && streakDays() > 1) toast(`${streakDays()} days in a row!`);
  save(); hud(); meta(c, ok ? 'right' : 'wrong'); drawDailyBar(); drawRack(c);
  if (ok) { $('combo').classList.remove('pop'); void $('combo').offsetWidth; $('combo').classList.add('pop'); }
  const willSpeak = !!c.sayAfter || !c.hear || !ok;
  if (willSpeak) speak(c.sayAfter || c.say);
  return pat && (s.c || s.n > 9) ? PAT[c.src.id].rule : '';
}
function panel(html, cls = '') {
  $('card').innerHTML = `<div class="win ${cls}">${html}<button class="btn go" type="button">Keep going</button></div>`;
  $('pips').innerHTML = ''; $('rule').hidden = true; $('hint-btn').hidden = true; $('hint-box').hidden = true; $('rack').innerHTML = '';
  updateBookmarkBtn(null);
  cur = { root: $('card'), done: true, ok: true, next, timer: 0 }; $('card').querySelector('.go').onclick = next;
}
const examples = (p, n = 6) => { const seen = new Set(); for (let i = 0; i < n * 4 && seen.size < n; i++) seen.add(hl((p.gen ? patternCard(p) : patternCard(p, i % p.items.length)).ev)); return `<div class="exs">${[...seen].map(x => `<span>${x}</span>`).join('')}</div>`; };
function rulePanel(p, won) {
  $('pname').textContent = p.title; $('pnote').textContent = won ? '+100 XP' : ''; if (won) sfx.win();
  const readyStory = won && storyReady(S) ? STORIES.find(st => !S.stories[st.id]?.done && st.patterns.includes(p.id) && st.patterns.filter(pid => S.p[pid]?.c).length >= Math.ceil(st.patterns.length * 0.75)) : null;
  panel(`<h2>${won ? 'Cracked it' : 'Here is the rule'}</h2>${p.formula ? `<div class="formula">${esc(p.formula)}</div>` : ''}<p>${ttl(p.rule)}</p>${p.why ? `<p><span class="label">Why.</span> ${esc(p.why)}</p>` : ''}${p.hook ? `<p>${hl(p.hook)}</p>` : ''}${examples(p, 6)}${won ? justOpened().map(x => `<p><b>You have unlocked a new landscape: ${esc(x.title)}.</b> It comes up after this print.</p>`).join('') : ''}${readyStory ? `<button class="btn alt" id="rp-story" type="button">Read “${esc(readyStory.title)}” (${readyStory.level})</button>` : ''}`);
  if (readyStory && $('rp-story')) $('rp-story').onclick = () => { openBookId = ''; openStoryId = readyStory.id; drawn.delete('read'); location.hash = 'read'; };
}
function printPanel(seed, r, gotShield = false) {
  sfx.win();
  const { print } = getPrintMeta(seed), secs = Math.round((NOW() - r.t) / 1000);
  $('pname').textContent = print.title; $('pnote').textContent = print.subtitle;
  panel(`<h2>${esc(print.title)} is finished</h2>
    <div class="win-print"><img alt="" src="${printShot(seed, 20, '0 0 400 500')}"></div>
    <div class="nums"><div><b>${Math.round(r.ok / Math.max(1, r.n) * 100)}%</b>right</div><div><b>${secs < 600 ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}` : Math.round(secs / 60) + ' min'}</b>time</div><div><b>${r.xp}</b>XP</div></div>
    <p>It is in your collection under Progress.${gotShield ? ' +1 streak shield earned!' : ''} Next up: ${esc(getPrintMeta(S.seed).print.title)}.</p>`);
  const go = () => { drawPrint(false); next(); };
  cur.next = go; $('card').querySelector('.go').onclick = go;
}

if ($('bm-btn')) $('bm-btn').onclick = () => { if (cur?.card?.src) toggleBookmark(cur.card.src); };
$('rule').onclick = () => { const c = cur?.card; if (c?.src.t === 'p') sheet(PAT[c.src.id], true); };
$('unfocus').onclick = () => { const city = /^(c|lock):/.test(S.focus); cityExam = null; if (city) return toCity(); S.focus = ''; save(); next(); };
$('mute').onclick = () => {
  if (S.set.sound && S.set.vol > 0) { S.set.sound = false; window.speechSynthesis?.cancel(); }
  else { S.set.sound = true; if (S.set.vol <= 0) S.set.vol = 50; }
  save(); hud();
};
$('sync-btn').onclick = openSync;
$('theme-btn').onclick = () => { S.set.theme = isDarkNow() ? 'light' : 'dark'; save(); applyTheme(); if (viewNow === 'progress') drawProgress(); };
$('help-btn').onclick = openShortcuts;

/* ================= Modals: Cloud Save, Pattern Dossier, Shortcuts, Placement ================= */
function openSync() {
  if (syncState === 'locked') { // the owner has set a passphrase, and this device doesn't have it yet
    openSheet(`<h2 id="s-title">Your save is protected</h2><p class="lead">${savePass() ? 'That passphrase does not fit. Try it once more.' : 'Type your passphrase once, and this device remembers it.'}</p>
      <form class="typed long" id="pass-form"><input id="pass-in" type="password" autocomplete="current-password" aria-label="Passphrase"><button class="btn" type="submit">Unlock</button></form>
      <p class="note">Until then your progress is saved on this device only.</p>
      <div class="row"><button class="btn alt stay" id="s-close" type="button">Not now</button></div>`);
    $('pass-in').focus({ preventScroll: true });
    $('pass-form').onsubmit = async e => {
      e.preventDefault(); const pass = $('pass-in').value.trim(), go = e.target.querySelector('.btn'); if (!pass || go.disabled) return;
      go.disabled = true; go.textContent = 'Checking…'; // one check at a time: the answer draws this sheet again
      try { localStorage.setItem(PASS_KEY, pass); } catch { }
      passAsked = true; const ok = await syncPull(true); if (!$('pass-form')) return;
      if (!ok) { openSync(); return; }
      $('sheet').close(); toast('Unlocked. This device is in sync.'); if (syncDirty) syncPush(false);
    };
    return;
  }
  const status = !canCloud ? 'Progress is saved in this browser. Open the site on the web to keep all your devices in sync.'
    : syncState === 'synced' ? 'Your progress saves by itself and stays in sync wherever you open the site.'
      : syncState === 'busy' ? 'Saving now…'
        : syncState === 'error' ? 'The cloud can’t be reached right now. Your progress is safe on this device and syncs once you are back online.' : 'Cloud save is ready.';
  openSheet(`<h2 id="s-title">Cloud save</h2><p class="lead">${esc(status)}</p>
    <p>${S.ans.toLocaleString('en')} answers · ${S.xp.toLocaleString('en')} XP · ${Object.keys(S.w).length} words met.</p>
    <div class="row">${canCloud ? '<button class="btn" id="sync-now" type="button">Sync now</button>' : ''}<button class="btn alt" id="s-close" type="button">Close</button></div>`);
  if (canCloud && $('sync-now')) $('sync-now').onclick = async () => { await syncPull(false); await syncPush(false); openSync(); };
}

function openShortcuts() {
  openSheet(`<h2 id="s-title">Keyboard shortcuts</h2><div class="keys">${[['1 to 9', 'Pick an answer, or place a tile'], ['Space', 'Next card, or start the microphone'], ['H', 'Hint, press twice for the rule'], ['E', 'Show the rule'], ['B', 'Save this card'], ['M', 'Microphone on or off'], ['R', 'Hear it'], ['S', 'Hear it slowly'], ['Backspace', 'Take back a tile'], ['← →', 'Turn the page in a book'], ['?', 'This list']].map(([k, t]) => `<kbd>${k}</kbd><span>${t}</span>`).join('')}</div>
    <div class="row"><button class="btn alt" id="s-close" type="button">Close</button></div>`);
}

function openPlacement(quickOnly = false) {
  if (!quickOnly) {
    // The better way: two short texts with gaps, then up to four sentences to repeat
    openSheet(`<h2 id="s-title">Find your level</h2>
      <p>About 3 minutes: two short texts with gaps, then a few sentences to repeat. If you are just starting out, you don’t need this. Start with the first chat.</p>
      <div class="row"><button class="btn" id="pl-adapt" type="button">Start</button><button class="btn alt" id="pl-quick" type="button">10 quick questions instead</button></div>
      <div class="row"><button class="plain" id="s-close" type="button">Cancel</button></div>`);
    $('pl-adapt').onclick = () => runAdaptivePlacement();
    $('pl-quick').onclick = () => openPlacement(true);
    return;
  }
  let idx = 0; const hits = {};
  const render = () => {
    if (idx >= PLACEMENT.length) {
      const res = scorePlacement(hits);
      openSheet(`<h2 id="s-title">Start at ${res.level}</h2>
        <p>${esc(res.summary)}</p>
        ${res.preCrackIds.length ? `<p class="lead">This marks ${res.preCrackIds.length} patterns and ${res.preWordIds.length} words as known.</p>` : ''}
        <div class="row"><button class="btn" id="pl-apply" type="button">Start at ${res.level}</button><button class="btn alt" id="s-close" type="button">Cancel</button></div>`);
      $('pl-apply').onclick = () => {
        applyPlacement(S, res, NOW());
        S.wordFloor = res.level;
        S.daily = null;
        save(); $('sheet').close(); playNow(); toast(`You start at ${res.level}.`);
      };
      return;
    }
    const q = PLACEMENT[idx], opts = shuffle(q.opts);
    openSheet(`<p class="lead">Question ${idx + 1} of ${PLACEMENT.length}</p>
      <h2 id="s-title">${esc(q.q)}</h2>
      <p class="lead">${esc(q.en)}</p>
      <div class="opts">${opts.map(o => `<button type="button" class="opt bare" data-po="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div class="row"><button class="btn alt" id="pl-skip" type="button">I don’t know</button><button class="plain" id="s-close" type="button">Stop</button></div>`);
    const go = () => { if (PLACEMENT[idx] !== q || !$('sheet').open) return; idx++; render(); };
    const mark = (picked, ok) => { // show what was right, until you go on
      $('sheet-in').querySelectorAll('[data-po]').forEach(b => { b.disabled = true; b.classList.add(b.dataset.po === q.a ? 'yes' : b === picked ? 'no' : 'dim'); });
      const next = $('pl-skip'); next.textContent = 'Next'; next.onclick = go;
      next.focus({ preventScroll: true });
    };
    $('sheet-in').querySelectorAll('[data-po]').forEach(b => b.onclick = () => {
      const ok = b.dataset.po === q.a; if (ok) hits[q.level] = (hits[q.level] || 0) + 1;
      mark(b, ok);
    });
    $('pl-skip').onclick = () => mark(null, false);
  };
  render();
}
function runAdaptivePlacement() {
  const ctResults = [], eitResults = [];
  let ctStep = 0, eitItems = [], eitIdx = 0;
  const runCT = lv => {
    const pool = CTEST_PASSAGES.filter(p => p.level === lv);
    const ct = makeCTest(any(pool.length ? pool : CTEST_PASSAGES), { gaps: 5 });
    openSheet(`<p class="lead">Part 1 of 2: text ${ctStep + 1} of 2, ${lv}</p>
      <h2 id="s-title">${esc(ct.title)}</h2>
      <p class="lead">Type the missing half of each marked word. Leave a gap empty if you don’t know it.</p>
      <div class="ctest-box" lang="de">${renderCTestTokens(ct, 'apl')}</div>
      <div class="row"><button class="btn" id="apl-go" type="button">Check</button><button class="plain" id="s-close" type="button">Stop</button></div>`);
    wireCTestEnter($('sheet-in'), $('apl-go'));
    $('apl-go').onclick = () => {
      const res = gradeCTest(ct, ct.gaps.map(g => $(`apl-${g.idx}`)?.value || ''));
      ctResults.push({ level: lv, ok: res.ok, total: res.total });
      if (ctStep === 0) {
        ctStep = 1;
        runCT(res.ok >= 4 ? 'B2' : res.ok <= 2 ? 'A1' : 'B1');
      } else {
        const rough = res.ok >= 4 ? 4 : res.ok >= 3 ? 3 : 1;
        const stages = rough >= 4 ? [3, 4, 5, 6] : rough >= 3 ? [2, 3, 4, 5] : [1, 2, 3, 4];
        eitItems = pickEIT(S, { stages, countPerStage: 1 }).slice(0, 4);
        eitIdx = 0; runEITStep();
      }
    };
  };
  const runEITStep = () => {
    if (eitIdx >= eitItems.length || eitResults.length > 1 && eitResults.slice(-2).every(r => r.score < 2)) {
      const res = scoreAdaptivePlacement(ctResults, eitResults);
      openSheet(`<h2 id="s-title">Start at ${res.level}</h2>
        <p>${esc(res.summary)}</p>
        <p class="lead">Word order: ${orderStep(res.stage)}.${res.preCrackIds.length ? ` This marks ${res.preCrackIds.length} patterns and ${res.preWordIds.length} words as known.` : ''}</p>
        <div class="row"><button class="btn" id="pl-apply" type="button">Start at ${res.level}</button><button class="btn alt" id="s-close" type="button">Cancel</button></div>`);
      $('pl-apply').onclick = () => {
        applyPlacement(S, res, NOW());
        S.wordFloor = res.level; S.stage = res.stage; S.stageAt = NOW(); S.daily = null;
        S.checkups.push({ at: NOW(), kind: 'place', lv: res.level, stage: res.stage, score: Math.round(eitResults.reduce((a, b) => a + b.score, 0) / Math.max(1, eitResults.length * 4) * 100) });
        S.checkups = S.checkups.slice(-40);
        save(); $('sheet').close(); playNow(); toast(`You start at ${res.level}.`);
      };
      return;
    }
    const item = eitItems[eitIdx];
    openSheet(`<p class="lead">Part 2 of 2: sentence ${eitIdx + 1} of ${eitItems.length}</p>
      <h2 id="s-title">Listen once, then type it</h2>
      <p class="lead">You hear it once and do not see it. Wait two seconds, then type what you heard.</p>
      <div class="eit-bar clear"><i id="aple-bar" style="width:100%"></i></div>
      <div class="row"><button class="btn" id="aple-hear" type="button">Play sentence</button></div>
      <form id="aple-form" class="typed long" hidden><input id="aple-in" lang="de" placeholder="Type what you heard…" autocomplete="off" spellcheck="false"><button class="btn" type="submit">Next</button></form>
      <div class="row"><button class="plain" id="aple-skip" type="button">Skip sentence</button><button class="plain" id="s-close" type="button">Stop</button></div>`);
    let played = false;
    const unlock = () => { const f = $('aple-form'); if (f) { f.hidden = false; $('aple-in')?.focus({ preventScroll: true }); } };
    $('aple-hear').onclick = () => {
      if (played) return; played = true; $('aple-hear').disabled = true;
      speakHVPT(item.de, item.level, eitIdx, () => {
        const bar = $('aple-bar');
        if (bar) { bar.style.transition = 'width 2s linear'; bar.style.width = '0%'; }
        setTimeout(unlock, 2000);
      });
    };
    $('aple-form').onsubmit = e => {
      e.preventDefault();
      const sc = scoreEIT(item, $('aple-in').value, { spoken: false });
      eitResults.push({ stage: item.stage, ...sc }); eitIdx++; runEITStep();
    };
    $('aple-skip').onclick = () => { eitResults.push({ stage: item.stage, score: 0, syntaxOk: false }); eitIdx++; runEITStep(); };
  };
  runCT('A2');
}

function sheet(p, reveal) {
  const s = S.p[p.id], known = s?.c || reveal, i = ROUTE.indexOf(p.id);
  const d = $('sheet'); cur?.pauseTimer?.();
  openSheet(`<h2 id="s-title">${ttl(known ? p.title : p.teaser)}</h2>
    <p class="lead">${p.level}. ${s?.n ? `${s.ok} of ${s.n} right${s.c ? ', cracked' : ''}.` : 'Not played yet.'}</p>
    ${known && p.formula ? `<div class="formula">${esc(p.formula)}</div>` : ''}
    <p id="s-rule">${known ? ttl(p.rule) : 'You have not cracked this one yet. Drill it and spot what the examples share.'}</p>
    ${known && p.why ? `<p><span class="label">Why it works this way.</span> ${esc(p.why)}</p>` : ''}
    ${known && p.hook ? `<p>${hl(p.hook)}</p>` : ''}
    ${known && p.trap ? `<p><span class="label">Watch out.</span> ${hl(p.trap)}</p>` : ''}
    ${known ? examples(p) : ''}
    <div class="row">
      <button class="btn" id="s-drill" type="button">Drill this</button>
      ${known ? '' : '<button class="btn alt" id="s-show" type="button">Show the rule</button>'}
      ${s?.c ? '' : '<button class="btn alt" id="s-mark" type="button">I know this</button><button class="btn alt" id="s-from" type="button">Start the route here</button>'}
      <button class="btn alt" id="s-close" type="button">Close</button>
    </div>`, worldPrint(p.world), worldFill(p.world));
  $('s-drill').onclick = () => { d.close(); S.focus = 'p:' + p.id; save(); playNow(); };
  if ($('s-show')) $('s-show').onclick = () => sheet(p, true);
  if ($('s-mark')) $('s-mark').onclick = () => { const st = pst(p.id); st.c = NOW(); st.box = 2; st.due = NOW() + PATTERN_GAPS[2]; save(); d.close(); refresh(); toast('Marked as known'); };
  if ($('s-from')) $('s-from').onclick = () => { d.close(); S.from = i; S.focus = ''; save(); toast('The route now starts here'); playNow(); };
}
$('sheet').onclick = e => { if (e.target === $('sheet') || e.target.closest('#sheet-x')) $('sheet').close(); };
$('sheet').addEventListener('close', () => { if (readAudio) stopStoryAudio(); if (cur?.done && cur.ok && !cur.paused && cur.card && viewNow === 'play') next(); });
function playNow() { picked(); panels = []; queue = []; parked = null; if (viewNow === 'play') next(); else { cur = null; location.hash = 'play'; } }

/* ================= Keyboard ================= */
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === '?' && !e.target.matches?.('input,textarea')) { e.preventDefault(); return openShortcuts(); }
  if (e.key === 'Escape') {
    if (viewNow === 'read') { const pop = $('word-pop'); if (pop && !pop.hidden) { pop.hidden = true; return; } }
    const bk = document.querySelector('.view:not([hidden]) .bk-pop:not([hidden]) [data-do="x"]'); if (bk) return bk.click();
  }
  if (viewNow === 'read' && openBookId && !$('sheet').open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { const b = $('read-view').querySelector(e.key === 'ArrowRight' ? '.bk-next' : '.bk-prev'); if (b) { e.preventDefault(); b.click(); } return; }
  if (!cur || $('sheet').open) return;
  const v = location.hash.slice(1) || 'play', live = v === 'play' || (v === 'blitz' && run); if (!live) return;
  const inField = e.target.matches?.('input,textarea'), onCtl = e.target.closest?.('header,.top,.legend,.ck-banner,#daily-bar,#b-quit,.back .plain,.q-say,.hear-slow,.dlg-hear .hear,.dlg-en,.bub,.win :is(button:not(.go),a,summary)');
  if (inField && !(cur.done && (e.key === ' ' || e.key === 'Enter'))) return;
  if (onCtl && (e.key === ' ' || e.key === 'Enter')) return;
  if (e.key === ' ' || e.key === 'Enter') { if (e.repeat) return e.preventDefault(); if (cur.done) { e.preventDefault(); if (!justDone(cur)) cur.next?.(); } else if (cur.toggleMic && !onCtl) { e.preventDefault(); cur.toggleMic(); } else if (!onCtl && e.target === document.body) e.preventDefault(); return; }
  if (/^[1-9]$/.test(e.key)) { e.preventDefault(); if (e.repeat) return; if (cur.done) return; if (cur.put) cur.put(+e.key - 1); else cur.choose?.(+e.key - 1); }
  else if (e.key === 'Backspace' && cur.undo) { e.preventDefault(); cur.undo(); }
  else if (e.key.toLowerCase() === 'm' && cur.toggleMic && !cur.done) { e.preventDefault(); cur.toggleMic(); }
  else if (e.key.toLowerCase() === 'r' && cur.card && (cur.done || cur.card.hear || cur.promptSay)) { if (cur.done) { if (viewNow === 'play') cur.pauseTimer?.(); speak(cur.card.sayAfter || cur.card.say, true, 0.95); } else if (cur.card.hear && cur.replay) cur.replay(false); else speak(cur.promptSay, true, 0.95); }
  else if (e.key.toLowerCase() === 's' && cur.card && (cur.done || cur.card.hear || cur.promptSay)) { if (cur.done) { if (viewNow === 'play') cur.pauseTimer?.(); speak(cur.card.sayAfter || cur.card.say, true, 0.65); } else if (cur.card.hear && cur.replay) cur.replay(true); else speak(cur.promptSay, true, 0.65); }
  else if (e.key.toLowerCase() === 'h' && v === 'play') triggerHint();
  else if (e.key.toLowerCase() === 'b' && v === 'play' && cur.card?.src) toggleBookmark(cur.card.src);
  else if (e.key.toLowerCase() === 'e' && v === 'play' && cur.card?.src.t === 'p') sheet(PAT[cur.card.src.id], true);
});

/* ================= Blitz ================= */
let run = null;
/* Picture number i from the landscapes everyone has, in their first edition, then the second and the third */
const OPEN_LANDS = PRINTS.map((p, i) => p.need ? -1 : i).filter(i => i >= 0), pictureNo = i => printNo(OPEN_LANDS[i % OPEN_LANDS.length], Math.floor(i / OPEN_LANDS.length) % 3);
const WEAK_DECK = { gender: 'art', plural: 'wk', case: 'cas', prep: 'cas', adj: 'cas', verb: 'vrb', past: 'str', order: 'ord', mood: 'adv', vocab: 'wrd' };
function drawDecks() {
  const first = storyReady(S) ? [] : ['wrd', 'art', 'dec']; // what someone with few words can race
  $('blitz-lead').textContent = first.length ? 'Start with the first three. A miss costs three seconds, and the clock waits while you read.' : 'Race your best run. A miss costs three seconds, but the clock waits while you read the answer.';
  const weak = weakTag(S), tip = weak && WEAK_DECK[weak.tag], place = d => first.includes(d.id) ? first.indexOf(d.id) : d.id === tip ? 3 : 4, list = [...DECKS].sort((a, b) => place(a) - place(b));
  $('decks').innerHTML = list.map(d => {
    const no = DECKS.indexOf(d), seed = pictureNo(no), best = S.pb[d.id]?.s || 0;
    return `<button class="deck${d.id === tip ? ' tip' : ''}" type="button" data-d="${d.id}"><span class="deck-art" style='background-image:${shot(seed, 8 + Math.min(12, best >> 1), stripBox(seed, 440, 200))}'></span><span class="deck-t"><b>${d.name}</b><span>${d.id === tip ? `Good for you now: you miss ${Math.round(weak.rate * 100)}% on ${weak.tag}. ` : ''}${d.note}</span></span>${best ? `<em><small>Best</small>${best}</em>` : ''}</button>`;
  }).join('');
}
$('decks').onclick = e => { const b = e.target.closest('[data-d]'); if (b) startRun(DECKS.find(d => d.id === b.dataset.d)); };
function startRun(deck) {
  const pb = S.pb[deck.id]; run = { deck, t0: performance.now(), lost: 0, score: 0, n: 0, times: [], misses: [], combo: 0, pb, printsFinished: [], ink: 0 };
  $('blitz-menu').hidden = true; $('blitz-run').hidden = false; drawStrip(); $('r-row').hidden = !pb; $('r-pb').textContent = pb?.s ?? ''; $('b-quit').textContent = 'Stop this run'; $('clock-row').hidden = document.querySelector('.race').hidden = false; scrollTo(0, 0);
  const mine = run, tick = () => {
    if (run !== mine || run.over) return; const left = blitzLeft(), el = 60000 - left;
    $('r-clock').style.transform = `scaleX(${Math.max(0, left / 60000)})`; $('r-left').textContent = Math.max(0, Math.ceil(left / 1000)) + ' s'; $('clock-row').classList.toggle('paused', !!run.pause);
    const top = Math.max(20, pb?.s || 0, run.score), ghost = pb ? pb.t.filter(t => t <= el).length : 0; $('r-you').style.width = run.score / top * 100 + '%'; $('r-best').style.width = ghost / top * 100 + '%'; $('r-score').textContent = run.score;
    if (left <= 0 && !run.pause) return endRun(); requestAnimationFrame(tick);
  }; runNext(); tick();
}
/* The clock only runs while a question is open. It stops while you read an answer, behind a sheet and in a hidden tab. */
const blitzLeft = () => 60000 - ((run.pause || performance.now()) - run.t0 + run.lost);
const stopClock = () => { if (run && !run.over && !run.pause) run.pause = performance.now(); };
const startClock = () => { if (run?.pause) { run.t0 += performance.now() - run.pause; run.pause = 0; } };
const clockAgain = () => { if (run && !run.over && !cur?.done && !document.hidden && !$('sheet').open) startClock(); };
addEventListener('visibilitychange', () => document.hidden ? stopClock() : clockAgain());
$('sheet').addEventListener('close', clockAgain);
function runNext() {
  if (!run || run.over) return; startClock(); if (blitzLeft() <= 0) return endRun(); let c, i = 0; do c = run.deck.make(); while (recent.includes(c.key) && i++ < 10); recent = [c.key, ...recent].slice(0, 10);
  const me = show($('bcard'), c, (ok, me2) => {
    run.n++; const { cracked, finished } = learnFrom(c, ok, me2, .6);
    if (ok) { run.score++; run.combo++; run.times.push(Math.round(performance.now() - run.t0 + run.lost)); sfx.ok(run.combo - 1); }
    else { run.combo = 0; run.lost += 3000; run.misses.push({ c, said: me2.choseText }); sfx.no(); }
    run.ink += me2.ink;
    if (cracked) toast('Pattern cracked: ' + PAT[c.src.id].title);
    if (finished) { if (S.grace.shields < 3) S.grace.shields++; run.printsFinished.push(finished); drawPrint(false); toast(`Finished print: ${getPrintMeta(finished).print.title}!`); }
    save(); hud(); stopClock(); return '';
  }, true); me.next = runNext;
}
function endRun() {
  const r = run; r.over = true; clearTimeout(cur?.timer); const best = r.pb?.s || 0, rec = r.score > best; if (rec) S.pb[r.deck.id] = { s: r.score, t: r.times }; addStrandMinutes(S, devId, 'f', 1); save(); hud(); if (rec) sfx.win();
  $('clock-row').hidden = document.querySelector('.race').hidden = true; $('b-quit').textContent = 'All decks';
  const miss = [...new Map(r.misses.map(m => [m.c.key, m])).values()].slice(0, 8);
  const printNote = r.printsFinished.length
    ? `<p>Finished ${r.printsFinished.length} print${r.printsFinished.length > 1 ? 's' : ''}: <b>${r.printsFinished.map(sd => esc(getPrintMeta(sd).print.title)).join(', ')}</b>${r.ink > 0 ? ` (+${colourText(r.ink)})` : ''}</p>`
    : r.ink > 0 ? `<p>+${colourText(r.ink)} printed on ${esc(getPrintMeta(S.seed).print.title)} (${S.fill}/20).</p>` : '';
  $('bcard').innerHTML = `<div class="win blitz-end"><h2>${rec ? (best ? 'New best run' : 'First run on the board') : 'Time is up'}</h2><div class="nums"><div><b>${r.score}</b>right</div><div><b>${r.n ? Math.round(r.score / r.n * 100) : 0}%</b>accuracy</div><div><b>${Math.max(best, r.score)}</b>best</div></div>${printNote}${miss.length ? `<p>You missed these (tap to hear):</p><div class="exs">${miss.map(({ c, said }) => `<button type="button" data-bsay="${esc(c.say)}">${said ? `<s>${esc(said)}</s> ` : ''}${hl(c.full)}${c.src.t === 'w' ? ' = ' + esc(c.en) : ''}</button>`).join('')}</div>` : ''}<div class="row"><button class="btn go" type="button">Run it again</button>${miss.length ? '<button class="btn alt" id="b-drill-miss" type="button">Drill these misses</button>' : ''}</div></div>`;
  $('bcard').querySelectorAll('[data-bsay]').forEach(b => b.onclick = () => speak(b.dataset.bsay, true));
  if ($('b-drill-miss')) $('b-drill-miss').onclick = () => { blitzMissQueue = miss.map(m => m.c); S.focus = 'blitz-miss'; save(); playNow(); };
  const again = () => { if (performance.now() - ended > 500) startRun(r.deck); }, ended = performance.now();
  cur = { root: $('bcard'), done: true, ok: false, next: again, timer: 0 }; $('bcard').querySelector('.go').onclick = again;
}
function stopRun() {
  if (activeFluency && viewNow === 'blitz') { activeFluency.destroy(); activeFluency = null; $('blitz-run').hidden = true; $('blitz-menu').hidden = false; drawDecks(); drawStrip(); return; }
  if (!run) return; clearTimeout(cur?.timer); run.over = true; run = null; cur = null; $('blitz-run').hidden = true; $('blitz-menu').hidden = false; drawDecks(); drawStrip();
}
$('b-quit').onclick = stopRun;

/* ================= Patterns: every world has a landscape that gains colour as you crack it ================= */
const worldPrint = id => pictureNo(WORLDS.findIndex(x => x[0] === id));
const worldFill = id => { const l = PATTERNS.filter(p => p.world === id); return Math.round(20 * l.filter(p => S.p[p.id]?.c).length / l.length); };
let patLv = 'All', patSt = 'All';
function drawPatterns() {
  const n = PATTERNS.filter(p => S.p[p.id]?.c).length, fi = frontierInfo(S), f = S.focus[0] === 'p' ? S.focus.slice(2) : fi.id, now = NOW();
  const card = p => {
    const s = S.p[p.id], st = strength(p.id), isDue = s?.c && (s.due || 0) <= now, inProg = !!(s?.n && !s.c);
    const stLabel = isDue ? 'Due for review' : st ? ['', 'Cracked', 'Strong', 'Mastered'][st] : inProg ? `${ones(s.h.slice(-8))} of ${Math.min(8, s.h.length)} right` : p.id === f ? 'Up next' : 'New';
    const pct = inProg ? Math.min(100, Math.round(ones(s.h.slice(-8)) / 7 * 100)) : 0;
    return `<button type="button" class="pat ${p.id === f ? 'now' : ''} ${st ? 'cracked' : ''}" data-p="${p.id}">
        <b>${ttl(s?.c ? p.title : p.teaser)}</b>${s?.c && p.formula ? `<small>${esc(p.formula)}</small>` : ''}
        <span class="pat-top"><span>${p.level}</span><span>${stLabel}</span></span>
        ${inProg ? `<span class="pat-bar" aria-hidden="true"><i style="width:${pct}%"></i></span>` : ''}
      </button>`;
  };
  if (app.matches) return patternHub(card);
  $('pat-list').classList.remove('hub');
  const gateMsg = fi.blockedBy ? ` The next one opens at ${fi.blockedBy.required} words. You know ${fi.blockedBy.known}.` : '';
  $('pat-sum').textContent = `${n} of ${PATTERNS.length} cracked.${gateMsg || ' Every one you crack puts more colour in its landscape.'}`;
  $('pat-levels').innerHTML = ['All', 'A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<button type="button" class="pill ${patLv === l ? 'on' : ''}" data-plv="${l}">${l}</button>`).join('');
  $('pat-status').innerHTML = ['All', 'Due', 'Cracked', 'In Progress', 'New'].map(l => `<button type="button" class="pill ${patSt === l ? 'on' : ''}" data-pst="${l}">${l === 'In Progress' ? 'In progress' : l}</button>`).join('');
  const q = fold($('pat-find').value || '');
  const match = p => {
    if (patLv !== 'All' && p.level !== patLv) return false;
    const s = S.p[p.id];
    if (patSt === 'Due' && !(s?.c && (s.due || 0) <= now)) return false;
    if (patSt === 'Cracked' && !s?.c) return false;
    if (patSt === 'In Progress' && !(s?.n && !s.c)) return false;
    if (patSt === 'New' && s?.n) return false;
    if (q && !fold(p.title + ' ' + p.teaser + ' ' + p.rule + ' ' + (p.formula || '')).includes(q)) return false;
    return true;
  };
  if ($('world-jump')) {
    $('world-jump').innerHTML = WORLDS.map(([id, name]) => {
      const all = PATTERNS.filter(p => p.world === id);
      const cr = all.filter(p => S.p[p.id]?.c).length;
      const hasMatch = all.some(match);
      return `<button type="button" class="pill ${hasMatch ? '' : 'empty'}" data-jump="${id}">${esc(name)}<span class="cnt">${cr}/${all.length}</span></button>`;
    }).join('');
  }
  $('pat-list').innerHTML = WORLDS.map(([id, name, note]) => {
    const items = PATTERNS.filter(p => p.world === id && match(p));
    if (!items.length) return '';
    const allInWorld = PATTERNS.filter(p => p.world === id), crackedInWorld = allInWorld.filter(p => S.p[p.id]?.c).length;
    return `<div class="world" id="world-${id}"><div class="banner" style='background-image:${shot(worldPrint(id), worldFill(id), stripBox(worldPrint(id), 1200, 150))}'></div><div class="world-head"><h2>${name}</h2><div class="row"><span class="lead">${crackedInWorld} of ${allInWorld.length} cracked</span><button type="button" class="btn alt" data-dw="${id}">Drill them all</button></div></div><p>${note}</p><div class="quilt">${items.map(card).join('')}</div></div>`;
  }).join('') || '<p class="lead">No patterns match that filter.</p>';
}
$('pat-find').oninput = () => { drawPatterns(); Pager.first($('pat-list')); };
$('pat-levels').onclick = e => { const b = e.target.closest('[data-plv]'); if (b) { patLv = b.dataset.plv; drawPatterns(); } };
$('pat-status').onclick = e => { const b = e.target.closest('[data-pst]'); if (b) { patSt = b.dataset.pst; drawPatterns(); } };
if ($('world-jump')) $('world-jump').onclick = e => {
  const b = e.target.closest('[data-jump]'); if (!b) return;
  const el = $('world-' + b.dataset.jump);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
$('pat-list').onclick = e => {
  const world = e.target.closest('[data-world]'); if (world) return hubGo('patterns', world.dataset.world);
  const dw = e.target.closest('[data-dw]'); if (dw) { S.focus = 'w:' + dw.dataset.dw; save(); return playNow(); }
  const b = e.target.closest('[data-p]'); if (b) sheet(PAT[b.dataset.p], false);
};

/* ================= Read Studio ================= */
let readLv = 'All', openStoryId = null, openBookId = '', readAudio = null, readShadow = false, shadowTimer = 0;
const storyQuizState = {}, storyQuizOrder = {}, storyPeeked = {}, storyUnblurred = {}, storyLooked = {};
const STORY_PRINT = { cafe: 'altstadt', wohnung: 'berlin', muenchen: 'alpen', bahnhof: 'viadukt', handy: 'altstadt', 'berlin-wg': 'berlin', arzt: 'schwarzwald', see: 'alpen', verspaetung: 'viadukt', vorstellung: 'berlin', geburtstag: 'nordsee', 'warum-deutsch': 'altstadt', homeoffice: 'schwarzwald', nachrichten: 'nordsee', komposita: 'viadukt', gemuetlichkeit: 'schwarzwald',
  baeckerei: 'schwarzwald', schirm: 'berlin', momo: 'ruegen', nachbar: 'altstadt', sonntag: 'viadukt', krimi: 'hamburg', flohmarkt: 'berlin', geige: 'altstadt', nebel: 'alpen', schalter: 'schwarzwald', nachtzug: 'viadukt', rezept: 'nordsee',
  koffer: 'hamburg', umzug: 'berlin', abendessen: 'schwarzwald', paket: 'altstadt', arbeitstag: 'berlin', fahrrad: 'berlin', schreibtisch: 'berlin', hecke: 'heide', pfand: 'altstadt', radio: 'ruegen', buergermeister: 'schwarzwald', stimme: 'heide', wolf: 'heide', gehalt: 'viadukt', zeitkapsel: 'alpen', bescheinigung: 'altstadt', dolmetscherin: 'hamburg', sprachverfall: 'viadukt' };
/* Stories that share a landscape each get another edition of it */
const storyPrint = id => { const land = STORY_PRINT[id] || 'alpen', same = STORIES.filter(s => (STORY_PRINT[s.id] || 'alpen') === land); return printById(land, Math.max(0, same.findIndex(s => s.id === id)) % 3); };
const lens = { g: true, v: false, c: false, k: false, en: false, blur: false };
function stopStoryAudio() {
  readAudio = null;
  clearTimeout(shadowTimer); shadowTimer = 0;
  window.speechSynthesis?.cancel();
  document.querySelectorAll('.sent.speaking,.sent.shadowing').forEach(el => el.classList.remove('speaking', 'shadowing'));
  document.querySelectorAll('.shadow-bar').forEach(el => el.remove());
  const st = $('rd-stop'); if (st) st.hidden = true;
  document.querySelectorAll('.ln.speaking,.bub.speaking').forEach(el => el.classList.remove('speaking'));
  document.querySelectorAll('.bk-stop,.chat-stop').forEach(el => { el.hidden = true; });
}
/* Reads lines aloud, each one in breaths. onLine hears which line is next, and null at the end. True when it could start. */
function playLines(lines, rate, onLine, voiceOf = null) {
  if (!voice) { toast('No German voice is installed on this device.'); return false; }
  stopStoryAudio();
  const token = readAudio = {}, bits = lines.flatMap((l, i) => l.map((text, k) => ({ text, i, first: !k })));
  const step = () => {
    if (readAudio !== token) return;
    const bit = bits.shift(); if (!bit) { readAudio = null; return onLine(null); }
    if (bit.first) onLine(bit.i);
    const u = new SpeechSynthesisUtterance(bit.text);
    const as = voiceOf?.(bit.i); u.voice = as?.voice || voice; u.lang = u.voice.lang; u.pitch = as?.pitch ?? 1; u.rate = rate; u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.4;
    u.onend = step; u.onerror = () => { if (readAudio === token) { readAudio = null; onLine(null); } };
    speechSynthesis.speak(u);
  };
  step(); return true;
}
function playStory(story, rate, startIdx = 0) {
  if (!voice) return toast('No German voice is installed on this device.');
  stopStoryAudio();
  const token = {};
  readAudio = token;
  const stopBtn = $('rd-stop'); if (stopBtn) stopBtn.hidden = false;
  let i = startIdx;
  const nextSent = () => {
    if (readAudio !== token || viewNow !== 'read' || openStoryId !== story.id) return;
    if (i >= story.sentences.length) return stopStoryAudio();
    document.querySelectorAll('.sent.speaking,.sent.shadowing').forEach(el => el.classList.remove('speaking', 'shadowing'));
    document.querySelectorAll('.shadow-bar').forEach(el => el.remove());
    const idx = i++;
    const row = document.querySelector(`.sent[data-s="${idx}"]`);
    if (row) { row.classList.add('speaking'); bring(row, { block: 'nearest', behavior: 'smooth' }); }
    const sentStart = NOW();
    const u = new SpeechSynthesisUtterance(story.sentences[idx].de), as = lineVoice(story, idx);
    u.voice = as.voice; u.lang = as.voice.lang; u.pitch = as.pitch; u.rate = rate;
    u.volume = S.set.vol > 0 ? S.set.vol / 100 : 0.4;
    u.onend = () => {
      if (readAudio !== token) return;
      if (!readShadow || !row) return nextSent();
      const waitMs = Math.min(7000, Math.max(2200, Math.round((NOW() - sentStart) * 1.35)));
      row.classList.remove('speaking');
      row.classList.add('shadowing');
      const bar = document.createElement('div');
      bar.className = 'shadow-bar';
      bar.innerHTML = `<span>Repeat aloud…</span><div class="shadow-track"><i class="shadow-fill" style="transition:transform ${waitMs}ms linear"></i></div><button type="button" class="plain">Skip</button>`;
      row.appendChild(bar);
      requestAnimationFrame(() => { const f = bar.querySelector('.shadow-fill'); if (f) f.style.transform = 'scaleX(0)'; });
      const advance = () => { clearTimeout(shadowTimer); shadowTimer = 0; bar.remove(); row.classList.remove('shadowing'); if (readAudio === token) nextSent(); };
      bar.querySelector('button').onclick = advance;
      shadowTimer = setTimeout(advance, waitMs);
    };
    u.onerror = () => { if (readAudio === token) stopStoryAudio(); };
    speechSynthesis.speak(u);
  };
  nextSent();
}
/* Opening a story or book adds a step to the browser's history, so Back returns to the shelf, where you left it. */
let shelfTop = 0;
function openToRead(story, book = '') {
  if ($('read-view').hidden) shelfTop = app.matches ? Pager.at($('story-grid')) : document.scrollingElement.scrollTop;
  openStoryId = story || null; openBookId = book;
  for (const o of [storyQuizState, storyQuizOrder, storyPeeked, storyUnblurred, storyLooked]) delete o[story];
  if (!history.state?.reading) history.pushState({ reading: 1, deep: history.state?.deep || 0 }, '', '#read');
  drawRead(); scrollTo(0, 0);
}
function closeReading() {
  stopStoryAudio(); openStoryId = null; openBookId = ''; $('read-view').classList.remove('book');
  drawRead(); if (app.matches) Pager.to($('story-grid'), shelfTop); else document.scrollingElement.scrollTop = shelfTop;
}
const leaveReading = () => history.state?.reading ? history.back() : closeReading();
addEventListener('popstate', () => { if (viewNow === 'read' && location.hash === '#read' && !history.state?.reading && (openStoryId || openBookId)) closeReading(); });
function drawRead() {
  drawStrip();
  if (openBookId) return drawBook(openBookId);
  if (openStoryId) return drawStoryReader(STORIES.find(x => x.id === openStoryId));
  $('read-shelf').hidden = false; $('read-view').hidden = true; $('read-view').dataset.book = '';
  const cards = lv => STORIES.filter(s => lv === 'All' || s.level === lv).map(s => {
    const st = S.stories[s.id];
    const ready = !st?.done && s.patterns.length && s.patterns.every(pid => S.p[pid]?.c);
    return `<button type="button" class="story-card" data-story="${s.id}"><span class="art" style='background-image:${shot(storyPrint(s.id), st?.done ? 20 : 11, stripBox(storyPrint(s.id), 400, 200))}'>${st?.done ? `<span class="art-tag">${st.score}/${s.quiz.length} ✓</span>` : ready ? '<span class="art-tag art-ready">Ready</span>' : ''}</span>
      <h3>${esc(s.title)}</h3><p>${esc(s.summary)}</p>
      <span class="badges"><span class="badge">${s.level}</span>${s.topic ? `<span class="badge">${esc(s.topic)}</span>` : ''}<span class="badge">${s.minutes} min</span></span>
    </button>`;
  }).join('') + BOOKS.filter(b => lv === 'All' || b.who === lv).map(b => {
    const share = bookShare(S, b.id), n = b.words > 1000 ? `${Math.round(b.words / 1000)},000 words` : `${b.lines} lines`;
    return `<button type="button" class="story-card" data-book="${b.id}"><span class="art" style='background-image:${shot(bookPrint(b.id), share === 1 ? 20 : 11, stripBox(bookPrint(b.id), 400, 200))}'>${share === 1 ? '<span class="art-tag">Read ✓</span>' : S.books[b.id] ? `<span class="art-tag art-ready">${Math.round(share * 100)}%</span>` : ''}</span>
      <h3 lang="de">${esc(b.title)}</h3><p>${esc(b.blurb)}</p>
      <span class="badges"><span class="badge">${esc(b.by)}</span><span class="badge">about ${b.lv}</span><span class="badge">${n}</span></span>
    </button>`;
  }).join('');
  const chats = readLv === 'All' ? pastChats() : [], town = printById('altstadt');
  $('read-lead').textContent = storyReady(S) ? 'Stories from A1 to C1, then Grimm and Kafka in the original. Tap any word for its meaning.' : `Start with ${pastChats().length ? 'your past chats, then ' : ''}the short A1 stories. Tap any word for its meaning.`;
  if (app.matches) return readHub(cards);
  $('story-grid').classList.remove('hub');
  $('read-levels').innerHTML = ['All', 'A1', 'A2', 'B1', 'B2', 'C1', 'Grimm', 'Kafka'].map(l => `<button type="button" class="pill ${readLv === l ? 'on' : ''}" data-rlv="${l}">${l}</button>`).join('');
  const top = nextBook(S), going = !!S.books[top.id];
  $('story-grid').innerHTML = (chats.length ? `<button type="button" class="keep" data-past><span class="art" style='background-image:${shot(town, 20, stripBox(town, 400, 200))}'></span><span class="keep-t"><small>The story so far</small><b>${esc(chats.at(-1).title)}</b><span>${chats.length === 1 ? 'Your first chat' : `Your ${chats.length} chats`}, to hear and read again.</span></span></button>` : '') + (readLv === 'All' && (going || storyReady(S)) ? `<button type="button" class="keep" data-book="${top.id}"><span class="art" style='background-image:${shot(bookPrint(top.id), 14, stripBox(bookPrint(top.id), 400, 200))}'></span><span class="keep-t"><small>${going ? 'Keep reading' : `Straight up ${esc(top.who)}`}</small><b lang="de">${esc(top.title)}</b><span>${going ? `${Math.round(bookShare(S, top.id) * 100)}% read. ${esc(top.blurb)}` : esc(top.blurb)}</span></span></button>` : '') + cards(readLv);
}
const bookPrint = id => { const land = BOOK[id].print, same = BOOKS.filter(b => b.print === land); return printById(land, (same.findIndex(b => b.id === id) + 1) % 3); };
function drawBook(id) {
  const view = $('read-view');
  if (view.dataset.book === id && !view.hidden) return; // it is open: a sync in the background must not turn your page
  $('read-shelf').hidden = true; view.hidden = false; view.dataset.story = '';
  const open = to => { openBookId = to; view.dataset.book = ''; drawBook(to); scrollTo(0, 0); };
  showBook(view, id, bookUi({ open, back: leaveReading }));
}
$('read-levels').onclick = e => { const b = e.target.closest('[data-rlv]'); if (b) { readLv = b.dataset.rlv; drawRead(); } };
$('story-grid').onclick = e => {
  const lv = e.target.closest('[data-open]'); if (lv) return hubGo('read', lv.dataset.open);
  if (e.target.closest('[data-past]')) return openPast();
  const book = e.target.closest('[data-book]');
  if (book) return openToRead('', book.dataset.book);
  const b = e.target.closest('[data-story]');
  if (b) openToRead(b.dataset.story);
};

/* The speaker's name beside a story line, on every line of a conversation, once when one person tells it all. */
const showWho = (story, i) => !i || Object.keys(story.cast).length > 1;
const whoHtml = (story, i) => `<div class="who" lang="de">${showWho(story, i) ? esc(story.sentences[i].by) + ':' : ''}</div>`;
const enLine = (story, i) => (showWho(story, i) ? `<b>${esc(story.cast[story.sentences[i].by][1])}:</b> ` : '') + esc(story.sentences[i].en);
/* The meaning of a tapped word in its sentence */
const tapped = (sw, story) => { const de = sw.closest('.sent-de'), i = +sw.closest('[data-s]').dataset.s; return meaningIn(sw.dataset.sw, story.sentences[i].de, [...de.querySelectorAll('.sw')].indexOf(sw), story); };
const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function annotateSentence(sent) {
  let html = esc(sent.de);
  const marks = [];
  const wrapWords = s => s.replace(WORD_RE, m => `<span class="sw" data-sw="${esc(m)}">${m}</span>`);
  // "um ... zu machen" marks both halves
  const sorted = (sent.notes || []).flatMap(([phrase, role, tip]) => phrase.split(' ... ').map(half => [half, role, tip])).sort((a, b) => b[0].length - a[0].length);
  for (const [phrase, role, tip] of sorted) {
    const ep = esc(phrase);
    const re = new RegExp(`(?<![A-Za-zÄÖÜäöüß])${escRe(ep)}(?![A-Za-zÄÖÜäöüß])`);
    const m = re.exec(html);
    if (m) {
      const tok = `\u0000${marks.length}\u0001`;
      marks.push(`<span class="hl-${role}" data-tip="${esc(tip)}" title="${esc(tip)}">${wrapWords(ep)}</span>`);
      html = html.slice(0, m.index) + tok + html.slice(m.index + ep.length);
    }
  }
  html = wrapWords(html);
  html = html.replace(/\u0000(\d+)\u0001/g, (_, i) => marks[+i]);
  return html;
}
function renderLensKeyHtml() {
  return [
    lens.g ? '<span><i class="chip r">der</i> <i class="chip e">die</i> <i class="chip s">das</i></span>' : '',
    lens.v ? '<span><span class="hl-v2" style="background:var(--sun);color:var(--night);padding:.02em .22em">Verb</span> position</span>' : '',
    lens.c ? '<span><span style="text-decoration:underline 3px;text-underline-offset:4px">Acc</span> · <span style="text-decoration:underline dotted 3px;text-underline-offset:4px">Dat</span> · <span style="text-decoration:underline double 3px;text-underline-offset:4px">Gen</span></span>' : '',
    lens.k ? '<span><span style="background:var(--ink);color:var(--bg);padding:.02em .22em;border-radius:4px">Connector</span></span>' : '',
  ].filter(Boolean).join('');
}
function applyReadLenses(story) {
  const rv = $('read-view'), body = $('story-body');
  if (!body) return;
  const unblurred = storyUnblurred[story.id] ||= new Set();
  rv.querySelectorAll('[data-lens]').forEach(b => b.classList.toggle('on', !!lens[b.dataset.lens]));
  body.dataset.lg = lens.g ? '1' : '0';
  body.dataset.lv = lens.v ? '1' : '0';
  body.dataset.lc = lens.c ? '1' : '0';
  body.dataset.lk = lens.k ? '1' : '0';
  body.dataset.len = lens.en ? '1' : '0';
  body.dataset.lblur = lens.blur ? '1' : '0';
  const lk = $('lens-key');
  if (lk) { const html = renderLensKeyHtml(); lk.innerHTML = html; lk.hidden = !html; }
  body.querySelectorAll('[data-peek]').forEach(pk => { pk.hidden = lens.en; });
  if (lens.blur) body.querySelectorAll('.sent-de').forEach(el => { if (!unblurred.has(+el.dataset.si)) el.classList.remove('unblurred'); });
}
function drawStoryReader(story) {
  if (!story) { openStoryId = null; return drawRead(); }
  stopStoryAudio();
  $('read-shelf').hidden = true; $('read-view').hidden = false; $('read-view').dataset.book = ''; $('read-view').classList.remove('book');
  const savedQ = storyQuizState[story.id] ||= {};
  const quizOrder = storyQuizOrder[story.id] ||= story.quiz.map(q => shuffle(q.opts));
  const peeked = storyPeeked[story.id] ||= new Set();
  const unblurred = storyUnblurred[story.id] ||= new Set();
  const looked = storyLooked[story.id] ||= new Set(); // words you had to look up are due again
  const allAnswered = Object.keys(savedQ).length === story.quiz.length;
  const lensBtn = (k, label) => `<button type="button" class="pill ${lens[k] ? 'on' : ''}" data-lens="${k}">${label}</button>`;
  const keyHtml = renderLensKeyHtml();
  const at = STORIES.indexOf(story), onward = [...STORIES.slice(at + 1), ...STORIES.slice(0, at)].find(s => !S.stories[s.id]?.done);
  const quizEnd = () => `<div class="quiz-end"><p><b>${Object.values(savedQ).filter(x => x.ok).length} of ${story.quiz.length} right.</b></p><div class="row">${onward ? `<button type="button" class="btn" id="rd-next">Next: ${esc(onward.title)}</button>` : ''}<button type="button" class="btn alt" id="rd-retry">Answer again</button></div></div>`;
  const wireEnd = () => {
    if ($('rd-next')) $('rd-next').onclick = () => openToRead(onward.id);
    if ($('rd-retry')) $('rd-retry').onclick = () => { storyQuizState[story.id] = {}; delete storyQuizOrder[story.id]; drawStoryReader(story); };
  };
  if ($('read-view').dataset.story !== story.id) { $('read-view').dataset.story = story.id; $('read-view').dataset.at = 'story'; }
  $('read-view').innerHTML = `<div class="rd-top"><button type="button" class="plain" id="rd-back"><span class="only-phone">${BACK_ICON}</span>All stories</button><h1>${esc(story.title)}</h1></div>
    <p class="lead">${story.level}. ${esc(story.summary)} Tap any word to hear it and see what it means.</p>
    <div class="segs" role="group" aria-label="Parts of the story"><button type="button" data-go="story">Story</button><button type="button" data-go="quiz">Questions</button></div>
    <div class="row tools" data-seg="story"><button type="button" class="btn" id="rd-play">Read it to me</button><button type="button" class="btn alt extra" id="rd-slow">Slowly</button><button type="button" class="pill extra ${readShadow ? 'on' : ''}" id="rd-shadow" aria-pressed="${readShadow}">Shadowing</button><button type="button" class="btn alt" id="rd-stop" hidden>Stop</button><button type="button" class="pill only-phone ${lens.en ? 'on' : ''}" data-lens="en">English</button>${MORE_TOOLS}</div>
    <div class="lens-bar" data-seg="story"><span class="lbl">Show</span>${lensBtn('g', 'Genders')}${lensBtn('v', 'Verbs')}${lensBtn('c', 'Cases')}${lensBtn('k', 'Connectors')}${lensBtn('en', 'English')}${lensBtn('blur', 'Listen first')}</div>
    <div class="lens-key" id="lens-key" data-seg="story"${keyHtml ? '' : ' hidden'}>${keyHtml}</div>
    <div class="story-body box" id="story-body" data-seg="story" data-lg="${lens.g ? 1 : 0}" data-lv="${lens.v ? 1 : 0}" data-lc="${lens.c ? 1 : 0}" data-lk="${lens.k ? 1 : 0}" data-len="${lens.en ? 1 : 0}" data-lblur="${lens.blur ? 1 : 0}">${story.sentences.map((st, i) => `<div class="sent${peeked.has(i) ? ' is-peek' : ''}" data-s="${i}"><div class="sent-top">${whoHtml(story, i)}<div class="sent-de${unblurred.has(i) ? ' unblurred' : ''}" data-si="${i}" lang="de">${annotateSentence(st)}</div><div class="sent-acts"><button type="button" class="ico-btn play-from-btn" data-playfrom="${i}" title="Play from here" aria-label="Play from sentence ${i + 1}">▶</button><button type="button" class="ico-btn peek-btn ${peeked.has(i) ? 'on' : ''}" data-peek="${i}" aria-pressed="${peeked.has(i)}" title="Toggle English for this sentence"${lens.en ? ' hidden' : ''}>EN</button><button type="button" class="ico-btn" data-say="${i}" aria-label="Hear"><span class="only-wide">Hear</span><span class="only-phone">${VOL_ICON_ON}</span></button></div></div><div class="sent-en" data-en="${i}">${enLine(story, i)}</div></div>`).join('')}</div>
    <div id="word-pop" data-seg="story" hidden></div>
    <div class="box quiz-box" data-seg="quiz"><div class="story-pats"><span>Patterns in this story</span>${story.patterns.map(pid => PAT[pid] ? `<button type="button" class="pill" data-openpat="${pid}">${esc(PAT[pid].title)}</button>` : '').join('')}</div>
    <div class="story-quiz"><h2>Did you get it?</h2>${story.quiz.map((q, qi) => {
      const prev = savedQ[qi];
      const opts = quizOrder[qi] || q.opts;
      return `<div class="sq" data-qi="${qi}"><b>${qi + 1}. ${esc(q.q)}</b><div class="sq-opts">${opts.map(o => {
        const cls = prev ? (o === q.a ? 'yes' : o === prev.chosen ? 'no' : '') : '';
        return `<button type="button" data-qo="${esc(o)}"${prev ? ' disabled' : ''}${cls ? ` class="${cls}"` : ''}>${esc(o)}</button>`;
      }).join('')}</div><div class="sq-why"${prev ? '' : ' hidden'}>${prev ? esc((prev.ok ? 'Right. ' : 'Not quite. ') + q.why) : ''}</div></div>`;
    }).join('')}${allAnswered ? quizEnd() : ''}</div></div>`;
  setSeg($('read-view'));
  $('rd-back').onclick = leaveReading;
  $('rd-play').onclick = () => playStory(story, 0.92, 0);
  $('rd-slow').onclick = () => playStory(story, 0.65, 0);
  $('rd-shadow').onclick = () => {
    readShadow = !readShadow;
    $('rd-shadow').classList.toggle('on', readShadow);
    $('rd-shadow').setAttribute('aria-pressed', String(readShadow));
    toast(readShadow ? 'Shadowing on: pause after each line to repeat aloud' : 'Shadowing off');
  };
  $('rd-stop').onclick = stopStoryAudio;
  wireEnd();
  $('read-view').querySelectorAll('[data-lens]').forEach(b => b.onclick = () => {
    const k = b.dataset.lens;
    lens[k] = !lens[k];
    if (k === 'blur' && lens.blur) unblurred.clear();
    applyReadLenses(story);
  });
  $('read-view').querySelectorAll('[data-openpat]').forEach(b => b.onclick = () => sheet(PAT[b.dataset.openpat], true));
  $('story-body').onclick = e => {
    const pf = e.target.closest('[data-playfrom]');
    if (pf) { playStory(story, 0.92, +pf.dataset.playfrom); return; }
    const pk = e.target.closest('[data-peek]');
    if (pk) {
      const idx = +pk.dataset.peek;
      const on = peeked.has(idx);
      if (on) peeked.delete(idx); else peeked.add(idx);
      pk.classList.toggle('on', !on);
      pk.setAttribute('aria-pressed', String(!on));
      pk.closest('.sent')?.classList.toggle('is-peek', !on);
      return;
    }
    const sy = e.target.closest('[data-say]');
    if (sy) { stopStoryAudio(); speak(story.sentences[+sy.dataset.say].de, true, null, lineVoice(story, +sy.dataset.say)); return; }
    const blurredDe = e.target.closest('.sent-de');
    if (blurredDe && lens.blur && !blurredDe.classList.contains('unblurred')) {
      e.stopPropagation();
      unblurred.add(+blurredDe.dataset.si);
      blurredDe.classList.add('unblurred');
      return;
    }
    const sw = e.target.closest('.sw');
    if (!sw) return;
    e.stopPropagation();
    stopStoryAudio();
    const raw = sw.dataset.sw;
    const tip = sw.closest('[data-tip]')?.dataset.tip || '';
    const found = tapped(sw, story);
    const dictWord = found?.word || null; if (dictWord) looked.add(dictWord.id);
    const pop = $('word-pop'); pop.hidden = false; pop.className = 'word-pop';
    const addBtn = dictWord ? `<button type="button" class="plain" id="wp-add">${S.w[dictWord.id] ? 'Review soon' : 'Add to review'}</button>` : '';
    const bmBtn = dictWord ? `<button type="button" class="plain" id="wp-bm">${isSavedSrc({ t: 'w', id: dictWord.id }) ? '★ Saved' : '☆ Save'}</button>` : '';
    const made = litParts(dictWord), tipHtml = (made ? `<span class="tip">${litHtml(made)}${made.why ? ` ${esc(made.why)}` : ''}</span>` : '') + (tip ? `<span class="tip">${esc(tip)}</span>` : '');
    if (found) {
      const { base, g, en } = found;
      const shownBase = base.replace(/^(der|die|das) /i, '');
      pop.innerHTML = `${g && ART[g] ? `<i class="chip ${g}">${ART[g]}</i>` : ''}<b>${esc(g && ART[g] ? shownBase : base)}</b><span class="en">${esc(en)}</span><button type="button" class="plain" id="wp-say">Hear</button>${addBtn}${bmBtn}<button type="button" class="plain" id="wp-x">Close</button>${tipHtml}`;
      $('wp-say').onclick = () => speak(base, true);
    } else {
      pop.innerHTML = `<b>${esc(raw)}</b><button type="button" class="plain" id="wp-say">Hear</button>${addBtn}${bmBtn}<button type="button" class="plain" id="wp-x">Close</button>${tipHtml}`;
      $('wp-say').onclick = () => speak(raw, true);
    }
    if (dictWord && $('wp-bm')) {
      $('wp-bm').onclick = () => {
        const added = toggleBookmark({ t: 'w', id: dictWord.id });
        $('wp-bm').textContent = added ? '★ Saved' : '☆ Save';
      };
    }
    if (dictWord && $('wp-add')) {
      $('wp-add').onclick = () => {
        const ws = S.w[dictWord.id]; S.w[dictWord.id] = ws ? Object.assign([...ws], { 1: NOW() }) : [0, NOW(), NOW(), 0, 0, 0];
        save(); hud();
        $('wp-add').textContent = 'Added';
        $('wp-add').disabled = true;
        toast('Added to due words');
      };
    }
    $('wp-x').onclick = () => { pop.hidden = true; };
    speak(raw, true);
  };
  $('read-view').querySelectorAll('.sq').forEach(box => {
    const qi = +box.dataset.qi, q = story.quiz[qi];
    box.querySelectorAll('[data-qo]').forEach(btn => btn.onclick = () => {
      if (savedQ[qi] !== undefined) return;
      const chosen = btn.dataset.qo, ok = chosen === q.a;
      savedQ[qi] = { chosen, ok };
      if (!ok && story.patterns[0] && PAT[story.patterns[0]]) {
        recordOutcome({ src: { t: 'p', id: story.patterns[0] }, key: 'story:' + story.id + ':' + qi, full: q.a, a: q.a }, false, chosen);
        save();
      }
      box.querySelectorAll('[data-qo]').forEach(x => { x.disabled = true; const cls = x.dataset.qo === q.a ? 'yes' : x === btn ? 'no' : ''; if (cls) x.classList.add(cls); });
      const why = box.querySelector('.sq-why'); why.hidden = false; why.textContent = (ok ? 'Right. ' : 'Not quite. ') + q.why;
      if (Object.keys(savedQ).length === story.quiz.length) {
        const sc = Object.values(savedQ).filter(x => x.ok).length;
        const prev = S.stories[story.id];
        const prevScore = prev?.done ? prev.score : 0;
        const gain = Math.max(0, sc - prevScore) * 20;
        if (NOW() - (prev?.at || 0) > DAY_MS / 2) { readStory(S, story, looked, NOW()); addStrandMinutes(S, devId, 'i', Math.max(2, story.minutes || 2)); }
        S.stories[story.id] = { done: true, score: Math.max(sc, prevScore), at: NOW() };
        if (gain > 0) recordDevXp(gain);
        S.xp += gain; save(); hud(); drawStrip();
        if (gain) toast(`+${gain} XP`);
        $('read-view').querySelector('.story-quiz').insertAdjacentHTML('beforeend', quizEnd()); wireEnd();
        bring($('read-view').querySelector('.quiz-end'), { block: 'nearest', behavior: 'smooth' });
      }
    });
  });
}

/* ================= Words ================= */
let wLv = 'All', wPos = 'All', wSt = 'All', wLimit = 180;
const wrow = w => `<div class="w-row"><button type="button" class="w" data-w="${esc(w.id)}"><span lang="de">${w.g ? `<i class="chip ${w.g}">${w.g === 'p' ? 'die' : ART[w.g]}</i> ` : ''}${esc(w.de)}${w.pl && w.pl !== '-' ? ` <small>${esc(w.pl)}</small>` : ''}${S.saved.w.includes(w.id) ? '<span class="w-star" aria-label="Saved">★</span>' : ''}</span><span class="en">${esc(w.en)}${w.note ? `<small class="w-note">${esc(w.note)}</small>` : ''}</span></button><button type="button" class="w-say" data-wsay="${esc(w.id)}" title="Hear pronunciation" aria-label="Hear ${esc(w.de)}">${VOL_ICON_ON}</button></div>`;
const known = w => (S.w[w.id]?.[0] ?? 0) >= 3;
function openWordSheet(w) {
  const b = S.w[w.id]?.[0] ?? -1, saved = isSavedSrc({ t: 'w', id: w.id }), ex = getWordExample(w), l = literalOf(w), note = w.note && noteBeside(w.note, l);
  openSheet(`<h2 id="s-title">${w.g ? `<i class="chip ${w.g}">${w.g === 'p' ? 'die' : ART[w.g]}</i> ` : ''}${esc(w.de)}${w.pl && w.pl !== '-' ? ` <small style="font-size:.6em;font-weight:500;color:var(--soft)">die ${esc(w.pl)}</small>` : ''}</h2>
    <p class="lead">${esc(w.en)}</p>
    ${l ? `<div class="lit-row">${litHtml(l)}${l.why ? `<p class="why">${esc(l.why)}</p>` : ''}</div>` : ''}${note ? `<p>${esc(note)}</p>` : ''}
    <p class="badge">${esc(w.level)} · ${esc(w.theme)}</p>
    ${ex ? `<div class="word-ex"><p class="word-ex-de" lang="de">${hl(ex.marked)}</p><p class="word-ex-en">${esc(ex.en)}${ex.fromStory ? ` · <em>From “${esc(ex.source)}”</em>` : ''}</p></div>` : ''}
    <div class="pips" aria-label="Word strength ${Math.max(0, b)} of 6">${[...Array(6)].map((_, i) => `<i class="${i < b ? 'on' : 'gap'}"></i>`).join('')}</div>
    <div class="row">
      <button class="btn" id="ws-say" type="button">Hear</button>
      ${ex ? '<button class="btn alt only-wide" id="ws-say-ex" type="button">Hear sentence</button>' : ''}
      <button class="btn alt" id="ws-slow" type="button">Slow</button>
      <button class="btn alt" id="ws-bm" type="button">${saved ? '★ Saved' : '☆ Save'}</button>
      <button class="btn alt" id="ws-know" type="button">${known(w) ? 'Reset progress' : 'I know this'}</button>
      <button class="btn alt" id="s-close" type="button">Close</button>
    </div>`, 0);
  $('ws-say').onclick = () => speak(sayOf(w), true, 0.95);
  if ($('ws-say-ex') && ex) $('ws-say-ex').onclick = $('sheet-in').querySelector('.word-ex').onclick = () => speak(ex.de, true, 0.92);
  $('ws-slow').onclick = () => speak(sayOf(w), true, 0.65);
  $('ws-bm').onclick = () => {
    const on = toggleBookmark({ t: 'w', id: w.id });
    $('ws-bm').textContent = on ? '★ Saved' : '☆ Save';
    if (viewNow === 'words') drawWords();
  };
  $('ws-know').onclick = () => {
    if (known(w)) delete S.w[w.id];
    else S.w[w.id] = [4, NOW() + 7 * 24 * HOUR, NOW(), S.w[w.id]?.[3] || 0, 13, 5];
    save(); hud(); openWordSheet(w);
    if (viewNow === 'words') drawWords();
  };
}
function drawWords() {
  if (app.matches) return wordHub();
  $('word-list').classList.remove('hub');
  const q = fold($('find').value || ''), met = Object.keys(S.w).length, k = WORDS.filter(known).length, now = NOW();
  $('word-sum').textContent = `${WORDS.length.toLocaleString('en')} words in ${THEMES.length} themes. You have met ${met} and know ${k} of them well. Tap one for details.`;
  $('word-levels').innerHTML = ['All', 'A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<button type="button" class="pill ${wLv === l ? 'on' : ''}" data-wlv="${l}">${l}</button>`).join('');
  $('word-pos').innerHTML = [['All', 'All'], ['n', 'Nouns'], ['v', 'Verbs'], ['p', 'Phrases'], ['o', 'Other']].map(([id, lb]) => `<button type="button" class="pill ${wPos === id ? 'on' : ''}" data-wpos="${id}">${lb}</button>`).join('');
  $('word-status').innerHTML = ['All', 'Due', 'Saved', 'Known', 'New'].map(l => `<button type="button" class="pill ${wSt === l ? 'on' : ''}" data-wst="${l}">${l}</button>`).join('');
  const dueN = WORDS.filter(w => S.w[w.id] && S.w[w.id][1] <= now).length;
  $('drill-due-words').hidden = !dueN; $('drill-due-words').textContent = `Drill ${dueN} due word${dueN === 1 ? '' : 's'}`;
  if ($('drill-saved-words')) $('drill-saved-words').hidden = S.saved.w.length === 0;
  const pass = w => {
    if (wLv !== 'All' && w.level !== wLv) return false;
    if (wPos !== 'All' && w.pos !== wPos) return false;
    if (wSt === 'Due' && !(S.w[w.id] && S.w[w.id][1] <= now)) return false;
    if (wSt === 'Saved' && !S.saved.w.includes(w.id)) return false;
    if (wSt === 'Known' && !known(w)) return false;
    if (wSt === 'New' && S.w[w.id]) return false;
    return true;
  };
  if (q || wLv !== 'All' || wPos !== 'All' || wSt !== 'All') {
    const hit = WORDS.filter(w => pass(w) && (!q || fold(w.de).includes(q) || fold(w.pl || '').includes(q) || w.en.toLowerCase().includes($('find').value.trim().toLowerCase())));
    const shown = hit.slice(0, wLimit);
    const more = hit.length > wLimit ? `<div class="word-more"><button type="button" class="btn alt" id="word-more">Show more (${hit.length - wLimit} left)</button></div>` : '';
    $('word-list').innerHTML = hit.length ? `<p class="lead">${hit.length > wLimit ? `Showing ${shown.length} of ${hit.length}` : hit.length} matching word${hit.length === 1 ? '' : 's'}</p><div class="wl">${shown.map(wrow).join('')}</div>${more}` : '<p class="lead">No word matches. Try fewer filters.</p>';
    return;
  }
  const open = new Set([...$('word-list').querySelectorAll('details[open]')].map(d => +d.dataset.t));
  if (!$('word-list').children.length || !$('word-list').querySelector('details')) open.add(0);
  $('word-list').innerHTML = THEMES.map((t, i) => {
    const n = t.words.filter(known).length;
    return `<details class="theme" data-t="${i}" ${open.has(i) ? 'open' : ''}><summary><b>${esc(t.name)}</b><span>${t.level}</span><span class="bar" aria-hidden="true"><i style="width:${n / t.words.length * 100}%"></i></span><span>${n} of ${t.words.length}</span></summary><button class="plain" type="button" data-drill="${i}">Drill these words</button><div class="wl">${open.has(i) ? t.words.map(wrow).join('') : ''}</div></details>`;
  }).join('');
  $('word-list').querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => { const l = d.querySelector('.wl'); if (d.open && !l.children.length) l.innerHTML = THEMES[d.dataset.t].words.map(wrow).join(''); }));
}
$('find').oninput = () => { wLimit = 180; drawWords(); Pager.first($('word-list')); };
$('word-levels').onclick = e => { const b = e.target.closest('[data-wlv]'); if (b) { wLv = b.dataset.wlv; wLimit = 180; drawWords(); } };
$('word-pos').onclick = e => { const b = e.target.closest('[data-wpos]'); if (b) { wPos = b.dataset.wpos; wLimit = 180; drawWords(); } };
$('word-status').onclick = e => { const b = e.target.closest('[data-wst]'); if (b) { wSt = b.dataset.wst; wLimit = 180; drawWords(); } };
$('drill-due-words').onclick = () => { S.focus = 'due-words'; save(); playNow(); };
$('drill-gender-words').onclick = () => { S.focus = 'gender-words'; save(); playNow(); };
if ($('drill-saved-words')) $('drill-saved-words').onclick = () => { S.focus = 'saved'; save(); playNow(); };
$('word-list').onclick = e => {
  const to = e.target.closest('[data-open],[data-theme]'); if (to) return hubGo('words', to.dataset.open || to.dataset.theme); if (e.target.closest('[data-genders]')) return $('drill-gender-words').click();
  if (e.target.closest('#word-more')) { wLimit += 180; return drawWords(); }
  const ws = e.target.closest('[data-wsay]');
  if (ws) { e.stopPropagation(); speak(sayOf(WORD[ws.dataset.wsay]), true); return; }
  const w = e.target.closest('[data-w]'), d = e.target.closest('[data-drill]');
  if (w) openWordSheet(WORD[w.dataset.w]);
  if (d) { S.focus = 't:' + d.dataset.drill; save(); playNow(); }
};

/* ================= Tables & Interactive Labs ================= */
const labState = { det: 'def', cas: 'n', g: 'r', adj: 'groß', nounIdx: 0, verb: 'sprechen', verbQuery: '' };
function drawLabs() {
  const d = declinePhrase(labState.det, labState.cas, labState.g, labState.adj, labState.nounIdx);
  const v = conjugateFull(labState.verb);
  const allVerbs = uniq(['sein', 'haben', 'werden', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'mögen', 'wissen', 'tun', ...REG.map(x => x[0]), ...STEM.map(x => x[0]), ...STRONG.filter(x => !x.inf.includes(' ')).map(x => x.inf)]).sort(ABC);
  const vq = fold(labState.verbQuery || '');
  const verbList = vq ? allVerbs.filter(inf => {
    const info = conjugateFull(inf);
    return fold(inf).includes(vq) || fold(info.en).includes(vq);
  }) : allVerbs;
  const shownVerbs = verbList.length ? verbList : allVerbs;
  const vPatId = verbPatternId(labState.verb);
  const pPatId = d.patternId || (labState.det === 'none' ? 'a3' : labState.det === 'def' ? 'a1' : 'a2');
  $('lab-area').innerHTML = `<div class="labs-grid">
    <div class="lab" data-seg="phrase">
      <div class="lab-head"><h2>Build a phrase</h2><div class="lab-acts"><button type="button" class="btn alt" id="lab-say">Hear it</button><button type="button" class="btn alt" id="lab-drill-phrase">Drill this</button></div></div>
      <div class="lab-out ${labState.g}">
        <span>${esc(d.caseLabel)}</span>
        <div class="lab-phrase">${d.det ? esc(d.det) + ' ' : ''}${esc(d.adjBase)}<u>${esc(d.adjEnd)}</u> ${esc(d.noun)}</div>
        <div class="lab-sent">${esc(d.sentence)}</div>
        <span>${esc(d.why)}</span>
      </div>
      <div class="lab-controls">
        <div class="lab-row"><span class="lbl">Article</span>${[['def', 'der/die/das'], ['indef', 'ein/keine'], ['poss', 'mein'], ['none', 'none']].map(([k, l]) => `<button type="button" class="pill ${labState.det === k ? 'on' : ''}" data-ld="det:${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Case</span>${[['n', 'Nom'], ['a', 'Acc'], ['d', 'Dat'], ['g', 'Gen']].map(([k, l]) => `<button type="button" class="pill ${labState.cas === k ? 'on' : ''}" data-ld="cas:${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Gender</span>${[['r', 'der'], ['e', 'die'], ['s', 'das'], ['p', 'plural']].map(([k, l]) => `<button type="button" class="pill ${labState.g === k ? 'on' : ''}" data-ld="g:${k}">${l}</button>`).join('')}</div>
        <div class="lab-row"><span class="lbl">Words</span>
          <select id="lab-adj" aria-label="Adjective">${ADJ.map(([a]) => `<option value="${a}" ${a === labState.adj ? 'selected' : ''}>${a}</option>`).join('')}</select>
          <select id="lab-noun" aria-label="Noun">${NOUNS.map((x, i) => `<option value="${i}" ${i === labState.nounIdx ? 'selected' : ''}>${ART[x.g]} ${x.n}</option>`).join('')}</select>
        </div>
      </div>
    </div>
    <div class="lab" data-seg="verb">
      <div class="lab-head">
        <h2>Build a verb</h2>
        <div class="lab-acts"><button type="button" class="btn alt" id="lab-verb-say">Hear it</button><button type="button" class="btn alt" id="lab-drill-verb">Drill family</button></div>
      </div>
      <div class="lab-verb-pick">
        <input id="lab-verb-find" class="search-in" type="search" value="${esc(labState.verbQuery)}" autocomplete="off" spellcheck="false" placeholder="Find a verb" aria-label="Filter verbs">
        <select id="lab-verb" aria-label="Choose verb">${shownVerbs.map(inf => `<option value="${inf}" ${inf === labState.verb ? 'selected' : ''}>${inf}</option>`).join('')}</select>
      </div>
      <p class="lead">${esc(v.inf)}, ${esc(v.en)}. ${esc(v.family)}.</p>
      <div class="mini-grid">
        ${['ich', 'du', 'er', 'wir', 'ihr', 'sie'].map((p, i) => `<div><span>${p}</span><b>${esc(v.present[i])}</b></div>`).join('')}
      </div>
      <div class="mini-grid stacked">${[['past', v.past[0]], ['perfect', v.perfect], ['would', v.konj2]].map(([k, x]) => `<div><span>${k}</span><b>${esc(x)}</b></div>`).join('')}</div>
      ${v.imperative && v.imperative !== '—' ? `<div class="verb-imp"><span>imperative</span><b>${esc(v.imperative)}</b></div>` : ''}
      <div>
        <div class="slot-demo">
          <div class="slot-box"><small>first slot</small>${esc(v.bracket[0])}</div>
          <div class="slot-box v"><small>verb second</small>${esc(v.bracket[1])}</div>
          <div class="slot-box"><small>middle</small>${esc(v.bracket[2])}</div>
          <div class="slot-box v"><small>verb at the end</small>${esc(v.bracket[3])}</div>
        </div>
        <div class="slot-demo" style="margin-top:6px">
          <div class="slot-box"><small>connector</small>${esc(v.sub[0])}</div>
          <div class="slot-box"><small>middle</small>${esc(v.sub[1])}</div>
          <div class="slot-box v"><small>verb at the end</small>${esc(v.sub[2])}</div>
        </div>
      </div>
    </div>
  </div>`;
  setSeg($('v-tables'));
  $('lab-area').querySelectorAll('[data-ld]').forEach(b => b.onclick = () => {
    const [k, val] = b.dataset.ld.split(':');
    labState[k] = val;
    if (k === 'g' && val !== 'p' && NOUNS[labState.nounIdx]?.g !== val) {
      const idx = NOUNS.findIndex(x => x.g === val);
      if (idx >= 0) labState.nounIdx = idx;
    }
    drawLabs();
  });
  $('lab-adj').onchange = e => { labState.adj = e.target.value; drawLabs(); };
  $('lab-noun').onchange = e => {
    labState.nounIdx = +e.target.value;
    if (labState.g !== 'p' && NOUNS[labState.nounIdx]) labState.g = NOUNS[labState.nounIdx].g;
    drawLabs();
  };
  $('lab-verb').onchange = e => { labState.verb = e.target.value; drawLabs(); };
  $('lab-verb-find').oninput = e => {
    const pos = e.target.selectionStart;
    labState.verbQuery = e.target.value;
    const q = fold(labState.verbQuery);
    const hits = q ? allVerbs.filter(inf => fold(inf).includes(q) || fold(conjugateFull(inf).en).includes(q)) : allVerbs;
    if (hits.length && !hits.includes(labState.verb)) labState.verb = hits[0];
    drawLabs();
    const inp = $('lab-verb-find');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  };
  $('lab-say').onclick = () => speak(d.sentence, true);
  $('lab-verb-say').onclick = () => speak(`${v.inf}, er ${v.present[2]}, ${v.past[0]}, ${v.perfect.replace(/ \(.*?\)/, '')}`, true);
  $('lab-drill-phrase').onclick = () => { if (PAT[pPatId]) { S.focus = 'p:' + pPatId; save(); playNow(); } };
  $('lab-drill-verb').onclick = () => { if (PAT[vPatId]) { S.focus = 'p:' + vPatId; save(); playNow(); } };
}

const TABLES = [
  { id: 'art', t: 'the, a, my', n: 'Same letters everywhere: r, e, s (Nom); n, e, s (Acc); m, r, m, n (Dat); s, r, s, r (Gen).', gh: 1, h: ['', 'der', 'die', 'das', 'plural'], r: [['Subject (Nom)', 'de*r*', 'di*e*', 'da*s*', 'di*e*'], ['Object (Acc)', 'de*n*', 'di*e*', 'da*s*', 'di*e*'], ['Dative', 'de*m*', 'de*r*', 'de*m*', 'de*n* (+ n)'], ['Genitive', 'de*s* (+ s)', 'de*r*', 'de*s* (+ s)', 'de*r*'], ['ein · Nom', 'ein', 'ein*e*', 'ein', 'mein*e*'], ['ein · Acc', 'eine*n*', 'ein*e*', 'ein', 'mein*e*'], ['ein · Dat', 'eine*m*', 'eine*r*', 'eine*m*', 'meine*n*'], ['ein · Gen', 'eine*s*', 'eine*r*', 'eine*s*', 'meine*r*']] },
  { id: 'adj', t: 'Adjective endings', n: 'After der: -e or -en. After ein: show the missing gender ending. Alone: borrow der/die/das.', gh: 1, h: ['', 'der', 'die', 'das', 'plural'], r: [['der … Nom', 'gut*e*', 'gut*e*', 'gut*e*', 'gut*en*'], ['der … Acc', 'gut*en*', 'gut*e*', 'gut*e*', 'gut*en*'], ['der … Dat', 'gut*en*', 'gut*en*', 'gut*en*', 'gut*en*'], ['ein … Nom', 'gut*er*', 'gut*e*', 'gut*es*', 'gut*en*'], ['ein … Acc', 'gut*en*', 'gut*e*', 'gut*es*', 'gut*en*'], ['ein … Dat', 'gut*en*', 'gut*en*', 'gut*en*', 'gut*en*'], ['Alone · Nom', 'gut*er*', 'gut*e*', 'gut*es*', 'gut*e*'], ['Alone · Acc', 'gut*en*', 'gut*e*', 'gut*es*', 'gut*e*'], ['Alone · Dat', 'gut*em*', 'gut*er*', 'gut*em*', 'gut*en*']] },
  { id: 'pron', t: 'Pronouns', n: 'Object -ch, dative -r. The er row mirrors der, den, dem.', h: ['', 'Nom', 'Acc', 'Dat', 'Possessive'], r: [['I', 'ich', 'mi*ch*', 'mi*r*', 'mein'], ['you', 'du', 'di*ch*', 'di*r*', 'dein'], ['he', 'e*r*', 'ih*n*', 'ih*m*', 'sein'], ['she', 'si*e*', 'si*e*', 'ih*r*', 'ihr'], ['it', 'e*s*', 'e*s*', 'ih*m*', 'sein'], ['we', 'wi*r*', 'uns', 'uns', 'unser'], ['you all', 'ihr', 'eu*ch*', 'eu*ch*', 'euer'], ['they', 'si*e*', 'si*e*', 'ihne*n*', 'ihr'], ['you (formal)', 'Si*e*', 'Si*e*', 'Ihne*n*', 'Ihr']] },
  { id: 'verbs', t: 'Verbs, present', n: 'One ending per person. Modals drop it for ich and er.', h: ['', 'machen', 'schlafen', 'können', 'haben', 'sein'], r: [['ich', 'mach*e*', 'schlaf*e*', 'kann', 'hab*e*', 'bin'], ['du', 'mach*st*', 'schläf*st*', 'kann*st*', 'ha*st*', 'bi*st*'], ['er, sie, es', 'mach*t*', 'schläf*t*', 'kann', 'ha*t*', 'is*t*'], ['wir', 'mach*en*', 'schlaf*en*', 'könn*en*', 'hab*en*', 'sind'], ['ihr', 'mach*t*', 'schlaf*t*', 'könn*t*', 'hab*t*', 'sei*d*'], ['sie, Sie', 'mach*en*', 'schlaf*en*', 'könn*en*', 'hab*en*', 'sind']] },
  { id: 'preps', t: 'Prepositions & case', n: 'Four groups cover almost every German preposition.', h: ['Case', 'Prepositions'], r: [['Accusative (DOGFU)', 'durch, für, gegen, ohne, um, bis'], ['Dative', 'aus, bei, mit, nach, seit, von, zu, gegenüber'], ['Two-way (wohin=Acc, wo=Dat)', 'an, auf, hinter, in, neben, über, unter, vor, zwischen'], ['Genitive', 'wegen, trotz, während, statt, aufgrund, anhand, infolge, innerhalb, außerhalb, mithilfe']], nolit: 1 },
  { id: 'conn', t: 'Connectors & word order', n: 'Sort every connector into Pos 0, Pos 1, or Verb End.', h: ['Type', 'Connectors', 'Verb position'], r: [['Pos 0 (ADUSO)', 'und, aber, oder, denn, sondern', 'Unchanged (Subject + Verb)'], ['Pos 1 (adverbial)', 'deshalb, trotzdem, dann, dennoch, allerdings, hingegen, infolgedessen', 'Immediately after connector'], ['Subordinator', 'weil, dass, wenn, ob, obwohl, damit, bevor, nachdem, als, indem, sofern, zumal, obgleich', 'At the VERY END'], ['Two-part', 'entweder…oder, weder…noch, sowohl…als auch, zwar…aber, je…desto', 'Paired across clauses']], nolit: 1 },
  { id: 'pref', t: 'Verb prefixes', n: 'Separable vs inseparable vs dual prefixes.', h: ['Kind', 'Prefixes', 'Perfekt ge-'], r: [['Inseparable (unstressed)', 'be-, ge-, er-, ver-, ent-, zer-, emp-, miss-', 'NO ge- (verkauft)'], ['Separable (stressed)', 'ab-, an-, auf-, aus-, ein-, mit-, vor-, weg-, zu-, zurück-, fern-', 'ge- inside (aufgemacht)'], ['Dual (meaning changes!)', 'durch-, über-, um-, unter-, wieder-', 'Stressed = splits; unstressed = glued']], nolit: 1 },
  { id: 'part', t: 'Flavour particles', n: 'Small words that add warmth and nuance to everyday German.', h: ['Particle', 'Nuance', 'Example'], r: [['mal', 'Softens a request ("just")', 'Komm mal her!'], ['doch', 'Contradicts / urges ("yes! / do!")', 'Setz dich doch!'], ['ja', 'Shared knowledge ("as you know")', 'Du weißt ja, dass…'], ['halt / eben', 'Shrug ("just how it is")', 'Das ist halt so.'], ['denn', 'Warms up a question', 'Was machst du denn?'], ['wohl', 'Guess / probably', 'Er ist wohl krank.']], nolit: 1 },
  { id: 'mood', t: 'Passive & Konjunktiv', n: 'Core templates for actions, politeness, and news reports.', h: ['Form', 'Formula', 'Example'], r: [['Passive (present)', 'wird + PP', 'Das Haus wird gebaut.'], ['Passive (past)', 'wurde + PP', 'Es wurde 1990 gebaut.'], ['Passive (Perfekt)', 'ist + PP + worden', 'Es ist gebaut worden.'], ['Konjunktiv II (would)', 'würde + inf / hätte / wäre / könnte', 'Wenn ich Zeit hätte, käme ich.'], ['Konjunktiv I (news)', 'inf stem + -e (er sei, er habe)', 'Er sagt, er sei krank.']], nolit: 1 },
];
function drawTables() {
  drawLabs();
  if ($('table-list').children.length) return tableHub();
  $('table-tabs').innerHTML = TABLES.map(t => `<a href="#tb-${t.id}"><b>${t.t}</b></a>`).join('') + `<a href="#tb-strong"><b>Strong verbs (${STRONG.length})</b></a>`;
  const cell = (x, t) => { if (t.nolit) return hl(x); const m = x.match(/^(.*?)\*(.+?)\*(.*)$/); return m ? `<button type="button" class="cell" data-e="${m[2]}">${esc(m[1])}<u>${m[2]}</u></button>${esc(m[3])}` : esc(x); };
  const fams = { '1a': 'ei, ie, ie', '1b': 'ei, i, i', 2: 'ie, o, o', '3a': 'i, a, u', '3b': 'i, a, o', 4: 'e, a, o', 5: 'e, a, e', 6: 'a, u, a', 7: 'a, ie, a', x: 'Lone wolves & modals' };
  $('table-list').innerHTML = TABLES.map(t => `<div class="tb" id="tb-${t.id}"><h2>${t.t}</h2><p>${t.n}</p><div class="scroll"><table><thead><tr>${t.h.map((h, i) => `<th>${t.gh && i > 0 && i < 4 ? `<i class="chip ${'res'[i - 1]}">${h}</i>` : h}</th>`).join('')}</tr></thead><tbody>${t.r.map(r => `<tr>${r.map((x, i) => i ? `<td>${cell(x, t)}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div></div>`).join('') +
    `<div class="tb" id="tb-strong"><h2>Strong verbs by family</h2><p>${STRONG.length} verbs, grouped by how the vowel moves. * means it uses sein. Tap any row to open it in the verb lab.</p><input id="strong-find" class="search-in strong-find" type="search" autocomplete="off" spellcheck="false" placeholder="Filter strong verbs (German or English)" aria-label="Filter strong verbs"><p id="strong-empty" class="lead" hidden>No strong verbs match that search.</p>${Object.entries(fams).map(([c, n]) => `<div class="scroll fam"><table><thead><tr><th style="width:24%">${n}</th><th>er …</th><th>past</th><th>participle</th><th>meaning</th></tr></thead><tbody>${STRONG.filter(v => v.cls === c).map(v => `<tr data-load-verb="${esc(v.inf)}"><td>${v.inf}</td><td>${v.er}</td><td>${v.pret}</td><td>${v.part}${v.aux === 'ist' ? ' *' : ''}</td><td>${esc(v.en)}</td></tr>`).join('')}</tbody></table></div>`).join('')}</div>`;
  const sf = $('strong-find');
  if (sf) sf.oninput = () => {
    const q = fold(sf.value || '');
    let total = 0;
    $('tb-strong').querySelectorAll('.fam').forEach(fam => {
      let vis = 0;
      fam.querySelectorAll('tbody tr').forEach(tr => {
        const show = !q || fold(tr.textContent).includes(q);
        tr.hidden = !show;
        if (show) vis++;
      });
      fam.hidden = vis === 0;
      total += vis;
    });
    if ($('strong-empty')) $('strong-empty').hidden = total > 0;
  };
  $('table-list').onclick = e => {
    const tr = e.target.closest('tr[data-load-verb]');
    if (tr) {
      const inf = tr.dataset.loadVerb;
      labState.verb = inf;
      labState.verbQuery = '';
      drawLabs();
      if (app.matches) { setSeg($('v-tables'), 'verb'); toTop($('v-tables')); return; }
      $('lab-area').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const b = e.target.closest('.cell'); if (!b) return; const was = b.classList.contains('lit'), scope = b.closest('.tb'); scope.querySelectorAll('.cell').forEach(c => c.classList.toggle('lit', !was && c.dataset.e === b.dataset.e));
  };
  $('table-tabs').onclick = e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); const id = a.getAttribute('href').slice(1); if (app.matches) return hubGo('tables', id); showTable(id); $(id)?.scrollIntoView({ behavior: 'smooth' }); };
  showTable('tb-' + TABLES[0].id); tableHub();
}
/* A phone shows one table at a time */
function showTable(id) {
  $('table-list').querySelectorAll('.tb').forEach(t => t.classList.toggle('on', t.id === id));
  $('table-tabs').querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + id));
}

/* ================= Progress ================= */
let resetArmed = false;
function drawProgress() {
  const done = PATTERNS.filter(p => S.p[p.id]?.c).length;
  const weak = Object.entries(S.p).filter(([, s]) => s.n >= 5 && ones(s.h) / Math.max(1, s.h.length) < .82).sort((a, b) => ones(a[1].h) / a[1].h.length - ones(b[1].h) / b[1].h.length).slice(0, 6);
  const leeches = leechWords().slice(0, 6);
  const d = new Date(); d.setDate(d.getDate() - 7 * 11 - (d.getDay() + 6) % 7);
  const cal = []; for (let i = 0; i < 84; i++) {
    const k = dayKey(d), n = S.days[k] || 0, sh = !n && S.grace.used.includes(k);
    cal.push(d > new Date() ? '' : `<i class="${sh ? 'sh' : n > 100 ? 'c' : n > 40 ? 'b' : n ? 'a' : ''}" title="${sh ? `${k}: Streak shield used` : `${k}: ${n} answers`}"></i>`);
    d.setDate(d.getDate() + 1);
  }
  const lv = ['A1', 'A2', 'B1', 'B2', 'C1'].map(l => {
    const ps = PATTERNS.filter(p => p.level === l), ws = WORDS.filter(w => w.level === l);
    const a = ps.filter(p => S.p[p.id]?.c).length, b = ws.filter(w => strengthOf(S.w[w.id]) > 0).length;
    const pct = Math.round(((ps.length ? a / ps.length : 0) + (ws.length ? b / ws.length : 0)) * 50);
    return `<div class="set"><span class="lv"><b>${l}</b><small>${a} of ${ps.length} patterns, ${b} of ${ws.length} words</small></span><span class="bar"><i style="width:${pct}%"></i></span></div>`;
  }).join('');
  const radar = Object.entries(S.conf)
    .filter(([, v]) => v.n >= 3)
    .map(([k, v]) => {
      const rStr = v.r || '';
      const rate = rStr.length >= 4
        ? Math.round((rStr.length - ones(rStr)) / rStr.length * 100)
        : Math.round(v.miss / v.n * 100);
      return { k, rate, n: v.n };
    })
    .sort((a, b) => b.rate - a.rate).slice(0, 6);
  const topPairs = Object.entries(S.pairs).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const topMisses = Object.entries(S.misses).sort((a, b) => b[1].m - a[1].m || b[1].at - a[1].at).slice(0, 6);
  const hasTraps = topMisses.length > 0 || radar.length > 0;
  const tog = (k, name, note) => `<div class="set"><span>${name}<small>${note}</small></span><button type="button" data-set="${k}" aria-pressed="${S.set[k]}">${S.set[k] ? 'On' : 'Off'}</button></div>`;
  const mine = Object.entries(S.own).filter(([, x]) => x.de).sort((a, b) => b[1].at - a[1].at);
  const now = NOW();
  const dueNowP = Object.keys(S.p).filter(id => S.p[id].c && (S.p[id].due || 0) <= now).length;
  const dueNowW = WORDS.filter(w => S.w[w.id] && S.w[w.id][1] <= now).length;
  const dueCount = dueNowP + dueNowW + dueSents(S, now).length;
  const comingUp = [...Object.values(S.p).filter(p => p.c).map(p => p.due), ...WORDS.filter(w => S.w[w.id]).map(w => S.w[w.id][1]), ...Object.keys(S.s).filter(k => k[0] !== 'd').map(k => S.s[k][1])];
  const within = (from, to) => comingUp.filter(t => t > now + from * HOUR && t <= now + to * HOUR).length, due24 = within(0, 24), due7d = within(24, 168);
  const weakCount = weakPatterns().length + Object.keys(S.misses).length;
  const dailyDoneToday = S.daily && S.daily.day === dayKey() && S.daily.stage === 'done';
  const primaryAct = !dailyDoneToday ? ['daily', S.daily?.day === dayKey() && !untouched(S.daily) ? 'Continue today' : 'Start today'] : dueCount > 0 ? ['review', `Review ${dueCount} due`] : weakCount > 0 ? ['weak', `Drill ${weakCount} weak spots`] : ['mix', 'Keep playing'];
  const collector = PRINTS.map((p, idx) => {
    const matchingSeeds = S.posters.filter(s => getPrintMeta(s).baseId === p.id);
    const cnt = matchingSeeds.length;
    const latestSeed = cnt ? matchingSeeds.reduce((best, s) => s > best ? s : best, matchingSeeds[0]) : printNo(idx);
    const isActive = getPrintMeta(activePrintSeed()).baseId === p.id;
    const edMeta = getPrintMeta(latestSeed);
    const edBadge = edMeta.editionIndex > 0 ? `Ed ${edMeta.editionIndex + 1}` : cnt > 1 ? `×${cnt}` : '✓';
    if (cnt > 0) return `<button type="button" class="col-item" data-print="${latestSeed}" aria-label="Open ${esc(p.title)}"><img alt="" src="${printShot(latestSeed, 20, '0 0 400 500')}"><span class="col-meta"><b>${esc(p.title)}</b><small>${edBadge}</small></span></button>`;
    if (isActive) return `<button type="button" class="col-item active" data-curprint="1" aria-label="Open ${esc(p.title)}"><img alt="" src="${printShot(activePrintSeed(), S.fill, '0 0 400 500')}"><span class="col-meta"><b>${esc(p.title)}</b><small>${S.fill}/20</small></span></button>`;
    return `<div class="col-item locked"><img alt="" loading="lazy" src="${printShot(printNo(idx), 0, '0 0 400 500')}"><span class="col-meta"><b>${esc(p.title)}</b><small>${isOpen(p, done) ? 'Coming up' : `Crack ${p.need - done} more pattern${p.need - done > 1 ? 's' : ''}`}</small></span></div>`;
  }).join('');
  $('stats').innerHTML = `<div class="nums" data-seg="now"><div class="month"><b>${held(S)}</b>words learned${held(S) ? `. In a month you would still know about ${knownInAMonth(S)}` : ''}</div><div><b>${S.ans}</b>answers</div><div><b>${S.ans ? Math.round(S.ok / S.ans * 100) : 0}%</b>accuracy</div><div><b>${done}/${PATTERNS.length}</b>patterns</div><div><b>${Object.values(S.stories).filter(x => x.done).length}/${STORIES.length}</b>stories read</div><div><b>${streakDays()}</b>day streak</div></div>
  <div class="row" data-seg="now"><button class="btn" type="button" id="pg-primary" data-act="${primaryAct[0]}">${primaryAct[1]}</button><button class="btn alt" type="button" id="pg-checkup">Checkup</button><button class="btn alt" type="button" id="pg-place">Find my level</button></div>
  <div class="two">
    <div class="prog-card" data-seg="now"><h2>Your week</h2>${renderStrandsCard()}</div>
    <div class="prog-card" data-seg="now"><h2>Levels</h2><div>${lv}</div></div>
    <div class="prog-card" data-seg="practice"><h2>Upcoming reviews</h2>
      <div class="forecast"><div><b>${dueCount}</b><span>Due now</span></div><div><b>${due24}</b><span>Next 24h</span></div><div><b>${due7d}</b><span>Later this week</span></div></div>
      ${leeches.length ? `<div class="weak">${leeches.map(w => `<button type="button" data-leech="${esc(w.id)}"><span>${w.g ? `<i class="chip ${w.g}">${w.g === 'p' ? 'die' : ART[w.g]}</i> ` : ''}${esc(w.de)} · <small>${esc(w.en)}</small></span><b>${S.w[w.id][3]}× missed</b></button>`).join('')}</div><div class="row"><button type="button" class="btn alt" id="pg-leech-drill">Drill tricky words</button></div>` : '<p class="lead">No tricky words flagged yet. Repeatedly missed words show up here.</p>'}
    </div>
    <div class="prog-card${hasTraps || topPairs.length ? '' : ' none'}" data-seg="practice"><h2>What trips you up</h2>
      ${hasTraps ? `<div class="row"><button type="button" class="btn alt" id="pg-traps">Practise what trips me up</button></div>` : ''}
      <div>${radar.length ? radar.map(r => `<button type="button" class="radar-row" data-tag="${esc(r.k)}"><b>${esc(TAG_NAME[r.k] || r.k)}</b><span class="bar"><i style="width:${r.rate}%"></i></span><span>${r.rate}% missed →</span></button>`).join('') : '<p class="lead">Play a few cards and your blind spots show up here.</p>'}</div>
      ${topPairs.length ? `<p class="subhead">Top mix-ups</p><div class="pair-chips">${topPairs.map(([pair, cnt]) => `<span class="pair-chip">${esc(pair)}<small>${cnt}×</small></span>`).join('')}</div>` : ''}
      ${topMisses.length ? `<p class="subhead">Recurring traps</p><div class="miss-list">${topMisses.map(([mk, v]) => `<div class="miss-row"><button type="button" class="miss-go" data-miss-go="${esc(mk)}"><span>${esc(v.label || mk)}</span><small>${v.m}×</small></button><button type="button" class="miss-x" data-miss-x="${esc(mk)}" aria-label="Dismiss">×</button></div>`).join('')}</div>` : ''}
    </div>
    <div class="prog-card" data-seg="now"><h2>Last 12 weeks</h2><div class="cal-wrap"><div class="cal-days" aria-hidden="true"><span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span></span></div><div class="cal">${cal.join('')}</div></div><div class="cal-leg" aria-hidden="true"><span>Less</span><i></i><i class="a"></i><i class="b"></i><i class="c"></i><span>More</span><i class="sh" title="Streak shield used"></i><span>Shield</span></div></div>
    <div class="prog-card wide" data-seg="prints"><h2>Your prints</h2>
      <p class="lead">${S.posters.length ? `${S.posters.length} finished. There are ${PRINTS.length} landscapes in three editions each. Tap a finished one to download it or use it as your theme.` : 'Twenty colours finish a landscape.'} Learning something new prints ¼ colour (½ if you type, build or say it), cracking a pattern prints 1 more, and reviews don’t add ink.</p>
      <div class="collector-grid">${collector}</div>
    </div>
    <div class="prog-card" data-seg="practice"><h2>Your own sentences</h2>
      ${mine.length ? `<p class="lead">You wrote these. They come back as cards.</p><div class="miss-list">${mine.map(([id, x]) => `<div class="miss-row"><button type="button" class="miss-go" data-own-say="${id}"><span><span lang="de">${esc(x.de)}</span> <small>${esc(x.en)}</small></span></button><button type="button" class="miss-x" data-own-x="${id}" aria-label="Remove ${esc(x.de)}">×</button></div>`).join('')}</div>` : '<p class="lead">Nothing yet. This is optional: write something when you feel like it, and the corrected sentence comes back as a card.</p>'}
      <div class="row"><button type="button" class="btn alt" id="pg-write">Write something</button></div>
    </div>
    <div class="prog-card${weak.length ? '' : ' none'}" data-seg="practice"><h2>Weakest patterns</h2><div class="weak">${weak.length ? weak.map(([id, s]) => `<button type="button" data-weak="${id}"><span>${ttl(s.c ? PAT[id].title : PAT[id].teaser)}</span><b>${Math.round(ones(s.h) / s.h.length * 100)}%</b></button>`).join('') : '<p class="lead">Nothing is below 82% yet.</p>'}</div></div>
    <div class="prog-card" data-seg="set"><h2>Settings</h2><div>
      <div class="set"><span>Volume<small>Tones and the German voice</small></span><div class="vol-row"><input id="pg-vol" type="range" min="0" max="100" step="5" value="${S.set.sound ? S.set.vol : 0}" aria-label="Volume"><span class="vol-pct" id="pg-vol-pct">${S.set.sound ? S.set.vol : 0}%</span><button type="button" id="pg-vol-test">Test</button></div></div>
      ${tog('sound', 'Sounds', 'Tones for right and wrong')}
      ${tog('voice', 'German voice', voice ? 'Reads answers aloud' : 'No German voice found on this device')}
      ${tog('slow', 'Slow voice', 'Speaks at 0.7 speed')}
      <div class="set"><span>Typing cards<small>Off means tapping only, More means extra typing</small></span><button type="button" data-typemode>${{ off: 'Off', normal: 'Normal', more: 'More' }[S.set.typeMode]}</button></div>
      ${tog('speak', 'Speaking cards', canSpeechRec ? 'Say German words and phrases aloud using your microphone' : 'Not supported in this browser (try Chrome, Edge, or Safari)')}
      ${onRoad() && nextChat(S) ? `<div class="set"><span>Your day<small>${S.set.day === 'long' ? 'Reviews, new words, sentences and a conversation. As long as your daily goal.' : 'One short chat a day (A1–B1), around ten minutes.'}</small></span><button type="button" data-daykind>${S.set.day === 'long' ? 'Long run' : 'A chat'}</button></div>` : ''}
      <div class="set"><span>New words per day<small>${isChatDay(S) ? 'Outside the chats. ' : ''}${S.set.newWords ? 'Daily target' : 'Auto adds more when you get most right'} (${newWordsToday()} of ${newWordsGoal()} met today)</small></span><button type="button" data-newwords>${S.set.newWords || 'Auto'}</button></div>
      <div class="set"><span>Vocab level<small>Minimum level for new words in Mix</small></span><button type="button" data-wfloor>${S.wordFloor}</button></div>
      <div class="set"><span>Streak shields<small>${S.grace.shields} of 3 (earn 1 per finished print)</small></span><span class="badge">${S.grace.shields ? '🛡️'.repeat(S.grace.shields) : 'None'}</span></div>
      <div class="set"><span>Theme<small>Auto follows your device</small></span><button type="button" data-theme>${{ auto: 'Auto', light: 'Light', dark: 'Dark' }[S.set.theme]}</button></div>
      <div class="set"><span>Daily goal<small>${isChatDay(S) ? `When it goes well, up to ${plural(CHATS_A_DAY[S.set.goal], 'chat')} a day. In free practice: c` : 'C'}ards a day. ${S.set.goal} a day, every day, is roughly ${{ 15: '800', 30: '1,300', 50: '2,000', 100: '4,000' }[S.set.goal]} words in a year</small></span><button type="button" data-goal>${S.set.goal}</button></div>
      <div class="set"><span>Next card<small>After a right answer. By itself means once you have had time to read and the voice has finished. A wrong answer always waits</small></span><button type="button" data-auto>${S.set.auto ? 'By itself' : 'When I say'}</button></div>
    </div></div>
    <div class="prog-card" data-seg="set"><h2>Backup</h2>
      <p class="lead">${canCloud ? 'Your progress saves automatically to the cloud across every device you use. You can also copy it here as a backup of your own.' : saveOk ? 'Progress is saved in this browser. Copy it here to move it somewhere else.' : 'This browser blocks saving, so copy your progress before you leave.'}</p>
      <textarea class="io" id="io" aria-label="Progress data" spellcheck="false" placeholder="Copied progress goes here"></textarea>
      <div class="row">${canCloud ? '<button class="btn only-phone" type="button" id="pg-sync">Cloud save</button>' : ''}<button class="btn alt" type="button" data-io="copy">Copy progress</button><button class="btn alt" type="button" data-io="load">Load from the box</button><button class="btn alt" type="button" data-io="reset">${resetArmed ? 'Tap again to erase' : 'Erase progress'}</button></div>
    </div>
  </div>`;
  setSeg($('v-progress'));
}
$('stats').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'pg-place') return openPlacement();
  if (b.id === 'pg-checkup') { location.hash = 'checkup'; return; }
  if (b.dataset.extAudio) { addStrandMinutes(S, devId, 'i', +b.dataset.extAudio); save(); drawProgress(); toast(`${b.dataset.extAudio} minutes of listening added.`); return; }
  if (b.id === 'pg-sync') return openSync();
  if (b.id === 'pg-primary') { S.focus = ''; S.mode = b.dataset.act || 'mix'; save(); return playNow(); }
  if (b.id === 'pg-leech-drill') { S.focus = 'leech-words'; save(); return playNow(); }
  if (b.id === 'pg-traps') { S.focus = 'traps'; save(); return playNow(); }
  if (b.dataset.tag) { S.focus = 'tag:' + b.dataset.tag; save(); return playNow(); }
  if (b.dataset.missX) { delete S.misses[b.dataset.missX]; save(); drawProgress(); return; }
  if (b.dataset.missGo) {
    const mk = b.dataset.missGo;
    if (mk.startsWith('w:')) { const w = WORD[mk.slice(2)]; if (w) openWordSheet(w); return; }
    const pid = mk.split(':')[1];
    if (PAT[pid]) { S.focus = 'p:' + pid; save(); return playNow(); }
    return;
  }
  if (b.id === 'pg-write') { S.focus = ''; S.mode = 'write'; save(); return playNow(); }
  if (b.dataset.ownSay) { const x = S.own[b.dataset.ownSay]; if (x) speak(x.de, true); return; }
  if (b.dataset.ownX) { dropOwn(S, b.dataset.ownX); save(); drawProgress(); return; }
  if (b.dataset.leech) { const w = WORD[b.dataset.leech]; if (w) speak(withArt(w), true); return; }
  if (b.dataset.curprint) return openCurrentPrint();
  const { set, weak, io } = b.dataset;
  if (set) { S.set[set] = !S.set[set]; save(); hud(); drawProgress(); }
  if ('typemode' in b.dataset) { const o = ['off', 'normal', 'more']; S.set.typeMode = o[(o.indexOf(S.set.typeMode) + 1) % 3]; S.set.type = S.set.typeMode !== 'off'; save(); drawProgress(); }
  if ('newwords' in b.dataset) { const o = NEW_WORDS; S.set.newWords = o[(o.indexOf(S.set.newWords) + 1) % o.length]; save(); drawProgress(); }
  if ('wfloor' in b.dataset) { S.wordFloor = LEVEL_ORDER[(LEVEL_ORDER.indexOf(S.wordFloor) + 1) % LEVEL_ORDER.length]; if (untouched(todaysRun())) S.daily = null; save(); drawProgress(); }
  if ('daykind' in b.dataset) { S.set.day = S.set.day === 'long' ? 'chat' : 'long'; save(); drawProgress(); }
  if ('auto' in b.dataset) { S.set.auto = !S.set.auto; save(); drawProgress(); }
  if ('theme' in b.dataset) { const o = ['auto', 'light', 'dark']; S.set.theme = o[(o.indexOf(S.set.theme) + 1) % 3]; save(); applyTheme(); drawProgress(); }
  if ('goal' in b.dataset) { const o = [15, 30, 50, 100]; S.set.goal = o[(o.indexOf(S.set.goal) + 1) % 4]; save(); hud(); drawProgress(); }
  if (weak) sheet(PAT[weak], false);
  if (b.dataset.print) openPrint(+b.dataset.print);
  if (b.id === 'pg-vol-test') { tone(440, 0, .14, 'triangle', .1); if (voice) speak('So klingt die deutsche Stimme.', true); }
  if (io === 'copy') { const t = JSON.stringify(S); $('io').value = t; navigator.clipboard?.writeText(t).then(() => toast('Copied')).catch(() => { $('io').select(); toast('Select and copy'); }); }
  if (io === 'load') { let o; try { o = JSON.parse($('io').value); } catch { } if (!o || typeof o !== 'object' || !('ans' in o)) return toast('Not a valid saved progress text'); S = clean(o); parked = null; cur = null; findVoice(); save(); refresh(); toast('Progress loaded'); }
  if (io === 'reset') {
    if (!resetArmed) { resetArmed = true; drawProgress(); setTimeout(() => { resetArmed = false; if (viewNow === 'progress') drawProgress(); }, 4000); }
    else {
      resetArmed = false; const set = S.set; S = fresh(); S.set = set; queue = []; panels = []; parked = cur = null;
      for (const k in racks) delete racks[k];
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { }
      if (canCloud) {
        clearTimeout(syncTimer); syncTimer = 0; syncDirty = false;
        syncPush(false, true);
        drawPrint(); refresh(); toast(syncState === 'locked' ? 'Progress erased on this device. The cloud save is locked, so it stays as it was.' : 'Progress erased here and in the cloud');
      } else {
        drawPrint(); refresh(); toast('Progress erased');
      }
    }
  }
};
$('stats').addEventListener('input', e => {
  if (e.target.id !== 'pg-vol') return;
  const v = +e.target.value; S.set.vol = v; S.set.sound = v > 0;
  const pct = $('pg-vol-pct'); if (pct) pct.textContent = `${v}%`;
  hud();
});
$('stats').addEventListener('change', e => {
  if (e.target.id !== 'pg-vol') return;
  save(); if (S.set.sound && S.set.vol > 0) tone(440, 0, .09, 'triangle', .1);
});

/* ================= Checkup View & Shared Assessment Helpers (Engine v2) ================= */
let activeCheckup = null, activeFluency = null, ckPendingBoss = '';

function renderCTestTokens(ct, pfx = 'ct') {
  return ct.tokens.map(tok => {
    if (!tok.gap) return esc(tok.t);
    const g = tok.gap, w = Math.max(3, g.tail.length + 1.2);
    return `<span class="cgap"><b>${esc(g.head)}</b><input id="${pfx}-${g.idx}" data-cidx="${g.idx}" style="--w:${w}ch" maxlength="${g.tail.length + 4}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Complete ${esc(g.head)}"></span>`;
  }).join('');
}
function wireCTestEnter(root, submitBtn) {
  const inputs = [...root.querySelectorAll('input[data-cidx]')];
  inputs.forEach((inp, i) => {
    inp.onkeydown = e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (i + 1 < inputs.length) inputs[i + 1].focus();
        else submitBtn?.click();
      }
    };
  });
}
function markCTestUI(ct, res, pfx = 'ct') {
  for (const it of res.items) {
    const inp = $(`${pfx}-${it.idx}`); if (!inp) continue;
    inp.readOnly = true;
    inp.classList.add(it.ok ? 'is-ok' : 'is-no');
    if (!it.ok) inp.insertAdjacentHTML('afterend', `<span class="cgap-fix">${esc(it.want)}</span>`);
    else if (it.umlaut) inp.title = `Watch umlaut: ${it.want}`;
  }
}
function logGaps(items) { // right ones count as well, or every topic would look 100% missed. An empty gap is a word you don't know yet, not a mix-up
  const d = ensureDevSlot(S, devId);
  for (const { tag, ok, typed } of items) {
    if (!typed) continue;
    const c = S.conf[tag] ||= { n: 0, miss: 0, r: '' }, v = d.conf[tag] ||= { n: 0, miss: 0 };
    c.n++; v.n++;
    if (!ok) { c.miss++; v.miss++; }
    c.r = ((c.r || '') + (ok ? '1' : '0')).slice(-16);
  }
}
function recordCheckup(entry) {
  S.checkups ||= [];
  S.checkups.push({ at: NOW(), ...entry });
  S.checkups = S.checkups.slice(-40);
  save();
}
function renderStrandsCard() {
  const sum = strandSummary(S);
  const rows = [['l', 'Cards'], ['i', 'Listening and reading'], ['o', 'Speaking and writing'], ['f', 'Speed']];
  const links = NATIVE_AUDIO_LINKS.map(x => `<a href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.name)} <small>(${x.level})</small></b><small>${esc(x.note)}</small></a>`).join('');
  return `<p class="lead">${sum.totalMins ? `${sum.totalMins} min this week. ` : ''}${esc(sum.tip)}</p>
    <div class="strand-bars">${rows.map(([k, name]) => `<div class="strand-row"><b>${name}</b><span class="strand-track"><i style="width:${Math.min(100, sum.pct[k])}%"></i></span><span>${sum.totals[k]} min</span></div>`).join('')}</div>
    <div class="row ext-add"><span class="lead">Heard real German elsewhere?</span><button type="button" class="btn alt" data-ext-audio="15">+15 min</button><button type="button" class="btn alt" data-ext-audio="30">+30 min</button></div>
    <details class="ext-audio"><summary>Real German to listen to, by level</summary>${links}</details>`;
}

const CK_NAME = { ctest: 'Fill the gaps', eit: 'Listen and repeat', cold: 'Old words, new sentences', place: 'Level check' };
const orderStep = n => `step ${n} of 6, ${ORDER_STEP[n][0]}`;
function drawCheckup() {
  if (ckPendingBoss) { const lv = ckPendingBoss; ckPendingBoss = ''; return startBossExam(lv); }
  const host = $('ck-area'), v = $('v-checkup'), seg = v.dataset.at || 'hub';
  const list = [...(S.checkups || [])].reverse(), lastCt = list.find(c => c.kind === 'ctest'), tr = S.transfer || {}, asked = (tr.r || '').length, wpm = S.fluency?.bestWpm || 0;
  const elig = coldEligibility(S), early = !storyReady(S);
  const curLv = LEVEL_ORDER[Math.min(4, Math.max(LEVEL_IDX[S.wordFloor] || 0, maxUnlockedLevelIdx(S)))];
  $('ck-lead').textContent = !(LEVEL_IDX[S.wordFloor] || 0) && held(S) < CHECKUP_WORDS ? `New to German? Start with “${CK_NAME.eit}”. It begins with short sentences.` : 'Short tests with sentences you have never seen, and no hints.';

  const histRows = list.map(c => {
    const dt = new Date(c.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const detail = c.kind === 'cold' ? `${Math.round((c.pred || 0) * 100)}% expected` : c.kind === 'boss' ? (c.passed ? 'passed' : 'not passed yet') : c.kind === 'eit' && ORDER_STEP[c.stage] ? `word order: ${orderStep(c.stage)}` : c.lv || '';
    return `<div class="ck-hrow"><small>${dt}</small><b>${c.kind === 'boss' ? `${esc(c.lv)} exam` : CK_NAME[c.kind] || esc(c.kind)}</b><span>${esc(detail)}</span><b>${c.score ?? 0}%</b></div>`;
  }).join('') || '<p class="lead">Nothing here yet. Every test you finish is listed here, so you can see the change over the months.</p>';

  const metrics = [
    S.stageAt && ORDER_STEP[S.stage] && [`${S.stage} of 6`, `Word order: ${ORDER_STEP[S.stage][0]}`],
    asked && [`${Math.round(ones(tr.r) / asked * 100)}%`, `Old words in new sentences, ${Math.round((tr.pred || 0) * 100)}% expected`],
    lastCt && [`${lastCt.score}%`, `Last text with gaps, ${lastCt.lv}`],
    wpm && [wpm, 'Words a minute, your fastest'],
  ].filter(Boolean);
  const card = (name, mins, short, text, act) => `<div class="ck-card"><h3>${name}<small>${mins}</small></h3><p class="only-phone">${short}</p><p class="only-wide">${text}</p><div class="row">${act}</div></div>`;

  host.innerHTML = `<div data-seg="hub">
    ${metrics.length ? `<div class="ck-metrics">${metrics.map(([n, t]) => `<div class="ck-metric"><b>${n}</b><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
    <div class="ck-grid">
      ${card(CK_NAME.ctest, '3 min', 'Put back the missing half of every second word.', 'A short text you have not seen. Every second word has lost its second half, and you put it back. It shows how much you can read and how well you know the endings.', `<select id="ck-ct-lv" aria-label="Level of the text">${LEVEL_ORDER.map(l => `<option value="${l}"${l === curLv ? ' selected' : ''}>${l}</option>`).join('')}</select><button class="btn" id="ck-start-ct" type="button">Get a text</button>`)}
      ${card(CK_NAME.eit, '3 min', 'Hear a sentence, then say it back.', 'You hear a sentence once, wait two seconds, then say it or type it. You can only repeat word order you really have, so this shows how far you have got. It stops when the sentences get too long.', '<button class="btn" id="ck-start-eit" type="button">Start listening</button>')}
      ${card(CK_NAME.cold, '3 min', elig.ready ? '12 things you know, in sentences you don’t.' : `Opens once ${elig.need} words and patterns have stuck. You have ${elig.count}.`, `12 words and patterns you know, in sentences you have not seen, without hints. The result also decides how soon your words come back.${elig.ready ? '' : ` It opens once ${elig.need} of them have stuck, and you have ${elig.count}.`}`, `<button class="btn" id="ck-start-cold" type="button"${elig.ready ? '' : ' disabled'}>${elig.ready ? 'Ask me 12' : 'Not yet'}</button>`)}
      ${card('Say it three times', '4 min', 'One easy topic: 90 seconds, then 60, then 45.', `One easy topic, for 90 seconds, then 60, then 45. Telling the same thing again is what makes it quick.${early ? ' Three or four simple sentences are enough.' : ''}`, '<button class="btn" id="ck-start-fl" type="button">Give me a topic</button>')}
    </div>
    <div class="ck-boss"><h2>Level exams</h2><p class="only-phone">You need 75%, and at least 55% in each part.</p><p class="lead only-wide">A text with gaps, six sentences to repeat, and six questions without hints. 75% in total, and at least 55% in each part, opens the next level.</p><div class="row">${LEVEL_ORDER.map(l => `<button class="btn alt" type="button" data-boss="${l}">${l} exam${list.some(c => c.kind === 'boss' && c.lv === l && c.passed) ? ' ✓' : ''}</button>`).join('')}</div></div>
  </div>
  <div data-seg="history"><h2>Checkup history</h2><div class="ck-hist">${histRows}</div></div>`;
  setSeg(v, seg);
  $('ck-start-ct').onclick = () => startCTestRun($('ck-ct-lv').value);
  $('ck-start-eit').onclick = () => startEITRun();
  if (elig.ready) $('ck-start-cold').onclick = () => startColdAudit();
  $('ck-start-fl').onclick = () => {
    const pPool = FLUENCY_PROMPTS.filter(p => p.level === curLv);
    const pr = any(pPool.length ? pPool : FLUENCY_PROMPTS);
    activeCheckup = 'fluency';
    activeFluency = mountFluencySprint(host, {
      preset: 'full', title: pr.title, prompt: pr.prompt, cues: pr.cues, level: pr.level,
      askTutor: canCloud ? askTutor : null,
      onSaveOwn: (de, en) => { keepOwn(S, de, en, NOW()); save(); toast('Kept. It comes back as a card.'); },
      onFinish: ({ bestWpm, totalMins }) => {
        S.fluency.runs = (S.fluency.runs || 0) + 1;
        S.fluency.bestWpm = Math.max(S.fluency.bestWpm || 0, bestWpm);
        S.fluency.lastAt = NOW();
        addStrandMinutes(S, devId, 'f', totalMins);
        reward(true, 40, 2); save(); hud();
      },
      onClose: () => { activeFluency = null; activeCheckup = null; drawCheckup(); },
    });
  };
  host.querySelectorAll('[data-boss]').forEach(b => b.onclick = () => startBossExam(b.dataset.boss));
}

function startCTestRun(lv = 'A2') {
  activeCheckup = 'ctest';
  const pool = CTEST_PASSAGES.filter(p => p.level === lv);
  const ct = makeCTest(any(pool.length ? pool : CTEST_PASSAGES), { gaps: 20 });
  const host = $('ck-area');
  host.innerHTML = `<div class="ck-run">
    <div class="ck-head"><div><p class="ask"><span>${CK_NAME.ctest}, ${ct.level}</span><span>${ct.gaps.length} gaps</span></p><h2>${esc(ct.title)}</h2></div><button class="plain" id="ct-quit" type="button">Back</button></div>
    <p class="lead">The first sentence is whole. Type the missing half of each marked word. For ä, ö, ü and ß you can write ae, oe, ue and ss.</p>
    <div class="ctest-box" lang="de">${renderCTestTokens(ct, 'ckct')}</div>
    <div class="row"><button class="btn" id="ct-submit" type="button">Check</button></div>
    <div id="ct-res"></div>
  </div>`;
  wireCTestEnter(host, $('ct-submit'));
  $('ct-quit').onclick = () => { activeCheckup = null; drawCheckup(); };
  $('ct-submit').onclick = () => {
    const res = gradeCTest(ct, ct.gaps.map(g => $(`ckct-${g.idx}`)?.value || ''));
    markCTestUI(ct, res, 'ckct');
    logGaps(res.items);
    addStrandMinutes(S, devId, 'l', 3);
    recordCheckup({ kind: 'ctest', lv: ct.level, score: res.pct, tags: res.missedTags });
    $('ct-submit').parentElement.hidden = true;
    const tags = Object.entries(res.missedTags).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${TAG_NAME[t]} ${n}`).join(', ');
    $('ct-res').innerHTML = `<div class="card-note"><h3>${res.ok} of ${res.total} right</h3><p>${tags ? `Missed: ${esc(tags)}. You can practise these under Progress, “What trips you up”.` : 'Every gap right.'}</p><div class="row"><button class="btn" id="ct-done" type="button">Back to Checkup</button></div></div>`;
    $('ct-done').onclick = () => { activeCheckup = null; drawCheckup(); };
  };
}

/* two steps in a row without one good sentence: the rest would only be harder */
const tooHard = list => { const by = {}; for (const r of list) (by[r.stage] ??= []).push(r.score); const full = Object.values(by).filter(x => x.length > 1); return list.length % 2 === 0 && full.length > 1 && full.slice(-2).flat().every(n => n < 2); };
function startEITRun() {
  activeCheckup = 'eit';
  const items = pickEIT(S, { maxStage: 6, countPerStage: 2 });
  const results = [];
  let idx = 0, mode = 'type';
  const host = $('ck-area');
  const showItem = () => {
    if (idx >= items.length || tooHard(results)) {
      const stage = measureStage(results), next = ORDER_STEP[stage + 1];
      const avgPct = Math.round(results.reduce((a, b) => a + b.score, 0) / Math.max(1, items.length * 4) * 100);
      S.stage = stage; S.stageAt = NOW();
      addStrandMinutes(S, devId, 'l', 3);
      recordCheckup({ kind: 'eit', stage, score: avgPct });
      host.innerHTML = `<div class="ck-run">
        <h2>Word order: ${orderStep(stage)}</h2>
        <p class="lead"><b lang="de">${esc(ORDER_STEP[stage][1])}</b> ${esc(ORDER_STEP[stage][2])}</p>
        ${next ? `<p class="lead">Next comes: ${esc(next[0])}. <b lang="de">${esc(next[1])}</b> ${esc(next[2])} The sentences in your daily run stay close to these two steps.</p>` : ''}
        <div class="eit-list">${results.map(r => `<div class="eit-row ${r.score >= 3 ? 'pass' : r.score === 2 ? 'warn' : 'fail'}"><span class="eit-stage">${r.stage}</span><div><b lang="de">${esc(r.expected)}</b><br><small>${esc(r.got || '—')}${r.morphNote ? ' · ' + esc(r.morphNote) : !r.syntaxOk && r.score > 1 ? ' · word order slipped' : ''}</small></div><b>${r.score} of 4</b></div>`).join('')}</div>
        <div class="row"><button class="btn" id="eit-done" type="button">Back to Checkup</button></div>
      </div>`;
      $('eit-done').onclick = () => { activeCheckup = null; drawCheckup(); };
      return;
    }
    const it = items[idx];
    host.innerHTML = `<div class="ck-run">
      <div class="ck-head"><div><p class="ask"><span>${CK_NAME.eit}, ${idx + 1} of ${items.length}</span><span>Word order, step ${it.stage}</span></p><h2>Listen once, wait, repeat</h2></div><button class="plain" id="eit-quit" type="button">Back</button></div>
      <div class="eit-bar clear"><i id="eit-bar" style="width:100%"></i></div>
      <p class="lead" id="eit-state">You hear it once, and you do not see it.</p>
      <div class="row" id="eit-acts"><button class="btn" id="eit-play" type="button">Play it</button>${canSpeakNow() ? `<button class="btn alt" id="eit-mode" type="button">${mode === 'speak' ? 'Type instead' : 'Speak instead'}</button>` : ''}</div>
      <div id="eit-input-wrap" hidden>
        ${mode === 'speak'
          ? `<div class="speak-box"><button type="button" class="mic-btn" id="eit-mic">${MIC_ICON}<span>Tap to repeat</span></button><p class="speak-live" id="eit-live"></p></div>`
          : `<form class="typed long" id="eit-form"><input id="eit-in" lang="de" placeholder="Type what you heard…" autocomplete="off" spellcheck="false"><button class="btn" type="submit">Check</button></form>`}
      </div>
      <div id="eit-fb"></div>
    </div>`;
    let played = false;
    $('eit-quit').onclick = () => { stopSpeechRec(); activeCheckup = null; drawCheckup(); };
    if ($('eit-mode')) $('eit-mode').onclick = () => { mode = mode === 'speak' ? 'type' : 'speak'; showItem(); };
    const record = (resp, isSpoken) => {
      stopSpeechRec();
      const sc = scoreEIT(it, resp, { spoken: isSpoken });
      results.push({ stage: it.stage, ...sc });
      for (const id of ['eit-input-wrap', 'eit-acts', 'eit-state']) $(id).hidden = true;
      $('eit-fb').innerHTML = `<div class="card-note"><b>${sc.score} of 4${sc.syntaxOk ? ', word order right' : sc.score > 1 ? ', word order slipped' : ''}</b><p lang="de">${esc(it.de)}</p><small>${esc(it.en)}</small>${sc.morphNote ? `<small>${esc(sc.morphNote)}</small>` : ''}<div class="row"><button class="btn" id="eit-next" type="button">${idx + 1 < items.length ? 'Next sentence' : 'See the result'}</button></div></div>`;
      $('eit-next').onclick = () => { idx++; showItem(); };
    };
    $('eit-play').onclick = () => {
      if (played) return; played = true; $('eit-play').disabled = true;
      $('eit-state').textContent = 'Listening…';
      speakHVPT(it.de, it.level, idx, () => {
        if ($('eit-state')) $('eit-state').textContent = 'Keep it in your head…';
        const bar = $('eit-bar');
        if (bar) { bar.style.transition = 'width 2s linear'; bar.style.width = '0%'; }
        setTimeout(() => {
          if (!$('eit-input-wrap')) return;
          $('eit-state').textContent = mode === 'speak' ? 'Now say it.' : 'Now type it.';
          $('eit-input-wrap').hidden = false;
          if (mode === 'type') $('eit-in')?.focus({ preventScroll: true });
        }, 2000);
      });
    };
    if (mode === 'type' && $('eit-form')) $('eit-form').onsubmit = e => { e.preventDefault(); record($('eit-in').value, false); };
    if (mode === 'speak' && $('eit-mic')) $('eit-mic').onclick = () => {
      if (!SpeechRec) return;
      const r = activeRec = new SpeechRec();
      r.lang = 'de-DE'; r.interimResults = true; r.continuous = false;
      $('eit-live').textContent = 'Listening…';
      r.onresult = ev => {
        const last = ev.results[ev.results.length - 1];
        const t = last[0].transcript.trim();
        if ($('eit-live')) $('eit-live').textContent = t;
        if (last.isFinal) record(t, true);
      };
      r.onerror = () => { if ($('eit-live')) $('eit-live').textContent = 'I didn’t catch that. Tap again, or type instead.'; };
      try { r.start(); } catch {}
    };
  };
  showItem();
}

function startColdAudit() {
  activeCheckup = 'cold';
  const targets = sampleColdProbe(S, { count: 12, now: NOW() });
  const cards = targets.map(t => coldProbeCard(S, t)).filter(Boolean);
  const outcomes = [];
  let idx = 0;
  const host = $('ck-area');
  const nextCard = () => {
    if (idx >= cards.length) {
      const cal = calibrateFromProbe(S, outcomes, NOW());
      const predPct = Math.round(cal.expected * 100), realPct = Math.round(cal.actual * 100), gapPct = realPct - predPct;
      addStrandMinutes(S, devId, 'l', 3);
      recordCheckup({ kind: 'cold', score: realPct, pred: cal.expected, gap: cal.gap });
      const cls = gapPct < -12 ? 'no' : gapPct < -5 ? 'warn' : 'ok';
      host.innerHTML = `<div class="ck-run">
        <h2>${CK_NAME.cold}: ${outcomes.filter(o => o.ok).length} of ${outcomes.length} right</h2>
        <div class="gap-bars">
          <div class="gap-bar-row"><div class="gap-bar-head"><span>Expected</span><span>${predPct}%</span></div><div class="gap-track"><i style="width:${predPct}%"></i></div></div>
          <div class="gap-bar-row"><div class="gap-bar-head"><span>What you got</span><span>${realPct}%</span></div><div class="gap-track"><i class="${cls}" style="width:${realPct}%"></i></div></div>
        </div>
        <div class="card-note"><p>${cal.fitAfter < cal.fitBefore ? 'Your words will come back a little sooner from now on.' : cal.fitAfter > cal.fitBefore ? 'Your words can wait a little longer from now on.' : 'The timing of your reviews stays as it is.'}${cal.lapsed ? ` What you missed comes back ${cal.lapsed > 3 ? 'over the next three days' : 'today'}.` : ''}</p><div class="row"><button class="btn" id="ca-done" type="button">Back to Checkup</button></div></div>
      </div>`;
      $('ca-done').onclick = () => { activeCheckup = null; drawCheckup(); };
      return;
    }
    const c = cards[idx];
    host.innerHTML = `<div class="ck-run"><div class="ck-head"><b>${CK_NAME.cold}, ${idx + 1} of ${cards.length}</b><button class="plain" id="ca-quit" type="button">Stop</button></div><div class="card-shell" id="ca-shell"><div id="ca-card" class="card"></div></div></div>`;
    $('ca-quit').onclick = () => { activeCheckup = null; drawCheckup(); };
    const me = show($('ca-card'), c, ok => { outcomes.push({ src: c.src, pred: c.pred, ok }); return ''; }, true);
    me.next = () => { idx++; nextCard(); };
  };
  nextCard();
}

function startBossExam(lv) {
  activeCheckup = 'boss';
  const exam = buildBossExam(S, lv);
  const host = $('ck-area');
  let ctRes = null;
  const eitRes = [];
  let eitIdx = 0, pIdx = 0, pOk = 0;

  const showCT = () => {
    host.innerHTML = `<div class="ck-run"><div class="ck-head"><div><p class="ask"><span>${lv} exam, part 1 of 3</span><span>Counts 40%</span></p><h2>${esc(exam.ctest.title)}</h2></div><button class="plain" id="be-quit" type="button">Stop</button></div>
      <div class="ctest-box" lang="de">${renderCTestTokens(exam.ctest, 'bect')}</div>
      <div class="row"><button class="btn" id="be-ct-go" type="button">On to part 2</button></div></div>`;
    wireCTestEnter(host, $('be-ct-go'));
    $('be-quit').onclick = () => { activeCheckup = null; drawCheckup(); };
    $('be-ct-go').onclick = () => {
      ctRes = gradeCTest(exam.ctest, exam.ctest.gaps.map(g => $(`bect-${g.idx}`)?.value || ''));
      logGaps(ctRes.items);
      showEIT();
    };
  };
  const showEIT = () => {
    if (eitIdx >= exam.eit.length) return showProbes();
    const it = exam.eit[eitIdx];
    host.innerHTML = `<div class="ck-run"><div class="ck-head"><div><p class="ask"><span>${lv} exam, part 2 of 3</span><span>Sentence ${eitIdx + 1} of ${exam.eit.length}, counts 35%</span></p><h2>Listen once, wait, type</h2></div><button class="plain" id="be-quit" type="button">Stop</button></div>
      <div class="eit-bar clear"><i id="be-bar" style="width:100%"></i></div>
      <div class="row"><button class="btn" id="be-play" type="button">Play sentence</button></div>
      <form class="typed long" id="be-form" hidden><input id="be-in" lang="de" placeholder="Type what you heard…" autocomplete="off" spellcheck="false"><button class="btn" type="submit">Next</button></form>
      <div class="row"><button class="plain" id="be-skip" type="button">Skip</button></div></div>`;
    $('be-quit').onclick = () => { activeCheckup = null; drawCheckup(); };
    let played = false;
    $('be-play').onclick = () => {
      if (played) return; played = true; $('be-play').disabled = true;
      speakHVPT(it.de, it.level, eitIdx, () => {
        const bar = $('be-bar'); if (bar) { bar.style.transition = 'width 2s linear'; bar.style.width = '0%'; }
        setTimeout(() => { if ($('be-form')) { $('be-form').hidden = false; $('be-in')?.focus({ preventScroll: true }); } }, 2000);
      });
    };
    $('be-form').onsubmit = e => { e.preventDefault(); eitRes.push({ stage: it.stage, ...scoreEIT(it, $('be-in').value) }); eitIdx++; showEIT(); };
    $('be-skip').onclick = () => { eitRes.push({ stage: it.stage, score: 0, syntaxOk: false }); eitIdx++; showEIT(); };
  };
  const showProbes = () => {
    if (pIdx >= exam.probes.length) return showResult();
    const c = exam.probes[pIdx];
    host.innerHTML = `<div class="ck-run"><div class="ck-head"><b>${lv} exam, part 3 of 3: question ${pIdx + 1} of ${exam.probes.length}, counts 25%</b><button class="plain" id="be-quit" type="button">Stop</button></div><div id="be-card" class="card"></div></div>`;
    $('be-quit').onclick = () => { activeCheckup = null; drawCheckup(); };
    const me = show($('be-card'), c, ok => { if (ok) pOk++; return ''; }, true);
    me.next = () => { pIdx++; showProbes(); };
  };
  const showResult = () => {
    const eitAvg = eitRes.reduce((a, b) => a + b.score, 0) / Math.max(1, eitRes.length);
    const probePct = exam.probes.length ? Math.round(pOk / exam.probes.length * 100) : 0;
    const stage = measureStage(eitRes);
    const out = scoreBossExam(lv, { ctestPct: ctRes?.pct || 0, eitAvg, probePct, missedTags: ctRes?.missedTags || {}, stage }), road = onRoad() && !!nextChat(S);
    if (out.passed) {
      const nextLvIdx = LEVEL_IDX[out.nextLevel];
      const curIdx = LEVEL_IDX[S.wordFloor] || 0;
      if (nextLvIdx > curIdx) {
        const pre = { level: out.nextLevel, preCrackIds: PATTERNS.filter(p => LEVEL_IDX[p.level] <= LEVEL_IDX[lv]).map(p => p.id), preWordIds: WORDS.filter(w => LEVEL_IDX[w.level] <= LEVEL_IDX[lv]).map(w => w.id), routeIndex: Math.max(S.from || 0, ROUTE.findIndex(id => LEVEL_IDX[PAT[id].level] >= nextLvIdx)) };
        applyPlacement(S, pre, NOW());
        S.wordFloor = out.nextLevel;
      }
      if (stage > (S.stage || 1)) { S.stage = stage; S.stageAt = NOW(); }
      sfx.win();
    }
    recordCheckup({ kind: 'boss', lv, score: out.weighted, passed: out.passed, stage, tags: out.missedTags });
    addStrandMinutes(S, devId, 'l', 5);
    host.innerHTML = `<div class="ck-run">
      <h2>${out.passed ? `${lv} exam passed` : `${lv} exam: ${out.weighted}%`}</h2>
      <p class="lead">${esc(out.reason)}${road && onRoad() ? ` The ${S.wordFloor} chats are open now.` : road && !onRoad() ? ' The short chats are behind you: from now on your day is the long run, with new words in whole sentences. The chats you had stay under Read.' : ''}</p>
      <div class="ck-metrics">
        <div class="ck-metric"><b>${out.sections.ctestPct}%</b><span>Text with gaps, counts 40%</span></div>
        <div class="ck-metric"><b>${out.sections.eitPct}%</b><span>Listen and repeat, counts 35%</span></div>
        <div class="ck-metric"><b>${out.sections.probePct}%</b><span>Questions without hints, count 25%</span></div>
      </div>
      ${canCloud ? `<div class="card-note"><h3>If you like: write a little</h3><p>${esc(exam.writeTask)}</p><textarea id="be-write" rows="3" lang="de" class="fluency-in" placeholder="Schreib hier…"></textarea><div class="row"><button class="btn alt" id="be-ai-go" type="button">Check my writing</button></div><div id="be-ai-out"></div></div>` : ''}
      <div class="row"><button class="btn" id="be-done" type="button">Back to Checkup</button></div>
    </div>`;
    $('be-done').onclick = () => { activeCheckup = null; drawCheckup(); };
    if ($('be-ai-go')) $('be-ai-go').onclick = async () => {
      const txt = $('be-write').value.trim(); if (!txt) return;
      $('be-ai-go').disabled = true; $('be-ai-go').textContent = 'Checking…';
      const { out: ai, fail } = await askTutor({ job: 'cefr', said: txt, task: exam.writeTask, level: lv });
      if (fail) { $('be-ai-out').textContent = fail; $('be-ai-go').disabled = false; $('be-ai-go').textContent = 'Check my writing'; return; }
      $('be-ai-out').innerHTML = `${writeMarks(ai)}<p>${esc(ai.strengths)}</p><p><b>Fix first:</b> ${esc(ai.fixFirst)}</p>${ai.bestSentence ? `<p class="sol" lang="de">${esc(ai.bestSentence)}</p>` : ''}`;
      if (ai.bestSentence && ai.bestEn) { keepOwn(S, ai.bestSentence, ai.bestEn, NOW()); save(); }
    };
  };
  showCT();
}

/* ================= Views & Boot ================= */
let toastT, viewNow = '';
function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), Math.max(2300, 1000 + t.length * 55)); }
/* Leaving Play keeps the card you were on, and coming back picks it up again. */
let parked = null;
const cardTerms = () => JSON.stringify([S.mode, S.focus, S.set.day, openRun, dayKey(), opt()]);
function enterPlay() {
  const p = parked; parked = null; newMorning();
  if (!p || p.terms !== cardTerms() || (p.card && p.done) || p.start || p.ended) return next();
  cur = p;
  if (!app.matches) p.root.querySelector('#answer')?.focus({ preventScroll: true });
}
const VIEW_NAMES = { play: 'Play', city: 'City', patterns: 'Patterns', read: 'Read', blitz: 'Blitz', words: 'Words', casual: 'Casual', texting: 'Texting', tables: 'Tables', progress: 'Progress', checkup: 'Checkup' };
const VIEWS = { play: enterPlay, city: enterCity, patterns: drawPatterns, read: drawRead, blitz: drawDecks, words: drawWords, casual: () => drawCasual({ hub: casualHub, $, speak, known, wrow, toast, getVoice: () => voice, voices: deVoices, volume: () => S.set.vol > 0 ? S.set.vol / 100 : .4, drill: f => { S.focus = f; save(); playNow(); } }), texting: () => drawTexting({ $, speak, toast, getVoice: () => voice, voices: deVoices, ping: () => S.set.sound && tone(880, 0, .09, 'sine', .07) }), tables: drawTables, progress: drawProgress, checkup: drawCheckup };
$('go-texting').onclick = () => { location.hash = '#texting'; };
if ($('blitz-fluency')) $('blitz-fluency').onclick = () => {
  const curLv = LEVEL_ORDER[Math.min(4, Math.max(LEVEL_IDX[S.wordFloor] || 0, maxUnlockedLevelIdx(S)))];
  const pPool = FLUENCY_PROMPTS.filter(p => p.level === curLv);
  const pr = any(pPool.length ? pPool : FLUENCY_PROMPTS);
  $('blitz-menu').hidden = true; $('blitz-run').hidden = false;
  $('clock-row').hidden = document.querySelector('.race').hidden = true;
  $('b-quit').textContent = 'All decks';
  activeFluency = mountFluencySprint($('bcard'), {
    preset: 'full', title: pr.title, prompt: pr.prompt, cues: pr.cues, level: pr.level,
    askTutor: canCloud ? askTutor : null,
    onSaveOwn: (de, en) => { keepOwn(S, de, en, NOW()); save(); toast('Kept. It comes back as a card.'); },
    onFinish: ({ bestWpm, totalMins }) => {
      S.fluency.runs = (S.fluency.runs || 0) + 1;
      S.fluency.bestWpm = Math.max(S.fluency.bestWpm || 0, bestWpm);
      S.fluency.lastAt = NOW();
      addStrandMinutes(S, devId, 'f', totalMins);
      reward(true, 40, 2); save(); hud();
    },
    onClose: () => { activeFluency = null; $('blitz-run').hidden = true; $('blitz-menu').hidden = false; drawDecks(); },
  });
};
function route() {
  const name = location.hash.slice(1).split('?')[0], v = VIEWS[name] ? name : 'play'; if (v === viewNow) return v === 'city' ? enterCity() : undefined;
  clearTimeout(cur?.timer); stopSpeechRec();
  if (activeFluency) { activeFluency.destroy(); activeFluency = null; }
  if (viewNow === 'checkup') activeCheckup = null;
  if (viewNow === 'city') leaveCity();
  if (viewNow === 'blitz') stopRun(); if (viewNow === 'read' || readAudio) stopStoryAudio();
  if (viewNow === 'play') { if (cur) cur.terms = cardTerms(); parked = cur; if ($('ds-stop')) $('ds-stop').hidden = true; }
  stopChat();
  const from = viewNow; cur = null; viewNow = HOST.view = v; if (app.matches && v in HUB) hubDepth(hubAt(v).length);
  slideTo(from, v);
  const group = GROUPS.find(g => g.includes(v)), here = (a, on) => on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  $('page-title').innerHTML = group.map(x => `<a href="#${x}">${VIEW_NAMES[x]}</a>`).join('');
  document.querySelectorAll('#nav a, #page-title a').forEach(a => here(a, a.hash === '#' + v));
  document.querySelectorAll('#nav > span').forEach(x => x.classList.toggle('on', !!x.querySelector('[aria-current]')));
  document.querySelectorAll('#bnav a').forEach(a => here(a, group.includes(a.hash.slice(1))));
  scrollTo(0, 0); drawStrip();
  if (v === 'play') enterPlay(); else if (v === 'city' || !app.matches || !drawn.has(v)) { VIEWS[v](); drawn.add(v); }
  prepNeighbours();
}
/* After a sync: what you are in the middle of stays as it is */
function refresh() {
  hud(); drawPrint(false); drawStrip();
  const busy = viewNow === 'play' ? cur && !cur.start && !(cur.ended && cur.ended !== runId(S.daily || {})) && (cur.card || cur.making || cur.reading || cur.done)
    : viewNow === 'read' ? !$('read-view').hidden : viewNow === 'checkup' ? activeCheckup : ['blitz', 'tables'].includes(viewNow);
  if (!busy) VIEWS[viewNow]?.();
}
addEventListener('hashchange', route);
const { patternHub, wordHub, readHub, casualHub, tableHub, openModes, foldBack } = phoneScreens({ state: () => S, $, now: NOW, shot, pictureNo, worldPrint, worldFill, known, wrow, pastChats, practise: f => { S.focus = f; save(); playNow(); }, playModes, setMode, openSheet, showTable, pause: () => cur?.pauseTimer?.() });
Object.assign(CITY_APP, {
  state: () => S, save: () => save(), today: dayKey, level: () => LEVEL_ORDER[Math.min(4, Math.max(LEVEL_IDX[S.wordFloor] || 0, maxUnlockedLevelIdx(S)))], openSheet,
  practise: f => { S.focus = f; save(); playNow(); }, test: startExam, talk: id => sayAgain('d:' + id), read: id => { openBookId = ''; openStoryId = id; drawn.delete('read'); location.hash = 'read'; },
});
Object.assign(HOST, { running: () => (!!run && !run.over) || !!activeCheckup || !!activeFluency, draw: v => VIEWS[v](), route });
applyGraceIfNeeded(true);
setSeg($('v-casual')); setSeg($('v-progress'));
drawPrint(false); hud(); route();
if (canCloud) syncPull(true);
if (canCloud && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(() => {});
window.GAME = { get card() { return cur; }, get state() { return S; }, openPlacement, openShortcuts, openSync };
}
