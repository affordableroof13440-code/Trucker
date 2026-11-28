# Trucker AI

Trucker AI is a freight operations workspace for owner-operators, fleets, and drivers who may need to rent a box truck.

## MVP scope
- Driver, truck, and load records
- Load-to-truck compatibility and profit estimates
- Broker negotiation workflow with driver approval required before any binding commitment
- Rental cost inputs for box-truck jobs
- Location/ETA update endpoint (foreground browser location in the first web MVP)
- Dark black/purple dashboard shell

## Safety and operating rules
- AI-generated rates and negotiation suggestions are advisory.
- A driver must explicitly approve every load acceptance, booking, contract, or other binding commitment.
- Never submit credentials, API keys, or secrets to the browser or commit them to Git.
- Use authorized load-board, rental, GPS, and telematics APIs only.
- Verify rental commercial-use permissions, insurance, mileage limits, and rental terms before dispatch.

## Stack
- Cloudflare Worker API and static dashboard
- Cloudflare D1 for structured application data
- Cloudflare R2 for documents
- Groq for language-model reasoning
- Vapi for voice-agent workflows

Integrations remain inactive until the corresponding credentials, provider configuration, and permissions are supplied.

## Local setup
1. Install Node.js and npm.
2. Run `npm install`.
3. Copy `.dev.vars.example` to `.dev.vars` and fill in local development values.
4. Create a D1 database and R2 bucket, then update the bindings in `wrangler.toml`.
5. Run `npm run dev`.
6. Deploy with `npm run deploy`.

## Cloudflare bindings
Configure a D1 binding named `DB` and an R2 bucket binding named `DOCUMENTS`. Apply `src/db/schema.sql` to the D1 database.

## Secrets
Set server-side secrets with Wrangler (never in frontend code):
- `GROQ_API_KEY`
- `VAPI_API_KEY`
- `VAPI_ASSISTANT_ID`
- `APP_SESSION_SECRET`

See `.dev.vars.example` for local placeholders.

## Current limitations
This is an initial MVP scaffold, not a live freight marketplace. It does not yet connect to load boards, rental inventory, payment providers, background GPS, or telematics. Do not rely on demo/sample data for dispatch or pricing decisions.
