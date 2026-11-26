# Mobil Programlama — Hafta 10: E-Ticaret Uygulaması (API Tabanlı)

**Öğrenci:** Hussam Al Sleem  
**Öğrenci No:** 2210238518  
**Ders:** Mobil Programlama  
**Konu:** React Native ve Expo Router ile REST API Veri Çekme, Dinamik Rota ve Context API ile Sepet Yönetimi  

---

## 📌 Proje Hakkında
Bu proje, **React Native** ve **Expo Router** kullanılarak geliştirilmiş, gerçek bir REST API'den (**DummyJSON Products API**) ürün verilerini çeken, seçilen ürünün detaylarını dinamik rota parametresiyle gösteren ve **Context API** ile sayfalar arasında ortak sepet durumunu yöneten üç sayfalı modern bir mobil e-ticaret uygulamasıdır.

Projeye TypeScript yerine sade JavaScript (`.js`) mimarisi uygulanmış olup Expo'nun dosya tabanlı yönlendirme yapısı (`expo-router`) kullanılmıştır.

---

## 🚀 Karşılanan Gereksinimler ve Mimarisi

### 1. Dosya Tabanlı Yönlendirme (Expo Router)
- `app/_layout.js`: Tüm uygulamayı sarmalayan `Stack` navigasyon ve küresel state'i dağıtan `SepetProvider`.
- `app/index.js` (`/`): DummyJSON API'sinden 20 ürünü listeleyen, yüklenme/hata durumlarını yöneten, arama çubuğu ve anlık sepet ürün sayacı içeren ana ekran.
- `app/urun/[id].js` (`/urun/:id`): `useLocalSearchParams` ile URL'den gelen `id` parametresini okuyup ürün detaylarını dinamik getiren, Fragment `<>...</>` yapısıyla Stack başlığını ve içeriği sarmalayan detay ekranı.
- `app/sepet.js` (`/sepet`): Sepetteki ürünlerin listelendiği, miktar artırma/azaltma, silme ve toplam tutar hesaplama işlemlerini barındıran sepet ekranı.

### 2. Yeniden Kullanılabilir Bileşenler (Reusable Components)
- `components/UrunKarti.js`: Ürün görseli, başlığı, puanı, kategorisi ve fiyatını listeleyen kart bileşeni (`props` ile veri aktarımı).

### 3. Küresel Durum Yönetimi (Context API & Custom Hook)
- `context/SepetContext.js`:
  - `createContext`: Paylaşımlı sepet context'ini oluşturur.
  - `SepetProvider`: Sepet dizisi state'ini (`useState`), `sepeteEkle`, `urunSil`, `adetArtir`, `adetAzalt` fonksiyonlarını ve `reduce` ile anlık hesaplanan `toplamTutar` ve `toplamAdet` değerlerini tüm sayfalara sunar.
  - `useSepet`: Context'e her bileşenden pratikçe erişim sağlayan özel Custom Hook (`useContext(SepetContext)`).
  - Değişmezlik (Immutability): State güncellemelerinde spread operatörü (`...`) kullanılarak doğrudan mutasyon engellenmiştir.

### 4. REST API Entegrasyonu
- `fetch` ve `async/await` ile `https://dummyjson.com/products?limit=20` adresinden asenkron ürün çekme.
- `useEffect` Hook'u ile bileşen ilk yüklendiğinde API isteğini tetikleme ve cleanup fonksiyonu ile asenkron sızıntıları önleme.

---

## 🎯 Tamamlanan Öğrenci Görevleri

1. **Görev 1 (Ürün Kartına Puan Bilgisi Eklendi):**  
   `components/UrunKarti.js` bileşeninde API'den dönen gerçek `urun.rating` puanı ve kategori rozeti kart tasarımına entegre edilmiştir (⭐ 4.94 vb.).
2. **Görev 2 (Sepet Butonunda Toplam Adet Gösterimi):**  
   `app/index.js` sayfasında `useSepet()` hook'u ile `toplamAdet` state'ine bağlanılmış ve üst bardaki butonda anlık olarak `Sepetim (X)` şeklinde gösterilmiştir.
3. **Görev 3 (İndirimli Fiyat Hesaplama ve Gösterimi):**  
   `app/urun/[id].js` detay sayfasında API'den gelen `discountPercentage` oranı kullanılarak indirimli fiyat matematiksel formülle hesaplanmış:
   $$\text{İndirimli Fiyat} = \text{Fiyat} \times \left(1 - \frac{\text{İndirim Oranı}}{100}\right)$$
   Orijinal fiyatın üzeri çizilmiş, indirim rozeti (% İndirim) ve tasarruf miktarı kullanıcıya sunulmuştur.
4. **Görev 4 / Ek Çalışma (Ürün Arama Özelliği):**  
   Ana sayfaya `TextInput` tabanlı ürün arama özelliği eklenerek `https://dummyjson.com/products/search?q={sorgu}` uç noktası üzerinden anlık filtreleme sağlanmıştır.

---

## 🧪 Test Senaryoları ve Doğrulama

| No | İşlem / Test Adımı | Beklenen Sonuç | Durum |
|---|---|---|---|
| **T1** | Uygulama açılışı ve API isteği | DummyJSON'dan ürünler çekilir, yükleniyor göstergesi biter, liste ekrana gelir | ✅ Başarılı |
| **T2** | Ürün arama testi | Arama çubuğuna yazılan sorguya göre API filtrelenmiş ürünleri getirir | ✅ Başarılı |
| **T3** | Dinamik rotaya geçiş (`/urun/[id]`) | Kart tıklanınca ilgili ürünün ID'siyle detay sayfası açılır ve bilgiler yüklenir | ✅ Başarılı |
| **T4** | İndirim hesaplama kontrolü | Ürün detayında normal fiyat, indirim oranı ve indirimli tutar doğru hesaplanır | ✅ Başarılı |
| **T5** | Sepete ekleme | "Sepete Ekle" butonuna basıldığında ürün Context'e yazılır ve `/sepet` açılır | ✅ Başarılı |
| **T6** | Miktar artırma / azaltma | + ve − butonlarıyla miktar güncellenir, toplam tutar anında yeniden hesaplanır | ✅ Başarılı |
| **T7** | Ürün silme | "Ürünü Sil" butonuna basıldığında ürün sepetten çıkarılır ve toplam güncellenir | ✅ Başarılı |
| **T8** | Boş sepet durumu | Sepette ürün kalmadığında "Sepetiniz boş" uyarısı ve "Alışverişe Dön" butonu görünür | ✅ Başarılı |
| **T9** | Ana sayfa sayaç senkronizasyonu | Sepetteki değişiklikler `app/index.js` sayfasındaki `Sepetim (X)` butonuna anında yansır | ✅ Başarılı |

---

## 📱 Ekran Görüntüleri

Uygulamanın çalışan arayüzüne ait ekran görüntüleri:

- **1. Ürün Listeleme Ekranı (`app/index.js`):** API'den çekilen ürünler, arama çubuğu ve güncel sepet sayacı.
- **2. Ürün Detay Ekranı (`app/urun/[id].js`):** Dinamik URL parametresiyle gelen ürün, indirim hesaplama alanı ve sepete ekleme aksiyonu.
- **3. Sepet Ekranı (`app/sepet.js`):** Eklenen ürünler, miktar kontrolleri, anlık toplam tutar ve boş sepet görünümü.

*(Birleştirilmiş yüksek çözünürlüklü ekran görüntüsü teslim formuna yüklenen `Hafta10_Ekran_Goruntuleri.png` dosyasında yer almaktadır.)*

---

## 🛠️ Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
# Bağımlılıkları yükleyin
npm install

# Expo Go geliştirici sunucusunu başlatın
npx expo start --go --clear
```

Telefonunuzdaki **Expo Go** uygulaması ile terminalde oluşan QR kodu okutarak uygulamayı doğrudan çalıştırabilirsiniz.
