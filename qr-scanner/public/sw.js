// Service Worker simples para cache estático (Cache-first)
const CACHE_NAME = "pwa-qr-cache-v1";
const URLsToCache = [
  "/",
  "/index.html",
  "/favicon.ico",
  "/manifest.json",
  "/assets/main.js" // ajuste conforme output do seu build (vite)
];

// instalacao
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(URLsToCache).catch((err) => {
        console.warn("Cache addAll falhou:", err);
      });
    })
  );
  self.skipWaiting();
});

// ativacao
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) return caches.delete(key);
        })
      )
    )
  );
  return self.clients.claim();
});

// fetch
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((resp) => {
        // opcional: adicionar ao cache dinâmico
        return resp;
      });
    })
  );
});
