import { del } from '@vercel/blob';
import { handleUpload } from '@vercel/blob/client';
import { ensureSchema, getSql, isDatabaseConfigured } from './db.js';
import {
  localClearAllCms,
  localDeleteMedia,
  localGetCms,
  localGetMedia,
  localListMedia,
  localListSubmissions,
  localSaveCms,
  localSaveMedia,
  localSaveSubmission,
} from './localStore.js';

const MAX_BODY_BYTES = 75 * 1024 * 1024; // 75MB limit for PDFs, photos, and videos
const IS_VERCEL = Boolean(process.env.VERCEL);

function isBlobConfigured() {
  return Boolean((process.env.BLOB_READ_WRITE_TOKEN || '').trim());
}

async function cleanupBlobUrl(maybeUrl) {
  if (!isBlobConfigured() || typeof maybeUrl !== 'string') return;
  if (!maybeUrl.includes('.blob.vercel-storage.com')) return;
  try {
    await del(maybeUrl);
  } catch {
    // Ignore cleanup errors for already-deleted or external blobs.
  }
}

let neonOfflineUntil = 0;

async function resolveStorageMode() {
  if (!isDatabaseConfigured()) {
    return IS_VERCEL ? 'none' : 'local';
  }
  if (Date.now() < neonOfflineUntil && !IS_VERCEL) {
    return 'local';
  }
  try {
    await ensureSchema();
    const sql = getSql();
    await sql`SELECT 1`;
    neonOfflineUntil = 0;
    return 'neon';
  } catch (err) {
    if (!IS_VERCEL) {
      neonOfflineUntil = Date.now() + 60_000;
      return 'local';
    }
    throw err;
  }
}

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
      const mode = await resolveStorageMode();
      if (mode === 'none') {
        sendJson(res, 200, {
          ok: true,
          connected: false,
          blobEnabled: isBlobConfigured(),
          reason: 'DATABASE_URL not set',
        });
        return true;
      }
      sendJson(res, 200, {
        ok: true,
        connected: true,
        storage: mode,
        blobEnabled: isBlobConfigured(),
      });
      return true;
    }

    if (pathname === '/api/blob-upload') {
      if (method === 'GET') {
        sendJson(res, 200, { enabled: isBlobConfigured() });
        return true;
      }
      if (method === 'POST') {
        if (!isBlobConfigured()) {
          sendJson(res, 503, {
            enabled: false,
            error: 'BLOB_READ_WRITE_TOKEN not configured',
          });
          return true;
        }
        const body = await readJsonBody(req);
        const jsonResponse = await handleUpload({
          body,
          request: req,
          onBeforeGenerateToken: async () => ({
            allowedContentTypes: [
              'video/mp4',
              'video/webm',
              'video/quicktime',
              'video/ogg',
              'image/jpeg',
              'image/png',
              'image/webp',
              'image/gif',
              'image/svg+xml',
              'application/pdf',
            ],
            addRandomSuffix: true,
          }),
          onUploadCompleted: async () => {},
        });
        sendJson(res, 200, jsonResponse);
        return true;
      }
    }

    if (pathname === '/api/cms') {
      const mode = await resolveStorageMode();
      if (mode === 'none') {
        sendJson(res, 200, { connected: false, textOverrides: {}, imageOverrides: {} });
        return true;
      }

      if (mode === 'local') {
        if (method === 'GET') {
          const data = await localGetCms();
          sendJson(res, 200, { connected: true, storage: 'local', ...data });
          return true;
        }
        if (method === 'PUT') {
          const body = await readJsonBody(req);
          await localSaveCms(body?.textOverrides, body?.imageOverrides);
          sendJson(res, 200, { ok: true, connected: true, storage: 'local' });
          return true;
        }
        if (method === 'DELETE') {
          await localClearAllCms();
          sendJson(res, 200, { ok: true, connected: true, storage: 'local' });
          return true;
        }
      }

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
          storage: 'neon',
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
        sendJson(res, 200, { ok: true, connected: true, storage: 'neon' });
        return true;
      }

      if (method === 'DELETE') {
        await sql`DELETE FROM cms_state WHERE id = 'published'`;
        await sql`DELETE FROM cms_media`;
        sendJson(res, 200, { ok: true, connected: true, storage: 'neon' });
        return true;
      }
    }

    if (pathname === '/api/media') {
      const mode = await resolveStorageMode();
      if (mode === 'none') {
        sendJson(res, 200, { connected: false, found: false });
        return true;
      }

      if (mode === 'local') {
        if (method === 'GET') {
          const key = url.searchParams.get('key');
          if (!key) {
            const items = await localListMedia();
            sendJson(res, 200, { connected: true, storage: 'local', items });
            return true;
          }
          const row = await localGetMedia(key);
          if (!row) {
            sendJson(res, 200, { connected: true, storage: 'local', found: false });
            return true;
          }
          sendJson(res, 200, {
            connected: true,
            storage: 'local',
            found: true,
            key: row.key,
            kind: row.kind,
            name: row.name,
            type: row.type,
            size: row.size,
            dataUrl: row.dataUrl,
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
          await localSaveMedia({
            key,
            kind: body?.kind,
            name: body?.name,
            type: body?.type,
            size: body?.size,
            dataUrl,
          });
          sendJson(res, 200, { ok: true, connected: true, storage: 'local' });
          return true;
        }

        if (method === 'DELETE') {
          const key = url.searchParams.get('key');
          if (key) {
            const existing = await localGetMedia(key);
            await cleanupBlobUrl(existing?.dataUrl);
            await localDeleteMedia(key);
          }
          sendJson(res, 200, { ok: true, connected: true, storage: 'local' });
          return true;
        }
      }

      const sql = getSql();
      if (method === 'GET') {
        const key = url.searchParams.get('key');
        if (!key) {
          const rows = await sql`
            SELECT slot_key, kind, file_name, mime_type, file_size, updated_at
            FROM cms_media
            ORDER BY updated_at DESC
          `;
          sendJson(res, 200, { connected: true, storage: 'neon', items: rows });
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
          sendJson(res, 200, { connected: true, storage: 'neon', found: false });
          return true;
        }
        sendJson(res, 200, {
          connected: true,
          storage: 'neon',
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
        sendJson(res, 200, { ok: true, connected: true, storage: 'neon' });
        return true;
      }

      if (method === 'DELETE') {
        const key = url.searchParams.get('key');
        if (key) {
          const existing = await sql`
            SELECT data_url FROM cms_media WHERE slot_key = ${key} LIMIT 1
          `;
          await cleanupBlobUrl(existing[0]?.data_url);
          await sql`DELETE FROM cms_media WHERE slot_key = ${key}`;
        }
        sendJson(res, 200, { ok: true, connected: true, storage: 'neon' });
        return true;
      }
    }

    if (pathname === '/api/submissions') {
      const mode = await resolveStorageMode();
      if (mode === 'none') {
        if (method === 'POST') {
          sendJson(res, 200, { ok: true, connected: false, storedLocallyOnly: true });
          return true;
        }
        sendJson(res, 200, { connected: false, submissions: [] });
        return true;
      }

      if (mode === 'local') {
        if (method === 'GET') {
          const submissions = await localListSubmissions();
          sendJson(res, 200, { connected: true, storage: 'local', submissions });
          return true;
        }
        if (method === 'POST') {
          const body = await readJsonBody(req);
          const entry = await localSaveSubmission(
            String(body?.formType || 'general'),
            body?.payload || {}
          );
          sendJson(res, 201, {
            ok: true,
            connected: true,
            storage: 'local',
            id: entry.id,
            createdAt: entry.created_at,
          });
          return true;
        }
      }

      const sql = getSql();
      if (method === 'GET') {
        const rows = await sql`
          SELECT id, form_type, payload, created_at
          FROM form_submissions
          ORDER BY created_at DESC
          LIMIT 100
        `;
        sendJson(res, 200, { connected: true, storage: 'neon', submissions: rows });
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
          storage: 'neon',
          id: rows[0]?.id,
          createdAt: rows[0]?.created_at,
        });
        return true;
      }
    }

    sendJson(res, 404, { error: 'API route not found' });
    return true;
  } catch (err) {
    console.error('[Database API Error]', err);
    sendJson(res, 500, {
      ok: false,
      connected: false,
      error: err?.message || 'Database error',
    });
    return true;
  }
}
