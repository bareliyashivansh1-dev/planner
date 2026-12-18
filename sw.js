// Offline cache: network first, falls back to the last copy. Bump V when you change files.
const V = 'si-tracker-v1';
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', 'index.html', 'icon.svg']))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))));
addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('index.html')))); });
