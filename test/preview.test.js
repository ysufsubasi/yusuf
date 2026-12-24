const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');

test('örnek seri için temiz SVG ve PNG önizlemeleri üretir', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rollup-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const cfg = JSON.parse(fs.readFileSync('proje/ornek/proje.json', 'utf8'));
  cfg.afisler[0].baslik = 'Su & <Güneş>';
  fs.writeFileSync(path.join(dir, 'proje.json'), JSON.stringify(cfg));
  execFileSync(process.execPath, ['araclar/rollup-uret.js', '--hizli', dir]);
  const out = path.join(dir, 'cikti');
  const read = file => fs.readFileSync(path.join(out, file));
  function checkPng(file) {
    const png = read(file);
    assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    return png.readUInt32BE(16);
  }
  for (const { dosya_adi: id } of cfg.afisler) {
    const svg = read(id + '.svg').toString();
    assert.match(svg, /<svg\b/);
    assert.doesNotMatch(svg, /kaset bölgesi/);
    assert.equal(checkPng(id + '-onizleme.png'), 600);
  }
  assert.match(read(cfg.afisler[0].dosya_adi + '.svg').toString(), /Su &amp; &lt;Güneş&gt;/);
  assert.ok(checkPng('SERI-ONIZLEME.png') >= 600 * cfg.afisler.length);
  assert.equal(fs.readdirSync(out).length, 2 * cfg.afisler.length + 1);
});
