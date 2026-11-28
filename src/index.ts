import type { Env } from "./types";

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      return json({ ok: true, service: "trucker-ai-api", integrations: {
        groqConfigured: Boolean(env.GROQ_API_KEY),
        vapiConfigured: Boolean(env.VAPI_API_KEY && env.VAPI_ASSISTANT_ID)
      }});
    }

    if (url.pathname === "/api/loads" && request.method === "GET") {
      try {
        const result = await env.DB.prepare(
          "SELECT id, origin, destination, equipment_type, rate_cents, status, created_at FROM loads ORDER BY created_at DESC LIMIT 50"
        ).all();
        return json({ loads: result.results });
      } catch {
        return json({ error: "Database is not initialized. Apply src/db/schema.sql and configure the D1 binding." }, 503);
      }
    }

    if (url.pathname === "/api/approvals" && request.method === "POST") {
      return json({ error: "Approval workflow is not enabled until authenticated driver identity and approval storage are configured." }, 501);
    }

    if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    return env.ASSETS.fetch(request);
  }
};
