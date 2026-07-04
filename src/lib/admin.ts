import "server-only";
import { serviceClient } from "./supabase/server";
import type { Post, Program, Pdf } from "./types";

// Admin-side reads use the service client (sees everything, incl. unpublished).
// Only ever called from cookie-gated admin server components.

export async function adminPosts(): Promise<Post[]> {
  const sb = serviceClient();
  const { data, error } = await sb
    .from("posts")
    .select("*")
    .order("post_date", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Post[];
}

export async function adminPrograms(): Promise<Program[]> {
  const sb = serviceClient();
  const { data, error } = await sb
    .from("programs")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as Program[];
}

export async function adminPdfs(): Promise<Pdf[]> {
  const sb = serviceClient();
  const { data, error } = await sb
    .from("pdfs")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Pdf[];
}
