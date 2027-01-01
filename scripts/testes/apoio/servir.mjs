// Serve a _site/ como o GitHub Pages faria. Uso: node scripts/testes/apoio/servir.mjs [porta]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const T = {html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain; charset=utf-8', apk: 'application/vnd.android.package-archive'};
export const BASE = '/mopalu-website/';
export async function servir(porta = 0) {
  const D = path.resolve(import.meta.dirname, '../../../_site'), pedidos = [];
  const s = http.createServer((q, r) => {
    const u = decodeURIComponent(new URL(q.url, 'http://x').pathname); pedidos.push(u);
    let f = u.startsWith(BASE) ? path.join(D, u.slice(BASE.length)) : ''; if (f && fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    const ok = f.startsWith(D) && fs.existsSync(f); if (!ok) f = path.join(D, '404.html');
    r.writeHead(ok ? 200 : 404, {'content-type': T[path.extname(f).slice(1)] || 'application/octet-stream'}); fs.createReadStream(f).pipe(r);
  });
  await new Promise(ok => s.listen(porta, '127.0.0.1', ok));
  return {url: `http://127.0.0.1:${s.address().port}${BASE}`, pedidos, parar: () => { s.closeAllConnections(); s.close(); }};
}
if (process.argv[1] === import.meta.filename) console.log((await servir(+process.argv[2] || 8080)).url);
