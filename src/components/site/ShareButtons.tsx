"use client";

import { toast } from "./Toaster";

export function ShareButtons({ title }: { title: string }) {
  return (
    <div className="cap-share">
      <button
        onClick={() => {
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard.writeText(window.location.href).catch(() => {});
          }
          toast("Link copied!", "🔗");
        }}
      >
        🔗 Copy Link
      </button>
      <button
        onClick={() =>
          window.open(
            "https://t.me/share/url?text=" +
              encodeURIComponent(title + " — CSENow"),
            "_blank",
          )
        }
      >
        📣 Share
      </button>
    </div>
  );
}
