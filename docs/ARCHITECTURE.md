# Trucker AI architecture

- `public/`: browser dashboard; no provider secrets belong here.
- `src/routes/`: HTTP endpoints and request validation.
- `src/services/`: reusable freight matching, profit, Groq, and Vapi logic.
- `src/db/schema.sql`: D1 schema.
- Cloudflare D1: drivers, trucks, loads, negotiations, approvals, rental listings, and location updates.
- Cloudflare R2: private document objects such as rate confirmations and rental paperwork.

## Non-negotiable approval boundary
AI can analyze rates and suggest counteroffers. A driver must approve before any binding load acceptance, booking, contract signature, or dispatch commitment. The first scaffold intentionally does not expose an unauthenticated booking endpoint.

## Location privacy
Collect location only with clear driver consent. The web MVP should be treated as foreground-only; background tracking requires a suitable native app or authorized telematics integration.

## External providers
Connect load boards, rental partners, and telematics through approved APIs and contracts. Do not scrape services or assume a provider integration is active just because credentials exist.
