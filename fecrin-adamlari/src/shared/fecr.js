/*
 * Fecrin Adamları – ortak yardımcılar
 * - content.json'u okur, [data-t] / [data-list] alanlarını doldurur
 * - [data-logo]   : kampanya logosunu (assets/fecrin-adamlari-logo.svg) satır içi ekler
 * - [data-umde]   : dikey UMDE logosu: üstte assets/umde-isaret.png, tam altında Cinzel ile "UMDE"
 *                   (yazı genişliği işaret genişliğine eşitlenir; koyu zeminde beyaz). İşaret yoksa yer tutucu
 * - [data-icon]   : assets/icons/<ad>.svg ikonunu satır içi ekler
 * - [data-qr]     : assets/qr-kayit.svg varsa onu, yoksa QR yer tutucusunu gösterir
 * - [data-skyline]: ufuk çizgisindeki cami silüeti
 * - [data-stars]  : yıldızlı gökyüzü
 * - [data-crescent]: hilal
 * Sayfa, isteğe bağlı olarak window.pageInit = async (content) => {...} tanımlayabilir.
 * Her şey hazır olunca <body data-ready="1"> olur (dışa aktarma scripti bunu bekler).
 */
(function () {
  const ROOT = '../';

  /* ---------- yardımcılar ---------- */
  const get = (obj, path) =>
    path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

  const isPlaceholder = (v) => typeof v === 'string' && /^\s*\[.*\]\s*$/.test(v);

  // deterministik rastgele (her dışa aktarımda aynı yıldız düzeni)
  function rng(seed) {
    let s = seed >>> 0 || 1;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }

  async function fetchText(url) {
    try {
      const r = await fetch(url, { cache: 'no-store' });
      return r.ok ? await r.text() : null;
    } catch (e) {
      return null;
    }
  }

  /* ---------- içerik bağlama ---------- */
  function bindText(scope, data) {
    scope.querySelectorAll('[data-t]').forEach((el) => {
      const v = get(data, el.dataset.t);
      if (v === undefined || v === null || v === '') {
        const target = el.dataset.hideParent ? el.closest(el.dataset.hideParent) : el;
        if (target) target.hidden = true;
        return;
      }
      el.textContent = v;
      if (isPlaceholder(v)) el.classList.add('is-placeholder');
    });
  }

  function bindLists(scope, data) {
    scope.querySelectorAll('[data-list]').forEach((el) => {
      const arr = get(data, el.dataset.list) || [];
      const tpl = el.querySelector('template');
      if (!tpl) return;
      arr.forEach((item, i) => {
        const frag = tpl.content.cloneNode(true);
        frag.querySelectorAll('[data-f]').forEach((f) => {
          const k = f.dataset.f;
          const v = k === '.' ? item : k === '#' ? String(i + 1) : get(item, k);
          if (f.dataset.attr) f.setAttribute(f.dataset.attr, v);
          else {
            f.textContent = v ?? '';
            if (isPlaceholder(v)) f.classList.add('is-placeholder');
          }
        });
        el.appendChild(frag);
      });
    });
  }

  /* ---------- cami silüeti ---------- */
  function skylineSVG(opts = {}) {
    const r = rng(opts.seed || 7);
    const W = 1200, G = 300;
    let houses = '';
    const block = (x0, x1) => {
      let x = x0;
      while (x < x1) {
        const w = 26 + r() * 40;
        const h = 14 + r() * 30;
        const xx = Math.min(x + w, x1);
        const kind = r();
        if (kind < 0.18) {
          // servi ağacı
          const cx = x + w / 2, th = 40 + r() * 30;
          houses += `<path d="M${cx} ${G - th} C ${cx + 9} ${G - th * 0.6}, ${cx + 8} ${G - 6}, ${cx} ${G} C ${cx - 8} ${G - 6}, ${cx - 9} ${G - th * 0.6}, ${cx} ${G - th} Z"/>`;
        } else if (kind < 0.62) {
          // kırma çatılı ev
          houses += `<path d="M${x} ${G} V${G - h} L${(x + xx) / 2} ${G - h - 10 - r() * 6} L${xx} ${G - h} V${G} Z"/>`;
        } else {
          houses += `<rect x="${x}" y="${G - h}" width="${xx - x}" height="${h}"/>`;
        }
        x = xx + (r() < 0.3 ? 4 : 0);
      }
    };
    block(0, 318);
    block(882, W);

    const minaret = (cx, top) => `
      <rect x="${cx - 12}" y="${G - 46}" width="24" height="46"/>
      <rect x="${cx - 8}" y="${top + 52}" width="16" height="${G - top - 52}"/>
      <rect x="${cx - 13}" y="${top + 110}" width="26" height="6" rx="2"/>
      <rect x="${cx - 13}" y="${top + 170}" width="26" height="6" rx="2"/>
      <rect x="${cx - 9}" y="${top + 44}" width="18" height="10"/>
      <path d="M${cx - 9} ${top + 46} L${cx} ${top} L${cx + 9} ${top + 46} Z"/>
      <rect x="${cx - 1}" y="${top - 12}" width="2" height="14"/>`;

    const mosque = `
      ${minaret(360, 18)}
      ${minaret(840, 18)}
      <!-- yan revaklar -->
      <rect x="395" y="252" width="410" height="48"/>
      <path d="M405 254 A26 22 0 0 1 457 254 Z"/>
      <path d="M743 254 A26 22 0 0 1 795 254 Z"/>
      <!-- ana gövde -->
      <rect x="446" y="214" width="308" height="86"/>
      <!-- yarım kubbeler -->
      <path d="M440 216 A58 46 0 0 1 556 216 Z"/>
      <path d="M644 216 A58 46 0 0 1 760 216 Z"/>
      <!-- kasnak -->
      <rect x="512" y="180" width="176" height="36"/>
      <!-- küçük köşe kubbeleri -->
      <path d="M494 182 A18 16 0 0 1 530 182 Z"/><rect x="494" y="182" width="36" height="34"/>
      <path d="M670 182 A18 16 0 0 1 706 182 Z"/><rect x="670" y="182" width="36" height="34"/>
      <!-- ana kubbe -->
      <path d="M506 182 C 506 120, 550 92, 600 92 C 650 92, 694 120, 694 182 Z"/>
      <!-- alem -->
      <rect x="598" y="62" width="4" height="32"/>
      <circle cx="600" cy="78" r="5"/>`;

    let windows = '';
    if (opts.windows) {
      const arch = (x, y, w, h) =>
        `<path d="M${x} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2} V${y + h} Z"/>`;
      for (let i = 0; i < 7; i++) windows += arch(527 + i * 22, 190, 10, 20);
      for (let i = 0; i < 9; i++) windows += arch(462 + i * 32, 240, 12, 28);
      windows = `<g fill="${opts.windows}" opacity="0.9">${windows}</g>`;
    }

    const ground = `<rect x="0" y="${G - 3}" width="${W}" height="3"/>`;
    return `<svg viewBox="0 0 ${W} ${G}" preserveAspectRatio="xMidYMax meet" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:auto" aria-hidden="true">
      <g fill="currentColor">${houses}${mosque}${ground}</g>${windows}</svg>`;
  }

  /* ---------- hilal ---------- */
  function crescentPath(cx, cy, R, dx, dy, r) {
    // dış daire (cx,cy,R) eksi iç daire (cx+dx, cy+dy, r)
    const x2 = cx + dx, y2 = cy + dy;
    const d = Math.hypot(dx, dy);
    const a = (R * R - r * r + d * d) / (2 * d);
    const h = Math.sqrt(Math.max(R * R - a * a, 0));
    const xm = cx + (a * dx) / d, ym = cy + (a * dy) / d;
    const p1 = [xm + (h * dy) / d, ym - (h * dx) / d];
    const p2 = [xm - (h * dy) / d, ym + (h * dx) / d];
    return `M${p1[0]} ${p1[1]} A${R} ${R} 0 1 0 ${p2[0]} ${p2[1]} A${r} ${r} 0 0 1 ${p1[0]} ${p1[1]} Z`;
  }
  function crescentSVG(color) {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style="display:block;width:100%;height:100%" aria-hidden="true">
      <path d="${crescentPath(50, 50, 44, 17, -13, 37)}" fill="${color || 'currentColor'}"/></svg>`;
  }

  /* ---------- yıldızlar ---------- */
  function starsSVG(count, seed, maxY, avoid) {
    const r = rng(seed || 11);
    let out = '';
    for (let i = 0; i < count; i++) {
      const x = r() * 100, y = r() * (maxY || 100);
      if (avoid && avoid.some(([a, b, c, d]) => x > a && x < c && y > b && y < d)) { r(); r(); r(); continue; }
      const s = r();
      const op = (0.35 + r() * 0.65) * (1 - y / ((maxY || 100) * 1.25));
      if (s > 0.92) {
        const k = 0.9 + r() * 0.9;
        out += `<path transform="translate(${x} ${y}) scale(${k * 0.12})" d="M0 -10 C1 -2 2 -1 10 0 C2 1 1 2 0 10 C-1 2 -2 1 -10 0 C-2 -1 -1 -2 0 -10Z" fill="#FFF8EC" opacity="${Math.min(1, op + 0.3)}"/>`;
      } else {
        out += `<circle cx="${x}" cy="${y}" r="${0.08 + s * 0.16}" fill="#FFF8EC" opacity="${op}"/>`;
      }
    }
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" style="position:absolute;inset:0;width:100%;height:100%" aria-hidden="true">${out}</svg>`;
  }

  /* ---------- ortak bileşen stilleri ---------- */
  const css = `
    [hidden]{display:none !important}
    [data-logo] svg{display:block;width:100%;height:auto;overflow:visible}
    [data-icon] svg{display:block;width:100%;height:100%}
    [data-umde]{display:flex;align-items:center;justify-content:center}
    [data-umde] img{display:block;max-width:100%;max-height:100%;object-fit:contain}
    .umde-lock{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:space-between}
    .umde-lock img{height:71%;width:auto;max-height:none}
    .umde-wm{display:block;font-family:'Cinzel',serif;font-weight:800;line-height:.74;letter-spacing:.14em;margin-right:-.14em;
      color:#0E61A3;white-space:nowrap;padding-top:.04em}
    [data-zemin="koyu"] .umde-wm{color:#fff}
    .umde-ph{display:flex;align-items:center;gap:.55em;color:inherit;line-height:1}
    .umde-ph .mark{flex:none;width:2.6em;height:2.6em;border:.09em solid currentColor;border-radius:50%;
      display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-weight:700;font-size:1em;letter-spacing:.02em}
    .umde-ph .mark span{font-size:.56em;letter-spacing:.04em}
    .umde-ph .txt{display:flex;flex-direction:column;gap:.28em;text-align:left}
    .umde-ph .txt b{font-family:'Playfair Display',serif;font-weight:700;font-size:1.25em;letter-spacing:.12em}
    .umde-ph .txt small{font-family:'Nunito',sans-serif;font-weight:600;font-size:.62em;opacity:.85;letter-spacing:.02em}
    .qr-ph{width:100%;height:100%;border:2px dashed currentColor;border-radius:8%;display:flex;flex-direction:column;
      align-items:center;justify-content:center;gap:6%;opacity:.85;font-family:'Nunito',sans-serif;font-weight:800;letter-spacing:.12em}
    .qr-ph [data-icon]{width:38%;height:38%}
    [data-qr] > svg{display:block;width:100%;height:100%}
    [data-foto]{position:relative;overflow:hidden}
    .foto-ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;
      background:repeating-linear-gradient(135deg,#24324a 0 18px,#1f2c42 18px 36px);color:rgba(255,255,255,.55);
      font-family:'Poppins','Nunito',sans-serif;font-weight:700;letter-spacing:.2em;font-size:18px}
    .foto-ph [data-icon]{width:64px;height:64px}
  `;

  async function injectAll(content) {
    if (!document.querySelector('link[href*="Cinzel"]')) {
      const fl = document.createElement('link');
      fl.rel = 'stylesheet';
      fl.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@800&display=swap';
      document.head.appendChild(fl);
    }
    const st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    // logo
    const logoEls = document.querySelectorAll('[data-logo]');
    if (logoEls.length) {
      let svg = await fetchText(ROOT + 'assets/fecrin-adamlari-logo.svg');
      if (svg) {
        svg = svg.replace(/@import\s+url\([^)]*\)\s*;/, '').replace(/<\?xml[^>]*>/, '');
        logoEls.forEach((el) => (el.innerHTML = svg));
      }
    }

    // dernek logosu
    document.querySelectorAll('[data-umde]').forEach((el) => {
      const d = content.dernek || {};
      const ph = `<div class="umde-ph"><div class="mark"><span>${d.kisa_ad || 'UMDE'}</span></div>
        <div class="txt"><b>${d.kisa_ad || 'UMDE'}</b>${el.dataset.umde === 'kisa' ? '' : `<small>${d.ad || ''}</small>`}</div></div>`;
      el.innerHTML = '';
      el.__wait = new Promise((res) => {
        const img = new Image();
        img.alt = '';
        img.onload = () => {
          const lock = document.createElement('div');
          lock.className = 'umde-lock';
          lock.dataset.group = 'UMDE logosu';
          const wm = document.createElement('span');
          wm.className = 'umde-wm';
          wm.textContent = d.kisa_ad || 'UMDE';
          lock.append(img, wm);
          el.appendChild(lock);
          res();
        };
        img.onerror = () => { el.innerHTML = ph; res(); };
        img.src = ROOT + 'assets/umde-isaret.png';
      });
    });
    await Promise.all([...document.querySelectorAll('[data-umde]')].map((e) => e.__wait));

    // fotoğraf: data-foto="" → content.foto.dosya, data-foto="dikey" → content.foto.dikey_dosya; yoksa yer tutucu
    for (const el of document.querySelectorAll('[data-foto]')) {
      const key = el.dataset.foto;
      const file = get(content, key ? `foto.${key}_dosya` : 'foto.dosya');
      const ok = await new Promise((res) => {
        if (!file) return res(false);
        const img = new Image();
        img.onload = () => {
          img.style.cssText = `display:block;width:100%;height:100%;object-fit:cover;object-position:${el.dataset.pos || '50% 50%'};transform:scale(${el.dataset.zoom || 1});transform-origin:${el.dataset.origin || el.dataset.pos || '50% 50%'}`;
          el.prepend(img); res(true);
        };
        img.onerror = () => res(false);
        img.src = ROOT + file;
      });
      if (!ok) el.insertAdjacentHTML('afterbegin',
        `<div class="foto-ph"><i data-icon="camera-ph"></i><span>FOTOĞRAF ALANI</span></div>`);
    }

    // QR
    for (const el of document.querySelectorAll('[data-qr]')) {
      const link = get(content, 'etkinlik.kayit_linki');
      const svg = link && !isPlaceholder(link) ? await fetchText(ROOT + 'assets/qr-kayit.svg') : null;
      el.innerHTML = svg || `<div class="qr-ph"><i data-icon="qrcode-ph"></i><span>QR KOD</span></div>`;
    }

    // ikonlar
    const cache = {};
    for (const el of document.querySelectorAll('[data-icon]')) {
      const name = el.dataset.icon;
      if (name === 'camera-ph') {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h1a2 2 0 0 0 2 -2a1 1 0 0 1 1 -1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-9a2 2 0 0 1 2 -2"/><path d="M9 13a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>`;
        continue;
      }
      if (name === 'qrcode-ph') {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/></svg>`;
        continue;
      }
      if (!(name in cache)) cache[name] = await fetchText(ROOT + `assets/icons/${name}.svg`);
      if (cache[name]) el.innerHTML = cache[name];
    }

    document.querySelectorAll('[data-skyline]').forEach((el) => {
      el.innerHTML = skylineSVG({ seed: +el.dataset.seed || 7, windows: el.dataset.windows || null });
    });
    document.querySelectorAll('[data-stars]').forEach((el) => {
      el.insertAdjacentHTML('afterbegin', starsSVG(+el.dataset.stars || 60, +el.dataset.seed || 11, +el.dataset.maxy || 100,
        el.dataset.avoid ? el.dataset.avoid.split('|').map((z) => z.split(',').map(Number)) : null));
    });
    document.querySelectorAll('[data-crescent]').forEach((el) => {
      el.innerHTML = crescentSVG(el.dataset.crescent || null);
    });
  }

  // "UMDE" yazısını işaretin genişliğine eşitle
  function fitUmde() {
    document.querySelectorAll('.umde-lock').forEach((lock) => {
      const img = lock.querySelector('img'), wm = lock.querySelector('.umde-wm');
      const h = lock.clientHeight;
      wm.style.fontSize = '100px';
      const w100 = wm.getBoundingClientRect().width;
      const target = img.getBoundingClientRect().width * 0.98;
      wm.style.fontSize = Math.min(100 * target / w100, h * 0.27) + 'px';
    });
  }

  async function waitFonts() {
    const tests = [
      '700 40px "Amiri"', '400 40px "Amiri"',
      '600 40px "Playfair Display"', '700 40px "Playfair Display"', 'italic 400 40px "Playfair Display"',
      '400 20px "Poppins"', '600 20px "Poppins"', '700 20px "Poppins"', '800 20px "Poppins"',
      '800 20px "Cinzel"',
      '400 20px "Nunito"', '600 20px "Nunito"', '700 20px "Nunito"', '800 20px "Nunito"',
    ];
    await Promise.all(tests.map((t) => document.fonts.load(t, 'ĞğŞşİıÇçÖöÜü رجال الفجر').catch(() => {})));
    await document.fonts.ready;
  }

  async function run() {
    let content = {};
    const txt = await fetchText(ROOT + 'content.json');
    if (txt) content = JSON.parse(txt);
    else {
      document.body.insertAdjacentHTML('afterbegin',
        '<p style="position:fixed;z-index:99;top:0;left:0;right:0;background:#c00;color:#fff;padding:8px;font:14px sans-serif">content.json okunamadı. Sayfayı bir sunucu üzerinden açın: <b>npm run serve</b></p>');
    }
    window.CONTENT = content;
    if (typeof window.pageInit === 'function') await window.pageInit(content, { get, isPlaceholder, rng });
    bindLists(document, content);
    bindText(document, content);
    await injectAll(content);
    if (typeof window.pageAfter === 'function') await window.pageAfter(content);
    await waitFonts();
    fitUmde();
    if (typeof window.pageFit === 'function') await window.pageFit(content);
    document.body.dataset.ready = '1';
  }

  window.FECR = { skylineSVG, crescentSVG, crescentPath, starsSVG, get, isPlaceholder, rng };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', run) : run();
})();
