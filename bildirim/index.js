/* Yeni sipariş, abonelik ve iptalleri yöneticinin telefonuna bildirir. Yönetici paneli kapalıyken de çalışır.
   Siparişi işlemez; onu yine yönetici paneli yapar. */
const crypto = require("crypto");
const { onRequest } = require("firebase-functions/v2/https");
const { onDocumentWritten } = require("firebase-functions/v2/firestore");
const { defineString } = require("firebase-functions/params");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
const { getFirestore } = require("firebase-admin/firestore");
const webpush = require("web-push");
const { bildirimMetni } = require("./metin");
initializeApp();

const YONETICI = defineString("YONETICI_EPOSTA", { description: "Yönetici paneline girdiğiniz e-posta adresi" });
const REGION = "europe-west1", SITE = "https://altinkizlarjerseysut.com";
const cihazlar = () => getFirestore().collection("bildirimcihaz");

/* Gönderim anahtarı ilk kullanımda bir kez üretilir ve saklanır; değişirse kayıtlı telefonlar bildirim alamaz */
let anahtar = null;
async function anahtarAl() {
  if (anahtar) return anahtar;
  const db = getFirestore(), ref = db.doc("bildirimayar/anahtar");
  anahtar = await db.runTransaction(async (tx) => {
    const d = await tx.get(ref);
    if (d.exists) return d.data();
    const k = webpush.generateVAPIDKeys();
    tx.set(ref, k);
    return k;
  });
  return anahtar;
}

async function gonder(docs, veri) {
  const k = await anahtarAl();
  const sonuc = await Promise.all(docs.map(async (d) => {
    try {
      await webpush.sendNotification(d.data().abonelik, JSON.stringify(veri), {
        vapidDetails: { subject: SITE, publicKey: k.publicKey, privateKey: k.privateKey }, TTL: 86400, urgency: "high", timeout: 15000,
      });
      return true;
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) await d.ref.delete(); // izin geri alınmış
      else console.error("bildirim gönderilemedi", e.statusCode || e.message);
      return false;
    }
  }));
  return sonuc.filter(Boolean).length;
}

/* Müşterinin gerçek adı ve ürün listesi. Okunamazsa bildirim yine gider, yalnızca eksik bilgiyle. */
async function ekBilgi(w) {
  const db = getFirestore(), oku = async (yol) => (await db.doc(yol).get()).data() || {};
  const adBul = async () => {
    const tel = String(w.phone || "").replace(/\D/g, "").slice(-10);
    const cid = w.cid || (tel.length === 10 ? (await oku("phonebook/" + tel)).cid : "");
    return cid && !String(cid).includes("/") ? (await oku("customers/" + cid)).name : "";
  };
  const hata = (e) => { console.error("bildirim bilgisi okunamadı", e.code || e.message); };
  const [ad, site] = await Promise.all([adBul().catch(hata), oku("public/site").catch(hata)]);
  return { ad, urunler: (site && site.products) || [] };
}

exports.siparisBildir = onDocumentWritten({ document: "weborders/{id}", region: REGION, maxInstances: 3 }, async (event) => {
  const once = event.data.before.data(), sonra = event.data.after.data();
  let m = bildirimMetni(once, sonra);
  if (!m) return;
  const db = getFirestore(), id = event.params.id;
  /* Sipariş değiştirilince eskisi iptal olur; "Sipariş değişti" bildirimi zaten gider */
  if (m.yerineBak && !(await db.collection("weborders").where("replaces", "==", id).limit(1).get()).empty) return;
  const c = await cihazlar().get();
  /* Aynı olay iki kez gelebilir: etiket aynı olduğundan telefonda tek bildirim kalır */
  if (c.empty) return;
  m = bildirimMetni(once, sonra, await ekBilgi(sonra));
  await gonder(c.docs, { baslik: m.baslik, metin: m.metin, etiket: m.tur + "-" + id });
});

exports.bildirimKayit = onRequest(
  { region: REGION, maxInstances: 3, invoker: "public", cors: [SITE, "https://www.altinkizlarjerseysut.com"].concat(process.env.FUNCTIONS_EMULATOR ? [/127\.0\.0\.1/] : []) },
  async (req, res) => {
    const hata = (kod, error) => res.status(kod).json({ error });
    if (req.method !== "POST") return hata(405, "method");
    let tok;
    try { tok = await getAuth().verifyIdToken(String(req.get("authorization") || "").replace(/^Bearer /, "")); } catch (e) { return hata(401, "token"); }
    if (!tok.email || tok.email.toLowerCase() !== YONETICI.value().trim().toLowerCase()) return hata(403, "yetki");
    const b = req.body || {};
    try {
      if (b.islem === "anahtar") return res.json({ anahtar: (await anahtarAl()).publicKey });
      const a = b.abonelik || {}, k = a.keys || {};
      if (typeof a.endpoint !== "string" || !/^https:\/\//.test(a.endpoint) || a.endpoint.length > 1000 || typeof k.p256dh !== "string" || typeof k.auth !== "string") return hata(400, "abonelik");
      const ref = cihazlar().doc(crypto.createHash("sha256").update(a.endpoint).digest("hex"));
      if (b.islem === "kapat") { await ref.delete(); return res.json({ ok: true }); }
      if (b.islem === "ac") { await ref.set({ abonelik: { endpoint: a.endpoint, keys: { p256dh: k.p256dh, auth: k.auth } }, at: Date.now() }); return res.json({ ok: true }); }
      if (b.islem === "deneme") {
        const d = await ref.get();
        if (!d.exists) return hata(404, "kayit");
        return (await gonder([d], { baslik: "Deneme bildirimi", metin: "Bildirimler bu cihazda çalışıyor.", etiket: "deneme" })) ? res.json({ ok: true }) : hata(502, "gonderim");
      }
      return hata(400, "islem");
    } catch (e) { console.error("bildirimKayit", e.code || e); return hata(500, "sunucu"); }
  });
