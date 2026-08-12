// Kamikaze SW : remplace tout SW précédent (Workbox) et se désinstalle
// dès l'activation. Assure que l'app reprend la main directe depuis Vite
// dev sans qu'un SW résiduel intercepte les bundles.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      // Vide tous les caches workbox/precache laissés par l'ancien SW
      if (self.caches) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      // Désinstalle ce SW lui-même
      await self.registration.unregister();
      // Force un reload des onglets ouverts pour repartir sans SW
      const clients = await self.clients.matchAll({ type: "window" });
      for (const c of clients) {
        c.navigate(c.url);
      }
    })(),
  );
});
