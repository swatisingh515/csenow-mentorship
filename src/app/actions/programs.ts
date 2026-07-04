"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { serviceClient } from "@/lib/supabase/server";
import type { ProgramCat } from "@/lib/types";

export type SaveResult = { ok: boolean; error?: string };

export interface ProgramInput {
  id?: string;
  name: string;
  dur: string;
  price: number;
  orig_price: number | null;
  tagline: string;
  cat: ProgramCat;
  badge: string;
  feats: string[];
}

export async function saveProgram(input: ProgramInput): Promise<SaveResult> {
  await requireAdmin();
  const name = (input.name || "").trim();
  if (!name || !input.price) {
    return { ok: false, error: "Name and price required." };
  }
  const row = {
    name,
    dur: input.dur || "",
    price: input.price,
    orig_price: input.orig_price || null,
    tagline: input.tagline || "",
    cat: input.cat,
    badge: input.badge || "",
    feats: input.feats || [],
  };
  try {
    const sb = serviceClient();
    const { error } = input.id
      ? await sb.from("programs").update(row).eq("id", input.id)
      : await sb.from("programs").insert(row);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/courses");
    revalidatePath("/admin/programs");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to save." };
  }
}

export async function deleteProgram(id: string): Promise<SaveResult> {
  await requireAdmin();
  try {
    const sb = serviceClient();
    const { error } = await sb.from("programs").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/courses");
    revalidatePath("/admin/programs");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to delete." };
  }
}
