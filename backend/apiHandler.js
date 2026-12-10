import { ensureSchema, getSql, isDatabaseConfigured } from './db.js';

const MAX_BODY_BYTES = 25 * 1024 * 1024; // 25MB limit for PDFs and photos

export function handleCorsPreflight(req, res) {
  const corsOrigin = (process.env.CORS_ORIGIN || '*').trim();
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

  if ((req.method || '').toUpperCase() === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return true;
  }
  return false;
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

function readJsonBody(req) {
  // Vercel's Node.js runtime may pre-parse req.body before invoking the handler.
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      return Promise.resolve(req.body ? JSON.parse(req.body) : {});
    }
    if (Buffer.isBuffer(req.body)) {
      const raw = req.body.toString('utf8');
      return Promise.resolve(raw ? JSON.parse(raw) : {});
    }
    return Promise.resolve(req.body);
  }

  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export async function handleApiRequest(req, res) {
  const url = new URL(req.url || '/', 'http://localhost');
  const pathname = url.pathname;
  const method = (req.method || 'GET').toUpperCase();

  try {
    if (pathname === '/api/health' && method === 'GET') {
      if (!isDatabaseConfigured()) {
        sendJson(res, 200, {
          ok: true,
          connected: false,
          reason: 'DATABASE_URL not set in backend/.env',
        });
        return true;
      }
      const sql = getSql();
      await ensureSchema();
      await sql`SELECT 1`;
      sendJson(res, 200, { ok: true, connected: true });
      return true;
    }

    if (pathname === '/api/cms') {
      if (!isDatabaseConfigured()) {
        sendJson(res, 200, {
          connected: false,
          textOverrides: {},
          imageOverrides: {},
        });
        return true;
      }

      await ensureSchema();
      const sql = getSql();

      if (method === 'GET') {
        const rows = await sql`
          SELECT text_overrides, image_overrides, updated_at
          FROM cms_state
          WHERE id = 'published'
          LIMIT 1
        `;
        const row = rows[0];
        sendJson(res, 200, {
          connected: true,
          textOverrides: row?.text_overrides || {},
          imageOverrides: row?.image_overrides || {},
          updatedAt: row?.updated_at || null,
        });
        return true;
      }

      if (method === 'PUT') {
        const body = await readJsonBody(req);
        const textOverrides = JSON.stringify(body?.textOverrides || {});
        const imageOverrides = JSON.stringify(body?.imageOverrides || {});
        await sql`
          INSERT INTO cms_state (id, text_overrides, image_overrides, updated_at)
          VALUES ('published', ${textOverrides}::jsonb, ${imageOverrides}::jsonb, NOW())
          ON CONFLICT (id)
          DO UPDATE SET
            text_overrides = EXCLUDED.text_overrides,
            image_overrides = EXCLUDED.image_overrides,
            updated_at = NOW()
        `;
        sendJson(res, 200, { ok: true, connected: true });
        return true;
      }

      if (method === 'DELETE') {
        await sql`DELETE FROM cms_state WHERE id = 'published'`;
        await sql`DELETE FROM cms_media`;
        sendJson(res, 200, { ok: true, connected: true });
        return true;
      }
    }

    if (pathname === '/api/media') {
      if (!isDatabaseConfigured()) {
        sendJson(res, 200, { connected: false, found: false });
        return true;
      }

      await ensureSchema();
      const sql = getSql();

      if (method === 'GET') {
        const key = url.searchParams.get('key');
        if (!key) {
          const rows = await sql`
            SELECT slot_key, kind, file_name, mime_type, file_size, updated_at
            FROM cms_media
            ORDER BY updated_at DESC
          `;
          sendJson(res, 200, { connected: true, items: rows });
          return true;
        }
        const rows = await sql`
          SELECT slot_key, kind, file_name, mime_type, file_size, data_url
          FROM cms_media
          WHERE slot_key = ${key}
          LIMIT 1
        `;
        const row = rows[0];
        if (!row) {
          sendJson(res, 200, { connected: true, found: false });
          return true;
        }
        sendJson(res, 200, {
          connected: true,
          found: true,
          key: row.slot_key,
          kind: row.kind,
          name: row.file_name,
          type: row.mime_type,
          size: row.file_size,
          dataUrl: row.data_url,
        });
        return true;
      }

      if (method === 'PUT') {
        const body = await readJsonBody(req);
        const key = body?.key;
        const dataUrl = body?.dataUrl;
        if (!key || !dataUrl) {
          sendJson(res, 400, { error: 'Missing key or dataUrl' });
          return true;
        }
        await sql`
          INSERT INTO cms_media (slot_key, kind, file_name, mime_type, file_size, data_url, updated_at)
          VALUES (
            ${key},
            ${body?.kind || 'image'},
            ${body?.name || ''},
            ${body?.type || ''},
            ${body?.size || ''},
            ${dataUrl},
            NOW()
          )
          ON CONFLICT (slot_key)
          DO UPDATE SET
            kind = EXCLUDED.kind,
            file_name = EXCLUDED.file_name,
            mime_type = EXCLUDED.mime_type,
            file_size = EXCLUDED.file_size,
            data_url = EXCLUDED.data_url,
            updated_at = NOW()
        `;
        sendJson(res, 200, { ok: true, connected: true });
        return true;
      }

      if (method === 'DELETE') {
        const key = url.searchParams.get('key');
        if (key) {
          await sql`DELETE FROM cms_media WHERE slot_key = ${key}`;
        }
        sendJson(res, 200, { ok: true, connected: true });
        return true;
      }
    }

    if (pathname === '/api/submissions') {
      if (!isDatabaseConfigured()) {
        if (method === 'POST') {
          sendJson(res, 200, { ok: true, connected: false, storedLocallyOnly: true });
          return true;
        }
        sendJson(res, 200, { connected: false, submissions: [] });
        return true;
      }

      await ensureSchema();
      const sql = getSql();

      if (method === 'GET') {
        const rows = await sql`
          SELECT id, form_type, payload, created_at
          FROM form_submissions
          ORDER BY created_at DESC
          LIMIT 100
        `;
        sendJson(res, 200, { connected: true, submissions: rows });
        return true;
      }

      if (method === 'POST') {
        const body = await readJsonBody(req);
        const formType = String(body?.formType || 'general');
        const payload = JSON.stringify(body?.payload || {});
        const rows = await sql`
          INSERT INTO form_submissions (form_type, payload, created_at)
          VALUES (${formType}, ${payload}::jsonb, NOW())
          RETURNING id, created_at
        `;
        sendJson(res, 201, {
          ok: true,
          connected: true,
          id: rows[0]?.id,
          createdAt: rows[0]?.created_at,
        });
        return true;
      }
    }

    sendJson(res, 404, { error: 'API route not found' });
    return true;
  } catch (err) {
    console.error('[NeonDB API Error]', err);
    sendJson(res, 500, {
      ok: false,
      connected: false,
      error: err?.message || 'Database error',
    });
    return true;
  }
}
