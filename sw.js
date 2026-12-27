const CACHE = 'gsr-v27';
const ASSETS = [
  './',
  './index.html',
  './css/site.css',
  './css/texting.css',
  './css/city.css',
  './js/patterns-1.js',
  './js/patterns-2.js',
  './js/patterns-3.js',
  './js/words.js',
  './js/stories.js',
  './js/stories-2.js',
  './js/examples.js',
  './js/meet.js', './js/meet-2.js',
  './js/words-2.js',
  './js/sentences.js',
  './js/literal.js',
  './js/prints.js',
  './js/merge.js',
  './js/engine.js', './js/fixes.js',
  './js/learn.js',
  './js/forge.js',
  './js/dialogs.js',
  './js/path.js',
  './js/path-2.js',
  './js/path-3.js',
  './js/path-4.js',
  './js/drills.js',
  './js/checkups.js',
  './js/assess.js',
  './js/fluency.js',
  './js/books.js',
  './books/baeume.json',
  './books/botschaft.json',
  './books/brei.json',
  './books/dorf.json',
  './books/fabel.json',
  './books/galerie.json',
  './books/gesetz.json',
  './books/grossvater.json',
  './books/hinausschaun.json',
  './books/indianer.json',
  './books/odradek.json',
  './books/schluessel.json',
  './books/spaziergang.json',
  './books/sterntaler.json',
  './books/verwandlung.json',
  './books/words.json',
  './js/casual.js',
  './js/course.js',
  './js/daily.js',
  './js/chats.js',
  './js/city.js', './js/city-draw.js', './js/city-map.js', './js/city-ground.js', './js/city-old.js', './js/city-lanes.js', './js/city-wild.js', './js/city-parts.js', './js/city-live.js', './js/city-station.js', './js/city-green.js', './js/city-culture.js', './js/city-craft.js', './js/city-far.js', './js/city-talk.js', './js/city-folk.js', './js/city-rides.js',
  './js/texting.js',
  './js/shell.js', './js/pager.js', './js/phone.js',
  './js/city-paint.js', './js/city-worker.js', './js/city-gl.js', './js/city-life.js', './js/city-view.js',
  './js/app.js',
  './favicon.svg',
  './icon-192.png',
  './icon-512.png',
  './manifest.webmanifest',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.startsWith('/api/')) return;

  if (url.origin === location.origin) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
    );
    return;
  }

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then(hit => {
        const fetched = fetch(req).then(res => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then(cache => cache.put(req, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || fetched;
      })
    );
  }
});
