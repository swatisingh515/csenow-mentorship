"use client";

import { useMemo, useState } from "react";
import type { Post } from "@/lib/types";
import { CA_TABS, typeMeta, LINKS } from "@/lib/constants";
import { dayMonth } from "@/lib/format";
import { PostCard } from "./PostCard";

const SIDEBAR_ORDER = ["all", "ca", "pyq", "mcq", "editorial", "answer", "essay"];

export function CurrentAffairsView({
  posts,
  initialTab,
}: {
  posts: Post[];
  initialTab: string;
}) {
  const [tab, setTab] = useState(initialTab);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: posts.length };
    posts.forEach((p) => {
      c[p.type] = (c[p.type] || 0) + 1;
    });
    return c;
  }, [posts]);

  const filtered = tab === "all" ? posts : posts.filter((p) => p.type === tab);
  const recent = posts.slice(0, 5);

  const selectTab = (t: string) => {
    setTab(t);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", t);
      window.history.replaceState(null, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="ca-subtabs">
        {CA_TABS.map((t) => (
          <button
            key={t.tab}
            className={`ca-subtab${tab === t.tab ? " active" : ""}`}
            onClick={() => selectTab(t.tab)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="ca-layout">
        <div>
          <div className="ca-posts">
            {filtered.length === 0 ? (
              <div className="empty-st">
                <div className="ei">{tab === "pyq" ? "📋" : "📭"}</div>
                <h3>No {tab === "all" ? "posts" : typeMeta(tab).l} yet</h3>
                <p>
                  {tab === "all"
                    ? "Mentors post daily content here. Check back soon!"
                    : 'No posts in this section yet. Try "All" to see everything.'}
                </p>
              </div>
            ) : (
              filtered.map((p) => <PostCard key={p.id} post={p} />)
            )}
          </div>
        </div>

        <div className="ca-sidebar">
          <div className="sb-box">
            <h3>🔍 Filter by Type</h3>
            <div>
              {SIDEBAR_ORDER.filter((t) => t === "all" || counts[t]).map((t) => {
                const m = t === "all" ? { l: "All Posts", ic: "📚" } : typeMeta(t);
                return (
                  <button
                    key={t}
                    className={`sbf${tab === t ? " active" : ""}`}
                    onClick={() => selectTab(t)}
                  >
                    <span>{m.ic} {m.l}</span>
                    <span className="cnt">{counts[t] || 0}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="sb-box">
            <h3>📅 Recent Posts</h3>
            <div className="prev-list">
              {recent.length === 0 ? (
                <p style={{ fontSize: ".76rem", color: "var(--ink3)" }}>No posts yet.</p>
              ) : (
                recent.map((p) => {
                  const { day, mon } = dayMonth(p.post_date);
                  const m = typeMeta(p.type);
                  return (
                    <div key={p.id} className="prev-item" onClick={() => selectTab(p.type)}>
                      <div className="prev-db"><span className="day">{day}</span><span className="mon">{mon}</span></div>
                      <div>
                        <div className="prev-ttl">
                          {p.title.substring(0, 45)}{p.title.length > 45 ? "…" : ""}
                        </div>
                        <div className="prev-sub">{m.l} · {p.author || "Team"}</div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="sb-box" style={{ background: "var(--b900)" }}>
            <h3 style={{ color: "#fff", marginBottom: ".7rem" }}>📣 Our Channels</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: ".45rem" }}>
              <a href={LINKS.telegram} target="_blank" rel="noreferrer" style={{ color: "var(--b200)", fontSize: ".77rem", fontWeight: 600, display: "flex", alignItems: "center", gap: ".4rem" }}>📣 t.me/CSEnow</a>
              <a href={LINKS.sociology} target="_blank" rel="noreferrer" style={{ color: "var(--b200)", fontSize: ".77rem", fontWeight: 600, display: "flex", alignItems: "center", gap: ".4rem" }}>📚 Sociology CA</a>
              <a href={LINKS.youtube} target="_blank" rel="noreferrer" style={{ color: "var(--b200)", fontSize: ".77rem", fontWeight: 600, display: "flex", alignItems: "center", gap: ".4rem" }}>▶️ youtube.com/@csenow</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
