// node test/check.js : checks patterns, words, stories, grammar labs, placement, and tens of thousands of generated cards.
// The cards of the words are most of the work, so they are shared out over a few threads that run next to the rest.
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads'), SHARDS = 6, shard = isMainThread ? 0 : workerData;
const others = isMainThread ? Array.from({ length: SHARDS }, (_, i) => new Promise((ok, no) => new Worker(__filename, { workerData: i + 1 }).once('message', ok).once('error', no))) : [];
const fs = require('fs'), path = require('path'), js = f => fs.readFileSync(path.join(__dirname, '../js', f), 'utf8'), files = require('./files.js');
const mine = new Function('shard', 'SHARDS', 'bookJson', files.map(js).join('\n') + `
const bad = {}; const flag = (why, c) => { (bad[why] ??= new Set()).add(typeof c === 'string' ? c : c.key + ' | ' + c.q + ' | ' + JSON.stringify(c.opts || c.toks) + ' | ' + JSON.stringify(c.a)); };
const ids = PATTERNS.map(p => p.id);
if (!shard) for (const w of WORDS) {
  if (/ /.test(w.de.replace(/^sich /, '')) && !LITERAL[w.id]) flag('phrase without its literal meaning', w.id);
}
const litHome = new Set(WORDS.flatMap(w => [w.id, w.de.replace(/^sich /, '')]));
for (const [k, l] of Object.entries(LITERAL)) {
  if (!litHome.has(k)) flag('literal meaning of an unknown word', k);
  if (l.bits.length !== l.n || l.bits.some(b => !b[0] || !b[1])) flag('literal meaning does not match word for word', k);
  if (/[*~|=]/.test(l.why + l.bits.flat().join(''))) flag('stray mark in a literal meaning', k);
}
const LINES = WORDS.map(getWordExample).map(e => e?.de).filter(Boolean).concat([...JSON.stringify([BENDS, REALS, REPLIES, DIALOGS]).matchAll(/"(?:de|real|book|a)":"([^"]+)"/g)].map(m => m[1]), PATTERNS.flatMap(p => Array.from({ length: Math.max(20, p.items.length) }, (_, i) => bare((p.gen ? patternCard(p) : patternCard(p, i % p.items.length)).say || ''))).filter(s => /[.!?…]$/.test(s) && !/[=:]/.test(s) && lineWords(s).length > 2));
for (const s of new Set(LINES)) lineWords(s).forEach((t, i) => { const m = meaningIn(t, s, i); if (!m) flag('a word you can tap has no meaning', t + ' | ' + s); });
const said = new Set(PATTERNS.filter(p => ['x10', 'x16', 'b8'].includes(p.id)).flatMap(p => p.items.map((_, i) => bare(patternCard(p, i).say))));
for (const k in LIT_ITEM) { if (!said.has(k)) flag('literal meaning of an unknown pattern phrase', k); if (LIT_ITEM[k].bits.length !== LIT_ITEM[k].n) flag('literal meaning does not match word for word', k); }
PATTERNS.find(p => p.id === 'x10').items.forEach((_, i) => { const s = bare(patternCard(PATTERNS.find(p => p.id === 'x10'), i).say); if (!LIT_ITEM[s]) flag('idiom without its picture', s); });
for (const p of PATTERNS) if (!p.why || /[*|]/.test(p.why)) flag('pattern without a reason', p.id);
ids.filter(i => !ROUTE.includes(i)).forEach(i => flag('not on the route', i));
ROUTE.filter((x, i) => !ids.includes(x) || ROUTE.indexOf(x) !== i).forEach(i => flag('bad route entry', i));
for (const p of PATTERNS) {
  for (const k of ['formula', 'hook', 'rule', 'tag']) if (!p[k]) flag('pattern missing ' + k, p.id);
  for (const k of ['title', 'teaser', 'rule', 'hook', 'trap']) if (p[k] && ['*', '~~'].some(x => hl(p[k]).includes(x))) flag('stray mark in ' + k, p.id);
}
const test = (c, p) => {
  for (const k of ['ask', 'full', 'ev', 'say', 'kind', 'key']) if (!c[k] && !(k === 'say' && c.quiz)) flag('missing ' + k, c); // a question about a chat can have an English answer
  if (!c.q && !c.hear) flag('no question', c);
  if (/undefined|\\bnull\\b(?! acht| Uhr)|NaN/.test([c.q, c.sub, c.full, c.en, c.opts].join(' ').replace('null = ', ''))) flag('broken text', c);
  if ((c.full.match(/\\*/g) || []).length % 2) flag('odd stars', c);
  if (c.kind === 'pick' || c.kind === 'fix') {
    if (c.opts.filter(o => o === c.a).length !== 1) flag('answer not offered once', c);
    if (new Set(c.opts).size !== c.opts.length) flag('duplicate options', c);
    if (c.opts.length < 2) flag('too few options', c);
    if (c.opts.some(o => /\\*/.test(o))) flag('star in option', c);
  }
  if (c.kind === 'type' && !c.a.every(Boolean)) flag('no typed answer', c);
  if (c.kind === 'type' && judge(c.a[0], c.a, c) !== 'right') flag('typed answer rejected', c);
  if (c.kind === 'speak' && (!c.a.every(Boolean) || !judgeSpeech([c.a[0]], c.a, c).ok)) flag('speak answer rejected', c);
  if (c.kind === 'build') {
    const tiles = [...c.toks]; if (c.spare) tiles.splice(tiles.indexOf(c.spare), 1);
    if (c.a.some(a => a.split(' ').sort().join() !== tiles.join(' ').split(' ').sort().join())) flag('tiles do not match', c);
    if (c.spare && (c.need !== tiles.length || tiles.includes(c.spare))) flag('spare tile is not spare', c);
  }
  if (c.needArt && (!c.a.every(a => /^(der|die|das) /.test(a)) || judge(c.a[0].replace(/^\\S+/, c.a[0].startsWith('der') ? 'das' : 'der'), [c.a[0]], c) !== 'wrong-art')) flag('wrong article accepted', c);
  if (c.needArt && !articleMissing(c.a[0].replace(/^\\S+ /, ''), c)) flag('bare noun not sent back', c);
  // The direction tag must match what is asked: a German answer never says "to English", and a translation always has a tag
  if (c.dir && !/^(de-en|en-de|de-no|no-de)$/.test(c.dir)) flag('bad direction', c);
  if (/^(Say it in German|Type it in German|Build the sentence|Official 24-hour time)$/.test(c.ask) && !/^(en|no)-de$/.test(c.dir || '')) flag('should go into German', c);
  if (c.ask === 'What does it mean?' && c.dir !== 'de-en') flag('should go into English', c);
  if (/^(Fill the gap|Fix the mistake|der, die or das\\?|Read it aloud|Use it in the sentence|Complete the sentence)/.test(c.ask) && c.dir) flag('stays in German but has a direction', c);
  const h = getHint(c, p); if (!h || typeof h.text !== 'string' || !h.text) flag('bad hint', c);
  const em = explainMiss(c, c.opts?.[0] || '', p); if (typeof em !== 'string') flag('bad explainMiss', c); if (p?.hook && em === p.hook) flag('tip is not about this card', c); if (p && !em) flag('no tip on a miss', c);
};
let n = 0;
if (shard) { const part = (_, i) => i % SHARDS === shard - 1; wordCards(WORDS.filter(part)); sentCards([...Object.keys(SENT), 'o:x'].filter(part)); return { bad: Object.entries(bad).map(([k, v]) => [k, [...v]]), n }; }
for (const p of PATTERNS) { for (const t of [false, true]) for (let k = 0; k < (p.gen ? 350 : p.items.length * 6); k++, n++) test(patternCard(p, p.gen ? -1 : k % p.items.length, t, true), p); }
// Every sentence, in every way it can be asked
function sentCards(keys) {
  const all = { type: true, typeMore: true, audio: true, speak: true }, own = { de: 'Ich trinke heute Abend noch einen Kaffee.', en: 'I am having a coffee tonight.', at: 1 };
  for (const key of keys) for (const ws of [undefined, [1, 0, 0, 0, 0, 5, 9], [4, 0, 0, 0, 30, 5, 9]]) {
    const st = { s: ws ? { [key]: ws } : {}, own: { x: own }, w: {}, p: {} };
    const modes = key[0] === 'b' ? ['', 'build', 'type', 'speak', ...(ws ? ['hear', 'dict'] : [])] : key[0] === 'e' ? ['', 'meet', 'make', 'hear'] : key[0] === 'a' ? ['', 'pick', 'build', 'type', 'speak'] : key[0] === 'd' ? ['echo', 'cue'] : key[0] === 'c' ? ['', 'build', 'type', 'speak', 'hear'] : ['', 'build', 'type', 'speak'];
    for (const mode of modes) for (const step of key[0] === 'b' ? SENT[key].x.steps.map((_, i) => i) : key[0] === 'd' ? SENT[key].x.mine.map((_, i) => i) : [-1]) {
      const c = sentCard(st, key, { ...all, mode, step }); n++; test(c, null);
      if (c.src.t !== 's' || c.src.id !== key || !c.key.startsWith(key)) flag('sentence card has the wrong source', c);
      if (c.kind === 'build') { const right = c.a[0].split(' ').length; if (right < 2) flag('sentence too short to build', c); }
      if (c.from && c.from.de === bare(c.full)) flag('changed sentence is the same', c);
      if (c.kind === 'speak' && c.from && !nothingNew(c.from.de, c.say) && judgeSpeech([c.from.de], c.a, c).ok) flag('saying the old sentence counts as right', c);
      if (c.kind === 'type' && c.from && judge(c.from.de, c.a, c) === 'right') flag('typing the old sentence counts as right', c);
    }
    const quiet = sentCard(st, key, {}); test(quiet, null); if (quiet.hear || ['type', 'speak'].includes(quiet.kind)) flag('sentence card ignores the settings', quiet);
  }
}
// Every single word is met in a sentence, starting with story lines
function wordCards(list) {
  for (const w of list) for (let b = 0; b < 5; b++, n++) test(wordCard(w, b, { type: true, audio: true, speak: true }), null);
  for (const w of list) {
    const ex = getWordExample(w);
    if (!ex && !w.framed) continue;
    if (!ex || !ex.de || !ex.en || !ex.unit && (!ex.q || !ex.match)) flag('missing word example', w.id); // in a line of a chat a split verb stands in two places, so it leaves no single gap
    const cl = wordCard(w, 4, { type: true, audio: true, speak: true, forceMode: 'cloze' });
    test(cl, null);
    const sp = wordCard(w, 4, { type: true, audio: true, speak: true, forceMode: 'speak' });
    test(sp, null);
    const dc = wordCard(w, 3, { type: true, audio: true, speak: true, forceMode: 'dictate' });
    test(dc, null);
    // Whole-sentence cards: build it from tiles, hear it and pick the meaning, hear it and type it
    const n = ex ? ex.de.replace(/[.?!…]+$/, '').trim().split(/\s+/).length : 0;
    if (n >= 4 && n <= 9) { const sb = wordCard(w, 3, { type: true, audio: true, speak: true, forceMode: 'sbuild' }); test(sb, null); if (sb.kind !== 'build' || sb.full !== ex.marked) flag('bad sentence build', sb); }
    if (n >= 3) { const sh = wordCard(w, 2, { type: true, audio: true, speak: true, forceMode: 'shear' }); test(sh, null); if (!sh.hear || sh.q || sh.a !== ex.en) flag('bad sentence listening', sh); }
    if (n >= 3 && n <= 8 && ex.de.length <= 60) { const sd = wordCard(w, 3, { type: true, audio: true, speak: true, forceMode: 'sdict' }); test(sd, null); if (judge(ex.de.toLowerCase().replace(/[,.!?]/g, ''), sd.a, sd) === 'wrong') flag('sentence dictation too strict', sd); }
  }
}
{
  const fromStory = WORDS.filter(w => getWordExample(w)?.fromStory).length;
  if (fromStory < 200) flag('too few story examples', String(fromStory));
  // Production ratio check on strong words (box 4)
  let prod = 0, clozeCnt = 0;
  const framed = WORDS.filter(w => w.framed); // casual phrases have no example sentence
  for (let i = 0; i < 400; i++) {
    const c = wordCard(framed[i % framed.length], 4, { type: true, audio: true, speak: true });
    if (c.kind !== 'pick') prod++;
    if (c.mode === 'cloze' || c.sent) clozeCnt++;
  }
  if (prod < 300) flag('box 4 words too little production', prod + '/400');
  if (clozeCnt < 200) flag('box 4 words too few sentence cards', clozeCnt + '/400');
  // Speech grading checks
  if (!judgeSpeech(['der Hund'], ['Hund'], { g: 'r' }).ok) flag('judgeSpeech basic', 'der Hund');
  if (!judgeSpeech(['Ich habe 2 Hunde'], ['Ich habe zwei Hunde']).ok) flag('judgeSpeech numbers', '2/zwei');
  if (judgeSpeech(['völlig falsch'], ['der Tisch'], { g: 'r' }).ok) flag('judgeSpeech false positive', 'wrong');
  if (!judgeSpeech(['Hai'], ['Hi!']).ok || !judgeSpeech(['Hey'], ['Hi!']).ok || !judgeSpeech(['Hai nein Tom'], ['Hallo! Nein, Tom!', 'Hi! Nein, Tom!']).ok) flag('judgeSpeech greeting homophones', 'hi/hai/hey');
}
for (const w of WORDS) {
  if (!w.en || !w.de) flag('word without meaning', w.id);
  if (!w.g && w.pl) flag('plural on a non-noun', w.id);
  if (/[res]/.test(w.g) && w.g && !w.pl) flag('noun without plural', w.id);
  if (w.g && w.g !== 'p' && !/^[A-ZÄÖÜ]/.test(w.de)) flag('noun in lower case', w.id);
}
const byG = {};
for (const p of PATTERNS) for (const x of p.items) if (x.k === 'gender') (byG[bare(x.de)] ??= new Set()).add(x.g);
for (const w of WORDS) if (byG[w.de] && 'res'.includes(w.g) && w.g) byG[w.de].add(w.g);
for (const p of PATTERNS) for (const x of p.items) if (p.opts === 'plural') { const [a, nw] = x.left.split(' '), w = WORDS.find(y => y.de === nw && ART[y.g] === a); if (w && w.pl !== bare(x.a)) flag('plural disagrees', nw + ': ' + w.pl + ' / ' + bare(x.a)); }
for (const [k, v] of Object.entries(byG)) if (v.size > 1) flag('two genders', k);

// Stories checks
for (const s of STORIES) {
  if (!s.title || !s.level || !s.sentences.length) flag('bad story', s.id);
  for (const pid of s.patterns) if (!PAT[pid]) flag('story bad pattern', s.id + ':' + pid);
  for (const st of s.sentences) if (!st.de || !st.en) flag('story empty sentence', s.id);
  for (const st of s.sentences) if (!s.cast?.[st.by]) flag('story line without a speaker', s.id + ': ' + st.de);
  for (const [name, [sex, en]] of Object.entries(s.cast || {})) if (!'mf'.includes(sex) || !en || !s.sentences.some(st => st.by === name)) flag('bad story cast', s.id + ': ' + name);
  for (const q of s.quiz) {
    if (!q.opts.includes(q.a)) flag('story quiz answer missing', s.id + ':' + q.q);
    if (new Set(q.opts).size !== q.opts.length) flag('story quiz dup opts', s.id + ':' + q.q);
  }
}

// Story voices: a real man or woman where the device has one, a shifted pitch where it does not
{
  const V = (name, lang = 'de-DE') => ({ name, lang }), goog = V('Google Deutsch'), katja = V('Microsoft Katja Online (Natural) - German (Germany)'), conrad = V('Microsoft Conrad Online (Natural) - German (Germany)'), jonas = V('Microsoft Jonas Online (Natural) - German (Austria)', 'de-AT'), plain = V('German Germany');
  const is = (why, got, voice, shifted) => { if (got.voice !== voice || (got.pitch !== 1) !== shifted) flag('castVoice ' + why, got.voice?.name + ' ' + got.pitch); };
  is('edge man', castVoice('m', [jonas, katja, conrad], katja), conrad, false);
  is('edge woman', castVoice('f', [jonas, katja, conrad], katja), katja, false);
  is('chrome man', castVoice('m', [goog], goog), goog, true);
  is('chrome woman', castVoice('f', [goog], goog), goog, false);
  if (castVoice('m', [plain], plain).pitch >= castVoice('f', [plain], plain).pitch) flag('castVoice unknown', 'same pitch');
}

// Grammar lab checks
for (const det of ['def', 'indef', 'poss', 'none']) {
  for (const cas of ['n', 'a', 'd', 'g']) {
    for (const g of ['r', 'e', 's', 'p']) {
      const r = declinePhrase(det, cas, g, 'groß', 0);
      if (!r.full || /undefined|NaN/.test(r.full + r.why)) flag('bad declinePhrase', [det, cas, g].join(':'));
    }
  }
}
for (let i = 0; i < NOUNS.length; i++) {
  const n = NOUNS[i];
  const r = declinePhrase('def', 'n', n.g, 'neu', i);
  if (r.det !== DEF[n.g].n) flag('declinePhrase gender mismatch', n.n + ':' + r.full);
  const p = declinePhrase('def', 'd', 'p', 'neu', i);
  if (p.det !== 'den') flag('declinePhrase plural dative', n.n + ':' + p.full);
}
const allVerbs = uniq([...Object.keys(SPECIAL_VERBS), ...REG.map(v => v[0]), ...STEM.map(v => v[0]), ...STRONG.map(v => v.inf)]);
for (const inf of allVerbs) {
  const v = conjugateFull(inf);
  if (!v.present || v.present.length !== 6 || !v.past || v.past.length !== 6 || /undefined|NaN/.test(v.present.join(' ') + v.past.join(' ') + v.perfect + v.konj2)) flag('bad conjugateFull', inf);
  if (/(?:durf|wuss|brach|dach|kann|rann|soll|woll|moch)teen\b/.test(v.past.join(' '))) flag('conjugateFull double-e past', inf + ':' + v.past.join(','));
  if (v.bracket[0] === 'Ich' && (v.bracket[1] === 'hat' || v.bracket[1] === 'ist')) flag('conjugateFull Ich hat/ist', inf + ':' + v.bracket.join(' '));
}
const eq = (label, got, want) => { if (got !== want) flag('regression ' + label, got + ' !== ' + want); };
{
  const v = conjugateFull('dürfen');
  eq('dürfen ich', v.present[0], 'darf'); eq('dürfen du', v.present[1], 'darfst'); eq('dürfen wir past', v.past[3], 'durften'); eq('dürfen konj2', v.konj2, 'dürfte');
}
{
  const v = conjugateFull('wissen');
  eq('wissen ich', v.present[0], 'weiß'); eq('wissen du', v.present[1], 'weißt'); eq('wissen wir past', v.past[3], 'wussten'); eq('wissen konj2', v.konj2, 'wüsste');
}
{
  const v = conjugateFull('raten');
  eq('raten du', v.present[1], 'rätst'); eq('raten er', v.present[2], 'rät');
}
{
  const v = conjugateFull('lassen');
  eq('lassen du', v.present[1], 'lässt'); eq('lassen er', v.present[2], 'lässt');
}
{
  const v = conjugateFull('umsteigen');
  eq('umsteigen ich', v.present[0], 'steige um'); eq('umsteigen er', v.present[2], 'steigt um');
  if (!v.sub[2].includes('umsteigt')) flag('regression umsteigen sub', v.sub.join(' '));
}
{
  const v = conjugateFull('kommen');
  eq('kommen konj2', v.konj2, 'käme');
}

// Corrections: what was wrong with this very answer, and why (js/fixes.js)
const FIXES = [
  ['Ich hab heute kein Zeit', 'Ich hab heute keine Zeit.', 'die**-word, so **kein** gets an **-e'], ['Ich hab heute Zeit keine', 'Ich hab heute keine Zeit.', 'right in front of it: **keine Zeit'],
  ['Heute ich hab keine Zeit', 'Heute hab ich keine Zeit.', 'always in second place'], ['Ich bleibe zu Hause, weil ich bin müde', 'Ich bleibe zu Hause, weil ich müde bin.', '**weil** sends its verb to the very end'],
  ['Wenn ich Zeit habe, ich komme', 'Wenn ich Zeit habe, komme ich.', 'right after the comma'], ['Du hast morgen Zeit', 'Hast du morgen Zeit?', 'question starts with the verb'], ['Wo du wohnst', 'Wo wohnst du?', 'question word comes first'],
  ['Ich habe gesehen einen Film', 'Ich habe einen Film gesehen.', 'waits until the very end'], ['Ich kann helfen dir', 'Ich kann dir helfen.', 'goes to the very end'], ['Ich anrufe dich morgen', 'Ich rufe dich morgen an.', '**anrufen** splits up'],
  ['Ich komme aus Spanien nicht', 'Ich komme nicht aus Spanien.', 'right before the part it cancels'], ['Ich gehe ins Kino heute', 'Ich gehe heute ins Kino.', 'Time comes before place'], ['Ich gebe das Buch dem Kind', 'Ich gebe dem Kind das Buch.', 'The one who receives comes first'], ['Ich gebe ihm es', 'Ich gebe es ihm.', 'accusative one comes first'],
  ['Ich möchte ein Kaffee', 'Ich möchte einen Kaffee.', 'it is the object'], ['Ich fahre mit den Bus', 'Ich fahre mit dem Bus.', '**mit** always takes dative'], ['Ich helfe dich', 'Ich helfe dir.', '**helfen** takes dative'], ['Ich gehe in der Schule', 'Ich gehe in die Schule.', 'where to'],
  ['Ich habe nach Hause gegangen', 'Ich bin nach Hause gegangen.', 'makes its past with **sein**'], ['Er fahrt nach Berlin', 'Er fährt nach Berlin.', 'its vowel changes too'], ['Ich hast Zeit', 'Ich habe Zeit.', '**hast** goes with du'], ['Ein großes Hund', 'Ein großer Hund.', 'the adjective has to'],
  ['Ich habe zwei Kind', 'Ich habe zwei Kinder.', 'plural of **das Kind'], ['Ich habe nicht Zeit', 'Ich habe keine Zeit.', '**kein** cancels a noun'], ['Ich gehe Hause', 'Ich gehe nach Hause.', 'You left out **nach'], ['Es sieht aus, als regnen würde es', 'Es sieht aus, als würde es regnen.', 'as if'],
];
for (const [said, want, why] of FIXES) { const r = FX.compare(said, [want]), t = (r?.notes || []).map(n => n.t).join(' '); if (!t.includes(why)) flag('a mistake is not explained', said + ' | ' + t); }
for (const [said, id] of [['kein Ahnung', 'keine Ahnung'], ['gutes Abend', 'guten Abend']]) { const c = wordCard(WORD[id], 3, { type: true, forceMode: 'type' }); if (judge(said, c.a, c) !== 'wrong') flag('a wrong ending counts as a spelling slip', said); if (!diagnose(c, said).sure) flag('a mistake is not explained', said); }
{ const c = wordCard(WORD.schnell, 3, { type: true, forceMode: 'type' }); eq('a slip still passes', judge('schell', c.a, c), 'typo'); eq('a slip is named', diagnose(c, 'schell').notes[0], 'Spelling: **schnell**. You left out **n**.'); }
eq('the time word may come first', FX.turned('Ich hab heute keine Zeit.'), 'Heute hab ich keine Zeit.'); eq('and go back', FX.turned('Morgen rufe ich dich an.'), 'Ich rufe dich morgen an.'); eq('compared with the order you chose', FX.compare('Heute ich hab keine Zeit', ['Ich hab heute keine Zeit.', 'Heute hab ich keine Zeit.']).marked, 'Heute *hab* ich keine Zeit.'); eq('not in a question', FX.turned('Hast du heute Zeit?'), '');
{ // no wrong answer may crash it, leave marks behind or claim that something right is wrong
  const ALL = [...Object.values(SENT).flatMap(x => (x.x.steps || [x.x.good]).filter(Boolean).map(s => s.de)), ...WORDS.map(getWordExample).filter(Boolean).map(e => e.de)];
  let told = 0, all = 0;
  ALL.forEach((de, n) => {
    if (FX.compare(de, [de])?.notes.length) flag('a right sentence gets a correction', de);
    const w = de.split(' '); if (w.length < 3) return; const i = n % (w.length - 1), x = [...w]; [x[i], x[i + 1]] = [x[i + 1], x[i]]; if (x.join(' ') === de) return;
    const r = FX.compare(x.join(' ').replace(/[.,?!]/g, ''), [de]); all++; if (r?.notes.length) told++;
    for (const t of r?.notes || []) if (/[*]/.test(hl(t.t).replace(/<[^>]+>/g, '')) || /\b(undefined|null|NaN)\b/.test(t.t)) flag('broken correction', x.join(' ') + ' | ' + t.t);
  });
  if (told < all * .97) flag('word order mistakes without a word about them', told + ' of ' + all);
}
for (const p of PATTERNS.filter(p => !p.gen)) { // a missed question comes back three cards later: the same one, also when it was asked without hints
  const last = p.items.length - 1, cold = coldProbeCard({ w: {}, p: {}, s: {} }, { src: { t: 'p', id: p.id } });
  if (itemNo(patternCard(p, last).key) !== String(last) || itemNo('cold:' + patternCard(p, last).key) !== String(last) || itemNo(patternCard(p, +itemNo(cold.key), true).key) !== itemNo(cold.key)) flag('a missed question does not come back', p.id);
  if (!patternCard(p, NaN).a) flag('no question without a number', p.id);
}
for (const p of PATTERNS) for (let i = 0; i < (p.gen ? 8 : p.items.length); i++) { const c = patternCard(p, p.gen ? -1 : i, true); for (const o of c.opts || []) { if ([].concat(c.a).includes(o)) continue; const d = diagnose(c, o); if (d.notes.some(t => /\b(undefined|null|NaN)\b/.test(t) || /[*]/.test(hl(t).replace(/<[^>]+>/g, '')))) flag('broken correction', c.q + ' | ' + o + ' | ' + d.notes.join(' ')); if (c.kind === 'type' && ['typo', 'umlaut', 'right'].includes(judge(o, c.a, c))) flag('a trap on the card counts as right', c.q + ' | ' + o); } }

// Typing nudge & article-preserving judge checks
eq('nudge umlaut', typingNudge('tur', ['Tür'], { g: 'e', full: 'die Tür' }), 'Right! Mind the umlaut.');
eq('nudge typo', typingNudge('schreibem', ['schreiben'], {}), 'Close! Watch the spelling.');
eq('nudge noun cap', typingNudge('hund', ['Hund'], { g: 'r', full: 'der Hund' }), 'Right! Remember German nouns are capitalized.');
eq('nudge stem', typingNudge('machst', ['machen'], {}), 'The start is right. Look at the ending.');
eq('judge noun optional art', judge('der Hund', ['Hund']), 'right');
eq('judge genitive keeps art ok', judge('der Frau', ['der Frau']), 'right');
eq('judge genitive keeps art wrong', judge('die Frau', ['der Frau']), 'wrong');
eq('judge genitive bare wrong', judge('Frau', ['der Frau']), 'wrong');
eq('wrong art judge', judge('die Hund', ['Hund'], { g: 'r', full: 'der Hund' }), 'wrong-art');
if (!typingNudge('die Hund', ['Hund'], { g: 'r', full: 'der Hund' }).includes('wrong article')) flag('wrong art nudge', 'die Hund');
eq('right art judge', judge('der Hund', ['Hund'], { g: 'r', full: 'der Hund' }), 'right');

// Fix cards must never include the wrong prompt sentence as an option
for (const p of PATTERNS) {
  for (let i = 0; i < p.items.length; i++) {
    const it = p.items[i];
    if (it.k !== 'fix') continue;
    const c = patternCard(p, i, false, false);
    if (c.opts.length < 3) flag('fix too few opts', p.id + ':' + i);
    if (c.opts.includes(it.wrong)) flag('fix includes wrong prompt', p.id + ':' + i);
  }
}

// Fading gender hint check
{
  const c = patternCard(PAT.c1, -1, false, false, { hideGender: true });
  if (c.sub) flag('hideGender did not clear sub', c.key);
  if (!c.genderHint) flag('hideGender missing genderHint', c.key);
  if (!/der|die|das/.test(getHint(c, PAT.c1).text)) flag('hideGender hint missing article', c.key);
}

// detectConfusion check
eq('detectConfusion dem/den', detectConfusion({ a: 'dem' }, 'den'), 'dem ↔ den');

// declinePhrase sentence & patternId check
{
  const dp = declinePhrase('def', 'a', 'r', 'groß', 0);
  if (!dp.sentence || !dp.sentence.includes(dp.full)) flag('declinePhrase sentence', dp.sentence);
  if (!PAT[dp.patternId]) flag('declinePhrase patternId', String(dp.patternId));
}

// Inflected Read Studio lookup checks
if (!lookupWord('kleinen', STORIES[1])) flag('lookupWord adj', 'kleinen');
if (!lookupWord('trinke', STORIES[2])) flag('lookupWord verb', 'trinke');
if (!lookupWord('sieben', STORIES[2])) flag('lookupWord number', 'sieben');
if (!lookupWord('Freunden', STORIES[2])) flag('lookupWord dative pl', 'Freunden');
if (!lookupWord('abfuhr', STORIES[3])) flag('lookupWord sep verb', 'abfuhr');
if (!PAT[verbPatternId('sprechen')] || !PAT[verbPatternId('machen')] || !PAT[verbPatternId('können')]) flag('verbPatternId', 'missing');

// Every word of every story has a meaning, and every note is really in its sentence
for (const s of STORIES) for (const st of s.sentences) {
  lineWords(st.de).forEach((t, k) => { if (!meaningIn(t, st.de, k, s)?.en) flag('story word without a meaning', s.id + ': ' + t); });
  for (const [phrase, , tip] of st.notes || []) if (!tip || phrase.split(' ... ').some(half => !st.de.includes(half))) flag('story note not in its sentence', s.id + ': ' + phrase);
}
// What a word means in its sentence: split verbs, polite you, capitals at the start
for (const [line, word, want] of [
  ['Paul macht den Schirm auf.', 'macht', 'aufmachen = to open'], ['Paul macht den Schirm auf.', 'auf', 'aufmachen = to open'], ['Paul macht das Essen.', 'macht', 'machen = to do'],
  ['Er kauft im Supermarkt ein und geht nach Hause.', 'kauft', 'einkaufen'], ['Er kauft im Supermarkt ein und geht nach Hause.', 'geht', 'gehen = to go'], ['Aber ziehen Sie bitte die Schuhe aus.', 'ziehen', 'ausziehen'],
  ['Die Augen fielen ihr fast zu.', 'fielen', 'zufallen'], ['Das hängt vom Wetter ab.', 'hängt', 'depend'], ['Er hielt ihn und lief hin und her.', 'lief', 'laufen'], ['Der Tisch steht auf dem Teppich.', 'steht', 'stehen'],
  ['Ich weiß es nicht.', 'weiß', 'wissen'], ['Der Schnee ist weiß.', 'weiß', 'white'], ['Zahlen Sie bar?', 'Zahlen', 'zahlen = to pay'], ['Die Zahlen sind falsch.', 'Zahlen', 'die Zahl'],
  ['Haben Sie Zeit?', 'Sie', 'you (polite)'], ['Wo ist sie?', 'sie', 'she, her / they, them'], ['Das ist im Café.', 'Café', ''], ['Bitte, Tom!', 'Bitte', 'bitte = please'],
]) { const k = lineWords(line).indexOf(word), hit = k < 0 ? null : lookupIn(word, line, k, null); if (k < 0 || want && !(hit?.base + ' = ' + hit?.en).includes(want)) flag('word in its sentence', line + ' ' + word + ': ' + hit?.base + ' = ' + hit?.en); }

// The books: German and English line up, the numbers on the shelf are true, the pages hold everything once, and every word is explained
{
  const gloss = bookJson('words');
  for (const [k, v] of Object.entries(gloss)) if (v.length !== 3 || !v[0] || !v[2] || !['', 'r', 'e', 's', 'p'].includes(v[1])) flag('bad book gloss', k);
  for (const b of BOOKS) {
    const t = bookJson(b.id), pages = bookPages(t), words = t.de.reduce((a, l) => a + l.split(/\\s+/).filter(x => /[A-Za-zÀ-ÿ]/.test(x)).length, 0);
    if (t.de.length !== t.en.length || [...t.de, ...t.en].some(l => !l || l !== l.trim())) flag('book lines do not match', b.id);
    if (t.de.length !== b.lines || words !== b.words) flag('book numbers are wrong', b.id + ' ' + t.de.length + ' lines, ' + words + ' words');
    for (const list of [t.p, t.ch || []]) if (list.some((x, k) => !(x >= 0 && x < t.de.length) || k && x <= list[k - 1])) flag('book starts out of order', b.id);
    if (pages[0][0] !== 0 || pages.at(-1)[1] !== t.de.length || pages.some(([from, to], k) => to <= from || k && from !== pages[k - 1][1])) flag('book pages leave a gap', b.id);
    for (const c of t.ch || []) if (!pages.some(([from]) => from === c)) flag('chapter starts in the middle of a page', b.id + ' ' + c);
    if (!LEVEL_ORDER.includes(b.lv) || !PRINTS.some(p => p.id === b.print) || !b.title || !b.en || !b.blurb) flag('bad book card', b.id);
    t.de.forEach((l, i) => {
      if (breaths(l).join(' ') !== l.replace(/\\s+/g, ' ')) flag('breaths lose a word', b.id + ' ' + i);
      lineWords(l).forEach((w, k) => { if (!bookWord(w, gloss, l, k)?.en) flag('book word without a meaning', b.id + ': ' + w); });
    });
    for (const pg of pages.slice(0, 40)) { const c = bookCheck(t, pg); if (c.i < pg[0] || c.i >= pg[1] || !c.opts.includes(c.i) || c.opts.length < 3 || new Set(c.opts.map(k => t.en[k])).size !== c.opts.length) flag('bad page question', b.id + ' ' + pg); }
  }
  const S = { books: {} }; if (nextBook(S).id !== 'baeume') flag('nextBook', 'Kafka should come first'); S.books.gesetz = [9, 5, 9]; if (nextBook(S).id !== 'gesetz' || nextBook(S, 'gesetz').id === 'gesetz' || openBooks(S).length !== 1) flag('nextBook', 'an open book goes on');
}

// World focus & non-build safety checks
for (const [wid] of WORLDS) {
  const wl = PATTERNS.filter(p => p.world === wid);
  if (!wl.length) flag('empty world', wid);
  else patternCard(wl[0]);
}
for (const id of ['w1', 'w2', 'w3', 'w4', 'w6']) {
  if (!PAT[id]) flag('missing build-only pattern', id);
}
if (!PATTERNS.some(p => p.gen || p.items.some(x => x.k !== 'build'))) flag('no non-build patterns', 'all');

// Placement checks
if (PLACEMENT.length !== 10) flag('placement count', String(PLACEMENT.length));
for (const q of PLACEMENT) if (!q.opts.includes(q.a)) flag('placement missing answer', q.q);
eq('placement zero', scorePlacement({}).level, 'A1');
eq('placement A1 cleared', scorePlacement({ A1: 2 }).level, 'A2');
eq('placement A2 cleared', scorePlacement({ A1: 2, A2: 2, B1: 1 }).level, 'B1');
eq('placement slip on A1 tolerated', scorePlacement({ A1: 1, A2: 2, B1: 2 }).level, 'B2');
eq('placement all aced', scorePlacement({ A1: 2, A2: 2, B1: 2, B2: 2, C1: 2 }).level, 'C1');
// B1 placement must skip A1/A2 words AND spread reviews out (no 82-card spike on one day!)
{
  const now = 1766000000000, DAY = 24 * 36e5;
  const st = { from: 0, p: {}, w: {}, set: { onboarded: false } };
  const res = scorePlacement({ A1: 2, A2: 2, B1: 1 });
  applyPlacement(st, res, now);
  const first30Unseen = WORDS.filter(w => !st.w[w.id]).slice(0, 30);
  if (first30Unseen.some(w => w.level === 'A1' || w.level === 'A2')) flag('B1 placement still shows easy words', first30Unseen.map(w => w.level).join(','));
  const byDay = {};
  for (const ps of Object.values(st.p)) {
    const d = Math.floor((ps.due - now) / DAY);
    byDay[d] = (byDay[d] || 0) + 1;
  }
  for (const ws of Object.values(st.w)) {
    const d = Math.floor((ws[1] - now) / DAY);
    byDay[d] = (byDay[d] || 0) + 1;
  }
  const maxOneDay = Math.max(0, ...Object.values(byDay));
  if (maxOneDay > 12) flag('placement review spike', 'max ' + maxOneDay + ' due on one day');
}

// Multi-device CRDT sync check: 30 answers on device A + 20 on device B = 50 (not 30!)
{
  const makeDevState = (did, n, okCnt, xpVal, day, patId) => ({
    at: 1000, ans: n, ok: okCnt, xp: xpVal, best: 5, combo: 2, from: 0,
    fill: okCnt % 20, seed: Math.floor(okCnt / 20) + 1, posters: Array.from({ length: Math.floor(okCnt / 20) }, (_, i) => i + 1),
    days: { [day]: n }, newDays: { [day]: 3 },
    dev: { [did]: { ans: n, ok: okCnt, xp: xpVal, printOk: okCnt, days: { [day]: n }, newDays: { [day]: 3 }, p: { [patId]: { n, ok: okCnt } }, conf: { vocab: { n, miss: n - okCnt } } } },
    p: { [patId]: { n, ok: okCnt, h: '11111111', c: 900, t: 1000, box: 1, due: 5000 } },
    w: {}, conf: { vocab: { n, miss: n - okCnt } }, stories: {}, pb: {}, set: {},
  });
  const devA = makeDevState('d_aaaaaaaa', 30, 25, 300, '2026-12-19', 'd1');
  const devB = makeDevState('d_bbbbbbbb', 20, 17, 200, '2026-12-19', 'd1');
  const m1 = mergeStates(devA, devB);
  eq('sync sum ans', m1.ans, 50);
  eq('sync sum ok', m1.ok, 42);
  eq('sync sum xp', m1.xp, 500);
  eq('sync sum day', m1.days['2026-12-19'], 50);
  eq('sync sum pattern n', m1.p.d1.n, 50);
  eq('sync sum posters', m1.posters.length, 2);
  eq('sync sum fill', m1.fill, 2);
  // Idempotency check
  const m2 = mergeStates(m1, devA);
  eq('sync idempotent ans', m2.ans, 50);
  eq('sync idempotent day', m2.days['2026-12-19'], 50);
}

// The Decoder is one idea: once 3 sound shifts are cracked, the route skips the rest, but keeps spelling rules and false friends.
{
  const st = { from: 0, p: {}, w: {} };
  for (const id of ['th', 'dt']) st.p[id] = { c: 1 };
  eq('decoder still on route after 2', frontierInfo(st).id, 'g1');
  const mid = { from: ROUTE.indexOf('pf'), p: { th: { c: 1 }, dt: { c: 1 }, tz: { c: 1 } }, w: {} };
  if (isShift(PAT[frontierInfo(mid).id])) flag('decoder not skipped after 3', frontierInfo(mid).id);
  const late = { from: ROUTE.indexOf('pron'), p: { th: { c: 1 }, dt: { c: 1 }, tz: { c: 1 } }, w: {} };
  eq('spelling rules kept on route', frontierInfo(late).id, 'pron');
}

// Word gates: grammar opens a little with every few words, one pattern after the other, and never far apart. test/sim.js plays whole years of this.
{
  const st = n => ({ from: 0, w: Object.fromEntries(COURSE.slice(0, n).map(w => [w.id, [3, 0, 0, 0, 9, 5]])), p: {} });
  eq('words known', wordsKnown(st(40)), 40);
  const all = { ...st(0), p: Object.fromEntries(ROUTE.filter(id => PAT[id].level === 'A1' || isShift(PAT[id])).map(id => [id, { c: 1 }])) }, shut = frontierInfo(all);
  if (shut.id || !(shut.blockedBy?.required > 0) || shut.blockedBy.nextLevel !== 'A2') flag('grammar gate does not say when it opens', JSON.stringify(shut));
  if (frontierInfo({ ...st(shut.blockedBy.required), p: all.p }).id === null) flag('grammar gate does not open', String(shut.blockedBy.required));
  const at = Object.values(PATTERN_AT).sort((a, b) => a - b); at.forEach((n, i) => { if (i && n - at[i - 1] > 60) flag('grammar stands still between two gates', at[i - 1] + ' to ' + n); });
  if (at.at(-1) > 1700) flag('the last pattern opens too late', String(at.at(-1)));
  for (const [n, lv] of [[0, 0], [640, 0], [660, 1], [950, 1], [1310, 2], [2450, 3]]) eq('content level at ' + n + ' words', maxUnlockedLevelIdx(st(n)), lv);
  const cracked = Object.fromEntries(PATTERNS.filter(p => p.level === 'A1').map(p => [p.id, { c: 1 }])), exam = n => checkupDue({ ...st(n), p: cracked, ans: 900, checkups: [{ at: Date.now(), kind: 'ctest' }] })?.level || '';
  eq('the A1 exam is not offered with 200 words', exam(200), ''); eq('it is offered with 560', exam(560), 'A1');
  if (maxUnlockedLevelIdx({ wordFloor: 'B1', w: {}, p: {} }) !== 2) flag('someone placed at B1 does not start there', 'floor');
}

// Memory: a miss shortens the gap, recall beats recognising, a slow answer earns less than a quick one, and the same day proves little
{
  const D = DAY_MS, now = 1766000000000, ws = [3, now, now - 7 * D, 0, 5, 5], gap = (g, o = {}) => (reviewWord(ws, g, { now, ...o })[1] - now) / D;
  if (!(gap(1) < gap(2) && gap(2) < gap(3) && gap(3) < gap(4))) flag('memory grades out of order', [1, 2, 3, 4].map(g => gap(g)).join());
  if (!(gap(3, { recall: false }) < gap(3))) flag('recognising counts as much as recalling', 'gap');
  if (!(gap(3, { fit: 2 }) > gap(3) * 1.8)) flag('personal fit ignored', String(gap(3, { fit: 2 })));
  const first = reviewWord(undefined, 3, { recall: false, now }), second = reviewWord(first, 4, { now: now + 2e5 }), third = reviewWord(second, 4, { now: now + 4e5 });
  if (first[4] !== 0 || first[1] - now > D / 24) flag('a recognised word is not asked again soon', String(first));
  if (!(second[4] > 1 && second[1] - now > D && second[0] === 2)) flag('second meeting does not count', String(second));
  if (third[4] > second[4]) flag('cramming on one day inflates a word', third[4] + ' > ' + second[4]);
  for (const b of [2, 3, 4, 5, 6, 7]) if (boxOf(strengthOf([b, 0, 0])) !== b) flag('old save changes box', String(b));
  let up = 1, down = 1; for (let i = 0; i < 40; i++) { up = fitAfter(up, [3, 0, now - 8 * D, 0, 5, 5], true, now); down = fitAfter(down, [3, 0, now - 5 * D, 0, 5, 5], i % 2, now); }
  if (!(up > 1.3 && down < .8)) flag('personal fit does not learn', up + ' / ' + down);
}

// Wrong answers must look the part: spelling and shape alone, with no German, may not find the right option much more often than luck (25%)
{
  const shape = (q, o) => -Math.abs(plainOf(q.split(',')[0]).split(' ').length - plainOf(o.split(',')[0]).split(' ').length);
  for (const mode of ['de', 'en']) {
    let hit = 0, n = 0;
    for (const w of WORDS.slice(0, 700)) if (!looksEnglish(w)) for (let k = 0; k < 3; k++) {
      const c = wordCard(w, 0, { forceMode: mode }), s = c.opts.map(o => Math.max(...(mode === 'de' ? o : c.q).split(',').map(x => alike(mode === 'de' ? c.q : x, mode === 'de' ? x : o))) * 2 + shape(c.q, o) * .35), m = Math.max(...s), top = c.opts.filter((_, i) => s[i] === m);
      if (c.opts.length < 4) flag('fewer than 4 options', c);
      n++; if (top.includes(c.a)) hit += 1 / top.length;
    }
    const pct = Math.round(hit / n * 100); console.log('guessable with no German (' + mode + '): ' + pct + '%');
    if (pct > 38) flag('options give the answer away', mode + ' ' + pct + '%');
  }
}

// Sentence practice: what the items are made of. Their cards are checked in sentCards()
{
  const ids = l => l.map(x => x.id);
  for (const [name, l] of [['bend', BENDS], ['everyday', REALS], ['reply', REPLIES], ['make', MAKES], ['conversation', DIALOGS]]) { if (new Set(ids(l)).size !== l.length) flag('two sentence items share an id', name); if (l.some(x => LEVEL_IDX[x.level] === undefined)) flag('sentence item without a level', name); }
  for (const b of BENDS) { if (b.steps.length < 4 || new Set(b.steps.map(s => s.de)).size !== b.steps.length) flag('bad bend', b.id); for (const [i, s] of b.steps.entries()) if (!s.en || i && !s.why || !/[.!?]$/.test(s.de)) flag('bend step incomplete', b.id + ': ' + s.de); }
  for (const r of REPLIES) if (r.bad.length !== 2 || r.bad.some(b => !b.why || b.de === r.good.de) || !r.hear.en) flag('bad reply', r.id);
  for (const r of REALS) if (!r.why || r.book === r.real) flag('bad everyday pair', r.id);
  for (const m of MAKES) if (!m.task || !m.de || !m.en) flag('writing task without an example', m.id);
  for (const d of DIALOGS) {
    if (!d.title || !d.who || !d.scene || !['f', 'm'].includes(d.sex) || LEVEL_IDX[d.level] === undefined || d.mine.length < 3 || d.lines.length < 7) flag('conversation incomplete', d.id);
    for (const l of d.lines) { if (!l.de || !l.en || !/[.!?]$/.test(l.de)) flag('line of a conversation incomplete', d.id + ': ' + l.de); if (l.me && sentToks(l.de).length > 15) flag('line too long to say', l.de); }
  }
  const dict = { src: { t: 's', id: 'b:x' } };
  if (judge('ich habe keine zeit', ['Ich hab keine Zeit.'], dict) === 'wrong') flag('hab and habe should both count', 'typing');
  if (judge('Ich habe keinen Zeit.', ['Ich hab keine Zeit.'], dict) !== 'wrong') flag('a wrong ending counts as right in a sentence', 'keinen');
}
// Which sentence comes next: a family is finished before anything else starts, all kinds take turns, and nothing is left out
{
  const st = { s: {}, w: {}, p: {}, own: {}, wordFloor: 'A1' }, met = { b: 0, a: 0, e: 0 }; let t = 1766000000000, open = '', left = 0;
  for (let i = 0; i < 4000; i++, t += 60000) {
    const k = nextTalk(st, x => x === open && !isOpenBend(st, x), t, 99); if (!k) { flag('nothing to talk about', String(i)); break; }
    if (left && k !== open) flag('a family was interrupted', open + ' by ' + k);
    if (!st.s[k]) met[k[0]]++;
    const c = sentCard(st, k, { type: true, audio: true, speak: true }); st.s[k] = reviewSent(st.s[k], c, 3, { recall: true, now: t }); open = k; left = isOpenBend(st, k) ? 1 : 0;
    if (i === 60 && !(met.b >= 4 && met.a >= 8 && met.e >= 8)) flag('sentence kinds do not take turns', JSON.stringify(met));
  }
  const never = Object.keys(SENT).filter(k => !'dc'.includes(k[0]) && !st.s[k]); if (never.length) flag('some sentences never come up', never.length + ': ' + never.slice(0, 5).join());
  if (nextTalk({ s: {}, own: {}, w: {}, p: {} }, () => false, t, 2)[0] === 'b') flag('a family starts with no room to finish it', 'room');
  if (dueSents({ s: { 'o:gone': [1, 0, 0, 0, 0, 0], 'e:nope': [1, 0, 0, 0, 0, 0] }, own: { gone: { gone: 1 } } }, t).length) flag('a removed sentence is still due', 'own');
}
// Conversations: heard first, then said alone, the one that is due comes first, and the score decides when it is back
{
  const now = 1766000000000, st = { s: {}, w: {}, p: {}, wordFloor: 'A1' }, k = nextDialog(st, [], now), n = SENT[k].x.mine.length;
  if (k[0] !== 'd' || SENT[k].level !== 'A1') flag('first conversation is not an easy one', k);
  if (dialogSteps(st, k, 99).map(x => x.how).join() !== [...Array(n).fill('echo'), ...Array(n).fill('cue')].join()) flag('a new conversation is not heard before it is said', k);
  finishDialog(st, k, n, n, { now }); if (!(st.s[k][1] > now) || dialogSteps(st, k, 99).some(x => x.how !== 'cue')) flag('a known conversation is not asked from memory', k);
  if (nextDialog(st, [], now) === k) flag('the same conversation twice', k); if (nextDialog(st, [], st.s[k][1] + 1) !== k) flag('a due conversation does not come back', k);
  if (dueSents(st, st.s[k][1] + 1).length) flag('conversations turn up among the reviews', k);
  const seen = []; for (let i = 0; i < DIALOGS.length; i++) { const x = nextDialog(st, seen, now); if (!x || seen.includes(x)) { flag('conversations run out early', String(i)); break; } seen.push(x); }
  const c = sentCard(st, 'd:baecker', { audio: true, speak: true, step: 0, mode: 'cue' }); if (c.kind !== 'speak' || !c.hear || c.say !== SENT['d:baecker'].x.lines[0].de || c.a[0] !== SENT['d:baecker'].x.lines[1].de) flag('conversation card asks the wrong thing', c);
  const c01 = dialogCard({}, 'd:c01', { speak: true, audio: true, turn: 0, how: 'cue' });
  for (const s of ['Hi! Kaffee, bitte.', 'Hallo! Kaffee, bitte.']) if (judge(s, c01.a, c01) === 'wrong' || !judgeSpeech([s], c01.a, c01).ok) flag('c01 greeting rejected', s);
  if (!judgeSpeech(['Hai Kaffee bitte'], c01.a, c01).ok) flag('c01 greeting homophone rejected', 'Hai Kaffee bitte');
  const ken = dialogCard({}, 'd:kennen', { speak: true, audio: true, turn: 0, how: 'cue' });
  for (const s of ['Hallo, ich bin Sam. Freut mich!', 'Hi, ich bin Sam. Freut mich!']) if (judge(s, ken.a, ken) === 'wrong' || !judgeSpeech([s], ken.a, ken).ok) flag('kennen greeting rejected', s);
}
// The 110 chats: 50 A1 (strict zero unseen words), 30 A2, and 30 B1 (dual-register standard + spoken German).
{
  const known = new Set([...CHAT_NAMES, 'Oh', 'Hm'].map(x => x.toLowerCase())), verbs = new Set(), had = new Set(), cut = s => (s.match(/[A-Za-zÀ-ÖØ-öø-ÿ]+/g) || []).map(t => t.toLowerCase()), learn = s => cut(s).forEach(t => known.add(t));
  const has = (de, w) => wordsIn(de).includes(w.id) || lineWords(bare(de)).some(t => t.toLowerCase() === w.de.toLowerCase()), PRE = /^(auf|zu|an|mit|weh|aus)(?=[a-zäöü]{4,})/, PRESENT = 8, PERFECT = 38; // the chats that teach -e, -st, -t and ge- ... -t
  if (PATH.length !== 110) flag('not 110 chats', String(PATH.length));
  if (PATH.filter(u => u.level === 'A1').length !== 50 || PATH.filter(u => u.level === 'A2').length !== 30 || PATH.filter(u => u.level === 'B1').length !== 30) flag('wrong track counts', PATH.map(u => u.level).join(','));
  const needPats = ['t2','t3','c7','c3','c11','c14','w6','s1','g8','c16','s2','v8','n4','g3','s4','p3','p5','g4','s5','g5','s6','b2','b4','shift2','false','g10',
    'w9','w8','c12','c13','x1','x2','x3','x9','a1','a3','w11','c8','v9','c15','t5','t7','v7','b3','b9','c10','c18','x13','x14','b5','b6','g7','p4','n6','x17'];
  const gotPats = new Set(PATH.map(u => u.rule?.pat).filter(Boolean));
  const missPats = needPats.filter(id => !gotPats.has(id));
  if (missPats.length) flag('A2/B1 patterns missing from chats', missPats.join(', '));
  PATH.forEach((u, i) => {
    const strict = u.n <= 50;
    const see = (s, where) => { if (!strict) return; const no = cut(s).filter(t => !known.has(t)); if (no.length) flag('a chat uses a word that nobody has explained', u.id + ' ' + where + ': ' + no.join(', ') + ' <- ' + s); };
    if (u.n !== i + 1 || SENT['d:' + u.id]?.x !== u || !u.title || !u.who || !u.scene || !['f', 'm'].includes(u.sex) || u.lines.length < 7 || u.mine.length < 3 || !u.words.length || !u.qs.length || !u.say.length) flag('chat incomplete', u.id);
    for (const { de } of u.words) {
      const w = WORD[de]; if (!w) { flag('a chat teaches a word that is not in the list', u.id + ' ' + de); continue; }
      if (had.has(de)) flag('two chats teach the same word', u.id + ' ' + de); had.add(de); learn(w.de); if (w.pl && w.pl !== '-') learn(w.pl);
      if (w.pos === 'v') { const m = w.de.match(PRE), base = m && WORD[w.de.slice(m[0].length)] ? w.de.slice(m[0].length) : w.de; if (m) known.add(m[0]); verbs.add(base); }
      if (!u.lines.some(l => has(l.de, w))) flag('a new word is not in its chat', u.id + ' ' + de);
      if (!u.say.some(l => has(l.de, w))) flag('a new word is in no practice sentence', u.id + ' ' + de);
      if (!chatLine(u, de)) flag('a chat word has no marked line', u.id + ' ' + de);
    }
    u.plus.forEach(p => { learn(p.de); if (!p.en) flag('chat incomplete', u.id + ' + ' + p.de); });
    for (const v of verbs) { const st = v.replace(/e?n$/, ''), e = /[td]$|[^lrh]n$/.test(st) && !/(ll|nn|mm)$/.test(st) ? 'e' : ''; if (u.n >= PRESENT) [v, st + 'e', st + (/[sßz]$/.test(st) ? 't' : e + 'st'), st + e + 't'].forEach(f => known.add(f)); if (u.n >= PERFECT) known.add('ge' + st + (/[td]$/.test(st) ? 'e' : '') + 't'); }
    const made = t => { // the forms you can make with the rules so far, so the sentences for a rule may use them
      const um = s => s.includes('au') ? s.replace('au', 'äu') : s.replace(/a(?!.*[aou])/, 'ä').replace(/o(?!.*[aouä])/, 'ö').replace(/u(?!.*[aouäö])/, 'ü'), stems = [...verbs].map(v => v.replace(/e?n$/, '')), ein = ['mein', 'dein', 'kein', 'sein'];
      const word = [...known].some(k => k.length > 2 && t.length > k.length + 2 && t.startsWith(k) && (known.has(t.slice(k.length)) || t[k.length] === 'n' && known.has(t.slice(k.length + 1))));
      return cut(u.rule.a).includes(t) || u.n >= 14 && ein.some(k => ['e', 'en', 'em', 'er'].some(e => t === k + e)) || u.n >= 19 && word || u.n >= 21 && stems.includes(t) || u.n >= 28 && [...known].some(k => t === k + 'er' || t === um(k) + 'er') || u.n >= 31 && t.endsWith('s') && known.has(t.slice(0, -1))
        || u.n >= 33 && [...known].some(k => ['er', 'es', 'e'].some(e => t === k + e)) || u.n >= 41 && t.endsWith('chen') && [...known].some(k => um(k).replace(/e$/, '') + 'chen' === t) || u.n >= 45 && /^(mussten|wollten|konnten)$/.test(t) || u.n >= 47 && stems.some(k => t === k + 'te') || u.n === 42 && t === 'fiel';
    };
    for (const l of u.drills) { const no = cut(l.de).filter(t => !known.has(t) && !made(t)); if (u.n <= 50 && no.length) flag('a sentence for a rule uses a word nobody has explained', u.id + ': ' + no.join(', ') + ' <- ' + l.de); if (!l.en || !/[.!?]$/.test(l.de)) flag('a sentence for a rule is incomplete', u.id + ': ' + l.de); }
    for (const [l, where] of [...u.lines.map(l => [l, 'chat']), ...u.say.map(l => [l, 'practice'])]) {
      [l.de, ...l.also].forEach(s => { see(s, where); lineWords(s).forEach((t, k) => { if (!chatMeaning(u, t, s, k)) flag('a word of a chat you can tap has no meaning', u.id + ' ' + t + ' | ' + s); }); });
      if (!l.en || !/[.!?]”?$/.test(l.de)) flag('line of a chat incomplete', u.id + ': ' + l.de); if (l.me && sentToks(l.de).length > 15) flag('line of a chat too long to say', l.de);
    }
    for (const q of u.qs.filter(q => q.de)) [q.q, ...q.opts].forEach(s => { see(s, 'question'); lineWords(s).forEach((t, k) => { if (!chatMeaning(u, t, s, k)) flag('a word of a chat question has no meaning', u.id + ' ' + t + ' | ' + s); }); });
    if (u.rule.ex.length < 2 || !u.rule.why || u.rule.pat && !PAT[u.rule.pat]) flag('chat without a rule', u.id);
    for (let k = 0; k <= u.qs.length; k++, n++) test(askCard(u, k), null);
    // The learner sees a clue as it stands, so a ~ may only be the whole clue
    for (const w of u.words) if (w.clue !== '~' && w.clue.includes('~')) flag('a chat clue shows a bare ~', u.id + ' ' + w.de + ' | ' + w.clue);
    // Nobody calls out their own name: the one you talk to says Tom, and Tom says theirs. The other way round, two speakers are swapped
    for (const l of u.lines) { const self = l.me ? 'Tom' : u.who; if (/^[A-ZÄÖÜ]\\p{L}+$/u.test(self) && new RegExp('(^|[,.!?] |(Hey|Hallo|Hi|Danke|Morgen|Tag|Abend),? )' + self + '[,.!?]').test(l.de) && !/nicht Tim/.test(l.de)) flag('a speaker of a chat calls their own name', u.id + ' | ' + l.de); }
    // The special sense a B1 chat gives die or der (which, who, of the) stays in that chat
    if (u.n > 81) for (const l of [...u.lines, ...u.say]) lineWords(l.de).forEach((t, k) => { const lc = t.toLowerCase(); if (/^(der|die|das)$/.test(lc) && !chatForms(u).has(lc) && /which|who|of the/.test(chatMeaning(u, t, l.de, k).en)) flag('a word keeps the special sense of another chat', u.id + ' ' + t + ' = ' + chatMeaning(u, t, l.de, k).en); });
  });
  // The meanings above a card: ja was "yes /" once, because its bracket went first and left the slash behind
  for (const en of new Set([...WORDS.map(w => w.en), ...Object.values(FUNC_WORDS).map(x => x[2]), ...PATH.flatMap(u => [...chatForms(u).values()])])) { const m = shortMeaning(en); if (!m || /[\\/,;=(]$|^[\\/,;=)]|\\s\\/\\s/.test(m)) flag('the short meaning of a word is broken', JSON.stringify(en) + ' -> ' + JSON.stringify(m)); }
}
// The day with a chat across A1, A2, and B1 tracks, plus direct B2 long run fallback
{
  const runTrack = (floor, startUnit, stopAfterLevel, maxDays, maxMins, skill = .88) => {
    let roll = 7; const luck = () => (roll = (roll * 1103515245 + 12345) % 2147483648) / 2147483648, set = { type: true, audio: true, speak: true }, now0 = 1766000000000;
    const st = { w: {}, s: {}, p: {}, seen: {}, own: {}, made: {}, stories: {}, set: { goal: 30, day: 'chat' }, wordFloor: floor, stage: 1, stageAt: 1, fit: 1, rw: '' }; let days = 0, most = 0, empty = 0;
    for (; days < maxDays && isChatDay(st) && (!stopAfterLevel || nextChat(st).level === stopAfterLevel); days++) {
      let now = now0 + days * DAY_MS, cards = 0; const dr = newRun(st, { day: String(days), now }), u = chatNo(dr.unit), recent = [], last = [], ask = c => { cards++; n++; test(c, null); return luck() < skill; }; st.daily = dr; if (dr.late) empty++;
      most = Math.max(most, runMinutes(dr)); if (dr.kind !== 'chat' || !dayParts(dr).includes(dr.stage) || !runMinutes(dr)) flag('bad day with a chat', floor + ' ' + JSON.stringify(dr));
      if (!days && (dr.unit !== startUnit || dr.stage !== 'new' || dr.reviewTarget)) flag('first day of track does not start with new words', floor + ' ' + JSON.stringify(dr));
      for (const k of dr.again) { let r = 0; const m = SENT[k].x.mine.length; for (let i = 0; i < m; i++) r += ask(sentCard(st, k, { ...set, mode: 'cue', step: i })); finishChat(st, k, r, m, { now }); }
      for (let i = 0; i < dr.reviewTarget; i++) {
        const x = nextReview(st, { now: now += 13e3, recent, roll: luck, ...set }); if (!x) break;
        if (x.t === 'p') { recent.push('p:' + x.id); stepPattern(st.p[x.id], x.id, { ok: ask(patternCard(PAT[x.id])), now }); continue; }
        if (x.t === 'w') { recent.push('w:' + x.id); st.w[x.id] = reviewWord(st.w[x.id], ask(wordCard(WORD[x.id], st.w[x.id][0], set)) ? 3 : 1, { now }); continue; }
        recent.push(x.key); if (!x.way) { flag('an old sentence comes from nowhere', x.key); continue; }
        const it = SENT[x.key], c = sentCard(st, x.key, { ...set, mode: x.way }), no = newIn(st, it.x.de); if ((u.level === 'A1' && no.length) || it.unit >= u.n) flag('a review asks for a word you have not met', x.key + ': ' + no.map(y => y.de).join()); if (!x.due.length) flag('a review sentence with nothing to review', x.key);
        st.seen[x.key] = dayNo(now); const good = ask(c), r = reviewLine(st, [it.x.de, ...it.x.also], { said: good ? it.x.de : skill < .8 ? it.x.de.split(' ')[0] : '', ok: good, recall: c.kind !== 'build' && c.kind !== 'pick', weight: CREDIT[c.kind] || CREDIT.read, now }); if (good && x.due.some(id => st.w[id][1] <= now)) flag('a word is still due after a right sentence', x.key + ' ' + x.due.join());
      }
      for (let i = 0; !dr.short; i++) {
        const x = nextNew(st, u, last, set); if (!x) break; if (i > 80) { flag('new words never end', u.id); break; } now += 9e3; last.unshift(x.id);
        if (x.t === 'meet') { const c = meetCard(st, u, x.id); if (c.kind === 'show') { if (!c.en || !c.full || !c.marked) flag('a new word is shown without its meaning', x.id); } else ask(c); if (c.kind !== 'show' && !c.hint && !c.lit?.parts) flag('a new word is asked with nothing to go by', x.id); st.w[x.id] = [1, now + 6e5, now, 0, 0, 0]; }
        else if (x.t === 'guess') st.w[x.id] = ask(guessCard(st, u, x.id, set)) ? reviewWord(undefined, 3, { now }) : [0, now, now, 1, 0, 0];
        else st.w[x.id] = ask(recallCard(x.id, set, st, u)) ? reviewWord(st.w[x.id], 3, { now }) : [1, now + 6e5, now, 1, 0, 0];
      }
      if (!dr.short) { let r = 0; for (const x of chatSteps(u)) ask(x === 'rule' ? askCard(u, 0) : x[0] === 'q' ? askCard(u, +x.slice(1)) : drillCard(st, u, x, set)); for (let i = 0; i < dr.playTarget; i++) { const k = nextOwn(st, u); if (!k) { flag('your turn has run out of sentences', u.id); break; } r += ask(ownCard(st, k, set)); st.seen[k] = dayNo(now); } finishChat(st, chatKey(u), r, dr.playTarget, { now }); if (u.rule.pat) stepPattern(st.p[u.rule.pat] ||= { n: 0, ok: 0, h: '', c: 0, box: 0, due: 0 }, u.rule.pat, { ok: true, now }); }
      if (cards > (skill < .8 ? 110 : 85)) flag('a day with a chat is too long', u.id + ': ' + cards + ' cards');
    }
    if (most > maxMins) flag('a day with a chat takes too long', floor + ': ' + most + ' minutes');
    return { st, days, most, empty };
  };
  const now0 = 1766000000000;
  const baseSt = { w: {}, s: {}, p: {}, seen: {}, own: {}, made: {}, stories: {}, set: { goal: 30, day: 'chat' }, wordFloor: 'A1', stage: 1, stageAt: 1, fit: 1, rw: '' };
  if (newRun({ ...baseSt, set: { goal: 30, day: 'long' } }, { now: now0, due: 9, story: () => 'x' }).readTarget) flag('a story too early', 'long run');
  if (newRun({ ...baseSt, set: { goal: 30, day: 'long', dailyBook: 'baeume' } }, { now: now0, due: 9 }).readTarget < 100) flag('your book is left out of the run', 'dailyBook');
  const a1 = runTrack('A1', 1, 'A1', 75, 16);
  if (nextChat(a1.st)?.n !== 51) flag('A1 track does not lead into chat 51', String(nextChat(a1.st)?.n));
  if (roadHeld(a1.st) < 290) flag('the words of the A1 chats are not learnt', String(roadHeld(a1.st)));
  // whoever gets six of ten right gets on too, in the time of the daily goal
  const hard = runTrack('A1', 1, 'A1', 75, 24, .6);
  if (nextChat(hard.st)?.n !== 51 || hard.empty > 5) flag('a learner who finds it hard gets stuck', hard.days + ' days, ' + hard.empty + ' without a chat');
  const a2 = runTrack('A2', 51, 'A2', 55, 24);
  if (nextChat(a2.st)?.n !== 81) flag('A2 track does not lead into chat 81', String(nextChat(a2.st)?.n));
  const b1 = runTrack('B1', 81, 'B1', 55, 24);
  if (nextChat(b1.st) || chatPlan(b1.st, now0) !== null) flag('B1 chats do not come to an end', b1.days + ' days');
  if (newRun(b1.st, { now: now0 + b1.days * DAY_MS, due: 9 }).kind !== 'long' || !storyReady(b1.st)) flag('after the last chat there is no long run with stories', String(held(b1.st)));
  const b2 = { ...baseSt, wordFloor: 'B2' };
  if (isChatDay(b2) || newRun(b2, { now: now0, due: 9 }).kind !== 'long') flag('B2 should use the long run', String(newRun(b2, { now: now0, due: 9 }).kind));
  console.log('with 6 of 10 right: A1 ' + hard.days + 'd, ' + hard.empty + ' without a chat (max ' + hard.most + 'm)');
  console.log('chat tracks: A1 ' + a1.days + 'd (max ' + a1.most + 'm), A2 ' + a2.days + 'd (max ' + a2.most + 'm), B1 ' + b1.days + 'd (max ' + b1.most + 'm)');
  // someone who is behind gets the words that are waiting first, and can still ask for the chat
  const late = { ...a1.st, s: {}, w: Object.fromEntries(COURSE.slice(0, 2 * REVIEWS_MAX[30] + 10).map(w => [w.id, [3, 0, 0, 0, 9, 5]])) }; const l = newRun(late, { now: now0 }), f = newRun(late, { now: now0, force: true }), q = newRun(late, { now: now0, short: true });
  if (!l.late || !l.short || l.chatTarget || f.short || !f.chatTarget || !q.short || q.newTarget) flag('a day with a long queue is planned wrong', JSON.stringify([l, f, q]));
  // but the day after has a chat again, also when the page plans that day a second time
  { const a = newRun({ ...late, daily: { ...l, day: 'a' } }, { now: now0, day: 'b' }), b = newRun({ ...late, daily: a }, { now: now0, day: 'b' }), c = newRun({ ...late, daily: b }, { now: now0, day: 'c' }); if (a.late || !a.chatTarget || b.late || !b.chatTarget || !c.late) flag('two days in a row without a chat', JSON.stringify([a, b, c])); }
  // a word that is missed again and again is taught once more, with its sentence, and never typed
  for (const u of PATH) for (const { de: id } of u.words) { const s = { ...baseSt, w: { [id]: [1, 0, 0, 3, .5, 8] } }, x = nextReview(s, { now: now0, roll: () => .99, type: true }), c = againCard(s, id); test(c, null); if (x?.t !== 'w' || !x.again) flag('a word that will not stick is asked as before', id); if (c.kind !== 'pick' || c.chatNew || c.opts.length < 3) flag('a word that will not stick is not taught again', id); }
}
// A day must ask for something: hints wait until you want them, the rule is used in new sentences, and whoever gets everything right gets more
{
  const st = more => ({ w: {}, s: {}, p: {}, seen: {}, own: {}, made: {}, stories: {}, set: { goal: 30, day: 'chat' }, wordFloor: 'A1', stage: 1, stageAt: 1, fit: 1, rw: '', ...more }), set = { type: true, audio: true, speak: true }, now = 1766000000000;
  for (const u of PATH) {
    const fresh = st({}), shown = new Set(u.lines.map(l => cleanText(l.de)));
    for (const { de: id, clue } of u.words) {
      const c = meetCard(fresh, u, id); if (c.clues || c.nudge) flag('a new word gives its hint away', u.id + ' ' + id);
      if (c.kind === 'pick' && clue && !c.hint) flag('a new word has lost its hint', u.id + ' ' + id);
      if (c.kind === 'pick' && (c.opts.length !== 4 || new Set(c.opts).size !== 4)) flag('a new word has too few choices', u.id + ' ' + id + ': ' + c.opts.join(' / '));
      const all = st({ w: Object.fromEntries(PATH.slice(0, u.n).flatMap(x => x.words).map(w => [w.de, [1, now, now, 0, 0, 0]])) }), r = recallCard(id, set, all, u); test(r, null);
      const more = getWordExamples(WORD[id]).slice(1).filter(e => e.q && e.unit === u.n && cleanText(e.match) === cleanText(WORD[id].de)), met = cleanText(getWordExamples(WORD[id])[0]?.de || '');
      if (r.mode === 'cloze' && (more.length && cleanText(r.say) === met || shown.has(cleanText(r.say)) && more.some(e => !shown.has(cleanText(e.de))))) flag('a new word comes back in the line it was met in', u.id + ' ' + id);
      if (canGuess(u, id)) { const g = guessCard(fresh, u, id, set); test(g, null); if (!/_/.test(g.q) && g.deq !== false) flag('a card to guess reads its answer out', u.id + ' ' + id); }
      if (/starts with/i.test(r.sub || '')) flag('a new word gives its first letter away', u.id + ' ' + id);
    }
    const rule = askCard(u, 0); if (rule.clues || !rule.examples?.length || !getHint(rule).text) flag('the rule of a chat is answered by its own examples', u.id);
    if (PATH.slice(0, 50).filter(x => x.lines.some(l => /Bruno/.test(l.de))).length > 12) flag('the dog is in too many chats', 'A1');
    const steps = chatSteps(u), drills = steps.filter(x => x[0] === 't'); if (steps[0] === 'rule' || !steps.includes('rule') || drills.length !== 4) flag('a chat does not practise its rule', u.id + ' ' + steps.join());
    for (const x of drills) { const c = drillCard(fresh, u, x, set); test(c, null); if (shown.has(cleanText(c.full))) flag('a rule is practised with a line of its chat', u.id + ' ' + c.full); if (u.say.some(l => cleanText(l.de) === cleanText(c.full))) flag('a rule is practised with a practice sentence', u.id + ' ' + c.full); }
    // on your own: sentences you have not seen, that use the new words
    const own = st({ ...fresh, seen: {} }), used = new Set(); for (let i = 0; i < turnLines(u); i++) { const k = nextOwn(own, u); if (!k || own.seen[k]) { flag('no new sentence for your turn', u.id); break; } if (shown.has(cleanText(SENT[k].x.de))) flag('your turn repeats the chat', u.id + ' ' + SENT[k].x.de); own.seen[k] = 1; itemWords(SENT[k]).forEach(id => used.add(id)); }
    if (u.words.filter(w => used.has(w.de)).length < Math.min(3, u.words.length)) flag('your turn leaves the new words out', u.id);
  }
  // a sentence to build always has a tile too many
  for (const it of SENT_OF.c.filter(i => i.n >= 3)) { const c = sentCard(st({}), it.key, { mode: 'build' }); if (!c.spare || c.toks.length !== c.need + 1) flag('a sentence can be built by using up the tiles', it.x.de); if (c.a.some(a => a.split(' ').includes(c.spare) && !a.split(' ').some(t => it.x.de.includes(t)))) flag('the spare tile is right', it.x.de); }
  // a word that looks like its English is guessed, not explained
  const u6 = PATH[5], g = nextNew(st({}), { ...u6, words: u6.words.filter(w => w.de === 'warm') }, [], { type: true }); if (g?.t !== 'guess') flag('warm is explained instead of guessed', JSON.stringify(g)); else { const c = guessCard(st({}), u6, 'warm', set); if (c.kind !== 'type' || !c.a.includes('warm') || !c.hint) flag('the guess is asked wrong', JSON.stringify(c)); test(c, null); }
  // the more you get right, the more there is, and your daily goal sets how much
  const after = (goal, ok, n, chats, due = 0) => dayGoesOn(st({ set: { goal, day: 'chat' }, w: Object.fromEntries(COURSE.slice(0, due).map(w => [w.id, [3, 0, 0, 0, 9, 5]])) }), { kind: 'chat', n, ok, chats, short: false, late: false }, now);
  if (!after(30, 29, 30, 1) || !after(30, 29, 30, 2) || after(30, 29, 30, 3) || !after(100, 29, 30, 5) || after(15, 29, 30, 1)) flag('a good day does not go on', 'goal'); if (after(30, 20, 30, 1) || after(50, 26, 30, 2)) flag('a hard day goes on', '20 of 30'); if (after(30, 29, 30, 1, 40)) flag('a day goes on with a pile waiting', '40');
  if (dayGoesOn(st({}), { kind: 'chat', n: 30, ok: 30, chats: 1, enough: true }, now) || dayGoesOn(st({}), { kind: 'long', n: 30, ok: 30, chats: 1 }, now)) flag('a day that is over goes on', '');
  // what went well waits, what did not comes back tomorrow
  for (const [right, soon] of [[5, false], [3, true]]) { const s = st({}), k = chatKey(PATH[4]); finishChat(s, k, right, 5, { now }); if ((s.s[k][1] <= now + DAY_MS) !== soon) flag('a chat comes back at the wrong time', right + ' of 5'); }
}
// Skipping ahead: whoever knows the chats gets past them in minutes, whoever guesses does not get far, and nothing you skipped is lost
{
  const set = { type: true, audio: true, speak: true }, now = 1766000000000, fresh = (floor = 'A1') => ({ w: {}, s: {}, p: {}, seen: {}, own: {}, made: {}, stories: {}, set: { goal: 30, day: 'chat' }, wordFloor: floor, stage: 1, stageAt: 1, fit: 1, rw: '' });
  const run = (st, knows) => { let gone = 0, miss = 0, cards = 0; const asked = []; while (nextChat(st) && miss < LEAP_MISSES && gone < LEAP_CHATS) { const u = nextChat(st), c = leapCard(st, u, asked, set); if (!c) { flag('no sentence to skip a chat with', u.id); break; } asked.push(c.key); cards++; if (knows(u)) { leapOver(st, u, c.src.id, now); gone++; if (nextChat(st) === u) { flag('a skipped chat comes again', u.id); break; } } else miss++; } return { n: gone, miss, cards }; };
  for (const u of PATH) { const st = fresh(), not = []; for (let i = 0; i < 2; i++) { const c = leapCard(st, u, not, set); if (!c || not.includes(c.key)) { flag('a chat has too few sentences to skip it', u.id); break; } not.push(c.key); test(c, null); if (!['type', 'speak'].includes(c.kind) && SENT[c.src.id].n <= 10) flag('a chat can be skipped with tiles', u.id); const mine = new Set(u.words.map(w => w.de.replace(/^(r|e|s) /, ''))); if ((c.fresh || []).some(x => mine.has(x.de))) flag('the test to skip a chat gives a word away', u.id + ' ' + c.fresh.map(x => x.de).join()); } if (!u.words.some(w => itemWords(SENT[not[0]]).includes(w.de))) flag('a chat is skipped without any of its words', u.id); }
  const st = fresh(); let cards = 0, rounds = 0; for (; rounds < 12 && nextChat(st).n <= 34; rounds++) { const r = run(st, u => u.n <= 34); cards += r.cards; } if (nextChat(st).n !== 35 || cards > 40) flag('someone who knows 34 chats does not land on the 35th', nextChat(st).n + ' after ' + cards);
  if (PATH.slice(0, 34).some(u => !chatDone(st, u) || u.words.some(w => !st.w[w.de] || !(st.w[w.de][1] > now) || st.w[w.de][1] > now + 16 * DAY_MS))) flag('a word of a skipped chat is lost', ''); if (againChats(st, nextChat(st), now + DAY_MS, 1).length) flag('a skipped chat is asked for the next day', '');
  const most = Math.max(...Array.from({ length: 10 }, (_, d) => Object.values(st.w).filter(w => Math.floor((w[1] - now) / DAY_MS) === d).length)); if (most > 60) flag('skipping leaves a pile', most + ' words on one day');
  let roll = 5, sum = 0; const luck = () => (roll = (roll * 1103515245 + 12345) % 2147483648) / 2147483648; for (let i = 0; i < 200; i++) sum += run(fresh(), () => luck() < .5).n; if (sum / 200 > 2.6) flag('guessing carries you too far', (sum / 200).toFixed(1) + ' chats'); if (run(fresh('B1'), () => true).n !== 10) flag('skipping does not work on B1', '');
  { const b = fresh('B1'); for (let i = 0; i < 3; i++) run(b, () => true); if (nextChat(b)) flag('the last chat cannot be skipped', nextChat(b).id); }
  const kept = { w: { ...st.w, ja: [5, now + 40 * DAY_MS, now - 9 * DAY_MS, 0, 40, 5] }, s: {}, seen: {}, fit: 1 }; leapOver(kept, PATH[0], '', now); if (kept.w.ja[4] !== 40) flag('skipping changes a word you know', 'ja');
}
// Where you are in a conversation survives a note of a few letters, and a note that makes no sense is dropped
{
  const k = chatKey(PATH[4]), t = { key: k, steps: [{ turn: 0, how: 'cue' }, { turn: 1, how: 'cue' }, { turn: 1, how: 'echo', again: true }, { turn: 2, how: 'cue' }], i: 2, right: 1, all: 2, cues: true }, note = JSON.parse(JSON.stringify(talkNote(t)));
  if (JSON.stringify(talkFrom(note)) !== JSON.stringify(t)) flag('the place in a conversation is lost', JSON.stringify(talkFrom(note)));
  for (const x of [null, {}, { ...note, key: 'd:gone' }, { ...note, key: 'b:' + BENDS[0].id }, { ...note, i: 9 }, { ...note, i: -1 }, { ...note, steps: 'c0 x1' }, { ...note, steps: 'c99' }]) if (talkFrom(x)) flag('a broken note is accepted', JSON.stringify(x));
}
// A whole sentence is judged word by word: what you got counts, what you left out comes back, and giving up says nothing
{
  const now = 1766000000000, D = DAY_MS, due = () => [3, now - D, now - 6 * D, 0, 5, 5], later = () => [3, now + 9 * D, now - D, 0, 20, 5], st = () => ({ fit: 1, rw: '', w: { ich: due(), trinken: due(), 'r Kaffee': due(), und: later(), 's Wasser': later() } }), line = ['Ich trinke Kaffee und Wasser.'];
  const a = st(), r = reviewLine(a, line, { said: 'ich trinke Kaffee und Wasser', ok: true, recall: true, weight: .7, now }); eq('words reviewed in a right sentence', r.full.length, 3); if (['ich', 'trinken', 'r Kaffee'].some(id => a.w[id][1] <= now)) flag('a word is still due after a right sentence', 'Ich trinke');
  const b = st(), s = reviewLine(b, line, { said: 'ich trinke und Wasser', recall: true, weight: .7, now }); if (s.missed.join() !== 'r Kaffee' || s.full.length !== 2 || b.w['r Kaffee'][3] !== 1 || b.w['und'][1] !== later()[1]) flag('one word left out is not one word forgotten', JSON.stringify([s, b.w]));
  for (const said of ['', 'keine Ahnung']) { const c = st(), t = reviewLine(c, line, { said, recall: true, weight: .7, now }); if (!t.blank || JSON.stringify(c) !== JSON.stringify(st())) flag('giving up counts as forgetting', said); }
  const d = { fit: 1, rw: '', w: Object.fromEntries(['ich', 'trinken', 'r Kaffee', 'und', 's Wasser'].map(id => [id, later()])) }, t = reviewLine(d, line, { said: 'ich', recall: true, weight: .7, now }); eq('words that one wrong sentence brings back', t.missed.length, PULL_FORWARD); eq('words that come back', Object.values(d.w).filter(w => w[1] <= now).length, PULL_FORWARD);
  if (!wordHeld('r Kaffee', 'ich trinken Kaffee', line) || wordHeld('r Kaffee', 'ich trinke Wasser', line) || wordHeld('r Kaffee', '', line)) flag('a word in a wrong sentence is judged wrong', 'Kaffee');
}
// The same day on two devices: the one that is further on leads, and nothing is counted twice
{
  const day = { day: '2026-12-25', run: 0, kind: 'chat', unit: 5, stage: 'review', again: ['d:c04'], againDone: 4, againTarget: 4, reviewDone: 3, reviewTarget: 9, newDone: 0, newTarget: 12, chatDone: 0, chatTarget: 3, playDone: 0, playTarget: 4, n: 7, ok: 6, xp: 40, base: 20, dialogs: ['d:c04'], newWordIds: [], crackedIds: [], talk: null };
  const on = { ...day, stage: 'play', reviewDone: 9, newDone: 12, chatDone: 3, n: 30, newWordIds: ['wo'], talk: { key: 'd:c05', i: 1, right: 1, all: 1, steps: 'c0 c1' } }, mix = (a, b) => mergeStates({ v: 4, w: {}, p: {}, daily: a }, { v: 4, w: {}, p: {}, daily: b }).daily;
  for (const m of [mix(day, on), mix(on, day)]) if (m.stage !== 'play' || m.n !== 30 || m.talk?.i !== 1 || m.dialogs.length !== 1) flag('two halves of a day are merged wrong', JSON.stringify(m));
  for (const m of [mix({ ...on, stage: 'done' }, { ...day, run: 1 }), mix({ ...day, run: 1 }, { ...on, stage: 'done' })]) if (m.run !== 1 || m.stage !== 'review') flag('a second run is swallowed by the first', JSON.stringify(m));
}
// A right sentence refreshes the words in it, by how much it proves, and never the one that was asked for
{
  const D = DAY_MS, now = 1766000000000, ws = () => [3, now - D, now - 6 * D, 0, 5, 5], st = () => ({ fit: 1, w: { 'r Hund': ws(), müde: ws(), heute: ws() } }), a = st(), b = st(), x = st();
  const got = creditSentence(a, 'Der Hund ist heute müde.', .7, { now, skip: 'müde' }); eq('refreshed words', got.length, 2); if (String(a.w['müde']) !== String(ws())) flag('the asked word is credited twice', 'müde');
  creditSentence(b, 'Der Hund ist heute müde.', .25, { now });
  const own = reviewWord(ws(), 3, { now }), full = a.w['r Hund'], weak = b.w['r Hund'];
  if (!(weak[4] > 5 && full[4] > weak[4] && own[4] > full[4] && weak[1] < full[1] && full[1] < own[1])) flag('credit does not follow the proof', [weak, full, own].join(' / '));
  if (creditSentence(a, 'Der Hund ist heute müde.', .7, { now: now + 1000, skip: 'müde' }).length) flag('the same day counts twice', 'Hund'); // the date moved most of the way, so only a fresh day adds more
  creditSentence(x, 'Der Hund ist heute müde.', .25, { now: now - 2 * D, missed: new Set(['r Hund']) }); if (x.w['r Hund'][1] > now - D) flag('a word you looked up is put off', String(x.w['r Hund']));
}
// The course: every word once, the useful ones first, nothing below your level, and what is learnt is what the plan says
{
  if (COURSE.length !== WORDS.length || new Set(COURSE).size !== WORDS.length) flag('the course leaves words out', COURSE.length + ' of ' + WORDS.length);
  for (const [de, by] of [['und', 12], ['nicht', 12], ['können', 45], ['weil', 170], ['dass', 170], ['trotzdem', 600]]) { const at = COURSE.findIndex(w => w.de === de); if (at < 0 || at > by) flag('a useful word comes too late', de + ' is word ' + at); }
  const lost = []; { const have = new Set(WORDS.map(w => w.de)); for (const part of (CORE_TEXT.trim() + '\\n' + CASUAL_TEXT).split(/[|\\n]/)) { const p = part.trim(); if (p && !have.has(p)) lost.push(...p.split(/\\s+/).filter(x => !have.has(x))); } } if (lost.length > 7) flag('core words that are not in the list', lost.join());
  if (newWords({ w: {}, wordFloor: 'B1' }, { n: 50 }).some(w => LEVEL_IDX[w.level] < 2)) flag('an easy word for someone at B1', 'floor');
  const st = { w: {}, p: {}, s: {}, stories: {}, wordFloor: 'A1' }, first = nextStory(st); if (first?.level !== 'A1') flag('the first story is too hard', String(first?.id));
  if (!(coverage({ ...st, w: Object.fromEntries(WORDS.map(w => [w.id, [3, 0, 0, 0, 9, 5]])) }, first) > .9)) flag('coverage does not count known words', first.id);
  const read = Object.fromEntries(STORIES.map((s, i) => [s.id, { done: true, at: i * 1000 }])); if (nextStory({ ...st, stories: read }, [], 30 * DAY_MS)?.id !== STORIES[0].id) flag('rereading does not start with the oldest', 'reread'); if (nextStory({ ...st, stories: read }, [], DAY_MS)) flag('rereading comes too soon', 'reread');
  const ai = storyFromAI({ title: 'T', summary: 's', lines: [1, 2, 3, 4, 5, 6].map(i => ({ de: 'Satz ' + i + '.', en: 'Sentence.' })), quiz: [{ q: 'q', right: 'a', wrong: ['b', 'c'], why: 'w' }], words: [{ de: 'Hunde', base: 'der Hund', en: 'dogs' }] }, 'A2', 5);
  if (!ai || !isStory(ai) || ai.vocab.Hunde[1] !== 'r' || !isStory(JSON.parse(JSON.stringify(ai)))) flag('a story from the AI does not fit', JSON.stringify(ai)); if (storyFromAI({ title: 'T', lines: [], quiz: [] }, 'A2') || storyFromAI(null, 'A2')) flag('half a story is accepted', 'ai');
  const tap = { w: { 'r Hund': [3, 9e12, 5, 0, 9, 5] }, wordFloor: 'A1' }; learnTapped(tap, new Set(['r Hund', 'e Katze']), 100); if (tap.w['r Hund'][1] !== 100 || !tap.w['e Katze']) flag('looked-up words do not come next', JSON.stringify(tap.w));
}
// The daily run: the plan adds up, and at least two cards in three are whole sentences
{
  for (const goal of GOALS) for (const due of [0, 4, 200, 2000]) { const p = runPlan(goal, due); if (p.review + p.fresh + p.talk !== goal || p.review > due || p.fresh < goal * .15 || p.speak < 4 || p.read < 100) flag('daily plan does not add up', goal + '/' + due + ' ' + JSON.stringify(p)); }
  if (!(runPlan(30, 30, { l: 50, i: 2, o: 2, f: 2 }).read > runPlan(30, 30, { l: 15, i: 15, o: 15, f: 15 }).read)) flag('the weak part of the week gets nothing extra', 'read');
  const { review, fresh, talk, speak: make } = runPlan(30, 60), set = { type: true, audio: true, speak: true }, whole = c => !!(c.sent || c.contextDe || c.src.t === 'p' && bare(c.full).split(' ').length > 2), easy = PATTERNS.filter(p => p.level === 'A1'), learn = WORDS.filter(w => w.level === 'A1').slice(0, 200); let yes = 0, all = 0;
  for (let k = 0; k < 100; k++) {
    for (let i = 0; i < review; i++, all++) yes += whole(wordCard(any(learn), 1 + i % 4, set));
    for (let i = 0; i < fresh; i++, all++) yes += whole(i % 3 === 2 ? patternCard(any(easy)) : wordCard(any(learn), i % 3, set)); // every third new card is grammar
    yes += talk + make; all += talk + make;
  }
  const pct = Math.round(yes / all * 100); console.log('daily run, whole sentences: ' + pct + '%'); if (pct < 66) flag('daily run is not mostly sentences', pct + '%');
}
// Your own sentences: kept, asked again, removed for good, and the same on every device
{
  const now = 1766000000000, a = { s: {}, own: {}, made: {}, books: {} }, id = keepOwn(a, 'Ich lerne seit drei Wochen Deutsch.', 'I have been learning German for three weeks.', now);
  if (!id || !a.own[id] || !a.s['o:' + id]) flag('own sentence not kept', String(id));
  if (keepOwn(a, 'Ja.', 'Yes.', now)) flag('one word kept as a sentence', 'Ja.');
  const b = JSON.parse(JSON.stringify(a)); dropOwn(a, id); b.s['e:' + REALS[0].id] = [2, now, now, 1, 3, 5]; b.books.k = [40, now, 40]; a.books.k = [12, now + 5, 55]; a.s['b:' + BENDS[0].id] = [1, now, now, 0, 1, 5, 2]; b.s['b:' + BENDS[0].id] = [1, now, now + 9, 0, 1, 5, 1];
  for (const [x, y] of [[a, b], [b, a]]) { const m = {}; mergeSentences(m, x, y);
    if (m.own[id].de || !m.own[id].gone) flag('removed sentence comes back after syncing', id); if (!m.s['e:' + REALS[0].id]) flag('sentence memory lost in syncing', 'e'); if (m.s['b:' + BENDS[0].id][6] !== 2) flag('steps of a family lost in syncing', 'b'); if (String(m.books.k) !== String([12, now + 5, 55])) flag('place in the book lost in syncing', String(m.books.k)); }
  for (let i = 0; i < OWN_MAX + 5; i++) keepOwn(a, 'Das ist Satz Nummer ' + i + '.', 'This is sentence ' + i + '.', now + i);
  if (Object.values(a.own).filter(x => x.de).length > OWN_MAX) flag('own sentences grow without end', 'own');
  const made = {}; let last = ''; for (let i = 0; i < MAKES.length + 3; i++) { const m = nextMake({ made, w: {}, p: {}, wordFloor: 'A1' }, [], 1); if (!m || m.id === last) { flag('writing task repeats', String(m?.id)); break; } made[last = m.id] = now + i; }
  if (nextMake({ made: {}, w: {}, p: {} }, ['r Hund'], 0).id !== 'w:r Hund') flag('writing task ignores the word of the day', 'Hund');
}

// Rivals, ink and unlocks
for (const id of RIVALS.flat()) if (!PAT[id]) flag('rival does not exist', id);
{
  const st = { p: { g1: { n: 4 } }, w: {} };
  for (const p of PATTERNS) { const c = patternCard(p), l = clues(p, c, st); if (l.length < 3) flag('too few clues', p.id + ' ' + l.length); if (l.some(x => bare(x) === bare(c.ev))) flag('clue gives the answer', p.id); }
  if (!(inkFor({ kind: 'pick' }) < inkFor({ kind: 'type' }))) flag('ink does not reward recall', 'pick/type');
  if (inkFor({ kind: 'type' }, { review: true }) !== 0) flag('review still prints ink', 'review');
  if (inkFor({ kind: 'pick' }, { ws: [3, 0, 0, 0, 5, 5] }) !== 0) flag('graduated word still prints ink', 'ws');
  if (!(inkFor({ kind: 'pick' }, { ws: [1, 0, 0, 0, 0, 0] }) > 0)) flag('learning word does not print ink', 'learning');
  if (inkFor({ kind: 'type' }, { review: false, cracked: true }) !== INK_PER_COLOUR + 2) flag('cracking ink mismatch', 'cracked');
  const s = { seed: 1, posters: [], p: {} }, seen = new Set(); for (let i = 0; i < PRINTS.filter(p => !p.need).length * 3; i++) { const at = printPlace(s.seed); if (PRINTS[at.land].need) flag('locked landscape printed', String(s.seed)); seen.add(at.land + '/' + at.ed); s.posters.push(s.seed); s.seed = nextSeed(s); }
  if (seen.size !== PRINTS.filter(p => !p.need).length * 3) flag('prints repeat too early', String(seen.size));
  // finishing any print after cracking enough patterns brings up the landscape that just opened, and not one pattern sooner
  PRINTS.forEach((print, i) => { if (!print.need) return; for (const [seed, posters] of [[3, [1, 2, 3]], [6, [1, 2, 3, 4, 5, 6]], [10, [1, 2, 3, 4, 5, 6, 9, 10]], [printNo(1, 1), [1, 2, 3, 4, 5, 6, printNo(8), printNo(9), printNo(0, 1), printNo(1, 1)]]]) for (const less of [0, 1]) {
    const o = { seed, posters: [...posters, ...PRINTS.map((x, k) => x.need && x.need < print.need ? k + 1 : 0).filter(Boolean)], p: Object.fromEntries(PATTERNS.slice(0, print.need - less).map(p => [p.id, { c: 1 }])) }, next = printPlace(nextSeed(o)).land;
    if (less ? next === i : seed > 1000 && next !== i) flag(less ? 'landscape opens too early' : 'unlocked landscape does not come next', print.id + ' after ' + seed + ': ' + nextSeed(o)); } });
}

// Casual page checks
{
  const named = CASUAL_GROUPS.flatMap(g => g[2]), have = THEMES.filter(t => t.casual).map(t => t.name);
  for (const n of named) if (!have.includes(n)) flag('casual group without theme', n);
  for (const n of have) if (!named.includes(n)) flag('casual theme not on the page', n);
  for (const c of CHATS) for (const l of c.lines) if (l.length < 3 || l.length > 4 || l.some(x => x === '')) flag('broken chat line', c.id);
  for (const t of THEMES.filter(t => t.name === 'Text abbreviations')) for (const w of t.words) if (/^Short for/.test(w.note) && !w.long) flag('abbreviation without long form', w.id);
  for (const g of CASUAL_GROUPS) if (!groupWords(g[0]).length) flag('empty casual group', g[0]);
  if (CASUAL.length < 1850 || WORDS.length < 6200) flag('vocabulary shrank', WORDS.length + '/' + CASUAL.length);
  for (const w of WORDS) if (/[~=;]/.test(w.de + w.en + w.note)) flag('stray separator', w.id);
}

// Prints checks (11 landscapes x 3 editions = 33)
if (PRINTS.length !== 11) flag('prints count', String(PRINTS.length));
if (TOTAL_EDITIONS !== 33) flag('editions count', String(TOTAL_EDITIONS));
{ // a number in an old save still means the picture it meant when there were eight landscapes
  const eight = ['alpen', 'altstadt', 'schwarzwald', 'nordsee', 'viadukt', 'berlin', 'markt', 'schloss'];
  for (let s = 1; s <= 400; s++) { const m = getPrintMeta(s), k = (s - 1) % 24; if (m.baseId !== eight[k % 8] || m.editionIndex !== Math.floor(k / 8)) flag('old print number changed', String(s)); }
  PRINTS.forEach((p, i) => [0, 1, 2].forEach(ed => { const m = getPrintMeta(printNo(i, ed)); if (m.baseId !== p.id || m.editionIndex !== ed || printById(p.id, ed) !== printNo(i, ed)) flag('print number leads nowhere', p.id + ' ' + ed); }));
  if (nextSeed({ seed: 40, posters: [1, 2, 3, 4, 5, 6, 9, 40], p: {} }) !== printNo(8)) flag('the new landscapes do not come first', 'old save');
}
for (let s = printNo(0); s < printNo(0) + TOTAL_EDITIONS; s++) {
  const { print } = getPrintMeta(s);
  if (!print.id || !print.title || print.layers.length !== 20) flag('bad print', print.id);
  if (print.layers.some(fn => /['"]#[0-9a-f]{6}/i.test(fn))) flag('fixed colour shows before it is printed', print.id);
  for (const n of [0, 1, 10, 20]) {
    const svg = renderPrintSvg(s, n, n === 10, 't-' + s + '-' + n);
    if (!svg.includes('<svg') || /undefined|NaN/.test(svg)) flag('bad print svg', print.id + ':' + n);
  }
}
{
  const e1 = getPrintMeta(1).print, e2 = getPrintMeta(printNo(0, 1)).print, e3 = getPrintMeta(printNo(0, 2)).print;
  if (e1.inks.night === e2.inks.night && e1.accent === e2.accent) flag('edition 2 same as 1', 'alpen');
  if (e1.inks.night === e3.inks.night && e1.accent === e3.accent) flag('edition 3 same as 1', 'alpen');
  if (e2.inks.night === e3.inks.night && e2.accent === e3.accent) flag('edition 3 same as 2', 'alpen');
}

// Engine v2: C-Test, EIT, judgeSpeech v2, BEND_STAGE, multi-context examples, Cold Transfer, calibrateFromProbe, v4 CRDT, fluency
{
  // 1. C-Test passages: all 15 produce 20 clean gaps
  if (CTEST_PASSAGES.length !== 15) flag('ctest passage count', String(CTEST_PASSAGES.length));
  for (const p of CTEST_PASSAGES) {
    const ct = makeCTest(p, { gaps: 20 });
    if (ct.gaps.length !== 20) flag('ctest gap count', p.id + ':' + ct.gaps.length);
    const skip = new Set((p.skip || []).map(x => x.toLowerCase()));
    for (const g of ct.gaps) {
      if (g.word.length < 3) flag('ctest short gap', p.id + ':' + g.word);
      if (skip.has(g.word.toLowerCase())) flag('ctest skipped name gapped', p.id + ':' + g.word);
      if (!g.head || !g.tail) flag('ctest broken split', p.id + ':' + g.word);
    }
    const okRes = gradeCTest(ct, ct.gaps.map(g => g.tail));
    if (okRes.ok !== 20 || okRes.pct !== 100) flag('ctest exact grading failed', p.id + ':' + okRes.ok);
    const umlRes = gradeCTest(ct, ct.gaps.map(g => g.tail.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')));
    if (umlRes.ok !== 20) flag('ctest ae/oe/ue/ss failed', p.id + ':' + umlRes.ok);
    const wrongRes = gradeCTest(ct, ct.gaps.map(g => g.tail === 'en' ? 'em' : 'zzz'));
    if (wrongRes.ok !== 0) flag('ctest wrong ending accepted', p.id + ':' + wrongRes.ok);
  }
  // 2. EIT bank & order-aware scoring
  if (EIT_BANK.length !== 36) flag('eit bank count', String(EIT_BANK.length));
  for (const item of EIT_BANK) {
    if (item.stage < 1 || item.stage > 6 || !['A', 'B'].includes(item.form) || item.syl < 5) flag('eit bad item', item.id);
    const exact = scoreEIT(item, item.de);
    if (exact.score !== 4 || !exact.syntaxOk) flag('eit exact rejected', item.id + ':' + exact.score + ':' + exact.syntaxOk);
  }
  const v2Item = EIT_BANK.find(x => x.id === 'eit_2a1');
  const v2Bad = scoreEIT(v2Item, 'Morgen ich fahre mit dem Zug nach Köln.');
  if (v2Bad.syntaxOk || v2Bad.score > 2) flag('eit v2 trap passed', JSON.stringify(v2Bad));
  const subItem = EIT_BANK.find(x => x.id === 'eit_5a1');
  const subBad = scoreEIT(subItem, 'Wir bleiben heute zu Hause, weil es regnet seit dem Morgen.');
  if (subBad.syntaxOk || subBad.score > 2) flag('eit sub trap passed', JSON.stringify(subBad));
  if (measureStage([{ stage: 1, score: 4 }, { stage: 2, score: 3.5 }, { stage: 3, score: 2 }, { stage: 4, score: 1 }]) !== 2) flag('measureStage wrong', 'expected 2');
  // 3. judgeSpeech v2 word-order swap rejection
  if (judgeSpeech(['Morgen ich fahre nach Berlin'], ['Morgen fahre ich nach Berlin']).ok) flag('judgeSpeech allowed word-order swap', 'v2 swap');
  if (judgeSpeech(['ich heute kaufe Brot'], ['Ich kaufe heute Brot']).ok) flag('judgeSpeech allowed svo swap', 'svo swap');
  if (!judgeSpeech(['Morgen fahre ich nach Berlin'], ['Morgen fahre ich nach Berlin']).ok) flag('judgeSpeech rejected exact sentence', 'exact');
  // 4. BEND_STAGE covers 100% of BENDS
  for (const b of BENDS) {
    const st = BEND_STAGE[b.id] || b.stage;
    if (!st || st < 1 || st > 6) flag('bend missing stage', b.id);
  }
  // 5. Multi-context word examples
  let multiEx = 0;
  for (const w of WORDS) {
    const exs = getWordExamples(w);
    if (exs.length >= 2) multiEx++;
    const single = getWordExample(w);
    if ((exs[0]?.de || null) !== (single?.de || null)) flag('getWordExample mismatch', w.id);
  }
  console.log('multi-context words (>=2 sentences): ' + multiEx);
  if (multiEx < 300) flag('too few multi-context words', String(multiEx));
  // 6. Offline Cold Transfer Audit (blinded, zero hints, never reuses exs[0] when >=2)
  {
    const now = 1766000000000, st = { w: {}, p: {}, s: {}, fit: 1, transfer: { r: '', pred: 0, gap: 0, at: 0 } };
    WORDS.slice(0, 30).forEach(w => { st.w[w.id] = [4, now + DAY_MS, now - 5 * DAY_MS, 0, 10, 5]; });
    PATTERNS.filter(p => !isShift(p)).slice(0, 8).forEach(p => { st.p[p.id] = { n: 8, ok: 7, h: '11111110', c: now - 10 * DAY_MS, t: now - 5 * DAY_MS, box: 2, due: now + DAY_MS }; });
    const elig = coldEligibility(st);
    if (!elig.ready) flag('coldEligibility false when ready', JSON.stringify(elig));
    const targets = sampleColdProbe(st, { count: 12, now });
    if (targets.length !== 12) flag('cold sample count', String(targets.length));
    for (const t of targets) {
      const c = coldProbeCard(st, t);
      if (!c || !c.cold || !c.blind) flag('cold card missing flags', t.src.id);
      else {
        test(c, t.src.t === 'p' ? PAT[t.src.id] : null);
        if (t.src.t === 'w') {
          const exs = getWordExamples(WORD[t.src.id]);
          if (exs.length >= 2 && c.mode === 'cloze' && c.q === exs[0].q) flag('cold reused exs[0]', t.src.id);
        }
      }
    }
    // 7. calibrateFromProbe damped fit & staggered lapses
    const outcomes = targets.map((t, i) => ({ ...t, ok: i < 4 })); // 4/12 = 33% << 85%
    const cal = calibrateFromProbe(st, outcomes, now);
    if (!(cal.fitAfter < cal.fitBefore && cal.fitAfter >= cal.fitBefore * 0.879)) flag('calibrate fit clamp failed', JSON.stringify(cal));
    const immDue = outcomes.filter(o => !o.ok && ((o.src.t === 'w' && st.w[o.src.id][1] <= now) || (o.src.t === 'p' && st.p[o.src.id].due <= now))).length;
    if (immDue > 3) flag('calibrate did not stagger lapses', String(immDue));
    // Boss Exam build & score
    const boss = buildBossExam(st, 'A1');
    if (boss.ctest.gaps.length !== 20 || boss.eit.length !== 6 || boss.probes.length !== 6) flag('boss exam shape', JSON.stringify([boss.ctest.gaps.length, boss.eit.length, boss.probes.length]));
    if (!scoreBossExam('A1', { ctestPct: 80, eitAvg: 3.4, probePct: 83 }).passed) flag('boss exam should pass', '80/3.4/83');
    if (scoreBossExam('A1', { ctestPct: 95, eitAvg: 3.8, probePct: 40 }).passed) flag('boss exam floor ignored', 'probePct 40');
  }
  // 8. State v4 CRDT merge (strands sum, checkups union, stage LWW, idempotent)
  {
    const wk = isoWeekKey(new Date('2026-12-22T12:00:00Z'));
    const mk = (did, mins, stg, stgAt, ckAt, wpm, seed) => ({
      v: 3, at: ckAt, ans: 10, ok: 8, xp: 100, best: 4, combo: 2, from: 0, fill: 2, seed, posters: [],
      days: { '2026-12-22': 10 }, newDays: {}, strands: { [wk]: mins },
      dev: { [did]: { ans: 10, ok: 8, xp: 100, printOk: 2, days: { '2026-12-22': 10 }, newDays: {}, strands: { [wk]: mins }, p: {}, conf: {} } },
      p: {}, w: {}, conf: {}, stories: {}, pb: {}, set: {},
      stage: stg, stageAt: stgAt, transfer: { r: '1101', pred: .85, gap: -.1, at: stgAt },
      checkups: [{ at: ckAt, kind: 'ctest', lv: 'A2', score: 80 }],
      fluency: { bestWpm: wpm, runs: 1, lastAt: ckAt },
    });
    const dA = mk('d_1', { l: 10, i: 5, o: 2, f: 1 }, 2, 1000, 1100, 62, 7);
    const dB = mk('d_2', { l: 6, i: 15, o: 4, f: 3 }, 4, 2000, 2200, 88, 7);
    const m = mergeStates(dA, dB);
    eq('v4 version bumped', m.v, 4);
    eq('v4 stage LWW', m.stage, 4);
    eq('v4 seed v3 not shifted', m.seed, 7);
    eq('v4 checkups union', m.checkups.length, 2);
    eq('v4 strands sum i', m.strands[wk].i, 20);
    eq('v4 fluency max', m.fluency.bestWpm, 88);
    const mIdem = mergeStates(m, dA);
    eq('v4 strands idempotent', mIdem.strands[wk].i, 20);
    eq('v4 checkups idempotent', mIdem.checkups.length, 2);
  }
  // 9. Fluency stats & strand summary
  {
    const fs = calcFluencyStats('Ich ähm gehe heute äh ins Kino und trinke Kaffee', 30, 2);
    if (fs.words !== 8 || fs.fillers !== 2 || fs.wpm !== 16 || fs.pauses !== 2) flag('calcFluencyStats wrong', JSON.stringify(fs));
    const sum = strandSummary({ strands: { [isoWeekKey()]: { l: 25, i: 25, o: 25, f: 25 } } });
    if (sum.totalMins !== 100 || sum.pct.i !== 25) flag('strandSummary wrong', JSON.stringify(sum));
  }
  console.log('Engine v2 checks: ' + CTEST_PASSAGES.length + ' C-Tests, ' + EIT_BANK.length + ' EIT items, ' + Object.keys(BEND_STAGE).length + ' bend stages, ' + FLUENCY_PROMPTS.length + ' fluency prompts');
}

return { bad: Object.entries(bad).map(([k, v]) => [k, [...v]]), n, count: { 'everyday chats': PATH.length, 'grammar patterns': PATTERNS.length, words: WORDS.length, 'graded stories': STORIES.length }, about: PATTERNS.length + ' patterns, ' + WORDS.length + ' words, ' + STRONG.length + ' strong verbs, ' + STORIES.length + ' stories, ' + PRINTS.length + ' prints, ' };
`)(shard, SHARDS, id => JSON.parse(fs.readFileSync(path.join(__dirname, '../books', id + '.json'), 'utf8')));
if (!isMainThread) parentPort.postMessage(mine);
else Promise.all(others).then(l => {
  const bad = {}; for (const r of [mine, ...l]) for (const [k, v] of r.bad) bad[k] = new Set([...(bad[k] || []), ...v]);
  // The page, the tests and the offline copy load the same scripts, in the same order
  const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), page = [...read('index.html').matchAll(/<script src="js\/([^"]+)"/g)].map(m => m[1]), offline = read('sw.js');
  const order = page.filter(f => files.includes(f)).join(' '), alone = [...page, ...files].filter(f => !page.includes(f) || !offline.includes(`'./js/${f}'`));
  if (order !== files.join(' ')) bad['index.html and test/files.js load scripts in another order'] = new Set([order]); if (alone.length) bad['a script is missing in index.html or sw.js'] = new Set(alone);
  // What a shared link says about the app: exact numbers, or "10,400+" and then no more than a twentieth behind
  const said = [...read('index.html').matchAll(/(\d[\d,]*)(\+?) (everyday chats|grammar patterns|words|graded stories)/g)], old = said.filter(([, n, more, what]) => { const is = mine.count[what], x = +n.replace(/,/g, ''); return more ? x > is || x < is * .95 : x !== is; });
  if (said.length < 12) bad['the link preview in index.html has lost its numbers'] = new Set([said.length + ' found']); if (old.length) bad['the link preview in index.html has old numbers'] = new Set(old.map(([all, , , what]) => all + ', really ' + mine.count[what]));
  // The bubbles of the city are called .say, and so is the Hear button of an answer: outside the city that style must not apply
  if (/(^|[,{}])\s*\.say\b/m.test(read('css/city.css').replace(/\/\*[^]*?\*\//g, ''))) bad['css/city.css styles every .say, so the Hear button of an answer turns into a bubble'] = new Set(['.say without .city-live']);
  console.log(mine.about + [mine, ...l].reduce((n, r) => n + r.n, 0) + ' cards checked');
  for (const [k, v] of Object.entries(bad)) console.log('\n' + k + ' (' + v.size + ')\n  ' + [...v].slice(0, 12).join('\n  '));
  if (Object.keys(bad).length) process.exitCode = 1; else console.log('All good.');
});
