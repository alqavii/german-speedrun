/* The course: which word, pattern, sentence or text comes next, and how a day is shared out.
   DOM-free, so the app and test/sim.js run the very same code. Loaded after engine.js, learn.js, forge.js and drills.js.

   Five ideas:
   1. One order for all words, the useful ones first (COURSE). The words of the fifty chats lead, then levels overlap, themes are mixed, casual lines are a side dish.
   2. Grammar opens a little with every few words you know (wordsNeeded), so it never stops for months.
   3. A right sentence is also a review of the other words in it (creditSentence). That is what pays for more new words.
   4. The day is planned in parts: review, new, sentences, speaking, reading (runPlan). The weak part of your week gets more.
   5. What you read is picked by how many of its words you know (coverage). */

/* ---------- 1. Word order ----------
   The first words by hand, roughly by how often German uses them, with a few phrases you need on day one. A word that is not in js/words.js is skipped. */
const CORE_TEXT = `
hallo danke bitte ja nein|ich heiße ...|und nicht|ich du|sein haben auch|er sie es wir ihr|wie geht's?|was wo aber gut wer wie hier da können|tschüss|jetzt heute machen gehen|ich verstehe nicht|noch schon nur sehr oder
kommen wollen müssen|es tut mir leid|Mann Frau Kind Zeit Tag Haus|guten Morgen|morgen dann wieder immer alles nichts etwas mehr viel wann warum|wie viel|sagen wissen sehen geben|natürlich|genau|vielleicht
in auf an mit für zu von aus nach bei um|es gibt|kein Problem|klein groß neu alt|mein dein|Jahr Mensch Leute Freund Name Wasser Essen essen trinken schlafen|noch einmal, bitte|wohnen leben|weil wenn dass als ob|sollen dürfen mögen|heißen
denken finden nehmen brauchen sprechen hören fragen lernen arbeiten Arbeit Geld|auf Wiedersehen|Stadt Land Straße Auto Zug|links rechts|kaufen kosten bezahlen|kalt warm heiß|schnell langsam|eins zwei drei|ein paar|fertig|erste letzte nächste|selbst
lesen schreiben spielen helfen warten suchen bleiben stehen sitzen liegen laufen fahren|gestern|bald gleich später zuerst|oft manchmal nie|schön schlecht richtig falsch|Hand Auge Kopf Mutter Vater Eltern Bruder Schwester|jemand niemand alle|zusammen allein
Frage Antwort Wort Sprache Buch Schule Tür Zimmer Wohnung Tisch Bett|deshalb denn doch mal also|ganz fast genug|Woche Monat Stunde Minute Uhr Abend Nacht|werden lassen kennen glauben bringen|spät früh lang kurz|ohne gegen durch über unter vor zwischen neben hinter
Brot Kaffee Milch Fleisch Obst Gemüse|Hunger|Durst|kochen|müde krank|Arzt|Telefon Handy|anrufen|Bahnhof Flughafen Bus|einkaufen|Geschäft|öffnen schließen|teuer billig|voll leer|stark schwach|wichtig|einfach schwer leicht|möglich
passieren erzählen erklären verstehen vergessen zeigen treffen|anfangen aufhören|beginnen|tragen ziehen legen stellen setzen fallen|Sache Ding Problem Grund Teil Seite Ende Anfang|Weg Platz Ort|Mal|reden|Welt|Leben|Liebe|lieben|fühlen|weinen lachen|glücklich traurig böse|Angst|froh
eigentlich wirklich besonders ziemlich wahrscheinlich leider hoffentlich plötzlich|trotzdem obwohl während bevor nachdem damit bis seit|sofort|überall|irgendwo nirgendwo|draußen drinnen|oben unten|vorne hinten|zurück|weg
Fenster Stuhl Küche Bad Schlüssel|Kleidung Hemd Hose Schuh Jacke|Farbe rot blau grün schwarz weiß|Sommer Winter Frühling Herbst|Wetter Sonne Regen|Hund Katze Tier Baum Blume Wald Berg Meer|Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag|Wochenende|Foto|Person|Job|Laden|hundert tausend|nennen|Besuch|Internet
aufstehen|ausgehen|mitkommen|zurückkommen|ankommen|einladen|vorstellen|aussehen|gefallen|gehören|bekommen erhalten|verlieren gewinnen|versuchen|schaffen|hoffen wünschen|erinnern|sich freuen|treten|halten|schicken|holen|verkaufen|leihen
Kollege Chef Firma Beruf|Termin|Besuch besuchen|Gast|Party feiern Geburtstag Geschenk schenken|Urlaub Reise reisen|Hotel|Koffer|Karte|Fahrrad|Ampel|geradeaus|Ecke|Brücke|Fuß|weit nah|ungefähr|etwa|mindestens|höchstens
Körper Gesicht Haar Nase Mund Ohr Bein Arm Rücken Herz|gesund|Krankenhaus|Medikament|Schmerz|wehtun|sterben|tot|geboren|Leben|jung|hübsch|dick dünn|sauber schmutzig|ruhig laut leise|offen geschlossen|frei|fertig|bereit
dafür|danach|bisher|deswegen|darüber|darum|dagegen|wohl|nun|eher|mehrere|manche|insgesamt|sogar|wenigstens|jedenfalls|außerdem|sonst|nämlich|zwar|entweder ... oder|weder ... noch|sondern|falls|sobald|solange|dagegen|dafür|darum|deswegen|daher|dabei|darüber|übrigens|schließlich|endlich|bisher|inzwischen|damals|neulich|vorher|nachher|jedes Mal|gerade|eben
Thema|Gespräch|Raum|Fall|Plan|Rat|unbedingt|verboten|erlaubt|behalten|einfallen|sich ansehen|besorgen|unterschiedlich|schlimm|entscheiden|Entscheidung|Meinung|meinen|Idee|Plan planen|Möglichkeit|Chance|Erfahrung|Unterschied|Beispiel|Ergebnis|Erfolg|Fehler|Ziel|Regel|Recht|Gesetz|Regierung|Staat|Gesellschaft|Wirtschaft|Politik|Krieg|Frieden|Geschichte|Zukunft|Vergangenheit|Gegenwart
arbeitslos|verdienen|Gehalt|Vertrag|Bewerbung|sich bewerben|kündigen|Miete mieten|Vermieter|umziehen|Umzug|Nachbar|Rechnung|Konto|Bank|sparen|ausgeben|bestellen|empfehlen|probieren|schmecken|Speisekarte|Kellner|Trinkgeld
sich interessieren|sich kümmern|sich gewöhnen|sich verhalten|sich leisten|gelten|klingen|betreffen|enthalten|bestimmen|brennen|sich beschweren|sich entschuldigen|sich erinnern|sich vorstellen|sich gewöhnen|sich kümmern|sich treffen|sich fühlen|sich beeilen|sich setzen|sich anziehen|sich waschen|sich ändern|sich unterhalten|sich streiten
abfahren|umsteigen|aussteigen|einsteigen|verpassen|Verspätung|Fahrkarte|Gleis|Unfall|Polizei|Hilfe|gefährlich|sicher|Sicherheit|verboten|erlauben|verbieten|erlaubt|Schuld|schuld|stehlen|lügen|Lüge|Wahrheit|ehrlich|vertrauen|Vertrauen
bedeuten|Bedeutung|übersetzen|aussprechen|wiederholen|üben|Übung|Prüfung|bestehen|Kurs|Unterricht|Lehrer Schüler Student|studieren|Universität|Ausbildung|Heft|Stift|Papier|Brief|Nachricht|Zeitung|Internet|Computer|Bildschirm|speichern|löschen|funktionieren|kaputt|reparieren
System|Funktion|Technik|Inhalt|Bereich|Projekt|Schwierigkeit|Tatsache|Mitglied|Bewegung|Kultur|Politik|bereits|zunächst|jeweils|entstehen|entwickeln|Entwicklung|verändern|Veränderung|vergleichen|Vergleich|behaupten|beweisen|Beweis|vermuten|bezweifeln|Zweifel|überzeugen|überlegen|nachdenken|bemerken|beobachten|erkennen|erreichen|erwarten|Erwartung|enttäuscht|Enttäuschung|überraschen|Überraschung
Umwelt|Klima|Energie|Luft|Müll|schützen|Schutz|retten|zerstören|verschwinden|wachsen|steigen|sinken|zunehmen|abnehmen|verbrauchen|erzeugen|herstellen|Produkt|Industrie|Fabrik|Markt|Preis|Kunde|Angebot|Nachfrage|anbieten|Werbung
Verantwortung|verantwortlich|Voraussetzung|Bedingung|Zusammenhang|Einfluss|beeinflussen|Folge|Ursache|verursachen|führen|leiten|Leiter|teilnehmen|Teilnehmer|Veranstaltung|stattfinden|Verein|Mitglied|unterstützen|Unterstützung|vorbereiten|Vorbereitung|Bericht|berichten|erwähnen|betonen|zusammenfassen
gesamt|gering|häufig|dauernd|jedoch|umso|offenbar|anscheinend|angeblich|vermutlich|selbstverständlich|grundsätzlich|allerdings|dennoch|jedoch|hingegen|folglich|infolge|aufgrund|trotz|wegen|statt|innerhalb|außerhalb|hinsichtlich|bezüglich|mithilfe|anhand|insofern|sofern|indem|sodass|wobei|je
`;
/* The first casual lines: what people really say all day. The rest of that list follows. */
const CASUAL_TEXT = `hi|ein bisschen|mal|hey|bis dann|nee|erst mal|na?|nochmal|passt schon|mach's gut|nix|bis gleich|ganz gut|was machst du so?|irgendwie|bis morgen|hab|alles gut?|ich muss los|irgendwas|grad|gibt's|so was|geht so|schönen Tag noch|gleichfalls|raus|rein|klar|echt|genau mein Ding|auf jeden Fall|keine Ahnung|egal|krass|okay|OK|was geht?|schönes Wochenende|schlaf gut|gern geschehen|halt|eh|sowieso|total|voll|na klar|von mir aus|gute Besserung|melde dich, wenn du da bist|wie war dein Tag?|ich freu mich auf dich|ich vermisse dich|ich liebe dich|ich hab dich lieb|pass auf dich auf|komm gut heim`;
const COURSE_SPAN = { A1: [110, 1000], A2: [250, 3300], B1: [900, 5000], B2: [1900, 6100], C1: [3000, 6400] }; // where the rest of each level is spread, in places of the main list
const CASUAL_EVERY = 6; // one casual line to five others, until the others run out
const COURSE = (() => {
  const by = new Map(), at = new Map(), taken = new Set();
  for (const w of WORDS) { const k = w.de.replace(/^sich /, 'sich '); (by.get(k) || by.set(k, []).get(k)).push(w); }
  const core = [], add = k => { const l = by.get(k), w = l && ([...l].sort((a, b) => a.casual - b.casual || LEVEL_IDX[a.level] - LEVEL_IDX[b.level])[0]); if (w && !taken.has(w)) { taken.add(w); core.push(w); return true; } return false; };
  for (const part of CORE_TEXT.trim().split(/[|\n]/)) { const p = part.trim(); if (p && !add(p)) for (const x of p.split(/\s+/)) add(x); }
  core.forEach((w, i) => at.set(w, i * 1.15)); // a little room, so the best of the rest comes in between
  for (const t of THEMES) t.words.forEach((w, i) => { if (!taken.has(w)) { const [lo, hi] = COURSE_SPAN[w.level]; at.set(w, lo + (hi - lo) * (i + .5) / t.words.length); } }); // word i of a theme sits next to word i of the others, not next to its own kind
  CASUAL_TEXT.split('|').forEach((k, i) => { const w = by.get(k)?.find(w => w.casual); if (w) at.set(w, i - 100); });
  const main = WORDS.filter(w => !w.casual).sort((a, b) => at.get(a) - at.get(b)), side = WORDS.filter(w => w.casual).sort((a, b) => at.get(a) - at.get(b)), out = [];
  while (main.length || side.length) out.push((out.length % CASUAL_EVERY === CASUAL_EVERY - 1 && side.length ? side : main.length ? main : side).shift());
  return uniq([...PATH.filter(u => u.level === 'A1').flatMap(u => u.words.map(w => WORD[w.de])).filter(Boolean), ...out]);
})();
const COURSE_AT = new Map(COURSE.map((w, i) => [w.id, i]));
/* The next words you have not met. floor: the level you were placed at, so nothing easier turns up. */
function newWords(state, { floor = state.wordFloor, skip = () => false, n = 1 } = {}) {
  const lo = LEVEL_IDX[floor] || 0, out = [];
  for (const pass of lo ? [w => LEVEL_IDX[w.level] >= lo, () => true] : [() => true]) for (const w of COURSE) { if (out.length >= n) return out; if (!state.w?.[w.id] && pass(w) && !skip(w) && !out.includes(w)) out.push(w); }
  return out;
}

/* ---------- 3. A sentence reviews every word in it ----------
   weight: how much this proves about a word that was not the one asked for.
   From English and from memory: a lot. From tiles or by ear: some. Read and understood: a little. */
const CREDIT = { type: .7, speak: .7, dict: .5, build: .35, read: .25 };
const _LINE_WORDS = new Map();
/* Set phrases are words too: "Wie geht's?" in a line is a meeting with that phrase */
const PHRASES = WORDS.filter(w => / /.test(w.de) && !/^sich /.test(w.de)).map(w => [cleanText(w.de.replace(/\s*\.\.\.\s*/g, ' ')), w.id]).filter(([k]) => k.includes(' ')).concat(Object.entries({ 'gibt es': 'es gibt', 'es gab': 'es gibt', 'gab es': 'es gibt', 'nach hause': 'nach Hause gehen', entschuldigung: 'Entschuldigung' }).filter(([, id]) => WORD[id]));
const phrasesIn = line => { const l = ` ${cleanText(line)} `; return PHRASES.filter(([k]) => l.includes(` ${k} `)).map(([, id]) => id); };
const wordsIn = de => [...wordPlaces(de).keys()];
/* The same with the places: id -> which words of the line belong to it. A split verb stands in two places, a set phrase in several. */
function wordPlaces(de) {
  if (_LINE_WORDS.has(de)) return _LINE_WORDS.get(de);
  const line = bare(de), toks = lineWords(line), low = toks.map(t => t.toLowerCase()), out = new Map(), put = (id, i) => { if (id) out.set(id, uniq([...(out.get(id) || []), i]).sort((a, b) => a - b)); };
  toks.forEach((t, i) => { const hit = lookupIn(t, line, i, null); if (hit) for (const id of [hit.word?.id, ...(hit.parts || [])]) put(id, i); });
  for (const id of phrasesIn(line)) for (const [k] of PHRASES.filter(p => p[1] === id)) { const p = lineWords(k), at = low.findIndex((_, i) => p.every((x, j) => low[i + j] === x)); if (p.length && at >= 0) { p.forEach((_, j) => put(id, at + j)); break; } }
  if (_LINE_WORDS.size > 6000) _LINE_WORDS.clear();
  _LINE_WORDS.set(de, out); return out;
}
/* Half a proof is half a review: the strength moves part of the way, and so does the day it was last seen. So a word met in passing waits a little longer, never a lot. */
function creditWord(ws, weight, now, fit = 1) {
  const old = strengthOf(ws), days = (now - ws[2]) / DAY_MS; if (!(old > 0) || days < .5) return null; // still learning it, or seen today
  const mine = Math.round((old + (fade(old, ws[5] || 5, 3, days)[0] - old) * weight) * 100) / 100, seen = Math.round(ws[2] + (now - ws[2]) * weight);
  return [Math.max(ws[0], boxOf(mine)), Math.max(ws[1], Math.round(seen + gapDays(mine, fit) * DAY_MS)), seen, ws[3] || 0, mine, ws[5] || 5];
}
/* When a word last got credit from a sentence. Five times in one text is still one meeting. */
const _SIDE = new WeakMap();
/* Returns the ids that were reviewed on the side. skip: the word the card was about, or a set of words that have had their review already. */
function creditSentence(state, de, weight, { now = Date.now(), skip = '', missed = null } = {}) {
  const got = [], side = _SIDE.get(state) || _SIDE.set(state, new Map()).get(state);
  if (!de || !(weight > 0)) return got;
  for (const id of wordsIn(de)) {
    if (id === skip || skip?.has?.(id) || !state.w?.[id]) continue;
    if (missed?.has(id)) { state.w[id] = Object.assign([...state.w[id]], { 1: Math.min(state.w[id][1], now) }); continue; } // looked up while reading: it is due now
    if (Math.abs(now - (side.get(id) ?? -Infinity)) < DAY_MS / 2) continue;
    const next = creditWord(state.w[id], weight, now, state.fit || 1); if (next) { state.w[id] = next; side.set(id, now); got.push(id); }
  }
  return got;
}
/* Which words of a sentence did you get? said: your answer. wants: every right answer. Returns id -> 'ok', 'form' (there, but in another form) or 'miss'.
   A word is only ever judged by itself: leaving out "Läden" says nothing about "nein", and a wrong order is no word's fault. */
function judgeWords(said, wants, right = false) {
  const key = t => { const k = foldRaw(t); return k === 's' ? 'es' : k; }, have = lineWords(bare(String(said || ''))).flatMap(t => FX.cut(t)), own = have.map(t => key(t.w)), bag = new Set(own), out = new Map(); // geht's is geht es
  const like = wants.map(w => { const l = lineWords(bare(w)).map(key), n = l.filter(t => bag.has(t)).length; return { w, s: n / Math.max(1, l.length) + n * .01 }; }).sort((a, b) => b.s - a.s)[0]; // the right answer closest to yours
  if (!like) return out;
  const line = bare(like.w), toks = lineWords(line), need = new Set(toks.map(key)), spare = have.filter((t, i) => !need.has(own[i])); // a word that has its own place in the answer cannot stand in for another one
  const state = i => {
    const w = key(toks[i]); if (bag.has(w)) return 2;
    const [t] = FX.cut(toks[i]), near = spare.map(x => FX.kin(x, t)); if (near.includes(3)) return 1; // trinkt for trinke, den for dem
    if (w.length >= 5 && spare.some(x => levenshtein(foldRaw(x.lc), w) <= 1)) return 2; // a slip of the finger
    return w.length >= 5 && near.includes(2) ? 1 : 0;
  };
  for (const [id, at] of wordPlaces(line)) { const s = at.map(state); out.set(id, right || s.every(x => x === 2) ? 'ok' : s.some(Boolean) ? 'form' : 'miss'); }
  return out;
}
/* A whole sentence you answered, for every word in it: a full review for the ones that were due, a small one for the others (creditSentence),
   and what you left out comes back. recall: you had to find the words yourself, so not from tiles or a list. Only that can prove that a word is forgotten.
   blank: you gave up, or said another sentence altogether. That says nothing about any one word, so nothing is judged.
   Returns the ids: { full, side, missed }. */
const PULL_FORWARD = 3; // how many words that were not even due one wrong sentence may bring back
function reviewLine(state, wants, { said = '', ok = false, recall = false, grade = 3, weight = 0, skip = '', now = Date.now(), roll = .5 } = {}) {
  const verdict = judgeWords(said, wants, ok), full = [], missed = [], done = new Set([skip]); let line = wants[0], pulled = 0;
  if (!ok && ![...verdict.values()].some(v => v !== 'miss')) return { full, missed, side: [], blank: true };
  if (ok && said) line = wants.find(w => cleanText(w) === cleanText(said)) || line;
  for (const [id, v] of verdict) {
    const ws = state.w?.[id]; if (!ws || id === skip) continue;
    const due = ws[1] <= now || !(strengthOf(ws) > 0);
    if (v === 'miss' && !(due && recall)) { done.add(id); if (pulled++ < PULL_FORWARD) { if (ws[1] > now) state.w[id] = Object.assign([...ws], { 1: now }); missed.push(id); } continue; }
    if (!due) continue;
    const good = v !== 'miss';
    if (recall) state.fit = fitAfter(state.fit || 1, ws, good, now);
    if (strengthOf(ws) > 0) state.rw = (String(state.rw || '') + (good ? 1 : 0)).slice(-40);
    state.w[id] = reviewWord(ws, good ? v === 'form' ? 2 : grade : 1, { recall, now, fit: state.fit || 1, roll });
    (good ? full : missed).push(id); done.add(id);
  }
  return { full, missed, side: ok ? creditSentence(state, bare(line), weight, { now, skip: done }) : [] };
}
/* A card about one word that asked for a whole sentence: the sentence went wrong, but was the word itself there? A set phrase is its own sentence. */
const wordHeld = (id, said, wants) => !!said && WORD[id].pos !== 'p' && (judgeWords(said, wants).get(id) || 'miss') !== 'miss';
/* Which of a word's sentences to use: the one with the most words that are due, and the fewest you have never met */
function bestExample(state, w, now = Date.now()) {
  const exs = getWordExamples(w), openTo = chatsOpen(state); if (exs.length < 2) return -1;
  let best = 0, top = -Infinity;
  exs.forEach((ex, i) => {
    let s = Math.random() * .8 - (i ? 0 : .5); // the first one is the one you met the word in
    for (const id of wordsIn(ex.de)) { if (id === w.id) continue; const ws = state.w?.[id]; s += !ws ? ex.unit ? 0 : -2 : ws[1] <= now ? 1.5 : .1; } // unit: a sentence of the chats, see chatExamples()
    if (ex.unit > openTo) s -= 9; // a chat you have not reached
    if (s > top) { top = s; best = i; }
  });
  return best;
}

/* ---------- 4. The day ---------- */
const GOALS = [15, 30, 50, 100];
/* goal: cards a day. due: what is waiting. strands: this week's minutes by kind (js/fluency.js).
   review + fresh + talk = goal. speak: lines to say. read: German words to read. */
function runPlan(goal, due, strands = null) {
  const [r, f] = due > goal * 3 ? [.65, .2] : due > goal * 1.3 ? [.5, .32] : [.42, .42], review = Math.min(Math.round(goal * r), due), spare = Math.round(goal * r) - review;
  const fresh = Math.min(goal - review, Math.round(goal * f + spare * .6)), t = strands || {}, all = (t.l || 0) + (t.i || 0) + (t.o || 0) + (t.f || 0);
  const lift = part => all >= 15 && part / all < .2 ? 1.5 : 1; // less than a fifth of the week so far: more of it today
  return { review, fresh, talk: goal - review - fresh, speak: Math.round(hold(goal * .26, 4, 24) * lift((t.o || 0) + (t.f || 0))), read: Math.round(goal * 8 * lift(t.i || 0)) };
}
/* New words a day: the goal sets the size, how much you remember sets the pace. */
function newWordPace(state, due = 0, goal = state.set?.goal || 30) {
  const r = String(state.rw || ''), n = [...r].filter(x => x === '1').length, rate = (n + 8.7) / (r.length + 10);
  const share = rate >= .91 ? .32 : rate >= .86 ? .28 : rate >= .8 ? .23 : rate >= .72 ? .15 : .08;
  return Math.round(hold(goal * share * (due > goal * 2.2 ? .35 : due > goal * 1.3 ? .65 : 1), due > goal * 2.2 ? 1 : 3, 40));
}

/* ---------- 2 and 3. What comes next ----------
   Returns { t: 's', key } a sentence, { t: 'w', w, exIdx } a word, { t: 'p', id, clue } a pattern, or { t: 'tag', tag } your weak spot (weak: false leaves that out). */
function courseNext(state, { stage = 'mix', now = Date.now(), recent = [], newLeft = 0, room = 99, roll = Math.random, moreNew = false, weak: spot = true } = {}) {
  const had = k => recent.some(r => r === k || r.startsWith(k + ':')), hadWord = id => recent.includes('w:' + id), pick = l => l[Math.floor(roll() * l.length)];
  const ds = dueSents(state, now).filter(k => !had(k)), dw = []; for (const id in state.w) if (state.w[id][1] <= now && WORD[id] && !hadWord(id)) dw.push(id);
  dw.sort((a, b) => state.w[a][1] - state.w[b][1]);
  const dp = Object.keys(state.p || {}).filter(id => state.p[id].c && (state.p[id].due || 0) <= now && PAT[id] && !had(id)), word = id => ({ t: 'w', w: WORD[id], exIdx: (state.w[id]?.[0] ?? 0) >= 1 && roll() < .8 ? bestExample(state, WORD[id], now) : -1 }); // from the second meeting on the sentence changes, or you learn the sentence and not the word
  const sentChance = stage === 'review' ? ds.length / Math.max(1, ds.length + dw.length + dp.length) : stage === 'talk' ? openBend(state) ? 0 : dueShare(ds.length) : stage === 'mix' ? .25 : 0;
  if (ds.length && roll() < sentChance) return { t: 's', key: pick(ds.slice(0, 5)) };
  if (stage === 'talk' || roll() < (stage === 'mix' ? .35 : moreNew ? .3 : 0)) { const key = nextTalk(state, had, now, room); if (key) return { t: 's', key }; }
  const f = frontierInfo(state).id;
  if (f && (state.ans || 0) < 4) return { t: 'p', id: f };
  const weak = spot && stage !== 'review' && weakTag(state);
  if (weak && roll() < weak.share) return { t: 'tag', tag: weak.tag };
  const kind = nextKind({ stage, dueWords: dw.length, duePatterns: dp.length, newLeft, frontier: !!f, roll });
  if (kind === 'due-word') return word(pick(dw.slice(0, 6)));
  if (kind === 'due-pattern') return { t: 'p', id: pick(dp) };
  if (kind === 'pattern' && f) return { t: 'p', id: f, clue: true };
  if (kind === 'ahead') { const w = fadingWord(state, now, hadWord); if (w) return word(w.id); }
  const w = newWords(state, { skip: x => hadWord(x.id) })[0] || fadingWord(state, now, hadWord) || WORDS[0];
  return { t: 'w', w, exIdx: -1 };
}

/* ---------- 5. What to read ---------- */
const NAME_LIKE = /^[A-ZÄÖÜ]/;
/* The share of a text's words you know or can read anyway: little words, names, and words you have met */
function coverage(state, story) {
  let ok = 0, n = 0;
  for (const st of story.sentences) lineWords(st.de).forEach((t, i) => {
    n++; const lc = t.toLowerCase(); if (FUNC_WORDS[lc]) return ok++;
    const hit = lookupIn(t, st.de, i, null), id = hit?.word?.id;
    if (id ? strengthOf(state.w?.[id]) > 0 || LEVEL_IDX[WORD[id].level] < (LEVEL_IDX[state.wordFloor] || 0) : !hit && i > 0 && NAME_LIKE.test(t) || !!story.cast?.[t]) ok++;
  });
  return n ? ok / n : 0;
}
const storyWords = story => story.sentences.reduce((n, st) => n + lineWords(st.de).length, 0);
/* The unread story you know the most words of. Easier levels first when it is close. With nothing unread left: the one read longest ago, because a second reading is quicker and fixes what the first one left. */
const REREAD_DAYS = 12;
function nextStory(state, not = [], now = Date.now()) {
  const floor = LEVEL_IDX[state.wordFloor] || 0, l = STORIES.filter(s => !not.includes(s.id)), open = l.filter(s => !state.stories?.[s.id]?.done), here = open.filter(s => LEVEL_IDX[s.level] >= floor);
  const best = (here.length ? here : open).map(s => ({ s, v: coverage(state, s) - LEVEL_IDX[s.level] * .12 })).sort((a, b) => b.v - a.v)[0]; if (best) return best.s;
  const at = s => state.stories[s.id].at || 0; return l.filter(s => now - at(s) > REREAD_DAYS * DAY_MS).sort((a, b) => at(a) - at(b))[0] || null;
}
/* Words for a story made for you: some that are due, some you met this week, a few that come next */
function storyOrder(state, now = Date.now()) {
  const known = Object.entries(state.w || {}).filter(([id, ws]) => WORD[id] && WORD[id].pos !== 'p' && strengthOf(ws) > 0), l = known.sort((a, b) => a[1][1] - b[1][1]).map(([id]) => id);
  return { due: l.slice(0, 14).map(id => WORD[id]), fresh: newWords(state, { n: 12, skip: w => w.pos === 'p' || w.casual }).slice(0, 4), level: LEVEL_ORDER[Math.max(LEVEL_IDX[state.wordFloor] || 0, maxUnlockedLevelIdx(state))] };
}

/* ---------- A story written for you ----------
   The AI gets a level and a few German words, nothing else. What comes back is checked here before it is shown or kept. */
const isStory = s => !!s && typeof s.id === 'string' && typeof s.title === 'string' && LEVEL_IDX[s.level] !== undefined && Array.isArray(s.sentences) && s.sentences.length > 3 && s.sentences.every(x => x.de && x.en && s.cast?.[x.by]) && Array.isArray(s.quiz) && s.quiz.length > 0 && s.quiz.every(q => q.q && q.opts?.includes(q.a)) && !!s.vocab && Array.isArray(s.patterns);
function storyFromAI(out, level, now = Date.now()) {
  const by = 'Erzähler', vocab = {};
  for (const g of out?.words || []) if (g.de && g.en) vocab[g.de] = [g.base || g.de, ({ der: 'r', die: 'e', das: 's' })[(g.base || '').split(' ')[0]] || '', g.en];
  const s = { id: 'ai-' + now.toString(36), title: out?.title || '', level, topic: 'Written for you', minutes: Math.max(2, Math.round((out?.lines?.length || 0) / 5)), patterns: [], summary: out?.summary || '', cast: { [by]: ['f', 'Narrator'] }, sentences: (out?.lines || []).map(l => ({ by, de: l.de, en: l.en })), vocab, quiz: (out?.quiz || []).map(q => ({ q: q.q, a: q.right, opts: shuffle(uniq([q.right, ...q.wrong])), why: q.why })), ai: true };
  return isStory(s) && s.title ? s : null;
}
/* What you looked up while reading comes up next, the most useful first. A word you had met is due now, a new one is on its way in. */
const LOOKED_UP_MAX = 8;
function learnTapped(state, ids, now = Date.now()) {
  const l = [...ids].filter(id => WORD[id] && LEVEL_IDX[WORD[id].level] >= (LEVEL_IDX[state.wordFloor] || 0)).sort((a, b) => COURSE_AT.get(a) - COURSE_AT.get(b)).slice(0, LOOKED_UP_MAX);
  for (const id of l) state.w[id] = state.w[id] ? Object.assign([...state.w[id]], { 1: Math.min(state.w[id][1], now) }) : [0, now, now, 0, 0, 0];
  return l;
}
/* Everything reading a text does for the words in it. Returns how many were refreshed. */
function readStory(state, story, tapped = new Set(), now = Date.now()) {
  let n = 0; for (const st of story.sentences) n += creditSentence(state, st.de, CREDIT.read, { now, missed: tapped }).length;
  return { refreshed: n, coming: learnTapped(state, tapped, now) };
}
