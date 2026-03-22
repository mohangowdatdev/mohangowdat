import { useState, useEffect } from 'react';

/* ═══════════════════════════════════════════════════
   Hacker News API — fetches top stories filtered
   by data/infra keywords. Caches for 1 hour.
   ═══════════════════════════════════════════════════ */

const HN_TOP = 'https://hacker-news.firebaseio.com/v0/topstories.json';
const HN_ITEM = (id: number) => `https://hacker-news.firebaseio.com/v0/item/${id}.json`;

const KEYWORDS = [
  'databricks', 'kafka', 'kubernetes', 'k8s', 'docker', 'container',
  'terraform', 'aws', 'azure', 'gcp', 'data engineer', 'etl', 'pipeline',
  'spark', 'flink', 'airflow', 'dbt', 'snowflake', 'delta lake', 'iceberg',
  'devops', 'ci/cd', 'helm', 'argo', 'lakehouse', 'streaming',
  'machine learning', 'llm', 'ai', 'openai', 'gpu', 'mlops',
  'postgres', 'redis', 'observability', 'prometheus', 'grafana',
];

const TAG_MAP: Record<string, string> = {
  databricks: 'Data Engineering', kafka: 'Streaming', kubernetes: 'DevOps',
  k8s: 'DevOps', docker: 'Containers', container: 'Containers',
  terraform: 'IaC', aws: 'Cloud', azure: 'Cloud', gcp: 'Cloud',
  spark: 'Data Engineering', flink: 'Streaming', airflow: 'Orchestration',
  dbt: 'Analytics', snowflake: 'Data Warehouse', 'delta lake': 'Lakehouse',
  iceberg: 'Lakehouse', devops: 'DevOps', helm: 'DevOps', argo: 'DevOps',
  lakehouse: 'Lakehouse', streaming: 'Streaming', etl: 'Data Engineering',
  pipeline: 'Data Engineering', 'machine learning': 'AI/ML', llm: 'AI/ML',
  ai: 'AI/ML', openai: 'AI/ML', gpu: 'AI/ML', mlops: 'AI/ML',
  postgres: 'Databases', redis: 'Databases', observability: 'Observability',
  prometheus: 'Observability', grafana: 'Observability',
  'ci/cd': 'DevOps', 'data engineer': 'Data Engineering',
};

const CACHE_KEY = 'hn_feed_cache';
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

export interface HNStory {
  id: number;
  title: string;
  url: string;
  source: string;
  tag: string;
  time: string;
  score: number;
}

function timeAgo(unix: number): string {
  const diff = Math.floor((Date.now() / 1000) - unix);
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

function extractDomain(url?: string): string {
  if (!url) return 'Hacker News';
  try {
    const host = new URL(url).hostname.replace('www.', '');
    return host.charAt(0).toUpperCase() + host.slice(1);
  } catch {
    return 'Hacker News';
  }
}

function matchTag(title: string): string | null {
  const lower = title.toLowerCase();
  for (const kw of KEYWORDS) {
    if (lower.includes(kw)) return TAG_MAP[kw] || 'Tech';
  }
  return null;
}

async function fetchHNStories(count: number = 10): Promise<HNStory[]> {
  // Check cache
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const { stories, ts } = JSON.parse(cached);
      if (Date.now() - ts < CACHE_TTL && stories.length > 0) {
        return stories;
      }
    }
  } catch { /* ignore */ }

  try {
    const res = await fetch(HN_TOP);
    const topIds: number[] = await res.json();

    // Fetch more than needed to filter
    const batchSize = Math.min(120, topIds.length);
    const items = await Promise.all(
      topIds.slice(0, batchSize).map(async (id) => {
        try {
          const r = await fetch(HN_ITEM(id));
          return await r.json();
        } catch {
          return null;
        }
      })
    );

    const matched: HNStory[] = [];
    for (const item of items) {
      if (!item || !item.title) continue;
      const tag = matchTag(item.title);
      if (!tag) continue;
      matched.push({
        id: item.id,
        title: item.title,
        url: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
        source: extractDomain(item.url),
        tag,
        time: timeAgo(item.time),
        score: item.score || 0,
      });
      if (matched.length >= count) break;
    }

    // Sort by score descending
    matched.sort((a, b) => b.score - a.score);

    // Cache
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ stories: matched, ts: Date.now() }));
    } catch { /* quota */ }

    return matched;
  } catch (err) {
    console.error('Failed to fetch HN stories:', err);
    return [];
  }
}

export function useHackerNews(count: number = 10) {
  const [stories, setStories] = useState<HNStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchHNStories(count).then((s) => {
      if (!cancelled) {
        setStories(s);
        setLoading(false);
        // Read cache timestamp
        try {
          const cached = localStorage.getItem(CACHE_KEY);
          if (cached) {
            const { ts } = JSON.parse(cached);
            setLastUpdated(new Date(ts));
          }
        } catch { /* ignore */ }
      }
    });
    return () => { cancelled = true; };
  }, [count]);

  return { stories, loading, lastUpdated };
}
