#!/usr/bin/env bash
# Teslim arşivi: klasörlü PSD + baskı PDF + önizleme + font paketi → export/arsiv/UMDE-Fecrin-Adamlari-Arsiv.zip
# Önce: npm run export && node scripts/psd.js umde katilim basari rozet && python3 scripts/sunum.py
set -euo pipefail
cd "$(dirname "$0")/.."
E=export; P=export/psd; T=export/taslak
OUT=export/arsiv; A="$OUT/UMDE-Fecrin-Adamlari-Arsiv"
rm -rf "$OUT"; mkdir -p "$A"

d="$A/01-Renk-ve-Font-Karti"; mkdir -p "$d"
cp "$P/umde-00-renk-ve-font-karti-A4.psd" "$d/Renk-ve-Font-Karti-A4.psd"
cp "$T/umde-00-renk-ve-font-karti-A4.pdf" "$d/Renk-ve-Font-Karti-A4.pdf"

d="$A/02-Sosyal-Medya-Daveti"; mkdir -p "$d/Paylasim-JPG"
cp "$P/umde-01-instagram-post.psd" "$d/Instagram-Gonderi-1080x1350.psd"
cp "$P/umde-02-instagram-story.psd" "$d/Instagram-Hikaye-1080x1920.psd"
cp "$T/instagram/umde-post-1080x1350.jpg" "$d/Paylasim-JPG/Instagram-Gonderi-1080x1350.jpg"
cp "$T/instagram/umde-story-1080x1920.jpg" "$d/Paylasim-JPG/Instagram-Hikaye-1080x1920.jpg"

d="$A/03-Cami-Afisi-A3"; mkdir -p "$d"
cp "$P/umde-03-cami-afisi-A3.psd" "$d/Cami-Afisi-A3-300dpi.psd"
cp "$T/umde-03-cami-afisi-A3.pdf" "$d/Cami-Afisi-A3-baski.pdf"

d="$A/04-Katilim-Karti-A6-TASLAK"; mkdir -p "$d"
cp "$P/04-katilim-karti-on.psd" "$d/Katilim-Karti-On-A6.psd"
cp "$P/04-katilim-karti-arka.psd" "$d/Katilim-Karti-Arka-A6.psd"
cp "$E/04-katilim-karti-A6.pdf" "$d/Katilim-Karti-A6-baski.pdf"

d="$A/05-Basari-Belgesi-A4-TASLAK"; mkdir -p "$d"
cp "$P/05-basari-belgesi-A4.psd" "$d/Basari-Belgesi-A4.psd"
cp "$E/05-basari-belgesi-A4.pdf" "$d/Basari-Belgesi-A4-baski.pdf"

d="$A/06-Rozetler-TASLAK"; mkdir -p "$d/Seffaf-PNG"
for r in 4-hafta 8-hafta 12-hafta fecrin-adami; do
  cp "$P/06-rozet-$r.psd" "$d/Rozet-$r.psd"
  cp "$E/06-rozet-$r.png" "$d/Seffaf-PNG/Rozet-$r.png"
done

d="$A/07-Logolar"; mkdir -p "$d"
cp "$E/00-logo-koyu-zemin-icin.png" "$d/Fecrin-Adamlari-logo-koyu-zemin.png"
cp "$E/00-logo-acik-zemin-icin.png" "$d/Fecrin-Adamlari-logo-acik-zemin.png"
cp assets/umde-isaret.png "$d/UMDE-isaret.png"

d="$A/08-Fontlar"; mkdir -p "$d"
cp "$P"/fontlar/* "$d/"

d="$A/09-Sunum-ve-Rehber"; mkdir -p "$d"
cp "$T/UMDE-Fecrin-Adamlari-taslak-sunum.pdf" "$d/Taslak-Sunum-bilgi-amacli.pdf"
cp PHOTOSHOP-REHBERI.md "$d/PHOTOSHOP-REHBERI.md"

cp scripts/arsiv-oku-beni.txt "$A/00-OKU-BENI.txt"

(cd "$OUT" && zip -qr -X UMDE-Fecrin-Adamlari-Arsiv.zip UMDE-Fecrin-Adamlari-Arsiv)
echo "✓ $OUT/UMDE-Fecrin-Adamlari-Arsiv.zip ($(du -h "$OUT/UMDE-Fecrin-Adamlari-Arsiv.zip" | cut -f1))"
(cd "$OUT" && find UMDE-Fecrin-Adamlari-Arsiv -type f | sort)
