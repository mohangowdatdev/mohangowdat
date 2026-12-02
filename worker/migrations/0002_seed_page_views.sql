-- Seed counts exported from Supabase (migration/page_views_export.json).
-- ON CONFLICT keeps the higher count, so re-running never lowers a counter.
INSERT INTO page_views (page, view_count, updated_at) VALUES
  ('/', 1614, datetime('now'))
ON CONFLICT (page) DO UPDATE SET
  view_count = max(page_views.view_count, excluded.view_count),
  updated_at = excluded.updated_at;
