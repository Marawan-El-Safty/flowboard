import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client — optional. When the env vars are present, the board can
 * sync to a real Postgres database (see `supabase/schema.sql`). Without them,
 * Flowboard runs entirely on localStorage so the demo works with zero setup.
 */
export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

export function getSupabaseClient() {
  if (!isSupabaseConfigured()) return null;
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
