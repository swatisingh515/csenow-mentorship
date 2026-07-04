"use server";

import { requireAdmin } from "@/lib/auth";
import { adminPosts, adminPrograms } from "@/lib/admin";

// Returns a JSON backup of all posts + programs. The client turns it into a
// downloadable file. (Replaces the original localStorage `exportData`.)
export async function exportBackup(): Promise<string> {
  await requireAdmin();
  const [posts, programs] = await Promise.all([adminPosts(), adminPrograms()]);
  return JSON.stringify({ posts, programs, at: new Date().toISOString() }, null, 2);
}
