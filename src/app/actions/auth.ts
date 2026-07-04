"use server";

import { redirect } from "next/navigation";
import { checkPassword, setAdminCookie, clearAdminCookie } from "@/lib/auth";

export type LoginResult = { error?: string };

export async function login(
  _prev: LoginResult | null,
  formData: FormData,
): Promise<LoginResult> {
  const user = String(formData.get("user") || "").trim();
  const pass = String(formData.get("pass") || "");

  if (user !== "admin" || !checkPassword(pass)) {
    return { error: "❌ Wrong username or password." };
  }
  await setAdminCookie();
  redirect("/admin");
}

export async function logout(): Promise<void> {
  await clearAdminCookie();
  redirect("/admin");
}
