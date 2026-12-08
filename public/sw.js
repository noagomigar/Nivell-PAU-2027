// Service Worker preparat per a PWA — Nivell PAU 2027 (TEC-02 / O-01)
const CACHE_NAME = 'nivell-pau-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Estratègia bàsica de xarxa per defecte mentre es resol O-01 (precache vs on-demand)
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
