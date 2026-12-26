/* The painter's own thread. js/city-gl.js starts it and sends orders, it sends pictures back. The city itself comes with the first message, because this thread has no page and no words */
/* The letters on the signs. A page shares its fonts with nobody, so they are fetched once more; they come from the browser's store */
async function letters(href) {
  if (!href || !self.FontFace || !self.fonts) return; const css = await (await fetch(href)).text(), l = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].map(m => m[1]).filter(b => /'Vollkorn'/.test(b) && /unicode-range:[^;]*U\+0000-00FF/i.test(b));
  await Promise.all(l.map(async b => { const at = n => b.match(new RegExp(n + ':\\s*([^;]+)'))?.[1].trim(), f = new FontFace('Vollkorn', at('src').match(/url\([^)]*\)/)[0], { weight: at('font-weight') || '400', style: at('font-style') || 'normal' }); await f.load(); self.fonts.add(f); }));
}
onmessage = async ({ data: m }) => {
  if (m.files) { self.CITY = m.city; if (m.files.length) importScripts(...m.files); let late = false; const f = letters(m.font).then(() => late && postMessage({ letters: 1 }), () => { }); await Promise.race([f, new Promise(r => setTimeout(r, 700))]); late = true; CityPaint.plan(); postMessage({ ready: 1 }); return; }
  const r = CityPaint.run(m.job), move = [], bits = r.bits.map(({ cv, ...b }) => { const pic = cv.transferToImageBitmap(); move.push(pic); return { ...b, pic, pw: pic.width, ph: pic.height }; }); postMessage({ key: m.key, bits, info: r.info }, move);
};
