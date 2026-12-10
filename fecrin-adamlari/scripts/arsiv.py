"""UMDE'ye gidecek teslim paketi (Windows, Mac ve Linux'ta çalışır).

  export/arsiv/UMDE-Fecrin-Adamlari.zip → platforma göre klasörlü; her klasörde
  orijinal boyutta PNG + katmanlı PSD (+ baskıda matbaa PDF'i), fontlar 00-PSD-Fontlari-once-kur.
Dosya adı = ne olduğu + ölçüsü (ör. Afis-A3-297x420mm.png, Afis-Instagram-Gonderi-1080x1350.png).

Önce: npm run export && npm run psd -- kampanya katilim basari rozet
(ya da hepsi birden: npm run paket)
"""
import os
import shutil
import sys
import zipfile

from PIL import Image

Image.MAX_IMAGE_PIXELS = None
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(KOK)
E, P = 'export', os.path.join('export', 'psd')
OUT = os.path.join('export', 'arsiv')
NAME = 'UMDE-Fecrin-Adamlari'
A = os.path.join(OUT, NAME)

eksik = []


def kaynak(yol):
    if not os.path.exists(yol):
        eksik.append(yol)
        return None
    return yol


def png(src, klasor, ad, dpi):
    """Tam ölçü PNG'yi dpi bilgisiyle kaydet; opaksa RGB'ye çevir."""
    if not kaynak(src):
        return
    os.makedirs(os.path.join(A, klasor), exist_ok=True)
    im = Image.open(src)
    if im.mode == 'RGBA' and im.getextrema()[3][0] == 255:
        im = im.convert('RGB')
    im.save(os.path.join(A, klasor, ad + '.png'), dpi=(dpi, dpi), optimize=True)
    print(f'  {klasor}/{ad}.png  {im.size[0]}x{im.size[1]} px @{dpi} dpi')


def kopya(src, klasor, ad):
    if not kaynak(src):
        return
    os.makedirs(os.path.join(A, klasor), exist_ok=True)
    shutil.copyfile(src, os.path.join(A, klasor, ad))


def psd(ad, klasor, hedef):
    kopya(os.path.join(P, ad + '.psd'), klasor, hedef + '.psd')


shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(A)

# --- 01 Afişler (baskı) ---
k = '01-Afis-Baski'
for olcu, mm in [('A3', '297x420mm'), ('A4', '210x297mm'), ('50x70', '500x700mm')]:
    ad = f'Afis-{olcu}'
    kopya(os.path.join(E, 'kampanya', ad + '.pdf'), k, f'{ad}-{mm}-matbaa.pdf')
    png(os.path.join(P, ad + '.tam.png'), k, f'{ad}-{mm}', 300)
    psd(ad, k, f'{ad}-{mm}')

# --- sosyal medya ---
for klasor, ad, olcu in [
    ('02-Instagram', 'Afis-Instagram-Gonderi', '1080x1350'),
    ('02-Instagram', 'Afis-Instagram-Hikaye', '1080x1920'),
    ('03-TikTok-Reels', 'Afis-TikTok-Reels', '1080x1920'),
    ('04-X-Twitter', 'Afis-X-Twitter', '1600x900'),
    ('05-WhatsApp', 'Afis-WhatsApp-Durum', '1080x1920'),
    ('05-WhatsApp', 'Afis-WhatsApp-Kare', '1080x1080'),
    ('06-Facebook', 'Afis-Facebook', '1200x1500'),
]:
    png(os.path.join(P, ad + '.tam.png'), klasor, f'{ad}-{olcu}', 72)
    psd(ad, klasor, f'{ad}-{olcu}')

# --- 07 Etkinlik malzemeleri (taslak) ---
k = '07-Etkinlik-Malzemeleri-TASLAK'
kopya(os.path.join(E, '04-katilim-karti-A6.pdf'), k, 'Katilim-Karti-A6-105x148mm-on-arka-matbaa.pdf')
png(os.path.join(P, '04-katilim-karti-on.tam.png'), k, 'Katilim-Karti-A6-ON-105x148mm', 300)
png(os.path.join(P, '04-katilim-karti-arka.tam.png'), k, 'Katilim-Karti-A6-ARKA-105x148mm', 300)
kopya(os.path.join(E, '05-basari-belgesi-A4.pdf'), k, 'Basari-Belgesi-A4-297x210mm-matbaa.pdf')
png(os.path.join(P, '05-basari-belgesi-A4.tam.png'), k, 'Basari-Belgesi-A4-297x210mm', 300)
for r in ['4-hafta', '8-hafta', '12-hafta', 'fecrin-adami']:
    png(os.path.join(P, f'06-rozet-{r}.tam.png'), k, f'Rozet-{r}-100x100mm-seffaf', 300)
    psd(f'06-rozet-{r}', k, f'Rozet-{r}-100x100mm')
psd('04-katilim-karti-on', k, 'Katilim-Karti-A6-ON')
psd('04-katilim-karti-arka', k, 'Katilim-Karti-A6-ARKA')
psd('05-basari-belgesi-A4', k, 'Basari-Belgesi-A4')

# --- okuma notu ve fontlar ---
shutil.copyfile(os.path.join('scripts', 'arsiv-oku-beni.txt'), os.path.join(A, '00-OKU-BENI.txt'))
fd = os.path.join('assets', 'fontlar-psd')
if kaynak(fd):
    shutil.copytree(fd, os.path.join(A, '00-PSD-Fontlari-once-kur'))

if eksik:
    print('\n✗ Eksik dosyalar (önce npm run export ve npm run psd -- kampanya katilim basari rozet):')
    for e in eksik:
        print('   ', e)
    sys.exit(1)

zp = os.path.join(OUT, NAME + '.zip')
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for kok, _, dosyalar in os.walk(A):
        for d in sorted(dosyalar):
            tam = os.path.join(kok, d)
            z.write(tam, os.path.relpath(tam, OUT))
print(f'\n✓ {zp} ({os.path.getsize(zp) / 1e6:.0f} MB)')
