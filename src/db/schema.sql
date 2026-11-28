PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS drivers (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL,
  phone TEXT,
  email TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS trucks (
  id TEXT PRIMARY KEY,
  driver_id TEXT REFERENCES drivers(id),
  truck_type TEXT NOT NULL,
  payload_lbs INTEGER,
  cargo_length_ft REAL,
  cargo_width_ft REAL,
  cargo_height_ft REAL,
  owns_truck INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS loads (
  id TEXT PRIMARY KEY,
  origin TEXT NOT NULL,
  destination TEXT NOT NULL,
  equipment_type TEXT NOT NULL,
  distance_miles REAL,
  rate_cents INTEGER NOT NULL,
  pickup_at TEXT,
  delivery_at TEXT,
  status TEXT NOT NULL DEFAULT 'available',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS negotiations (
  id TEXT PRIMARY KEY,
  load_id TEXT NOT NULL REFERENCES loads(id),
  driver_id TEXT NOT NULL REFERENCES drivers(id),
  proposed_rate_cents INTEGER,
  floor_rate_cents INTEGER,
  ceiling_rate_cents INTEGER,
  ai_summary TEXT,
  status TEXT NOT NULL DEFAULT 'draft',
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS approvals (
  id TEXT PRIMARY KEY,
  negotiation_id TEXT NOT NULL REFERENCES negotiations(id),
  driver_id TEXT NOT NULL REFERENCES drivers(id),
  decision TEXT NOT NULL CHECK (decision IN ('approved', 'rejected')),
  decided_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rentals (
  id TEXT PRIMARY KEY,
  provider_name TEXT NOT NULL,
  truck_type TEXT NOT NULL,
  daily_rate_cents INTEGER,
  mileage_rate_cents INTEGER,
  commercial_use_verified INTEGER NOT NULL DEFAULT 0,
  insurance_verified INTEGER NOT NULL DEFAULT 0,
  terms_notes TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS location_updates (
  id TEXT PRIMARY KEY,
  driver_id TEXT NOT NULL REFERENCES drivers(id),
  latitude REAL NOT NULL,
  longitude REAL NOT NULL,
  recorded_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
