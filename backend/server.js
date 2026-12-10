import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { handleApiRequest } from './apiHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const port = Number(process.env.PORT) || 5000;
const corsOrigin = (process.env.CORS_ORIGIN || '*').trim();

function setCorsHeaders(req, res) {
  const origin = req.headers.origin;
  if (corsOrigin === '*') {
    res.setHeader('Access-Control-Allow-Origin', '*');
  } else if (origin) {
    const allowed = corsOrigin.split(',').map((item) => item.trim());
    if (allowed.includes(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
    }
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

const server = http.createServer(async (req, res) => {
  setCorsHeaders(req, res);

  if ((req.method || '').toUpperCase() === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  if (reqUrl.pathname.startsWith('/api/')) {
    await handleApiRequest(req, res);
    return;
  }

  if (reqUrl.pathname === '/' && (req.method || 'GET').toUpperCase() === 'GET') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(
      JSON.stringify({
        service: 'amrita-sai-backend',
        status: 'running',
        endpoints: ['/api/health', '/api/cms', '/api/media', '/api/submissions'],
      })
    );
    return;
  }

  res.statusCode = 404;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ error: 'Route not found' }));
});

server.listen(port, () => {
  console.log(`Amrita Sai University backend listening on http://localhost:${port}`);
});
