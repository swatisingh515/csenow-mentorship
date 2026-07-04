"use server";

import { serviceClient } from "@/lib/supabase/server";

export type EnquiryResult = { ok: boolean; error?: string };

export async function submitEnquiry(
  _prev: EnquiryResult | null,
  formData: FormData,
): Promise<EnquiryResult> {
  const first_name = String(formData.get("first_name") || "").trim();
  const last_name = String(formData.get("last_name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const stage = String(formData.get("stage") || "").trim();
  const message = String(formData.get("message") || "").trim();

  if (!first_name && !email && !phone) {
    return { ok: false, error: "Please add your name and a way to reach you." };
  }

  try {
    const sb = serviceClient();
    const { error } = await sb
      .from("enquiries")
      .insert({ first_name, last_name, email, phone, stage, message });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to send." };
  }
}
