// node test/save.mjs [path of another progress.mjs] : the cloud save, from request to answer, with a pretend store in memory. Nothing leaves this computer.
// A phone and a desktop take turns on the same day, and nothing of the day may get lost between them.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { cloud, load } from './store.mjs';

const api = await load(process.argv[2] && pathToFileURL(process.argv[2]).href);

const url = 'https://x.test/api/progress', body = b => ({ method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: typeof b === 'string' ? b : JSON.stringify(b) });
const push = async (data, more = {}) => { const r = await api.PUT(new Request(url, body({ data, ...more }))); assert.equal(r.status, 200); return (await r.json()).data; };
const pull = async () => (await (await api.GET(new Request(url))).json());
const save = (id, ans, daily, more = {}) => ({ v: 4, at: 1000 + ans, ans, ok: ans, xp: ans * 10, dev: { [id]: { ans, ok: ans, xp: ans * 10, printOk: 0 } }, p: {}, w: {}, s: {}, conf: {}, stories: {}, set: {}, daily, ...more });
const day = (stage, n, more = {}) => ({ day: '2026-12-25', stage, n, ok: n, xp: n * 10, base: 24, reviewDone: 10, reviewTarget: 10, newDone: 9, newTarget: 9, talkDone: 11, talkTarget: 11, ...more });

// what was saved is what comes back, and rubbish is refused
assert.equal((await pull()).found, false);
assert.equal((await api.PUT(new Request(url, body('nonsense')))).status, 400); assert.equal((await api.PUT(new Request(url, body({ data: { hello: 1 } })))).status, 400); assert.equal(cloud.size, 0);
await push(save('d_phone', 5, day('review', 5))); assert.equal((await pull()).data.ans, 5);

// the phone is in the middle of speaking, then of reading; the desktop, still at the start of the day, saves too
cloud.clear();
const speaking = day('speak', 32, { speakDone: 3, speakTarget: 8, readDone: 0, readTarget: 260, dialogs: ['d:baecker'], read: [], book: '', newWordIds: ['aber', 'gut'] });
await push(save('d_phone', 32, speaking));
let m = await push(save('d_desk', 2, day('review', 2, { reviewDone: 2, speakDone: 0, speakTarget: 8, readTarget: 260, dialogs: [], read: [], newWordIds: ['wo'] })));
assert.equal(m.daily.stage, 'speak'); assert.equal(m.daily.speakDone, 3); assert.equal(m.daily.speakTarget, 8); assert.equal(m.daily.readTarget, 260); assert.deepEqual(m.daily.dialogs, ['d:baecker']);
assert.deepEqual([...m.daily.newWordIds].sort(), ['aber', 'gut', 'wo']); assert.equal(m.daily.base, 24); assert.equal(m.ans, 34);
m = await push(save('d_phone', 40, { ...speaking, stage: 'story', n: 40, speakDone: 8, readDone: 120, read: ['s1'], book: 'verwandlung' }, { stories: { s1: { done: true, score: 2, at: 777 } } }));
m = await push(save('d_desk', 2, day('review', 2)));
assert.equal(m.daily.stage, 'story'); assert.equal(m.daily.readDone, 120); assert.deepEqual(m.daily.read, ['s1']); assert.equal(m.daily.book, 'verwandlung'); assert.equal(m.stories.s1.at, 777);

// a day with a chat: the place in the conversation travels along
cloud.clear();
const chat = { day: '2026-12-25', kind: 'chat', unit: 6, stage: 'play', n: 30, ok: 28, xp: 300, base: 24, playDone: 2, playTarget: 4, open: true, talk: { key: 'd:c06', i: 2, right: 2, all: 2 } };
await push(save('d_phone', 30, chat)); m = await push(save('d_desk', 1, { ...chat, stage: 'review', n: 1, playDone: 0, talk: null }));
assert.equal(m.daily.stage, 'play'); assert.deepEqual(m.daily.talk, chat.talk); assert.equal(m.daily.open, true); assert.equal(m.daily.playTarget, 4);

// two kinds of day on the same date: the one with more answers goes on. A second run replaces the finished first one, and a new day the old one
m = await push(save('d_desk', 3, day('review', 3))); assert.equal(m.daily.kind, 'chat');
m = await push(save('d_phone', 30, { ...chat, stage: 'done' })); m = await push(save('d_phone', 30, { ...chat, run: 1, stage: 'review', n: 0 })); assert.equal(m.daily.stage, 'review'); assert.equal(m.daily.n, 0);
m = await push(save('d_desk', 3, { ...day('review', 0), day: '2026-12-26' })); assert.equal(m.daily.day, '2026-12-26');

// the level you were placed at, bookmarks and trouble spots
cloud.clear();
await push(save('d_phone', 9, null, { wordFloor: 'B1', saved: { p: ['g1'], w: ['aber'] }, misses: { 'w:aber': { m: 2, ok: 0, at: 50 } }, grace: { used: ['2026-12-20'], shields: 1 } }));
m = await push(save('d_desk', 10, null, { wordFloor: 'A1', saved: { p: [], w: ['gut'] }, misses: { 'w:aber': { m: 1, ok: 1, at: 90 } }, grace: { used: ['2026-12-21'], shields: 2 } }));
assert.equal(m.wordFloor, 'B1'); assert.deepEqual(m.saved.p, ['g1']); assert.deepEqual([...m.saved.w].sort(), ['aber', 'gut']); assert.equal(m.misses['w:aber'].m, 1); assert.deepEqual(m.grace, { used: ['2026-12-20', '2026-12-21'], shields: 2 });

// saving twice changes nothing, an old save is brought up to date once, and a reset really starts again
assert.deepEqual((await push(m)).dev, m.dev); assert.equal((await push(m)).ans, m.ans);
cloud.clear(); await push({ ans: 200, ok: 180, xp: 0, seed: 8, posters: [1, 2, 3, 4, 5, 6, 7], fill: 0, set: { newWords: 6 } }); m = await push(save('d_phone', 1, null)); assert.deepEqual(m.posters, [1, 2, 3, 4, 5, 6, 9]); assert.equal(m.seed, 10); assert.equal((await push(save('d_phone', 1, null))).seed, 10);
assert.equal((await push(save('d_phone', 0, null), { reset: true })).ans, 0); await api.DELETE(new Request(url, { method: 'DELETE' })); assert.equal((await pull()).found, false);

// the city: what was built or opened on one device is there on the other, and a save from before the city does no harm
cloud.clear();
await push(save('d_phone', 9, null, { city: { up: { cafe: 23, inn: 10 }, seen: { cafe: 10 }, open: { club: 1 }, test: { gov: '2026-12-24' } } }));
m = await push(save('d_desk', 9, null, { city: { up: { cafe: 20, zoo: 11 }, seen: { cafe: 20 }, open: { forest: 1 }, test: { gov: '2026-12-25' } } }));
assert.deepEqual(m.city, { up: { cafe: 23, inn: 10, zoo: 11 }, seen: { cafe: 20 }, open: { club: 1, forest: 1 }, test: { gov: '2026-12-25' } });
for (const more of [{}, { city: 7 }, { city: { up: 'x' } }]) m = await push(save('d_old', 3, null, more));
assert.equal(m.city.up.cafe, 23); assert.equal(m.city.open.club, 1);
// with a passphrase set, nothing opens without it: not in the header, not in the body, and not for a reset
cloud.clear(); await push(save('d_phone', 7, null));
process.env.SAVE_PASS = 'vier süße Äpfel ';
const ask = (method, pass, extra) => api[method](new Request(url, { method, headers: pass ? { 'X-Save-Pass': encodeURIComponent(pass) } : {}, ...extra })), text = b => ({ body: JSON.stringify(b) }), more = save('d_phone', 8, null);
const shut = await Promise.all([ask('GET'), ask('GET', 'vier'), ask('PUT', '', text({ data: more })), ask('POST', '', text({ data: more, pass: 'vier' })), ask('PUT', '', text({ data: more, reset: true })), ask('DELETE', 'vier'), api.GET(new Request(url, { headers: { 'X-Save-Pass': '%' } }))]);
for (const r of shut) { assert.equal(r.status, 401); assert.deepEqual(await r.json(), { error: 'locked' }); }
const seen = await ask('GET', 'vier süße Äpfel'); assert.equal(seen.status, 200); assert.equal((await seen.json()).data.ans, 7); // nothing was written meanwhile
assert.equal((await ask('POST', '', text({ data: more, pass: 'vier süße Äpfel' }))).status, 200); assert.equal((await ask('PUT', 'vier süße Äpfel', text({ data: more }))).status, 200);
const health = await (await api.GET(new Request(url + '?health=1'))).json(); assert.equal(health.passphrase, true); assert.ok(!JSON.stringify(health).includes('vier'));
assert.equal((await ask('DELETE', 'vier süße Äpfel')).status, 200); assert.equal(cloud.size, 0);
delete process.env.SAVE_PASS; assert.equal((await ask('GET')).status, 200);
console.log('All good.');
