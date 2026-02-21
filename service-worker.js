const CACHE_NAME = "kasapp-v6";

const urlsToCache = [
  "./",
  "./login.html",
  "./register.html",
  "./dashboard.html",
  "./input.html",
  "./riwayat.html",

  "./manifest.json",

  "./assets/js/api.js",
  "./assets/js/auth.js",
  "./assets/js/config.js",
  "./assets/js/dashboard.js",
  "./assets/js/input.js",
  "./assets/js/riwayat.js",

  "./assets/icon-192.png",
  "./assets/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache);
    }),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        }),
      );
    }),
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    }),
  );
});
