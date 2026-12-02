/**
 * API Worker for mohangowdat.com.
 *
 * Static assets are served directly from ./dist; only /api/* reaches this Worker
 * (see assets.run_worker_first in wrangler.jsonc). Same origin as the site, so no CORS.
 *
 *   POST /api/views        {page}  -> increment and return the count
 *   GET  /api/views?page=/         -> read the count
 *   GET  /api/github-stats         -> GitHub contributions + pinned repos (cached 1h)
 */

const GITHUB_USERNAME = "mohangowdatdev";

const GITHUB_QUERY = `
query($username: String!) {
  user(login: $username) {
    contributionsCollection {
      totalCommitContributions
      totalPullRequestContributions
      totalIssueContributions
      totalRepositoryContributions
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
            weekday
          }
        }
      }
    }
    pinnedItems(first: 6, types: [REPOSITORY]) {
      nodes {
        ... on Repository {
          name
          description
          url
          stargazerCount
          forkCount
          primaryLanguage {
            name
            color
          }
          updatedAt
        }
      }
    }
    repositories(first: 10, orderBy: {field: UPDATED_AT, direction: DESC}, ownerAffiliations: OWNER, isFork: false) {
      totalCount
    }
  }
}
`;

const GITHUB_FRESH_TTL = 60 * 60; // serve from cache for 1 hour
const GITHUB_STALE_TTL = 7 * 24 * 60 * 60; // keep a fallback copy for 7 days

// Requests from crawlers, link previewers, monitors and scripts don't count as views.
const BOT_UA =
  /bot|crawl|spider|slurp|scrape|preview|headless|lighthouse|pagespeed|pingdom|uptime|monitor|curl|wget|python|httpclient|okhttp|axios|node-fetch|undici|go-http|java\/|libwww|facebookexternalhit|embedly|whatsapp|telegram|discord|slack/i;

class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
    readonly headers: Record<string, string> = {},
  ) {
    super(message);
  }
}

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

function validatePage(page: unknown): string {
  if (typeof page !== "string" || !page.startsWith("/") || page.length > 200) {
    throw new HttpError(400, 'page must be a string starting with "/" and at most 200 characters');
  }
  return page;
}

function isBot(request: Request): boolean {
  const ua = request.headers.get("User-Agent");
  return !ua || BOT_UA.test(ua);
}

async function readViews(env: Env, page: string): Promise<number> {
  const row = await env.DB.prepare("SELECT view_count FROM page_views WHERE page = ?1")
    .bind(page)
    .first<{ view_count: number }>();
  return row?.view_count ?? 0;
}

async function handleViews(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method === "GET") {
    const page = validatePage(url.searchParams.get("page") ?? undefined);
    return json({ page, views: await readViews(env, page) });
  }

  if (request.method === "POST") {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      throw new HttpError(400, "Request body must be JSON: {\"page\": \"/\"}");
    }
    const page = validatePage((body as { page?: unknown } | null)?.page);

    if (isBot(request)) {
      return json({ page, views: await readViews(env, page), counted: false });
    }

    const row = await env.DB.prepare(
      `INSERT INTO page_views (page, view_count, updated_at)
       VALUES (?1, 1, datetime('now'))
       ON CONFLICT (page) DO UPDATE SET
         view_count = page_views.view_count + 1,
         updated_at = excluded.updated_at
       RETURNING view_count`,
    )
      .bind(page)
      .first<{ view_count: number }>();

    return json({ page, views: row?.view_count ?? 0, counted: true });
  }

  throw new HttpError(405, "Method not allowed", { Allow: "GET, POST" });
}

type GitHubGraphQLResponse = {
  data?: {
    user: {
      contributionsCollection: {
        totalCommitContributions: number;
        totalPullRequestContributions: number;
        contributionCalendar: { totalContributions: number; weeks: unknown[] };
      };
      pinnedItems: { nodes: unknown[] };
      repositories: { totalCount: number };
    } | null;
  };
  errors?: unknown[];
};

async function fetchGitHubStats(pat: string): Promise<unknown> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${pat}`,
      "Content-Type": "application/json",
      "User-Agent": "mohangowdat.com", // GitHub rejects requests without a User-Agent
    },
    body: JSON.stringify({ query: GITHUB_QUERY, variables: { username: GITHUB_USERNAME } }),
  });

  if (!res.ok) throw new Error(`GitHub responded ${res.status}`);
  const data = (await res.json()) as GitHubGraphQLResponse;
  const user = data.data?.user;
  if (data.errors || !user) throw new Error(`GitHub GraphQL error: ${JSON.stringify(data.errors ?? "no user")}`);

  const calendar = user.contributionsCollection.contributionCalendar;
  return {
    contributions: {
      total: calendar.totalContributions,
      weeks: calendar.weeks,
      commits: user.contributionsCollection.totalCommitContributions,
      prs: user.contributionsCollection.totalPullRequestContributions,
    },
    pinnedRepos: user.pinnedItems.nodes,
    totalRepos: user.repositories.totalCount,
  };
}

async function handleGitHubStats(request: Request, env: Env, url: URL, ctx: ExecutionContext): Promise<Response> {
  if (request.method !== "GET") throw new HttpError(405, "Method not allowed", { Allow: "GET" });

  // Cache API keys must be URLs. One copy expires after an hour (fresh); a second,
  // longer-lived copy is the fallback when GitHub fails.
  const cache = caches.default;
  const freshKey = new Request(`${url.origin}/api/github-stats?__cache=fresh`);
  const staleKey = new Request(`${url.origin}/api/github-stats?__cache=stale`);

  const fresh = await cache.match(freshKey);
  if (fresh) return json(await fresh.json(), 200, { "X-Cache": "HIT" });

  try {
    if (!env.GITHUB_PAT) throw new Error("GITHUB_PAT not configured");
    const stats = await fetchGitHubStats(env.GITHUB_PAT);
    const body = JSON.stringify(stats);
    const store = (ttl: number) =>
      new Response(body, { headers: { "Content-Type": "application/json", "Cache-Control": `max-age=${ttl}` } });
    ctx.waitUntil(Promise.all([cache.put(freshKey, store(GITHUB_FRESH_TTL)), cache.put(staleKey, store(GITHUB_STALE_TTL))]));
    return json(stats, 200, { "X-Cache": "MISS" });
  } catch (err) {
    console.error("github-stats: fetch failed", err);
    const stale = await cache.match(staleKey);
    if (stale) return json(await stale.json(), 200, { "X-Cache": "STALE" });
    throw new HttpError(502, "GitHub stats are unavailable right now");
  }
}

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);

    // run_worker_first only sends /api/* here; anything else goes to the static assets.
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);

    try {
      switch (url.pathname) {
        case "/api/views":
          return await handleViews(request, env, url);
        case "/api/github-stats":
          return await handleGitHubStats(request, env, url, ctx);
        default:
          throw new HttpError(404, "Not found");
      }
    } catch (err) {
      if (err instanceof HttpError) return json({ error: err.message }, err.status, err.headers);
      console.error("api: unhandled error", err);
      return json({ error: "Internal error" }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
