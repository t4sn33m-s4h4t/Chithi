-- Chithi — Postgres schema (for the future database swap).
-- Run this once against your Postgres database (Supabase / Neon):
--   psql "$DATABASE_URL" -f db/schema.sql
-- The standalone app does NOT need this — it uses localStorage.

CREATE TABLE IF NOT EXISTS orders (
  tracking_code TEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  sender_name TEXT NOT NULL,
  sender_phone TEXT NOT NULL DEFAULT '',
  sender_address TEXT NOT NULL DEFAULT '',
  recipient_name TEXT NOT NULL,
  recipient_address TEXT NOT NULL,
  recipient_district TEXT NOT NULL DEFAULT 'Dhaka',
  service TEXT NOT NULL CHECK (service IN ('written', 'pickup')),
  template_id TEXT NOT NULL DEFAULT '',
  language_id TEXT NOT NULL DEFAULT 'standard',
  design_id TEXT NOT NULL DEFAULT 'classic-minimal',
  letter_text TEXT NOT NULL DEFAULT '',
  total INTEGER NOT NULL,
  payment_method TEXT NOT NULL DEFAULT 'Cash on Delivery',
  status TEXT NOT NULL DEFAULT 'Received'
);

CREATE TABLE IF NOT EXISTS order_status_history (
  id SERIAL PRIMARY KEY,
  tracking_code TEXT NOT NULL REFERENCES orders(tracking_code) ON DELETE CASCADE,
  status TEXT NOT NULL,
  at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS languages (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_bn TEXT NOT NULL DEFAULT '',
  greeting TEXT NOT NULL DEFAULT '',
  salutation TEXT NOT NULL DEFAULT '',
  sign_off TEXT NOT NULL DEFAULT '',
  offered BOOLEAN NOT NULL DEFAULT TRUE
);

-- Seed the six languages (match src/lib/data.ts DEFAULT_LANGUAGES).
INSERT INTO languages (id, name, name_bn, greeting, salutation, sign_off, offered) VALUES
  ('standard', 'Standard Bangla', 'প্রমিত বাংলা', 'প্রিয়', 'প্রিয়', 'শুভেচ্ছান্তে', TRUE),
  ('english', 'English', 'English', 'Dear', 'Dear', 'With love', TRUE),
  ('noakhali', 'Noakhailla', 'নোয়াখাইল্লা', 'আদরের', 'প্রিয়', 'তোমারই', TRUE),
  ('barishal', 'Barishali', 'বরিশাইল্লা', 'আদরের', 'প্রিয়', 'ইতি', TRUE),
  ('chittagong', 'Chatgaiya', 'চাটগাঁইয়া', 'আদরর', 'প্রিয়', 'তোয়ার', TRUE),
  ('sylhet', 'Syloti', 'সিলটি', 'আদরর', 'প্রিয়', 'ভালোবাসা জানাইয়া', TRUE)
ON CONFLICT (id) DO NOTHING;
