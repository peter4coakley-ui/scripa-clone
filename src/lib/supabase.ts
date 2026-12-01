import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Read the Cloud env vars that the Cloud scaffold actually generates.
// Vite exposes them to the browser bundle via import.meta.env; process.env
// is the SSR fallback. Keep this aligned with the names in .env.
const env =
  (import.meta.env as unknown as Record<string, string | undefined>) ?? {};

const url =
  env.VITE_SUPABASE_URL ||
  (typeof process !== "undefined" ? process.env?.SUPABASE_URL : undefined);
const anonKey =
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  (typeof process !== "undefined"
    ? process.env?.SUPABASE_PUBLISHABLE_KEY
    : undefined);

let client: SupabaseClient | null = null;

/** One Cloud client for the whole app. Returns null when env vars are absent. */
export function getSupabase(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  if (!client) {
    client = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}

export const isSupabaseConfigured = Boolean(url && anonKey);
