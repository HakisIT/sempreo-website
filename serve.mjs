import { createServer } from 'http';
import { readFileSync, existsSync } from 'fs';
import { join, extname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const PORT = 3000;

const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const server = createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);

  // Redirect root to /hotels
  if (urlPath === '/') {
    res.writeHead(301, { Location: '/hotels' });
    res.end();
    return;
  }

  let filePath = join(__dirname, urlPath);

  // Clean URL support: /healthcare → healthcare.html → healthcare/index.html
  if (!existsSync(filePath)) {
    const htmlPath = filePath + '.html';
    const dirIndex = join(filePath, 'index.html');
    if (existsSync(htmlPath)) {
      filePath = htmlPath;
    } else if (existsSync(dirIndex)) {
      filePath = dirIndex;
    } else {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
  }

  const ext = extname(filePath);
  const contentType = mimeTypes[ext] || 'application/octet-stream';

  try {
    const content = readFileSync(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  } catch (err) {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
