/* Yönetici telefonuna gelen sipariş bildirimini gösterir. Sayfa saklamaz, isteklere karışmaz. */
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("push", function (e) {
  var v = {};
  try { v = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(v.baslik || "Altın Kızlar", {
    body: v.metin || "Yönetici panelinde yeni bir hareket var.", tag: v.etiket || "genel", icon: "/personel-192.png", lang: "tr", vibrate: [200, 100, 200]
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (L) {
    var c = L.filter(function (x) { return new URL(x.url).pathname.indexOf("/yonetici/") === 0; })[0];
    return c ? c.focus() : self.clients.openWindow("/yonetici/");
  }));
});
