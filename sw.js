// Numune X — çevrimdışı çalışma
// Uygulamayı güncelleyince SURUM değerini değiştir; tabletler bir sonraki açılışta yeni sürümü alır.
const SURUM = 'numunex-v19';
const DOSYALAR = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  // Toprak istasyonu mikroskop fotoğrafları (vaka filmi)
  './img/mik-pamuk.jpg',
  './img/mik-findik-zar.jpg',
  './img/mik-findik-ic.jpg',
  './img/mik-cay.jpg',
  './img/mik-incir-ic.jpg',
  './img/mik-incir-dis.jpg',
  './img/mik-gul.jpg',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SURUM).then(c => Promise.allSettled(DOSYALAR.map(f => c.add(f)))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SURUM).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Önce önbellekten ver, arka planda internetten tazele
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(onbellek => {
      const ag = fetch(e.request).then(cevap => {
        if (cevap && cevap.ok) caches.open(SURUM).then(c => c.put(e.request, cevap.clone()));
        return cevap;
      }).catch(() => onbellek);
      return onbellek || ag;
    })
  );
});
