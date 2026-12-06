/**
 * API Worker for mohangowdat.com.
 *
 * Static assets are served directly from ./dist; only /api/* reaches this Worker
 * (see assets.run_worker_first in wrangler.jsonc). Same origin as the site, so no CORS.
 *
 *   POST /api/subscribe  {email, source?, company_url?}  -> add to the newsletter list (D1)
 *
 * Accepts JSON (fetch from the page) or a normal form post (no JavaScript), in which case
 * it redirects back to the page with ?subscribed=1 or ?subscribe_error=1.
 */

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,24}$/;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

type Input = { email: string; source: string; trap: string; isForm: boolean };

async function readInput(request: Request): Promise<Input | null> {
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      const b = (await request.json()) as Record<string, unknown>;
      return { email: String(b.email ?? ""), source: String(b.source ?? ""), trap: String(b.company_url ?? ""), isForm: false };
    }
    if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      const f = await request.formData();
      return { email: String(f.get("email") ?? ""), source: String(f.get("source") ?? ""), trap: String(f.get("company_url") ?? ""), isForm: true };
    }
  } catch {
    return null;
  }
  return null;
}

function back(request: Request, ok: boolean): Response {
  const ref = request.headers.get("referer");
  const self = new URL(request.url);
  let to = new URL("/", self);
  if (ref) {
    const r = new URL(ref);
    if (r.origin === self.origin) to = r;
  }
  to.searchParams.set(ok ? "subscribed" : "subscribe_error", "1");
  to.hash = "";
  return Response.redirect(to.toString(), 303);
}

async function subscribe(request: Request, env: Env): Promise<Response> {
  const input = await readInput(request);
  if (!input) return json({ error: "Send JSON or a form with an email field." }, 400);

  // Honeypot: bots fill every field. Pretend it worked.
  if (input.trap.trim()) return input.isForm ? back(request, true) : json({ ok: true });

  const email = input.email.trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 320) {
    return input.isForm ? back(request, false) : json({ error: "That email address doesn’t look right." }, 400);
  }
  const source = input.source.replace(/[^\w:\-/]/g, "").slice(0, 80) || "site";

  try {
    const existing = await env.DB.prepare("SELECT status FROM subscribers WHERE email = ?").bind(email).first<{ status: string }>();
    await env.DB.prepare(
      `INSERT INTO subscribers (email, source) VALUES (?, ?)
       ON CONFLICT(email) DO UPDATE SET status = 'subscribed', updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`,
    )
      .bind(email, source)
      .run();
    const already = existing?.status === "subscribed";
    return input.isForm ? back(request, true) : json({ ok: true, already });
  } catch (err) {
    console.error("subscribe failed", err);
    return input.isForm ? back(request, false) : json({ error: "Could not save that right now." }, 500);
  }
}

export default {
  async fetch(request, env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/subscribe") {
      if (request.method !== "POST") return json({ error: "Method not allowed" }, 405);
      return subscribe(request, env);
    }

    return json({ error: "Not found" }, 404);
  },
} satisfies ExportedHandler<Env>;
