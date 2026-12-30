PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL CHECK(kind IN ('buyer','supplier')),
  company TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact TEXT NOT NULL,
  message TEXT DEFAULT '',
  status TEXT NOT NULL DEFAULT 'new' CHECK(status IN ('new','in_progress','qualified','closed','spam')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_leads_status_created ON leads(status, created_at DESC);
CREATE TABLE IF NOT EXISTS suppliers (
  id TEXT PRIMARY KEY,
  company TEXT NOT NULL,
  website TEXT,
  phone TEXT,
  email TEXT,
  categories TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'prospect',
  notes TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  supplier_id TEXT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT DEFAULT '',
  price_from REAL,
  currency TEXT NOT NULL DEFAULT 'BYN',
  published INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY(supplier_id) REFERENCES suppliers(id)
);