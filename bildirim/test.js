const test = require("node:test"), eq = require("node:assert").deepStrictEqual;
const { bildirimMetni: b, gunAdi, urunSatiri } = require("./metin");
const U = [{ id: "milk5", name: "Jersey Sütü", size: "5 litrelik şişe" }, { id: "butter", name: "Tereyağı", size: "500 gram" }, { id: "egg30", name: "Yumurta", size: "30'lu viyol" }];
const s = { status: "yeni", name: "A*** Y***", items: { egg30: 2, milk5: 1 }, abs: 58, total: 1450 }, ek = { ad: "Ayşe Yılmaz", urunler: U };
const t = (o, n) => { const r = b(o, n, ek); return r && r.baslik; };
test("gün numarası siteyle aynı", () => { eq(gunAdi(0), "2 Kasım Pazartesi"); eq(gunAdi(58), "30 Aralık Çarşamba"); });
test("ürün ve miktar", () => {
  eq(urunSatiri({ egg30: 2, milk5: 1, butter: 0 }, U), "5lt Jersey Sütü x1, 30'lu Yumurta x2");
  eq(urunSatiri({ eski: 3 }, U), "Ürün x3"); eq(urunSatiri({ milk5: 1 }, undefined), "Ürün x1"); eq(urunSatiri(undefined, U), "");
});
test("yeni kayıtlar", () => {
  eq(b(undefined, s, ek), { tur: "siparis", baslik: "Yeni sipariş: Ayşe Yılmaz", metin: "5lt Jersey Sütü x1, 30'lu Yumurta x2\nTeslimat: 30 Aralık Çarşamba" });
  eq(b(undefined, { ...s, name: "" }).baslik, "Yeni sipariş: Müşteri");
  eq(t(undefined, { ...s, replaces: "x" }), "Sipariş değişti: Ayşe Yılmaz");
  eq(b(undefined, { ...s, kind: "abone", day: 3 }, ek).metin, "5lt Jersey Sütü x1, 30'lu Yumurta x2\nHer Çarşamba");
  eq(t(undefined, { ...s, kind: "abone", link: true }), null);
  eq(t(undefined, { ...s, kind: "yorum" }), null); eq(t(undefined, { ...s, kind: "adres" }), null);
});
test("müşteri iptali bildirilir, panelin yazdıkları bildirilmez", () => {
  eq(t(s, { ...s, status: "iptal" }), "Sipariş iptal edildi: Ayşe Yılmaz");
  eq(t({ ...s, status: "alindi" }, { ...s, status: "iptal-istek" }), "Sipariş iptal edildi: Ayşe Yılmaz");
  for (const [x, y] of [["yeni", "isleniyor"], ["isleniyor", "alindi"], ["alindi", "teslim"], ["alindi", "iptal"], ["iptal-istek", "iptal-isleniyor"], ["iptal-isleniyor", "iptal"]]) eq(t({ ...s, status: x }, { ...s, status: y }), null);
});
test("abonelik değişiklikleri", () => {
  const a = { ...s, kind: "abone", status: "alindi", day: 3 };
  eq(t(a, { ...a, cancelled: true, active: false }), "Abonelik iptal edildi: Ayşe Yılmaz");
  eq(t({ ...a, cancelled: true }, { ...a, cancelled: true, status: "x" }), null);
  const d = b(a, { ...a, active: false, chAt: 7 }, ek); eq([d.tur, d.baslik], ["durum7", "Abonelik durduruldu: Ayşe Yılmaz"]);
  eq(t({ ...a, active: false }, { ...a, active: true }), "Abonelik yeniden başladı: Ayşe Yılmaz");
  eq(t({ ...a, active: false }, { ...a, active: false, skip: [1] }), null); eq(t(a, { ...a, active: true }), null); eq(t(a, null), null);
});
