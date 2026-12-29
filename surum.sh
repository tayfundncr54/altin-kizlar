#!/bin/sh
# Üç sayfadaki sürüm numarasını (build ve ?v=) aynı anda yeniler.
cd "$(dirname "$0")" || exit 1
# Yasal metinlerde doldurulmamış işletme bilgisi ([[UNVAN]] gibi) varken yayına çıkılmaz.
if grep -l '\[\[' kvkk/index.html on-bilgilendirme/index.html mesafeli-satis-sozlesmesi/index.html iptal-ve-iade/index.html; then
  echo "Yukarıdaki sayfalarda doldurulmamış işletme bilgisi var." >&2; exit 1
fi
b=$(date +%s)
for f in index.html yonetici/index.html personel/index.html; do
  sed -i.bak -E "s/(name=\"build\" content=\")[0-9]+/\1$b/; s/(app\.(js|css)\?v=)[0-9]+/\1$b/" "$f" && rm "$f.bak"
done
echo "$b"
