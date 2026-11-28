export interface Env {
  DB: D1Database;
  DOCUMENTS: R2Bucket;
  ASSETS: Fetcher;
  GROQ_API_KEY?: string;
  VAPI_API_KEY?: string;
  VAPI_ASSISTANT_ID?: string;
  APP_SESSION_SECRET?: string;
  INTERNAL_API_KEY?: string;
}

export interface ApiError {
  error: string;
}
