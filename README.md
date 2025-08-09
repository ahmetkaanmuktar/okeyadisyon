# Okey Skor Takip Uygulaması

4 kişilik okey oyununda skor takibi yapmanızı sağlayan modern, mobil uyumlu web uygulaması.

## 🎯 Özellikler

- **İki Oyun Modu**: Tekli (4 oyuncu) ve Eşli (2 takım) modları
- **Esnek Hedef**: 7, 11 veya 15 el seçenekleri
- **Ara Toplam Gösterimi**: Hedefin bir eksiği olan elde otomatik ara toplam banner'ı
- **Otomatik Kaydetme**: Tüm veriler localStorage'da saklanır
- **Yazdırma Desteği**: A4 formatında temiz yazdırma çıktısı
- **Karanlık Mod**: Göz yorgunluğunu azaltan karanlık tema
- **Mobil Uyumlu**: Tüm cihazlarda mükemmel çalışır
- **Gerçek Zamanlı Hesaplama**: Otomatik toplam ve durum hesaplaması

## 🚀 Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v16 veya üzeri)
- npm veya yarn

### Kurulum
```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev

# Üretim için build et
npm run build

# Build'i önizle
npm run preview
```

Uygulama varsayılan olarak `http://localhost:3000` adresinde çalışacaktır.

## 🛠️ Kullanılan Teknolojiler

- **React 18**: Modern UI kütüphanesi
- **Tailwind CSS**: Utility-first CSS framework
- **Vite**: Hızlı geliştirme ve build aracı
- **LocalStorage API**: Veri kalıcılığı için

## 📱 Kullanım Kılavuzu

### 1. Oyun Ayarları
- **Oyun Modu**: Tekli (4 oyuncu) veya Eşli (2 takım) seçin
- **Hedef El Sayısı**: 7, 11 veya 15 el seçin
- **Oyuncu/Takım İsimleri**: Tüm alanları doldurun
- **Başlat**: Oyunu başlatmak için butona tıklayın

### 2. Skor Girişi
- Her el için skorları 0-999 arası tam sayı olarak girin
- Tekli modda 4 oyuncu, eşli modda 2 takım skoru gerekir
- "El Ekle" butonuyla eli tamamlayın

### 3. Özel Özellikler
- **Ara Toplam**: Hedefin bir eksiği olan elde (ör. 7 hedef → 6. el) otomatik banner çıkar
- **Geri Al**: Son eli iptal edebilirsiniz
- **Sıfırla**: Oyunu baştan başlatır
- **Yazdır/PDF**: Temiz bir yazdırma çıktısı alır

### 4. Kazanan Belirleme
- Hedef el tamamlandığında en yüksek puana sahip oyuncu/takım kazanır
- Konfeti efekti ile kutlama gösterilir

## ⚙️ Ayarlar ve Konfigürasyon

### Karanlık Mod
- Üst menüdeki 🌙/☀️ butonuyla değiştirilebilir
- Sistem tercihi otomatik algılanır
- Tercih localStorage'da saklanır

### Veri Yönetimi
- Tüm oyun verileri otomatik olarak localStorage'da saklanır
- Sayfa yenilense bile oyun devam eder
- "Yeni Oyun" butonu tüm verileri sıfırlar

### Yazdırma Ayarları
- `@media print` kuralları ile optimize edilmiş
- Butonlar ve menüler yazdırmada gizlenir
- A4 sayfasına uygun tablo formatı

## 🎨 Özelleştirme

### Renk Teması
`tailwind.config.js` dosyasında primary renkleri değiştirebilirsiniz:
```javascript
colors: {
  primary: {
    50: '#f0f9ff',
    500: '#0ea5e9',
    600: '#0284c7',
    // ...
  }
}
```

### Skor Limitleri
Skor validasyonu `ScoreTableSolo.jsx` ve `ScoreTableTeams.jsx` dosyalarındaki `validateScore` fonksiyonunda ayarlanabilir.

## 🐛 Sorun Giderme

### Veriler Kayboldu
- LocalStorage temizlendiyse veriler kaybolabilir
- Tarayıcı gizli modunda veriler kalıcı olmaz

### Yazdırma Sorunu
- Tarayıcının yazdırma ayarlarını kontrol edin
- "Arka plan grafikleri" seçeneğini açın

### Mobil Görünüm
- Yatay moda çevirerek daha geniş tablo görünümü elde edebilirsiniz

## 📄 Lisans

Bu proje MIT lisansı altında sunulmaktadır.

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

---

**İyi oyunlar! 🎯🃏**