-- AllExpert Studio agency accounts
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  pass_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'freelancer',          -- 'freelancer' | 'admin'
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,                       -- sha256 of the cookie token, never the token itself
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);

CREATE TABLE IF NOT EXISTS profiles (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL DEFAULT '',
  country TEXT NOT NULL DEFAULT '',
  line TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  skills TEXT NOT NULL DEFAULT '[]',                 -- JSON array of strings
  portfolio TEXT NOT NULL DEFAULT '',
  fiverr TEXT NOT NULL DEFAULT '',
  upwork TEXT NOT NULL DEFAULT '',
  whatsapp TEXT NOT NULL DEFAULT '',
  photo TEXT NOT NULL DEFAULT '',                    -- small JPEG as a data URL (resized in the browser)
  status TEXT NOT NULL DEFAULT 'draft',              -- 'draft' | 'pending' | 'approved' | 'rejected'
  verified INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',                     -- admin feedback shown to the freelancer
  updated_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS profiles_status ON profiles(status);

CREATE TABLE IF NOT EXISTS attempts (                 -- simple login / sign-up rate limiting
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);
