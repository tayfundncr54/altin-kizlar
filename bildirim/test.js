const test = require("node:test"), eq = require("node:assert").deepStrictEqual;
const { bildirimMetni: b, gunAdi, kisaAd } = require("./metin");
const s = { status: "yeni", name: "Ayşe Nur Yılmaz", items: { milk5: 2 }, abs: 58, total: 1450 };
const t = (o, n) => { const r = b(o, n); return r && r.baslik; };
test("gün numarası siteyle aynı", () => { eq(gunAdi(0), "2 Kasım Pazartesi"); eq(gunAdi(58), "30 Aralık Çarşamba"); });
test("ad kısaltılır", () => { eq(kisaAd("Ayşe Nur Yılmaz"), "Ayşe Nur Y."); eq(kisaAd("Ali"), "Ali"); eq(kisaAd(""), "Müşteri"); });
test("yeni kayıtlar", () => {
  eq(b(undefined, s).metin, "Ayşe Nur Y. · 30 Aralık Çarşamba · 1.450 TL");
  eq(t(undefined, s), "Yeni sipariş"); eq(t(undefined, { ...s, replaces: "x" }), "Sipariş değişti");
  eq(b(undefined, { ...s, kind: "abone", day: 3 }).metin, "Ayşe Nur Y. · her Çarşamba");
  eq(t(undefined, { ...s, kind: "abone", link: true }), null);
  eq(t(undefined, { ...s, kind: "yorum" }), null); eq(t(undefined, { ...s, kind: "adres" }), null);
});
test("müşteri iptali bildirilir, panelin yazdıkları bildirilmez", () => {
  eq(t(s, { ...s, status: "iptal" }), "Sipariş iptal edildi");
  eq(t({ ...s, status: "alindi" }, { ...s, status: "iptal-istek" }), "Sipariş iptal edildi");
  for (const [x, y] of [["yeni", "isleniyor"], ["isleniyor", "alindi"], ["alindi", "teslim"], ["alindi", "iptal"], ["iptal-istek", "iptal-isleniyor"], ["iptal-isleniyor", "iptal"]]) eq(t({ ...s, status: x }, { ...s, status: y }), null);
  const a = { ...s, kind: "abone", status: "alindi" };
  eq(t(a, { ...a, cancelled: true }), "Abonelik iptal edildi");
  eq(t({ ...a, cancelled: true }, { ...a, cancelled: true, status: "x" }), null);
  eq(t(a, null), null);
  eq(b(a, { ...a, day: 3, active: false, chAt: 7 }), { tur: "durum7", baslik: "Abonelik durduruldu", metin: "Ayşe Nur Y. · her Çarşamba" });
  eq(t({ ...a, active: false }, { ...a, active: true }), "Abonelik yeniden başladı");
  eq(t({ ...a, active: false }, { ...a, active: false, skip: [1] }), null); eq(t(a, { ...a, active: true }), null);
  eq(t(a, { ...a, active: false, cancelled: true }), "Abonelik iptal edildi");
});
