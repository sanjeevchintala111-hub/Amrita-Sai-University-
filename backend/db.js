import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import postgres from 'postgres';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '.env') });

let cachedSql = null;
let cachedUrl = '';
let schemaReady = false;

export function getDatabaseUrl() {
  return (process.env.XATA_DATABASE_URL || process.env.DATABASE_URL || '').trim();
}

export function isDatabaseConfigured() {
  return Boolean(getDatabaseUrl());
}

export function getSql() {
  const url = getDatabaseUrl();
  if (!url) return null;
  if (!cachedSql || cachedUrl !== url) {
    cachedSql = postgres(url, {
      ssl: 'require',
      max: 1,
      prepare: false,
      idle_timeout: 20,
      connect_timeout: 15,
    });
    cachedUrl = url;
    schemaReady = false;
  }
  return cachedSql;
}

export async function ensureSchema() {
  const sql = getSql();
  if (!sql) return false;
  if (schemaReady) return true;

  await sql`
    CREATE TABLE IF NOT EXISTS cms_state (
      id TEXT PRIMARY KEY,
      text_overrides JSONB NOT NULL DEFAULT '{}'::jsonb,
      image_overrides JSONB NOT NULL DEFAULT '{}'::jsonb,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS cms_media (
      slot_key TEXT PRIMARY KEY,
      kind TEXT NOT NULL DEFAULT 'image',
      file_name TEXT,
      mime_type TEXT,
      file_size TEXT,
      data_url TEXT NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_cms_media_updated_at
      ON cms_media (updated_at DESC)
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS form_submissions (
      id SERIAL PRIMARY KEY,
      form_type TEXT NOT NULL,
      payload JSONB NOT NULL DEFAULT '{}'::jsonb,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS idx_form_submissions_created_at
      ON form_submissions (created_at DESC)
  `;

  schemaReady = true;
  return true;
}
