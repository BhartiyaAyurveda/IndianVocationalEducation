import { createClient } from "@supabase/supabase-js";

/**
 * Server-side Supabase client with the secret key. It bypasses RLS, so import it only from
 * route handlers and server code — never from a "use client" file.
 */
export const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_Secret_key!, {
  auth: { autoRefreshToken: false, persistSession: false },
});
