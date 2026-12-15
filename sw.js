// Sürüm ve liste, yayın derlemesinden sonra scripts/yayin.cjs ile doldurulur.
const prefix = 'ogrenci-bilgi-sistemi-';
const cacheName = prefix + 'b557c85fb4f3';
const files = ["./_expo/static/css/animated-icon.module-eec65aa47fc61787231f45ae14d688f6.css","./_expo/static/js/web/__common-fad5144e3707b8ca0395c3f0d6a4c0a1.js","./_expo/static/js/web/__expo-metro-runtime-9f1a7b6acd20011e290bc79f0164ae37.js","./_expo/static/js/web/_layout-77d0200e4ec23d27c0604bee2dfe907c.js","./_expo/static/js/web/entry-fbdd8c89cea2a3632935a5d197202f24.js","./_expo/static/js/web/explore-e9aac8e17bfbe65da2c9ac2be2637d47.js","./_expo/static/js/web/index-70057e068ba7fdaabea3bbb8dbc1b062.js","./assets/assets/images/expo-logo.5ee5db91d59518c45ebcc99a2f5afc57.png","./assets/assets/images/logo-glow.dbca075a49dc45e550c5d2e3e9601039.png","./assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png","./assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png","./assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png","./assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png","./assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png","./assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png","./assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png","./assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png","./assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png","./favicon.ico","./icon-192.png","./icon-512.png","./index.html","./manifest.json","./metadata.json"];
const root = self.registration.scope;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    // İki ekran için gerekli HTML, JS ve CSS dosyalarını sakla.
    // Expo'nun isteğe bağlı görselleri kurulumu engellemesin.
    const core = files.filter(file => /\.(js|css)$/i.test(file));
    const urls = [root, ...core.map(file => new URL(file, root).href)];
    await Promise.all(urls.map(async url => {
      const response = await fetch(url, {cache: 'reload'});
      if (!response.ok) throw new Error('Önbelleğe alınamadı ' + response.status + ' ' + url);
      await cache.put(url, response);
    }));
    await Promise.allSettled(['manifest.json', 'icon-192.png', 'icon-512.png', 'favicon.ico']
      .map(file => cache.add(new URL(file, root).href)));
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
    const hit = await cache.match(page ? root : request, {ignoreSearch:true});
    return hit || fetch(request);
  })());
});
