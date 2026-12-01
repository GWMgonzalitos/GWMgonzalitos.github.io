/* La app vieja usaba este service worker para guardar copias. Este lo apaga y borra esas copias
   para que todos los teléfonos carguen la app nueva. */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
