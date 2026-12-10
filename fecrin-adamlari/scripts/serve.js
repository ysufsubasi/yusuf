// Tasarımları tarayıcıda canlı görmek için: npm run serve  →  http://localhost:8080/src/
const fs = require('fs');
const path = require('path');
const { start, ROOT } = require('./server');
const port = +process.env.PORT || 8080;
start(port).then(() => {
  console.log(`Sunucu açık: http://localhost:${port}/src/`);
  for (const f of fs.readdirSync(path.join(ROOT, 'src')).filter((f) => f.endsWith('.html')))
    console.log(`  http://localhost:${port}/src/${f}`);
});
