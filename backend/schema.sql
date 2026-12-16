-- Fresh Xata PostgreSQL schema for Amrita Sai University CMS & Media
-- Run this in your Xata SQL console (or let backend/db.js create these tables automatically).

CREATE TABLE IF NOT EXISTS cms_state (
  id TEXT PRIMARY KEY,
  text_overrides JSONB NOT NULL DEFAULT '{}'::jsonb,
  image_overrides JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cms_media (
  slot_key TEXT PRIMARY KEY,
  kind TEXT NOT NULL DEFAULT 'image',
  file_name TEXT,
  mime_type TEXT,
  file_size TEXT,
  data_url TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_cms_media_updated_at
  ON cms_media (updated_at DESC);

CREATE TABLE IF NOT EXISTS form_submissions (
  id SERIAL PRIMARY KEY,
  form_type TEXT NOT NULL,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_form_submissions_created_at
  ON form_submissions (created_at DESC);

