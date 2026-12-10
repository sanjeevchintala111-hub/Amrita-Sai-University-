import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { handleApiRequest, handleCorsPreflight } from './apiHandler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

const port = Number(process.env.PORT) || 5000;

const server = http.createServer(async (req, res) => {
  if (handleCorsPreflight(req, res)) {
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
