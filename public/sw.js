/* Offline-first service worker.
 * Statik varlıkları ve yerel acil durum ses dosyalarını önbelleğe alır.
 * Acil durumun temel ses işlevi internet bağımlılığı taşımaz.
 */
const CACHE = 'acil-durum-v1';
// GitHub Pages alt dizin yayını (ör. /acil-durum-tahliye/) ile uyumlu ana sayfa yedeği.
const BASE = '/acil-durum-tahliye/';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Aynı origin dışı istekleri önbelleğe alma.
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached || caches.match(`${BASE}index.html`));
      return cached || network;
    })
  );
});
