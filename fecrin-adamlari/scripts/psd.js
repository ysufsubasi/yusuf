/*
 * Tasarımları katmanlı PSD olarak dışa aktarır (Photoshop / Photopea'da açılır).
 *   npm run psd                → src/umde-*.html
 *   npm run psd -- afis post   → adında "afis" veya "post" geçen sayfalar
 *
 * Nasıl çalışır: sayfa Chromium'da açılır, her öğe tek başına (diğerleri gizliyken) şeffaf
 * arka planla çizilir ve ayrı katman olur. Yazılar Photoshop'ta düzenlenebilir YAZI katmanı
 * olarak yazılır (font, punto, renk, satır aralığı, harf aralığı, hizalama ile).
 *
 * Sayfadaki işaretler:
 *   data-group="Ad"         → klasör (içindeki her şey bu klasöre girer)
 *   data-layer="Ad"         → tek katman (içi düzleştirilir; içindeki yazılar yine ayrı katman olur)
 *   data-layer-after="Ad"   → öğenin ::after katmanını (ör. fotoğraf karartması) ayrı katman yap
 *   data-psd-scale="3.125"  → <html> üzerinde: çizim ölçeği (A3 için 300 dpi)
 *   data-psd="dosya"        → <html> üzerinde: export/psd/dosya.psd
 *   data-psd-dpi="300"      → <html> üzerinde: belge çözünürlüğü
 * İşaretsiz yazılar, ikonlar ([data-icon]) ve silüetler kendiliğinden katman olur.
 */
const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');
const { chromium } = require('playwright');
const { writePsdBuffer } = require('ag-psd');
const { start, ROOT } = require('./server');

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const SRC = path.join(ROOT, 'src');
const OUT = path.join(ROOT, 'export', 'psd');

// Google Fonts ailesi + kalınlık → Photoshop'un istediği PostScript adı
const W = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };
function psFont(family, weight, italic) {
  const fam = family.split(',')[0].replace(/["']/g, '').trim();
  const base = fam.replace(/\s+/g, '');
  let w = W[Math.round(weight / 100) * 100] || 'Regular';
  if (fam === 'Amiri') w = weight >= 600 ? 'Bold' : 'Regular';
  if (italic) w = w === 'Regular' ? 'Italic' : w + 'Italic';
  return { family: fam, name: `${base}-${w}` };
}

const PAGE_JS = (ri) => {
  /* tarayıcı tarafı: katman ağacını kur (ri: sayfadaki kaçıncı [data-export]) */
  const root = document.querySelectorAll('[data-export]')[ri];
  const css = document.createElement('style');
  css.textContent = `
    html.psd-mode, html.psd-mode body{background:transparent !important}
    html.psd-mode *{visibility:hidden !important}
    html.psd-mode .psd-on, html.psd-mode .psd-on *{visibility:visible !important}
    html.psd-mode defs, html.psd-mode defs *{visibility:visible !important}
    html.psd-mode .psd-on .psd-L, html.psd-mode .psd-on .psd-L *{visibility:hidden !important}
    html.psd-mode .psd-on.psd-noafter::after{display:none !important}
    html.psd-mode .psd-on.psd-onlyafter > *{visibility:hidden !important}
    html.psd-mode .psd-on.psd-onlyafter{background:transparent !important;box-shadow:none !important;border-color:transparent !important}
    html.psd-mode .psd-txt{background:transparent !important;border-color:transparent !important;box-shadow:none !important;outline:none !important}
    html.psd-mode .psd-txt.psd-deco-b::before, html.psd-mode .psd-txt.psd-deco-a::after{display:none !important}
    html.psd-mode .psd-box, html.psd-mode .psd-box *{color:transparent !important;-webkit-text-fill-color:transparent !important;text-shadow:none !important}
    html.psd-mode .psd-box::before, html.psd-mode .psd-box::after{-webkit-text-fill-color:currentColor !important}
  `;
  document.head.appendChild(css);

  const AUTO = '[data-logo],[data-icon],[data-skyline],[data-stars],[data-crescent],[data-qr],img';
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0.5 && r.height > 0.5 && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0;
  };
  const directText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
  const pseudoInfo = (el, which) => {
    const s = getComputedStyle(el, which);
    if (!s || s.content === 'none' || s.content === 'normal') return null;
    const deco = (s.backgroundImage !== 'none') || !/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor) ||
      parseFloat(s.borderTopWidth) > 0 || (s.maskImage && s.maskImage !== 'none') || (s.webkitMaskImage && s.webkitMaskImage !== 'none');
    const m = s.content.match(/^"(.*)"$/);
    const txt = m ? m[1] : '';
    return { deco: deco || (!txt && s.content.startsWith('counter') === false && !m), txt: deco ? '' : txt, counter: s.content.startsWith('counter') };
  };
  const hasBox = (el) => {
    const s = getComputedStyle(el);
    if (s.backgroundClip === 'text' || s.webkitBackgroundClip === 'text') return false;
    if (!/rgba\(0, 0, 0, 0\)|transparent/.test(s.backgroundColor)) return true;
    if (s.backgroundImage !== 'none') return true;
    if (s.boxShadow !== 'none') return true;
    if (['Top', 'Right', 'Bottom', 'Left'].some((k) => parseFloat(s['border' + k + 'Width']) > 0 && !/rgba\(0, 0, 0, 0\)/.test(s['border' + k + 'Color']))) return true;
    const b = pseudoInfo(el, '::before'), a = pseudoInfo(el, '::after');
    return !!((b && (b.deco || b.counter)) || (a && (a.deco || a.counter)));
  };
  const isText = (el) => (!el.closest('svg') || el.hasAttribute('data-psd-text')) && directText(el);

  let id = 0;
  const nodes = [];
  function mk(el, kind, name, extra = {}) {
    const n = { id: id++, kind, name, ...extra };
    el.classList.add('psd-L');
    el.dataset.psdId = n.id;
    nodes.push(n);
    return n;
  }
  function zkey(el) {
    let k = 0;
    for (let e = el; e && e !== root; e = e.parentElement) {
      const z = getComputedStyle(e).zIndex;
      if (z !== 'auto' && getComputedStyle(e).position !== 'static') k = +z;
    }
    return k;
  }
  function textName(el) {
    const t = (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim();
    return t.length > 38 ? t.slice(0, 36) + '…' : t;
  }
  function walk(el, out, textOnly = false) {
    for (const c of el.children) {
      if (c.tagName === 'TEMPLATE' || c.tagName === 'SCRIPT' || c.tagName === 'STYLE') continue;
      if (!visible(c) && !c.querySelector('*')) continue;
      if (textOnly) {
        if (isText(c) && visible(c)) { /* aşağıdaki yazı dalına düş */ } else { walk(c, out, true); continue; }
      }
      if (!textOnly && c.dataset.group) {
        const n = mk(c, 'group', c.dataset.group, { children: [] });
        n.z = zkey(c);
        out.push(n);
        walk(c, n.children);
      } else if (!textOnly && c.dataset.layer) {
        const n = mk(c, 'layer', c.dataset.layer, { after: c.dataset.layerAfter || '' });
        n.z = zkey(c);
        out.push(n);
        walk(c, out, true); // katmanın içindeki yazılar yine ayrı yazı katmanı
      } else if (isText(c) && visible(c)) {
        const b = pseudoInfo(c, '::before'), a = pseudoInfo(c, '::after');
        if (b && (b.deco || b.counter)) c.classList.add('psd-deco-b');
        if (a && (a.deco || a.counter)) c.classList.add('psd-deco-a');
        // uyarı: tek yazı katmanına farklı stilde alt öğe karışıyorsa (PSD yazı katmanı tek stil taşır)
        const cs0 = getComputedStyle(c);
        for (const k of c.querySelectorAll('*')) {
          if (k.matches(AUTO) || k.closest(AUTO) || !k.textContent.trim() || k.tagName === 'BR') continue;
          const ks = getComputedStyle(k);
          if (ks.fontSize !== cs0.fontSize || ks.fontWeight !== cs0.fontWeight || ks.color !== cs0.color || ks.fontFamily !== cs0.fontFamily) {
            (window.__psdWarn = window.__psdWarn || []).push(textName(c)); break;
          }
        }
        const n = mk(c, 'text', textName(c), { box: hasBox(c), pre: b && !b.deco && !b.counter ? b.txt : '', post: a && !a.deco && !a.counter ? a.txt : '' });
        n.z = zkey(c);
        out.push(n);
        // yazının içindeki ikonlar (ör. kutucuktaki hediye rozeti) yazıya gömülmesin: ayrı katman, yazının üstünde
        for (const ic of c.querySelectorAll(AUTO)) {
          if (!visible(ic)) continue;
          const m = mk(ic, 'layer', ic.dataset.icon ? 'İkon · ' + ic.dataset.icon : 'Görsel');
          m.z = n.z;
          out.push(m);
        }
      } else if (!textOnly && c.matches(AUTO) && visible(c)) {
        const nm = c.matches('[data-logo]') ? 'Kampanya logosu' : c.dataset.icon ? 'İkon · ' + c.dataset.icon : c.matches('[data-skyline]') ? 'Cami silüeti' :
          c.matches('[data-stars]') ? 'Yıldızlar' : c.matches('[data-crescent]') ? 'Hilal' : c.matches('[data-qr]') ? 'QR kod' : (c.alt || 'Görsel');
        const n = mk(c, 'layer', nm);
        n.z = zkey(c);
        out.push(n);
      } else {
        walk(c, out);
      }
    }
  }
  root.classList.add('psd-L');
  root.dataset.psdId = 'root';
  const tree = [];
  walk(root, tree);
  // sayfa düzeyinde z-index sırası (kararlı)
  tree.forEach((n, i) => (n.i = i));
  tree.sort((a, b) => (a.z - b.z) || (a.i - b.i));

  // yazı katmanlarının ölçüleri
  const pr = root.getBoundingClientRect();
  const cv = document.createElement('canvas').getContext('2d');
  for (const n of nodes.filter((n) => n.kind === 'text')) {
    const el = document.querySelector(`[data-psd-id="${n.id}"]`);
    const s = getComputedStyle(el);
    const isSvg = el instanceof SVGElement;
    const sk = isSvg ? el.getScreenCTM().a : 1; // SVG kullanıcı birimi → ekran pikseli
    const fs = parseFloat(s.fontSize) * sk;
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const chars = [];
    let tn;
    while ((tn = tw.nextNode())) {
      const ps = getComputedStyle(tn.parentElement);
      const tt = ps.textTransform;
      for (let i = 0; i < tn.data.length; i++) {
        const r = document.createRange();
        r.setStart(tn, i); r.setEnd(tn, i + 1);
        const rects = r.getClientRects();
        let ch = tn.data[i];
        if (tt === 'uppercase') ch = ch.toLocaleUpperCase('tr-TR');
        else if (tt === 'lowercase') ch = ch.toLocaleLowerCase('tr-TR');
        if (/\s/.test(ch)) ch = ' ';
        chars.push({ ch, r: rects[0] || null });
      }
    }
    // döndürülmüş / dikey yazı (writing-mode: vertical-*, transform: rotate)
    let rot = 0;
    if (!isSvg) {
      if (/^(vertical|sideways)/.test(s.writingMode)) rot += 90;
      for (let e = el; e && e !== root; e = e.parentElement) {
        const tm = getComputedStyle(e).transform;
        const mm = tm && tm !== 'none' && tm.match(/matrix\(([^)]+)\)/);
        if (mm) { const v = mm[1].split(',').map(Number); rot += Math.atan2(v[1], v[0]) * 180 / Math.PI; }
      }
      rot = ((rot % 360) + 540) % 360 - 180;
      if (Math.abs(rot) < 0.5) rot = 0;
    }
    if (isSvg || rot) { // tek satır, kutusu öğenin kendisi
      const r = el.getBoundingClientRect();
      chars.length = 0;
      let tx = el.textContent.replace(/\s+/g, ' ').trim();
      if (s.textTransform === 'uppercase') tx = tx.toLocaleUpperCase('tr-TR');
      chars.push({ ch: tx, r: { top: r.top, left: r.left, right: r.right, bottom: r.bottom, width: r.width } });
    }
    // satırlara böl
    const lines = [];
    let cur = null;
    for (const c of chars) {
      if (!c.r || c.r.width === 0) { if (cur) cur.t += c.ch === ' ' ? ' ' : c.ch; continue; }
      if (!cur || c.r.top > cur.top + fs * 0.6) { cur = { t: '', top: c.r.top, l: c.r.left, rr: c.r.right, bot: c.r.bottom }; lines.push(cur); }
      cur.t += c.ch; cur.l = Math.min(cur.l, c.r.left); cur.rr = Math.max(cur.rr, c.r.right);
    }
    const txtLines = lines.map((l) => l.t.replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (!txtLines.length) { n.kind = 'skip'; continue; }
    if (n.pre) txtLines[0] = n.pre + txtLines[0];
    if (n.post) txtLines[txtLines.length - 1] += n.post;
    const fam = s.fontFamily, it = s.fontStyle === 'italic';
    const fam0 = fam.split(',')[0].replace(/["']/g, '').trim();
    const have = [...document.fonts].filter((f) => f.family.replace(/["']/g, '') === fam0 && f.status === 'loaded' && (f.style === 'italic') === it)
      .flatMap((f) => { const w = String(f.weight).split(' ').map(Number); return w.length > 1 ? [w[0], w[1]] : w; });
    let wt = +s.fontWeight || 400;
    if (have.length) { const lo = Math.min(...have), hi = Math.max(...have); const exact = have.some((w, i) => w === wt);
      if (!exact) wt = Math.min(Math.max(wt, lo), hi); if (!have.includes(wt) && have.length && !(lo < wt && wt < hi && have.length === 2)) wt = have.reduce((a, w) => Math.abs(w - wt) < Math.abs(a - wt) ? w : a, have[0]); }
    cv.font = `${it ? 'italic ' : ''}${wt} ${fs}px ${fam}`;
    const m = cv.measureText('Hg');
    const asc = m.fontBoundingBoxAscent;
    const ls = (s.letterSpacing === 'normal' ? 0 : parseFloat(s.letterSpacing)) * sk;
    let align = isSvg ? ({ middle: 'center', end: 'right' }[s.textAnchor] || 'left') : s.textAlign;
    if (align === 'start' || align === 'left' || align === 'justify') align = 'left';
    if (align === 'end') align = 'right';
    const l0 = lines[0];
    const x = align === 'center' ? lines.reduce((a, l) => a + (l.l + l.rr - ls) / 2, 0) / lines.length
      : align === 'right' ? Math.max(...lines.map((l) => l.rr - ls)) : Math.min(...lines.map((l) => l.l));
    const lh = lines.length > 1 ? (lines[lines.length - 1].top - l0.top) / (lines.length - 1)
      : (s.lineHeight === 'normal' ? fs * 1.2 : parseFloat(s.lineHeight));
    // renk: gradyan yazıda açık renk
    let col = isSvg ? s.fill : s.webkitTextFillColor && !/rgba\(0, 0, 0, 0\)/.test(s.webkitTextFillColor) ? s.webkitTextFillColor : s.color;
    if (/rgba\(0, 0, 0, 0\)|transparent/.test(col)) col = 'rgb(255, 255, 255)';
    const cm = col.match(/[\d.]+/g).map(Number);
    n.t = { text: txtLines.join('\n'), x: x - pr.left, y: l0.top + asc - pr.top, size: fs, leading: lh, tracking: fs ? ls / fs * 1000 : 0,
      color: { r: cm[0], g: cm[1], b: cm[2] }, opacity: cm[3] ?? 1, family: fam, weight: wt, italic: it, align, rot };
    if (rot) { // taban çizgisinin ortası: kutu merkezinden yazının "aşağı" yönüne (asc-desc)/2
      const r = el.getBoundingClientRect(), th = rot * Math.PI / 180;
      const dx = Math.cos(th), dy = Math.sin(th), nx = -Math.sin(th), ny = Math.cos(th);
      const off = (asc - m.fontBoundingBoxDescent) / 2;
      const cx = (r.left + r.right) / 2 + nx * off - dx * ls / 2, cy = (r.top + r.bottom) / 2 + ny * off - dy * ls / 2;
      Object.assign(n.t, { x: cx - pr.left, y: cy - pr.top, align: 'center', leading: fs * 1.2 });
    }
  }
  window.__psd = { tree, rect: { x: pr.left, y: pr.top, w: pr.width, h: pr.height }, warn: window.__psdWarn || [] };
  return window.__psd;
};

function decode(buf) { return PNG.sync.read(buf); }
function crop(png, w, h) {
  if (png.width === w && png.height === h) return png;
  const out = { width: w, height: h, data: Buffer.alloc(w * h * 4) };
  for (let y = 0; y < Math.min(h, png.height); y++) png.data.copy(out.data, y * w * 4, y * png.width * 4, y * png.width * 4 + Math.min(w, png.width) * 4);
  return out;
}
function trim(png) {
  const { width: w, height: h, data } = png;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] > 2) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const out = new Uint8ClampedArray(cw * ch * 4);
  for (let y = 0; y < ch; y++) out.set(data.subarray(((y + y0) * w + x0) * 4, ((y + y0) * w + x0 + cw) * 4), y * cw * 4);
  return { x: x0, y: y0, w: cw, h: ch, data: out };
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const server = await start(0);
  const base = `http://127.0.0.1:${server.address().port}/src/`;
  const browser = await chromium.launch();
  const files = fs.readdirSync(SRC).filter((f) => f.endsWith('.html'))
    .filter((f) => (args.length ? args.some((k) => f.includes(k)) : f.startsWith('umde-')));

  for (const file of files) {
    // ölçek ve dpi sayfadan
    let ctx = await browser.newContext({ viewport: { width: 1200, height: 900 } });
    let page = await ctx.newPage();
    await page.goto(base + file, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
    const meta = await page.evaluate(() => {
      const roots = [...document.querySelectorAll('[data-export]')];
      return { s: +(document.documentElement.dataset.psdScale || 1), dpi: +(document.documentElement.dataset.psdDpi || 72),
        names: roots.map((r) => (roots.length === 1 && document.documentElement.dataset.psd) || r.dataset.psd || r.dataset.export),
        transparent: roots.map((r) => r.hasAttribute('data-transparent')) };
    });
    await ctx.close();
    const S = meta.s;
    for (let ri = 0; ri < meta.names.length; ri++) {
    meta.name = meta.names[ri];
    const TRANSP = meta.transparent[ri];
    ctx = await browser.newContext({ viewport: { width: 1200, height: 900 }, deviceScaleFactor: S });
    page = await ctx.newPage();
    page.on('pageerror', (e) => console.error(`  ! ${file}: ${e.message}`));
    await page.goto(base + file, { waitUntil: 'networkidle' });
    await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
    const size = await page.evaluate(() => ({ w: Math.ceil(document.documentElement.scrollWidth), h: Math.ceil(document.documentElement.scrollHeight) }));
    await page.setViewportSize({ width: Math.max(size.w, 400), height: Math.max(size.h, 400) });
    await page.waitForTimeout(300);

    const { tree, rect, warn } = await page.evaluate(PAGE_JS, ri);
    if (warn.length) console.log(`  ! ${file}: karışık stilli yazı (tek katmanda tek stil olur): ${warn.join(' | ')}`);
    // tam ölçü: Playwright kırpmayı tam CSS pikseline yuvarladığı için yukarı yuvarlayıp hedef ölçüye kes
    // (ör. A4 297 mm @300 dpi = 3508 px, A6 105 mm = 1240 px)
    const clip = { x: Math.floor(rect.x), y: Math.floor(rect.y), width: Math.ceil(rect.w), height: Math.ceil(rect.h) };
    const DW = Math.round(rect.w * S), DH = Math.round(rect.h * S);
    const flat = crop(decode(await page.screenshot({ clip, animations: 'disabled', omitBackground: TRANSP })), DW, DH);

    // tek öğeyi çiz
    async function shot(id, extra = []) {
      await page.evaluate(([id, extra]) => {
        document.documentElement.classList.add('psd-mode');
        const el = document.querySelector(`[data-psd-id="${id}"]`);
        el.classList.add('psd-on', ...extra);
      }, [String(id), extra]);
      const png = decode(await page.screenshot({ clip, omitBackground: true, animations: 'disabled' }));
      await page.evaluate(([id, extra]) => {
        const el = document.querySelector(`[data-psd-id="${id}"]`);
        el.classList.remove('psd-on', ...extra);
        document.documentElement.classList.remove('psd-mode');
      }, [String(id), extra]);
      return trim(png);
    }
    const toLayer = (name, t, more = {}) => (t ? { name, left: t.x, top: t.y, imageData: { width: t.w, height: t.h, data: t.data }, ...more } : null);
    let count = 0;
    const rgb = (c) => c;

    async function build(list) {
      const out = [];
      for (const n of list) {
        if (n.kind === 'skip') continue;
        if (n.kind === 'group') {
          const kids = [];
          const own = await shot(n.id);
          if (own) kids.push(toLayer(n.name + ' · zemin', own));
          kids.push(...(await build(n.children)));
          if (kids.length) out.push({ name: n.name, opened: true, children: kids });
        } else if (n.kind === 'layer') {
          if (n.after) {
            const a = await shot(n.id, ['psd-noafter']);
            const b = await shot(n.id, ['psd-onlyafter']);
            if (a) out.push(toLayer(n.name, a));
            if (b) out.push(toLayer(n.after, b));
          } else {
            const a = await shot(n.id);
            if (a) out.push(toLayer(n.name, a));
          }
        } else if (n.kind === 'text') {
          if (n.box) {
            const b = await shot(n.id, ['psd-box']);
            if (b) out.push(toLayer(n.name + ' · kutu', b));
          }
          const t = await shot(n.id, ['psd-txt']);
          if (!t) continue;
          const T = n.t;
          const f = psFont(T.family, T.weight, T.italic);
          const k = 72 / meta.dpi; // punto = piksel × 72/dpi
          out.push(toLayer(n.name, t, {
            opacity: T.opacity,
            text: {
              text: T.text,
              transform: T.rot
                ? [Math.cos(T.rot * Math.PI / 180) / k, Math.sin(T.rot * Math.PI / 180) / k, -Math.sin(T.rot * Math.PI / 180) / k, Math.cos(T.rot * Math.PI / 180) / k, T.x * S, T.y * S]
                : [1 / k, 0, 0, 1 / k, T.x * S, T.y * S],
              antiAlias: 'smooth',
              style: {
                font: { name: f.name }, fontSize: T.size * S * k, fillColor: rgb(T.color),
                tracking: Math.round(T.tracking), autoLeading: false, leading: T.leading * S * k,
              },
              paragraphStyle: { justification: T.align },
            },
          }));
        }
        count++;
      }
      return out;
    }

    const bg = await shot('root');
    const kids = [];
    if (bg) kids.push(toLayer('Arka plan', bg));
    kids.push(...(await build(tree)));
    // ag-psd: ilk eleman en altta; bizim listemiz de alttan üste
    const psd = {
      width: DW, height: DH,
      imageData: { width: DW, height: DH, data: new Uint8ClampedArray(flat.data) },
      imageResources: { resolutionInfo: { horizontalResolution: meta.dpi, horizontalResolutionUnit: 'PPI', widthUnit: 'Centimeters',
        verticalResolution: meta.dpi, verticalResolutionUnit: 'PPI', heightUnit: 'Centimeters' } },
      children: kids,
    };
    const outFile = path.join(OUT, path.basename(meta.name) + '.psd');
    fs.writeFileSync(outFile, writePsdBuffer(psd, { generateThumbnail: false }));
    // kontrol: katmanları üst üste bindir, düz görüntüyle karşılaştır
    const comp = new Float32Array(DW * DH * 4);
    const flatList = [];
    (function f(l) { for (const c of l) c.children ? f(c.children) : flatList.push(c); })(kids);
    for (const L of flatList) {
      const { width: w, height: h, data } = L.imageData;
      const op = L.opacity ?? 1;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const X = x + L.left, Y = y + L.top;
        if (X < 0 || Y < 0 || X >= DW || Y >= DH) continue;
        const i = (y * w + x) * 4, j = (Y * DW + X) * 4;
        const a = data[i + 3] / 255 * op;
        if (!a) continue;
        const ia = 1 - a;
        comp[j] = data[i] * a + comp[j] * ia; comp[j + 1] = data[i + 1] * a + comp[j + 1] * ia; comp[j + 2] = data[i + 2] * a + comp[j + 2] * ia;
        comp[j + 3] = a * 255 + comp[j + 3] * ia;
      }
    }
    let diff = 0, bad = 0;
    for (let j = 0; j < DW * DH * 4; j += 4) {
      const d = (Math.abs(comp[j] - flat.data[j]) + Math.abs(comp[j + 1] - flat.data[j + 1]) + Math.abs(comp[j + 2] - flat.data[j + 2])) / 3;
      diff += d; if (d > 40) bad++;
    }
    const cp = new PNG({ width: DW, height: DH });
    for (let j = 0; j < comp.length; j++) cp.data[j] = j % 4 === 3 ? 255 : Math.round(comp[j]);
    fs.writeFileSync(outFile.replace(/\.psd$/, '.kontrol.png'), PNG.sync.write(cp));
    // teslim için tam ölçü orijinal görsel (doğrudan tarayıcı çizimi; şeffaf parçalarda şeffaf)
    const tam = new PNG({ width: DW, height: DH }); flat.data.copy ? flat.data.copy(tam.data) : tam.data.set(flat.data);
    fs.writeFileSync(outFile.replace(/\.psd$/, '.tam.png'), PNG.sync.write(tam));
    const texts = flatList.filter((l) => l.text).length;
    console.log(`✓ ${file} → ${path.relative(ROOT, outFile)}  ${DW}×${DH}px @${meta.dpi}dpi · ${flatList.length} katman (${texts} yazı) · `
      + `fark ort. ${(diff / (DW * DH)).toFixed(2)}, belirgin fark %${(bad / (DW * DH) * 100).toFixed(2)} · ${(fs.statSync(outFile).size / 1e6).toFixed(1)} MB`);
    await ctx.close();
    }
  }
  await browser.close();
  server.close();
})().catch((e) => { console.error(e); process.exit(1); });
