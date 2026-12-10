# Fecrin Adamları (UMDE): proje hafızası

Bu dosya projenin "beyni". Kullanıcının koyduğu kurallar ve proje bilgisi burada toplanır, her oturumda tekrar anlatılmasın diye. Yeni bir kural gelince buraya ekle.

**Her oturumun başında:** Bu dosyayı baştan sona oku, sonra "Nerede kaldık" bölümüne bak. Kullanıcıya bildiklerini tekrar sorma. İş bitince bu dosyayı güncelle (yeni kural, karar, nerede kaldık), commit'le ve GitHub'a push'la; GitHub'da her zaman en son hal olmalı (kullanıcının isteği).

## Nerede kaldık (son güncelleme: 10.12.2026)
- **SON DURUM:** UMDE şimdilik SADECE Instagram tasarımı istiyor (gönderi 1080×1350 + hikâye 1080×1920, PNG + PSD). Paket: `export/arsiv/instagram/UMDE-Fecrin-Adamlari-Instagram.zip` (PSD'ler + `assets/fontlar-psd`).
- **Hediye/ödül DAĞITILMAYACAK, ikram olacak.** Afişteki satır: "Namazdan sonra ikramlarımız seni bekliyor!" (fincan ikonu, `content.json > kampanya.merak`). Ödül/hediye ifadesi kullanma; kart/rozet/belge taslaklarındaki hediye haftaları da artık geçersiz, konu açılırsa sor.
- **Üst üste binme yok:** Harfler birbirine değmesin (iki satırlı bilgilerde satır arası açık), yazı/logo çocuğun yüzüne binmesin. Her çıktıyı yakın plan da kontrol et.
- **Bitti, kullanıcı beğendi:** Kampanya seti (tüm ölçüler). Kullanıcı 1080×1920'lere (hikâye, WhatsApp durum, TikTok) "efsane olmuş" dedi, bunlar referans. Kare/4:5 formatlarda (IG gönderi, Facebook, WhatsApp kare) çocuk görünür olsun dedi; `kisa: true` ile alçak silüet + `fotoPos` ayarıyla yapıldı.
- **Son teslim:** `npm run paket` → `export/arsiv/UMDE-Fecrin-Adamlari.zip` (~150 MB) kullanıcıya verildi.
- **Toplantıda netleşecek (sorulursa söyle, kendin uydurma):** program günü/hafta sayısı (varsayım Pazar, 12 hafta), ödüller/hediyeler, caminin cemaat saati (06:41 imsak), UMDE adresi.
- **Bekleyen karar:** Depo kökündeki eski roll-up dosyaları (`HAZIRLIK.md`, `araclar/`, `proje/`, `rollup/`) bu kampanyayla ilgisiz. Kullanıcı "repo sadece bu işler için" dedi ama silinmesini açıkça onaylamadı; sormadan silme.
- **Çalışma usulü (kullanıcı uyardı):** Revizyonda SADECE istenen şeyi değiştir. Her turda birkaç şeyi birden değiştirince tasarım beğenilen halden uzaklaştı ve kullanıcı kızdı. Ek fikir varsa önce sor. Değişiklikten sonra PNG'ye bak, tüm ölçüleri yan yana kontrol et.

## Lokal kurulum (Windows/Mac)
Gerekenler: Git, Node.js 18+, Python 3 + Pillow (`pip install pillow`).
```
git clone https://github.com/ysufsubasi/yusuf.git
cd yusuf/fecrin-adamlari
npm install
npm run kurulum      # Chromium'u indirir (bir kez)
npm run paket        # export → PSD → zip (export/arsiv/UMDE-Fecrin-Adamlari.zip)
```
- Fontlar Google Fonts'tan yüklenir: export/psd sırasında internet açık olmalı.
- `export/psd/` ve `export/arsiv/` git'e girmez (çok büyük); `npm run paket` yeniden üretir. 50x70 PSD'si ~170 MB, üretim birkaç dakika sürer.
- Tek bir ölçüyü denemek: `npm run export -- kampanya-instagram-hikaye` (PNG `export/kampanya/` altına).

## Proje
- **Müşteri:** UMDE (Uluslararası İlim ve Yardımlaşma Derneği). İletişim: umde.org.tr, 0 212 890 57 45, info@umde.org.tr, @umdetr. Slogan: "İlim, İrfan, İhsan".
- **Kampanya:** Fecrin Adamları / رجال الفجر. **Haftalık** sabah namazı programı (kullanıcı 10.12.2026'da değiştirdi: okullar yüzünden 40 gün art arda olmaz).
  - Varsayım (toplantıda netleşecek): her **Pazar**, **12 hafta**, hediye 4. ve 8. hafta, 12. hafta belge. Ayarlar `content.json > program`.
  - Kart arkası 12 kutuyu `program`dan üretir; rozet/belge/afiş metinleri `content.json`'da elle tutulur. "40 gün" ifadesi artık hiçbir yerde yok.
- **Hedef kitle:** 7-18 yaş ve velileri.
- **İlk etkinlik:** Başakşehir Merkez Camii, 13 Aralık 2026 Pazar, sabah namazı.
  - Diyanet İstanbul imsak 06:41 (güneş 08:13).
  - Caminin cemaat saati farklıysa sadece `content.json > etkinlik.saat` değişir.
- **Kesin teslim (10.12.2026 itibarıyla):** Yeni kampanya seti, tek şablon `src/shared/kampanya.js` + `src/kampanya-*.html`:
  - Baskı: A3, A4, 50x70. Sosyal: Instagram gönderi/hikâye, TikTok-Reels, X, WhatsApp durum/kare, Facebook 1200x1500.
  - Görsel dil (kullanıcı "çok iyi" dedi, 10.12.2026): baştan sona lacivert, beyaz şerit/kutu yok; yaş etiketi "7-18 yaş" (Ücretsiz yok) başlığın üstünde ortalı altın çerçeveli; bilgiler kutusuz ortalı ExtraBold; altta şafak ufku + cami silüeti, UMDE logosu kubbenin ortasında (X'te logo iletişim satırında).
  - Slogan (kullanıcı onaylı): "Herkes uyurken… / Sen Fecrin Adamı ol!". Ödüller sadece merak satırı. QR yok, yerine telefon.
  - Foto: `assets/foto/alt-pencere.jpg` (karanlık camide pencere ışığında çocuk), kullanıcı "mükemmel" dedi.
  - Eski umde-post / umde-story / umde-afis-a3 artık teslim edilmiyor (arşivde duruyor).
  - Şablon ayarları (`window.FORMAT`, her `src/kampanya-*.html` içinde): `tur` (dikey/kare/uzun/yatay), `kisa: true` (4:5 ve 1:1 sosyal: alçak silüet, fotoğrafa yer), `logo` (Arapça logo genişliği, U), `fotoPos` (object-position; y% BÜYÜDÜKÇE fotoğrafın ALT kısmı görünür, çocuk yukarı kayar), `altBos` (uzun: alttaki arayüz payı).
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
   - Bilgi (tarih/saat/yer) arkasına beyaz kutu/kart koyma (kullanıcı "sırıttı" dedi): lacivert zeminde ortalı, değerler Poppins ExtraBold, etiketler küçük mavi, aralarda ince altın ayraç.
   - El yazısı / italik başlık fontu kullanma (kullanıcı beğenmedi). Başlıklar Poppins 700/800, beyaz + canlı altın.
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
10. **Üslup:** HER ZAMAN TÜRKÇE yaz (İngilizce cevap verince kullanıcı anlamadı, kızdı). Samimi ("kanka"), kısa ve net özet. Dosyaları telefonda açılacak biçimde gönder (JPG/PDF/ZIP).

## Ölçüler
| Parça | Kaynak | Ölçü |
|---|---|---|
| Kampanya afişi A3 / A4 / 50x70 | src/kampanya-afis-*.html | 300 dpi: 3508×4961 / 2480×3508 / 5906×8268 px |
| Kampanya sosyal medya | src/kampanya-*.html | IG 1080×1350 + 1080×1920, TikTok 1080×1920, X 1600×900, WhatsApp 1080×1920 + 1080×1080, Facebook 1200×1500 |
| (eski) Instagram gönderi | src/umde-post.html | 1080×1350 px |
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
- **PSD fontları:** `assets/fontlar-psd/` (zip'e `00-PSD-Fontlari-once-kur` olarak girer).
  - Statik TTF'ler, Google'ın değişken fontlarından fontTools instancer ile üretildi. PostScript adları PSD'deki adlarla birebir aynı.
- **Doğrulama:** PSD'ler Photopea'da (iframe + postMessage, önce TTF'ler yüklenip) tüm yazı katmanları yeniden çizdirilerek karşılaştırıldı.
- Fotoğraflar: Pexels/Wikimedia gibi lisanslı kaynaklar. Bot korumasını aşarak kazıma yapma.

## Teslim edilenler
- `export/taslak/instagram/`: Instagram'a yüklenecek JPG'ler.
- `export/taslak/UMDE-Fecrin-Adamlari-taslak-sunum.pdf`: bilgi amaçlı taslak sunum (her sayfada "TASLAK").
- Taslak sunum: `python3 scripts/sunum.py` (önce `npm run export`).
- **Teslim paketi (kullanıcının istediği biçim):** `npm run paket` (ya da sadece zip: `npm run arsiv` → `scripts/arsiv.py`) → tek zip `UMDE-Fecrin-Adamlari.zip`:
  - Platforma göre klasörlü (01-Afis-Baski, 02-Instagram, 03-TikTok-Reels, 04-X-Twitter, 05-WhatsApp, 06-Facebook, 07-Etkinlik-Malzemeleri-TASLAK). Dosya adı = ne olduğu + ölçüsü.
  - Her klasörde orijinal boyutta PNG + katmanlı PSD yan yana (baskıda ayrıca matbaa PDF'i); fontlar `00-PSD-Fontlari-once-kur`.
  - Foto büyütme (yapay zekâ) istenmedi: orijinal foto kullanılıyor.
  - Logo, font, renk kartı ve sunum klasörü KOYMA (kullanıcı istemedi; UMDE ekibi teknik değil).
  - Tam boyut görseli `psd.js` yazar (`export/psd/**/*.tam.png`). Sıra: export → psd (kampanya katilim basari rozet) → arsiv; `npm run paket` hepsini yapar.
