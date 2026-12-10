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

export async function saveMediaItem(key, payload) {
  await idbPut(key, payload);

  try {
    let body = null;
    if (typeof payload === 'string') {
      body = { key, kind: 'image', name: key, type: 'image/*', size: '', dataUrl: payload };
    } else if (payload && typeof payload === 'object') {
      const dataUrl =
        typeof payload.dataUrl === 'string'
          ? payload.dataUrl
          : payload.blob instanceof Blob
            ? await blobToDataUrl(payload.blob)
            : '';
      if (dataUrl) {
        body = {
          key,
          kind: 'document',
          name: payload.name || key,
          type: payload.type || 'application/pdf',
          size: payload.size || '',
          dataUrl,
        };
      }
    }

    if (body) {
      await fetch(apiUrl('/api/media'), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    }
  } catch {
    // Offline or NeonDB not configured yet; local IndexedDB copy still works.
  }

  return true;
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
        const docPayload = {
          name: json.name,
          size: json.size,
          type: json.type,
          dataUrl: json.dataUrl,
        };
        await idbPut(key, docPayload);
        return docPayload;
      }
      if (json?.connected && !json?.found) {
        return null;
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
