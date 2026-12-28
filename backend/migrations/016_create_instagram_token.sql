-- The renewed Instagram access token, encrypted by lib/instagram.js. One row.
-- seed is a fingerprint of INSTAGRAM_ACCESS_TOKEN, so pasting a new token into
-- the environment replaces whatever is stored here.
CREATE TABLE IF NOT EXISTS instagram_token (
  id SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  seed VARCHAR(64) NOT NULL,
  token TEXT NOT NULL,
  renewed_at TIMESTAMPTZ NOT NULL
);
-- Supabase publishes tables without this to anyone holding the public key.
ALTER TABLE instagram_token ENABLE ROW LEVEL SECURITY;
