-- Page view counters, one row per page path.
CREATE TABLE IF NOT EXISTS page_views (
  page TEXT PRIMARY KEY,
  view_count INTEGER NOT NULL,
  updated_at TEXT
);
