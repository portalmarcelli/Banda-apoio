/* Service worker: guarda o app e a bateria acústica no aparelho para funcionar offline. */
const CACHE = 'banda-apoio-v4';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'drums/acoustic/kit.json'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    const kit = await (await c.match('drums/acoustic/kit.json')).json();
    const files = [];
    for (const p of Object.values(kit.pieces)) for (const l of p.layers) for (const f of l) files.push('drums/acoustic/' + f);
    await c.addAll(files);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Página principal: rede primeiro (pega atualizações), cache se estiver offline.
  if (e.request.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await fetch(e.request);
        if (res.ok) { const c = await caches.open(CACHE); c.put('index.html', res.clone()); }
        return res;
      } catch (err) { return (await caches.match('index.html')) || Response.error(); }
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = await caches.match(e.request, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const c = await caches.open(CACHE); c.put(e.request, res.clone());
      }
      return res;
    } catch (err) {
      if (e.request.mode === 'navigate') return caches.match('index.html');
      throw err;
    }
  })());
});
