import Link from "next/link";
import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";
import { logout } from "@/app/actions/auth";
import { AdminTabs } from "@/components/admin/AdminTabs";

export const dynamic = "force-dynamic";

export default async function AdminDashLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAuthed())) redirect("/admin/login");

  return (
    <div className="admin-shell">
      <div className="admin-hdr">
        <div style={{ display: "flex", alignItems: "center", gap: ".52rem", fontFamily: "var(--font-fraunces),'Fraunces',serif", fontSize: "1.2rem", fontWeight: 800, color: "#fff" }}>
          <span className="logo-box">CSE</span>CSENow Admin
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
          <span style={{ color: "rgba(255,255,255,.5)", fontSize: ".74rem" }}>Logged in as Mentor</span>
          <Link className="btn btn-sm btn-ghost" href="/">← View Site</Link>
          <form action={logout}>
            <button className="btn btn-sm btn-red" type="submit">Logout</button>
          </form>
        </div>
      </div>
      <AdminTabs />
      <div className="admin-body">{children}</div>
    </div>
  );
}
