// The app in a real browser: node test/page.mjs, or only the jobs with a word in their name: node test/page.mjs city   (needs Chrome or Edge; CHROME=path to use another one)
// Starts its own web server and a hidden browser with an empty profile. The jobs run at the same time:
//   the whole first day of a new learner (phone and desktop), five days in a row, a day that starts on the phone and ends on the desktop
//   (with the real server code, a pretend store and a passphrase), the long run of a learner in the middle, the city on a wide screen and a phone, and a look at every view, story and book.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { cloud, load } from './store.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const files = (req, res) => {
  const file = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!file.startsWith(root) || req.url.startsWith('/api/') || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404, { 'Content-Type': 'application/json' }); return res.end('{"error":"not here"}'); }
  res.writeHead(200, { 'Content-Type': type[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
};
/* The same site with a cloud save behind it */
const saves = await load(), PASS = 'vier süße Äpfel'; process.env.SAVE_PASS = PASS;
const withCloud = async (req, res) => {
  if (!req.url.startsWith('/api/progress')) return files(req, res);
  const parts = []; for await (const p of req) parts.push(p);
  const out = await saves[req.method](new Request('https://x.test' + req.url, { method: req.method, headers: Object.fromEntries(['content-type', 'x-save-pass'].filter(h => req.headers[h]).map(h => [h, req.headers[h]])), body: parts.length ? Buffer.concat(parts) : undefined }));
  res.writeHead(out.status, { 'Content-Type': 'application/json' }); res.end(await out.text());
};
const servers = [files, withCloud].map(f => http.createServer(f)); await Promise.all(servers.map(s => new Promise(ok => s.listen(0, '127.0.0.1', ok))));
const [site, cloudSite] = servers.map(s => `http://127.0.0.1:${s.address().port}/`);

const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
if (!chrome) { console.log('No Chrome or Edge found. Set CHROME to its path.'); process.exit(2); }
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'gsr-page-'));
const browser = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--mute-audio', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const address = await new Promise((ok, no) => { let text = ''; browser.stderr.on('data', d => { text += d; const m = /ws:\/\/\S+/.exec(text); if (m) ok(m[0]); }); setTimeout(() => no(new Error('the browser did not start')), 20000); });

const ws = new WebSocket(address); await new Promise(ok => { ws.onopen = ok; });
let id = 0; const waiting = new Map(), heard = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const { ok, no } = waiting.get(m.id); waiting.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } else heard.get(m.sessionId)?.(m); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { waiting.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });

/* A page of its own, with its own empty storage */
const CLOCK = `{ const D = Date, by = () => (+localStorage.getItem('test-days') || 0) * 864e5; window.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(D.now() + by()); } static now() { return D.now() + by(); } }; }`; // test-days in the storage of the page moves its clock
async function open([width, height], before = '', at = site) {
  const { browserContextId } = await send('Target.createBrowserContext'), { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const problems = [], to = (m, p) => send(m, p, sessionId); let loaded;
  heard.set(sessionId, m => {
    if (m.method === 'Runtime.exceptionThrown') problems.push('error: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n').slice(0, 3).join(' '));
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') problems.push('console: ' + m.params.args.map(a => a.value || a.description).join(' '));
    if (m.method === 'Page.loadEventFired') loaded?.();
  });
  await Promise.all([to('Runtime.enable'), to('Page.enable'), to('Network.enable'), to('Network.setBypassServiceWorker', { bypass: true }), to('Network.setBlockedURLs', { urls: process.env.FONTS ? ['*archive.org*'] : ['*fonts.googleapis.com*', '*archive.org*'] }), to('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 }), to('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK })]);
  const visit = async (m, p) => { const ready = new Promise(ok => { loaded = ok; }); await to(m, p); await ready; for (let k = 0; k < 100 && !(await to('Runtime.evaluate', { expression: 'typeof GAME === "object" && document.readyState === "complete"' })).result.value; k++) await new Promise(r => setTimeout(r, 50)); };
  await visit('Page.navigate', { url: at });
  const run = async code => { const r = await to('Runtime.evaluate', { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const bot = () => run(fs.readFileSync(path.join(root, 'test/bot.js'), 'utf8') + '; window.wait = ms => new Promise(r => setTimeout(r, ms)); window.until = async (ok, n = 160) => { for (let k = 0; k < n && !ok(); k++) await wait(25); return !!ok(); }; window.$ = id => document.getElementById(id);'), reload = async () => { await visit('Page.reload'); await bot(); };
  if (before) { await run(before); await visit('Page.reload'); }
  await bot();
  return { run, problems, reload, to, shot: async file => fs.writeFileSync(file, Buffer.from((await to('Page.captureScreenshot', { format: 'png' })).data, 'base64')) };
}
/* Someone who has met the first 600 words and the patterns of A1 and A2, with some of them due */
const middle = `const S = GAME.state, now = Date.now(), day = 864e5; S.set.onboarded = true; S.set.day = 'long'; S.ans = 900; S.mode = 'daily';
  newWords(S, { n: 600 }).forEach((w, i) => { S.w[w.id] = [3, now + (i % 40 - 6) * day, now - 9 * day, 0, 8, 5]; });
  PATTERNS.filter(p => p.level < 'B1').forEach((p, i) => { S.p[p.id] = { n: 9, ok: 8, h: '01111111', c: 1, t: now - 5 * day, box: 2, due: now + (i % 9 - 1) * day }; });
  localStorage.setItem('german-speedrun', JSON.stringify(S));`;
const played = (r, page, want) => [...page.problems, ...r.problems, ...(want.end && !r.finished ? ['the daily run never ended: ' + JSON.stringify(r.kinds)] : []), ...(want.talk && !Object.keys(r.kinds).some(k => k.startsWith('conversation')) ? ['no conversation in the daily run'] : []), ...(want.use ? ['rule ', 'own '].filter(x => !Object.keys(r.kinds).some(k => k.startsWith(x))).map(x => 'no cards of the sort “' + x.trim() + '” in the daily run') : []), ...(want.story && !r.stories.length ? ['no story in the daily run'] : []), ...(want.chat && r.chats !== 1 ? [r.chats + ' chats in the day, there should be one'] : []), ...(r.starts !== 1 ? ['the day began ' + r.starts + ' times'] : [])];

/* The city as a person uses it: look, drag, tap, practise a place, come back, take the test of a lock */
const city = async (size, more) => {
  const p = await open(size, middle.replace("localStorage.setItem('german", more + "localStorage.setItem('german")), r = await p.run(`
    const problems = [], say = (ok, what) => { if (!ok) problems.push(what); }, sheet = $('sheet'), cv = $('city-map'), shut = async () => { sheet.close(); await wait(30); }, text = () => $('sheet-in').textContent, S = () => GAME.state;
    const at = (type, x, y) => { const b = cv.getBoundingClientRect(); cv.dispatchEvent(new PointerEvent(type, { pointerId: 7, clientX: b.left + x, clientY: b.top + y, bubbles: true, isPrimary: true, pointerType: 'touch' })); };
    const spot = c => { const b = cv.getBoundingClientRect(), m = CityMap.cam; return [b.width / 2 + (c.X - m.x) * m.s, b.height / 2 + (c.Y - m.y) * m.s]; }, look = c => { CityMap.cam = { x: c.X, y: c.Y, s: .5 }; };
    location.hash = 'city'; say(await until(() => CityMap.cam && CityMap.cells.some(c => c.sh), 500), 'the map stays empty'); await wait(400); say(document.documentElement.scrollWidth <= innerWidth, 'too wide');
    say(S().city?.up && Object.keys(S().city.up).length > 5, 'nothing is built for a learner in the middle: ' + JSON.stringify(S().city)); say(Math.abs(cv.width / cv.height - cv.clientWidth / cv.clientHeight) < .02, 'the map is stretched');
    const placed = CityMap.cells.filter(c => c.place); say(placed.length === CITY.list.length, 'places on the map: ' + placed.length); say(new Set(placed.map(c => c.place.id)).size === placed.length, 'a place stands twice');
    let away = 0; for (const c of placed) { CityMap.cam = { x: c.X, y: c.Y, s: .34 }; const [x, y] = spot(c), t = c.place, lock = CityMap.look[t.id].shut, title = !lock ? t.de : lock === t.id ? t.de : CITY.areas[lock].name; if (x < 0 || y < 0 || x > cv.clientWidth || y > cv.clientHeight) { away++; if (CityMap.zone[t.area]?.open !== false) problems.push('you cannot get to ' + t.id); continue; } at('pointerdown', x, y); at('pointerup', x, y); await wait(5); if (!sheet.open || $('s-title').textContent !== title) problems.push('a tap on ' + t.id + ' opens ' + (sheet.open ? $('s-title').textContent : 'nothing')); if (/undefined|NaN|null|\\[object/.test(text())) problems.push('broken text: ' + t.id); if (!!$('pl-go') !== (!lock && t.lv.some(l => !cityEmpty(t, l)))) problems.push('the button to practise is wrong: ' + t.id); if ($('sheet-in').scrollWidth > $('sheet-in').clientWidth + 1) problems.push('sheet too wide: ' + t.id); await shut(); } say(away < 14, away + ' places are out of reach');
    for (const a of Object.values(CITY.areas).filter(a => a.need.length)) { CityMap.openLock(a.id); if ($('s-title').textContent !== a.name || $('sheet-in').querySelectorAll('.lk li').length !== a.need.length || /undefined|NaN/.test(text())) problems.push('the lock of ' + a.id); await shut(); }
    const cafe = placed.find(c => c.place.id === 'cafe'); look(cafe); let [x, y] = spot(cafe); const was = CityMap.cam.x; at('pointerdown', x, y); for (let k = 0; k < 12; k++) { x -= 6; at('pointermove', x, y); } await wait(90); at('pointerup', x, y); await wait(60); say(!sheet.open, 'dragging opens a place'); say(CityMap.cam.x > was + 40, 'dragging does not move the map');
    look(cafe); [x, y] = spot(cafe); at('pointerdown', x, y); at('pointermove', x + 3, y + 2); at('pointerup', x + 3, y + 2); await wait(20); say(sheet.open, 'a shaky finger does not open a place'); sheet.close(); CityMap.openPlace('meet'); await wait(40); const lv = $('sheet-in').querySelector('[data-lv].on'); lv.click(); say(!lv.classList.contains('on'), 'a sheet opened right after another does not react'); await shut();
    { const back = placed.find(c => c.place.id === 'meet'), front = placed.filter(c => c.Y > back.Y + 60 && c.Y < back.Y + 700).sort((a, b) => Math.abs(a.X - back.X) - Math.abs(b.X - back.X))[0], hit = front.hit; look(back); front.hit = [0, 0, 14, 14, 40]; say(CityMap.under(...spot(back))?.id === front.place.id, 'a building in front does not cover the one behind it'); front.hit = hit; say(CityMap.under(...spot(back))?.id === 'meet', 'the market square cannot be tapped'); }
    $('v-city').style.maxHeight = '320px'; say(await until(() => Math.abs(cv.width / cv.height - cv.clientWidth / cv.clientHeight) < .02 && cv.clientHeight <= 320), 'a new size of the window leaves the map stretched'); $('v-city').style.maxHeight = ''; await wait(120);
    location.hash = 'city?night,winter'; say(await until(() => CityMap.cells.filter(c => c.sh && Math.abs(c.X - CityMap.cam.x) < 300 && Math.abs(c.Y - CityMap.cam.y) < 200).every(c => c.sh.what.includes('|nightwinter'))), 'night does not come while the map is open'); location.hash = 'city'; await wait(100);
    document.querySelector('[data-do="list"]').click(); await wait(20); say(document.querySelectorAll('#city-list [data-id]').length === CITY.list.length, 'the list has ' + document.querySelectorAll('#city-list [data-id]').length + ' places'); say(!/undefined|NaN/.test($('city-list').textContent), 'broken text in the list'); say(document.documentElement.scrollWidth <= innerWidth, 'the list is too wide');
    document.querySelector('[data-only="B2"]').click(); const b2 = document.querySelectorAll('#city-list [data-id]').length; say(b2 > 0 && b2 < CITY.list.length, 'one level shows ' + b2); document.querySelector('[data-only="B2"]').click();
    document.querySelector('#city-list [data-id="cafe"]').click(); await wait(20); say(sheet.open, 'the list does not open a place'); if (CityMap.look.cafe) { $('pl-go').click(); } await wait(60);
    say(location.hash === '#play' && S().focus.startsWith('c:cafe:'), 'Practise leads to ' + location.hash + ' ' + S().focus); const f = cityFocus(S().focus), own = new Set([...f.words.map(w => w.id), ...f.pats.map(p => p.id)]); let other = 0;
    const again = GAME.card, played = await bot(14, .9); problems.push(...played.problems); say(played.panels.some(x => x.startsWith('Das Café')), 'no panel after twelve cards: ' + played.panels.join(' | '));
    for (let k = 0; k < 6; k++) { const c = GAME.card?.card; if (c?.src && !own.has(c.src.id)) other++; GAME.card?.next && (GAME.card.done || (await bot(1, 1))); } say(!other, other + ' cards from somewhere else');
    say(!$('unfocus').hidden && /city/i.test($('unfocus').textContent), 'no way back'); $('unfocus').click(); await wait(80); say(location.hash === '#city' && !S().focus, 'the way back leads to ' + location.hash + ' ' + S().focus);
    const club = CITY.by.club; for (const n of club.need) { const [id, l] = n.split(':'), t = CITY.by[id]; if (cityEmpty(t, l)) t.has[l] = { words: CITY.by.cafe.has.A2.words, pats: [] }; for (const w of t.has[l].words) delete S().w[w.id]; }
    if (!$('city-list').hidden) document.querySelector('[data-do="list"]').click(); S().city.up.kiosk = 10; CityMap.openLock('club'); say(!$('lk-test').disabled, 'no test for the lock'); $('lk-test').click(); await wait(60); say(S().focus === 'lock:club', 'the test does not start: ' + S().focus);
    const exam = await bot(20, 1); problems.push(...exam.problems); say(exam.panels.some(x => x.startsWith('It is open')), 'twelve right answers do not open the lock: ' + exam.panels.join(' | ')); say(S().city.open.club === 1 && location.hash === '#city' && !S().focus, 'after the test: ' + location.hash + ' ' + JSON.stringify(S().city.open)); say(!CityMap.look.club.shut, 'the club is still shut on the map');
    return { problems };`);
  return [null, [...p.problems, ...r.problems]];
};

/* What lives and moves in it: people you can tap, small talk, the ways to the zones, things that grow, and the button that stops it all */
const alive = async size => {
  const p = await open(size, middle), r = await p.run(`
    const problems = [], say = (ok, what) => { if (!ok) problems.push(what); }, sheet = $('sheet'), cv = $('city-map'), S = () => GAME.state, L = CityLife, nav = id => document.querySelector('#city-nav [data-ride="' + id + '"]');
    const tap = (x, y) => { const b = cv.getBoundingClientRect(); for (const type of ['pointerdown', 'pointerup']) cv.dispatchEvent(new PointerEvent(type, { pointerId: 7, clientX: b.left + x, clientY: b.top + y, bubbles: true, isPrimary: true, pointerType: 'touch' })); }, screen = (X, Y) => { const m = CityMap.cam; return [cv.clientWidth / 2 + (X - m.x) * m.s, cv.clientHeight / 2 + (Y - m.y) * m.s]; };
    S().city = { ...S().city, seen: {} }; await wait(700); say(!L.growing && !Object.keys(S().city.seen).length, 'the city counts as visited before anybody was there'); // a phone prepares the pages next door
    location.hash = 'city?day,summer,29,s2'; say(await until(() => CityMap.cam && L.shown.length > 3), 'nobody is in the city'); CityMap.cam = { x: 60, y: 330, s: .8 }; await wait(900); // the streets fill anew when you jump somewhere
    const inside = a => { const [x, y] = screen(a.X, a.Y - 24); return x > 20 && x < cv.clientWidth - 20 && y > 20 && y < cv.clientHeight - 20; }, walkers = () => L.street.filter(a => a.kind === 'walk'); say(await until(() => L.shown.filter(a => !a.beast && inside(a)).length > 3, 4000), 'the old town is empty: ' + JSON.stringify([L.shown.length, L.shown.filter(inside).length, L.street.length, CityMap.cam, cv.clientWidth, cv.clientHeight, CityMap.cells.filter(c => c.folk).length, sheet.open, L.growing]));
    const there = walkers().map(a => [a, a.x, a.y]); say(await until(() => there.some(([a, x, y]) => walkers().includes(a) && Math.hypot(a.x - x, a.y - y) > .4), 4000), 'nobody walks: ' + there.length);
    let hits = 0; for (const a of L.shown.filter(a => !a.beast && !a.calls && !a.act && inside(a)).slice(0, 8)) { if (!L.shown.includes(a) || !inside(a)) continue; /* gone meanwhile */ const [x, y] = screen(a.X, a.Y - 24), who = L.who(x, y); if (!who) problems.push('nobody is where somebody stands'); if (!who || who.calls) continue; tap(x, y); await wait(20); if (sheet.open) { problems.push('a tap on somebody opens ' + $('s-title').textContent); sheet.close(); } if (who?.act) hits++; await wait(20); } say(hits > 0, 'nobody reacts to a tap');
    const [a] = L.shown.filter(a => !a.beast && !a.calls); L.hush(); L.say(a, 'Guten Morgen! = good morning!', 5); const b = document.querySelector('.say'); say(b, 'no bubble'); if (b) { b.click(); say(b.classList.contains('open') && /good morning/.test(b.textContent) && b.querySelector('[lang=de]').textContent === 'Guten Morgen!', 'the bubble does not show its words: ' + b.outerHTML); say(!sheet.open, 'a bubble opens a sheet'); } L.hush(); say(!document.querySelector('.say'), 'bubbles stay');
    { const m = { ...CityMap.cam }, two = [a, { ...a, x: a.x + .6 }]; for (const y of [120, 60, 30]) { CityMap.cam = { x: a.X, y: a.Y + (cv.clientHeight / 2 - y) / .8, s: .8 }; two.forEach(b => L.say(b, 'Bis morgen! = until tomorrow!', 9)); await until(() => [...document.querySelectorAll('.say')].every(e => e.style.transform)); await wait(60); const l = [...document.querySelectorAll('.say')].map(e => e.getBoundingClientRect()); if (l.length > 1 && l[0].left < l[1].right && l[1].left < l[0].right && l[0].top < l[1].bottom - 1 && l[1].top < l[0].bottom - 1) problems.push('two bubbles lie on top of each other at ' + y); L.hush(); } CityMap.cam = m; }
    const sheep = CityMap.cells.find(c => c.what === 'sheep'); say(sheep, 'no sheep'); if (sheep) { CityMap.cam = { x: sheep.X, y: sheep.Y, s: .8 }; await wait(60); tap(...screen(sheep.X, sheep.Y - 12)); say(sheep.act, 'the sheep does not react'); say(!sheet.open, 'the sheep opens a sheet'); }
    { const was = L.step, end = performance.now() + 900; let steps = 0, frames = 0; L.step = (...x) => { steps++; was(...x); }; for (let k = 0; k < 4; k++) { L.say(a, 'Hallo! = hello!', 1); await wait(30); } steps = 0; while (performance.now() < end) { await new Promise(requestAnimationFrame); frames++; } L.step = was; L.hush(); say(steps && steps < frames + 4, 'the city is painted ' + steps + ' times in ' + frames + ' frames'); }
    /* nobody appears or disappears in front of you: from one frame to the next nobody inside the picture may become much more or less visible (doorways and the gate house of the bridge fade). What counts is what was really painted */
    { const { streets, place } = L, G = CityGL, { put, quad, fade } = G, was = new Map(), looks = new Set(); let now = new Map(), hits = 0, how = 0, seen = 0, k = 1, n = 0, last = 0; const bad = new Set(), inside = a => { const [x, y] = screen((a.x - a.y) * 26, (a.x + a.y) * 13); return x > 40 && y > 40 && x < cv.clientWidth - 40 && y < cv.clientHeight; };
      G.put = (...x) => { hits++; return put(...x); }; G.quad = (...x) => { hits++; return quad(...x); }; G.fade = (...x) => { how = Math.max(how, x[0]); return fade(...x); }; const note = (a, o) => { if (inside(a)) now.set(a, o); else now.set(a, null); };
      const end = () => { const at = performance.now(), slow = at - last > 90; last = at; if (n++ > 1 && !slow) for (const [a, o] of now) { const b = was.get(a); if (o === null || b === null) continue; seen++; if (Math.abs(o - (b ?? 0)) > .45) bad.add([o > (b ?? 0) ? 'appears:' : 'goes:', a.kind || a.o?.beast || 'somebody', a.road?.w.id || a.home?.id || a.home?.place?.id || '', 'at', a.x.toFixed(1), a.y.toFixed(1), 'size', k, b, '->', o, 'frame', n, looks.has(a) ? '' : 'new'].join(' ')); } was.clear(); looks.clear(); for (const a of L.street) looks.add(a); for (const [a, o] of now) was.set(a, o); now = new Map(); };
      L.streets = (...x) => { end(); const l = streets(...x); for (const a of L.street) if (inside(a)) now.set(a, 0); for (const c of CityMap.cells) for (const a of c.place && c.folk || []) note(a, a.gone ? 0 : (a.fade ?? 1) * (a.late ?? 1)); for (const m of l) if (m.a) { const draw = m.draw; m.draw = (...y) => { hits = how = 0; draw(...y); note(m.a, hits ? how : 0); }; } return l; };
      for (const s of [.8, .4, .17, .6]) { k = s; CityMap.cam = { x: 60, y: 330, s }; was.clear(); now.clear(); n = 0; await until(() => n > 150, 500); if (n < 40) problems.push('the city stands still at ' + s + ': ' + n + ' frames'); } L.streets = streets; G.put = put; G.quad = quad; G.fade = fade;
      say(!bad.size && seen > 2000, bad.size + ' appear or disappear in front of you (' + seen + ' looks): ' + [...bad].slice(0, 4).join('; ')); say(L.shown.length > 20, 'from far away the city is empty: ' + L.shown.length); }
    /* the ways to the zones: a lock, a way and a button in one */
    location.hash = 'city'; await wait(300); const zones = Object.values(CITY.areas).filter(a => a.need.length); say(document.querySelectorAll('#city-nav button').length === zones.length, 'buttons to the zones: ' + document.querySelectorAll('#city-nav button').length);
    for (const z of zones) { const n = CityMap.zone[z.id]; if (n.open) continue; say(nav(z.id).textContent.includes(n.step + ' of ' + n.n), 'the button of ' + z.id + ' says ' + nav(z.id).textContent); nav(z.id).click(); await until(() => L.rideAt(L.rides[z.id])); await wait(1200); const m = L.rideAt(L.rides[z.id]); if (!m) { problems.push('the ride to ' + z.id + ' is not in view'); continue; } tap(...screen(m.X, m.Y - 12)); say(await until(() => sheet.open, 1500) && $('s-title').textContent === z.name, 'a tap on the shut way to ' + z.id + ' opens ' + (sheet.open ? $('s-title').textContent : 'nothing')); if (sheet.open) sheet.close(); await wait(40); }
    S().city.open.island = 1; CityMap.readState(); CityMap.enter(); await wait(200); say(/open/.test(nav('island').textContent), 'the open way says ' + nav('island').textContent); const from = { ...CityMap.cam }; nav('island').click(); const t0 = performance.now(); say(await until(() => !L.trip, 4000), 'the boat never arrives'); const took = performance.now() - t0; say(took < 2600, 'the trip takes ' + Math.round(took) + ' ms'); await wait(60);
    const [X, Y] = CityPlan.px(CityPlan.rides.island.look); say(Math.hypot(CityMap.cam.x - X, CityMap.cam.y - Y) < 500, 'the view does not follow the boat: ' + JSON.stringify(CityMap.cam)); say(/Zurück/.test(nav('island').textContent), 'no way back: ' + nav('island').textContent); nav('island').click(); await until(() => !L.trip, 4000); await wait(60); say(!L.rides.island.out && Math.hypot(CityMap.cam.x - from.x, CityMap.cam.y - from.y) < 900, 'the boat does not bring you back');
    /* what has grown since the last visit rises in front of you */
    location.hash = 'play'; await wait(120); const c = S().city, id = Object.keys(c.up).filter(x => c.up[x] >= 20 && !CityMap.look[x].shut)[0]; say(id, 'nothing has two levels'); c.seen = { ...c.up }; if (id) { c.seen[id] = 10; location.hash = 'city'; await wait(60); say(CityMap.look[id].up === 10, id + ' is grown before you look: ' + CityMap.look[id].up); say(await until(() => L.growing === id, 6000), 'nothing grows'); say(await until(() => CityMap.look[id].up === c.up[id], 6000), id + ' does not grow'); say(S().city.seen[id] === c.up[id], 'it would grow again next time'); }
    /* stop */
    const still = () => document.querySelector('[data-do="still"]'); still().click(); await wait(100); say(S().set.still === true, 'the button does not stop the city'); const rest = L.street.map(a => a.x + a.y).join(); await wait(500); say(rest === L.street.map(a => a.x + a.y).join(), 'somebody still walks'); still().click(); await wait(60); say(S().set.still === false, 'the city does not move again'); say(document.documentElement.scrollWidth <= innerWidth, 'too wide');
    return { problems };`);
  return [null, [...p.problems, ...r.problems]];
};

const beginner = async size => {
  const p = await open(size, `const S = GAME.state; S.set.onboarded = true; localStorage.setItem('german-speedrun', JSON.stringify(S));`), r = await p.run(`
    const problems = [], say = (ok, what) => { if (!ok) problems.push(what); }, bar = () => [...document.querySelectorAll('#mode-bar button')].map(b => b.firstChild.textContent).join(), click = id => document.querySelector('#mode-bar [data-mode="' + id + '"]').click();
    location.hash = 'play'; await until(() => bar()); say(bar() === 'Today,Mix,More', 'the first bar: ' + bar());
    document.querySelector('[data-more-modes]').click(); say(bar() === 'Today,Mix,Sentences,Speak,Due,New,Weak', 'after More: ' + bar()); say(innerWidth < 821 || document.activeElement?.dataset.mode === 'talk', 'More loses the keyboard');
    click('new'); await wait(30); say(GAME.state.mode === 'new', 'New does not start: ' + GAME.state.mode);
    for (const [v, id] of [['blitz', 'blitz-lead'], ['read', 'read-lead'], ['checkup', 'ck-lead']]) { location.hash = v; await wait(150); const t = $(id).textContent; say(t && !/until then|for now|later/i.test(t), v + ' sends a beginner away: ' + t); }
    location.hash = 'blitz'; await wait(100); say([...document.querySelectorAll('#decks [data-d]')].slice(0, 3).map(b => b.dataset.d).join() === 'wrd,art,dec', 'the first races are not the easy ones');
    return { problems };`); await p.reload(); r.problems.push(...(await p.run(`location.hash = 'play'; await wait(100); const bar = () => [...document.querySelectorAll('#mode-bar button')].map(b => b.firstChild.textContent).join(), next = bar(); GAME.state.mode = 'speak'; drawModeBar(); return [next !== 'Today,Mix,More' && 'the next visit starts with ' + next, bar() !== 'Today,Mix,Speak,More' && 'the mode that is on is not in the short bar: ' + bar()].filter(Boolean);`)));
  return [null, [...p.problems, ...r.problems]];
};
/* On a phone nothing scrolls except the thread in Texting. What doesn't fit has pages, and every line is whole on one of them. */
const pages = async size => {
  const p = await open(size, middle), r = await p.run(`
    const problems = [], say = (ok, what) => { if (!ok) problems.push(what); }, seen = e => e.getClientRects().length > 0 && e.clientHeight > 0; let screens = 0, turned = 0;
    const look = async name => {
      await wait(260); screens++; const root = $('sheet').open ? $('sheet') : document.querySelector('.view:not([hidden])');
      for (const e of root.querySelectorAll('*')) { if (!seen(e) || e.id === 'tx-msgs' || e.matches('textarea,select')) continue; const c = getComputedStyle(e);
        if (/auto|scroll/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 2) say(false, name + ' scrolls: ' + (e.id || e.className)); if (/auto|scroll/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 2) say(false, name + ' scrolls sideways: ' + (e.id || e.className)); }
      for (const e of root.querySelectorAll('.pic-art,.deck-art')) if (seen(e)) say(getComputedStyle(e).backgroundImage.startsWith('url'), name + ' has a tile without a picture');
      for (const box of root.querySelectorAll('.box,#sheet-in')) {
        if (!seen(box) || [...box.querySelectorAll('.box')].some(seen)) continue; const l = Pager.pages(box), H = box.clientHeight, top = box.getBoundingClientRect().top + box.clientTop - box.scrollTop;
        say(l.length > 1 || box.scrollHeight <= H + 3, name + ' hides something: ' + box.id + ' ' + box.scrollHeight + ' in ' + H);
        const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), g = document.createRange(); while (w.nextNode()) { if (!w.currentNode.textContent.trim() || !w.currentNode.parentElement.checkVisibility()) continue; g.selectNodeContents(w.currentNode); const air = 4 + parseFloat(getComputedStyle(w.currentNode.parentElement).fontSize) / 5; // a font reports more height than its letters fill
          for (const q of g.getClientRects()) { const a = q.top - top, b = q.bottom - top; if (q.height > 2 && !l.some(([from, to]) => a >= from - air && b <= (to || from + H) + air)) { say(false, name + ' cuts a line in two: ' + w.currentNode.textContent.trim().slice(0, 40)); break; } } }
        if (l.length > 1) { let n = 0; while (Pager.turn(box, 1)) n++; turned += n; say(n === l.length - 1, name + ' does not reach its last page'); while (Pager.turn(box, -1)); }
      }
    };
    const go = async v => { location.hash = v; await wait(120); }, tap = async (sel, name) => { const b = [...document.querySelectorAll(sel)].find(e => e.getClientRects().length); if (!b) return say(false, 'nothing to tap: ' + name); b.click(); await look(name); }, shut = () => { if ($('sheet').open) $('sheet').close(); };
    await go('play'); await look('Play'); await tap('#dy-more', 'More on Play'); shut();
    await go('patterns'); await look('Patterns'); for (const id of WORLDS.map(w => w[0])) { HOST.home('patterns'); await tap('#pat-list [data-world="' + id + '"]', 'the patterns of ' + id); } await tap('#pat-list .pat', 'a pattern'); shut();
    await go('tables'); await look('Tables'); for (const s of ['verb', 'tables']) await tap('#v-tables [data-go="' + s + '"]', 'Tables, ' + s); for (const a of [...document.querySelectorAll('#table-tabs a')].map(a => a.hash)) { HOST.home('tables'); await tap('#table-tabs a[href="' + a + '"]', 'the table ' + a); }
    await go('read'); await look('Read'); for (const x of ['A1', 'C1', 'Kafka']) { HOST.home('read'); await tap('#story-grid [data-open="' + x + '"]', 'the shelf ' + x); } HOST.home('read'); await tap('#story-grid [data-open="B1"]', 'the shelf B1'); await tap('#story-grid [data-story]', 'a story'); await tap('#read-view .sw', 'a word in a story'); await tap('#read-view [data-go="quiz"],#read-view .segs button:last-child', 'the questions of a story'); $('rd-back').click(); await until(() => !$('read-shelf').hidden);
    await go('words'); await look('Words'); for (const x of ['A1', 'C1', 'due', 'saved']) { HOST.home('words'); await tap('#word-list [data-open="' + x + '"]', 'the words ' + x); }
    HOST.home('words'); await tap('#word-list [data-open="A2"]', 'the themes of A2'); await tap('#word-list [data-theme]', 'a theme'); await tap('#word-list [data-w]', 'a word'); shut();
    say(hubAt('words').length === 2, 'a theme is not two steps in'); history.back(); await wait(250); say(HUB.words === 'A2' && HOST.view === 'words', 'Back from a theme leads to ' + HOST.view + ' ' + HUB.words); document.querySelector('#hub-words .hub-back').click(); await wait(250); say(HUB.words === '' && HOST.view === 'words', 'the arrow leads to ' + HOST.view + ' ' + HUB.words);
    await tap('#word-list [data-open="B2"]', 'the themes of B2'); [...document.querySelectorAll('.bnav a,.bnav button')].find(b => b.textContent.trim() === 'Words').click(); await wait(250); say(HUB.words === '', 'tapping Words again does not lead to its first screen');
    await go('casual'); await look('Casual'); await tap('#casual-hub [data-step^="k:"]', 'the chats'); await tap('#casual-hub [data-step]', 'a chat'); HOST.home('casual'); await tap('#casual-hub [data-step="g:love"]', 'the themes of Love'); await tap('#casual-hub [data-step]', 'a casual theme');
    await go('texting'); await look('Texting'); await go('blitz'); await look('Blitz');
    await go('progress'); await look('Progress'); for (const s of ['practice', 'prints', 'set']) await tap('#v-progress [data-go="' + s + '"]', 'Progress, ' + s); await go('checkup'); await look('Checkup');
    return { screens, turned, problems };`); return [r, [...p.problems, ...r.problems, r.screens > 40 && r.turned > 20 ? '' : 'the test saw only ' + r.screens + ' screens and turned ' + r.turned + ' pages'].filter(Boolean)];
};
const jobs = {
  'a new learner on a phone': async () => { const p = await open([390, 844]), r = await p.run('return bot(400, .85, true)'); return [r, played(r, p, { end: true, use: true, chat: true })]; },
  'a new learner on a desktop': async () => { const p = await open([1280, 800]), r = await p.run('return bot(400, .95, true)'); return [r, played(r, p, { end: true, use: true, chat: true })]; },
  'a good day goes on': async () => {
    const p = await open([360, 640]), r = await p.run('return bot(400, 1, true, 9)'), s = await p.run('const s = GAME.state; return { chats: s.daily.chats, done: Object.keys(s.s).filter(k => k.startsWith("d:")).length, unit: s.daily.unit }'), bad = played({ ...r, chats: 1 }, p, { end: true, use: true });
    if (r.chats !== 3 || r.offers !== 2 || s.done !== 3) bad.push('a perfect day has ' + r.chats + ' chats, ' + r.offers + ' offers: ' + JSON.stringify(s)); return [r, bad];
  },
  'skipping ahead on a phone': async () => {
    const p = await open([360, 640]), r = await p.run(`
      const bad = [], say = (ok, what) => { if (!ok) bad.push(what); }, S = () => GAME.state, wide = w => say(document.documentElement.scrollWidth <= innerWidth && document.documentElement.scrollHeight <= innerHeight + 1, w + ' does not fit the screen');
      const answer = async good => { let c = GAME.card; if (c.card.kind === 'speak') { $('sp-type').click(); await wait(15); c = GAME.card; } if (c.card.kind === 'build') { bad.push('tiles'); return; } c.root.querySelector('input').value = good ? c.card.a[0] : 'xx'; c.root.querySelector('form').requestSubmit(); await wait(15); say(c.ok === good, 'judged wrong: ' + c.card.a[0]); GAME.card.next(); await wait(15); };
      $('w-new').click(); await wait(40); say(!!$('dy-leap'), 'no way to skip on the first page'); wide('the start'); $('dy-leap').click(); await wait(20); wide('the explanation'); $('lp-go').click(); await wait(20);
      wide('a card'); for (let i = 0; i < 10; i++) { say(GAME.card.card?.leap, 'no card ' + i); await answer(true); } wide('the page after ten'); say(Object.keys(S().s).filter(k => k[0] === 'd').length === 10, 'chats skipped: ' + Object.keys(S().s)); say(!/undefined|NaN/.test($('card').textContent), $('card').textContent);
      $('lp-go').click(); await wait(20); await answer(true); await answer(false); await answer(true); await answer(false); say(!!$('lp-chat') || /12 chats skipped/.test($('card').textContent), $('card').textContent); wide('the end');
      $('lp-go').click(); await wait(30); say(S().daily.unit === 13 && !GAME.card.start && !GAME.card.card?.leap, 'the next chat does not start: ' + S().daily.unit + ' ' + $('card').textContent.slice(0, 80)); say(!$('daily-bar').hidden, 'no bar'); return bad;`);
    return [{ kinds: {}, chats: 0, stories: [] }, [...p.problems, ...r]];
  },
  'skipping ahead after an easy chat': async () => {
    const p = await open([360, 640]), r = await p.run(`
      const bad = [], say = (ok, what) => { if (!ok) bad.push(what); }, S = () => GAME.state; $('w-new').click(); await wait(30); const done = () => Object.keys(S().s).filter(k => k[0] === 'd').length;
      for (let i = 0; i < 90 && !$('go-leap'); i++) await bot(1, 1, true, 0.5); say(!!$('go-leap'), 'no offer to skip after an easy chat: ' + $('card').textContent.slice(0, 90)); if (bad.length) return bad;
      say(document.documentElement.scrollHeight <= innerHeight + 1 && $('go-stop').getBoundingClientRect().bottom <= innerHeight, 'the offer does not fit the screen'); const had = done(); $('go-leap').click(); await wait(20); $('lp-go').click(); await wait(20);
      let c = GAME.card; if (c.card.kind === 'speak') { $('sp-type').click(); await wait(15); c = GAME.card; } c.root.querySelector('input').value = 'xx'; c.root.querySelector('form').requestSubmit(); await wait(15); say(done() === had, 'a wrong answer skips a chat'); c.regrade(); say(done() === had + 1, 'the tutor cannot take a mistake back'); c.next(); await wait(20);
      location.hash = 'words'; await wait(150); location.hash = 'play'; await wait(150); say(GAME.card.card?.leap, 'the test is lost after a look at another page'); $('dy-pause').click(); await wait(30); say(!!$('dr-mix') && done() === had + 1, 'Stop does not end on the last page: ' + $('card').textContent.slice(0, 80)); return bad;`);
    return [{ kinds: {}, chats: 0, stories: [] }, [...p.problems, ...r]];
  },
  'a hard day does not': async () => { const p = await open([390, 844]), r = await p.run('return bot(400, .55, true, 9)'); return [r, [...played(r, p, { end: true, chat: true }), ...(r.offers ? ['a hard day offers more'] : [])]]; },
  'five days in a row': async () => {
    const p = await open([390, 844]), all = { kinds: {}, chats: 0, stories: [] }, bad = [], units = []; let words = 0;
    for (let d = 0; d < 5; d++) {
      if (d) { await p.run(`localStorage.setItem('test-days', ${d})`); await p.reload(); }
      const r = await p.run('return bot(400, .85, true)'), s = await p.run(`const s = GAME.state; return { unit: s.daily.unit, day: s.daily.day, today: new Date().toLocaleDateString('sv'), stage: s.daily.stage, words: Object.keys(s.w).length, streak: document.getElementById('streak')?.textContent || '' }`);
      bad.push(...played(r, p, { end: true, use: true, chat: true }).map(x => `day ${d + 1}: ${x}`)); units.push(s.unit); all.chats += r.chats; for (const k in r.kinds) all.kinds[k] = (all.kinds[k] || 0) + r.kinds[k];
      if (s.stage !== 'done' || s.day !== s.today) bad.push(`day ${d + 1} ends as ${s.stage} of ${s.day}`); if (s.words <= words) bad.push(`day ${d + 1} brought no new words`); words = s.words; if (r.stories.length) bad.push(`a whole story on day ${d + 1}`);
    }
    if (units.join() !== '1,2,3,4,5') bad.push('the chats came as ' + units.join()); return [all, bad];
  },
  'from the phone to the desktop': async () => {
    const p = await open([390, 844], '', cloudSite), bad = [], say = async (ok, what) => { if (!ok) bad.push(what); }; cloud.clear();
    const type = (pass, fits) => p.run(`$('pass-in').value = '${pass}'; $('pass-form').requestSubmit(); await until(() => ${fits ? '!$("sheet").open' : '/does not fit/.test($("sheet").textContent)'}, 480); return document.getElementById('sheet').open ? document.getElementById('sheet').textContent : '';`);
    say(await p.run(`return until(() => $('pass-form'), 1200)`), 'no question for the passphrase'); say(/does not fit/.test(await type('falsch', false)), 'a wrong passphrase is taken'); say(await type(PASS, true) === '', 'the right passphrase does not open the save');
    const half = await p.run('return bot(9, 1)'); await p.run(`return until(() => $('sync-btn').textContent === 'Saved')`); await new Promise(ok => setTimeout(ok, 1900)); await p.run(`return until(() => $('sync-btn').textContent === 'Saved')`);
    const a = await p.run('const d = GAME.state.daily; return { n: d.n, stage: d.stage, unit: d.unit, ans: GAME.state.ans }'); say(a.n > 4 && a.stage !== 'done', 'the phone got nowhere: ' + JSON.stringify(a)); say(cloud.size === 1, 'nothing in the cloud'); say(![...cloud.values()].join().includes(PASS), 'the passphrase is in the save');
    const q = await open([1280, 800], `localStorage.setItem('gsr-pass', '${PASS}')`, cloudSite); await q.run('return until(() => GAME.state.ans > 0)');
    const b = await q.run(`const d = GAME.state.daily; return { n: d.n, stage: d.stage, unit: d.unit, ans: GAME.state.ans, button: $('dy-go')?.textContent || '' }`); say(b.n === a.n && b.stage === a.stage && b.unit === a.unit && b.ans === a.ans, `the desktop shows ${JSON.stringify(b)}, the phone had ${JSON.stringify(a)}`); say(/^Continue/.test(b.button), 'the desktop does not offer to go on: ' + b.button);
    const rest = await q.run('return bot(400, .9, true)'); say(rest.finished, 'the day does not end on the desktop'); say(half.chats + rest.chats === 1, 'chats on both together: ' + (half.chats + rest.chats)); await new Promise(ok => setTimeout(ok, 2300));
    await p.reload(); say(await p.run(`return until(() => GAME.state.daily?.stage === 'done')`), 'the phone does not learn that the day is over'); say(await p.run(`return until(() => GAME.card?.ended && $('dr-mix'))`), 'the phone does not show the last page');
    for (const k in rest.kinds) half.kinds[k] = (half.kinds[k] || 0) + rest.kinds[k]; return [{ ...half, chats: 1 }, [...bad, ...p.problems, ...q.problems, ...half.problems, ...rest.problems].filter(x => !/401/.test(x))];
  },
  'jumping to A2 and B1 chats': async () => {
    const p = await open([390, 844], `const S = GAME.state; S.set.onboarded = true; localStorage.setItem('german-speedrun', JSON.stringify(S));`), bad = [];
    const pick = async lv => {
      await p.run(`location.hash = 'play'; await until(() => $('dy-track')); $('dy-track').click(); await until(() => $('sheet').open && document.querySelector('[data-pick-track="${lv}"]')); document.querySelector('[data-pick-track="${lv}"]').click(); await until(() => !$('sheet').open && $('dy-go'));`);
      return p.run(`return { unit: GAME.state.daily?.unit, kick: document.querySelector('.start .kick')?.textContent || '', wide: document.documentElement.scrollWidth > innerWidth };`);
    };
    const b1 = await pick('B1');
    if (b1.unit !== 81 || !/^B1 · Chat 1 of 30/.test(b1.kick)) bad.push('B1 jump failed: ' + JSON.stringify(b1));
    if (b1.wide) bad.push('B1 start too wide');
    const a2 = await pick('A2');
    if (a2.unit !== 51 || !/^A2 · Chat 1 of 30/.test(a2.kick)) bad.push('A2 jump failed: ' + JSON.stringify(a2));
    if (a2.wide) bad.push('A2 start too wide');
    const r = await p.run('return bot(400, .9, true)');
    return [r, [...bad, ...played(r, p, { end: true, use: true, chat: true })]];
  },
  'what a beginner sees': () => beginner([1280, 800]),
  'what a beginner sees on a phone': () => beginner([390, 844]),
  'a learner in the middle': async () => { const p = await open([1280, 800], middle), r = await p.run('return bot(400, .85, true)'); return [r, played(r, p, { end: true, talk: true, story: true })]; },
  'the city on a desktop': () => city([1280, 800], ''),
  'life in the city on a desktop': () => alive([1280, 800]),
  'life in the city on a phone': () => alive([390, 844]),
  'the city on a phone, with a broken save': () => city([390, 844], 'S.city = 7;'),
  'a phone has pages, not scrolling': () => pages([360, 640]),
  'a tall phone has pages, not scrolling': () => pages([390, 844]),
  'swiping on a phone': async () => {
    const p = await open([360, 640], middle), bad = [], say = (ok, what) => { if (!ok) bad.push(what); }, touch = (type, l) => p.to('Input.dispatchTouchEvent', { type, touchPoints: l });
    const swipe = async (x, y, dx, dy) => { await touch('touchStart', [{ x, y }]); for (let k = 1; k <= 6; k++) { await touch('touchMove', [{ x: x + dx * k / 6, y: y + dy * k / 6 }]); await new Promise(r => setTimeout(r, 16)); } await touch('touchEnd', []); await new Promise(r => setTimeout(r, 350)); };
    const page = sel => p.run(`return Pager.at(document.querySelector('${sel}'))`), at = () => p.run('return HOST.view + (HUB[HOST.view] ? "/" + HUB[HOST.view] : "")');
    await p.run(`location.hash = 'words'; await wait(200); document.querySelector('#word-list [data-open="A2"]').click(); await wait(300)`);
    await swipe(200, 450, 0, -200); say(await page('#word-list') === 1, 'a swipe up does not turn the page'); await swipe(200, 250, 0, 200); say(await page('#word-list') === 0, 'a swipe down does not turn it back');
    await swipe(320, 400, -250, 0); say(await page('#word-list') === 1 && await at() === 'words/A2', 'a swipe left does not turn the page'); await p.run('history.back(); await wait(300)'); say(await at() === 'words', 'Back leads to ' + await at());
    await p.run(`location.hash = 'patterns'; await wait(200); document.querySelector('[data-world=decode]').click(); await wait(200); document.querySelector('#pat-list .pat').click(); await wait(500)`);
    const gap = await p.run(`const s = $('sheet-in'), [from, to] = Pager.pages(s)[0]; return to ? s.getBoundingClientRect().top + to - from + 12 : 0`); say(gap, 'the rule sheet has one page here, so this test needs another pattern');
    await swipe(200, gap, 0, -160); say(await page('#sheet-in') === 1, 'a swipe in the empty space of a sheet does nothing'); await p.run("$('sheet').close(); location.hash = 'play'; await wait(300)"); await swipe(320, 250, -250, 0); say(await at() === 'city', 'a swipe on Play leads to ' + await at());
    return [null, [...p.problems, ...bad]];
  },
  'every view, story and book': async () => {
    const p = await open([390, 844], middle), r = await p.run(`
      const wait = ms => new Promise(r => setTimeout(r, ms)), problems = [], until = async ok => { for (let k = 0; k < 400 && !ok(); k++) await wait(25); }, shelf = () => until(() => !document.getElementById('read-shelf').hidden), wide = w => { if (document.documentElement.scrollWidth > innerWidth) problems.push('too wide: ' + w); };
      const views = [...new Set([...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(Boolean))];
      for (const v of views) { location.hash = v; await wait(120); wide(v); }
      location.hash = 'play'; await wait(120); const start = GAME.card; if (!start?.start) problems.push('Play does not begin with the first page of the day'); document.getElementById('dy-go')?.click(); await wait(60); // leaving Play keeps your card, and so does a sync
      const open = GAME.card; if (!open.card || open.done) problems.push('no card after Start'); location.hash = 'words'; await wait(120); location.hash = 'play'; await wait(120); if (GAME.card !== open) problems.push('coming back to Play loses the card you were on'); document.getElementById('dy-pause').click(); await wait(60); if (!GAME.card.start) problems.push('Pause does not lead to the first page');
      location.hash = 'read'; await wait(120);
      const shelfOf = async at => { if (HUB.read === at) return; HOST.home('read'); await wait(20); document.querySelector('#story-grid [data-open="' + at + '"]').click(); await wait(20); }; // on a phone the stories of a level are behind its picture
      for (const s of STORIES) { await shelfOf(s.level); const card = document.querySelector('#story-grid [data-story="' + s.id + '"]'); if (!card) { problems.push('not on the shelf: ' + s.id); continue; } card.click(); const v = document.getElementById('read-view'); await until(() => !v.hidden && v.dataset.story !== '' && v.querySelectorAll('.sent').length);
        if (v.hidden || v.querySelectorAll('.sent').length !== s.sentences.length) problems.push('story does not open: ' + s.id); if (v.querySelectorAll('[data-qo]').length !== s.quiz.reduce((n, q) => n + q.opts.length, 0)) problems.push('questions missing: ' + s.id); wide(s.id); document.getElementById('rd-back').click(); await shelf(); }
      for (const b of BOOKS) { await shelfOf(b.who); document.querySelector('.story-card[data-book="' + b.id + '"]').click(); await until(() => document.querySelector('.bk-prose') && document.querySelector('#read-view h1').textContent === b.title);
        if (!document.querySelector('.bk-prose')) problems.push('book does not open: ' + b.id); if (!!b.voice !== !!document.querySelector('.bk-human')) problems.push('real voice missing: ' + b.id); if (b.voice) { document.querySelector('.bk-human').click(); await wait(15); if (document.querySelector('.bk-tape').hidden || !document.querySelector('.bk-tape audio').src.startsWith('https://archive.org/download/')) problems.push('no player: ' + b.id); wide(b.id); }
        document.querySelector('.bk-back').click(); await shelf(); }
      return { views, problems };`); return [r, [...p.problems, ...r.problems]];
  },
};
let bad = 0;
/* At most eight pages at once: with all of them open, everything gets so slow that the waiting times run out */
const only = process.argv[2] || '', todo = Object.entries(jobs).filter(([name]) => name.includes(only)), results = todo.map(() => null); let next = 0;
await Promise.all(Array.from({ length: Math.min(8, os.cpus().length, todo.length) }, async () => { while (next < todo.length) { const k = next++, [name, job] = todo[k], from = Date.now(); try { results[k] = [name, ...await job()]; } catch (e) { results[k] = [name, null, ['the test itself failed: ' + e.message]]; } if (process.env.TIMES) console.log(Math.round((Date.now() - from) / 1000) + ' s ' + name); } }));
for (const [name, r, problems] of results) {
  const list = [...new Set(problems)]; bad += list.length;
  console.log(`${list.length ? 'BAD ' : 'ok  '} ${name}${r?.kinds ? `: ${Object.values(r.kinds).reduce((a, b) => a + b, 0)} cards (${Object.entries(r.kinds).map(([k, n]) => k + ' ' + n).join(', ')}), ${r.chats} chat, read ${r.stories.join(', ') || 'nothing'}` : r?.views ? `: ${r.views.join(', ')}` : ''}`);
  for (const p of list.slice(0, 12)) console.log('       ' + p.slice(0, 260)); if (list.length > 12) console.log(`       and ${list.length - 12} more`);
}
console.log(bad ? '\n' + bad + ' problems.' : '\nAll good.');
await send('Browser.close').catch(() => {}); servers.forEach(s => s.close());
await new Promise(ok => { browser.once('exit', ok); setTimeout(ok, 3000); }); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { }
process.exit(bad ? 1 : 0);
