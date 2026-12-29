/* MAHADEV AI TRADER · Service Worker · V61.50 PWA */
const CACHE_NAME = 'mahadiv-ai-trader-v61-50';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-180.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  // Network-first for API / live data; cache-first for app shell
  const url = new URL(req.url);
  const isAppShell =
    url.origin === self.location.origin &&
    (url.pathname.endsWith('.html') ||
      url.pathname.endsWith('.webmanifest') ||
      url.pathname.includes('/icons/') ||
      url.pathname.endsWith('/') ||
      url.pathname.endsWith('sw.js'));

  if (isAppShell) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetchPromise = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const clone = res.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
            }
            return res;
          })
          .catch(() => cached);
        return cached || fetchPromise;
      })
    );
  }
  // Live Twelve Data API & WebSocket: let browser handle (no SW interference)
});
