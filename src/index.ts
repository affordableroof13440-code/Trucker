import type { Env } from "./types";
import { json } from "./lib/http";
import { health } from "./routes/health";
import { listLoads } from "./routes/loads";
import { profit } from "./routes/profit";
import { negotiationAdvice } from "./routes/negotiation";
import { listRentals } from "./routes/rentals";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/health" && request.method === "GET") return health(request, env);
    if (url.pathname === "/api/loads" && request.method === "GET") return listLoads(request, env);
    if (url.pathname === "/api/rentals" && request.method === "GET") return listRentals(request, env);
    if (url.pathname === "/api/profit/estimate" && request.method === "POST") return profit(request);
    if (url.pathname === "/api/negotiation/advice" && request.method === "POST") return negotiationAdvice(request, env);
    if (url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    return env.ASSETS.fetch(request);
  }
};
