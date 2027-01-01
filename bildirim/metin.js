/* Sipariş kaydındaki değişikliğe bakıp bildirimin ne diyeceğine karar verir. Bildirim gerekmiyorsa null döner. */
const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/* Gün numarası app.js'teki BASE ile aynı günden sayılır: 0 = 2 Kasım 2026 */
function gunAdi(abs) {
  if (!Number.isFinite(abs)) return "";
  const d = new Date(Date.UTC(2026, 10, 2 + abs));
  return d.getUTCDate() + " " + AY[d.getUTCMonth()] + " " + GUN[d.getUTCDay()];
}
/* Bildirim kilit ekranında da görünür: soyadın yalnızca ilk harfi yazılır */
function kisaAd(name) {
  const p = String(name || "").trim().slice(0, 60).split(/\s+/).filter(Boolean);
  if (!p.length) return "Müşteri";
  return p.length === 1 ? p[0] : p.slice(0, -1).join(" ") + " " + p[p.length - 1].charAt(0).toLocaleUpperCase("tr") + ".";
}
const satir = (...x) => x.filter(Boolean).join(" · ");
const tutar = (t) => (Number.isFinite(t) && t > 0 ? t.toLocaleString("tr-TR") + " TL" : "");

function bildirimMetni(once, sonra) {
  if (!sonra) return null;
  const ad = kisaAd(sonra.name), gun = gunAdi(sonra.abs), abone = sonra.kind === "abone";
  if (sonra.kind && !abone) return null; // yorum ve adres değişikliği
  if (!once) {
    if (sonra.status !== "yeni" || sonra.cancelled) return null;
    if (abone) return sonra.link ? null : { tur: "abone", baslik: "Yeni abonelik", metin: satir(ad, GUN[sonra.day] && "her " + GUN[sonra.day]) };
    if (!Object.keys(sonra.items || {}).length) return null;
    return { tur: "siparis", baslik: sonra.replaces ? "Sipariş değişti" : "Yeni sipariş", metin: satir(ad, gun, tutar(sonra.total)) };
  }
  if (abone) {
    if (sonra.cancelled) return once.cancelled ? null : { tur: "iptal", baslik: "Abonelik iptal edildi", metin: ad };
    const acik = sonra.active !== false;
    if (acik === (once.active !== false)) return null;
    /* Saat etikete girer: aynı abonelik yine durdurulursa telefon yeniden uyarır */
    return { tur: "durum" + (Number(sonra.chAt) || 0), baslik: acik ? "Abonelik yeniden başladı" : "Abonelik durduruldu", metin: satir(ad, GUN[sonra.day] && "her " + GUN[sonra.day]) };
  }
  /* Müşteri iptali: panel siparişi görmeden doğrudan "iptal", gördükten sonra "iptal-istek" olur. Panelin kendi iptali bildirilmez. */
  const iptal = once.status !== sonra.status && (sonra.status === "iptal-istek" || (once.status === "yeni" && sonra.status === "iptal"));
  return iptal ? { tur: "iptal", baslik: "Sipariş iptal edildi", metin: satir(ad, gun), yerineBak: true } : null;
}
module.exports = { bildirimMetni, gunAdi, kisaAd };
