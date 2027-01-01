const home = self.registration.scope;
self.oninstall = (e) =>
  e.waitUntil(
    caches
      .open("spin-eagles1")
      .then((c) => c.add(home))
      .then(() => self.skipWaiting()),
  );
self.onactivate = (e) => e.waitUntil(self.clients.claim());
self.onfetch = (e) => {
  if (e.request.mode === "navigate" && e.request.url.startsWith(home))
    e.respondWith(
      (async () => {
        const c = await caches.open("spin-eagles1");
        try {
          const r = await fetch(e.request);
          if (r.ok) await c.put(home, r.clone());
          return r;
        } catch {
          return c.match(home);
        }
      })(),
    );
};
