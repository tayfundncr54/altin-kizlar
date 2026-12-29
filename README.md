# altin-kizlar

Üç ayrı sayfa, tek ortak kod:

- `index.html`: müşteri sitesi (`/`)
- `yonetici/index.html`: yönetici paneli (`/yonetici/`)
- `personel/index.html`: dağıtım personeli (`/personel/`)
- `app.js`, `app.css`: üç sayfanın ortak kodu ve görünümü
- `kvkk/`, `on-bilgilendirme/`, `mesafeli-satis-sozlesmesi/`, `iptal-ve-iade/`: yasal metinler (düz HTML, ortak görünüm `yasal.css`). Dördünde de aynı işletme bilgileri yazar; biri değişirse hepsini değiştirin.

Her yayından önce `sh surum.sh` çalıştırın: üç sayfadaki sürüm numarasını yeniler. Yenilenmezse tarayıcılar eski kodu kullanabilir.
