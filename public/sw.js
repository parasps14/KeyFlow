// KeyFlow service worker: lets the site (and the installed app) work offline after one online visit.
const CACHE = 'keyflow-v1';
const CORE = ['/', '/icon-192.png', '/icon-512.png', '/logo.svg'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// The page sends the list of files it has already loaded, so they are stored for offline use.
self.addEventListener('message', e => {
  if (e.data?.type !== 'CACHE') return;
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(e.data.urls.map(u => c.add(u).catch(() => {})))));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, {ignoreSearch: req.mode === 'navigate'});
    const net = fetch(req).then(res => { if (res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit) return hit;                                   // cached copy first, refreshed in the background
    const res = await net;
    return res || (req.mode === 'navigate' ? await cache.match('/') : Response.error());
  }));
});
