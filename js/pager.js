/* Pages instead of scrolling. On a phone nothing moves under your finger: a .box shows one screenful, cut so that nothing is sliced in half,
   and the strip below it (or a swipe) turns the page. A box that fits has no strip. On a wide screen none of this is active.
   Loaded after shell.js. The rest of the app needs only: Pager.first(box), Pager.show(element) through bring(), and the event 'page' on a box. */
const PAGED = '.box:not(#tx-msgs),#sheet-in,.back-in,.tx-ideas,#tx-fb'; // the messages in Texting stay one long thread that follows the newest
const Pager = (() => {
  const WHOLE = 'button,summary,tr,li,label,table,.row,.bub,.sent,.sq,.set,.prog-card,.ck-card,.ck-metric,.ck-boss,.lab-out,.slot-demo,.mini-grid,.card-note,.w-row,.nums,.forecast,.exs,.road,.choices,.lit-row,.word-ex,.pl-lv,.hub-top,.strand-row,.cal-wrap,.quiz-end,.ctest-box'; // in one piece, as long as it fits on a page
  const LEADS = 'h1,h2,h3,h4,thead,.subhead,.sec-head,.world-head,.leads'; // never the last thing on a page
  const LINES = '.bk-prose p,.ctest-box'; // text that runs on from one page to the next
  const known = new Map(), dirty = new Set(); let frame = 0; // box → { at: page now, pages: [[from, to]], bar }
  const seen = b => b.isConnected && b.clientHeight > 0 && b.getClientRects().length > 0;

  /* ---------- Where may a page end? ---------- */
  const lines = el => {
    const range = document.createRange(), l = []; range.selectNodeContents(el);
    // sorted, because the browser lists a whole sentence before the words in it
    for (const c of [...range.getClientRects()].sort((a, b) => a.top - b.top)) { if (c.height < 2) continue; const p = l.at(-1); if (p && c.top < p[1] - 2) { p[0] = Math.min(p[0], c.top); p[1] = Math.max(p[1], c.bottom); } else l.push([c.top, c.bottom, false]); }
    return l;
  };
  function pieces(el, H, out, lead = false) {
    const s = getComputedStyle(el); if (s.display === 'none' || s.position === 'absolute' || s.position === 'fixed') return;
    if (s.display === 'contents') { for (const k of el.children) pieces(k, H, out, lead); return; }
    const r = el.getBoundingClientRect(), fits = r.height <= H, own = lead || el.matches(LEADS); if (r.height < 1) return;
    if (el.localName === 'details' && !el.open) return pieces(el.querySelector('summary'), H, out);
    if (fits && el.matches(WHOLE)) return void out.push([r.top, r.bottom, own]);
    const kids = [...el.children].filter(k => !/^(inline|none|ruby)/.test(getComputedStyle(k).display));
    if (kids.length) { // text and small things that stand beside the blocks count too
      const range = document.createRange(); for (const n of el.childNodes) if (!kids.includes(n) && n.nodeType < 4 && n.textContent.trim()) { range.selectNode(n); const c = range.getBoundingClientRect(); if (c.height > 2) out.push([c.top, c.bottom, own]); }
      for (const k of kids) pieces(k, H, out, own); return;
    }
    const l = !fits || el.matches(LINES) ? lines(el) : [];
    out.push(...(l.length > 1 ? l : [[r.top, r.bottom, own]]));
  }
  function cut(box, H, zero) {
    const l = []; for (const k of box.children) pieces(k, H, l); l.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
    const pages = []; let i = 0;
    while (i < l.length) {
      const from = pages.length ? l[i][0] : zero; let j = i, low = from, end = -1;
      while (j < l.length && l[j][1] <= from + H + 1) { low = Math.max(low, l[j++][1]); if (j === l.length || l[j][0] >= low - 1) end = j; }
      if (end < 0) { end = i; low = from; do low = Math.max(low, l[end++][1]); while (end < l.length && l[end][0] < low - 1); } // one piece that is taller than a page
      while (end < l.length && end > i + 1 && l[end - 1][2]) end--;
      pages.push([from - zero, end < l.length ? Math.min(l[end][0] - 1, Math.max(...l.slice(i, end).map(x => x[1])) + 6) - zero : 0]); i = end; // the cut is just under the last piece, so the next one doesn't peek out
    }
    return pages.length ? pages : [[0, 0]];
  }

  /* ---------- One box ---------- */
  const strip = k => {
    if (k.bar) return k.bar;
    const b = k.bar = document.createElement('div'), arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    b.className = 'pgs'; b.innerHTML = `<button type="button" aria-label="Page before">${arrow('M15 5 8 12l7 7')}</button><span class="pg-at" role="status"></span><button type="button" aria-label="Next page">${arrow('m9 5 7 7-7 7')}</button>`;
    b.onclick = e => { const x = e.target.closest('button'); if (x) { e.stopPropagation(); turn(k.box, x === b.firstChild ? -1 : 1); } };
    return b;
  };
  function lay(box) {
    dirty.delete(box); let k = known.get(box); if (!app.matches) return; if (!seen(box)) { if (k?.bar) k.bar.hidden = true; return; }
    if (!k) { known.set(box, k = { box, at: 0, pages: [[0, 0]], bar: null, h: 0 }); sizes.observe(box); }
    const was = k.pages[k.at][0]; box.style.paddingBottom = box.style.clipPath = ''; if (k.bar) k.bar.hidden = true;
    const inner = [...box.querySelectorAll(PAGED)].some(b => b.clientHeight > 0), full = () => box.scrollHeight > box.clientHeight + 2; // a box inside turns its own pages, and so does the verdict that covers a card
    k.pages = [[0, 0]];
    if (!inner && full()) {
      if (!('own' in box.dataset)) { if (!k.bar?.isConnected) box.after(strip(k)); k.bar.hidden = false; } // data-own: this box has its own buttons for turning
      box.scrollTop = 0; k.pages = cut(box, box.clientHeight - 4, box.getBoundingClientRect().top + box.clientTop);
      if (k.pages.length < 2 && k.bar) k.bar.hidden = true;
    }
    // The keyboard or the meaning of a word took some of the room: stay with the field, with the word, or with the first line of the page
    const moved = box.clientHeight !== k.h, field = document.activeElement?.matches('input,textarea') && box.contains(document.activeElement) ? document.activeElement : box.querySelector('.sw.on'); k.h = box.clientHeight;
    if (moved) k.at = field ? pageOf(box, k, field) : Math.max(0, k.pages.findLastIndex(p => p[0] <= was + 2)); k.at = Math.min(k.at, k.pages.length - 1);
    place(k);
  }
  function place(k) {
    const { box, pages, at } = k, n = pages.length, [from, to] = pages[at], H = box.clientHeight;
    if (n > 1) { const pad = parseFloat(getComputedStyle(box).paddingBottom), short = Math.ceil(pages[n - 1][0] + H - box.scrollHeight); if (short > 0) box.style.paddingBottom = pad + short + 'px'; }
    if (box.scrollTop !== from) box.scrollTop = from; k.top = box.scrollTop;
    box.style.clipPath = to && to - from < H - 1 ? `inset(0 0 ${H - (to - from)}px 0)` : '';
    if (k.bar && n > 1) {
      const [back, mid, on] = k.bar.children, text = n > 12 ? `<b>${at + 1}</b> of ${n}` : pages.map((_, i) => `<i${i === at ? ' class="on"' : ''}></i>`).join('');
      if (mid.innerHTML !== text) mid.innerHTML = text; mid.setAttribute('aria-label', `Page ${at + 1} of ${n}`); back.disabled = !at; on.disabled = at === n - 1;
    }
    if (k.told !== `${at}/${n}`) { k.told = `${at}/${n}`; box.dispatchEvent(new CustomEvent('page', { detail: { at, n } })); }
  }
  const fresh = box => { if (dirty.has(box) || known.get(box)?.h !== box.clientHeight) lay(box); return known.get(box); };
  function pageOf(box, k, el) { const y = el.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientTop + box.scrollTop + 2; return Math.max(0, k.pages.findLastIndex(p => p[0] <= y)); }
  function go(k, at, dir = 0) {
    if (at === k.at) return; k.at = at; place(k);
    if (dir && !still.matches) k.box.animate([{ transform: `translateX(${dir * 34}px)`, opacity: .25 }, { transform: 'none', opacity: 1 }], { duration: 170, easing: 'cubic-bezier(.22,.8,.3,1)' });
  }
  function turn(box, dir) { const k = app.matches && fresh(box); if (!k || !k.pages[k.at + dir]) return false; go(k, k.at + dir, dir); return true; }

  /* ---------- Keeping up with what changes ---------- */
  const plan = box => { dirty.add(box); frame ||= requestAnimationFrame(() => { frame = 0; for (const b of known.keys()) if (!b.isConnected) { known.delete(b); sizes.unobserve(b); } for (const b of [...dirty]) lay(b); dirty.clear(); }); };
  const sizes = new ResizeObserver(l => { if (app.matches) for (const { target } of l) if (target.clientHeight && target.clientHeight !== known.get(target)?.h) plan(target); });
  const near = t => { if (t.closest('.pgs')) return; for (let b = t.closest(PAGED); b; b = b.parentElement?.closest(PAGED)) plan(b); for (const b of t.querySelectorAll(PAGED)) plan(b); };
  const watch = new MutationObserver(l => { if (app.matches) for (const t of new Set(l.map(m => m.target.nodeType === 1 ? m.target : m.target.parentElement))) if (t) near(t); });
  const roots = [stage, document.getElementById('sheet')];
  for (const r of roots) {
    watch.observe(r, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'hidden', 'open'] });
    for (const type of ['load', 'animationend', 'toggle']) r.addEventListener(type, e => app.matches && near(e.target), true); // a picture arrived, a card stands still
    r.addEventListener('scroll', e => { const k = known.get(e.target); if (app.matches && k && Math.abs(e.target.scrollTop - k.top) > 1) e.target.scrollTop = k.top; }, true);
    r.addEventListener('focusin', e => { if (app.matches && !e.target.matches(PAGED)) show(e.target); });
    let last = 0; r.addEventListener('wheel', e => { const box = app.matches && of(e.target); if (!box || Math.abs(e.deltaY) < 8 || e.timeStamp - last < 320) return; last = e.timeStamp; turn(box, Math.sign(e.deltaY)); }, { passive: true });
  }
  document.fonts?.addEventListener?.('loadingdone', () => { for (const b of known.keys()) plan(b); });
  app.addEventListener('change', () => { for (const k of known.values()) { k.at = 0; k.bar?.remove(); k.box.style.paddingBottom = k.box.style.clipPath = ''; k.box.scrollTop = 0; sizes.unobserve(k.box); } known.clear(); near(stage); });

  /* ---------- What the app calls ---------- */
  const many = b => seen(b) && fresh(b)?.pages.length > 1;
  /* The box a swipe here turns: the one under the finger, or the only one on the screen */
  const of = el => { for (let b = el.closest(PAGED); b; b = b.parentElement?.closest(PAGED)) if (many(b)) return b; const root = el.closest('dialog,.view'); return root ? [...root.querySelectorAll(PAGED)].find(many) : null; };
  const show = el => { if (!app.matches) return false; const box = el.closest(PAGED), k = box && seen(box) && fresh(box); if (k) go(k, pageOf(box, k, el)); return true; };
  const first = box => { const k = known.get(box); if (k) { k.at = 0; k.told = ''; } if (app.matches) plan(box); else box.scrollTop = 0; };
  return { of, turn, show, first, plan, at: box => known.get(box)?.at || 0, to: (box, at) => { const k = app.matches && fresh(box); if (k) go(k, Math.min(at, k.pages.length - 1)); }, pages: box => app.matches && seen(box) ? fresh(box).pages : [] };
})();
/* Bring something into view: on a phone its page opens, on a wide screen the page scrolls there */
const bring = (el, how) => { if (el && !Pager.show(el)) el.scrollIntoView(how); };

/* Sheets have no tabs beside them, so any swipe in one turns its page */
{
  const sheet = document.getElementById('sheet'); let from = null;
  sheet.addEventListener('pointerdown', e => { from = app.matches && e.pointerType !== 'mouse' && e.isPrimary && !e.target.closest('#sheet-top,input,select,textarea') ? e : null; });
  sheet.addEventListener('pointermove', e => {
    if (!from || e.pointerId !== from.pointerId) return; const dx = e.clientX - from.clientX, dy = e.clientY - from.clientY, d = Math.abs(dx) > Math.abs(dy) ? dx : dy; if (Math.abs(d) < 34) return;
    const box = Pager.of(from.target); from = null; if (!box || !Pager.turn(box, d < 0 ? 1 : -1)) return;
    addEventListener('click', stopClick, true); addEventListener('pointerup', () => setTimeout(() => removeEventListener('click', stopClick, true), 60), { once: true });
  });
}
