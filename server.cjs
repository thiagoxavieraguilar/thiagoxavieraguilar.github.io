const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
http.createServer((req, res) => {
  let requested;
  try { requested = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  const allowed = new Set(['/','/index.html','/style.css','/app.js','/i18n.js','/favicon.svg']);
  if (!allowed.has(requested)) { res.writeHead(404); return res.end('Not found'); }
  const file = path.join(root, requested === '/' ? 'index.html' : requested.slice(1));
  fs.readFile(file, (error, data) => {
    if (error) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': mime[path.extname(file)], 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    res.end(data);
  });
}).listen(4173, '127.0.0.1', () => console.log('Prévia disponível em http://127.0.0.1:4173'));
