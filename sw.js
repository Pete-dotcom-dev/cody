// Keeps the whole game on this phone and always plays from that copy.
const CACHE = 'cody-1';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(caches.open(CACHE).then(c => c.match('./')).then(r => r || fetch(e.request)));
});
