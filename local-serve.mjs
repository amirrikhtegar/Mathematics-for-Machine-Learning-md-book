import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const START_PORT = Number(process.env.PORT) || 4173;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
};

if (!fs.existsSync(DIST_DIR)) {
  console.error('Missing dist/ directory. Run "npm run build" first.');
  process.exit(1);
}

function createServer() {
  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || '/', 'http://localhost');
    let relPath = decodeURIComponent(reqUrl.pathname);
    if (relPath === '/') relPath = '/index.html';

    const resolvedPath = path.normalize(path.join(DIST_DIR, relPath));
    if (!resolvedPath.startsWith(DIST_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    let targetFile = resolvedPath;
    if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
      targetFile = path.join(DIST_DIR, 'index.html');
    }

    const ext = path.extname(targetFile).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const stat = fs.statSync(targetFile);

    // Support HTTP Range requests for smooth local PDF page jumping
    const range = req.headers.range;
    if (range && ext === '.pdf') {
      const parts = range.replace(/bytes=/, '').split('-');
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
      const chunkSize = end - start + 1;
      res.writeHead(206, {
        'Content-Range': `bytes ${start}-${end}/${stat.size}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunkSize,
        'Content-Type': contentType,
      });
      fs.createReadStream(targetFile, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Accept-Ranges': 'bytes',
    });
    fs.createReadStream(targetFile).pipe(res);
  });
}

function listenOnAvailablePort(port) {
  const server = createServer();
  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      listenOnAvailablePort(port + 1);
    } else {
      throw err;
    }
  });
  server.listen(port, '127.0.0.1', () => {
    console.log(`\n  Mathematics for Machine Learning (Local Offline Reader)`);
    console.log(`  Open in browser: http://localhost:${port}\n`);
  });
}

listenOnAvailablePort(START_PORT);
