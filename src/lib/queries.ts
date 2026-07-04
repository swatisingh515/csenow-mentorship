import { publicClient } from "./supabase/public";
import type { Post, Program, Pdf } from "./types";

// Public read helpers used by Server Components. These read via the anon
// client (RLS = SELECT only). Pages that call these set `force-dynamic`
// so newly published content shows up immediately.

export async function getPosts(): Promise<Post[]> {
  const sb = publicClient();
  const { data, error } = await sb
    .from("posts")
    .select("*")
    .eq("published", true)
    .order("post_date", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function getPrograms(): Promise<Program[]> {
  const sb = publicClient();
  const { data, error } = await sb
    .from("programs")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Program[];
}

export async function getPdfs(): Promise<Pdf[]> {
  const sb = publicClient();
  const { data, error } = await sb
    .from("pdfs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Pdf[];
}

/** Public URL for a brochure stored in the `brochures` bucket. */
export function pdfPublicUrl(storagePath: string): string {
  const sb = publicClient();
  return sb.storage.from("brochures").getPublicUrl(storagePath).data.publicUrl;
}
