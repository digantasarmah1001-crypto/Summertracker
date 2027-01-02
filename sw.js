/* Summer Shred service worker.
   Opens instantly: every request is answered from the copy stored on the phone, with no network wait.
   Updates: a new version of this file installs in the background and waits; the app shows
   "New version ready" and switches over only when you tap it. Bump V on every release. */
const V = '11';
const SHELL_CACHE = 'summer-shred-shell-' + V;
const RUNTIME_CACHE = 'summer-shred-runtime'; // fonts and the exercise library, kept across versions
const SHELL = ['./', 'index.html', 'app.js?v=' + V, 'manifest.webmanifest', 'icons/icon-192-v2.png', 'icons/icon-512-v2.png',
  'img/hero.jpg?v=4', 'img/pushA.jpg?v=4', 'img/pushB.jpg?v=4', 'img/pull.jpg?v=4', 'img/quadsA.jpg?v=4', 'img/quadsB.jpg?v=4', 'img/glutes.jpg?v=4', 'img/rest.jpg?v=4'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL_CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' }))))
    // first install, or coming from the old version that has no banner: take over straight away; later versions wait for the tap
    .then(() => caches.has('summer-shred-v10')).then(old => { if (old || !self.registration.active) return self.skipWaiting(); }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('summer-shred') && k !== SHELL_CACHE && k !== RUNTIME_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  if (same && (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'))) {
    e.respondWith(caches.open(SHELL_CACHE).then(c => c.match('index.html')).then(r => r || fetch(req)));
    return;
  }
  if (same && url.pathname.endsWith('/sw.js')) return; // always from the network
  e.respondWith(caches.match(req).then(hit => {
    if (hit) return hit;
    return fetch(req).then(res => {
      if (res.ok && (same || url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com'))) {
        const copy = res.clone(); caches.open(same && !url.pathname.includes('/lib/') ? SHELL_CACHE : RUNTIME_CACHE).then(c => c.put(req, copy));
      }
      return res;
    });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => cs.length ? cs[0].focus() : self.clients.openWindow('./')));
});
