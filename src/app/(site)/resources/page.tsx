import { PageBanner } from "@/components/site/PageBanner";
import { StudyMaterials } from "@/components/site/StudyMaterials";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { LINKS } from "@/lib/constants";

const TESTIMONIALS = [
  { name: "Priya Nair", role: "IRS 2024 · Kerala", air: "AIR 203", quote: "Ethics approach by Ankur was brilliant — scored 131 in the actual exam from a previous 95.", initial: "P" },
  { name: "Arjun Mehta", role: "IPS 2024 · Rajasthan", air: "AIR 148", quote: "Custom plan cut my reading list in half. Cleared Prelims on first attempt after joining.", initial: "A" },
  { name: "Karthik Iyer", role: "IFS 2024 · Tamil Nadu", air: "AIR 91", quote: "Got a reply at 11 PM before Prelims. 24×7 support is absolutely real — not just a claim.", initial: "K" },
];

export default function ResourcesPage() {
  return (
    <>
      <PageBanner
        chip="Resources & Contact"
        title="Study Resources & Contact"
        subtitle="Free study materials, testimonials, our channels, and ways to reach us."
      />

      {/* STUDY MATERIALS */}
      <section className="sec" id="res-materials">
        <div className="wrap">
          <div className="sh">
            <div className="ey">Study Materials</div>
            <h2 className="hd">Free <mark>Resources</mark> for UPSC Aspirants</h2>
            <p className="lede">Curated notes, guides and templates — directly from the mentor&apos;s preparation vault.</p>
          </div>
          <StudyMaterials />
        </div>
      </section>

      {/* CHANNELS */}
      <section className="sec bg-g" id="res-channels">
        <div className="wrap">
          <div className="sh c">
            <div className="ey">Our Channels</div>
            <h2 className="hd">Find Us <mark>Online</mark></h2>
            <p className="lede">Free resources, current affairs and program updates across all platforms.</p>
          </div>
          <div className="chs-g">
            <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="ch-c fi d1"><div className="ch-ic-w">📣</div><div className="ch-inf"><h4>CSEnow Telegram</h4><p>t.me/CSEnow</p></div></a>
            <a href={LINKS.sociology} target="_blank" rel="noreferrer" className="ch-c fi d2"><div className="ch-ic-w">📚</div><div className="ch-inf"><h4>Sociology &amp; CA</h4><p>t.me/Sociology_CurrentAffairs</p></div></a>
            <a href={LINKS.youtube} target="_blank" rel="noreferrer" className="ch-c fi d3"><div className="ch-ic-w">▶️</div><div className="ch-inf"><h4>YouTube Channel</h4><p>youtube.com/@csenow</p></div></a>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec" id="res-testimonials">
        <div className="wrap">
          <div className="sh c"><div className="ey">Student Stories</div><h2 className="hd">Results That <mark>Speak</mark></h2></div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.2rem", alignItems: "start" }}>
            <div style={{ background: "var(--b900)", borderRadius: "var(--r16)", padding: "1.6rem", gridColumn: "span 2" }}>
              <div style={{ color: "var(--gold)", fontSize: ".78rem", letterSpacing: "2px", marginBottom: ".85rem" }}>★★★★★</div>
              <p style={{ fontSize: ".83rem", color: "rgba(255,255,255,.68)", lineHeight: 1.78, fontStyle: "italic", marginBottom: "1.2rem" }}>
                &quot;3 years of preparation without direction. When I joined CSENow, everything changed. Both Avinash and Ankur were available 24×7 — that alone transformed my preparation. My Mains score jumped from 640 to 728 in one year.&quot;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: ".72rem" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,var(--b700),var(--b500))", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-fraunces),'Fraunces',serif", fontSize: ".88rem", fontWeight: 700, color: "#fff" }}>S</div>
                <div><div style={{ fontSize: ".83rem", fontWeight: 700, color: "#fff" }}>Sneha Reddy</div><div style={{ fontSize: ".7rem", color: "rgba(255,255,255,.4)" }}>IAS 2024 · Telangana</div></div>
                <div style={{ marginLeft: "auto", fontSize: ".65rem", fontWeight: 700, background: "rgba(255,255,255,.12)", color: "#93c5fd", padding: ".18rem .55rem", borderRadius: 6 }}>AIR 52 ✓</div>
              </div>
            </div>
            {TESTIMONIALS.map((t) => (
              <div key={t.name} style={{ background: "var(--wh)", border: "1px solid var(--border)", borderRadius: "var(--r16)", padding: "1.6rem" }}>
                <div style={{ color: "var(--gold)", fontSize: ".78rem", letterSpacing: "2px", marginBottom: ".85rem" }}>★★★★★</div>
                <p style={{ fontSize: ".82rem", color: "var(--ink2)", lineHeight: 1.78, fontStyle: "italic", marginBottom: "1.2rem" }}>&quot;{t.quote}&quot;</p>
                <div style={{ display: "flex", alignItems: "center", gap: ".7rem" }}>
                  <div style={{ width: 34, height: 34, borderRadius: "50%", background: "linear-gradient(135deg,var(--b700),var(--b500))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".84rem", fontWeight: 700, color: "#fff", fontFamily: "var(--font-fraunces),'Fraunces',serif" }}>{t.initial}</div>
                  <div><div style={{ fontSize: ".82rem", fontWeight: 700 }}>{t.name}</div><div style={{ fontSize: ".69rem", color: "var(--ink3)" }}>{t.role}</div></div>
                  <div style={{ marginLeft: "auto", fontSize: ".63rem", fontWeight: 700, background: "var(--b100)", color: "var(--b700)", padding: ".16rem .52rem", borderRadius: 6 }}>{t.air}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="sec bg-g" id="res-contact">
        <div className="wrap">
          <div className="sh c">
            <div className="ey">Contact &amp; Enquiry</div>
            <h2 className="hd">Get in <mark>Touch</mark></h2>
            <p className="lede">For fees contact @CSEnow_Enquiry on Telegram. We respond fast — no 3–5 day waits.</p>
          </div>
          <div className="contact-g">
            <div>
              <a href={LINKS.enquiry} target="_blank" rel="noreferrer" className="cch"><div className="cch-ic">📩</div><div className="cch-info"><h4>Fees &amp; Enrollment</h4><p>@CSEnow_Enquiry · Primary channel</p></div><span className="cch-arr">→</span></a>
              <a href={LINKS.telegram} target="_blank" rel="noreferrer" className="cch"><div className="cch-ic">📣</div><div className="cch-info"><h4>Main Telegram Channel</h4><p>t.me/CSEnow · Free CA &amp; updates</p></div><span className="cch-arr">→</span></a>
              <a href={LINKS.youtube} target="_blank" rel="noreferrer" className="cch"><div className="cch-ic">▶️</div><div className="cch-info"><h4>YouTube Channel</h4><p>youtube.com/@csenow</p></div><span className="cch-arr">→</span></a>
              <a href={LINKS.sociology} target="_blank" rel="noreferrer" className="cch"><div className="cch-ic">📚</div><div className="cch-info"><h4>Sociology &amp; CA Channel</h4><p>t.me/Sociology_CurrentAffairs</p></div><span className="cch-arr">→</span></a>
            </div>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
