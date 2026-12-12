// نسخة بتنضّف نفسها: بتشيل كل الكاشات وتلغي تسجيل نفسها،
// عشان التطبيق يجيب آخر نسخة من النت كل مرة ومفيش نسخة قديمة تعلق.
self.addEventListener("install", () => { self.skipWaiting(); });

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach(c => { try { c.navigate(c.url); } catch (err) {} });
    } catch (err) {}
  })());
});
