/*
 * Kalite kontrolü: npm run kontrol
 *  - Her metin öğesinin gerçekten Amiri / Playfair Display / Nunito / Poppins ile çizildiğini doğrular
 *    (Türkçe ve Arapça karakterler yedek fonta düşerse uyarır).
 *  - Kutusundan taşan metinleri listeler.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { start, ROOT } = require('./server');
const OK = new Set(['Amiri', 'Playfair Display', 'Nunito', 'Poppins', 'Cinzel']);

(async () => {
  const server = await start(0);
  const base = `http://127.0.0.1:${server.address().port}/src/`;
  const browser = await chromium.launch();
  let problems = 0;
  for (const file of fs.readdirSync(path.join(ROOT, 'src')).filter((f) => f.endsWith('.html'))) {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
    await page.goto(base + file, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready="1"]');
    // her metin taşıyan öğeye işaret koy
    const n = await page.evaluate(() => {
      let i = 0;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const seen = new Set();
      while (walker.nextNode()) {
        const t = walker.currentNode;
        if (!t.textContent.trim()) continue;
        const el = t.parentElement;
        if (!el || seen.has(el) || el.closest('script,style,template')) continue;
        seen.add(el); el.setAttribute('data-qa', i++);
      }
      return i;
    });
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
    const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
    const bad = [];
    for (let i = 0; i < n; i++) {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-qa="${i}"]` });
      if (!nodeId) continue;
      const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
      const wrong = fonts.filter((f) => ![...OK].some((o) => f.familyName.startsWith(o)) && f.glyphCount > 0);
      if (wrong.length) {
        const txt = await page.$eval(`[data-qa="${i}"]`, (e) => e.textContent.trim().slice(0, 50));
        bad.push(`yedek font (${wrong.map((w) => w.familyName + ':' + w.glyphCount).join(', ')}): "${txt}"`);
      }
    }
    const overflow = await page.evaluate(() => [...document.querySelectorAll('[data-qa]')]
      .filter((e) => { const cs = getComputedStyle(e); return cs.display !== 'inline' && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2) && cs.overflow !== 'visible' ? true : (e.scrollWidth > e.clientWidth + 2 && cs.display !== 'inline' && e.clientWidth > 0 && cs.whiteSpace !== 'normal'); })
      .map((e) => 'taşma: "' + e.textContent.trim().slice(0, 50) + '"'));
    const all = [...bad, ...overflow];
    problems += all.length;
    console.log(`${all.length ? '✗' : '✓'} ${file} (${n} metin öğesi)`);
    all.forEach((m) => console.log('    ' + m));
    await page.close();
  }
  await browser.close(); server.close();
  console.log(problems ? `\n${problems} sorun bulundu.` : '\nSorun bulunmadı.');
  process.exit(problems ? 1 : 0);
})();
