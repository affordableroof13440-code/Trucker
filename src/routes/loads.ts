import type { Env } from "../types";
import { error, json } from "../lib/http";
export async function listLoads(_request: Request, env: Env) {
  try {
    const result = await env.DB.prepare("SELECT id, origin, destination, equipment_type, distance_miles, rate_cents, pickup_at, delivery_at, status FROM loads WHERE status = 'available' ORDER BY created_at DESC LIMIT 100").all();
    return json({ loads: result.results });
  } catch {
    return error("D1 is not initialized. Apply src/db/schema.sql and configure the DB binding.", 503);
  }
}
