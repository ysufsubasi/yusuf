# Fecrin Adamları (UMDE): proje hafızası

Bu dosya projenin "beyni". Kullanıcının koyduğu kurallar ve proje bilgisi burada toplanır, her oturumda tekrar anlatılmasın diye. Yeni bir kural gelince buraya ekle.

## Proje
- **Müşteri:** UMDE (Uluslararası İlim ve Yardımlaşma Derneği). İletişim: umde.org.tr, 0 212 890 57 45, info@umde.org.tr, @umdetr. Slogan: "İlim, İrfan, İhsan".
- **Kampanya:** Fecrin Adamları / رجال الفجر. **Haftalık** sabah namazı programı (kullanıcı 10.12.2026'da değiştirdi: okullar yüzünden 40 gün art arda olmaz).
  - Varsayım (toplantıda netleşecek): her **Pazar**, **12 hafta**, hediye 4. ve 8. hafta, 12. hafta belge. Ayarlar `content.json > program`.
  - Kart arkası 12 kutuyu `program`dan üretir; rozet/belge/afiş metinleri `content.json`'da elle tutulur. "40 gün" ifadesi artık hiçbir yerde yok.
- **Hedef kitle:** 7-18 yaş ve velileri.
- **İlk etkinlik:** Başakşehir Merkez Camii, 13 Aralık 2026 Pazar, sabah namazı.
  - Diyanet İstanbul imsak 06:41 (güneş 08:13).
  - Caminin cemaat saati farklıysa sadece `content.json > etkinlik.saat` değişir.
- **Kesin teslim:** Sosyal medya daveti (umde-post, umde-story) ve A3 cami afişi (umde-afis-a3).
- **TASLAK (bilgi amaçlı):** Katılım kartı, başarı belgesi, rozetler ve A3'teki ödül bölümü.
  - Ödüller ve dağıtılacak hediyeler toplantıda netleşecek. Netleşmeden kesinmiş gibi sunma.
- **UMDE'nin isteği:** İşin Photoshop'ta yapılması. Kullanıcı Photoshop'u biliyor ama unutmuş. Bkz. `PHOTOSHOP-REHBERI.md`.

## Kullanıcının kalıcı kuralları (her işte uygula)
1. **Yazılar ve fontlar:** Sırıtan, garip duran hiçbir yazı olmasın.
   - Bilgiler (tarih, saat, yer) kalın fontla, belirgin olsun.
   - Boyut "ne çok büyük ne çok küçük, göze göre".
   - Baskıda 6,5 pt'nin altına inme.
2. **Satır düzeni:** Ortalı metinde tek kelime alt satırda kalmasın.
   - Dengeli böl ("Başakşehir / Merkez Camii").
   - Gerekirse `text-wrap:balance` ya da `white-space:nowrap` kullan.
3. **Tek tasarım sistemi (tüm parçalar):** Ayrıntısı `src/umde-renk-font-karti.html` (A4 Renk ve Font Kartı).
   - Palet, 60-30-10: lacivert #1A2332 (%60 zemin; silüet #0F1826) · UMDE mavileri #0E61A3 / #2182C2 / #54A9EE (%30) · canlı altın #F2B200 / #FFC72C / #FFE27A (%10).
   - Krem baskı zemini #FFF8EC, metin #343A40, şafak turuncusu #FF9F1C (sadece güneş).
   - Altın soluk değil, canlı. Açık zeminde küçük yazı için etiket altını #B07A00 (beyazda 3,7:1). #D99500 / #F2B200 küçük yazıda kontrastı tutmaz.
   - Arapça başlık canlı altın gradyan: #FFE680 → #FFC81E → #F0A000 (`--logo-ar:url(#faGold)`).
   - Mavi→altın gradyanda araya açık ton koy (#8FB4D6 → #F5C46A); doğrudan geçişte orta yeşile kaçar.
   - Mor, pembe, turuncu (eski şafak paleti) artık kullanılmıyor.
   - Fontlar: Poppins (bilgi ve metin) · Playfair Display (zarif başlık, belge) · Cinzel ExtraBold (UMDE, sayılar) · Amiri (Arapça). Nunito kaldırıldı.
   - Basılı kart/belge zemini serin nötr (#F4F6F9 ya da beyaz). Krem ile açık maviyi aynı yüzeyde karıştırma (sıcak-soğuk çatışması "garip" duruyor). Altın sadece hediye/hedef vurgusunda.
   - Kontrast WCAG AA ile ölçülür (WebAIM formülü): normal metin 4,5:1, büyük/kalın 3:1.
4. **Saat:** "Sabah namazı" yazma, o günün gerçek vaktini yaz (Diyanet, ilgili şehir ve tarih).
5. **Foto kredisi:** Tasarıma yazma, fotolar açık lisanslı. Kaynağı `content.json > foto._not` alanında tut.
6. **Rakamlar:** Playfair Display'in eski usul (oldstyle) rakamları "4o" gibi sırıtıyor.
   - Sayılarda Cinzel ExtraBold ya da Poppins kullan.
   - PSD yazı katmanı OpenType rakam ayarını taşımaz.
7. **PSD:** Katmanlı olsun, yazılar düzenlenebilir yazı katmanı olsun.
   - Ölçü ve çözünürlük tam uysun: baskı 300 dpi gerçek mm ölçüsü, Instagram 1080 px.
   - "Baştan savma çalışma yok."
8. **Brief kuralları:**
   - İnsan yüzü ya da figür çizme.
   - Hadis metni uydurma; alanı boş bırak, yanına "KONTROL EDİLECEK" yaz.
9. **Yetki:** Kullanıcı sınırsız yetki verdi; araştırma ve düzenlemede çekinme.
   - Revizyonlarda kullanıcı temeli söyler, üzerine iyileştirme eklemen beklenir.
   - Her değişiklikten sonra PNG'yi gözle incele.
10. **Üslup:** Türkçe, samimi ("kanka"), kısa ve net özet. Dosyaları telefonda açılacak biçimde gönder (JPG/PDF/ZIP).

## Ölçüler
| Parça | Kaynak | Ölçü |
|---|---|---|
| Instagram gönderi | src/umde-post.html | 1080×1350 px |
| Instagram hikâye | src/umde-story.html | 1080×1920 px (üst/alt 250 px'e yazı koyma) |
| Cami afişi A3 | src/umde-afis-a3.html | 297×420 mm, 300 dpi = 3508×4961 px |
| Katılım kartı A6 (ön/arka) | src/katilim-karti.html | 105×148 mm, 300 dpi = 1240×1748 px |
| Başarı belgesi A4 yatay | src/basari-belgesi.html | 297×210 mm, 300 dpi = 3508×2480 px |
| Rozetler | src/rozetler.html | 100×100 mm, 300 dpi = 1181×1181 px, şeffaf |
| Renk ve Font Kartı | src/umde-renk-font-karti.html | A4 210×297 mm, 300 dpi = 2480×3508 px |

## Araçlar
- `npm run export`: PNG (2x) ve PDF'ler `export/` altına; UMDE taslakları `export/taslak/` altına.
- `npm run kontrol`: font ve taşma kontrolü. İzinli fontlar: Amiri, Playfair Display, Poppins, Cinzel (Nunito artık kullanılmıyor).
- `npm run psd -- <ad>`: katmanlı PSD `export/psd/` altına (gitignore'da). Ayrıntı `scripts/psd.js` başındaki yorumda.
  - `<html data-psd-scale data-psd-dpi>` ölçeği belirler (300 dpi için 3.125).
  - Bir sayfadaki her `[data-export]` ayrı bir PSD olur.
  - `data-group` klasör, `data-layer` katman demek. SVG içindeki `<text data-psd-text>` düzenlenebilir yazı olur.
  - Dikey ya da döndürülmüş yazılar döndürülmüş yazı katmanı olur.
  - Bir yazı katmanı tek stil taşır: farklı stildeki parçaları (ör. `<b>`, `<small>`) ayrı öğe yap. Script "karışık stilli yazı" uyarısı verir.
  - Arapça metni yazı katmanı yapma (`data-layer` ile görsel katman yap).
- **PSD paketi:** `export/psd/UMDE-Fecrin-Adamlari-PSD.zip` = PSD'ler, `fontlar/`, OKU-BENI.txt, PHOTOSHOP-REHBERI.md, 00-logo-canli-altin.png.
  - `fontlar/` içindeki statik TTF'ler, Google'ın değişken fontlarından fontTools instancer ile üretildi. PostScript adları PSD'deki adlarla birebir aynı.
- **Doğrulama:** PSD'ler Photopea'da (iframe + postMessage, önce TTF'ler yüklenip) tüm yazı katmanları yeniden çizdirilerek karşılaştırıldı.
- Fotoğraflar: Pexels/Wikimedia gibi lisanslı kaynaklar. Bot korumasını aşarak kazıma yapma.

## Teslim edilenler
- `export/taslak/instagram/`: Instagram'a yüklenecek JPG'ler.
- `export/taslak/UMDE-Fecrin-Adamlari-taslak-sunum.pdf`: bilgi amaçlı taslak sunum (her sayfada "TASLAK").
- Taslak sunum: `python3 scripts/sunum.py` (önce `npm run export`).
- **Teslim arşivi (kullanıcının istediği biçim):** `bash scripts/arsiv.sh` → `export/arsiv/UMDE-Fecrin-Adamlari.zip`.
  - Her parça kendi klasöründe: TAM BOYUT orijinal PNG + JPG (gerçek ölçü, baskıda 300 dpi, ölçü dosya adında), BASKI PDF, `Kaynak-PSD/`.
  - Tam boyut görseli `psd.js` yazar (`export/psd/*.tam.png`, doğrudan çizim; rozetlerde şeffaf). Sıra: export → psd → sunum → arsiv.
