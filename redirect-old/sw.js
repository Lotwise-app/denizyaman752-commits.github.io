/* Old Lotwise host – unregister and clear caches, then leave. */
self.addEventListener('install', function (e) {
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    try {
      await self.registration.unregister();
    } catch (err) {}
    try {
      var clientsList = await self.clients.matchAll({ type: 'window' });
      clientsList.forEach(function (c) {
        try { c.navigate(c.url); } catch (err) {}
      });
    } catch (err) {}
  })());
});
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).catch(function () { return Response.error(); }));
});
