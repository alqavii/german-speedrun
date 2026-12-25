// The app in a real browser: node test/page.mjs   (needs Chrome or Edge; CHROME=path to use another one)
// Starts its own web server and a hidden browser with an empty profile. Six jobs run at the same time:
//   the whole first day of a new learner (phone and desktop), five days in a row, a day that starts on the phone and ends on the desktop
//   (with the real server code, a pretend store and a passphrase), the long run of a learner in the middle, and a look at every view, story and book.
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
  await Promise.all([to('Runtime.enable'), to('Page.enable'), to('Network.enable'), to('Network.setBypassServiceWorker', { bypass: true }), to('Network.setBlockedURLs', { urls: ['*fonts.googleapis.com*', '*archive.org*'] }), to('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 }), to('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK })]);
  const visit = async (m, p) => { const ready = new Promise(ok => { loaded = ok; }); await to(m, p); await ready; for (let k = 0; k < 100 && !(await to('Runtime.evaluate', { expression: 'typeof GAME === "object" && document.readyState === "complete"' })).result.value; k++) await new Promise(r => setTimeout(r, 50)); };
  await visit('Page.navigate', { url: at });
  const run = async code => { const r = await to('Runtime.evaluate', { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  const bot = () => run(fs.readFileSync(path.join(root, 'test/bot.js'), 'utf8') + '; window.wait = ms => new Promise(r => setTimeout(r, ms)); window.until = async ok => { for (let k = 0; k < 160 && !ok(); k++) await wait(25); return !!ok(); }; window.$ = id => document.getElementById(id);'), reload = async () => { await visit('Page.reload'); await bot(); };
  if (before) { await run(before); await visit('Page.reload'); }
  await bot();
  return { run, problems, reload, shot: async file => fs.writeFileSync(file, Buffer.from((await to('Page.captureScreenshot', { format: 'png' })).data, 'base64')) };
}
/* Someone who has met the first 600 words and the patterns of A1 and A2, with some of them due */
const middle = `const S = GAME.state, now = Date.now(), day = 864e5; S.set.onboarded = true; S.set.day = 'long'; S.ans = 900; S.mode = 'daily';
  newWords(S, { n: 600 }).forEach((w, i) => { S.w[w.id] = [3, now + (i % 40 - 6) * day, now - 9 * day, 0, 8, 5]; });
  PATTERNS.filter(p => p.level < 'B1').forEach((p, i) => { S.p[p.id] = { n: 9, ok: 8, h: '01111111', c: 1, t: now - 5 * day, box: 2, due: now + (i % 9 - 1) * day }; });
  localStorage.setItem('german-speedrun', JSON.stringify(S));`;
const played = (r, page, want) => [...page.problems, ...r.problems, ...(want.end && !r.finished ? ['the daily run never ended: ' + JSON.stringify(r.kinds)] : []), ...(want.talk && !Object.keys(r.kinds).some(k => k.startsWith('conversation')) ? ['no conversation in the daily run'] : []), ...(want.story && !r.stories.length ? ['no story in the daily run'] : []), ...(want.chat && r.chats !== 1 ? [r.chats + ' chats in the day, there should be one'] : []), ...(r.starts !== 1 ? ['the day began ' + r.starts + ' times'] : [])];

const jobs = {
  'a new learner on a phone': async () => { const p = await open([390, 844]), r = await p.run('return bot(400, .85, true)'); return [r, played(r, p, { end: true, talk: true, chat: true })]; },
  'a new learner on a desktop': async () => { const p = await open([1280, 800]), r = await p.run('return bot(400, .95, true)'); return [r, played(r, p, { end: true, talk: true, chat: true })]; },
  'five days in a row': async () => {
    const p = await open([390, 844]), all = { kinds: {}, chats: 0, stories: [] }, bad = [], units = []; let words = 0;
    for (let d = 0; d < 5; d++) {
      if (d) { await p.run(`localStorage.setItem('test-days', ${d})`); await p.reload(); }
      const r = await p.run('return bot(400, .85, true)'), s = await p.run(`const s = GAME.state; return { unit: s.daily.unit, day: s.daily.day, today: new Date().toLocaleDateString('sv'), stage: s.daily.stage, words: Object.keys(s.w).length, streak: document.getElementById('streak')?.textContent || '' }`);
      bad.push(...played(r, p, { end: true, talk: true, chat: true }).map(x => `day ${d + 1}: ${x}`)); units.push(s.unit); all.chats += r.chats; for (const k in r.kinds) all.kinds[k] = (all.kinds[k] || 0) + r.kinds[k];
      if (s.stage !== 'done' || s.day !== s.today) bad.push(`day ${d + 1} ends as ${s.stage} of ${s.day}`); if (s.words <= words) bad.push(`day ${d + 1} brought no new words`); words = s.words; if (r.stories.length) bad.push(`a whole story on day ${d + 1}`);
    }
    if (units.join() !== '1,2,3,4,5') bad.push('the chats came as ' + units.join()); return [all, bad];
  },
  'from the phone to the desktop': async () => {
    const p = await open([390, 844], '', cloudSite), bad = [], say = async (ok, what) => { if (!ok) bad.push(what); }; cloud.clear();
    const type = (pass, fits) => p.run(`$('pass-in').value = '${pass}'; $('pass-form').requestSubmit(); await until(() => ${fits ? '!$("sheet").open' : '/does not fit/.test($("sheet").textContent)'}); return document.getElementById('sheet').open ? document.getElementById('sheet').textContent : '';`);
    say(await p.run(`return until(() => $('pass-form'))`), 'no question for the passphrase'); say(/does not fit/.test(await type('falsch', false)), 'a wrong passphrase is taken'); say(await type(PASS, true) === '', 'the right passphrase does not open the save');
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
    return [r, [...bad, ...played(r, p, { end: true, talk: true, chat: true })]];
  },
  'a learner in the middle': async () => { const p = await open([1280, 800], middle), r = await p.run('return bot(400, .85, true)'); return [r, played(r, p, { end: true, talk: true, story: true })]; },
  'every view, story and book': async () => {
    const p = await open([390, 844], middle), r = await p.run(`
      const wait = ms => new Promise(r => setTimeout(r, ms)), problems = [], until = async ok => { for (let k = 0; k < 120 && !ok(); k++) await wait(25); }, shelf = () => until(() => !document.getElementById('read-shelf').hidden), wide = w => { if (document.documentElement.scrollWidth > innerWidth) problems.push('too wide: ' + w); };
      const views = [...new Set([...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(Boolean))];
      for (const v of views) { location.hash = v; await wait(120); wide(v); }
      location.hash = 'play'; await wait(120); const start = GAME.card; if (!start?.start) problems.push('Play does not begin with the first page of the day'); document.getElementById('dy-go')?.click(); await wait(60); // leaving Play keeps your card, and so does a sync
      const open = GAME.card; if (!open.card || open.done) problems.push('no card after Start'); location.hash = 'words'; await wait(120); location.hash = 'play'; await wait(120); if (GAME.card !== open) problems.push('coming back to Play loses the card you were on'); document.getElementById('dy-pause').click(); await wait(60); if (!GAME.card.start) problems.push('Pause does not lead to the first page');
      location.hash = 'read'; await wait(120);
      for (const s of STORIES) { const card = document.querySelector('[data-story="' + s.id + '"]'); if (!card) { problems.push('not on the shelf: ' + s.id); continue; } card.click(); const v = document.getElementById('read-view'); await until(() => !v.hidden && v.dataset.story !== '' && v.querySelectorAll('.sent').length);
        if (v.hidden || v.querySelectorAll('.sent').length !== s.sentences.length) problems.push('story does not open: ' + s.id); if (v.querySelectorAll('[data-qo]').length !== s.quiz.reduce((n, q) => n + q.opts.length, 0)) problems.push('questions missing: ' + s.id); wide(s.id); document.getElementById('rd-back').click(); await shelf(); }
      for (const b of BOOKS) { document.querySelector('.story-card[data-book="' + b.id + '"]').click(); await until(() => document.querySelector('.bk-prose') && document.querySelector('#read-view h1').textContent === b.title);
        if (!document.querySelector('.bk-prose')) problems.push('book does not open: ' + b.id); if (!!b.voice !== !!document.querySelector('.bk-human')) problems.push('real voice missing: ' + b.id); if (b.voice) { document.querySelector('.bk-human').click(); await wait(15); if (document.querySelector('.bk-tape').hidden || !document.querySelector('.bk-tape audio').src.startsWith('https://archive.org/download/')) problems.push('no player: ' + b.id); wide(b.id); }
        document.querySelector('.bk-back').click(); await shelf(); }
      return { views, problems };`); return [r, [...p.problems, ...r.problems]];
  },
};
let bad = 0;
const results = await Promise.all(Object.entries(jobs).map(async ([name, job]) => { try { return [name, ...await job()]; } catch (e) { return [name, null, ['the test itself failed: ' + e.message]]; } }));
for (const [name, r, problems] of results) {
  const list = [...new Set(problems)]; bad += list.length;
  console.log(`${list.length ? 'BAD ' : 'ok  '} ${name}${r?.kinds ? `: ${Object.values(r.kinds).reduce((a, b) => a + b, 0)} cards (${Object.entries(r.kinds).map(([k, n]) => k + ' ' + n).join(', ')}), ${r.chats} chat, read ${r.stories.join(', ') || 'nothing'}` : r?.views ? `: ${r.views.join(', ')}` : ''}`);
  for (const p of list.slice(0, 12)) console.log('       ' + p.slice(0, 260)); if (list.length > 12) console.log(`       and ${list.length - 12} more`);
}
console.log(bad ? '\n' + bad + ' problems.' : '\nAll good.');
await send('Browser.close').catch(() => {}); servers.forEach(s => s.close());
await new Promise(ok => { browser.once('exit', ok); setTimeout(ok, 3000); }); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { }
process.exit(bad ? 1 : 0);
