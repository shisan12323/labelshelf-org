-- LabelShelf (labelshelf.org) Cloudflare D1 SQLite Schema
-- Includes users, sessions, credit_ledger, orders, saved_recipes, and food_ingredients (USDA FDC / BLS 4.0 / MEXT)

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  is_guest INTEGER NOT NULL DEFAULT 0,
  credits INTEGER NOT NULL DEFAULT 10,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);

CREATE TABLE IF NOT EXISTS credit_ledger (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  delta INTEGER NOT NULL,
  reason TEXT NOT NULL,
  reference_id TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_credit_ledger_user ON credit_ledger(user_id, created_at);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  pack_id TEXT NOT NULL,
  credits INTEGER NOT NULL,
  amount_cents INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  status TEXT NOT NULL DEFAULT 'pending',
  provider TEXT NOT NULL DEFAULT 'anyway',
  provider_session_id TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_provider_session ON orders(provider_session_id);

CREATE TABLE IF NOT EXISTS saved_recipes (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  jurisdiction TEXT NOT NULL,
  sheet_template TEXT NOT NULL DEFAULT 'single',
  payload_json TEXT NOT NULL,
  r2_pdf_key TEXT DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_saved_recipes_user ON saved_recipes(user_id, updated_at);

CREATE TABLE IF NOT EXISTS food_ingredients (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  name_de TEXT NOT NULL,
  name_ja TEXT NOT NULL,
  category TEXT NOT NULL,
  source TEXT NOT NULL,
  source_code TEXT NOT NULL,
  kcal REAL NOT NULL,
  kj REAL NOT NULL,
  fat_g REAL NOT NULL,
  sat_fat_g REAL NOT NULL,
  trans_fat_g REAL NOT NULL DEFAULT 0,
  cholesterol_mg REAL NOT NULL DEFAULT 0,
  carbs_g REAL NOT NULL,
  sugars_g REAL NOT NULL,
  added_sugars_g REAL NOT NULL DEFAULT 0,
  fiber_g REAL NOT NULL DEFAULT 0,
  protein_g REAL NOT NULL,
  sodium_mg REAL NOT NULL,
  salt_g REAL NOT NULL,
  allergens_json TEXT NOT NULL DEFAULT '[]'
);
CREATE INDEX IF NOT EXISTS idx_food_ingredients_name ON food_ingredients(name);
CREATE INDEX IF NOT EXISTS idx_food_ingredients_source ON food_ingredients(source);

-- Seed core official USDA FoodData Central, German BLS 4.0 (CC BY 4.0), and Japan MEXT records
INSERT OR REPLACE INTO food_ingredients (id,name,name_de,name_ja,category,source,source_code,kcal,kj,fat_g,sat_fat_g,trans_fat_g,cholesterol_mg,carbs_g,sugars_g,added_sugars_g,fiber_g,protein_g,sodium_mg,salt_g,allergens_json) VALUES
('wheat-flour-all-purpose','Enriched Wheat Flour','Weizenmehl Type 405','薄力小麦粉','grains','USDA FDC','169761',364,1523,1.0,0.2,0,0,76.3,0.3,0,2.7,10.3,2,0.01,'["wheat","gluten"]'),
('whole-wheat-flour','Whole Grain Wheat Flour','Weizenvollkornmehl','全粒小麦粉','grains','BLS 4.0','C211100',340,1423,2.5,0.4,0,0,71.2,0.4,0,10.7,13.2,2,0.01,'["wheat","gluten"]'),
('rye-flour-dark','Dark Rye Flour','Roggenmehl Type 1150','ライ麦粉','grains','BLS 4.0','C221400',325,1360,2.2,0.3,0,0,68.7,2.3,0,13.5,10.9,2,0.01,'["gluten"]'),
('rolled-oats','Whole Grain Rolled Oats','Haferflocken Kernig','オートミール','grains','USDA FDC','173904',379,1586,6.5,1.1,0,0,67.7,1.0,0,10.1,13.2,6,0.02,'["gluten"]'),
('almond-flour','Blanched Almond Flour','Mandelmehl','アーモンドプードル','grains','USDA FDC','170567',579,2423,49.9,3.8,0,0,21.6,4.4,0,12.5,21.2,1,0.0,'["tree_nuts","almond"]'),
('rice-flour-white','White Rice Flour','Reismehl','米粉','grains','MEXT','01095',366,1531,1.4,0.4,0,0,80.1,0.1,0,2.4,6.0,0,0.0,'[]'),
('buckwheat-flour','Whole Groat Buckwheat Flour','Buchweizenmehl','そば粉','grains','MEXT','01134',361,1510,3.1,0.7,0,0,70.6,2.6,0,10.0,12.6,11,0.03,'["buckwheat"]'),
('butter-unsalted','Unsalted Sweet Cream Butter','Süßrahmbutter','無塩バター','dairy','USDA FDC','173410',717,3000,81.1,51.4,3.3,215,0.1,0.1,0,0,0.9,11,0.03,'["milk"]'),
('whole-milk','Whole Milk (3.5% Fat)','Vollmilch 3,5% Fett','普通牛乳','dairy','BLS 4.0','M111100',64,268,3.5,2.2,0,12,4.8,4.8,0,0,3.3,44,0.11,'["milk"]'),
('whole-egg','Whole Chicken Egg','Hühnerei Vollei','鶏卵（全卵）','dairy','USDA FDC','171287',143,598,9.5,3.1,0,372,0.7,0.4,0,0,12.6,142,0.36,'["eggs"]'),
('extra-virgin-olive-oil','Extra Virgin Olive Oil','Natives Olivenöl Extra','エキストラバージンオリーブオイル','oils','BLS 4.0','Q150000',884,3699,100.0,13.8,0,0,0,0,0,0,0,2,0.01,'[]'),
('cane-sugar','Organic Cane Sugar','Rohrzucker','きび砂糖','sweeteners','USDA FDC','169655',387,1619,0,0,0,0,100.0,99.8,99.8,0,0,1,0.0,'[]'),
('raw-honey','Raw Wildflower Honey','Blütenhonig','純粋はちみつ','sweeteners','BLS 4.0','S111000',304,1272,0,0,0,0,82.4,82.1,82.1,0.2,0.3,4,0.01,'[]'),
('roasted-peanuts','Dry Roasted Peanuts','Geröstete Erdnüsse','煎り落花生','nuts_seeds','USDA FDC','172430',587,2456,49.7,7.7,0,0,21.3,4.9,0,8.4,24.4,6,0.02,'["peanuts"]'),
('walnuts','English Walnuts','Walnusskerne','くるみ','nuts_seeds','USDA FDC','170187',654,2736,65.2,6.1,0,0,13.7,2.6,0,6.7,15.2,2,0.01,'["tree_nuts","walnut"]'),
('sesame-seeds','Whole White Sesame Seeds','Sesamsamen','白ごま','nuts_seeds','MEXT','05019',573,2397,49.7,7.0,0,0,23.4,0.3,0,11.8,17.7,11,0.03,'["sesame"]'),
('cocoa-mass','100% Unsweetened Cocoa Mass','Kakaomasse','カカオマス','nuts_seeds','USDA FDC','170273',598,2502,53.0,32.4,0,0,28.8,0.9,0,16.6,12.9,14,0.04,'[]'),
('soy-sauce','Naturally Brewed Soy Sauce','Sojasauce','こいくちしょうゆ','proteins','MEXT','17007',71,297,0,0,0,0,10.1,1.7,0,0.8,7.7,5700,14.25,'["soybeans","wheat","gluten"]'),
('sea-salt','Fine Sea Salt','Meersalz','食塩','spices','USDA FDC','173468',0,0,0,0,0,0,0,0,0,0,0,38758,96.9,'[]'),
('matcha-powder','Ceremonial Uji Matcha Powder','Matcha Grünteepulver','宇治抹茶','beverages','MEXT','16036',324,1356,5.3,0.9,0,0,38.5,0,0,38.5,29.6,6,0.02,'[]');

-- Additional performance, multilingual search & reconciliation indexes
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
CREATE INDEX IF NOT EXISTS idx_users_guest_created ON users(is_guest, created_at);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX IF NOT EXISTS idx_orders_status_created ON orders(status, created_at);
CREATE INDEX IF NOT EXISTS idx_food_ingredients_category ON food_ingredients(category);
CREATE INDEX IF NOT EXISTS idx_food_ingredients_name_de ON food_ingredients(name_de);
CREATE INDEX IF NOT EXISTS idx_food_ingredients_name_ja ON food_ingredients(name_ja);

-- Anti-abuse signals, event audit log, and distributed API rate-limit buckets
CREATE TABLE IF NOT EXISTS user_signals (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  ip_hash TEXT,
  device_hash TEXT,
  trial_device_id TEXT,
  normalized_email TEXT,
  country TEXT,
  risk_score INTEGER NOT NULL DEFAULT 0,
  risk_level TEXT NOT NULL DEFAULT 'low',
  bonus_granted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_user_signals_user_id ON user_signals(user_id);
CREATE INDEX IF NOT EXISTS idx_user_signals_ip_created ON user_signals(ip_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_user_signals_device ON user_signals(device_hash);
CREATE INDEX IF NOT EXISTS idx_user_signals_trial_dev ON user_signals(trial_device_id);
CREATE INDEX IF NOT EXISTS idx_user_signals_norm_email ON user_signals(normalized_email);

CREATE TABLE IF NOT EXISTS abuse_events (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  ip_hash TEXT,
  device_hash TEXT,
  event_type TEXT NOT NULL,
  risk_score INTEGER NOT NULL DEFAULT 0,
  reasons_json TEXT NOT NULL DEFAULT '[]',
  action TEXT NOT NULL DEFAULT 'monitor',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_abuse_events_created ON abuse_events(created_at);
CREATE INDEX IF NOT EXISTS idx_abuse_events_ip_type ON abuse_events(ip_hash, event_type, created_at);

CREATE TABLE IF NOT EXISTS api_rate_limits (
  bucket_key TEXT PRIMARY KEY,
  window_start INTEGER NOT NULL,
  count INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_rate_limits_window ON api_rate_limits(window_start);
