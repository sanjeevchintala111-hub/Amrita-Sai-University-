import crypto from 'node:crypto';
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

const ADMIN_COOKIE_NAME = 'asist_admin_session';

function getAdminClientId() {
  return (process.env.GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || '').trim();
}

function getAllowedAdminEmails() {
  return (process.env.ADMIN_ALLOWED_EMAILS || '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
}

function getAdminCredentials() {
  return {
    username: (process.env.ADMIN_USERNAME || '').trim(),
    password: (process.env.ADMIN_PASSWORD || '').trim(),
  };
}

function isPasswordAuthConfigured() {
  const { username, password } = getAdminCredentials();
  return Boolean(username && password);
}

function isGoogleAuthConfigured() {
  return Boolean(getAdminClientId() && getAllowedAdminEmails().length > 0);
}

function isAdminAuthConfigured() {
  return isPasswordAuthConfigured() || isGoogleAuthConfigured();
}

function safeTextEqual(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function getAdminSessionSecret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.DATABASE_URL ||
    getAdminClientId() ||
    'asist-local-secret'
  ).trim();
}

function signAdminSession(identity, type = 'google') {
  const payload = Buffer.from(
    JSON.stringify({ email: identity, type, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAdminSessionSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function parseCookies(req) {
  const header = req.headers?.cookie || '';
  const map = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      map[part.slice(0, idx).trim()] = decodeURIComponent(part.slice(idx + 1).trim());
    }
  });
  return map;
}

function verifyAdminSession(req) {
  const token = parseCookies(req)[ADMIN_COOKIE_NAME];
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', getAdminSessionSecret())
    .update(payload)
    .digest('base64url');
  if (sig.length !== expectedSig.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed?.email || !parsed?.exp || Date.now() > parsed.exp) return null;
    if (parsed.type === 'password') {
      const { username } = getAdminCredentials();
      return username && safeTextEqual(parsed.email, username) ? username : null;
    }
    const allowed = getAllowedAdminEmails();
    if (!allowed.includes(String(parsed.email).toLowerCase())) return null;
    return String(parsed.email).toLowerCase();
  } catch {
    return null;
  }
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
let lastNeonError = '';

async function resolveStorageMode() {
  if (!isDatabaseConfigured()) {
    lastNeonError = 'DATABASE_URL not set';
    return IS_VERCEL ? 'none' : 'local';
  }
  if (Date.now() < neonOfflineUntil) {
    return IS_VERCEL ? 'none' : 'local';
  }
  try {
    await ensureSchema();
    const sql = getSql();
    await sql`SELECT 1`;
    neonOfflineUntil = 0;
    lastNeonError = '';
    return 'neon';
  } catch (err) {
    neonOfflineUntil = Date.now() + 60_000;
    lastNeonError = err?.message || 'Database unavailable';
    return IS_VERCEL ? 'none' : 'local';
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
  res.setHeader('Cache-Control', 'no-store');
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
    if (pathname === '/api/admin-auth') {
      const clientId = getAdminClientId();
      const passwordEnabled = isPasswordAuthConfigured();
      const googleEnabled = isGoogleAuthConfigured();
      const configured = passwordEnabled || googleEnabled;

      if (method === 'GET') {
        if (!configured) {
          sendJson(res, 200, {
            configured: false,
            passwordEnabled: false,
            googleEnabled: false,
            authenticated: false,
            clientId,
          });
          return true;
        }
        const email = verifyAdminSession(req);
        sendJson(res, 200, {
          configured: true,
          passwordEnabled,
          googleEnabled,
          authenticated: Boolean(email),
          email: email || null,
          clientId,
        });
        return true;
      }

      if (method === 'POST') {
        if (!configured) {
          sendJson(res, 503, {
            ok: false,
            authenticated: false,
            error: 'Admin authentication is not configured on the server.',
          });
          return true;
        }
        const body = await readJsonBody(req);

        if (body?.username !== undefined || body?.password !== undefined) {
          if (!passwordEnabled) {
            sendJson(res, 400, { ok: false, error: 'Password login is not configured.' });
            return true;
          }
          const creds = getAdminCredentials();
          const okUser = safeTextEqual(String(body?.username || '').trim(), creds.username);
          const okPass = safeTextEqual(String(body?.password || '').trim(), creds.password);
          if (!okUser || !okPass) {
            sendJson(res, 401, {
              ok: false,
              authenticated: false,
              error: 'Invalid admin name or password.',
            });
            return true;
          }
          const sessionValue = signAdminSession(creds.username, 'password');
          const cookieFlags = [
            `${ADMIN_COOKIE_NAME}=${encodeURIComponent(sessionValue)}`,
            'Path=/',
            'HttpOnly',
            'SameSite=Lax',
            'Max-Age=604800',
            IS_VERCEL ? 'Secure' : '',
          ]
            .filter(Boolean)
            .join('; ');
          res.setHeader('Set-Cookie', cookieFlags);
          sendJson(res, 200, { ok: true, authenticated: true, email: creds.username });
          return true;
        }

        const idToken = String(body?.idToken || '').trim();
        if (!idToken || !googleEnabled) {
          sendJson(res, 400, { ok: false, error: 'Missing credentials' });
          return true;
        }
        const verifyRes = await fetch(
          `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
        );
        if (!verifyRes.ok) {
          sendJson(res, 401, { ok: false, authenticated: false, error: 'Invalid Google sign-in token' });
          return true;
        }
        const info = await verifyRes.json();
        const email = String(info?.email || '').trim().toLowerCase();
        const verified = info?.email_verified === true || info?.email_verified === 'true';
        if (!verified || info?.aud !== clientId) {
          sendJson(res, 401, { ok: false, authenticated: false, error: 'Google token verification failed' });
          return true;
        }
        const allowed = getAllowedAdminEmails();
        if (!allowed.includes(email)) {
          sendJson(res, 403, {
            ok: false,
            authenticated: false,
            error: `Access Denied: ${email} is not an authorized admin Google account.`,
          });
          return true;
        }
        const sessionValue = signAdminSession(email);
        const cookieFlags = [
          `${ADMIN_COOKIE_NAME}=${encodeURIComponent(sessionValue)}`,
          'Path=/',
          'HttpOnly',
          'SameSite=Lax',
          'Max-Age=604800',
          IS_VERCEL ? 'Secure' : '',
        ]
          .filter(Boolean)
          .join('; ');
        res.setHeader('Set-Cookie', cookieFlags);
        sendJson(res, 200, { ok: true, authenticated: true, email });
        return true;
      }

      if (method === 'DELETE') {
        res.setHeader(
          'Set-Cookie',
          `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
        );
        sendJson(res, 200, { ok: true, authenticated: false });
        return true;
      }
    }

    if (pathname === '/api/health' && method === 'GET') {
      const mode = await resolveStorageMode();
      if (mode === 'none') {
        sendJson(res, 200, {
          ok: true,
          connected: false,
          blobEnabled: isBlobConfigured(),
          reason: lastNeonError || 'DATABASE_URL not set',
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
              'video/*',
              'image/*',
              'application/pdf',
              'application/octet-stream',
            ],
            addRandomSuffix: true,
          }),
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
        sendJson(res, 200, { connected: false, found: false, items: [] });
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
    neonOfflineUntil = Date.now() + 60_000;
    lastNeonError = err?.message || 'Database error';
    if (method === 'GET') {
      sendJson(res, 200, {
        ok: true,
        connected: false,
        found: false,
        items: [],
        textOverrides: {},
        imageOverrides: {},
        submissions: [],
        reason: lastNeonError,
      });
      return true;
    }
    sendJson(res, 503, {
      ok: false,
      connected: false,
      error: lastNeonError,
    });
    return true;
  }
}
