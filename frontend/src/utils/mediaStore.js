import { apiUrl } from './apiClient';

const DB_NAME = 'asist_cms_media_db';
const STORE_NAME = 'media_blobs';
const DB_VERSION = 1;

// Single-flight index cache so initial page load sends at most ONE /api/media check
// instead of ~45 separate requests for default unedited slots.
let mediaIndexPromise = null;
let mediaIndexLoadedAt = 0;
const MEDIA_INDEX_TTL_MS = 30_000;

function invalidateMediaIndex() {
  mediaIndexPromise = null;
  mediaIndexLoadedAt = 0;
}

async function getRemoteMediaIndex() {
  const now = Date.now();
  if (mediaIndexPromise && now - mediaIndexLoadedAt < MEDIA_INDEX_TTL_MS) {
    return mediaIndexPromise;
  }
  mediaIndexLoadedAt = now;
  mediaIndexPromise = fetch(apiUrl('/api/media'))
    .then(async (res) => {
      if (!res.ok) return { connected: false, keys: null };
      const json = await res.json();
      if (!json?.connected) return { connected: false, keys: null };
      const items = Array.isArray(json.items) ? json.items : [];
      const keys = new Set(
        items.map((row) => row?.slot_key || row?.key).filter(Boolean)
      );
      return { connected: true, keys };
    })
    .catch(() => ({ connected: false, keys: null }));
  return mediaIndexPromise;
}

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

async function idbPut(key, payload) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(payload, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

async function idbGet(key) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}

async function idbDelete(key) {
  try {
    const db = await openDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    return false;
  }
}

/**
 * Extracts a playable/displayable src string from any stored media item
 * (File/Blob, dataUrl string, or { blob, dataUrl } object).
 */
export function extractMediaSrc(stored) {
  if (!stored) return { src: '', isObjectUrl: false };
  if (stored instanceof Blob) {
    return { src: URL.createObjectURL(stored), isObjectUrl: true };
  }
  if (typeof stored === 'string') {
    return { src: stored, isObjectUrl: false };
  }
  if (typeof stored === 'object') {
    if (stored.blob instanceof Blob) {
      return { src: URL.createObjectURL(stored.blob), isObjectUrl: true };
    }
    if (typeof stored.dataUrl === 'string' && stored.dataUrl) {
      return { src: stored.dataUrl, isObjectUrl: false };
    }
  }
  return { src: '', isObjectUrl: false };
}

function extractBlobMeta(key, payload) {
  if (payload instanceof Blob) {
    const mime = payload.type || 'application/octet-stream';
    const kind = mime.startsWith('video/')
      ? 'video'
      : mime.startsWith('image/')
        ? 'image'
        : 'document';
    return {
      rawBlob: payload,
      kind,
      name: payload.name || key,
      mime,
      size: `${Math.max(1, Math.round(payload.size / 1024))} KB`,
    };
  }
  if (payload && typeof payload === 'object' && payload.blob instanceof Blob) {
    const mime = payload.type || payload.blob.type || 'application/pdf';
    const kind =
      payload.kind ||
      (mime.startsWith('video/')
        ? 'video'
        : mime.startsWith('image/')
          ? 'image'
          : 'document');
    return {
      rawBlob: payload.blob,
      kind,
      name: payload.name || payload.blob.name || key,
      mime,
      size: payload.size || `${Math.max(1, Math.round(payload.blob.size / 1024))} KB`,
    };
  }
  return null;
}

async function tryUploadToVercelBlob(key, meta) {
  try {
    const statusRes = await fetch(apiUrl('/api/blob-upload'));
    if (!statusRes.ok) return { url: null, error: `Blob status HTTP ${statusRes.status}` };
    const statusJson = await statusRes.json();
    if (!statusJson?.enabled) return { url: null, error: 'Vercel Blob disabled' };

    const safeKey = String(key).replace(/[^a-zA-Z0-9._-]/g, '_');
    const safeName = String(meta.name || 'media').replace(/[^a-zA-Z0-9._-]/g, '_');
    const pathname = `asist-media/${safeKey}-${safeName}`;
    const { upload } = await import('@vercel/blob/client');
    const blob = await upload(pathname, meta.rawBlob, {
      access: 'public',
      handleUploadUrl: apiUrl('/api/blob-upload'),
    });
    return { url: blob?.url || null, error: blob?.url ? '' : 'Blob URL missing' };
  } catch (err) {
    return { url: null, error: err?.message || 'Blob upload failed' };
  }
}

const CHUNK_CHAR_LIMIT = 1_500_000; // ~1.5 MB per chunk, safely below Vercel's 4.5 MB limit

async function saveChunkedToDb(body) {
  const fullDataUrl = body.dataUrl;
  const totalChunks = Math.ceil(fullDataUrl.length / CHUNK_CHAR_LIMIT);

  for (let i = 0; i < totalChunks; i += 1) {
    const slice = fullDataUrl.slice(i * CHUNK_CHAR_LIMIT, (i + 1) * CHUNK_CHAR_LIMIT);
    const chunkRes = await fetch(apiUrl('/api/media'), {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        key: `${body.key}__chunk_${i}`,
        kind: 'chunk',
        name: body.name,
        type: body.type,
        size: String(slice.length),
        dataUrl: slice,
      }),
    });
    if (!chunkRes.ok) {
      return { ok: true, connected: false, error: `Chunk ${i + 1} HTTP ${chunkRes.status}` };
    }
  }

  const manifest = JSON.stringify({
    __chunked: true,
    kind: body.kind,
    name: body.name,
    type: body.type,
    size: body.size,
    chunkCount: totalChunks,
  });

  const manifestRes = await fetch(apiUrl('/api/media'), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      key: body.key,
      kind: 'chunked',
      name: body.name,
      type: body.type,
      size: body.size,
      dataUrl: manifest,
    }),
  });
  if (manifestRes.ok) {
    const json = await manifestRes.json();
    return { ok: true, connected: Boolean(json?.connected) };
  }
  return { ok: true, connected: false, error: `Manifest HTTP ${manifestRes.status}` };
}

export async function saveMediaItem(key, payload) {
  await idbPut(key, payload);
  invalidateMediaIndex();

  try {
    let body = null;
    let blobError = '';
    const blobMeta = extractBlobMeta(key, payload);

    if (blobMeta && (blobMeta.kind === 'video' || blobMeta.rawBlob.size > 2.5 * 1024 * 1024)) {
      const { url: blobUrl, error } = await tryUploadToVercelBlob(key, blobMeta);
      if (blobUrl) {
        const storedMeta = {
          name: blobMeta.name,
          size: blobMeta.size,
          type: blobMeta.mime,
          kind: blobMeta.kind,
          dataUrl: blobUrl,
        };
        await idbPut(key, blobMeta.kind === 'image' ? blobUrl : storedMeta);
        body = { key, ...storedMeta };
      } else if (error) {
        blobError = error;
      }
    }

    if (!body && typeof payload === 'string') {
      const kind = payload.startsWith('data:video/') ? 'video' : 'image';
      body = { key, kind, name: key, type: kind === 'video' ? 'video/*' : 'image/*', size: '', dataUrl: payload };
    } else if (!body && payload instanceof Blob) {
      const dataUrl = await blobToDataUrl(payload);
      if (dataUrl) {
        const mime = payload.type || 'application/octet-stream';
        const kind = mime.startsWith('video/')
          ? 'video'
          : mime.startsWith('image/')
            ? 'image'
            : 'document';
        body = {
          key,
          kind,
          name: payload.name || key,
          type: mime,
          size: `${Math.max(1, Math.round(payload.size / 1024))} KB`,
          dataUrl,
        };
      }
    } else if (!body && payload && typeof payload === 'object') {
      const dataUrl =
        typeof payload.dataUrl === 'string'
          ? payload.dataUrl
          : payload.blob instanceof Blob
            ? await blobToDataUrl(payload.blob)
            : '';
      if (dataUrl) {
        const mime = payload.type || payload.blob?.type || 'application/pdf';
        const kind =
          payload.kind ||
          (mime.startsWith('video/')
            ? 'video'
            : mime.startsWith('image/')
              ? 'image'
              : 'document');
        body = {
          key,
          kind,
          name: payload.name || key,
          type: mime,
          size: payload.size || '',
          dataUrl,
        };
      }
    }

    if (body) {
      if (body.dataUrl.startsWith('data:') && body.dataUrl.length > CHUNK_CHAR_LIMIT) {
        return await saveChunkedToDb(body);
      }
      const res = await fetch(apiUrl('/api/media'), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const json = await res.json();
        return { ok: true, connected: Boolean(json?.connected) };
      }
      return {
        ok: true,
        connected: false,
        error: blobError ? `HTTP ${res.status} (${blobError})` : `HTTP ${res.status}`,
      };
    }
  } catch (err) {
    return { ok: true, connected: false, error: err?.message || 'Network error' };
  }

  return { ok: true, connected: false };
}

export async function getCachedMediaItem(key) {
  return idbGet(key);
}

export async function getMediaItem(key) {
  try {
    const index = await getRemoteMediaIndex();
    if (!index.connected || (index.keys && !index.keys.has(key))) {
      return idbGet(key);
    }
    const res = await fetch(apiUrl(`/api/media?key=${encodeURIComponent(key)}`));
    if (res.ok) {
      const json = await res.json();
      if (json?.connected && json?.found && json.dataUrl) {
        if (json.kind === 'chunked' || json.dataUrl.startsWith('{"__chunked":true')) {
          try {
            const manifest = JSON.parse(json.dataUrl);
            const count = Number(manifest?.chunkCount) || 0;
            if (count > 0) {
              const parts = new Array(count);
              for (let i = 0; i < count; i += 4) {
                const batch = [];
                for (let j = i; j < Math.min(i + 4, count); j += 1) {
                  batch.push(
                    fetch(apiUrl(`/api/media?key=${encodeURIComponent(`${key}__chunk_${j}`)}`))
                      .then((r) => r.json())
                      .then((c) => {
                        parts[j] = c?.dataUrl || '';
                      })
                  );
                }
                await Promise.all(batch);
              }
              const fullDataUrl = parts.join('');
              if (fullDataUrl) {
                if (manifest.kind === 'image') {
                  await idbPut(key, fullDataUrl);
                  return fullDataUrl;
                }
                const assembled = {
                  name: manifest.name || json.name,
                  size: manifest.size || json.size,
                  type: manifest.type || json.type,
                  kind: manifest.kind || 'video',
                  dataUrl: fullDataUrl,
                };
                await idbPut(key, assembled);
                return assembled;
              }
            }
          } catch {
            // Fall through if manifest/chunk fetch fails.
          }
        }
        if (json.kind === 'image') {
          await idbPut(key, json.dataUrl);
          return json.dataUrl;
        }
        const mediaPayload = {
          name: json.name,
          size: json.size,
          type: json.type,
          kind: json.kind,
          dataUrl: json.dataUrl,
        };
        await idbPut(key, mediaPayload);
        return mediaPayload;
      }
    }
  } catch {
    // Fallback to IndexedDB cache when backend is unavailable.
  }

  return idbGet(key);
}

export async function deleteMediaItem(key) {
  await idbDelete(key);
  invalidateMediaIndex();
  try {
    await fetch(apiUrl(`/api/media?key=${encodeURIComponent(key)}`), { method: 'DELETE' });
  } catch {
    // Ignore offline error.
  }
  return true;
}
