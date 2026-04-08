import { createServer } from 'node:http';
import { createReadStream, existsSync } from 'node:fs';
import { resolve, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const DIST = resolve(__dirname, 'dist/public');
const PORT = Number(process.env.PORT) || 3000;

const MIME = {
  '.js':          'application/javascript; charset=utf-8',
  '.mjs':         'application/javascript; charset=utf-8',
  '.css':         'text/css; charset=utf-8',
  '.html':        'text/html; charset=utf-8',
  '.webp':        'image/webp',
  '.png':         'image/png',
  '.jpg':         'image/jpeg',
  '.jpeg':        'image/jpeg',
  '.gif':         'image/gif',
  '.svg':         'image/svg+xml',
  '.ico':         'image/x-icon',
  '.woff2':       'font/woff2',
  '.woff':        'font/woff',
  '.ttf':         'font/ttf',
  '.json':        'application/json',
  '.xml':         'application/xml; charset=utf-8',
  '.txt':         'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
};

function getCacheControl(urlPath) {
  if (urlPath.startsWith('/assets/')) return 'public, max-age=31536000, immutable';
  if (/\.(webp|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|otf)$/i.test(urlPath)) return 'public, max-age=2592000';
  if (/\.(js|css)$/.test(urlPath)) return 'public, max-age=86400';
  return 'no-cache';
}

const server = createServer((req, res) => {
  let urlPath = req.url.split('?')[0].split('#')[0];
  if (!urlPath.startsWith('/')) urlPath = '/' + urlPath;

  let filePath = join(DIST, urlPath);

  if (!filePath.startsWith(DIST)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!extname(urlPath) || !existsSync(filePath)) {
    filePath = join(DIST, 'index.html');
    if (!existsSync(filePath)) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    urlPath = '/index.html';
  }

  const ext = extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const ae = req.headers['accept-encoding'] || '';

  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', getCacheControl(req.url.split('?')[0]));
  res.setHeader('Vary', 'Accept-Encoding');

  if (ae.includes('br') && existsSync(filePath + '.br')) {
    res.setHeader('Content-Encoding', 'br');
    createReadStream(filePath + '.br').pipe(res);
    return;
  }

  if (ae.includes('gzip') && existsSync(filePath + '.gz')) {
    res.setHeader('Content-Encoding', 'gzip');
    createReadStream(filePath + '.gz').pipe(res);
    return;
  }

  createReadStream(filePath).pipe(res);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`[fortified-tech] serving ${DIST} on :${PORT}`);
});
