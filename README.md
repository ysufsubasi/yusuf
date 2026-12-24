# Roll-up afiş üreticisi

Tek bir JSON dosyasından aynı görsel dili kullanan bir afiş serisi üretin.
Logo, renkler ve ölçüler ortaktır. Her afişin başlığı, sloganı, ikonu ve
fotoğrafı ayrı tanımlanır. Beş afişlik örneği kendi görselleriniz olmadan deneyebilirsiniz.

**English** · Generate a series of roll-up banners from one JSON file. On Ubuntu with
Node.js 22 and the packages below, run `npm ci` and `npm run preview`. Open
`proje/ornek/cikti/SERI-ONIZLEME.png` to compare all five designs.
Use `npm run print` for CMYK PDFs. Missing photos appear as placeholders.

![Örnek kampanyanın beş afişi yan yana](proje/ornek/cikti/SERI-ONIZLEME.png)

## Kurulum

Ubuntu veya Windows üzerinde Ubuntu (WSL) için Node.js 22, npm ve Git ile başlayın.

```bash
sudo apt update
sudo apt install imagemagick librsvg2-bin inkscape ghostscript python3
git clone https://github.com/ysufsubasi/yusuf.git
cd yusuf
npm ci
npm run preview
```

Önizleme için ImageMagick'in `convert` komutu ve `rsvg-convert` gerekir.
İkincisi yoksa araç Inkscape'i kullanır. PDF için ayrıca Bash, Python 3,
Inkscape ve Ghostscript gerekir. Örnekteki tipografi için Poppins, Nunito
ve Playfair Display kurun. Eksik fontlar satır genişliğini değiştirebilir.

## İlk çıktıyı kontrol edin

[Örnek ayarlar](proje/ornek/proje.json) 850 × 2000 mm afiş ve altta
100 mm kaset payı tanımlar. `proje/ornek/cikti/` klasörüne bakın.

| Dosya | Kullanım |
| --- | --- |
| SERI-ONIZLEME.png | Afişleri yan yana karşılaştırın. |
| *-onizleme.png | Kırmızı kesikli çizginin altına önemli içerik gelmediğini kontrol edin. |
| *.svg | Kılavuz çizgisi olmadan vektör tasarımını düzenleyin. |
| *-CMYK.pdf | `npm run print` ile üretin. Bu işlem SVG ve PNG dosyalarını da yeniden oluşturur. |

## Kendi serinizi oluşturun

```bash
mkdir -p proje/deneme/foto
cp proje/ornek/proje.json proje/deneme/
# proje/deneme/proje.json dosyasını düzenleyin
node araclar/rollup-uret.js proje/deneme --hizli
# Önizlemeyi onayladıktan sonra PDF de üretin
node araclar/rollup-uret.js proje/deneme
```

- Her afişe benzersiz, uzantısız bir `dosya_adi` verin. Aynı isimdeki çıktılar değişir.
- `baslik` ve `slogan` için tek metin veya her satır için bir metin içeren dizi kullanın.
- `ikon` için Tabler Outline veya Lucide adı seçin. Örneğin `droplet`.
- `foto` ve `logo` yollarını proje klasörüne göre yazın. Eksik görsellerin yerinde
  örnek alanlar kalabilir. Gerçek müşteri dosyalarını yerel tutmak için proje
  klasörünü deponun dışında oluşturup komuta tam yolunu verebilirsiniz.

**Baskı öncesi** fotoğraf çözünürlüğünü, Türkçe karakterleri, taşmaları ve
kaset payını kontrol edin. CMYK dönüşümü tek başına matbaanın ICC profili,
taşma payı veya PDF/X gereksinimlerini garanti etmez.

## Test ve katkı

`npm test` geçici bir klasörde örnek seriyi üretir, SVG metinlerini, PNG
genişliklerini ve çıktı sayısını denetler. PDF üretimi ayrı bir adımdır.
[Katkı rehberi](CONTRIBUTING.md) · [Hata bildir](https://github.com/ysufsubasi/yusuf/issues/new)

## Lisans

Proje kodu [ISC](LICENSE) lisanslıdır. Üçüncü taraf ikonlar, yazı tipleri,
harita verileri ve eklediğiniz görseller kendi lisanslarına tabidir.
