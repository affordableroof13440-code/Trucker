import type { Env } from "../types";
import { json } from "../lib/http";
export function health(_request: Request, env: Env) {
  return json({ ok: true, service: "trucker-ai-api", configured: {
    groq: Boolean(env.GROQ_API_KEY),
    vapi: Boolean(env.VAPI_API_KEY && env.VAPI_ASSISTANT_ID)
  }});
}
