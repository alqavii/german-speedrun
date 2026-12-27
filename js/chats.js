/* The fifty chats on screen: the page where you hear and read today's, the list of the ones behind you, and the row of fifty blocks.
   Which chat it is and what its words mean is decided in js/daily.js. What a page needs from the app comes in as ui, so nothing here touches the save:
   hears() is there a voice, speak(text, line) say it, play(rate, onLine) the whole chat, stop(), done(tapped) go on, again() say your side once more. */

/* A line whose words can be tapped, one by one */
const tapLine = line => { let out = '', at = 0; for (const m of line.matchAll(WORD_RE)) { out += esc(line.slice(at, m.index)) + `<span class="sw">${esc(m[0])}</span>`; at = m.index + m[0].length; } return out + esc(line.slice(at)); };
const HEAR_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';
const chatBubble = (u, l, i, english) => `<div class="bub${l.me ? ' me' : ''}" data-i="${i}"><small>${esc(l.me ? 'You' : u.who)}</small><b lang="de">${tapLine(l.de)}</b><span class="bub-en"${english ? '' : ' hidden'}>${esc(l.en)}</span><button type="button" class="bub-say" aria-label="Hear this line">${HEAR_ICON}</button></div>`;

/* The bubbles of a chat: tap a word for its meaning, the little speaker for the line, and the line that is being read lights up. Returns { mark, en }. */
function chatLog(host, u, ui, { onWord = () => { }, onVeil = null } = {}) {
  const log = host.querySelector('.dlg-log'), pop = host.querySelector('.word-pop'), bubs = [...log.querySelectorAll('.bub')];
  const mark = i => bubs.forEach((b, k) => { const on = k === i; b.classList.toggle('speaking', on); if (on) bring(b, { block: 'nearest', behavior: 'smooth' }); });
  const off = () => { pop.hidden = true; log.querySelectorAll('.sw.on').forEach(x => x.classList.remove('on')); };
  log.onclick = e => {
    const b = e.target.closest('.bub'); if (!b) return;
    if (log.classList.contains('veiled')) {
      if (!onVeil) return;
      const l = u.lines[b.dataset.i];
      onVeil(); ui.stop(); mark(-1); off();
      return ui.speak(l.de, l);
    }
    const l = u.lines[b.dataset.i], sw = e.target.closest('.sw'); ui.stop(); mark(-1);
    if (!sw) { off(); return ui.speak(l.de, l); }
    const raw = sw.textContent, hit = chatMeaning(u, raw, l.de, [...b.querySelectorAll('.sw')].indexOf(sw)), lit = hit?.word && literalOf(hit.word), g = hit?.g && ART[hit.g] ? hit.g : '';
    off(); sw.classList.add('on'); if (hit?.word) onWord(hit.word.id);
    pop.hidden = false;
    pop.innerHTML = `${g ? `<i class="chip ${g}">${ART[g]}</i>` : ''}<b lang="de">${esc(hit ? g ? hit.base.replace(/^(der|die|das) /i, '') : hit.base : raw)}</b><span class="en">${esc(hit?.en || '')}</span>${lit?.parts ? litHtml(lit) : ''}<button type="button" class="plain pop-x">Close</button>`;
    pop.querySelector('.pop-x').onclick = off;
    ui.speak(raw);
  };
  return { mark, en: on => log.querySelectorAll('.bub-en').forEach(x => { x.hidden = !on; }) };
}

/* Today's chat. You hear it before you can read it, unless there is no voice. */
function chatPage(host, u, ui) {
  const veil = ui.hears(), tapped = new Set();
  host.innerHTML = `<div class="daily-story chat-page">
    <div class="row tools chat-tools"><button type="button" class="btn" data-do="play">Listen</button><button type="button" class="btn alt" data-do="slow">Slowly</button><button type="button" class="btn alt chat-show" data-do="show"${veil ? '' : ' hidden'}>Show text</button><button type="button" class="btn alt chat-stop" data-do="stop" hidden>Stop</button><button type="button" class="pill" data-do="en" aria-pressed="false"${veil ? ' hidden' : ''}>Show English</button></div>
    <div class="box">
      <p class="scene">${esc(u.scene)}</p>
      ${u.plus.length ? `<p class="fresh"><small>Small words in it</small>${u.plus.map(p => `<span><b lang="de">${esc(p.de)}</b> ${esc(p.en)}</span>`).join('')}</p>` : ''}
      <div class="row veil-row"${veil ? '' : ' hidden'}><span>Listen first — or tap any bubble to read it now.</span></div>
      <div class="dlg-log${veil ? ' veiled' : ''}">${u.lines.map((l, i) => chatBubble(u, l, i, false)).join('')}</div>
      <p class="told chat-tip"${veil ? ' hidden' : ''}>Tap any word to see what it means, or the speaker to hear a line again.</p>
      <button type="button" class="btn chat-on" data-do="on"${veil ? ' hidden' : ''}>On to the questions</button>
    </div>
    <div class="word-pop" hidden></div>
  </div>`;
  const q = s => host.querySelector(s), unveil = () => { q('.dlg-log').classList.remove('veiled'); q('.veil-row').hidden = true; q('.chat-show').hidden = true; for (const s of ['.chat-tip', '.chat-on', '[data-do="en"]']) q(s).hidden = false; }, log = chatLog(host, u, ui, { onWord: id => tapped.add(id), onVeil: unveil }); let english = false;
  const play = rate => { let over = false; const on = ui.play(rate, i => { if (!q('.dlg-log')) return; log.mark(i ?? -1); if (i === null) { over = q('.chat-stop').hidden = true; unveil(); } }); q('.chat-stop').hidden = over || !on; };
  const does = { play: () => play(.92), slow: () => play(.65), stop: () => { ui.stop(); unveil(); }, show: unveil, en: b => { english = !english; log.en(english); b.classList.toggle('on', english); b.setAttribute('aria-pressed', english); b.textContent = english ? 'Hide English' : 'Show English'; }, on: () => { ui.stop(); ui.done(tapped); } };
  host.querySelectorAll('[data-do]').forEach(b => b.onclick = () => does[b.dataset.do](b));
}

/* The chats behind you, as one story. uiOf(u) gives each one its voices. */
function chatList(host, units, uiOf) {
  host.innerHTML = units.map(u => { const t = trackOf(u.level); return `<details class="past" data-u="${u.n}"><summary><b>${esc(u.title)}</b><span>${u.level} · ${t ? u.n - t.from + 1 : u.n}</span></summary></details>`; }).join('');
  host.querySelectorAll('.past').forEach(d => d.ontoggle = () => {
    const u = chatNo(+d.dataset.u), ui = uiOf(u); ui.stop(); if (!d.open || d.querySelector('.dlg-log')) return;
    host.querySelectorAll('.past[open]').forEach(x => { if (x !== d) x.open = false; });
    d.insertAdjacentHTML('beforeend', `<p class="scene">${esc(u.scene)}</p><div class="dlg-log">${u.lines.map((l, i) => chatBubble(u, l, i, true)).join('')}</div><div class="word-pop" hidden></div><div class="row"><button type="button" class="btn alt" data-do="play">Play it</button><button type="button" class="btn alt" data-do="again">Say your side</button></div>`);
    const log = chatLog(d, u, ui);
    d.querySelector('[data-do="play"]').onclick = () => ui.play(.95, i => log.mark(i ?? -1));
    d.querySelector('[data-do="again"]').onclick = () => { ui.stop(); ui.again(); };
  });
}

/* Blocks of ink for one track's chats (A1: 50, A2: 30, B1: 30) */
const chatRoad = (done, track = PATH_TRACKS[0]) => {
  const units = trackUnits(track.level), cols = units.length > 30 ? 25 : 15;
  return `<div class="road" style="--cols:${cols}" role="img" aria-label="${done} of ${units.length} ${track.level} chats">${units.map((_, i) => `<i class="${i + 1 <= done ? 'on' : i + 1 === done + 1 ? 'now' : ''}"></i>`).join('')}</div>`;
};
