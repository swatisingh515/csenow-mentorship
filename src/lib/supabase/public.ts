import { createClient } from "@supabase/supabase-js";

// Anon (read-only) client. Safe to use anywhere — RLS allows SELECT only.
// Used by public pages to read posts/programs/pdfs.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function publicClient() {
  if (!url || !anon) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY. See .env.example.",
    );
  }
  return createClient(url, anon, { auth: { persistSession: false } });
}

export const SUPABASE_URL = url;
