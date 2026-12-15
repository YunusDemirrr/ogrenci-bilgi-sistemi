// Sürüm ve liste, yayın derlemesinden sonra scripts/yayin.cjs ile doldurulur.
const prefix = 'ogrenci-bilgi-sistemi-';
const cacheName = prefix + 'DEV_VERSION';
const files = [/*DOSYALAR*/];
const root = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(file => new Request(new URL(file, root), {cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(root)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const path = request.url.slice(root.length).split('?')[0];
    const page = request.mode === 'navigate' && ['', 'index.html','explore','explore/','explore.html'].includes(path);
    const hit = await cache.match(page ? root+'index.html' : request, {ignoreSearch:true});
    return hit || fetch(request);
  })());
});
