/* The day with a chat: which chat is today's, which sentences bring back which words, and what every part of the day asks next.
   DOM-free, so the app and the tests run the very same code. Loaded after course.js. The chats are in js/path.js and js/path-2.js, the screens in js/app.js.

   Every word you see on such a day is known, apart from about six new ones. The sentences are not: a card asks for something you have not just been shown.
   again    an earlier chat, your side of it, from the English
   review   the words that are due, several of them in one sentence you have not had lately
   new      the new words: guessed without a hint when there is something to guess from, otherwise shown, and then needed in another sentence
   chat     today's conversation: hear it, read it, find the rule in it, and use the rule in sentences that are not in the chat
   play     new sentences with today's words, on your own
   When that went well the next chat follows on the same day (dayGoesOn). How many there can be depends on the daily goal. */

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
    u.words.forEach(w => { const x = WORD[w.de]; add(x.de); if (x.pl && x.pl !== '-') add(x.pl); }); u.plus.forEach(p => add(p.de)); [...u.lines, ...u.say, ...u.drills].forEach(l => [l.de, ...l.also].forEach(add));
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
    const drill = it => /\.t\d+$/.test(it.key) ? 1 : 0; // the sentences for the rule come last, because you build them yourself later that day
    for (const it of [...CHAT_LINES].sort((a, b) => a.unit - b.unit || drill(a) - drill(b))) if (it.unit >= u.n && list.length < 7 && itemWords(it).includes(id) && !list.some(x => x.de === it.x.de)) { const m = markWord(it.x.de, id); if (m?.q) list.push({ de: it.x.de, en: it.x.en, ...m, unit: it.unit, source: '', fromStory: false }); }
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
    const last = state.seen?.[it.key], ago = last ? today - last : 99, s = 1 + due.length + (it.unit >= start ? .6 : 0) + (!last ? 1 : ago < 2 ? -2.5 : ago < 7 ? -.8 : 0) - (it.chat ? .5 : 0) - Math.max(0, it.n - 8) * .12 + roll() * .6;
    if (s > top) { top = s; best = { key: it.key, due }; }
  }
  return best;
}
/* A word that has been missed three times and still doesn't hold. Asking for it the same way once more only makes the pile grow, so it is taught again. */
const STICKY_MISSES = 3, sticky = ws => (ws?.[3] || 0) >= STICKY_MISSES && strengthOf(ws) < 3;
/* How to ask for a sentence: from tiles while its words are young or when it is long, typed or spoken once they sit, and one in five only by ear */
function lineWay(state, key, { type = false, typeMore = false, audio = false, speak = false, roll = Math.random } = {}) {
  if (itemWords(SENT[key]).some(id => sticky(state.w?.[id]))) return 'build';
  const it = SENT[key], weakest = Math.min(99, ...itemWords(it).filter(id => state.w?.[id]).map(id => strengthOf(state.w[id]))), room = (weakest < 3 ? 6 : 9) + (typeMore ? 2 : 0);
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
  const noun = roll() < .6 && due.find(id => ART[WORD[id].g]); const id = noun || due[0]; return { t: 'w', id, ...(sticky(state.w[id]) ? { again: true } : {}) }; // on its own a noun shows its article and its plural
}
/* A word that won't stick, in the line you met it in. What helps to remember it is under the answer. */
function againCard(state, id) {
  const w = WORD[id], u = PATH.find(x => x.words.some(y => y.de === id)); if (!u || !chatLine(u, id)) return wordCard(w, 1, { forceMode: 'de' });
  return { ...meetCard(state, u, id), kind: 'pick', mode: 'meet', ask: 'This word won’t stick yet. What does it mean?', dir: 'de-en', opts: few(w.en, chatOthers(u, w)), chatNew: false };
}

/* ---------- New words ---------- */
/* Three new ones, then the first of them from memory, and so on: every word comes back after two or three others, and then not again before tomorrow.
   last: the words of the cards just before, newest first. A word that looks like its English is not explained at all: you guess the German, and only a miss makes it a word to learn. */
function nextNew(state, u, last = [], { type = false } = {}) {
  const left = u.words.map(w => w.de).filter(id => !(strengthOf(state.w?.[id]) > 0)), met = left.filter(id => state.w?.[id]).sort((a, b) => state.w[a][2] - state.w[b][2]), fresh = left.filter(id => !state.w?.[id]), rested = met.find(id => !last.slice(0, 2).includes(id));
  if (fresh.length && (met.length < 3 || !rested)) return { t: type && canGuess(u, fresh[0]) ? 'guess' : 'meet', id: fresh[0] };
  return met.length ? { t: 'recall', id: rested || met.find(id => id !== last[0]) || met[0] } : null;
}
/* Wrong meanings for a new word come from the first useful words, so that nobody has to wonder whether an apple is a swear word */
const EARLY_WORDS = 900, _EARLY = {}, earlyOf = pos => _EARLY[pos] ??= COURSE.slice(0, EARLY_WORDS).filter(w => w.pos === pos);
/* Better still are the words of the chats around it: they could all be said at that counter. Never one that means nearly the same. */
const plainEn = en => shortMeaning(en).toLowerCase().replace(/^(to|a|an|the) /, '').split(', '), SAME_SENSE = [['hello', 'hi', 'hey', 'good morning', 'good evening'], ['big', 'great', 'tall'], ['quickly', 'fast', 'quick'], ['but', 'however'], ['there', 'here']];
const sameSense = (a, b) => { const x = plainEn(a), y = plainEn(b); return x.some(k => y.includes(k)) || SAME_SENSE.some(l => l.some(k => x.includes(k)) && l.some(k => y.includes(k))); };
function chatOthers(u, w) {
  const at = u.n - 1, near = PATH.slice(Math.max(0, at - 6), at + 3).sort((a, b) => Math.abs(a.n - u.n) - Math.abs(b.n - u.n)).flatMap(x => shuffle(x.words.map(y => WORD[y.de]))).filter(x => x !== w && !sameSense(x.en, w.en) && !clash(x, w));
  const out = []; for (const x of [...near.filter(y => y.pos === w.pos), ...near.filter(y => y.pos !== w.pos && y.pos !== 'n' && w.pos !== 'n'), ...shuffle(earlyOf(w.pos)).filter(y => y !== w && !sameSense(y.en, w.en) && !clash(y, w))]) { if (out.length > 2) break; if (!out.some(y => sameSense(y.en, x.en))) out.push(x); }
  return out.map(x => x.en);
}
/* Only where the line's own English shows the word (Winter, winter). “Are you afraid?” does not lead to Angst. */
const canGuess = (u, id) => { const w = WORD[id], l = chatLine(u, id); return u.words.find(x => x.de === id)?.clue === '~' && !!l?.q && l.match.toLowerCase() === w.de.toLowerCase() && senses(w).some(x => alike(x, w.de) >= .5 && lineWords(l.en.toLowerCase()).some(t => t.slice(0, 5) === x.slice(0, 5) || t.slice(0, 4) === x.slice(0, 4) && x.length > 4)); };
/* A new word in its line. With something to guess from it is a question, otherwise it is simply shown: a blind guess teaches nothing. */
function meetCard(state, u, id) {
  const w = WORD[id], own = u.words.find(x => x.de === id) || { clue: '', why: '' }, ex = chatLine(u, id) || getWordExample(w), lit = literalOf(w), like = own.clue === '~', clue = own.clue.replace(/[^.?!]$/, '$&.');
  const base = cleanText(ex.match || '') !== cleanText(w.de) || ART[w.g] ? withArt(w) + (ART[w.g] && w.pl && w.pl !== '-' ? `, die ${w.pl}` : '') : '', line = { ...ex, unit: u.n };
  const c = { key: 'w:' + id, src: { t: 'w', id }, say: ex.de, sayAfter: cleanText(ex.de) === cleanText(w.de) ? ex.de : `${withArt(w).replace(/\s*\.\.\./g, '')}. ${ex.de}`, full: withArt(w), en: w.en, g: w.g, ev: `${withArt(w)} = ${w.en}`, q: ex.de, deq: true, marked: ex.marked, sent: true, note: true, lit, why: [own.clue && !like ? clue : '', own.why || (w.note ? noteBeside(w.note, lit) : '')].filter(Boolean).join(' '), hint: like ? 'It looks like English.' : clue, example: line, sub: base ? chip(base) : '', a: w.en, chatNew: true, fresh: newIn(state, ex.de, { skip: (ex.marked?.match(/\*(.+?)\*/g) || []).join(' '), unit: u }) };
  if (!own.clue && !lit?.parts) return { ...c, kind: 'show', mode: 'show', ask: 'A new word' };
  return { ...c, kind: 'pick', mode: 'meet', ask: 'What could the marked word mean?', dir: 'de-en', opts: few(w.en, chatOthers(u, w)), ...(own.clue ? {} : { guess: true }) };
}
/* A word that looks like its English, straight from the English */
function guessCard(state, u, id, set = {}) {
  const c = wordCard(WORD[id], 1, { ...set, forceMode: WORD[id].pos === 'p' ? 'type' : 'cloze', exIdx: 0 }); if (c.kind === 'type' && c.mode === 'type') Object.assign(c, { sub: '', deq: false }); /* English on the card, so no button that reads the German out */ return { ...c, ask: 'You haven’t met this word. Guess it.', chatNew: true, first: true, hint: 'The German looks almost like the English.', fresh: newIn(state, c.say, { skip: WORD[id].de, unit: u }) };
}
/* Its first time out of memory: nouns with their article, phrases whole, everything else in a sentence that is not the one you met it in */
function recallCard(id, set = {}, state = null, u = null) {
  const w = WORD[id], n = lineWords(w.de).length, open = /\.\.\./.test(w.de), ex = getWordExample(w), plain = ex?.match && cleanText(ex.match) === cleanText(w.de);
  const mode = open ? 'en' : w.pos === 'p' ? set.type && n <= 3 && w.de.length <= 24 ? 'type' : n >= 3 && w.de.split(' ').length >= 3 ? 'sbuild' : 'en' : set.type && (ART[w.g] || !plain) && w.de.split(' ').length < 3 ? 'type' : 'cloze';
  const exs = getWordExamples(w), able = exs.map((e, i) => i).filter(i => i && exs[i].q && (!u || exs[i].unit === u.n) && cleanText(exs[i].match) === cleanText(w.de)), unread = able.filter(i => !u?.lines.some(l => cleanText(l.de) === cleanText(exs[i].de))), other = unread.length ? unread : able, rare = i => state && u ? newIn(state, exs[i].de, { skip: w.de, unit: u }).length : 0, mine = u ? ownSet(u) : new Set(), later = i => mine.has(cleanText(exs[i].de)) ? 1 : 0, at = other.sort((a, b) => rare(a) - rare(b) || later(a) - later(b) || a - b)[0] ?? 0; // rather not a sentence that is asked in your turn
  const c = { ...wordCard(w, 1, { ...set, forceMode: mode, exIdx: at }), chatNew: true };
  if (mode === 'cloze' && at && u && state) c.fresh = newIn(state, exs[at].de, { skip: w.de, unit: u });
  if (mode === 'type' && !ART[w.g]) c.sub = n > 1 ? `${n} words` : '';
  return c;
}

/* ---------- The chat itself ---------- */
/* Its questions: first the rule, with the lines that show it, then what happened */
function askCard(u, i) {
  const r = i ? u.qs[i - 1] : u.rule, de = isGerman(r.a), q = r.q, qDe = i ? r.de : isGerman(q);
  return { key: `${u.id}:q${i}`, src: { t: 's', id: chatKey(u) }, level: u.level, kind: 'pick', mode: 'ask', quiz: true, talk: true, sent: true, note: true, ask: i ? 'What happened?' : 'Find the rule', q, deq: qDe, dir: qDe === de ? '' : de ? 'en-de' : 'de-en', opts: shuffle(r.opts), a: r.a, say: de ? r.a : '', full: i ? r.a : r.title, en: '', ev: i ? r.a : r.title, g: '', sub: '', why: i ? '' : r.why, title: u.title, ...(i ? {} : { examples: r.ex.map(x => x.en ? `${x.de} = ${x.en}` : x.de) }) };
}
/* What follows the chat: one question to see that you followed it, the rule, and then the rule at work.
   q1: the first question, rule, t0: a sentence that needs it. A chat without such sentences borrows cards from its pattern (p0, p1). */
const chatSteps = u => [`q${u.qs.length}`, 'rule', ...(u.drills.length ? u.drills.map((_, i) => 't' + i) : u.rule.pat ? ['p0', 'p1'] : [])];
/* A sentence that needs the rule. You write or say it, or build it when typing is off. */
function drillCard(state, u, step, set = {}) {
  if (step[0] === 'p') return { ...patternCard(PAT[u.rule.pat], -1, !!set.type, false), drill: step };
  const d = u.drills[+step.slice(1)], key = `c:${u.id}.t${step.slice(1)}`, at = SENT[key] ? key : CHAT_LINES.find(i => cleanText(i.x.de) === cleanText(d.de))?.key;
  return { ...ownCard(state, at, set), ...(/^(b1|b6|g8)$/.test(u.rule.pat) ? { fresh: [] } : {}), own: false, drill: step, pat: u.rule.pat, ask: 'Use the rule', why: u.rule.why }; // where the rule is about building long words, the meaning would give the word away
}

/* ---------- Your turn ---------- */
const PLAY_LINES = 5, practice = u => CHAT_LINES.filter(i => i.unit === u.n && /\.s\d+$/.test(i.key) && !u.lines.some(l => cleanText(l.de) === cleanText(i.x.de))), turnLines = u => Math.min(PLAY_LINES, practice(u).length);
/* The practice sentence you have not had that uses the most of the new words the others left out. Short ones first. */
function nextOwn(state, u) {
  const l = practice(u), fresh = l.filter(i => !state.seen?.[i.key]), mine = new Set(u.words.map(w => w.de)), used = new Set(l.filter(i => state.seen?.[i.key]).flatMap(itemWords));
  const worth = i => itemWords(i).filter(id => mine.has(id) && !used.has(id)).length * 3 - Math.abs(i.n - 5) * .3;
  return fresh.sort((a, b) => worth(b) - worth(a))[0]?.key || '';
}
/* The sentences your turn will ask for, when none has been seen */
const _OWN_SET = {};
function ownSet(u) { if (_OWN_SET[u.n]) return _OWN_SET[u.n]; const st = { seen: {} }, l = []; for (let i = 0; i < turnLines(u); i++) { const k = nextOwn(st, u); st.seen[k] = 1; l.push(cleanText(SENT[k].x.de)); } return _OWN_SET[u.n] = new Set(l); }
/* Words of a sentence that neither the chat nor anything before it has shown. From A2 on the practice sentences have some. */
function unknownIn(state, u, de) {
  const here = new Set([...u.lines, ...u.words].flatMap(x => lineWords(x.de)).map(t => t.toLowerCase()));
  return newIn(state, de, { unit: u }).filter(x => !here.has(x.de.toLowerCase())).map(x => ({ ...x, de: x.base }));
}
/* A sentence from the English, without help: typed or said while it is of a size to hold in your head, from tiles when it is longer */
function ownCard(state, key, set = {}, roll = Math.random) {
  const ways = [...(set.type ? ['type', 'type'] : []), ...(set.speak ? ['speak'] : [])], { n, x, unit } = SENT[key];
  return { ...sentCard(state, key, { ...set, mode: ways.length && n <= 10 ? ways[Math.floor(roll() * ways.length)] : 'build' }), own: true, fresh: unknownIn(state, PATH[unit - 1], x.de) };
}

/* ---------- Skipping ahead ---------- */
/* For whoever knows more than the course thinks: one new sentence from each chat that is still ahead. Right, and the chat is behind you.
   After a mistake the same chat asks once more. The second mistake ends it, so that guessing does not carry you far. */
const LEAP_CHATS = 10, LEAP_MISSES = 2, LEAP_SOON = 10;
/* The sentence of a chat that shows the most: many of its new words, not seen before, and of a size to hold in your head. not: the ones already asked */
function leapKey(state, u, not = []) {
  const mine = new Set(u.words.map(w => w.de)), worth = i => itemWords(i).filter(id => mine.has(id)).length * 3 - (state.seen?.[i.key] ? 6 : 0) - (i.n < 3 || i.n > 10 ? 6 : 0) - Math.abs(i.n - 6) * .3;
  return CHAT_LINES.filter(i => i.unit === u.n && /\.[st]\d+$/.test(i.key) && !not.includes(i.key)).sort((a, b) => worth(b) - worth(a))[0]?.key || '';
}
/* Asked without help. Only words that no chat explains show their meaning: one from a chat you want to skip would be given away. */
function leapCard(state, u, not = [], set = {}) {
  const key = leapKey(state, u, not); if (!key) return null;
  return { ...ownCard({ ...state, s: { ...state.s, [chatKey(u)]: [1, 0, 0, 0, 1, 5] } }, key, set), own: false, leap: true, ask: `Chat ${u.n}, in German` };
}
/* A chat you skip is done. The words you have just used are known. The others are taken on trust and asked for within the next days, so a gap shows soon. */
function leapOver(state, u, key, now = Date.now()) {
  const used = new Set(key ? itemWords(SENT[key]) : []), known = id => strengthOf(state.w[id]) > 0; state.w ||= {}; state.s ||= {}; state.seen ||= {};
  for (const id of used) if (known(id)) state.w[id] = reviewWord(state.w[id], 3, { now, fit: state.fit || 1 });
  u.words.forEach(({ de: id }, i) => { if (known(id)) return; const day = (u.n * 3 + i) % LEAP_SOON; state.w[id] = used.has(id) ? [3, now + (5 + day) * DAY_MS, now, 0, 8, 5] : [2, now + (1 + day) * DAY_MS, now, 0, 3, 5]; }); // spread out, so that no day gets them all
  if (!chatDone(state, u)) state.s[chatKey(u)] = [2, now + (LEAP_SOON + u.n % 14) * DAY_MS, now, 0, 8, 5];
  if (key) state.seen[key] = dayNo(now);
}
/* Nearly everything right today: then the way ahead is offered first */
const LEAP_READY = .95, leapReady = dr => dr?.n >= 10 && dr.ok / dr.n >= LEAP_READY;

/* ---------- The plan ---------- */
/* The most reviews in a day, by the daily goal. A pile is worked off beside the new chat, in time the goal has anyway.
   Only with more words waiting than two such days hold is today just for them, and never two days in a row: whoever finds it hard must get to something new too. */
const REVIEWS_MAX = { 15: 24, 30: 40, 50: 55, 100: 80 }, reviewsMax = state => REVIEWS_MAX[state.set?.goal] || REVIEWS_MAX[30], catchUp = state => 2 * reviewsMax(state);
/* What the next day with a chat would hold, or null once there is no chat left. short: only the reviews. force: the new chat too, however much is waiting */
function chatPlan(state, now = Date.now(), { short = false, force = false, rested = false } = {}) {
  const u = nextChat(state); if (!u) return null;
  const words = dueIds(state, now).length, late = !force && !rested && words > catchUp(state), again = againChats(state, u, now, 1), rest = !short && !late;
  const review = Math.min(reviewsMax(state), Math.ceil(words / 1.7) + Math.min(REVIEW_OLDS, dueSents(state, now).length) + Math.min(REVIEW_PATS, waitingPats(state, now).length));
  return { unit: u.n, late, short: !rest, again, againTarget: again.reduce((n, k) => n + SENT[k].x.mine.length, 0), reviewTarget: review, newTarget: rest ? 2 * u.words.filter(w => !(strengthOf(state.w?.[w.de]) > 0)).length : 0, chatTarget: rest ? 1 + chatSteps(u).length : 0, playTarget: rest ? turnLines(u) : 0, waiting: words };
}
/* The record of a day, in the save: what it holds and how far you are. A long run has the parts review, new, talk, speak and story (js/course.js).
   run: how many runs there were today before this one. carry: the run it goes on from, so that the last page counts both.
   short: only what is waiting. skip: only what is new, because the reviews are behind you. */
const dayParts = dr => DAY_STAGES[dr?.kind === 'chat' ? 'chat' : 'long'].slice(0, -1);
function newRun(state, { day = '', now = Date.now(), run = 0, carry = null, short = false, force = false, skip = false, due = 0, story = () => '' } = {}) {
  const c = carry || {}, both = { day, run, n: c.n || 0, ok: c.ok || 0, xp: c.xp || 0, base: c.base ?? knownInAMonth(state, now), chats: c.chats || 0, dialogs: [...(c.dialogs || [])], newWordIds: [...(c.newWordIds || [])], crackedIds: [...(c.crackedIds || [])], talk: null };
  const y = state.daily, rested = y?.kind === 'chat' && (y.day === day ? !!y.rested : !!y.late); // the day before was only for reviews
  const p = isChatDay(state) && chatPlan(state, now, { short, force, rested });
  if (p) {
    const { waiting, ...plan } = { ...p, ...(skip ? { again: [], againTarget: 0, reviewTarget: 0 } : {}) }, dr = { ...both, kind: 'chat', rested, ...plan, againDone: 0, reviewDone: 0, newDone: 0, chatDone: 0, playDone: 0, playOk: 0, pats: 0, olds: 0 };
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
/* How many chats one day can hold when everything goes well, by the daily goal */
const CHATS_A_DAY = { 15: 1, 30: 3, 50: 4, 100: 6 }, GOES_WELL = .9, GOES_ON = .8, WAITING_MAX = 25;
/* You have finished a chat. Is there another one today? With nine of ten right: as many as your goal allows. With eight of ten: half as many. Otherwise, or with a pile waiting, it is enough. */
function dayGoesOn(state, dr, now = Date.now()) {
  if (dr?.kind !== 'chat' || dr.short || dr.late || dr.enough || !dr.n || !nextChat(state) || dueIds(state, now).length > WAITING_MAX) return false;
  const share = dr.ok / dr.n, most = CHATS_A_DAY[state.set?.goal] || CHATS_A_DAY[30];
  return share >= GOES_ON && (dr.chats || 0) < (share >= GOES_WELL ? most : Math.ceil(most / 2));
}
/* A chat that did not go well comes back tomorrow. One that did waits until you are about to forget it. */
const FIRST_AGAIN = 20 * 36e5;
function finishChat(state, key, right, all, how) {
  const first = !state.s?.[key], share = finishDialog(state, key, right, all, how);
  if (first && SENT[key].path && share < GOES_WELL) state.s[key][1] = Math.min(state.s[key][1], (how?.now || Date.now()) + FIRST_AGAIN);
  return share;
}
