// Service worker · A.D. Pliego · Entrenador · versión 202611271959
const CACHE = 'adp-entrenador-202611271959';
const ARCHIVOS = ["./", "./index.html", "./manifest.webmanifest", "../icons/entrenador-192.png", "../icons/entrenador-512.png", "../icons/entrenador-180.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('adp-entrenador-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Primero la copia guardada (funciona sin conexión) y, en segundo plano, se actualiza para la próxima vez.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardada = await c.match(e.request, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => guardada);
    return guardada || red;
  }));
});
