/*
 * Tüm tasarımları dışa aktarır.
 *   npm run export                 → hepsi
 *   npm run export -- afis          → sadece adında "afis" geçen HTML dosyaları
 *   npm run export -- --cmyk        → PDF'lerin yanına matbaa için CMYK kopyası (Ghostscript gerekir)
 *
 * Her HTML'de:
 *   [data-export="dosya-adi"]        → export/dosya-adi.png  (deviceScaleFactor: 2)
 *   [data-transparent] ile birlikte  → şeffaf arka planlı PNG
 *   <html data-pdf="dosya-adi">      → export/dosya-adi.pdf  (CSS @page ölçüsünde, vektörel)
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const QRCode = require('qrcode');
const { start, ROOT } = require('./server');

const args = process.argv.slice(2);
const CMYK = args.includes('--cmyk');
const filters = args.filter((a) => !a.startsWith('--'));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'export');

async function makeQR() {
  const content = JSON.parse(fs.readFileSync(path.join(ROOT, 'content.json'), 'utf8'));
  const link = (content.etkinlik || {}).kayit_linki || '';
  const qrFile = path.join(ROOT, 'assets', 'qr-kayit.svg');
  if (!link || /^\s*\[.*\]\s*$/.test(link)) {
    if (fs.existsSync(qrFile)) fs.unlinkSync(qrFile);
    console.log('• QR: kayıt linki henüz yer tutucu, QR alanı boş çerçeve olarak basılacak.');
    return;
  }
  const svg = await QRCode.toString(link, { type: 'svg', margin: 1, errorCorrectionLevel: 'M', color: { dark: '#0B1D3A', light: '#FFF8EC' } });
  fs.writeFileSync(qrFile, svg);
  console.log(`• QR üretildi: ${link}`);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  await makeQR();
  const server = await start(0);
  const base = `http://127.0.0.1:${server.address().port}/src/`;
  const browser = await chromium.launch();
  const files = fs.readdirSync(SRC).filter((f) => f.endsWith('.html'))
    .filter((f) => !filters.length || filters.some((k) => f.includes(k)));
  const made = [];

  for (const file of files) {
    const ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: 2 });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => console.error(`  ! ${file}: ${e.message}`));
    await page.goto(base + file, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });

    // tüm sayfa görünsün diye pencereyi içeriğe göre büyüt
    const size = await page.evaluate(() => ({ w: Math.ceil(document.documentElement.scrollWidth), h: Math.ceil(document.documentElement.scrollHeight) }));
    await page.setViewportSize({ width: Math.max(size.w, 400), height: Math.max(size.h, 400) });
    await page.waitForTimeout(200);

    const targets = await page.$$('[data-export]');
    for (const el of targets) {
      const name = await el.getAttribute('data-export');
      const transparent = (await el.getAttribute('data-transparent')) !== null;
      const out = path.join(OUT, `${name}.png`);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await el.screenshot({ path: out, omitBackground: transparent, animations: 'disabled' });
      made.push(out);
    }

    const pdfName = await page.evaluate(() => document.documentElement.dataset.pdf || '');
    if (pdfName) {
      const out = path.join(OUT, `${pdfName}.pdf`);
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
      made.push(out);
      if (CMYK) {
        const cmyk = path.join(OUT, `${pdfName}-CMYK.pdf`);
        execFileSync('gs', ['-q', '-dBATCH', '-dNOPAUSE', '-dSAFER', '-sDEVICE=pdfwrite', '-dPDFSETTINGS=/prepress',
          '-sColorConversionStrategy=CMYK', '-dProcessColorModel=/DeviceCMYK', `-sOutputFile=${cmyk}`, out]);
        made.push(cmyk);
      }
    }
    console.log(`✓ ${file}`);
    await ctx.close();
  }

  await browser.close();
  server.close();
  console.log('\nÜretilen dosyalar:');
  made.forEach((m) => console.log('  ' + path.relative(ROOT, m)));
})().catch((e) => { console.error(e); process.exit(1); });
