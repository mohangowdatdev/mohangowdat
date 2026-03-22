CREATE OR REPLACE FUNCTION public.increment_page_views(page_path TEXT)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count BIGINT;
BEGIN
  INSERT INTO public.page_views (page, view_count)
  VALUES (page_path, 1)
  ON CONFLICT (page)
  DO UPDATE SET view_count = page_views.view_count + 1, updated_at = now()
  RETURNING view_count INTO new_count;
  
  RETURN new_count;
END;
$$;