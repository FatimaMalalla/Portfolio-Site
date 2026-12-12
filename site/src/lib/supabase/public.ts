import { createClient } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";

/**
 * Anonymous client for public reads (published content only, enforced by
 * Row Level Security) and for the contact form. No cookies, so it is safe to
 * use inside "use cache" functions.
 */
export function createPublicClient() {
  return createClient(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
