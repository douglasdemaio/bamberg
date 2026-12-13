// Bamberg Quest service worker — offline support for the quest and the guide.
// Bump CACHE when shipping changes so old copies are dropped.
const CACHE = 'bamberg-quest-2026-12-13';
const SHELL = [
  '/',
  '/index.html',
  '/about.html',
  '/beyond.html',
  '/collection.html',
  '/impressum.html',
  '/datenschutz.html',
  '/party.html',
  '/passport.html',
  '/plan.html',
  '/site.html',
  '/trail.html',
  '/trails.html',
  '/404.html',
  '/css/style.css',
  '/js/game.js',
  '/js/i18n.js',
  '/js/shared.js',
  '/js/beyond.js',
  '/js/linienpass.js',
  '/data/sites.json',
  '/data/trails.json',
  '/data/transit.json',
  '/i18n/all.json',
  '/logo.png',
  '/favicon.svg',
  '/og-image.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      // One bad URL must not abort the whole install.
      .then(cache => Promise.all(SHELL.map(url => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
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
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Matomo, Spreadshirt, maps: leave alone.

  // Pages: network first so a fresh deploy is picked up, cache as offline fallback.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then(cache => cache.put(request, clone));
          }
          return response;
        })
        .catch(() =>
          caches.match(request).then(cached => cached || caches.match('/index.html'))
        )
    );
    return;
  }

  // Static assets and data: serve from cache, refresh in the background.
  event.respondWith(
    caches.match(request).then(cached => {
      const network = fetch(request)
        .then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then(cache => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
