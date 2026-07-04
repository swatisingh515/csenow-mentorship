import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminIndex() {
  redirect((await isAuthed()) ? "/admin/dashboard" : "/admin/login");
}
