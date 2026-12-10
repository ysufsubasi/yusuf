#!/usr/bin/env bash
# Teslim arşivi (klasörlü ZIP): her parça kendi klasöründe
#   - TAM BOYUT orijinal görsel: PNG (kayıpsız) + JPG (telefonda açmak için), gerçek ölçüde, baskıda 300 dpi
#   - BASKI PDF'i (gerçek mm ölçüsü)
#   - Kaynak-PSD (katmanlı, düzenlenebilir)
# → export/arsiv/UMDE-Fecrin-Adamlari.zip
# Önce: npm run export && node scripts/psd.js umde katilim basari rozet && python3 scripts/sunum.py
set -euo pipefail
cd "$(dirname "$0")/.."
E=export; P=export/psd; T=export/taslak
OUT=export/arsiv; NAME=UMDE-Fecrin-Adamlari; A="$OUT/$NAME"
rm -rf "$OUT"; mkdir -p "$A"

# gorsel <psd adı> <klasör> <hedef ad> <dpi> [seffaf]
# psd.js'in yazdığı .tam.png'den (doğrudan tam ölçü çizim) PNG + JPG üretir; ölçüyü dosya adına yazar
gorsel() {
  python3 - "$P/$1.tam.png" "$2" "$3" "$4" "${5:-}" <<'PY'
import sys
from PIL import Image
src, d, ad, dpi, seffaf = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), sys.argv[5]
im = Image.open(src)
w, h = im.size
base = f"{d}/{ad}-TAM-BOYUT-{w}x{h}px"
if seffaf:
    im.save(base + "-seffaf.png", dpi=(dpi, dpi), optimize=True)
else:
    im = im.convert("RGB")
    im.save(base + ".png", dpi=(dpi, dpi), optimize=True)
    im.save(base + ".jpg", dpi=(dpi, dpi), quality=95, subsampling=0, optimize=True)
print(f"  {ad}: {w}x{h}px @{dpi}dpi")
PY
}
psd() { mkdir -p "$2/Kaynak-PSD"; cp "$P/$1.psd" "$2/Kaynak-PSD/$3.psd"; }

d="$A/01-Cami-Afisi-A3"; mkdir -p "$d"
gorsel umde-03-cami-afisi-A3 "$d" Cami-Afisi-A3 300
cp "$T/umde-03-cami-afisi-A3.pdf" "$d/Cami-Afisi-A3-BASKI-297x420mm.pdf"
psd umde-03-cami-afisi-A3 "$d" Cami-Afisi-A3

d="$A/02-Instagram-Gonderi"; mkdir -p "$d"
gorsel umde-01-instagram-post "$d" Instagram-Gonderi 72
psd umde-01-instagram-post "$d" Instagram-Gonderi

d="$A/03-Instagram-Hikaye"; mkdir -p "$d"
gorsel umde-02-instagram-story "$d" Instagram-Hikaye 72
psd umde-02-instagram-story "$d" Instagram-Hikaye

d="$A/04-Katilim-Karti-A6-TASLAK"; mkdir -p "$d"
gorsel 04-katilim-karti-on "$d" Katilim-Karti-ON-A6 300
gorsel 04-katilim-karti-arka "$d" Katilim-Karti-ARKA-A6 300
cp "$E/04-katilim-karti-A6.pdf" "$d/Katilim-Karti-BASKI-105x148mm-on-arka.pdf"
psd 04-katilim-karti-on "$d" Katilim-Karti-ON-A6
psd 04-katilim-karti-arka "$d" Katilim-Karti-ARKA-A6

d="$A/05-Basari-Belgesi-A4-TASLAK"; mkdir -p "$d"
gorsel 05-basari-belgesi-A4 "$d" Basari-Belgesi-A4 300
cp "$E/05-basari-belgesi-A4.pdf" "$d/Basari-Belgesi-BASKI-297x210mm.pdf"
psd 05-basari-belgesi-A4 "$d" Basari-Belgesi-A4

d="$A/06-Rozetler-TASLAK"; mkdir -p "$d"
for r in 4-hafta 8-hafta 12-hafta fecrin-adami; do
  gorsel "06-rozet-$r" "$d" "Rozet-$r-100mm" 300 seffaf
  psd "06-rozet-$r" "$d" "Rozet-$r"
done

d="$A/07-Renk-ve-Font-Karti"; mkdir -p "$d"
gorsel umde-00-renk-ve-font-karti-A4 "$d" Renk-ve-Font-Karti-A4 300
cp "$T/umde-00-renk-ve-font-karti-A4.pdf" "$d/Renk-ve-Font-Karti-A4.pdf"
psd umde-00-renk-ve-font-karti-A4 "$d" Renk-ve-Font-Karti-A4

d="$A/08-Logolar"; mkdir -p "$d"
cp "$E/00-logo-koyu-zemin-icin.png" "$d/Fecrin-Adamlari-logo-koyu-zemin.png"
cp "$E/00-logo-acik-zemin-icin.png" "$d/Fecrin-Adamlari-logo-acik-zemin.png"
cp "$P/00-logo-canli-altin.png" "$d/Fecrin-Adamlari-logo-canli-altin.png"
cp assets/umde-isaret.png "$d/UMDE-isaret.png"

d="$A/09-Fontlar-PSD-icin"; mkdir -p "$d"
cp "$P"/fontlar/* "$d/"

d="$A/10-Sunum-ve-Rehber"; mkdir -p "$d"
cp "$T/UMDE-Fecrin-Adamlari-taslak-sunum.pdf" "$d/Taslak-Sunum-bilgi-amacli.pdf"
cp PHOTOSHOP-REHBERI.md "$d/PHOTOSHOP-REHBERI.md"

cp scripts/arsiv-oku-beni.txt "$A/00-OKU-BENI.txt"

(cd "$OUT" && zip -qr -X "$NAME.zip" "$NAME")
echo "✓ $OUT/$NAME.zip ($(du -h "$OUT/$NAME.zip" | cut -f1))"
(cd "$OUT" && find "$NAME" -type f | sort)
