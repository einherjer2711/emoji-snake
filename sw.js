// Service Worker — Emoji Snake
// Cached alle nötigen Dateien beim ersten Aufruf → danach offline spielbar

const CACHE = 'emoji-snake-v1';
const FILES = [
  './',
  './index.html',
  './manifest.json'
];

// Installieren: alle Dateien cachen
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(FILES))
  );
  self.skipWaiting();
});

// Aktivieren: alten Cache löschen
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: zuerst Cache, dann Netzwerk
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
