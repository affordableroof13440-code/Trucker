import type { Env } from "../types";
import { error, json } from "../lib/http";

export async function listRentals(_request: Request, env: Env) {
  try {
    const result = await env.DB.prepare(
      "SELECT id, provider_name, truck_type, daily_rate_cents, mileage_rate_cents, commercial_use_verified, insurance_verified, terms_notes FROM rentals ORDER BY provider_name LIMIT 100"
    ).all();
    return json({ rentals: result.results, disclaimer: "Confirm availability, commercial-use permission, insurance, mileage charges, deposits, and all rental terms directly with the provider." });
  } catch {
    return error("Rental inventory is not initialized. Apply src/db/schema.sql and configure the DB binding.", 503);
  }
}
