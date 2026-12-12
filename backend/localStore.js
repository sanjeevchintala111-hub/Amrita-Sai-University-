import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '.local_data');
const MEDIA_DIR = path.join(DATA_DIR, 'media');
const CMS_FILE = path.join(DATA_DIR, 'cms_state.json');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

function safeFileKey(key) {
  return Buffer.from(String(key), 'utf8').toString('base64url');
}

async function ensureDirs() {
  await fs.mkdir(MEDIA_DIR, { recursive: true });
}

async function readJsonFile(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export async function localGetCms() {
  const data = await readJsonFile(CMS_FILE, {
    textOverrides: {},
    imageOverrides: {},
    updatedAt: null,
  });
  return data;
}

export async function localSaveCms(textOverrides, imageOverrides) {
  await ensureDirs();
  const payload = {
    textOverrides: textOverrides || {},
    imageOverrides: imageOverrides || {},
    updatedAt: new Date().toISOString(),
  };
  await fs.writeFile(CMS_FILE, JSON.stringify(payload), 'utf8');
  return payload;
}

export async function localClearAllCms() {
  await fs.rm(CMS_FILE, { force: true });
  await fs.rm(MEDIA_DIR, { recursive: true, force: true });
}

export async function localListMedia() {
  await ensureDirs();
  const files = await fs.readdir(MEDIA_DIR);
  const items = [];
  for (const file of files) {
    if (!file.endsWith('.json')) continue;
    const item = await readJsonFile(path.join(MEDIA_DIR, file), null);
    if (item) {
      items.push({
        slot_key: item.key,
        kind: item.kind,
        file_name: item.name,
        mime_type: item.type,
        file_size: item.size,
        updated_at: item.updatedAt,
      });
    }
  }
  return items.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)));
}

export async function localGetMedia(key) {
  const filePath = path.join(MEDIA_DIR, `${safeFileKey(key)}.json`);
  return readJsonFile(filePath, null);
}

export async function localSaveMedia({ key, kind, name, type, size, dataUrl }) {
  await ensureDirs();
  const record = {
    key,
    kind: kind || 'image',
    name: name || '',
    type: type || '',
    size: size || '',
    dataUrl,
    updatedAt: new Date().toISOString(),
  };
  const filePath = path.join(MEDIA_DIR, `${safeFileKey(key)}.json`);
  await fs.writeFile(filePath, JSON.stringify(record), 'utf8');
  return record;
}

export async function localDeleteMedia(key) {
  const filePath = path.join(MEDIA_DIR, `${safeFileKey(key)}.json`);
  await fs.rm(filePath, { force: true });
}

export async function localListSubmissions() {
  const list = await readJsonFile(SUBMISSIONS_FILE, []);
  return Array.isArray(list) ? list : [];
}

export async function localSaveSubmission(formType, payload) {
  await ensureDirs();
  const list = await localListSubmissions();
  const entry = {
    id: Date.now(),
    form_type: formType,
    payload,
    created_at: new Date().toISOString(),
  };
  list.unshift(entry);
  await fs.writeFile(SUBMISSIONS_FILE, JSON.stringify(list.slice(0, 100)), 'utf8');
  return entry;
}
