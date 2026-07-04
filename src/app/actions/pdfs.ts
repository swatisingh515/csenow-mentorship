"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { serviceClient, BROCHURES_BUCKET } from "@/lib/supabase/server";

export type SaveResult = { ok: boolean; error?: string };

export async function uploadPdf(
  _prev: SaveResult | null,
  formData: FormData,
): Promise<SaveResult> {
  await requireAdmin();

  const file = formData.get("file") as File | null;
  const displayName = String(formData.get("name") || "").trim();
  const programId = String(formData.get("program_id") || "").trim();

  if (!file || file.size === 0) return { ok: false, error: "Choose a PDF file." };
  if (!file.name.toLowerCase().endsWith(".pdf"))
    return { ok: false, error: "Please upload a PDF file." };
  if (file.size > 10 * 1024 * 1024)
    return { ok: false, error: "File too large. Max 10MB." };

  const name = displayName || file.name.replace(/\.pdf$/i, "");
  // Deterministic-ish unique path without Date.now()/random (allowed on server,
  // but crypto.randomUUID keeps it clean).
  const path = `${crypto.randomUUID()}-${file.name.replace(/[^\w.\-]/g, "_")}`;

  try {
    const sb = serviceClient();
    const bytes = new Uint8Array(await file.arrayBuffer());
    const { error: upErr } = await sb.storage
      .from(BROCHURES_BUCKET)
      .upload(path, bytes, { contentType: "application/pdf", upsert: false });
    if (upErr) return { ok: false, error: upErr.message };

    const { data: row, error: insErr } = await sb
      .from("pdfs")
      .insert({
        name,
        file_name: file.name,
        size: file.size,
        storage_path: path,
        program_id: programId || null,
      })
      .select("id")
      .single();
    if (insErr) return { ok: false, error: insErr.message };

    if (programId && row) {
      await sb.from("programs").update({ pdf_id: row.id }).eq("id", programId);
    }

    revalidatePath("/courses");
    revalidatePath("/admin/pdfs");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Upload failed." };
  }
}

export async function deletePdf(id: string): Promise<SaveResult> {
  await requireAdmin();
  try {
    const sb = serviceClient();
    const { data: pdf } = await sb
      .from("pdfs")
      .select("storage_path")
      .eq("id", id)
      .single();
    if (pdf?.storage_path) {
      await sb.storage.from(BROCHURES_BUCKET).remove([pdf.storage_path]);
    }
    // Unlink from any program, then delete the row.
    await sb.from("programs").update({ pdf_id: null }).eq("pdf_id", id);
    const { error } = await sb.from("pdfs").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePath("/courses");
    revalidatePath("/admin/pdfs");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to delete." };
  }
}
