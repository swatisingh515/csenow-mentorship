import { adminPosts, adminPrograms, adminPdfs } from "@/lib/admin";
import { typeMeta } from "@/lib/constants";
import { dayMonth, today } from "@/lib/format";
import { DeletePostButton } from "@/components/admin/DeletePostButton";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [posts, programs, pdfs] = await Promise.all([
    adminPosts(),
    adminPrograms(),
    adminPdfs(),
  ]);
  const t = today();
  const recent = posts.slice(0, 5);

  return (
    <>
      <h2 className="hd" style={{ fontSize: "1.4rem", marginBottom: "1.5rem" }}>Welcome back 👋</h2>

      <div className="dash-st">
        <div className="dst"><div className="dst-n">{posts.length}</div><div className="dst-l">Total Posts</div></div>
        <div className="dst"><div className="dst-n">{posts.filter((p) => p.post_date === t).length}</div><div className="dst-l">Posted Today</div></div>
        <div className="dst"><div className="dst-n">{programs.length}</div><div className="dst-l">Programs</div></div>
        <div className="dst"><div className="dst-n">{pdfs.length}</div><div className="dst-l">PDFs Uploaded</div></div>
      </div>

      <div className="a-card">
        <div className="a-card-t">📰 Recent Posts</div>
        {recent.length === 0 ? (
          <p style={{ fontSize: ".82rem", color: "var(--ink3)" }}>No posts yet. Go to &quot;Post Content&quot; to add your first post.</p>
        ) : (
          <div className="pla">
            {recent.map((p) => {
              const { day, mon } = dayMonth(p.post_date);
              const m = typeMeta(p.type);
              return (
                <div key={p.id} className="pla-item">
                  <div className="pla-db"><div className="d">{day}</div><div className="m">{mon}</div></div>
                  <div className="pla-body">
                    <div className="pla-title">{p.title}</div>
                    <div className="pla-meta">
                      <span className={`cap-type-chip ${m.cls}`}>{m.ic} {m.l}</span>
                      <span style={{ fontSize: ".7rem", color: "var(--ink3)" }}>By {p.author || "Team"}</span>
                    </div>
                  </div>
                  <DeletePostButton id={p.id} />
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="a-card" style={{ background: "var(--b50)", borderColor: "var(--b200)" }}>
        <div className="a-card-t">💡 How to Post Content</div>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: ".5rem" }}>
          <li style={{ fontSize: ".82rem", color: "var(--ink2)" }}>✅ Go to <strong>&quot;Post Content&quot;</strong> to add today&apos;s current affairs or PYQ</li>
          <li style={{ fontSize: ".82rem", color: "var(--ink2)" }}>✅ Select post type: Daily CA, PYQ, MCQ, Editorial, Answer Writing, or Essay</li>
          <li style={{ fontSize: ".82rem", color: "var(--ink2)" }}>✅ Add text blocks (paragraph, heading, bullets, highlight) — no code ever needed</li>
          <li style={{ fontSize: ".82rem", color: "var(--ink2)" }}>✅ For PYQ/MCQ — enter question, 4 options, pick the correct answer, add explanation</li>
          <li style={{ fontSize: ".82rem", color: "var(--ink2)" }}>✅ Click <strong>&quot;Publish Now&quot;</strong> — post appears live on the website immediately</li>
        </ul>
      </div>
    </>
  );
}
