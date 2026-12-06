-- Newsletter subscribers. page_views (0001/0002) is kept for history; the new site no longer reads it.
CREATE TABLE IF NOT EXISTS subscribers (
  email       TEXT PRIMARY KEY,
  source      TEXT,
  created_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  status      TEXT NOT NULL DEFAULT 'subscribed'
);
