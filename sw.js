/* Altın Kızlar Dağıtım: yalnızca personel panelinden kaydedilir.
   Amaç: sayfa ve Firebase dosyaları telefonda saklansın, uygulama hızlı açılsın.
   Sipariş verileri buraya girmez; her zaman doğrudan Firebase'den gelir. */
var V = "dagitim-v2";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function put(req, res) {
  if (res && (res.ok || res.type === "opaque")) { var c = res.clone(); caches.open(V).then(function (ca) { ca.put(req, c); }); }
  return res;
}
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  var u = new URL(r.url);
  var same = u.origin === self.location.origin;
  // Firebase betikleri sürüm numaralı olduğundan değişmez: önce telefondakini kullan.
  if (u.hostname === "www.gstatic.com" && /firebasejs/.test(u.pathname)) {
    e.respondWith(caches.match(r).then(function (m) { return m || fetch(r).then(function (res) { return put(r, res); }); }));
    return;
  }
  if (!same) return; // Firestore ve harita istekleri olduğu gibi geçer
  var isPage = r.mode === "navigate" || /\.html?$/.test(u.pathname) || u.pathname === "/";
  if (isPage) {
    // Sayfa: önce ağ (hep güncel sürüm); ağ yoksa ya da çok yavaşsa telefondaki kopya.
    e.respondWith(new Promise(function (resolve) {
      var done = false;
      var t = setTimeout(function () {
        caches.match(r, { ignoreSearch: true }).then(function (m) { if (m && !done) { done = true; resolve(m); } });
      }, 3500);
      fetch(r, { cache: "no-cache" }).then(function (res) { clearTimeout(t); if (!done) { done = true; resolve(put(r, res)); } else put(r, res); })
        .catch(function () { clearTimeout(t); caches.match(r, { ignoreSearch: true }).then(function (m) { if (!done) { done = true; resolve(m || Response.error()); } }); });
    }));
    return;
  }
  // Simgeler ve bildirim dosyası: telefondakini göster, arkada yenile.
  e.respondWith(caches.match(r).then(function (m) {
    var f = fetch(r).then(function (res) { return put(r, res); }).catch(function () { return m; });
    return m || f;
  }));
});
