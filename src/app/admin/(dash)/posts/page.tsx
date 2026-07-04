import Link from "next/link";
import { adminPosts } from "@/lib/admin";
import { typeMeta } from "@/lib/constants";
import { dayMonth } from "@/lib/format";
import { DeletePostButton } from "@/components/admin/DeletePostButton";

export const dynamic = "force-dynamic";

export default async function AllPostsPage() {
  const posts = await adminPosts();

  return (
    <>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", marginBottom: "1.5rem" }}>
        <h2 className="hd" style={{ fontSize: "1.4rem", marginBottom: 0 }}>All Posts</h2>
        <Link className="btn btn-b" href="/admin/post">+ New Post</Link>
      </div>

      {posts.length === 0 ? (
        <p style={{ color: "var(--ink3)", fontSize: ".83rem", padding: "1rem 0" }}>No posts yet.</p>
      ) : (
        <div className="pla">
          {posts.map((p) => {
            const { day, mon } = dayMonth(p.post_date);
            const m = typeMeta(p.type);
            return (
              <div key={p.id} className="pla-item">
                <div className="pla-db"><div className="d">{day}</div><div className="m">{mon}</div></div>
                <div className="pla-body">
                  <div className="pla-title">{p.title}</div>
                  <div className="pla-meta">
                    <span className={`cap-type-chip ${m.cls}`}>{m.ic} {m.l}</span>
                    <span style={{ fontSize: ".7rem", color: "var(--ink3)" }}>By {p.author || "Team"} · {p.post_date}</span>
                  </div>
                </div>
                <DeletePostButton id={p.id} label="🗑️ Delete" />
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
