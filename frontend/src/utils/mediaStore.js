import { apiUrl } from './apiClient';

const DB_NAME = 'asist_cms_media_db';
const STORE_NAME = 'media_blobs';
const DB_VERSION = 1;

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

export async function saveMediaItem(key, payload) {
  await idbPut(key, payload);

  try {
    let body = null;
    if (typeof payload === 'string') {
      const kind = payload.startsWith('data:video/') ? 'video' : 'image';
      body = { key, kind, name: key, type: kind === 'video' ? 'video/*' : 'image/*', size: '', dataUrl: payload };
    } else if (payload instanceof Blob) {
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
    } else if (payload && typeof payload === 'object') {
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
      const res = await fetch(apiUrl('/api/media'), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) {
        const json = await res.json();
        return { ok: true, connected: Boolean(json?.connected) };
      }
      return { ok: true, connected: false, error: `HTTP ${res.status}` };
    }
  } catch (err) {
    return { ok: true, connected: false, error: err?.message || 'Network error' };
  }

  return { ok: true, connected: false };
}

export async function getMediaItem(key) {
  try {
    const res = await fetch(apiUrl(`/api/media?key=${encodeURIComponent(key)}`));
    if (res.ok) {
      const json = await res.json();
      if (json?.connected && json?.found && json.dataUrl) {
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
  try {
    await fetch(apiUrl(`/api/media?key=${encodeURIComponent(key)}`), { method: 'DELETE' });
  } catch {
    // Ignore offline error.
  }
  return true;
}
