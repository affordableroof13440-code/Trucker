import { error, json, readJson } from "../lib/http";
import { estimateTripProfit, type TripCostInput } from "../services/profit";
export async function profit(request: Request) {
  const input = await readJson<TripCostInput>(request);
  if (!input) return error("Send a valid JSON request body.");
  try { return json(estimateTripProfit(input)); }
  catch (e) { return error(e instanceof Error ? e.message : "Invalid trip input."); }
}
