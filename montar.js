import { readFileSync, writeFileSync } from 'node:fs';

// Builds index.html from fonte.html with every img/ file embedded as a data URI,
// so the page shows its images wherever the single HTML file is opened.
// shortcut: inlining makes the HTML ~1.5 MB; when hosting with the img/ folder, serve fonte.html instead.
const dir = new URL('.', import.meta.url);
const tipos = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg' };
let html = readFileSync(new URL('fonte.html', dir), 'utf8');
const usadas = new Set();
html = html.replace(/src="img\/([^"]+)"/g, (_, f) => {
  usadas.add(f);
  const b64 = readFileSync(new URL('img/' + f, dir)).toString('base64');
  return `src="data:${tipos[f.split('.').pop()]};base64,${b64}"`;
});
if (html.includes('src="img/')) throw new Error('imagem não embutida');
writeFileSync(new URL('index.html', dir), html);
console.log('ok: index.html', (html.length / 1024).toFixed(0) + ' KB', usadas.size, 'imagens');
