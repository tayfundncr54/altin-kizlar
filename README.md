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
