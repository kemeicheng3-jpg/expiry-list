const cachePrefix = "daoqi-shell-";
const cacheName = cachePrefix + "52";
const files = ["./", "./index.html", "./style.css", "./core.js", "./app.js", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./InterVariable.woff2"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName).map(key => caches.delete(key)))
  ).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  const cacheable = files.some(file => new URL(file, self.registration.scope).href === request.url);
  if (request.mode !== "navigate" && !cacheable) return;
  event.respondWith(fetch(request).catch(async error => {
    const cached = await caches.match(request.mode === "navigate" ? "./index.html" : request);
    if (cached) return cached;
    throw error;
  }));
});
