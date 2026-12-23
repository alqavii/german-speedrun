// The app in a real browser: node test/page.mjs   (needs Chrome or Edge; CHROME=path to use another one)
// Starts its own web server and a hidden browser with an empty profile. Four jobs run at the same time:
//   two whole daily runs of a new learner (phone and desktop), one of a learner in the middle, and a look at every view, story and book.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const type = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!file.startsWith(root) || req.url.startsWith('/api/') || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404, { 'Content-Type': 'application/json' }); return res.end('{"error":"not here"}'); }
  res.writeHead(200, { 'Content-Type': type[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const site = `http://127.0.0.1:${server.address().port}/`;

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
async function open([width, height], before = '') {
  const { browserContextId } = await send('Target.createBrowserContext'), { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const problems = [], to = (m, p) => send(m, p, sessionId); let loaded;
  heard.set(sessionId, m => {
    if (m.method === 'Runtime.exceptionThrown') problems.push('error: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n').slice(0, 3).join(' '));
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') problems.push('console: ' + m.params.args.map(a => a.value || a.description).join(' '));
    if (m.method === 'Page.loadEventFired') loaded?.();
  });
  await Promise.all([to('Runtime.enable'), to('Page.enable'), to('Network.enable'), to('Network.setBypassServiceWorker', { bypass: true }), to('Network.setBlockedURLs', { urls: ['*fonts.googleapis.com*', '*archive.org*'] }), to('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 700 })]);
  const visit = async (m, p) => { const ready = new Promise(ok => { loaded = ok; }); await to(m, p); await ready; for (let k = 0; k < 100 && !(await to('Runtime.evaluate', { expression: 'typeof GAME === "object" && document.readyState === "complete"' })).result.value; k++) await new Promise(r => setTimeout(r, 50)); };
  await visit('Page.navigate', { url: site });
  const run = async code => { const r = await to('Runtime.evaluate', { expression: `(async () => { ${code} })()`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
  if (before) { await run(before); await visit('Page.reload'); }
  await run(fs.readFileSync(path.join(root, 'test/bot.js'), 'utf8'));
  return { run, problems, shot: async file => fs.writeFileSync(file, Buffer.from((await to('Page.captureScreenshot', { format: 'png' })).data, 'base64')) };
}
/* Someone who has met the first 600 words and the patterns of A1 and A2, with some of them due */
const middle = `const S = GAME.state, now = Date.now(), day = 864e5; S.set.onboarded = true; S.ans = 900; S.mode = 'daily';
  newWords(S, { n: 600 }).forEach((w, i) => { S.w[w.id] = [3, now + (i % 40 - 6) * day, now - 9 * day, 0, 8, 5]; });
  PATTERNS.filter(p => p.level < 'B1').forEach((p, i) => { S.p[p.id] = { n: 9, ok: 8, h: '01111111', c: 1, t: now - 5 * day, box: 2, due: now + (i % 9 - 1) * day }; });
  localStorage.setItem('german-speedrun', JSON.stringify(S));`;
const played = (r, page, want) => [...page.problems, ...r.problems, ...(want.end && !r.finished ? ['the daily run never ended: ' + JSON.stringify(r.kinds)] : []), ...(want.talk && !Object.keys(r.kinds).some(k => k.startsWith('conversation')) ? ['no conversation in the daily run'] : []), ...(want.story && !r.stories.length ? ['no story in the daily run'] : [])];

const jobs = {
  'a new learner on a phone': async () => { const p = await open([390, 844]), r = await p.run('return bot(400, .85, true)'); return [r, played(r, p, { end: true, talk: true, story: true })]; },
  'a new learner on a desktop': async () => { const p = await open([1280, 800]), r = await p.run('return bot(400, .95, true)'); return [r, played(r, p, { end: true, talk: true, story: true })]; },
  'a learner in the middle': async () => { const p = await open([1280, 800], middle), r = await p.run('return bot(400, .85, true)'); return [r, played(r, p, { end: true, talk: true, story: true })]; },
  'every view, story and book': async () => {
    const p = await open([390, 844], middle), r = await p.run(`
      const wait = ms => new Promise(r => setTimeout(r, ms)), problems = [], until = async ok => { for (let k = 0; k < 120 && !ok(); k++) await wait(25); }, shelf = () => until(() => !document.getElementById('read-shelf').hidden), wide = w => { if (document.documentElement.scrollWidth > innerWidth) problems.push('too wide: ' + w); };
      const views = [...new Set([...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(Boolean))];
      for (const v of views) { location.hash = v; await wait(120); wide(v); }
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
  console.log(`${list.length ? 'BAD ' : 'ok  '} ${name}${r?.kinds ? `: ${Object.values(r.kinds).reduce((a, b) => a + b, 0)} cards (${Object.entries(r.kinds).map(([k, n]) => k + ' ' + n).join(', ')}), read ${r.stories.join(', ') || 'nothing'}` : r?.views ? `: ${r.views.join(', ')}` : ''}`);
  for (const p of list.slice(0, 12)) console.log('       ' + p.slice(0, 260)); if (list.length > 12) console.log(`       and ${list.length - 12} more`);
}
console.log(bad ? '\n' + bad + ' problems.' : '\nAll good.');
await send('Browser.close').catch(() => {}); server.close();
await new Promise(ok => { browser.once('exit', ok); setTimeout(ok, 3000); }); try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { }
process.exit(bad ? 1 : 0);
