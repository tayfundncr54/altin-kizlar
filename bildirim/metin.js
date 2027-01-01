/* Sipariş kaydındaki değişikliğe bakıp bildirimin ne diyeceğine karar verir. Bildirim gerekmiyorsa null döner. */
const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

/* Gün numarası sitedeki BASE ile aynı günden sayılır: 0 = 2 Kasım 2026 */
function gunAdi(abs) {
  if (!Number.isFinite(abs)) return "";
  const d = new Date(Date.UTC(2026, 10, 2 + abs));
  return d.getUTCDate() + " " + AY[d.getUTCMonth()] + " " + GUN[d.getUTCDay()];
}
/* Boyut önde yazılır, sitedeki subPN ile aynı: "5lt Jersey Sütü", "30'lu Yumurta" */
function urunAdi(p) {
  return (String(p.size || "").replace(" şişe", "").replace(" viyol", "").replace(/\s*litre(lik)?(?=\s|$)/i, "lt") + " " + (p.name || "")).trim();
}
function urunSatiri(items, urunler) {
  const kalan = { ...(items || {}) }, out = [], ekle = (ad, n) => { if (Number(n) > 0) out.push(ad + " x" + Number(n)); };
  for (const p of urunler || []) { ekle(urunAdi(p), kalan[p.id]); delete kalan[p.id]; }
  for (const k of Object.keys(kalan).slice(0, 10)) ekle("Ürün", kalan[k]); // listede artık olmayan ürün
  return out.join(", ").slice(0, 300);
}

/* ek: { ad, urunler }. Sipariş kaydındaki ad kayıtlı müşterilerde gizlidir ("A*** Y***"), gerçek ad ayrıca verilir. */
function bildirimMetni(once, sonra, ek = {}) {
  if (!sonra) return null;
  const abone = sonra.kind === "abone", gun = gunAdi(sonra.abs), hafta = GUN[sonra.day];
  if (sonra.kind && !abone) return null; // yorum ve adres değişikliği
  const ad = String(ek.ad || sonra.name || "").trim().slice(0, 60) || "Müşteri";
  const metin = [urunSatiri(sonra.items, ek.urunler), abone ? hafta && "Her " + hafta : gun && "Teslimat: " + gun].filter(Boolean).join("\n");
  const b = (tur, baslik, x) => ({ tur, baslik: baslik + ": " + ad, metin, ...x });
  if (!once) {
    if (sonra.status !== "yeni" || sonra.cancelled) return null;
    if (abone) return sonra.link ? null : b("abone", "Yeni abonelik");
    if (!Object.keys(sonra.items || {}).length) return null;
    return b("siparis", sonra.replaces ? "Sipariş değişti" : "Yeni sipariş");
  }
  if (abone) {
    if (sonra.cancelled) return once.cancelled ? null : b("iptal", "Abonelik iptal edildi");
    const acik = sonra.active !== false;
    if (acik === (once.active !== false)) return null;
    /* Saat etikete girer: aynı abonelik yine durdurulursa telefon yeniden uyarır */
    return b("durum" + (Number(sonra.chAt) || 0), acik ? "Abonelik yeniden başladı" : "Abonelik durduruldu");
  }
  /* Müşteri iptali: panel siparişi görmeden doğrudan "iptal", gördükten sonra "iptal-istek" olur. Panelin kendi iptali bildirilmez. */
  const iptal = once.status !== sonra.status && (sonra.status === "iptal-istek" || (once.status === "yeni" && sonra.status === "iptal"));
  return iptal ? b("iptal", "Sipariş iptal edildi", { yerineBak: true }) : null;
}
module.exports = { bildirimMetni, gunAdi, urunSatiri };
