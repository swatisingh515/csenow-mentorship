"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin/dashboard", label: "📊 Dashboard" },
  { href: "/admin/post", label: "✍️ Post Content" },
  { href: "/admin/posts", label: "📋 All Posts" },
  { href: "/admin/programs", label: "🎓 Programs" },
  { href: "/admin/pdfs", label: "📄 Upload PDFs" },
  { href: "/admin/settings", label: "⚙️ Settings" },
];

export function AdminTabs() {
  const pathname = usePathname();
  return (
    <div className="admin-tabs-bar">
      {TABS.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className={`atb${pathname === t.href ? " active" : ""}`}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}
