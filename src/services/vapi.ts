import type { Env } from "../types";

// Starts an outbound call only after an authenticated server workflow explicitly requests it.
export async function startBrokerCall(env: Env, phoneNumber: string, assistantOverrides?: Record<string, unknown>) {
  if (!env.VAPI_API_KEY || !env.VAPI_ASSISTANT_ID) throw new Error("Vapi is not configured.");
  if (!/^\+[1-9]\d{7,14}$/.test(phoneNumber)) throw new Error("Phone number must be in E.164 format.");
  const response = await fetch("https://api.vapi.ai/call", {
    method: "POST",
    headers: { authorization: `Bearer ${env.VAPI_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ assistantId: env.VAPI_ASSISTANT_ID, customer: { number: phoneNumber }, assistantOverrides })
  });
  if (!response.ok) throw new Error(`Vapi request failed with status ${response.status}.`);
  return response.json();
}
