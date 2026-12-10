/*
 * Fecrin Adamları kampanya afişi: tek şablon, tüm ölçüler.
 * Sayfa önce window.FORMAT tanımlar, sonra bu dosyayı ve shared/fecr.js'i yükler:
 *   window.FORMAT = { ad: 'Afis-A3', w: 297, h: 420, birim: 'mm' | 'px', tur: 'dikey' | 'kare' | 'uzun' | 'yatay', baski: true, sag: 0, altBos: 14 }
 *   - ad     : dosya adı (export/kampanya/<ad>.png, PSD, PDF)
 *   - tur    : 'dikey' (A serisi, 4:5), 'kare' (1:1), 'uzun' (9:16; üst/alt güvenli alan), 'yatay' (16:9)
 *   - baski  : true ise @page ölçüsü ve PDF
 *   - sag    : sağda uygulama düğmesi olan formatlarda (TikTok) sağ boşluk, U cinsinden
 *   - altBos : 'uzun'da alttaki arayüz payı, U cinsinden
 * Yerleşim dikey bir akış: beyaz üst şerit · fotoğraf (kalan yeri doldurur) · lacivert başlık bandı · açık bilgi alanı · lacivert iletişim şeridi.
 * Tüm ölçüler U ile: U = genişlik/100 (yatayda yükseklik/100). A4, A3, 50x70 birebir aynı görünür.
 * Renk ve fontlar: renk-font kartındaki sistem (lacivert, UMDE mavileri, canlı altın; Poppins, Cinzel, Amiri).
 * Fotoğraf: content.json > foto.alternatif_dosya (karanlık camide pencere ışığında çocuk; kullanıcı seçti).
 */
(function () {
  const F = window.FORMAT;
  const PX = F.birim === 'mm' ? 96 / 25.4 : 1;
  const W = F.w * PX, H = F.h * PX;
  const tur = F.tur, yatay = tur === 'yatay', uzun = tur === 'uzun', ufuk = !yatay, ortu = tur === 'dikey' || tur === 'kare', kisa = !!F.kisa;
  // kisa: 4:5 ve 1:1 sosyal medya; cami silüeti %75 genişlikte (alçak), yanlar başka silüetlerin ev sıralarıyla tamamlanır, fotoğrafa yer kalır
  const U = (yatay ? H : W) / 100;
  const u = (n) => (n * U).toFixed(2) + 'px';
  const sag = F.sag || 0, altBos = uzun ? (F.altBos || 14) : 0;

  const T = {
    dikey: { bar: 0,  logo: 54, b1: 5.6, b2: 8.4, alt: 2.9, kartLab: 1.95, kartVal: 3.6, saat: 5.6, merak: 2.8, zemin: 10, pad: 6, pos: '50% 62%' },
    kare:  { bar: 0,  logo: 36, b1: 4.4, b2: 6.8, alt: 0,   kartLab: 1.6,  kartVal: 2.9, saat: 4.4, merak: 2.3, zemin: 8.5, pad: 5, pos: '50% 62%' },
    uzun:  { bar: 0,  logo: 60, b1: 5.8, b2: 8.4, alt: 3.0, kartLab: 1.95, kartVal: 3.6, saat: 5.6, merak: 2.8, zemin: 9, pad: 6, pos: '55% 45%' },
    yatay: { bar: 0,  logo: 40, b1: 4.6, b2: 7.0, alt: 2.5, kartLab: 1.6,  kartVal: 2.9, saat: 4.4, merak: 2.4, zemin: 9, pad: 5, pos: '50% 60%' },
  }[tur];

  const css = `
  ${F.baski ? `@page{size:${F.w}mm ${F.h}mm;margin:0}` : ''}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{background:#222}
  body{font-family:'Poppins',sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .page{position:relative;width:${W.toFixed(2)}px;height:${H.toFixed(2)}px;overflow:hidden;background:#1A2332;color:#fff;display:flex;flex-direction:column}

  /* üst beyaz şerit (UMDE sitesindeki başlık gibi) */
  .bar{flex:none;position:relative;z-index:3;height:${u(T.bar)};background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 ${u(T.pad)}}
  .bar [data-umde]{height:${u(T.bar * .74)}}
  .bar .motto{font-size:${u(2.2)};font-weight:600;letter-spacing:.14em;color:#0E61A3;white-space:nowrap}
  .serit{flex:none;height:${u(.55)};background:linear-gradient(90deg,#0E61A3,#2182C2 40%,#8FB4D6 64%,#F5C46A 82%,#F2B200);position:relative;z-index:3}

  /* fotoğraf: kalan yüksekliği doldurur */
  .foto-alan{flex:1 1 auto;position:relative;min-height:0}
  .foto{position:absolute;inset:0}
  .foto::after{content:"";position:absolute;inset:0;
    background:linear-gradient(180deg,rgba(26,35,50,${uzun ? '.55' : '.35'}) 0%,rgba(26,35,50,0) ${uzun ? 20 : 22}%,rgba(26,35,50,0) 50%,rgba(26,35,50,.6) 78%,#1A2332 99%)}
  .tag{display:inline-flex;align-items:center;gap:${u(1.2)};margin-bottom:${u(2.2)};padding:${u(1)} ${u(3)} ${u(1)} ${u(2.4)};border-radius:999px;
    border:${u(.3)} solid #FFC72C;color:#fff;font-size:${u(T.b1 * .62)};font-weight:800;letter-spacing:.06em;white-space:nowrap}
  .tag i{width:${u(T.b1 * .7)};height:${u(T.b1 * .7)};color:#FFC72C}
  .chip{position:absolute;right:${u(T.pad + sag)};top:${u(12.5)};z-index:2;filter:drop-shadow(0 ${u(.3)} ${u(1.2)} rgba(0,0,0,.6))}
  .chip [data-umde]{height:${u(8)}}
  .logo{position:absolute;left:50%;bottom:${u(.5)};width:${u(F.logo || T.logo)};transform:translateX(-50%);z-index:2;
    filter:drop-shadow(0 ${u(.4)} ${u(1.7)} rgba(0,0,0,.5));--logo-ar:url(#faGold);--logo-cizgi:#FFC72C;--logo-gunes:#FF9F1C}

  /* lacivert başlık bandı */
  .bant{flex:none;position:relative;z-index:2;background:#1A2332;text-align:center;padding:${u(1.2)} ${u(T.pad + sag / 2)} ${u(3.4)};display:flex;flex-direction:column;align-items:center}
  .b1{font-size:${u(T.b1)};font-weight:700;line-height:1.1;color:#fff;white-space:nowrap;letter-spacing:-.005em}
  .b2{font-size:${u(T.b2)};font-weight:800;line-height:1.08;letter-spacing:-.015em;color:#FFC72C;white-space:nowrap}
  .alt{margin-top:${u(1.3)};display:flex;align-items:center;gap:${u(1.6)};font-size:${u(T.alt)};font-weight:700;color:#54A9EE;white-space:nowrap}
  .alt::before,.alt::after{content:"";width:${u(4.5)};height:${u(.3)};border-radius:${u(.2)};background:linear-gradient(90deg,rgba(84,169,238,0),#54A9EE)}
  .alt::after{transform:scaleX(-1)}

  /* bilgi alanı: lacivert zemin, kartlar üstünde (beyaz zemin "sırıttı", kullanıcı istemedi) */
  .bilgi{flex:none;position:relative;z-index:2;background:#1A2332;padding:${u(uzun ? 3.6 : 1.6)} ${u(T.pad + sag)} ${u(uzun ? 3.6 : 1.6)} ${u(T.pad)};display:flex;flex-direction:column;align-items:center;gap:${u(3)}}
  /* bilgiler: kutusuz, ortalı tipografi; ince altın ayraçlarla üç sütun */
  .kartlar{width:100%;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr) minmax(0,1.1fr);align-items:stretch}
  .kart{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:${u(.9)};text-align:center;padding:${u(.4)} ${u(1)};position:relative}
  .kart + .kart::before{content:"";position:absolute;left:0;top:12%;bottom:12%;width:${u(.22)};background:linear-gradient(180deg,rgba(255,199,44,0),rgba(255,199,44,.75),rgba(255,199,44,0))}
  .kart .bas{display:flex;align-items:center;justify-content:center;gap:${u(.7)}}
  .kart .deger{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
  .kart .bas i{width:${u(T.kartLab * 1.4)};height:${u(T.kartLab * 1.4)};color:#54A9EE}
  .kart .lab{font-size:${u(T.kartLab)};font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#54A9EE;white-space:nowrap}
  .kart .val{font-size:${u(T.kartVal)};font-weight:800;line-height:1.2;letter-spacing:-.005em;color:#fff;white-space:nowrap}
  .kart .val.saat{font-size:${u(T.saat)};line-height:1;color:#FFC72C;letter-spacing:.01em}
  .kart .val2{font-size:${u(T.kartVal)};font-weight:800;line-height:1.2;letter-spacing:-.005em;color:#fff;white-space:nowrap;margin-top:${u(.35)}}
  .merak{display:flex;align-items:center;gap:${u(1.2)};color:#FFC72C;font-size:${u(T.merak)};font-weight:800;white-space:nowrap}
  .merak::before,.merak::after{content:"";width:${u(4.5)};height:${u(.25)};background:linear-gradient(90deg,rgba(255,199,44,0),#FFC72C)}
  .merak::after{transform:scaleX(-1)}
  .merak i{width:${u(T.merak * 1.25)};height:${u(T.merak * 1.25)}}

  /* lacivert iletişim şeridi */
  .zemin{flex:none;position:relative;z-index:2;height:${u(T.zemin + altBos)};background:#1A2332;display:flex;align-items:center;justify-content:center;gap:${u(3)};
    padding:0 ${u(T.pad + sag)} ${u(altBos)} ${u(T.pad)}}
  ${ufuk ? `
  .zemin{height:auto;flex-direction:column;gap:0;padding:${u(2.2)} ${u(T.pad + sag)} 0 ${u(T.pad)}}
  .zemin .satir{display:flex;align-items:center;justify-content:center;gap:${u(3)};position:relative;z-index:2}
  .ufuk{position:relative;margin:${u(1)} ${u(-(T.pad + sag))} 0 ${u(-T.pad)};width:${u(100)};
    background:linear-gradient(180deg,rgba(26,35,50,0),rgba(14,97,163,.5) 55%,rgba(143,180,214,.55) 80%,rgba(245,196,106,.85))}
  .ufuk .sk{color:#0F1826}
  ${kisa ? `
  .ufuk{height:${u(18.75)}}
  .ufuk .sk{position:absolute;bottom:0;width:${u(75)}}
  .ufuk .sk.s0{left:${u(12.5)}} .ufuk .sk.s1{left:${u(-62.5)}} .ufuk .sk.s2{left:${u(87.5)}}` : ''}
  ${ortu ? `
  .foto{bottom:auto;height:calc(100% + ${u(tur === 'kare' ? 20 : 26)})}
  .foto::after{background:linear-gradient(180deg,rgba(26,35,50,.35) 0%,rgba(26,35,50,0) 18%,rgba(26,35,50,0) 42%,rgba(26,35,50,.75) 70%,#1A2332 100%)}
  .bant,.bilgi{background:transparent}` : ''}
  .ufuk .hlogo{position:absolute;left:50%;bottom:${u(uzun ? 2.4 : kisa ? 1.2 : 1.6)};height:${u(uzun ? 10.5 : kisa ? 7 : 9)};transform:translateX(-50%);z-index:2}
  .zemin::before{display:none}` : ''}
  .zemin::before{content:"";position:absolute;left:0;right:0;top:0;height:${u(.55)};background:linear-gradient(90deg,#0E61A3,#2182C2 40%,#8FB4D6 64%,#F5C46A 82%,#F2B200)}
  .zemin .ylogo{height:${u(T.zemin * .62)}}
  .zemin .tel{display:flex;align-items:center;gap:${u(1)};white-space:nowrap}
  .zemin .tel i{width:${u(T.zemin * .32)};height:${u(T.zemin * .32)};color:#FFC72C}
  .zemin .tel small{font-size:${u(T.zemin * .17)};font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#FFC72C}
  .zemin .tel span{font-size:${u(T.zemin * .33)};font-weight:800;color:#fff}
  .zemin .ay{width:${u(.25)};height:${u(T.zemin * .42)};background:rgba(255,255,255,.25)}
  .zemin .bg{display:flex;align-items:center;gap:${u(.8)};font-size:${u(T.zemin * .23)};font-weight:600;color:#fff;white-space:nowrap}
  .zemin .bg i{width:${u(T.zemin * .25)};height:${u(T.zemin * .25)};color:#54A9EE}

  /* yatay (X): orta kısım iki sütun */
  ${yatay ? `
  .orta{flex:1 1 auto;display:flex;min-height:0}
  .orta .foto-alan{flex:0 0 44%}
  .orta .foto::after{background:linear-gradient(90deg,rgba(26,35,50,0) 55%,#1A2332 100%)}
  .sagkol{flex:1 1 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${u(2.6)};padding:0 ${u(T.pad)} 0 ${u(2)}}
  .sagkol .logo{position:static;transform:none}
  .sagkol .bant{padding:0;background:none}
  .sagkol .bilgi{background:none;padding:0;gap:${u(2.6)}}
` : ''}
  `;

  const kart = (grup, ikon, lab, val) =>
    `<div class="kart" data-group="${grup}"><div class="bas"><i data-icon="${ikon}"></i><span class="lab" data-t="${lab}"></span></div><div class="deger">${val}</div></div>`;

  const bar = T.bar ? `
  <div class="bar" data-group="Üst şerit"><div data-umde></div><div class="motto" data-t="dernek.slogan"></div></div>
  <div class="serit" data-layer="Renk şeridi"></div>` : '';
  const foto = `
  <div class="foto-alan" data-group="Fotoğraf alanı">
    <div class="foto" data-layer="Fotoğraf" data-layer-after="Fotoğraf karartması" data-foto="alternatif" data-pos="${F.fotoPos || T.pos}"${F.fotoZoom ? ` data-zoom="${F.fotoZoom}" data-origin="${F.fotoOrigin}"` : ""}></div>
    ${yatay ? '' : '<div class="logo" data-logo></div>'}
  </div>`;
  const bant = `
  <div class="bant" data-group="Başlık">
    <div class="tag" data-group="Yaş etiketi"><i data-icon="moon-stars"></i><span data-t="kampanya.etiket"></span></div>
    <div class="b1" data-t="kampanya.baslik_1"></div>
    <div class="b2" data-t="kampanya.baslik_2"></div>
    ${T.alt ? '<div class="alt" data-t="kampanya.alt"></div>' : ''}
  </div>`;
  const bilgi = `
  <div class="bilgi" data-group="Bilgiler">
    <div class="kartlar" data-group="Bilgi kartları">
      ${kart('Kart · Tarih', 'calendar', 'etkinlik.baslangic_etiket', '<div class="val" data-t="kampanya.tarih_1"></div><div class="val2" data-t="kampanya.tarih_2"></div>')}
      ${kart('Kart · Saat', 'clock', 'etkinlik.saat_etiket', '<div class="val saat" data-t="etkinlik.saat"></div>')}
      ${kart('Kart · Yer', 'building-mosque', 'etkinlik.cami_etiket', '<div class="val" data-t="kampanya.cami_1"></div><div class="val2" data-t="kampanya.cami_2"></div>')}
    </div>
    <div class="merak" data-group="İkram"><i data-icon="coffee"></i><span data-t="kampanya.merak"></span></div>
  </div>`;
  const iletisim = `
    <div class="tel" data-group="Telefon"><i data-icon="phone"></i><small data-t="kampanya.kayit_etiket"></small><span data-t="dernek.telefon"></span></div>
    <div class="ay" data-layer="Ayraç"></div>
    <div class="bg"><i data-icon="world-www"></i><span data-t="dernek.web"></span></div>
    <div class="bg"><i data-icon="brand-instagram"></i><span data-t="dernek.instagram"></span></div>`;
  const zemin = ufuk
    ? `<div class="zemin" data-group="İletişim şeridi"><div class="satir">${iletisim}</div>
       <div class="ufuk" data-group="Ufuk">${kisa ? '<div class="sk s1" data-layer="Silüet sol" data-skyline data-seed="3"></div><div class="sk s2" data-layer="Silüet sağ" data-skyline data-seed="11"></div><div class="sk s0" data-layer="Cami silüeti" data-skyline data-seed="7"></div>' : '<div class="sk" data-layer="Cami silüeti" data-skyline data-seed="7"></div>'}<div class="hlogo" data-group="UMDE logosu" data-umde data-zemin="koyu"></div></div></div>`
    : `<div class="zemin" data-group="İletişim şeridi"><div class="ylogo" data-group="UMDE logosu" data-umde data-zemin="koyu"></div><div class="ay" data-layer="Ayraç"></div>${iletisim}</div>`;

  const govde = yatay
    ? `<div class="orta">${foto}<div class="sagkol"><div class="logo" data-logo></div>${bant}${bilgi}</div></div>`
    : foto + bant + bilgi;

  document.write(`<style>${css}</style><div class="page k-${tur}" data-export="kampanya/${F.ad}">${bar}${govde}${zemin}</div>`);
})();
