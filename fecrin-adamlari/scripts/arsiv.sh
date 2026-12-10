#!/usr/bin/env bash
# UMDE'ye gidecek paket (kullanıcının istediği sade düzen):
#   export/arsiv/UMDE-Fecrin-Adamlari.zip → platforma göre klasörlü; her klasörde tam boyut PNG + katmanlı PSD (+ baskıda matbaa PDF)
# Dosya adı = ne olduğu + ölçüsü (ör. Afis-A3-297x420mm.pdf, Afis-Instagram-Gonderi-1080x1350.png)
# Önce: npm run export && node scripts/psd.js kampanya katilim basari rozet
set -euo pipefail
cd "$(dirname "$0")/.."
E=export; P=export/psd
OUT=export/arsiv; NAME=UMDE-Fecrin-Adamlari; A="$OUT/$NAME"
rm -rf "$OUT"; mkdir -p "$A"

# png <tam.png> <hedef yol (uzantısız)> <dpi>: tam ölçü PNG (dpi bilgisiyle)
png() {
  python3 - "$1" "$2" "$3" <<'PY'
import sys
from PIL import Image
src, dst, dpi = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src)
if im.mode == 'RGBA' and im.getextrema()[3][0] == 255: im = im.convert('RGB')
im.save(dst + '.png', dpi=(dpi, dpi), optimize=True)
print(f"  {dst.split('/')[-1]}.png  {im.size[0]}x{im.size[1]} px @{dpi} dpi")
PY
}
psd() { mkdir -p "$A/$2"; cp "$P/$1.psd" "$A/$2/$3.psd"; }

# --- 01 Afişler (baskı) ---
d="$A/01-Afis-Baski"; mkdir -p "$d"
for x in "A3 297x420mm" "A4 210x297mm" "50x70 500x700mm"; do
  set -- $x; ad="Afis-$1"
  cp "$E/kampanya/$ad.pdf" "$d/$ad-$2-matbaa.pdf"
  png "$P/$ad.tam.png" "$d/$ad-$2" 300
  psd "$ad" "01-Afis-Baski" "$ad-$2"
done

# --- sosyal medya ---
sosyal() { # <klasör> <ad> <ölçü>
  mkdir -p "$A/$1"
  png "$P/$2.tam.png" "$A/$1/$2-$3" 72
  psd "$2" "$1" "$2-$3"
}
sosyal 02-Instagram Afis-Instagram-Gonderi 1080x1350
sosyal 02-Instagram Afis-Instagram-Hikaye 1080x1920
sosyal 03-TikTok-Reels Afis-TikTok-Reels 1080x1920
sosyal 04-X-Twitter Afis-X-Twitter 1600x900
sosyal 05-WhatsApp Afis-WhatsApp-Durum 1080x1920
sosyal 05-WhatsApp Afis-WhatsApp-Kare 1080x1080
sosyal 06-Facebook Afis-Facebook 1200x1500

# --- 07 Etkinlik malzemeleri (taslak) ---
d="$A/07-Etkinlik-Malzemeleri-TASLAK"; mkdir -p "$d"
cp "$E/04-katilim-karti-A6.pdf" "$d/Katilim-Karti-A6-105x148mm-on-arka-matbaa.pdf"
png "$P/04-katilim-karti-on.tam.png" "$d/Katilim-Karti-A6-ON-105x148mm" 300
png "$P/04-katilim-karti-arka.tam.png" "$d/Katilim-Karti-A6-ARKA-105x148mm" 300
cp "$E/05-basari-belgesi-A4.pdf" "$d/Basari-Belgesi-A4-297x210mm-matbaa.pdf"
png "$P/05-basari-belgesi-A4.tam.png" "$d/Basari-Belgesi-A4-297x210mm" 300
for r in 4-hafta 8-hafta 12-hafta fecrin-adami; do
  png "$P/06-rozet-$r.tam.png" "$d/Rozet-$r-100x100mm-seffaf" 300
  psd "06-rozet-$r" "07-Etkinlik-Malzemeleri-TASLAK" "Rozet-$r-100x100mm"
done
psd 04-katilim-karti-on "07-Etkinlik-Malzemeleri-TASLAK" "Katilim-Karti-A6-ON"
psd 04-katilim-karti-arka "07-Etkinlik-Malzemeleri-TASLAK" "Katilim-Karti-A6-ARKA"
psd 05-basari-belgesi-A4 "07-Etkinlik-Malzemeleri-TASLAK" "Basari-Belgesi-A4"

cp scripts/arsiv-oku-beni.txt "$A/00-OKU-BENI.txt"
mkdir -p "$A/00-PSD-Fontlari-once-kur"; cp "$P"/fontlar/* "$A/00-PSD-Fontlari-once-kur/"

(cd "$OUT" && zip -qr -X "$NAME.zip" "$NAME")
echo "✓ $OUT/$NAME.zip ($(du -h "$OUT/$NAME.zip" | cut -f1))"
(cd "$OUT" && find "$NAME" -type f | sort)
