/* What a phone shows instead of filters and long lists: first one screen of pictures, and behind each picture a short list.
   Loaded before app.js, which hands phoneScreens() the save, the pictures and the drills it needs. js/pager.js turns the pages. */

/* Where you are in each view: '' is its first screen, 'A1/12' is two steps in. The phone's own back button takes one step back:
   every step is an entry in the browser's history that knows how deep it is, and whether the entry before it is the step above (up). */
const HUB = { patterns: '', read: '', words: '', casual: '', tables: '' }, hubPages = {};
const hubAt = v => HUB[v] ? HUB[v].split('/') : [];
const hubList = v => [...pane(v).querySelectorAll('.box')].find(b => b.clientHeight > 0);
const hubDepth = (n, more = {}) => history.replaceState({ ...history.state, deep: n, ...more }, '');
function hubDraw(v, at = 0) { HOST.draw(v); const b = hubList(v); if (b) { Pager.first(b); if (at) Pager.to(b, at); } }
function hubGo(v, step) {
  const b = hubList(v); if (b) hubPages[v + HUB[v]] = Pager.at(b);
  HUB[v] = [...hubAt(v), step].join('/'); history.pushState({ deep: hubAt(v).length, up: 1 }, '', '#' + v); hubDraw(v);
}
function hubCut(v, n) { if (hubAt(v).length <= n) return; HUB[v] = hubAt(v).slice(0, n).join('/'); hubDepth(n); hubDraw(v, hubPages[v + HUB[v]]); }
const hubBack = v => history.state?.up ? history.back() : hubCut(v, hubAt(v).length - 1);
addEventListener('popstate', () => { const v = HOST.view; if (app.matches && v in HUB && location.hash === '#' + v && !history.state?.reading) hubCut(v, history.state?.deep || 0); });
HOST.home = v => { for (const f of pane(v).querySelectorAll('.search-in')) if (f.value) { f.value = ''; f.dispatchEvent(new Event('input')); } if (v in HUB) { hubCut(v, 0); if (history.state?.up) hubDepth(0, { up: 0 }); } };

/* The line above a list: back, what it is, and one thing to do with it */
const MORE_TOOLS = '<button type="button" class="pill only-phone tools-more" aria-expanded="false" aria-label="More tools"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></g></svg></button>';
const BACK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function hubTop(v, title = '', act = '', does = null) {
  const el = document.getElementById('hub-' + v); pane(v).classList.toggle('deep', !!title); el.hidden = !title;
  el.innerHTML = title ? `<button type="button" class="hub-back" aria-label="Back">${BACK_ICON}</button><h2>${title}</h2>${act ? `<button type="button" class="btn hub-act">${act}</button>` : ''}` : '';
  if (title) el.querySelector('.hub-back').onclick = () => hubBack(v); if (title && act) el.querySelector('.hub-act').onclick = does;
}
/* A tile: a landscape, the name on it, and either a small text or how far you are (a number from 0 to 1, drawn as a line) */
const tile = (attr, name, note = '', art = '') => `<button type="button" class="pic" ${attr}><span class="pic-art" style='background-image:${art}'></span><span class="pic-name"${typeof note === 'number' ? ` style="--p:${Math.round(100 * note)}%"` : ''}><b>${name}</b>${note && typeof note !== 'number' ? `<small>${note}</small>` : ''}</span></button>`;

function phoneScreens({ state: S, $, now: NOW, shot, pictureNo, worldPrint, worldFill, known, wrow, pastChats, practise, playModes, setMode, openSheet, showTable, pause }) {
const land = (i, share = 1) => { const seed = pictureNo(i); return shot(seed, Math.round(7 + 13 * share), stripBox(seed, 400, 200)); };
const drillThis = focus => () => practise(focus);
const hubFill = (id, html, tiles) => { $(id).classList.toggle('hub', tiles); $(id).innerHTML = html; };

/* ---------- Patterns: ten worlds, then the patterns of one ---------- */
function patternHub(card) {
  const [id] = hubAt('patterns'), w = WORLDS.find(x => x[0] === id), q = fold($('pat-find').value || ''), of = x => PATTERNS.filter(p => p.world === x);
  hubTop('patterns', w && w[1], 'Drill', w && drillThis('w:' + id));
  if (w || q) return hubFill('pat-list', `<div class="quilt">${(w ? of(id) : PATTERNS.filter(p => fold(p.title + ' ' + p.teaser + ' ' + p.rule).includes(q)).slice(0, 60)).map(card).join('') || '<p class="lead">Nothing found.</p>'}</div>`, false);
  hubFill('pat-list', WORLDS.map(([x, name]) => tile(`data-world="${x}"`, name, of(x).filter(p => S().p[p.id]?.c).length / of(x).length, shot(worldPrint(x), Math.max(7, worldFill(x)), stripBox(worldPrint(x), 400, 200)))).join(''), true);
}

/* ---------- Words: levels, then themes, then words ---------- */
const WORD_PILES = { due: ['Due', 'due-words', w => S().w[w.id] && S().w[w.id][1] <= NOW()], saved: ['Saved', 'saved', w => S().saved.w.includes(w.id)] };
function wordHub() {
  const [lv, th] = hubAt('words'), box = 'word-list', raw = $('find').value.trim(), q = fold(raw), pile = WORD_PILES[lv], t = THEMES[th], rows = l => `<div class="wl">${l.map(wrow).join('')}</div>`;
  if (t) { hubTop('words', esc(t.name), 'Drill', drillThis('t:' + th)); return hubFill(box, rows(t.words), false); }
  if (pile) { const l = WORDS.filter(pile[2]); hubTop('words', pile[0], l.length ? 'Drill' : '', drillThis(pile[1])); return hubFill(box, l.length ? rows(l.slice(0, 200)) : '<p class="lead">Nothing here right now.</p>', false); }
  if (lv) { hubTop('words', lv); return hubFill(box, `<div class="ths">${THEMES.map((x, i) => x.level === lv ? `<button type="button" class="th" data-theme="${i}" style="--p:${Math.round(100 * x.words.filter(known).length / x.words.length)}%"><b>${esc(x.name)}</b></button>` : '').join('')}</div>`, false); }
  hubTop('words');
  if (q) { const l = WORDS.filter(w => fold(w.de).includes(q) || fold(w.pl || '').includes(q) || w.en.toLowerCase().includes(raw.toLowerCase())); return hubFill(box, l.length ? rows(l.sort((a, b) => a.de.length - b.de.length).slice(0, 60)) : '<p class="lead">Nothing found.</p>', false); }
  const n = k => WORDS.filter(WORD_PILES[k][2]).length;
  hubFill(box, LEVEL_ORDER.map((l, i) => { const all = WORDS.filter(w => w.level === l), k = all.filter(known).length; return tile(`data-open="${l}"`, l, k / all.length, land(i, k / all.length)); }).join('') + tile('data-open="due"', 'Due', String(n('due') || ''), land(5)) + tile('data-open="saved"', 'Saved', String(n('saved') || ''), land(6)) + tile('data-genders', 'der die das', '', land(7)), true);
}

/* ---------- Read: levels, then stories. Grimm, Kafka and your own chats have a tile of their own ---------- */
function readHub(cards) {
  const [lv] = hubAt('read'), chats = pastChats(), done = l => l.filter(s => S().stories[s.id]?.done).length, read = l => l.filter(b => bookShare(S(), b.id) === 1).length;
  hubTop('read', lv); if (lv) return hubFill('story-grid', cards(lv), false);
  hubFill('story-grid', (chats.length ? tile('data-past', 'Your chats', String(chats.length), land(5)) : '') + LEVEL_ORDER.map((l, i) => { const all = STORIES.filter(s => s.level === l); return tile(`data-open="${l}"`, l, done(all) / all.length, land(i, done(all) / all.length)); }).join('')
    + ['Grimm', 'Kafka'].map((who, i) => { const all = BOOKS.filter(b => b.who === who); return tile(`data-open="${who}"`, who, read(all) / all.length, land(6 + i, read(all) / all.length)); }).join(''), true);
}

/* ---------- Casual: chats and phrases, then one list, then one chat or one theme ---------- */
function casualHub(ui) { // ui comes from drawCasual()
  const [a = '', b = ''] = hubAt('casual'), [kind, id] = a.split(':'), group = kind === 'g' && CASUAL_GROUPS.find(g => g[0] === id), box = 'casual-hub', chat = b && kind === 'k' && CHATS.find(c => c.id === b), t = b && group && THEMES[b];
  setSeg($('v-casual'), chat ? 'chats' : 'hub'); if (chat) { casualView.chat = b; hubTop('casual', esc(chat.name)); return; }
  if (t) { hubTop('casual', esc(t.name), 'Drill', drillThis('t:' + b)); hubFill(box, `<div class="wl">${t.words.map(wrow).join('')}</div>`, false); }
  else if (group) { hubTop('casual', group[1], 'Drill', drillThis('cg:' + id)); hubFill(box, `<div class="ths">${group[2].map(name => { const i = THEMES.findIndex(x => x.name === name), x = THEMES[i]; return `<button type="button" class="th" data-step="${i}" style="--p:${Math.round(100 * x.words.filter(known).length / x.words.length)}%"><b>${esc(name)}</b></button>`; }).join('')}</div>`, false); }
  else if (a) { hubTop('casual', CHAT_KINDS.find(k => k[0] === id)[1]); hubFill(box, `<div class="ths">${CHATS.filter(c => kindOf(c) === id).map(c => `<button type="button" class="th" data-step="${c.id}"><b>${esc(c.name)}</b></button>`).join('')}</div>`, false); }
  else { hubTop('casual'); hubFill(box, [...CHAT_KINDS.map(([k, name]) => ['k:' + k, name]), ...CASUAL_GROUPS.map(([k, name]) => ['g:' + k, name])].map(([step, name], i) => tile(`data-step="${step}"`, name, '', land(i + 2))).join(''), true); }
  $(box).onclick = e => { const step = e.target.closest('[data-step]'), w = e.target.closest('[data-w],[data-wsay]'); if (step) hubGo('casual', step.dataset.step); else if (w) ui.speak(sayOf(WORD[w.dataset.w || w.dataset.wsay]), true); };
}

/* ---------- Tables: their names, then one table ---------- */
function tableHub() {
  const [id] = hubAt('tables'), a = id && $('table-tabs').querySelector(`[href="#${id}"]`);
  hubTop('tables', a && esc(a.textContent)); pane('tables').classList.toggle('pick', !a); if (a) return showTable(id);
  $('table-tabs').querySelectorAll('a').forEach((x, i) => x.style.setProperty('--art', land(i)));
}

/* ---------- Play: everything besides Start is one sheet ---------- */
function openModes() {
  const more = [...$('card').querySelectorAll('.start .alts button')], l = playModes().filter(([id, , , empty]) => !empty && !(id === 'daily' && $('card').querySelector('.start'))), saved = S().saved.p.length + S().saved.w.length;
  openSheet(`<h2 id="s-title">Practise</h2><div class="hub">${l.map(([id, name, n], i) => tile(`data-mode="${id}"`, name, n, land(i))).join('')}${saved ? tile('data-saved', 'Saved', String(saved), land(l.length)) : ''}</div>${more.length ? `<div class="alt-list">${more.map((b, i) => `<button type="button" class="plain" data-alt="${i}">${esc(b.textContent)}</button>`).join('')}</div>` : ''}`, 0);
  $('sheet-in').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; $('sheet').close();
    if (b.dataset.mode) setMode(b.dataset.mode); else if ('saved' in b.dataset) practise('saved'); else more[b.dataset.alt]?.click();
  };
}
/* The verdict says what is right, what it means and one reason. The rest waits behind More. */
function foldBack(back) {
  const l = [...back.querySelectorAll('.back-in>*:not(.tag,.sol,.told)')], keep = new Set([l.find(x => x.matches('.fix')) || l.find(x => x.matches('.note')), l.find(x => x.matches('.lit-row,.why'))]), rest = l.filter(x => !keep.has(x));
  for (const x of rest) x.classList.add('later');
  if (!rest.length && !back.querySelector('.mine-too')) return;
  back.querySelector('.back-btns .go').insertAdjacentHTML('beforebegin', '<button class="plain back-more" type="button">More</button>');
  back.querySelector('.back-more').onclick = e => { e.stopPropagation(); pause(); back.classList.add('open'); };
}
return { patternHub, wordHub, readHub, casualHub, tableHub, openModes, foldBack };
}
/* The three dots of a story or a book show the tools you need less often */
document.addEventListener('click', e => { const b = e.target.closest?.('.tools-more'); if (b) b.setAttribute('aria-expanded', b.closest('.reader,.daily-story').classList.toggle('tools-open')); });
