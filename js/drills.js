/* Sentence practice: turns js/sentences.js into cards and decides which one comes next.
   DOM-free, so test/check.js can run it in Node. Loaded after learn.js.
   Every item has a key: b: (bend one sentence), e: (everyday German), a: (answer someone), o: (a sentence of your own), d: (a dialogue you play one side of),
   c: (one sentence out of the fifty chats, there to bring due words back).
   Memory sits in state.s, in the same shape as a word: [box, due, last, misses, strength, difficulty], plus how many steps of a bend you have seen.
   A c: sentence has no memory of its own. It is the words in it that are remembered, and state.seen says on which day you last had it. */

const SENT = {};
for (const [t, l] of [['b', BENDS], ['e', REALS], ['a', REPLIES], ['d', DIALOGS]]) for (const x of l) SENT[`${t}:${x.id}`] = { key: `${t}:${x.id}`, t, level: x.level, x };
/* The fifty chats are dialogues too. path: which one it is. They come in their own order (js/daily.js), so nothing here picks a new one. */
for (const u of PATH) SENT['d:' + u.id] = { key: 'd:' + u.id, t: 'd', level: u.level, x: u, path: u.n };
{
  const had = new Set(), add = (u, l, key, chat) => { const n = sentToks(l.de).length, same = cleanText(l.de); if (n < 2 || had.has(same) || /\.\.\.|[“”]/.test(l.de)) return; had.add(same); SENT[key] = { key, t: 'c', level: u.level, x: l, unit: u.n, chat, n }; };
  for (const u of PATH) { u.say.forEach((l, i) => add(u, l, `c:${u.id}.s${i}`, false)); u.lines.forEach((l, i) => add(u, l, `c:${u.id}.l${i}`, true)); u.drills.forEach((l, i) => add(u, l, `c:${u.id}.t${i}`, false)); }
}
const SENT_OF = {}; for (const i of Object.values(SENT)) (SENT_OF[i.t] ??= []).push(i); // the same by kind
const sentItem = (state, key) => SENT[key] || (key.startsWith('o:') && state.own?.[key.slice(2)]?.de ? { key, t: 'o', level: 'A1', x: state.own[key.slice(2)] } : null);
const stepsSeen = ws => ws?.[6] || 0;
const isOpenBend = (state, key) => key[0] === 'b' && !!SENT[key] && stepsSeen(state.s?.[key]) < SENT[key].x.steps.length;
/* A bend you have started but not finished: it goes on where you stopped */
const openBend = state => Object.keys(state.s || {}).find(k => isOpenBend(state, k)) || '';
/* Dialogues have their own part of the day, so they do not wait here */
const dueSents = (state, now = Date.now()) => Object.keys(state.s || {}).filter(k => k[0] !== 'd' && state.s[k][1] <= now && sentItem(state, k) && !isOpenBend(state, k)).sort((a, b) => state.s[a][1] - state.s[b][1]);
/* The next new item of one kind: near your level, made of words you know, and close to the word order you were last measured at */
const _ITEM_WORDS = new Map();
function itemWords(i) {
  if (_ITEM_WORDS.has(i.key)) return _ITEM_WORDS.get(i.key);
  const x = i.x, lines = i.t === 'b' ? x.steps.map(s => s.de) : i.t === 'e' ? [x.real] : i.t === 'a' ? [x.hear.de, x.good.de] : i.t === 'd' ? x.lines.map(l => l.de) : i.t === 'c' ? [x.de] : [], ids = uniq(lines.flatMap(l => wordsIn(l)));
  _ITEM_WORDS.set(i.key, ids); return ids;
}
const stageOfBend = x => x.stage || (typeof BEND_STAGE !== 'undefined' && BEND_STAGE[x.id]) || 0;
function newSent(state, t) {
  const floor = LEVEL_IDX[state.wordFloor] || 0, at = Math.max(floor, maxUnlockedLevelIdx(state)), l = SENT_OF[t].filter(i => !i.path && !state.s?.[i.key]), near = l.filter(i => LEVEL_IDX[i.level] >= floor);
  const cost = i => {
    const ids = itemWords(i), lv = LEVEL_IDX[i.level] - at, st = t === 'b' && state.stageAt ? Math.abs(stageOfBend(i.x) - (state.stage || 1) - .5) - .5 : 0;
    const newer = ids.length ? ids.filter(id => !state.w?.[id] && LEVEL_IDX[WORD[id].level] >= floor).length / ids.length : 0; // the share of words you have never met
    return (lv > 0 ? lv * 1.2 : -lv * .25) + newer * 1.5 + hold(st, 0, 3) * .15 + (t === 'b' && i.x.forged !== undefined ? .35 + (state.seeds?.[i.x.forged] || 0) * .5 : 0);
  };
  if (t === 'b') { state = { ...state, seeds: {} }; const last = Object.keys(state.s || {}).filter(k => SENT[k]?.x.forged !== undefined).sort((a, b) => state.s[b][2] - state.s[a][2]).slice(0, 8); for (const k of last) state.seeds[SENT[k].x.forged] = 1; } // the same task twice in a week is dull
  let best = '', low = Infinity; for (const i of near.length ? near : l) { const c = cost(i); if (c < low) { low = c; best = i.key; } }
  return best;
}
/* For every family of bends, two answers and two everyday lines. room: how many cards are left, since a family is five or six in a row. */
const TALK_SHARE = { b: 1, a: 2, e: 2 };
function nextTalk(state, skip = () => false, now = Date.now(), room = 99) {
  const open = openBend(state); if (open) return open;
  const had = { b: 0, a: 0, e: 0 }; for (const k of Object.keys(state.s || {})) if (SENT[k]) had[k[0]]++;
  for (const t of Object.keys(TALK_SHARE).filter(t => t !== 'b' || room > 2).sort((a, b) => had[a] / TALK_SHARE[a] - had[b] / TALK_SHARE[b])) { const k = newSent(state, t); if (k && !skip(k)) return k; }
  const met = Object.keys(state.s || {}).filter(k => k[0] !== 'd' && sentItem(state, k) && !skip(k)); // everything has been met: the one closest to fading
  return met.sort((a, b) => fresh01(state, a, now) - fresh01(state, b, now))[0] || '';
}
const fresh01 = (state, k, now) => { const ws = state.s[k], s = strengthOf(ws); return s > 0 ? recallChance((now - ws[2]) / DAY_MS, s * (state.fit || 1)) : .5; };

function reviewSent(ws, card, grade, how) {
  const out = reviewWord(ws, grade, how);
  if (card.src.id[0] === 'b') out[6] = Math.max(stepsSeen(ws), (card.step ?? 0) + 1);
  return out;
}

/* ---------- Cards ---------- */
/* The words of a sentence that were not in the one before, between stars */
function markChange(from, to) {
  const key = w => cleanText(w), a = from.split(' ').map(key), words = to.split(' '), b = words.map(key), L = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const kept = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { kept.add(j); i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  if (kept.size < Math.min(2, words.length - 1)) return to; // a new sentence altogether: marking everything says nothing
  let out = '', on = false;
  words.forEach((w, n) => { const m = !kept.has(n), [, core, end] = w.match(/^(.*?)([.,!?…]*)$/), last = m && (n === words.length - 1 || kept.has(n + 1)); out += (n ? ' ' : '') + (m && !on ? '*' : '') + (last ? core + '*' + end : w); on = m && !last; });
  return out;
}
/* The first tile must not give itself away with its capital letter */
const isNounTile = t => { const w = t.replace(/[^A-Za-zÄÖÜäöüß]/g, ''); return /^[A-ZÄÖÜ]/.test(w) && ['r', 'e', 's', 'p'].some(g => WORD[`${g} ${w}`]); };
const lowerFirst = l => l.map((t, i) => i || isNounTile(t) || /^(Sie|Ihnen|Ihr\w*)$/.test(t) ? t : t[0].toLowerCase() + t.slice(1));
function tiles(de, also = [], from = '', extra = null) {
  const cut = d => lowerFirst(sentToks(d)), toks = cut(de), low = toks.map(cleanText), sorted = l => [...l].map(cleanText).sort().join(' ');
  const old = from ? cut(from).filter(t => !low.includes(cleanText(t))) : [], spare = old.length ? any(old) : SPARE[toks.find(t => SPARE[t] && !low.includes(SPARE[t]))] || extra?.(low) || '';
  return { toks: shuffle(spare ? [...toks, spare] : toks), ...(spare ? { spare, need: toks.length } : {}), end: sentEnd(de), a: uniq([toks.join(' '), ...also.filter(d => sorted(cut(d)) === sorted(toks)).map(d => { const left = [...toks]; return cut(d).map(t => left.splice(left.findIndex(x => cleanText(x) === cleanText(t)), 1)[0]).join(' '); })]) }; // another order, spelled with the same tiles
}
const nothingNew = (from, de) => { const had = cleanText(from).split(' '); return cleanText(de).split(' ').every(w => had.includes(w)); };
const others = (l, x, f) => shuffle(l.filter(y => y !== x)).map(f);
const nearLevel = (l, x) => { const n = LEVEL_IDX[x.level], near = l.filter(y => Math.abs(LEVEL_IDX[y.level] - n) <= 1); return near.length > 4 ? near : l; };

/* English has one "you", German has three. Says which one is meant, whenever the English alone can't. */
function whichYou(de, en) {
  if (!/\byou(r|rs|rself)?\b/i.test(en) || /\byou (two|all|both)\b|\b(both|all) of you\b/i.test(en)) return '';
  if (/(?<![.!?:„“"] )(?<!^)\b(Sie|Ihnen|Ihr|Ihre[nmrs]?)\b/.test(de) || /^Sie \S+n\b/.test(de)) return 'polite: Sie';
  if (/\b(du|dich|dir|dein\w*)\b/i.test(de)) return ''; // then ihr is "her"
  return /\b(ihr|euch|euer|eure[nmrs]?)\b/i.test(de) ? 'to more than one friend: ihr' : '';
}
/* Wrong meanings for a sentence you hear: others that share words with it, so the ear has to do the work */
function chatDecoys(it) {
  const mine = new Set(itemWords(it)), pool = SENT_OF.c.filter(i => i !== it && i.unit <= Math.max(3, it.unit) && i.x.en !== it.x.en);
  return shuffle(pool).slice(0, 250).map(i => [i.x.en, itemWords(i).filter(id => mine.has(id)).length - Math.abs(i.n - it.n) * .4]).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([en]) => en);
}

/* Casual greetings that mean the same thing between friends or neighbours. Formal lines stay exact. */
function alsoGreet(de, also = []) {
  const out = [];
  for (const s of [de, ...also]) {
    if (/\b(Herr|Frau|Sie|Ihnen|Ihr)\b/.test(s)) continue;
    if (/^Hallo(?=[!,.\s]|$)/.test(s)) out.push(s.replace(/^Hallo/, 'Hi'));
    else if (/^Hi(?=[!,.\s]|$)/.test(s)) out.push(s.replace(/^Hi/, 'Hallo'));
    else if (/^Hey(?:,\s+|\s+)[A-ZÄÖÜ]/.test(s)) out.push(s.replace(/^Hey/, 'Hi'), s.replace(/^Hey/, 'Hallo'));
  }
  return out;
}

/* A tile too many for a sentence of the chats: a small word its chat has and the sentence has not, so nothing is solved by using up the tiles */
const GREETS = ['hallo', 'hi', 'hey'];
const chatSpare = u => low => { const l = uniq([...u.lines, ...u.say].flatMap(x => sentToks(x.de)).map(t => t.replace(/[^A-Za-zÄÖÜäöüß]/g, '')).filter(t => /^[a-zäöüß]{2,}$/.test(t) && !low.includes(t) && !GREETS.includes(t))); return l.length ? any(l) : ''; };

/* key: which item. opt: {type, typeMore, audio, speak}, what the settings allow. step: which bend to ask, otherwise the next or a random one. */
function sentCard(state, key, { type = false, typeMore = false, audio = false, speak = false, step = -1, mode = '' } = {}) {
  const it = sentItem(state, key); if (!it) return null;
  const { t, x } = it, ws = state.s?.[key], first = !ws, s = strengthOf(ws), c = { src: { t: 's', id: key }, level: it.level, sent: true, talk: true, note: true, g: '', sub: '' };
  /* the ways to ask for a whole German sentence when you have the English */
  const strict = /^start with/.test(x.tip || ''); // the order is what is asked for
  const produce = (de, also, en, from, easy) => {
    also = [...also, ...alsoGreet(de, also)];
    if (!strict && (!from || !nothingNew(from, de))) also = [...also, ...[de, ...also].flatMap(alsoTurned)]; // "Heute hab ich" is as right as "Ich hab heute", unless the order is the exercise
    const n = sentToks(de).length, ways = [...(n <= 11 ? easy ? ['build', 'build'] : ['build'] : []), ...(type ? easy ? ['type'] : ['type', 'type', ...(typeMore ? ['type'] : [])] : []), ...(speak && !easy && de.length < 60 && !(from && nothingNew(from, de)) ? ['speak'] : [])]; // the microphone hears words, not their order
    const m = mode && mode !== 'hear' && mode !== 'dict' ? mode : any(ways.length ? ways : ['build']);
    Object.assign(c, { mode: m, dir: 'en-de', q: en, sub: x.tip ? esc(x.tip) : whichYou(de, en), a: uniq([de, ...also]), say: de, full: from ? markChange(from, de) : de, en, ev: `${de} = ${en}`, deq: false });
    if (m === 'build') Object.assign(c, { kind: 'build', ask: from ? 'Change the sentence' : 'Build the sentence', lower: true }, tiles(de, also, from, t === 'c' ? chatSpare(PATH[it.unit - 1]) : null));
    else Object.assign(c, { kind: m, ask: from ? 'Change the sentence' : m === 'type' ? 'Type it in German' : 'Say it in German' });
  };
  const listen = (de, en, wrong, m) => m === 'dict'
    ? Object.assign(c, { mode: 'dict', kind: 'type', hear: true, ask: 'Listen and type the sentence', q: '', a: [de], say: de, full: de, en, ev: `${de} = ${en}` })
    : Object.assign(c, { mode: 'hear', kind: 'pick', hear: true, ask: 'Listen. What does it mean?', dir: 'de-en', q: '', opts: few(en, wrong), a: en, say: de, full: de, en, ev: `${de} = ${en}` });

  if (t === 'b') {
    const n = x.steps.length, seen = stepsSeen(ws), open = seen < n, i = step >= 0 ? step : open ? seen : rnd(n), st = x.steps[i];
    Object.assign(c, { key: `${key}:${i}`, step: i, why: st.why, title: x.title });
    const wrong = [...shuffle(x.steps.filter(y => y !== st)).slice(0, 2), ...shuffle(any(nearLevel(BENDS, x)).steps)].map(y => y.en);
    if (open && !i) return Object.assign(c, { mode: 'meet', kind: 'pick', ask: 'What does it mean?', dir: 'de-en', q: st.de, deq: true, opts: few(st.en, wrong), a: st.en, say: st.de, full: st.de, en: st.en, ev: `${st.de} = ${st.en}` });
    if (open || step >= 0) { const from = x.steps[Math.max(0, i - 1)]; if (i) c.from = from; produce(st.de, st.also, st.en, i ? from.de : '', open && i < 3); return c; }
    const m = mode || any(audio ? ['', '', '', '', 'hear', ...(type ? ['dict', 'dict'] : [])] : ['']);
    if (m === 'hear' || m === 'dict') return listen(st.de, st.en, wrong, m);
    const from = s < 12 ? any(x.steps.filter(y => y !== st)) : null; // once it sits, there is nothing to lean on
    if (from) c.from = from;
    produce(st.de, st.also, st.en, from?.de || '', false);
    return c;
  }
  if (t === 'e') {
    Object.assign(c, { key, why: x.why, talk: false });
    const m = mode || (first || ws[0] < 1 ? 'meet' : any(['make', 'make', ...(audio ? ['hear'] : [])]));
    if (m === 'hear') return listen(x.real, x.en, others(nearLevel(REALS, x), x, y => y.en), 'hear');
    if (m === 'meet' || !type || x.real.length > 44) return Object.assign(c, { mode: 'meet', kind: 'pick', ask: 'How would a German friend say it?', q: x.book, deq: true, sub: esc(x.en), opts: few(x.real, others(nearLevel(REALS, x), x, y => y.real)), a: x.real, say: x.real, full: x.real, en: x.en, ev: `${x.real} = ${x.en}` });
    return Object.assign(c, { mode: 'make', kind: 'type', ask: 'Say it the everyday way', q: x.book, deq: true, sub: esc(x.en), a: [x.real], say: x.real, full: x.real, en: x.en, ev: `${x.real} = ${x.en}` });
  }
  if (t === 'c') {
    Object.assign(c, { key, why: '', note: false, title: `Chat ${it.unit}` });
    const m = mode || any(audio && it.n > 2 ? ['', '', '', 'hear'] : ['']);
    if (m === 'hear' || m === 'dict') return listen(x.de, x.en, chatDecoys(it), m);
    produce(x.de, x.also, x.en, '', false); return c;
  }
  if (t === 'd') return dialogCard(state, key, { type, audio, speak, turn: Math.max(0, step), how: mode || 'cue' });
  if (t === 'a') {
    const { hear, good, bad } = x;
    Object.assign(c, { key, scene: x.scene, line: hear, why: '' });
    if (mode === 'pick' || !mode && (first || ws[0] < 1)) return Object.assign(c, { mode: 'pick', kind: 'pick', hear: audio, ask: `${x.scene}. What do you say?`, q: audio ? '' : hear.de, deq: true, opts: shuffle([good.de, ...bad.map(b => b.de)]), a: good.de, whyBy: Object.fromEntries(bad.map(b => [b.de, b.why])), say: hear.de, sayAfter: good.de, full: good.de, en: good.en, ev: `${hear.de} · ${good.de} = ${good.en}` });
    produce(good.de, [], good.en, '', false); // you know what they asked, now answer it yourself
    return Object.assign(c, { ask: `${x.scene}. Answer them.`, hear: audio, showQ: true, say: hear.de, sayAfter: good.de, ev: `${hear.de} · ${good.de} = ${good.en}` });
  }
  Object.assign(c, { key, why: '', mine: true }); produce(x.de, [], x.en, '', false); return c;
}

/* ---------- Dialogues: you play one side ----------
   how: 'echo' (hear your line, say it after them) or 'cue' (you only get the English).
   Without a microphone the same line is built from tiles, so the part works in a quiet room too. The short lines of a chat are typed: two tiles are no exercise. */
function dialogCard(state, key, { type = false, audio = false, speak = false, turn = 0, how = 'cue' } = {}) {
  const x = SENT[key].x, at = x.mine[turn], me = x.lines[at], before = x.lines.slice(turn ? x.mine[turn - 1] + 1 : 0, at), heard = before.length ? { de: before.map(l => l.de).join(' '), en: before.map(l => l.en).join(' ') } : null, echo = how === 'echo';
  const c = { src: { t: 's', id: key }, key: `${key}:${turn}`, level: x.level, sent: true, talk: true, note: true, g: '', sub: '', dlg: true, who: x.who, turn, how, mode: how, title: x.title, why: '', voice: x.sex, a: uniq([me.de, ...me.also, ...alsoGreet(me.de, me.also)]), full: me.de, en: me.en, ev: `${me.de} = ${me.en}`, deq: false, dir: 'en-de', q: me.en, sayAfter: me.de };
  if (heard) Object.assign(c, { line: heard, told: heard });
  if (!turn || !heard) c.scene = x.scene;
  c.log = x.lines.slice(0, at).map((l, i) => ({ me: l.me, de: l.de, en: l.en, now: !echo && i >= at - before.length })); // what was said so far. The last thing they said is for your ears first
  c.say = echo || !heard ? me.de : heard.de; c.hear = audio && (echo || !!heard); c.showQ = true; // you hear them, or in an echo yourself
  if (echo && heard) c.lead = heard.de; // first them, then you
  const ask = !echo ? (heard ? `Reply to ${x.who}` : `Start the conversation with ${x.who}`) : '';
  if (!echo) c.sub = whichYou(me.de, me.en);
  if (speak) return Object.assign(c, { kind: 'speak', ask: echo ? 'Repeat your reply' : ask }, echo ? { q: me.de, deq: true, dir: '', sub: esc(me.en) } : {});
  const n = sentToks(me.de).length;
  if (type && (n > 14 || SENT[key].path && n < 4)) return Object.assign(c, { kind: 'type', ask: echo ? 'Type your reply' : ask });
  if (n < 2) { const mine = [...x.mine.map(i => x.lines[i]), ...PATH[0].mine.map(i => PATH[0].lines[i])].filter(l => sentToks(l.de).length < 4).map(l => l.de); return Object.assign(c, { kind: 'pick', ask: echo ? 'Pick your reply' : ask, opts: few(me.de, mine), a: me.de }); } // one word is no sentence to build
  return Object.assign(c, { kind: 'build', lower: true, ask: echo ? 'Build your reply' : ask }, tiles(me.de, me.also));
}
/* The dialogue for today: one that is due, then a new one near your level, then the one that has waited longest. not: already done today */
function nextDialog(state, not = [], now = Date.now()) {
  const met = Object.keys(state.s || {}).filter(k => k[0] === 'd' && SENT[k] && !not.includes(k)).sort((a, b) => state.s[a][1] - state.s[b][1]), due = met.find(k => state.s[k][1] <= now);
  if (due) return due;
  const fresh = newSent({ ...state, s: { ...state.s, ...Object.fromEntries(not.map(k => [k, 1])) } }, 'd');
  return fresh || met[0] || '';
}
/* The lines to say, in order. A new dialogue is said twice: after them, then from the English. One you know is said once, or again if there is time. */
function dialogSteps(state, key, room = 8) {
  const n = SENT[key].x.mine.length, turns = [...Array(n).keys()], cue = turns.map(turn => ({ turn, how: 'cue' }));
  return state.s?.[key] ? cue : [...turns.map(turn => ({ turn, how: 'echo' })), ...(room >= n ? cue : [])];
}
/* Where you are in a conversation, short enough for the save: c0 is line 0 from the English, e0 after them, e0a once more after a miss */
const talkNote = t => ({ key: t.key, i: t.i, right: t.right, all: t.all, steps: t.steps.map(s => (s.how === 'cue' ? 'c' : 'e') + s.turn + (s.again ? 'a' : '')).join(' ') });
function talkFrom(note) {
  const x = SENT[note?.key]?.x, steps = String(note?.steps || '').split(' ').map(s => /^([ce])(\d+)(a?)$/.exec(s)).map(m => m && { turn: +m[2], how: m[1] === 'c' ? 'cue' : 'echo', ...(m[3] ? { again: true } : {}) }), i = Math.floor(+note?.i) || 0;
  return x?.mine && steps.every(s => s && s.turn < x.mine.length) && i >= 0 && i < steps.length ? { key: note.key, steps, i, right: Math.max(0, +note.right || 0), all: Math.max(0, +note.all || 0), cues: steps.some(s => s.how === 'cue') } : null;
}
/* How the whole dialogue went decides when it comes back */
function finishDialog(state, key, right, all, { now = Date.now(), recall = true } = {}) {
  const share = all ? right / all : 1; state.s ||= {};
  state.s[key] = reviewWord(state.s[key], share >= .9 ? 3 : share >= .5 ? 2 : 1, { recall, now, fit: state.fit || 1 });
  return share;
}

/* ---------- Making your own sentences (only when you ask for it) ---------- */
/* What to write about next. words: ids met today. A word from today first, then a situation you have not had, then the one longest ago. */
function nextMake(state, words = [], done = 0) {
  const made = state.made || {}, w = done % 2 ? null : [...words].reverse().map(id => WORD[id]).find(w => w && w.pos !== 'p' && !made['w:' + w.id] && !/\.\.\./.test(w.de));
  if (w) { const ex = getWordExample(w); return { id: 'w:' + w.id, level: w.level, word: w, task: `Use ${withArt(w)} (${w.en}) in a sentence that is true for you.`, de: ex?.de || '', en: ex?.en || '' }; }
  const floor = LEVEL_IDX[state.wordFloor] || 0, top = Math.max(floor, maxUnlockedLevelIdx(state)) + 1, open = MAKES.filter(m => !made[m.id]);
  return open.find(m => LEVEL_IDX[m.level] >= floor && LEVEL_IDX[m.level] <= top) || open[0] || [...MAKES].sort((a, b) => made[a.id] - made[b.id])[0];
}
const OWN_MAX = 200;
const ownId = de => { let h = 5381; for (const ch of cleanText(de)) h = (h * 33 ^ ch.codePointAt(0)) >>> 0; return h.toString(36); };
/* Your corrected sentence comes back tomorrow, like a word you are learning. Too long is no fun to repeat. */
function keepOwn(state, de, en, now = Date.now()) {
  if (!de || !en || sentToks(de).length > 14 || sentToks(de).length < 3) return '';
  const id = ownId(de); state.own ||= {}; state.s ||= {};
  if (state.own[id]?.de) return id;
  state.own[id] = { de, en, at: now }; state.s['o:' + id] ||= [1, now + 20 * 36e5, now, 0, 0, 0];
  const l = Object.entries(state.own).filter(([, x]) => x.de); if (l.length > OWN_MAX) for (const [k] of l.sort((a, b) => a[1].at - b[1].at).slice(0, l.length - OWN_MAX)) dropOwn(state, k);
  return id;
}

/* A sentence of your own you don't want to see again. The mark stays, or another device would bring it back. */
function dropOwn(state, id) { if (state.own?.[id]) state.own[id] = { gone: 1, at: state.own[id].at || 0 }; delete state.s?.['o:' + id]; }

/* How often the sentence stage goes back to one that is waiting instead of opening a new one: the longer the queue, the more often */
const dueShare = n => n > 12 ? .85 : n > 5 ? .6 : n ? .35 : 0;
