import { useState, useEffect } from 'react';

// A view is counted once per browser session per page, so refreshes don't inflate it.
const COUNTED_KEY = (page: string) => `page_view_counted:${page}`;

function alreadyCounted(page: string): boolean {
  try {
    return sessionStorage.getItem(COUNTED_KEY(page)) === '1';
  } catch {
    return false;
  }
}

function markCounted(page: string) {
  try {
    sessionStorage.setItem(COUNTED_KEY(page), '1');
  } catch { /* storage unavailable */ }
}

export function usePageViews(page: string = '/') {
  const [views, setViews] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function trackView() {
      try {
        const count = !alreadyCounted(page);
        const res = count
          ? await fetch('/api/views', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ page }),
            })
          : await fetch(`/api/views?page=${encodeURIComponent(page)}`);

        if (!res.ok) throw new Error(`views API responded ${res.status}`);
        const data: { views: number } = await res.json();
        if (count) markCounted(page);
        if (!cancelled) setViews(data.views);
      } catch (err) {
        console.error('Failed to track page view:', err);
      }
    }

    trackView();
    return () => { cancelled = true; };
  }, [page]);

  return { views };
}
