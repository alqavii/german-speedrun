// Plays the app by itself. Paste into the browser console: await bot(60, .85) plays 60 cards and gets 85% right.
// It does one chat a day; await bot(60, .85, false, 3) goes on for up to three when the app offers more.
// test/page.mjs runs it in a hidden Chrome. Stops early at the end of the daily run when stopAtEnd is set.
window.bot = async (n = 60, skill = .85, stopAtEnd = false, most = 1) => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), $ = id => document.getElementById(id), out = { kinds: {}, panels: [], stories: [], chats: 0, starts: 0, offers: 0, problems: [], finished: false };
  const wide = what => { if (document.documentElement.scrollWidth > innerWidth) out.problems.push('too wide: ' + what); };
  if ($('w-new')) { $('w-new').click(); await wait(30); }
  for (let i = 0; i < n; i++) {
    const me = GAME.card; if (!me) break;
    if (!me.card) {
      if (me.start) { // the first page of the day
        out.starts++; wide('start'); if (!$('dy-go') || !me.root.querySelector('.parts li')) out.problems.push('the first page is empty'); if (/undefined|NaN/.test(me.root.textContent)) out.problems.push('broken text on the first page');
        $('dy-go').click(); await wait(20); if (GAME.card?.start) { out.problems.push('the day does not start'); break; } continue;
      }
      const chat = me.root.querySelector('.chat-page');
      if (chat) { // today's chat: show the text, tap every word of it, go on
        const log = chat.querySelector('.dlg-log'), pop = chat.querySelector('.word-pop'), title = $('pname').textContent; wide('chat ' + title); out.chats++;
        if (log.classList.contains('veiled')) chat.querySelector('[data-do="show"]').click();
        if (log.classList.contains('veiled') || chat.querySelector('.chat-on').hidden) out.problems.push('the chat stays hidden: ' + title);
        for (const w of log.querySelectorAll('.sw')) { w.click(); if (pop.hidden || !pop.querySelector('.en')?.textContent.trim()) out.problems.push(`no meaning in ${title}: ${w.textContent}`); }
        chat.querySelector('.chat-on').click(); await wait(20); continue;
      }
      if ($('ds-body')) { // a story: look, tap some words, fill the gaps, answer the questions
        const story = GAME.state.daily.storyId, body = $('ds-body'), words = [...body.querySelectorAll('.sw')]; wide('story ' + story);
        if ($('ds-show')) $('ds-show').click();
        if (body.classList.contains('veiled')) out.problems.push('the text stays hidden: ' + story);
        for (const w of words.filter((_, k) => k % 9 === 0)) { w.click(); if ($('ds-pop').hidden || !$('ds-pop').querySelector('.en')) out.problems.push(`no meaning in ${story}: ${w.textContent}`); }
        if ($('dsm-check')) $('dsm-check').click();
        me.root.querySelectorAll('.sq').forEach(q => q.querySelector('[data-qo]').click());
        if (!$('ds-finish')) { out.problems.push('no way to finish the story ' + story); break; }
        out.stories.push(story); $('ds-finish').click(); await wait(20);
        if ($('rm-stop')) { out.panels.push('one more story?'); $(out.stories.length < 2 ? 'rm-go' : 'rm-stop').click(); await wait(20); }
        continue;
      }
      if ($('go-stop')) { out.offers++; wide('go on?'); if (/undefined|NaN/.test(me.root.textContent)) out.problems.push('broken text: go on?'); $(out.chats < most ? 'go-on' : 'go-stop').click(); await wait(20); continue; }
      if ($('ns-stop')) { $('ns-stop').click(); await wait(20); continue; }
      if ($('dr-mix')) { out.finished = true; wide('results'); if (stopAtEnd) break; $('dr-mix').click(); await wait(20); continue; }
      out.panels.push((me.root.querySelector('h2')?.textContent || 'panel') + ': ' + (me.root.querySelector('p')?.textContent || ''));
      if (!me.next) { out.problems.push('no way on from: ' + out.panels.at(-1)); break; }
      me.next(); await wait(20); continue;
    }
    const c = me.card, good = Math.random() < skill, kind = (c.dlg ? 'conversation ' : c.drill ? 'rule ' : c.own ? 'own ' : '') + c.kind; out.kinds[kind] = (out.kinds[kind] || 0) + 1;
    if (/undefined|\bnull\b|NaN|\[object/.test(me.root.textContent)) out.problems.push('broken text: ' + c.key);
    if (c.kind === 'pick' || c.kind === 'fix') me.choose(good ? c.opts.indexOf(c.a) : c.opts.findIndex(o => o !== c.a));
    if (c.kind === 'speak' && $('sp-type')) { $('sp-type').click(); await wait(15); }
    if (c.kind === 'type' || c.kind === 'speak') { const m = GAME.card; m.root.querySelector('input').value = good ? c.a[0] : 'xx'; m.root.querySelector('form').requestSubmit(); }
    if (c.kind === 'build') {
      if (good) { let rest = c.a[0]; while (rest) { const k = c.toks.findIndex((t, j) => !me.used.includes(j) && (rest === t || rest.startsWith(t + ' '))); if (k < 0) { out.problems.push('cannot be built: ' + c.key); break; } me.put(k); rest = rest.slice(c.toks[k].length + 1); } }
      else c.toks.forEach((_, k) => me.put(c.toks.length - 1 - k));
    }
    const active = GAME.card;
    if (!active.done) out.problems.push('not finished: ' + c.key + ' ' + c.kind); else if (good && !active.ok) out.problems.push('right answer refused: ' + c.key + ' | ' + [].concat(c.a)[0]);
    wide(c.key);
    { const row = active.root.querySelector('.back .back-btns'), hear = row?.querySelector('.say'); if (hear) { const a = hear.getBoundingClientRect(), b = row.getBoundingClientRect(); if (a.top < b.top - 2 || a.bottom > b.bottom + 2 || a.left < b.left - 2) out.problems.push('the Hear button is outside its row, over the answer'); } }
    await wait(12); if (GAME.card === active) active.next?.();
  }
  return out;
};
