import type { Env } from "../types";
import { error, json, readJson } from "../lib/http";
import { getNegotiationAdvice } from "../services/groq";

interface AdviceInput {
  origin: string;
  destination: string;
  equipmentType: string;
  offeredRate: number;
  targetRate: number;
  minimumRate: number;
  miles?: number;
}

export async function negotiationAdvice(request: Request, env: Env) {
  if (!env.INTERNAL_API_KEY || request.headers.get("authorization") !== `Bearer ${env.INTERNAL_API_KEY}`) return error("Unauthorized.", 401);
  const input = await readJson<AdviceInput>(request);
  if (!input) return error("Send a valid JSON request body.");
  const strings = [input.origin, input.destination, input.equipmentType];
  if (strings.some(v => typeof v !== "string" || !v.trim() || v.length > 160)) return error("Origin, destination, and equipment type are required.");
  const numbers = [input.offeredRate, input.targetRate, input.minimumRate];
  if (numbers.some(v => typeof v !== "number" || !Number.isFinite(v) || v < 0)) return error("Rates must be valid non-negative numbers.");
  if (input.minimumRate > input.targetRate) return error("Minimum rate cannot exceed target rate.");
  if (input.miles !== undefined && (!Number.isFinite(input.miles) || input.miles < 0)) return error("Miles must be a non-negative number.");
  const prompt = [
    "Prepare a concise broker negotiation strategy. This is advisory only; do not contact the broker, accept the load, book it, sign anything, or make a commitment.",
    `Route: ${input.origin.trim()} to ${input.destination.trim()}`,
    `Equipment: ${input.equipmentType.trim()}`,
    `Offered rate: $${input.offeredRate.toFixed(2)}`,
    `Driver target: $${input.targetRate.toFixed(2)}`,
    `Driver hard floor: $${input.minimumRate.toFixed(2)}`,
    input.miles === undefined ? "" : `Miles: ${input.miles}`,
    "Never recommend accepting below the driver's hard floor. State that the driver alone decides whether to approve."
  ].filter(Boolean).join("\n");
  try {
    const advice = await getNegotiationAdvice(env, prompt);
    return json({ advice, status: "advisory_only", approvalRequired: true, note: "No call or booking was made. Driver approval is required for any commitment." });
  } catch (e) {
    return error(e instanceof Error ? e.message : "Negotiation advice is temporarily unavailable.", 502);
  }
}
