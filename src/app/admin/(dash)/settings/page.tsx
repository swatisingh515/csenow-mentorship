import { ExportButton } from "@/components/admin/ExportButton";

export const dynamic = "force-dynamic";

export default function SettingsPage() {
  return (
    <>
      <h2 className="hd" style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Settings</h2>

      <div className="a-card" style={{ maxWidth: 560 }}>
        <div className="a-card-t">🔐 Admin Password</div>
        <div className="alert alert-info">
          The admin password is now managed securely as a server environment
          variable (<strong>ADMIN_PASSWORD</strong>), not stored in the browser.
        </div>
        <p style={{ fontSize: ".82rem", color: "var(--ink2)", lineHeight: 1.7 }}>
          To change it: update <strong>ADMIN_PASSWORD</strong> in your Vercel
          Project Settings → Environment Variables, then redeploy. Rotating{" "}
          <strong>AUTH_SECRET</strong> will additionally sign every mentor out.
        </p>
      </div>

      <div className="a-card" style={{ marginTop: "1.4rem", maxWidth: 560 }}>
        <div className="a-card-t">💾 Data Backup</div>
        <p style={{ fontSize: ".82rem", color: "var(--ink3)", marginBottom: "1rem" }}>
          All content is stored in your Supabase Postgres database. Supabase keeps
          automatic backups, but you can export a JSON snapshot of all posts and
          programs any time.
        </p>
        <ExportButton />
      </div>
    </>
  );
}
