import "server-only";
import { createClient } from "@supabase/supabase-js";

// Service-role client — FULL access, bypasses RLS.
// NEVER import this into a Client Component. It is only used inside
// Server Actions / server code that has already verified the admin cookie.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export function serviceClient() {
  if (!url || !serviceKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY. See .env.example.",
    );
  }
  return createClient(url, serviceKey, { auth: { persistSession: false } });
}

export const BROCHURES_BUCKET = "brochures";
