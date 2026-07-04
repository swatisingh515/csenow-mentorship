"use client";

import { useTransition } from "react";
import { exportBackup } from "@/app/actions/settings";
import { toast } from "@/components/site/Toaster";

export function ExportButton() {
  const [pending, start] = useTransition();
  return (
    <button
      className="btn btn-green"
      disabled={pending}
      onClick={() =>
        start(async () => {
          try {
            const json = await exportBackup();
            const blob = new Blob([json], { type: "application/json" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download =
              "csenow-backup-" + new Date().toISOString().split("T")[0] + ".json";
            a.click();
            URL.revokeObjectURL(a.href);
            toast("Backup exported!", "📥");
          } catch {
            toast("Export failed.", "❌");
          }
        })
      }
    >
      {pending ? "Exporting…" : "📥 Export Backup"}
    </button>
  );
}
