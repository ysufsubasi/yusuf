# Fecrin Adamları (Ricâlü'l-Fecr) – Tasarım Seti

UMDE (Uluslararası İlim ve Yardımlaşma Derneği) sabah namazı kampanyası için HTML/CSS tabanlı tasarım seti.

## Klasörler

```
content.json   ← TÜM metinler burada (tarih, cami, ödüller, iletişim, sloganlar, hadis…)
src/           ← her tasarım ayrı bir HTML dosyası (inline CSS, Google Fonts)
src/shared/    ← fecr.js: içerik bağlama, logo, cami silüeti, yıldızlar, hilal
assets/        ← fecrin-adamlari-logo.svg (kampanya logosu), icons/, logo.png (dernek logosu – siz ekleyin)
export/        ← üretilen PNG ve PDF dosyaları
scripts/       ← export.js (dışa aktarma), kontrol.js (font/taşma kontrolü), serve.js (önizleme)
```

## Kullanım

```bash
cd fecrin-adamlari
npm install            # ilk sefer (qrcode paketi)
npm run export         # tüm PNG + PDF'leri export/ klasörüne üretir
npm run export -- afis # sadece adında "afis" geçen tasarım
npm run export:cmyk    # PDF'lerin yanına matbaa için CMYK kopyası (Ghostscript gerekir)
npm run kontrol        # Türkçe/Arapça karakterlerin doğru fontta çıktığını ve taşma olmadığını kontrol eder
npm run serve          # http://localhost:8080/src/ adresinde canlı önizleme
```

Playwright ve Chromium kurulu olmalıdır (`require('playwright')`).

## Metinleri değiştirmek

- `content.json` içindeki değerleri değiştirin, `npm run export` çalıştırın.
- `[köşeli parantezli]` değerler yer tutucudur.
- Bir değeri `""` bırakırsanız o alan tasarımda gizlenir (ör. geri sayım).
- **Hadis:** `hadis.metin` ve `hadis.kaynak` bilerek boş bırakıldı (KONTROL EDİLECEK). Doldurduğunuzda afişte ve belgede küçük puntoyla görünür.
- **QR kod:** `etkinlik.kayit_linki` gerçek bir link olduğunda dışa aktarma sırasında `assets/qr-kayit.svg` otomatik üretilir ve afişe basılır. Link yer tutucu olduğu sürece boş çerçeve görünür.
- **Dernek logosu:** `assets/logo.png` dosyasını ekleyin (tercihen şeffaf PNG). Yoksa "UMDE" yazan sade yer tutucu kullanılır.

## Baskı notları

- PDF'ler vektöreldir, ölçüler: A3 297×420 mm, A6 105×148 mm (2 sayfa: ön/arka), A4 yatay 297×210 mm.
- Taşma payı (bleed) eklenmedi; matbaa isterse kenarlara 3 mm eklenmelidir.
- PNG'ler deviceScaleFactor: 2 ile üretilir (A3 ≈ 190 dpi). Baskı için PDF kullanın.
- Rozetler 500 CSS px olarak tasarlanıp 2x ölçekle **1000×1000 px şeffaf PNG** olarak çıkar.
