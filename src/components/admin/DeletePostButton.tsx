"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { deletePost } from "@/app/actions/posts";
import { toast } from "@/components/site/Toaster";

export function DeletePostButton({
  id,
  label = "🗑️",
}: {
  id: string;
  label?: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      className="btn btn-xs btn-red"
      disabled={pending}
      onClick={() => {
        if (!confirm("Delete this post permanently?")) return;
        start(async () => {
          const res = await deletePost(id);
          if (res.ok) {
            toast("Post deleted.", "🗑️");
            router.refresh();
          } else {
            toast(res.error || "Failed to delete.", "❌");
          }
        });
      }}
    >
      {label}
    </button>
  );
}
