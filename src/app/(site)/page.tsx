import Link from "next/link";
import { getPosts } from "@/lib/queries";
import { typeMeta, THUMB_COLORS, LINKS } from "@/lib/constants";
import { shortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let latest: Awaited<ReturnType<typeof getPosts>> = [];
  try {
    latest = (await getPosts()).slice(0, 3);
  } catch {
    latest = [];
  }

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="wrap">
          <div className="hero-g">
            <div>
              <div className="hero-ol"><span className="blink" />Batch 2026/27 — Now Enrolling</div>
              <h1>Pre Cum Mains<br /><em>Mentorship</em><br />Program 2026/27</h1>
              <p className="hero-p">
                Under <strong style={{ color: "#93c5fd" }}>Avinash &amp; Ankur</strong> — 18-month integrated
                preparation for Prelims, Mains &amp; Interview. Direct 24×7 access to both mentors.
              </p>
              <div className="hero-btns">
                <Link className="btn btn-wh" href="/courses">🎓 View Programs</Link>
                <a href={LINKS.enquiry} className="btn btn-ghost" target="_blank" rel="noreferrer">📩 Telegram Enquiry</a>
              </div>
              <div className="hero-trust">
                <div className="ht"><span className="ht-ic">✓</span>18-Month Program</div>
                <div className="ht"><span className="ht-ic">✓</span>24×7 Mentor Access</div>
                <div className="ht"><span className="ht-ic">✓</span>80+ Tests Included</div>
                <div className="ht"><span className="ht-ic">✓</span>Limited Seats</div>
              </div>
            </div>
            <div className="hcard">
              <div className="hc-top">
                <div className="hc-av">A</div>
                <div className="hc-inf"><h4>Avinash &amp; Ankur</h4><p>Live Mentorship Session</p></div>
                <div className="live-p">Live</div>
              </div>
              <div className="hc-body">
                <div className="hc-st">
                  <div className="hcs"><div className="n">18</div><div className="l">Months</div></div>
                  <div className="hcs"><div className="n">24×7</div><div className="l">Access</div></div>
                  <div className="hcs"><div className="n">80+</div><div className="l">Tests</div></div>
                </div>
                <div className="ph-list">
                  <div className="ph"><span className="ph-dot" />Phase 1 — April–May<span>Foundation</span></div>
                  <div className="ph"><span className="ph-dot" />Phase 2 — June–December<span>Core GS</span></div>
                  <div className="ph"><span className="ph-dot" />Phase 3 — Jan–May<span>Prelims Push</span></div>
                  <div className="ph"><span className="ph-dot" />Phase 4 — Till Mains<span>Final</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="mq-strip">
        <div style={{ overflow: "hidden" }}>
          <div className="mq-track">
            {[0, 1].map((dup) =>
              [
                "🎯 Integrated Pre + Mains",
                "✍️ Live Answer Writing",
                "📞 24×7 Mentor Access",
                "📋 40 Sectional + 12 FLTs (Mains)",
                "📝 80+ Tests Included",
                "🗺️ Map Sessions",
                "🏷️ 10% Early Bird Discount",
              ].map((t, i) => (
                <span className="mq-i" key={`${dup}-${i}`}>{t} <span className="mq-d">●</span></span>
              )),
            )}
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="sbar"><div className="wrap"><div className="sr">
        <div className="sc fi d1"><div className="sc-n">18 Mo</div><div className="sc-l">Duration</div></div>
        <div className="sc fi d2"><div className="sc-n">24×7</div><div className="sc-l">Mentor Access</div></div>
        <div className="sc fi d3"><div className="sc-n">80+</div><div className="sc-l">Tests Included</div></div>
        <div className="sc fi d4"><div className="sc-n">2</div><div className="sc-l">Direct Mentors</div></div>
        <div className="sc fi d5"><div className="sc-n">100%</div><div className="sc-l">GS Coverage</div></div>
      </div></div></div>

      {/* ABOUT */}
      <section className="sec"><div className="wrap">
        <div className="about-g">
          <div className="about-txt fi">
            <div className="ey">About Us</div>
            <h2 className="hd">An <mark>Integrated Mentorship</mark> for All UPSC Stages</h2>
            <p>CSENow is a structured UPSC mentorship platform offering personalised preparation across all stages of the Civil Services Examination. We work with a deliberately limited batch size so every student receives individual attention from both mentors directly.</p>
            <p>Designed with <strong>liberal timings</strong> — perfect for college students, working professionals, or coaching attendees who need flexible access to real mentorship.</p>
            <div className="pillars">
              <div className="pil fi d1"><div className="pil-ic">🗺️</div><div className="pil-t"><h4>Strategy Before Content</h4><p>We build your complete roadmap before you open a single book.</p></div></div>
              <div className="pil fi d2"><div className="pil-ic">✍️</div><div className="pil-t"><h4>Live Answer Writing Sessions</h4><p>From basic to advanced — making you fully Mains-ready step by step.</p></div></div>
              <div className="pil fi d3"><div className="pil-ic">📞</div><div className="pil-t"><h4>24×7 Both Mentors Accessible</h4><p>No waiting 3–5 days. Both Avinash &amp; Ankur directly reachable on call and text.</p></div></div>
              <div className="pil fi d4"><div className="pil-ic">🤝</div><div className="pil-t"><h4>Accountability System</h4><p>Private group with daily targets ensuring consistency throughout.</p></div></div>
            </div>
          </div>
          <div className="about-vis fi d2">
            <p className="av-q">&quot;Most students fail not because they didn&apos;t work hard — but because no one told them what to work on.&quot;</p>
            <div className="av-st">
              <div className="avs"><div className="avs-n">18</div><div className="avs-l">Month Integrated Program</div></div>
              <div className="avs"><div className="avs-n">24×7</div><div className="avs-l">Direct Mentor Access</div></div>
              <div className="avs"><div className="avs-n">80+</div><div className="avs-l">Tests Included</div></div>
              <div className="avs"><div className="avs-n">10%</div><div className="avs-l">Early Bird Discount</div></div>
            </div>
          </div>
        </div>
      </div></section>

      {/* MENTORS */}
      <section className="sec bg-g"><div className="wrap">
        <div className="sh c"><div className="ey">Meet the Mentors</div><h2 className="hd">Avinash &amp; <mark>Ankur</mark></h2><p className="lede">Two dedicated mentors — both directly accessible to every student 24×7.</p></div>
        <div className="mentors-g">
          <div className="mc fi d1">
            <div className="mc-top"><div className="mc-ini">A</div><div className="mc-nm"><h3>Avinash</h3><p>Co-Mentor · GS Strategy &amp; Prelims</p></div></div>
            <div className="mc-body">
              <p className="mc-q">&quot;Most students fail not because they didn&apos;t work hard — but because no one told them what to work on.&quot;</p>
              <div className="mc-tags"><span className="mct">GS 1 &amp; 2</span><span className="mct">Essay</span><span className="mct">Current Affairs</span><span className="mct">Prelims Strategy</span></div>
              <div className="mc-links"><a href={LINKS.telegram} target="_blank" rel="noreferrer">📣 t.me/CSEnow</a><a href={LINKS.youtube} target="_blank" rel="noreferrer">▶️ @csenow</a></div>
            </div>
          </div>
          <div className="mc fi d2">
            <div className="mc-top" style={{ background: "linear-gradient(135deg,#0d3282,#1245a8)" }}><div className="mc-ini">A</div><div className="mc-nm"><h3>Ankur</h3><p>Co-Mentor · Mains &amp; Ethics Specialist</p></div></div>
            <div className="mc-body">
              <p className="mc-q">&quot;Answer writing is structured thinking. Once students learn this framework, their Mains scores transform.&quot;</p>
              <div className="mc-tags"><span className="mct">GS 3 &amp; 4</span><span className="mct">Ethics Cases</span><span className="mct">Mains Strategy</span><span className="mct">Answer Writing</span></div>
              <div className="mc-links"><a href={LINKS.sociology} target="_blank" rel="noreferrer">📚 Sociology CA</a><a href={LINKS.enquiry} target="_blank" rel="noreferrer">📩 Enquiry</a></div>
            </div>
          </div>
        </div>
      </div></section>

      {/* LATEST PREVIEW */}
      <section className="sec"><div className="wrap">
        <div className="sh c"><div className="ey">Latest from Mentors</div><h2 className="hd">Today&apos;s <mark>Study Content</mark></h2><p className="lede">Daily current affairs, PYQ and study notes posted directly by Avinash &amp; Ankur.</p></div>
        {latest.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2.5rem", color: "var(--ink3)" }}>
            <div style={{ fontSize: "2.5rem", marginBottom: ".6rem" }}>📭</div>
            <p style={{ fontSize: ".85rem" }}>No posts yet — mentors post daily content here. Check back soon!</p>
          </div>
        ) : (
          <div className="ca-preview-g">
            {latest.map((p, i) => {
              const m = typeMeta(p.type);
              return (
                <Link key={p.id} className="cap-card" href={`/current-affairs?tab=${p.type}`}>
                  <div className={`cap-thumb ${THUMB_COLORS[i % 5]}`}>{m.ic}</div>
                  <div className="cap-info">
                    <span className={`cap-type-chip ${m.cls}`}>{m.ic} {m.l}</span>
                    <div className="cap-title">{p.title}</div>
                    <div className="cap-by">By {p.author || "Team"} · {shortDate(p.post_date)}</div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link className="btn btn-ob" href="/current-affairs?tab=all">View All Posts →</Link>
        </div>
      </div></section>

      {/* CTA */}
      <div className="cta-strip">
        <div className="wrap" style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 className="hd lt">Ready to Clear UPSC?</h2>
          <p className="lede lt" style={{ margin: "0 auto 1.7rem" }}>Limited seats. Contact @CSEnow_Enquiry on Telegram for fees and enrollment.</p>
          <div className="cta-btns">
            <Link className="btn btn-wh" href="/courses">View All Programs</Link>
            <a href={LINKS.enquiry} className="btn btn-ow" target="_blank" rel="noreferrer">📩 Telegram Enquiry</a>
          </div>
        </div>
      </div>
    </>
  );
}
