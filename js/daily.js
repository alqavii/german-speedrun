/* The day with a chat: which chat is today's, which sentences bring back which words, and what every part of the day asks next.
   DOM-free, so the app and the tests run the very same code. Loaded after course.js. The chats are in js/path.js and js/path-2.js, the screens in js/app.js.

   Everything you see on such a day is known, apart from about six new words. Five parts, ten minutes, and then the day is over:
   again    yesterday's chat, your side of it, from the English
   review   the words that are due, several of them in one sentence you have not had lately
   new      the new words: guessed when there is something to guess from, otherwise shown, and pulled out of memory once
   chat     today's conversation: hear it, read it, find the rule in it
   play     you say your side of it */

const PATH_END = PATH.length, chatKey = u => 'd:' + u.id, chatNo = n => PATH[n - 1] || null, CHAT_LINES = SENT_OF.c;
const PATH_TRACKS = [
  { level: 'A1', from: 1, to: 50 },
  { level: 'A2', from: 51, to: 80 },
  { level: 'B1', from: 81, to: 110 },
];
const trackOf = lv => PATH_TRACKS.find(t => t.level === lv) || null;
const trackUnits = lv => { const t = trackOf(lv); return t ? PATH.slice(t.from - 1, t.to) : []; };
const trackStart = state => trackOf(state.wordFloor)?.from || 0;
const onChatTrack = state => !!trackOf(state.wordFloor);
const chatTrackOf = state => trackOf(nextChat(state)?.level || state.wordFloor) || PATH_TRACKS[0];
const trackDone = (state, t) => { const u = nextChat(state); return !u ? t.to - t.from + 1 : u.n <= t.from ? 0 : Math.min(t.to - t.from + 1, u.n - t.from); };
const trackHeld = (state, t) => trackUnits(t.level).reduce((n, u) => n + u.words.filter(w => strengthOf(state.w?.[w.de]) > 0).length, 0);
const trackWords = t => trackUnits(t.level).reduce((n, u) => n + u.words.length, 0);
const chatDone = (state, u) => !!state.s?.[chatKey(u)];
/* The next chat: the one after the last you played within or above your track. Before any on your track, the first with an unseen word. */
function nextChat(state) {
  const start = trackStart(state); if (!start) return null;
  for (let i = PATH_END - 1; i >= start - 1; i--) if (chatDone(state, PATH[i])) return PATH[i + 1] || null;
  return PATH.slice(start - 1).find(u => u.words.some(w => !state.w?.[w.de])) || null;
}
/* How many chats are behind you. Only their sentences may turn up. */
const chatsOpen = state => { const u = onChatTrack(state) ? nextChat(state) : null; return u ? u.n - 1 : PATH_END; };
/* Has the day a chat in it? Available on A1, A2, and B1 tracks; in the settings it can be the long run instead. */
const isChatDay = state => onChatTrack(state) && state.set?.day !== 'long' && !!nextChat(state);
/* Words you have pulled out of memory at least once, all of them and those of the chats */
const held = state => Object.keys(state.w || {}).filter(id => WORD[id] && strengthOf(state.w[id]) > 0).length;
const roadHeld = state => PATH.reduce((n, u) => n + u.words.filter(w => strengthOf(state.w?.[w.de]) > 0).length, 0);
/* Stories, speed runs and speaking against the clock only make sense once most of the words in them are known */
const STORY_WORDS = 300;
const storyReady = state => (LEVEL_IDX[state.wordFloor] || 0) > 0 || !!state.set?.dailyBook || held(state) >= STORY_WORDS;

/* ---------- What you can read already ---------- */
const CHAT_NAMES = uniq(['Tom', 'Tim', 'Anna', 'Lena', 'Ben', 'Bruno', 'Mia', 'Krause', 'Kafka', 'Nora', 'Lukas', 'Weber', 'Richter', 'Berg', 'Klara', 'Maja', 'Laura', 'Paul', 'Jonas', 'Miller', 'Vogt', 'Berlin', 'Hamburg', 'Spree', 'Köln', 'München', 'Wien', 'Leipzig', 'Frankfurt', 'Brandenburg', ...PATH.map(u => u.who).filter(n => /^[A-ZÄÖÜ]\w+$/.test(n) && !WORD['e ' + n] && !WORD['r ' + n] && !WORD['s ' + n])]);
for (const n of CHAT_NAMES) STORY_GLOSS[n] ||= [n, '', n === 'Bruno' ? 'a name: Anna’s dog' : /^(Berlin|Hamburg|Spree|Köln|München|Wien|Leipzig|Frankfurt|Brandenburg)$/.test(n) ? (n === 'Spree' ? 'the river Spree' : n) : 'a name'];
STORY_GLOSS.Hm ||= ['hm', '', 'hm (thinking)'];
/* The small words and forms a chat explains itself (its + lines), one by one: bin -> am */
const chatForms = u => u.forms ??= new Map(u.plus.flatMap(p => { const d = p.de.split(', '), e = p.en.split(', '); return d.length === e.length ? d.map((x, i) => [x.toLowerCase(), e[i]]) : []; }));
/* What a word means in a line of a chat: what the chat says itself, then the chats before it, then the dictionary.
   Past A1 a chat often gives a small word one special sense (die: which), and that sense is its own: a later chat asks the dictionary first for a word that has an entry. */
function chatMeaning(u, raw, line, n) {
  const hit = meaningIn(raw, line, n), lc = raw.toLowerCase(), entry = hit?.base?.toLowerCase() === lc;
  for (let i = u.n - 1; i >= 0; i--) { if (entry && i >= 50 && i < u.n - 1) continue; const en = chatForms(PATH[i]).get(lc); if (en) return { base: raw, g: '', en, word: hit?.word || null }; }
  return hit;
}
/* A meaning in a few words, for the line above a card: no brackets, one sense, two at most. A slash or a comma can be left at the end once its bracket is gone. */
const shortMeaning = en => en.replace(/\s*\(.*?\)/g, '').split(/\s\/(?:\s|$)/)[0].split(/,(?:\s|$)/).map(x => x.trim()).filter(Boolean).slice(0, 2).join(', ');
const _TAUGHT = [new Set()];
/* Every word form that has stood in the first n chats, their sentences and their word lists. test/check.js proves that none comes before it is explained. */
function taught(n) {
  for (let i = _TAUGHT.length; i <= n; i++) {
    const u = PATH[i - 1], set = new Set(_TAUGHT[i - 1]), add = s => lineWords(s).forEach(t => set.add(t.toLowerCase()));
    u.words.forEach(w => { const x = WORD[w.de]; add(x.de); if (x.pl && x.pl !== '-') add(x.pl); }); u.plus.forEach(p => add(p.de)); [...u.lines, ...u.say].forEach(l => [l.de, ...l.also].forEach(add));
    _TAUGHT.push(set);
  }
  return _TAUGHT[n];
}
const isGerman = s => { const l = lineWords(s), all = taught(PATH_END); return l.length > 0 && l.filter((t, i) => all.has(t.toLowerCase()) || lookupIn(t, s, i, null)).length / l.length >= .5; };
/* The words of a line you have never met, with their meaning, so that a card never asks for something nobody has shown you.
   skip: what would give the answer away. unit: the chat the line is from, which explains its small words itself. */
const NEW_IN_MAX = 4;
function newIn(state, line, { skip = '', unit = null } = {}) {
  const known = taught(chatsOpen(state)), no = new Set(lineWords(skip).map(t => t.toLowerCase())), floor = LEVEL_IDX[state.wordFloor] || 0, out = [];
  lineWords(line).forEach((t, i) => {
    const lc = t.toLowerCase(), own = unit && chatForms(unit).get(lc); if (known.has(lc) || no.has(lc) || /^(d(er|ie|as|en|em|es)|ein(e[nmrs]?)?|[a-z])$/.test(lc) || CHAT_NAMES.includes(t)) return;
    const hit = own ? { base: t, en: own } : meaningIn(t, line, i), id = hit?.word?.id; if (!hit || /^a name/.test(hit.en) || id && (state.w?.[id] || LEVEL_IDX[WORD[id].level] < floor) || out.some(x => x.base === hit.base)) return;
    out.push({ de: t, base: hit.base, en: shortMeaning(hit.en) });
  });
  return out.slice(0, NEW_IN_MAX);
}

/* ---------- The sentences of the chats as examples for their words ---------- */
/* A line with one word marked, and with a gap where it stood. A split verb is marked in both places and leaves no single gap. */
function markWord(line, id) {
  const w = WORD[id], toks = [...line.matchAll(WORD_RE)], same = toks.map((t, i) => t[0].toLowerCase() === w.de.toLowerCase() ? i : -1).filter(i => i >= 0), at = w.pos !== 'v' && same.length ? same : wordPlaces(line).get(id) || same; if (!at.length) return null; // "zurück" is part of kam ... zurück, but the word itself is only the last piece
  const end = i => toks[i].index + toks[i][0].length, runs = []; for (const i of at) { const r = runs.at(-1); if (r && r[1] === i - 1 && /^[\s,’'-]*$/.test(line.slice(end(i - 1), toks[i].index))) r[1] = i; else runs.push([i, i]); }
  const last = toks[at.at(-1)][0], both = runs.length === 2 && w.pos === 'v' && w.de.length > last.length + 2 && w.de.startsWith(last), use = both ? runs : runs.slice(0, 1);
  let marked = '', q = '', pos = 0; for (const [a, b] of use) { marked += line.slice(pos, toks[a].index) + '*' + line.slice(toks[a].index, end(b)) + '*'; q += line.slice(pos, toks[a].index) + '___'; pos = end(b); }
  const match = line.slice(toks[use[0][0]].index, end(use[0][1]));
  return { marked: marked + line.slice(pos), ...(both || lineWords(q + line.slice(pos)).some(t => t.toLowerCase() === match.toLowerCase()) ? {} : { q: q + line.slice(pos), match }) };
}
/* The line of its chat in which you meet a word: not too short, not too long, and with as few other new words as there are */
function chatLine(u, id) {
  const fresh = new Set(u.words.map(w => w.de)), l = u.lines.map((x, i) => {
    const m = markWord(x.de, id); if (!m) return null; const n = sentToks(x.de).length;
    return { de: x.de, en: x.en, ...m, unit: u.n, source: '', fromStory: false, at: i, cost: (n < 3 ? 3 - n : 0) + Math.max(0, n - 8) * .4 + wordsIn(x.de).filter(k => k !== id && fresh.has(k)).length + (m.q ? 0 : .5) + (/\.\.\./.test(x.de) ? 2 : 0) + i * .05 };
  }).filter(Boolean).sort((a, b) => a.cost - b.cost);
  return l[0] || null;
}
/* For getWordExamples() in js/engine.js: first the line you met the word in, then sentences to practise it with */
function chatExamples() {
  const out = Object.create(null);
  for (const u of PATH) for (const { de: id } of u.words) {
    const first = chatLine(u, id), list = first ? [first] : [];
    for (const it of CHAT_LINES) if (it.unit >= u.n && list.length < 7 && itemWords(it).includes(id) && !list.some(x => x.de === it.x.de)) { const m = markWord(it.x.de, id); if (m?.q) list.push({ de: it.x.de, en: it.x.en, ...m, unit: it.unit, source: '', fromStory: false }); }
    if (list.length) out[id] = list;
  }
  return out;
}

/* ---------- Again and review ---------- */
const dayNo = now => Math.floor(now / DAY_MS);
const dueIds = (state, now = Date.now()) => Object.keys(state.w || {}).filter(id => WORD[id] && state.w[id][1] <= now).sort((a, b) => state.w[a][1] - state.w[b][1]);
/* The chats to say again today: the latest one first, then the one that has waited longest. Someone who starts further on warms up with the chat before. */
const AGAIN_LINES = 10;
function againChats(state, u, now = Date.now(), max = 2) {
  const start = trackStart(state) || 1;
  const done = PATH.filter(x => x.n >= start && chatDone(state, x)), due = done.filter(x => state.s[chatKey(x)][1] <= now), last = due.at(-1);
  const l = !done.length ? u && u.n > start ? [PATH[u.n - 2]] : [] : last ? [last, ...due.filter(x => x !== last).sort((a, b) => state.s[chatKey(a)][1] - state.s[chatKey(b)][1])] : []; let n = 0;
  return l.filter((x, i) => i < max && (n += x.mine.length) <= AGAIN_LINES).map(chatKey);
}
/* The sentence that brings back the most words that are waiting, and one you have not had lately. not: keys to leave out. */
function pickLine(state, { now = Date.now(), not = () => false, roll = Math.random } = {}) {
  const today = dayNo(now), to = chatsOpen(state), start = trackStart(state) || 1; let best = null, top = 0;
  for (const it of CHAT_LINES) {
    if (it.unit > to) break; if (not(it.key)) continue;
    const due = itemWords(it).filter(id => state.w?.[id]?.[1] <= now); if (!due.length) continue;
    const last = state.seen?.[it.key], ago = last ? today - last : 99, s = 1 + due.length + (it.unit >= start ? .6 : 0) + (!last ? .4 : ago < 2 ? -2.5 : ago < 7 ? -.8 : 0) - (it.chat ? .5 : 0) - Math.max(0, it.n - 8) * .12 + roll() * .6;
    if (s > top) { top = s; best = { key: it.key, due }; }
  }
  return best;
}
/* How to ask for a sentence: from tiles while its words are young or when it is long, typed or spoken once they sit, and one in five only by ear */
function lineWay(state, key, { type = false, typeMore = false, audio = false, speak = false, roll = Math.random } = {}) {
  const it = SENT[key], weakest = Math.min(99, ...itemWords(it).filter(id => state.w?.[id]).map(id => strengthOf(state.w[id]))), room = (weakest < 3 ? 5 : 8) + (typeMore ? 2 : 0);
  if (audio && it.n > 2 && roll() < .2) return 'hear';
  const own = [...(type ? ['type', 'type'] : []), ...(speak && it.x.de.length < 60 ? ['speak'] : [])];
  return own.length && it.n <= room && (it.n < 3 || roll() < .8) ? own[Math.floor(roll() * own.length)] : 'build';
}
/* Patterns that are waiting: the cracked ones that are due, then the ones a chat has started */
const REVIEW_PATS = 3, REVIEW_OLDS = 2;
const waitingPats = (state, now) => { const l = Object.keys(state.p || {}).filter(id => PAT[id] && state.p[id].n > 0), due = l.filter(id => state.p[id].c && state.p[id].due <= now), open = l.filter(id => !state.p[id].c && now - (state.p[id].t || 0) > DAY_MS / 4); return [...due.sort((a, b) => state.p[a].due - state.p[b].due), ...open.sort((a, b) => (state.p[a].t || 0) - (state.p[b].t || 0))]; };
/* What the review asks next, or null when nothing is waiting: the review is never padded out. pats, olds: how many of those there were today.
   { t: 's', key, way } a sentence of the chats, { t: 's', key } an older one, { t: 'w', id } a word on its own, { t: 'p', id } a pattern */
function nextReview(state, { now = Date.now(), recent = [], pats = 0, olds = 0, roll = Math.random, ...set } = {}) {
  const had = k => recent.some(r => r === k || r.startsWith(k + ':')), due = dueIds(state, now).filter(id => !recent.includes('w:' + id));
  const p = pats < REVIEW_PATS && waitingPats(state, now).find(id => !had(id)), old = olds < REVIEW_OLDS && dueSents(state, now).find(k => !had(k)), side = [...(p ? [{ t: 'p', id: p }] : []), ...(old ? [{ t: 's', key: old }] : [])];
  if (side.length && (!due.length || roll() < .24)) return side[Math.floor(roll() * side.length)];
  if (!due.length) return null;
  const line = roll() < .74 && pickLine(state, { now, not: had, roll }); if (line) return { t: 's', key: line.key, way: lineWay(state, line.key, { ...set, roll }), due: line.due };
  const noun = roll() < .6 && due.find(id => ART[WORD[id].g]); return { t: 'w', id: noun || due[0] }; // on its own a noun shows its article and its plural
}

/* ---------- New words ---------- */
/* Three new ones, then the first of them from memory, and so on: every word comes back after two or three others, and then not again before tomorrow.
   last: the words of the cards just before, newest first. */
function nextNew(state, u, last = []) {
  const left = u.words.map(w => w.de).filter(id => !(strengthOf(state.w?.[id]) > 0)), met = left.filter(id => state.w?.[id]).sort((a, b) => state.w[a][2] - state.w[b][2]), fresh = left.filter(id => !state.w?.[id]), rested = met.find(id => !last.slice(0, 2).includes(id));
  if (fresh.length && (met.length < 3 || !rested)) return { t: 'meet', id: fresh[0] };
  return met.length ? { t: 'recall', id: rested || met.find(id => id !== last[0]) || met[0] } : null;
}
/* Wrong meanings for a new word come from the first useful words, so that nobody has to wonder whether an apple is a swear word */
const EARLY_WORDS = 900, _EARLY = {}, earlyOf = pos => _EARLY[pos] ??= COURSE.slice(0, EARLY_WORDS).filter(w => w.pos === pos);
/* A new word in its line. With something to guess from it is a question, otherwise it is simply shown: a blind guess teaches nothing. */
function meetCard(state, u, id) {
  const w = WORD[id], own = u.words.find(x => x.de === id) || { clue: '', why: '' }, ex = chatLine(u, id) || getWordExample(w), lit = literalOf(w), like = own.clue === '~', pairs = own.clue && !like ? own.clue.split(', ') : null;
  const base = cleanText(ex.match || '') !== cleanText(w.de) || ART[w.g] ? withArt(w) + (ART[w.g] && w.pl && w.pl !== '-' ? `, die ${w.pl}` : '') : '', line = { ...ex, unit: u.n };
  const c = { key: 'w:' + id, src: { t: 'w', id }, say: ex.de, sayAfter: cleanText(ex.de) === cleanText(w.de) ? ex.de : `${withArt(w).replace(/\s*\.\.\./g, '')}. ${ex.de}`, full: withArt(w), en: w.en, g: w.g, ev: `${withArt(w)} = ${w.en}`, q: ex.de, deq: true, marked: ex.marked, sent: true, note: true, lit, why: own.why || (w.note ? noteBeside(w.note, lit) : ''), example: line, sub: base ? chip(base) : '', a: w.en, chatNew: true, fresh: newIn(state, ex.de, { skip: (ex.marked?.match(/\*(.+?)\*/g) || []).join(' '), unit: u }) };
  if (!own.clue && !lit?.parts) return { ...c, kind: 'show', mode: 'show', ask: 'A new word' };
  return { ...c, kind: 'pick', mode: 'meet', ask: 'What could the marked word mean?', dir: 'de-en', opts: few(w.en, lookalikes(w, 'en', 3, earlyOf(w.pos))), ...(pairs ? { clues: pairs, cluesHead: 'You can work it out from these' } : like ? { nudge: 'It looks like English.' } : { guess: true }) };
}
/* Its first time out of memory: nouns with their article, small words in their line, phrases whole */
function recallCard(id, set = {}) {
  const w = WORD[id], n = lineWords(w.de).length, open = /\.\.\./.test(w.de), ex = getWordExample(w), plain = ex?.match && cleanText(ex.match) === cleanText(w.de);
  const mode = open ? 'en' : w.pos === 'p' ? set.type && n <= 3 && w.de.length <= 24 ? 'type' : n >= 3 && w.de.split(' ').length >= 3 ? 'sbuild' : 'en' : set.type && (ART[w.g] || !plain) && w.de.split(' ').length < 3 ? 'type' : 'cloze';
  return { ...wordCard(w, 1, { ...set, forceMode: mode, exIdx: 0 }), chatNew: true };
}

/* ---------- The chat itself ---------- */
/* Its questions: first the rule, with the lines that show it, then what happened */
function askCard(u, i) {
  const r = i ? u.qs[i - 1] : u.rule, de = isGerman(r.a), q = r.q, qDe = i ? r.de : isGerman(q);
  return { key: `${u.id}:q${i}`, src: { t: 's', id: chatKey(u) }, level: u.level, kind: 'pick', mode: 'ask', quiz: true, talk: true, sent: true, note: true, ask: i ? 'What happened?' : 'Find the rule', q, deq: qDe, dir: qDe === de ? '' : de ? 'en-de' : 'de-en', opts: shuffle(r.opts), a: r.a, say: de ? r.a : '', full: i ? r.a : r.title, en: '', ev: i ? r.a : r.title, g: '', sub: '', why: i ? '' : r.why, title: u.title, ...(i ? {} : { clues: r.ex.map(x => x.en ? `${x.de} = ${x.en}` : x.de), cluesHead: 'You have just read' }) };
}

/* ---------- The plan ---------- */
/* So many words waiting that a new chat would only add to the pile: today is for them */
const CATCH_UP = 45;
/* What the next day with a chat would hold, or null once there is no chat left. short: only the reviews. force: the new chat too, however much is waiting */
function chatPlan(state, now = Date.now(), { short = false, force = false } = {}) {
  const u = nextChat(state); if (!u) return null;
  const words = dueIds(state, now).length, late = !force && words > CATCH_UP, again = againChats(state, u, now, late ? 1 : 2), rest = !short && !late;
  const review = Math.min(late ? 24 : 15, Math.ceil(words / 1.7) + Math.min(REVIEW_OLDS, dueSents(state, now).length) + Math.min(REVIEW_PATS, waitingPats(state, now).length));
  return { unit: u.n, late, short: !rest, again, againTarget: again.reduce((n, k) => n + SENT[k].x.mine.length, 0), reviewTarget: review, newTarget: rest ? 2 * u.words.filter(w => !(strengthOf(state.w?.[w.de]) > 0)).length : 0, chatTarget: rest ? 2 + u.qs.length : 0, playTarget: rest ? u.mine.length : 0, waiting: words };
}
/* The record of a day, in the save: what it holds and how far you are. A long run has the parts review, new, talk, speak and story (js/course.js).
   run: how many runs there were today before this one. carry: the run it goes on from, so that the last page counts both.
   short: only what is waiting. skip: only what is new, because the reviews are behind you. */
const dayParts = dr => DAY_STAGES[dr?.kind === 'chat' ? 'chat' : 'long'].slice(0, -1);
function newRun(state, { day = '', now = Date.now(), run = 0, carry = null, short = false, force = false, skip = false, due = 0, story = () => '' } = {}) {
  const c = carry || {}, both = { day, run, n: c.n || 0, ok: c.ok || 0, xp: c.xp || 0, base: c.base ?? knownInAMonth(state, now), dialogs: [...(c.dialogs || [])], newWordIds: [...(c.newWordIds || [])], crackedIds: [...(c.crackedIds || [])], talk: null };
  const p = isChatDay(state) && chatPlan(state, now, { short, force });
  if (p) {
    const { waiting, ...plan } = { ...p, ...(skip ? { again: [], againTarget: 0, reviewTarget: 0 } : {}) }, dr = { ...both, kind: 'chat', ...plan, againDone: 0, reviewDone: 0, newDone: 0, chatDone: 0, playDone: 0, pats: 0, olds: 0 };
    dr.stage = dayParts(dr).find(s => dr[s + 'Target'] > 0) || 'done'; return dr;
  }
  const plan = { ...runPlan(state.set?.goal || 30, due, strandSummary(state).totals), ...(skip ? { review: 0 } : {}), ...(short ? { fresh: 0, talk: 0, speak: 0, read: 0 } : {}) }, read = storyReady(state) ? plan.read : 0;
  return { ...both, kind: 'long', short, stage: plan.review > 0 ? 'review' : 'new', reviewDone: 0, reviewTarget: plan.review, newDone: 0, newTarget: plan.fresh, talkDone: 0, talkTarget: plan.talk, speakDone: 0, speakTarget: plan.speak, readDone: 0, readTarget: read, coldDone: 0, read: [], storyId: read ? story() : '', storyDone: false, book: '', storyScore: 0 };
}
/* How much of a part is left, and how long the rest of a run takes. The seconds are for one step: a card, a line, a word of a story. */
const STEP_SECONDS = { again: 12, review: 13, new: 9, chat: 10, play: 13, talk: 16, speak: 13, story: .9 }, FIRST_READING = 65;
const partOf = (dr, s) => { const k = s === 'story' ? 'read' : s; return { done: dr[k + 'Done'] || 0, target: dr[k + 'Target'] || 0 }; };
const partLeft = (dr, s) => { const l = [...dayParts(dr), 'done'], p = partOf(dr, s); return l.indexOf(s) < l.indexOf(dr.stage) ? 0 : Math.max(0, p.target - p.done); };
const runMinutes = dr => Math.max(1, Math.round(dayParts(dr).reduce((n, s) => n + partLeft(dr, s) * STEP_SECONDS[s] + (s === 'chat' && partLeft(dr, s) && !dr.chatDone ? FIRST_READING : 0), 0) / 60));
/* A chat you have played for the first time comes back tomorrow, whatever its words are worth */
const FIRST_AGAIN = 20 * 36e5;
function finishChat(state, key, right, all, how) {
  const first = !state.s?.[key], share = finishDialog(state, key, right, all, how);
  if (first && SENT[key].path) state.s[key][1] = Math.min(state.s[key][1], (how?.now || Date.now()) + FIRST_AGAIN);
  return share;
}
