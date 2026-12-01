import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const env = import.meta.env as unknown as Record<string, string | undefined>;

const url = env.VITE_PUBLIC_SUPABASE_URL;
const anonKey = env.VITE_PUBLIC_SUPABASE_ANON_KEY;

let client: SupabaseClient | null = null;

/** One Supabase client for the whole app. Returns null when env vars are absent. */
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
