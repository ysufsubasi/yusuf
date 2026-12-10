# Photoshop Rehberi: Fecrin Adamları davet tasarımı

Kısa hatırlatma rehberi. İki yol var:

- **A) Hazır PSD'yi düzenle.** En hızlısı, rötuşlar için ideal.
- **B) Sıfırdan kur.** "Photoshop'ta yaptım" demek için adım adım.

Menü adları **İngilizce (Türkçe)** yazıldı. Kısayollar her iki dilde aynı. Mac'te `Ctrl` yerine `Cmd`, `Alt` yerine `Option` kullan.

---

## 0. Hazırlık (bir kere yapılır)

1. **Fontları kur.** `UMDE-Fecrin-Adamlari-PSD.zip` (ya da Taslak zip) içindeki `fontlar` klasöründeki tüm `.ttf` dosyalarına çift tıkla ve **Yükle** de.
   - Poppins: başlıklar ve bilgiler için.
   - Cinzel ExtraBold: "UMDE" yazısı ve rozet sayıları için.
   - Playfair Display: belge ve kart başlıkları için.
   - Amiri: Arapça için.
2. **Arapça için ek font:** Google Fonts'tan **Amiri** (Bold) indirip kur. Sadece logoyu sıfırdan yazacaksan gerekir.
3. **Arapça yazı motorunu aç.** Bunu yapmazsan Arapça harfler kopuk ve ters çıkar.
   - Yol: `Edit > Preferences > Type (Düzen > Tercihler > Yazım)` → **Middle Eastern and South Asian (Orta Doğu ve Güney Asya)** seç.
   - Photoshop'u kapatıp aç.
4. **Birimleri piksele çek.** Yol: `Edit > Preferences > Units & Rulers (Birimler ve Cetveller)` → Rulers: **Pixels**, Type: **Pixels**.

---

## A) Hazır PSD'yi düzenlemek (5 dakikalık iş)

1. `umde-01-instagram-post.psd` dosyasını aç.
   - "Metin katmanlarının güncellenmesi gerekiyor" diye sorarsa **Update (Güncelle)** de.
2. Katmanlar paneli kapalıysa **F7** ile aç. Katmanlar klasörlü ve Türkçe adlı:

   | Klasör | İçinde |
   |---|---|
   | Üst bar | Beyaz şerit, UMDE logosu, "İlim, İrfan, İhsan" |
   | Etiket | Sol üstteki "Sabah Namazı Buluşması" hapı |
   | Fotoğraf / Fotoğraf karartması | Foto ve üstündeki lacivert geçiş |
   | Kampanya logosu | رجال الفجر + FECRİN ADAMLARI (tek görsel katman) |
   | Başlık | "Şafakla uyanan nesil / camide buluşuyor" + davet satırı |
   | Bilgi kartları | Kart · Tarih / Kart · Saat / Kart · Yer |
   | Ufuk ve iletişim | Cami silueti + alttaki site, Instagram, telefon |

3. **Yazı değiştirmek:**
   - **T** aracını seç ve yazının üstüne tıkla. **Ctrl+A** ile hepsini seç, yenisini yaz, bitirince **Ctrl+Enter**.
   - Ortalı yazılar ortadan genişler, kaymaz.
4. **Taşımak:** **V** (Move/Taşı) aracını seç. Üst çubukta **Auto-Select**'i kapat ki yanlış katmanı tutmasın.
   - Katmanı panelden seç, ok tuşlarıyla 1 px, **Shift+ok** ile 10 px oynat.
5. **Fotoğraf değiştirmek:**
   - Yeni fotoyu PSD'nin üstüne sürükle-bırak. Smart Object olarak gelir.
   - Katmanlar panelinde **Fotoğraf** katmanının hemen üstüne taşı. Eski fotoyu gizle (göz ikonu).
   - **Ctrl+T** ile boyutla. Köşeden tutup çekersen oran korunur. **Enter** ile onayla.
   - Karartma katmanı üstte kaldığı için yazılar yine okunur.
6. **Renk değiştirmek:**
   - Yazı rengi: yazı katmanı seçiliyken üst çubuktaki renk kutusuna tıkla.
   - Şekil rengi: kart zemini gibi şekillerde katmana **çift tıkla** ve **Color Overlay (Renk Kaplama)** kullan.
7. Kaydet: **Ctrl+S**. Ardından aşağıdaki **§ Dışa aktarma** bölümüne geç.

---

## B) Sıfırdan Instagram gönderisi (adım adım)

### 1. Belge
`File > New (Dosya > Yeni)`:
- Genişlik **1080**, yükseklik **1350** px
- Çözünürlük **72**
- **RGB**, arka plan herhangi bir renk

### 2. Yardımcı çizgiler
`View > Guides > New Guide Layout (Görünüm > Kılavuzlar > Yeni Kılavuz Düzeni)`:
- Sol ve sağ kenar boşluğu **54 px**
- Ortadan dikey bir çizgi için **Columns: 2** (gutter 0)

### 3. Arka plan rengi
- Ön plan rengini **#1A2332** (lacivert) yap.
- **Alt+Backspace** ile zemini doldur.

### 4. Fotoğraf
1. Fotoyu sürükle-bırak. Üst kenar 118 px'te, alt kenarı yaklaşık 820 px'e kadar insin.
2. Fotonun altında 700 px yüksekliğinde bir dikdörtgen çiz (**U**, Rectangle aracı).
3. Fotoğraf katmanını bu dikdörtgenin hemen üstüne koy.
4. **Alt** basılıyken iki katmanın arasına tıkla. Buna kırpma maskesi (Clipping Mask) denir: foto sadece dikdörtgenin içinde görünür.
5. Foto zaten hazır kırpılmışsa bu maske adımı gerekmez.

### 5. Karartma geçişi
Bu katman yazıların okunmasını sağlar.
1. Yeni boş katman aç (**Ctrl+Shift+N**).
2. **G** ile Gradient aracını seç. Renk: **#1A2332**, saydamdan tama.
3. Fotonun ortasından (~y=470) aşağıya (~y=780) **Shift** basılı çek.
4. Üstüne isteğe bağlı ikinci bir katman ekle: çok hafif mavi bir geçiş (**#0E61A3**, opaklık %10).

### 6. Üst beyaz bar
1. Dikdörtgen çiz: **1080×118**, beyaz.
2. Altına **5 px** yüksekliğinde ince bir şerit çiz.
3. Şeride çift tıkla ve **Gradient Overlay (Degrade Kaplama)** ver:
   - **#0E61A3** → **#2182C2** (%40) → **#8FB4D6** (%64) → **#F5C46A** (%82) → **#F2B200**
   - Mavi ile altın arasına açık ton konur; doğrudan geçişte ortası yeşile kaçar.
   - Açı 0°
4. UMDE logosunu (`assets/umde-isaret.png`) sol tarafa yerleştir.
5. Logonun altına "UMDE" yaz:
   - Font: **Cinzel ExtraBold**, renk **#0E61A3**
   - Tracking: **140**
6. Sağa "İlim, İrfan, İhsan" yaz:
   - Font: **Poppins SemiBold 23 px**, renk **#0E61A3**
   - Tracking: **140**

### 7. Etiket hapı (sol üst)
1. Rounded Rectangle çiz: yaklaşık **330×52**, köşe yarıçapı **26** (tam yuvarlak uç), beyaz, opaklık %94.
2. Katman stilinden **Drop Shadow (Gölge)** ver: opaklık %18, uzaklık 6, boyut 20.
3. Yazıyı ekle: "Sabah Namazı Buluşması".
   - Font: **Poppins Bold 21 px**, renk **#0E61A3**
4. Yanına ay ikonu koy:
   - Renk **#F2B200**
   - Kaynak: Custom Shape aracı ya da ücretsiz ikon sitesi **tabler.io/icons** ("moon-stars").

### 8. Kampanya logosu (رجال الفجر)
**Kolay yol:** `00-logo-canli-altin.png` dosyasını (PSD paketinde, saydam zeminli) sürükle ve yaklaşık **470 px** genişliğe getir.

**Sıfırdan yazmak istersen:**
1. **T** aracıyla رجال الفجر yaz.
   - Font: **Amiri Bold, ~150 px**, ortalı
   - Arapçayı en kolay kopyala-yapıştırla alırsın.
2. Katmana çift tıkla ve canlı altın için **Gradient Overlay** ver:
   - Renkler: **#FFE680** (üst) → **#FFC81E** (orta, konum %45) → **#F0A000** (alt)
   - Açı **90°**
3. Hafif parlama için **Drop Shadow** ekle: siyah, %45, uzaklık 4, boyut 18.
4. Altına "FECRİN ADAMLARI" yaz:
   - Font: **Playfair Display SemiBold**, renk **#FFF8EC**
   - Tracking: **300** civarı, Arapçayla aynı genişliğe gelene kadar aç
5. Ufuk çizgisi:
   - **Line** aracıyla 2,4 px çizgi çiz, renk **#FFC72C**.
   - Uçları silikleşsin diye katman maskesine siyah-beyaz-siyah gradient çek.
6. Güneş:
   - Ortaya yarım daire koy, renk **#FF9F1C**.
   - Üstüne 5 kısa ışın çizgisi ekle.

### 9. Başlık
1. Satır 1: "Şafakla uyanan nesil". Beyaz.
2. Satır 2: "camide buluşuyor". Renk **#FFC72C** (canlı altın).
3. İki satırın ortak ayarları:
   - Font: **Poppins ExtraBold 54 px**, satır aralığı (leading) **60**, ortalı
   - Başlangıç: y≈858
4. Altına "Tüm gençler ve velileri davetlidir" yaz:
   - Font: **Poppins Bold 23 px**, renk **#54A9EE**
5. Bu satırın iki yanına 46×3 px'lik ince çizgiler koy. Gradient ile saydamdan maviye.

### 10. Bilgi kartları
Önce bir kartı bitir, sonra çoğalt.

1. **Kart zemini:**
   - Rounded Rectangle **313×150**, köşe **22**, beyaz
   - İlk kartın sol üstü: **x=54, y=1044**
2. **Altın şerit:** Kartın üstüne 5 px altın şerit koy (**#F2B200**).
   - En kolayı kart katmanını **Ctrl+J** ile kopyalamak, rengini altın yapmak, kartın arkasına koyup 5 px yukarı kaydırmak.
3. **Gölge:** Kart zemine **Drop Shadow** ver: siyah, %45, açı 90°, uzaklık 12, boyut 30, spread 0.
4. **Başlık satırı (ikon + etiket):**
   - İkon: 24 px, renk **#2182C2**
   - Etiket (TARİH / SABAH NAMAZI / YER): **Poppins ExtraBold 16 px**, renk **#B07A00**, tracking **140**, tamamı büyük harf
5. **Değer:**
   - Tarih ve yer: **Poppins ExtraBold 28 px**, renk **#1A2332**
   - Saat: **40 px**, renk **#0E61A3**. Saat en dikkat çeken bilgi olsun.
   - Hepsi **ortalı**.
6. **Cami adı:** Enter ile iki dengeli satıra böl: "Başakşehir" / "Merkez Camii". "Camii" tek başına alta düşmesin.
7. **Çoğalt:**
   - Kartın tüm katmanlarını seç ve **Ctrl+G** ile klasörle.
   - Klasörü seç, **Ctrl+J** ile kopyala.
   - **Shift**'e basılı tutup sağa sürükle. Kartlar arası boşluk **16 px**: ikinci kart x=383, üçüncü x=712.
8. **Hizala:** Üç klasörü birden seç. Üst çubuktaki **Distribute horizontal centers (Yatay merkezlere dağıt)** düğmesi aralıkları eşitler.

### 11. Alt ufuk ve cami silueti
1. **Silüet:** En kolayı hazır PSD'deki "Cami silüeti" katmanını kopyalamak.
   - Açık PSD'de katmana sağ tıkla → **Duplicate Layer (Katmanı Çoğalt)** → hedef belge olarak yeni dosyanı seç.
   - Renk: **#0F1826**
2. **Işıltı:** Silüetin arkasına yumuşak bir altın parlama koy.
   - Büyük, yumuşak bir fırçayla (**B**, sertlik %0) **#FFC72C** rengiyle tek tık yap.
   - Katmanı **Screen** moduna al, opaklığı %60 civarına indir.
3. **İletişim bandı:**
   - En alta **1080×54** koyu şerit çiz (**#0F1826**).
   - İçine yaz: "umde.org.tr · @umdetr · 0 212 890 57 45"
   - Font: **Poppins SemiBold 20 px**, beyaz. İkonlar **#54A9EE**.

### 12. Son kontrol
- **Ctrl+0**: ekrana sığdırarak tüm tasarıma bak.
- **Ctrl+1**: gerçek boyutta (%100) bak.
- Telefonda nasıl görüneceğini anlamak için ekrandan geri çekilip bak. Tarih, saat ve yer 2 saniyede okunuyor mu?

---

## Story (1080×1920) için farklar

- Belge **1080×1920**. Üst ve alt **250 px**'e yazı koyma: Instagram'ın kendi arayüzü (profil adı ve yanıt kutusu) oraları kapatır.
- Üstte beyaz bar yok. UMDE logosu alttaki cami siluetinin tam ortasında, yaklaşık 118 px yükseklikte.
- Kartlar y≈1436'dan başlar. Ölçüler biraz büyür: etiket 17 px, değer 30 px, saat 44 px.
- Kartların altına davet butonu gelir:
  - Rounded Rectangle, tam yuvarlak uç.
  - Gradient: **#F2B200 → #FFC72C**.
  - Yazı lacivert, **Poppins ExtraBold 27 px**.

---

## A3 baskı afişi için farklar (matbaaya gidecekse)

1. **Belge:**
   - `File > New` → **297×420 mm**, **300 dpi**
   - Matbaa isterse her kenara **3 mm taşma payı** (bleed) ekle: 303×426 mm.
2. **Güvenli alan:** Yazıları kenardan en az **10 mm** içeride tut.
3. **Renk modu:**
   - Tasarımı RGB'de yap.
   - En sonda `Edit > Convert to Profile (Düzen > Profile Dönüştür)` ile **Coated FOGRA39** profiline geç. Matbaa hangi profili isterse onu kullan.
   - Dönüşümden sonra canlı sarı ve mavi biraz söner. Bu normaldir, gerekiyorsa matbaanın provasına bak.
4. **Yazı boyutları (pt):**
   - Etiketler: 10 pt
   - Kart değerleri: 17 pt
   - Saat: 25 pt
   - Liste maddeleri: 12 pt
   - Uzaktan okunacak yazılar 12 pt'nin altına inmesin.
5. **Kaydet:** `File > Save As (Farklı Kaydet)` → **Photoshop PDF**, ön ayar **[High Quality Print]** ya da matbaanın istediği **PDF/X-4**.

---

## § Dışa aktarma

| Ne için | Nasıl |
|---|---|
| Instagram (post / story) | `File > Export > Export As (Dışa Aktar > Farklı Dışa Aktar)` → **JPG**, kalite **%90+**, boyut **1080 px**. "Convert to sRGB" işaretli olsun. |
| WhatsApp'a göndermek | Aynı JPG. WhatsApp zaten sıkıştırır, kalite fark etmez. |
| Baskı (A3) | **Photoshop PDF** (yukarıda) |
| Sonra düzenlemek | Her zaman **.psd** olarak da kaydet. JPG'den geri dönüş olmaz. |

---

## En çok kullanılan kısayollar

| Kısayol | Ne yapar |
|---|---|
| **V** | Taşı |
| **T** | Yazı |
| **U** | Şekil (dikdörtgen, yuvarlak köşe) |
| **G** | Gradient |
| **B** | Fırça |
| **Ctrl+T** | Boyutlandır / döndür |
| **Ctrl+J** | Katmanı kopyala |
| **Ctrl+G** | Seçili katmanları klasörle |
| **Alt + iki katman arası tık** | Kırpma maskesi (üstteki alttakinin içinde görünür) |
| **Ctrl+Shift+N** | Yeni katman |
| **Ctrl+0 / Ctrl+1** | Ekrana sığdır / %100 |
| **Boşluk (basılı)** | Elle kaydır |
| **Alt+Backspace** | Ön plan rengiyle doldur |
| **Ctrl+Z / Ctrl+Alt+Z** | Geri al / daha çok geri al |
| **F7** | Katmanlar paneli |
| **Ctrl+Shift+Alt+E** | Görünen her şeyi tek katmanda birleştir (alttakiler kalır) |

---

## Renk ve font kartı

Tam liste, CMYK değerleri ve kontrast tablosu: arşivdeki **01-Renk-ve-Font-Karti** dosyası.

| Ad | Kod | Nerede |
|---|---|---|
| Lacivert | **#1A2332** | Zemin, kart yazıları |
| Koyu mavi | **#0E61A3** | UMDE yazısı, saat |
| Mavi | **#2182C2** | Kart ikonları |
| Açık mavi | **#54A9EE** | Davet satırı, alt ikonlar |
| Canlı altın | **#F2B200** | Şeritler, buton |
| Canlı altın açık | **#FFC72C** | "camide buluşuyor", ufuk çizgisi |
| Etiket altını | **#B07A00** | Açık zemindeki küçük yazılar (TARİH / YER); beyazda 3,7:1 kontrast |
| Arapça gradyanı | **#FFE680 → #FFC81E → #F0A000** | رجال الفجر |
| Güneş | **#FF9F1C** | Logodaki doğan güneş |

**Fontlar:**
- **Poppins:** ExtraBold başlık ve bilgi, Bold ve SemiBold ara metin.
- **Cinzel ExtraBold:** "UMDE".
- **Amiri Bold:** Arapça.
- **Playfair Display SemiBold:** "FECRİN ADAMLARI".

**Kural:** Bir tasarımda en fazla 2-3 font ağırlığı kullan. Okunması gereken bilgi (tarih, saat, yer) her zaman en kalın font olsun.
