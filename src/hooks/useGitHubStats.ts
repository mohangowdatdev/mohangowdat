import { useState, useEffect } from 'react';

const CACHE_KEY = 'github_stats_cache';
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

export interface GitHubRepo {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage: { name: string; color: string } | null;
  updatedAt: string;
}

export interface GitHubContributions {
  total: number;
  weeks: Array<{
    contributionDays: Array<{
      contributionCount: number;
      date: string;
      weekday: number;
    }>;
  }>;
  commits: number;
  prs: number;
}

export interface GitHubStats {
  contributions: GitHubContributions;
  pinnedRepos: GitHubRepo[];
  totalRepos: number;
}

export function useGitHubStats() {
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStats() {
      // Check cache
      try {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, ts } = JSON.parse(cached);
          if (Date.now() - ts < CACHE_TTL && data) {
            if (!cancelled) {
              setStats(data);
              setLoading(false);
              setLastUpdated(new Date(ts));
            }
            return;
          }
        }
      } catch { /* ignore */ }

      try {
        const res = await fetch('/api/github-stats');
        if (!res.ok) throw new Error(`github-stats API responded ${res.status}`);
        const data: GitHubStats = await res.json();

        if (!cancelled && data) {
          setStats(data);
          setLoading(false);
          setLastUpdated(new Date());
          try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({ data, ts: Date.now() }));
          } catch { /* quota */ }
        }
      } catch (err) {
        console.error('Failed to fetch GitHub stats:', err);
        if (!cancelled) setLoading(false);
      }
    }

    fetchStats();
    return () => { cancelled = true; };
  }, []);

  return { stats, loading, lastUpdated };
}
