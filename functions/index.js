/* SMS koduyla kanıtlanmış numaraya müşteri şifresi koyar: ilk kayıt da şifre yenileme de buradan geçer.
   Site önce Firebase telefon doğrulamasını yapar, aldığı kimlik belgesini buraya yollar. */
const { onRequest } = require("firebase-functions/v2/https");
const { initializeApp } = require("firebase-admin/app");
const { getAuth } = require("firebase-admin/auth");
initializeApp();

const DOMAIN = "@musteri.altinkizlar.app";
const FRESH_SEC = 15 * 60;

exports.setPassword = onRequest(
  { region: "europe-west1", maxInstances: 3, invoker: "public", cors: ["https://altinkizlarjerseysut.com", "https://www.altinkizlarjerseysut.com"].concat(process.env.FUNCTIONS_EMULATOR ? [/127\.0\.0\.1/] : []) },
  async (req, res) => {
    const fail = (code, error) => res.status(code).json({ error });
    if (req.method !== "POST") return fail(405, "method");
    const auth = getAuth(), body = req.body || {}, password = body.password;
    let tok;
    try { tok = await auth.verifyIdToken(String(req.get("authorization") || "").replace(/^Bearer /, "")); } catch (e) { return fail(401, "token"); }
    const m = /^\+90(5\d{9})$/.exec(tok.phone_number || "");
    if (!m || tok.firebase.sign_in_provider !== "phone") return fail(403, "phone");
    if (Date.now() / 1000 - tok.auth_time > FRESH_SEC) return fail(403, "expired");
    if (typeof password !== "string" || password.length < 6 || password.length > 100) return fail(400, "password");
    try {
      const email = m[1] + DOMAIN;
      let uid = null;
      try { uid = (await auth.getUserByEmail(email)).uid; } catch (e) { if (e.code !== "auth/user-not-found") throw e; }
      /* Hesap yoksa bu tarayıcıdaki adsız oturum hesaba çevrilir: üyeliksiz verdiği siparişler kaybolmaz */
      if (!uid && body.anonToken) {
        try { const a = await auth.verifyIdToken(String(body.anonToken)); if (a.firebase.sign_in_provider === "anonymous") uid = a.uid; } catch (e) {}
      }
      uid = uid || tok.uid;
      /* Numara tek hesapta durabilir: SMS ile açılan geçici hesap silinip numara asıl hesaba geçer */
      if (uid !== tok.uid) await auth.deleteUser(tok.uid);
      await auth.updateUser(uid, { email, password, emailVerified: true, phoneNumber: tok.phone_number });
      await auth.revokeRefreshTokens(uid);
      return res.json({ ok: true });
    } catch (e) { console.error("setPassword", e.code || e); return fail(500, "server"); }
  });
