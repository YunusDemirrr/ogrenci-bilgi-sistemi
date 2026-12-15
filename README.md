# Öğrenci Bilgi Sistemi

Expo SDK 58 ve React Native ile hazırlanmış ders listesi uygulaması. Ana sayfada adınızı girip karşılama mesajını görebilir, tema rengini değiştirebilirsiniz. Derslerim ekranında ders ekleyebilir, adla arayabilir ve listeyi gizleyebilirsiniz. Ad girişi kullanıcı doğrulaması yapmaz.

İlk dersler src/data/dersler.json dosyasından gelir. Yeni dersler oturum boyunca bellekte tutulur. Yenileme sırasında liste başlangıç hâline döner. Çevrimdışı destek uygulama dosyalarını saklar.

## Çalıştırma

Node.js ve Git kurulu olmalıdır. Proje klasöründe aşağıdaki komutları çalıştırın.

```sh
npm ci
npm run web
```

Expo Go için `npm start` kullanın. Kod denetimleri için `npm run lint` ve `npx tsc --noEmit` çalıştırın.

## GitHub Pages

Depo adı `ogrenci-bilgi-sistemi` olmalıdır. Ana kaynak dalını GitHub’a gönderdikten sonra `npm run deploy` çalıştırın. Pages kaynağı olarak gh-pages dalının kökünü seçin.

- app.json içindeki baseUrl, GitHub Pages alt dizinini belirler.
- public/manifest.json uygulamanın adını, simgelerini ve kendi penceresinde açılmasını tanımlar.
- scripts/yayin.cjs web çıktısını yayına hazırlar. Derslerim adresi için explore.html oluşturur ve önbelleğe girecek dosyaları listeler.
- public/sw.js ilk başarılı kurulumda dosyaları saklar. Yeni sürüm etkinleştiğinde bu uygulamanın eski önbelleğini kaldırır.

İlk ziyaret internet bağlantısı gerektirir. Çevrimdışı açılışı yayımlanan adreste test edin.
