// Service Worker — cache tout ce qu'il faut pour le mode hors-ligne
const CACHE_NAME = 'hsk-trainer-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './hsk-content.js',
  './icon-192.png',
  './icon-512.png',
  // CDN libs (mises en cache à la 1ère visite, puis dispo offline)
  'https://unpkg.com/react@18/umd/react.production.min.js',
  'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
  'https://unpkg.com/@babel/standalone/babel.min.js',
  'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600&family=Noto+Sans+SC:wght@300;400;500;700&display=swap',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS).catch(err => {
        console.warn('Some assets failed to cache:', err);
        // Continue malgré les erreurs (certains CDN peuvent bloquer)
      }))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter(n => n !== CACHE_NAME).map(n => caches.delete(n)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // Stratégie : cache-first, fallback réseau, puis re-cache pour la prochaine fois
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // Mettre en cache les réponses valides
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        // Si tout échoue, on retourne au moins l'index
        return caches.match('./index.html');
      });
    })
  );
});
