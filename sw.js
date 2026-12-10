// KARLED Kur iPhone web uygulaması — internetsiz açılış.
// NEDEN: iPhone cihazın kurulum ağına (internetsiz) geçince sayfa internetten gelemez; ilk açılışta saklanan
// kopyadan açılır. Dosya değişince SURUM artırılır, eski kopya silinir (kilit: karledKurIphoneWeb.test.js).
const SURUM = "karled-kur-1";
const DOSYALAR = ["./", "index.html", "manifest.webmanifest", "simge-180.png", "simge-192.png", "simge-512.png"];
self.addEventListener("install", (o) => { o.waitUntil(caches.open(SURUM).then((c) => c.addAll(DOSYALAR))); self.skipWaiting(); });
self.addEventListener("activate", (o) => {
  o.waitUntil(caches.keys().then((ad) => Promise.all(ad.filter((a) => a !== SURUM).map((a) => caches.delete(a)))));
  self.clients.claim();
});
self.addEventListener("fetch", (o) => {
  if (o.request.method !== "GET" || new URL(o.request.url).origin !== location.origin) return;
  o.respondWith(caches.match(o.request, { ignoreSearch: true }).then((k) => k || fetch(o.request)));
});
