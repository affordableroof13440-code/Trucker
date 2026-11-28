import type { Env } from "../types";

// Server-side only. This helper returns advisory text; it cannot accept or book loads.
export async function getNegotiationAdvice(env: Env, prompt: string): Promise<string> {
  if (!env.GROQ_API_KEY) throw new Error("GROQ_API_KEY is not configured.");
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${env.GROQ_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: "llama-3.3-70b-versatile",
      temperature: 0.2,
      messages: [
        { role: "system", content: "You are a freight rate analysis assistant. Provide negotiation suggestions only. Never claim to book, accept, sign, or commit to a load. A human driver must approve any binding action." },
        { role: "user", content: prompt }
      ]
    })
  });
  if (!response.ok) throw new Error(`Groq request failed with status ${response.status}.`);
  const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
  return data.choices?.[0]?.message?.content ?? "No recommendation was returned.";
}
