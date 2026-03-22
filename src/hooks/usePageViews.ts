import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export function usePageViews(page: string = '/') {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function trackView() {
      try {
        const { data, error } = await supabase.functions.invoke('page-views', {
          body: { page },
        });

        if (!cancelled && data) {
          setViews(data.views);
        }
      } catch (err) {
        console.error('Failed to track page view:', err);
        // Fallback: read directly
        try {
          const { data } = await supabase
            .from('page_views')
            .select('view_count')
            .eq('page', page)
            .single();
          if (!cancelled && data) setViews(data.view_count);
        } catch { /* ignore */ }
      }
    }

    trackView();
    return () => { cancelled = true; };
  }, [page]);

  return { views };
}
