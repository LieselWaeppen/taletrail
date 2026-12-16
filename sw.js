// Erst Netz, dann Cache: neue Fassungen kommen an, offline läuft die letzte.
const CACHE = 'taletrail-f46292ce';
const FILES = ["./","app.js","atmo.js","content.js","engine.js","icons/augen-180.png","icons/augen-192.png","icons/augen-512.png","index.html","log.js","manifest.webmanifest","persistence.js","scenes.js","selection.js","session.js","storage.js","style.css","text.js","ui/backdrop.js","ui/choices.js","ui/conversation.js","ui/dialogs.js","ui/dom.js","ui/prolog.js","ui/status.js","ui/ticker.js","view-model.js"]; // vom Build eingetragen: alle Dateien der App

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('taletrail-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true })),
  );
});
