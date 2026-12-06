// build-sitemap.js - arma sitemap.xml solo, con todas las paginas reales de la web.
// Lo corre GitHub cada vez que cambia algo del blog o de la web (workflow sitemap.yml).
// 06/12/2026: antes el sitemap se hacia a mano y quedo viejo (faltaban 14 notas).
const fs = require('fs');
const path = require('path');

const BASE = 'https://jfserviciosweb.com';
const urls = [`${BASE}/`];

if (fs.existsSync(path.join('blog', 'index.html'))) urls.push(`${BASE}/blog/`);

const notas = fs.existsSync('blog')
  ? fs.readdirSync('blog').filter((f) => f.endsWith('.html') && f !== 'index.html').sort()
  : [];
for (const f of notas) urls.push(`${BASE}/blog/${f}`);

// Paginas sueltas que si queremos en Google (las del panel y las de conectar, no)
for (const f of ['privacidad.html', 'terminos.html']) {
  if (fs.existsSync(f)) urls.push(`${BASE}/${f}`);
}

const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')
  + '\n</urlset>\n';

fs.writeFileSync('sitemap.xml', xml, 'utf8');
console.log(`sitemap.xml listo: ${urls.length} paginas.`);
