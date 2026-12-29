# altin-kizlar

Üç ayrı sayfa, tek ortak kod:

- `index.html`: müşteri sitesi (`/`)
- `yonetici/index.html`: yönetici paneli (`/yonetici/`)
- `personel/index.html`: dağıtım personeli (`/personel/`)
- `app.js`, `app.css`: üç sayfanın ortak kodu ve görünümü

Her yayından önce `sh surum.sh` çalıştırın: üç sayfadaki sürüm numarasını yeniler. Yenilenmezse tarayıcılar eski kodu kullanabilir.

## Sipariş bildirimi

`bildirim/` klasörü Firebase'de çalışır (Blaze planı gerekir). GitHub'a göndermek onu yayına almaz; Google Cloud Shell'de ayrıca kurulur:

```
git clone https://github.com/tayfundncr54/altin-kizlar
cd altin-kizlar && npm --prefix bildirim ci
npx -y firebase-tools@14 deploy --only functions:bildirim --project altin-kizlar
```

Kurulum yönetici e-postasını sorar; bildirimleri yalnızca o hesap açabilir. Kurulana kadar paneldeki "Sipariş bildirimleri" kutusu görünmez.

Testler: `npm --prefix bildirim test`

## SMS'le kayıt ve şifre yenileme

`functions/` klasöründeki `setPassword`, SMS koduyla kanıtlanan numaraya müşterinin şifresini koyar. O da Cloud Shell'de ayrıca kurulur:

```
npm --prefix functions ci
npx -y firebase-tools@14 deploy --only functions:default --project altin-kizlar
```

SMS'li ekranlar şimdilik yalnızca adresin sonuna `?sms=dene` eklenince açılır (`/?sms=dene`, `/yonetici/?sms=dene`). Herkese açmak için `app.js` içindeki `SMS_ON` `true` yapılır.
