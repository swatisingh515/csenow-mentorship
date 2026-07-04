import Link from "next/link";
import { LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footer-g">
          <div className="fg-br">
            <Link
              style={{ display: "flex", alignItems: "center", gap: ".52rem", fontFamily: "var(--font-fraunces),'Fraunces',serif", fontSize: "1.2rem", fontWeight: 800, color: "#fff" }}
              href="/"
            >
              <span className="logo-box">CSE</span>CSENow
            </Link>
            <p>Pre Cum Mains Mentorship 2026/27 under Avinash &amp; Ankur. Plan. Prepare. Conquer.</p>
            <div className="fg-soc">
              <a href={LINKS.telegram} target="_blank" rel="noreferrer">📣</a>
              <a href={LINKS.sociology} target="_blank" rel="noreferrer">📚</a>
              <a href={LINKS.youtube} target="_blank" rel="noreferrer">▶️</a>
              <a href={LINKS.enquiry} target="_blank" rel="noreferrer">📩</a>
            </div>
          </div>
          <div className="fg-col">
            <h4>Navigation</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/courses">Courses / Programs</Link></li>
              <li><Link href="/current-affairs?tab=all">Current Affairs</Link></li>
              <li><Link href="/resources">Resources &amp; Contact</Link></li>
            </ul>
          </div>
          <div className="fg-col">
            <h4>Current Affairs</h4>
            <ul>
              <li><Link href="/current-affairs?tab=ca">Daily CA</Link></li>
              <li><Link href="/current-affairs?tab=editorial">Editorial Analysis</Link></li>
              <li><Link href="/current-affairs?tab=mcq">Daily MCQ</Link></li>
              <li><Link href="/current-affairs?tab=pyq">PYQ Practice</Link></li>
              <li><Link href="/current-affairs?tab=answer">Answer Writing</Link></li>
              <li><Link href="/current-affairs?tab=essay">Essay</Link></li>
            </ul>
          </div>
          <div className="fg-col">
            <h4>Connect</h4>
            <ul>
              <li><a href={LINKS.enquiry} target="_blank" rel="noreferrer">@CSEnow_Enquiry</a></li>
              <li><a href={LINKS.telegram} target="_blank" rel="noreferrer">t.me/CSEnow</a></li>
              <li><a href={LINKS.sociology} target="_blank" rel="noreferrer">Sociology CA</a></li>
              <li><a href={LINKS.youtube} target="_blank" rel="noreferrer">youtube.com/@csenow</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bot">
          <span>© 2025 CSENow Mentorship. All rights reserved.</span>
          <span>Plan. Prepare. Conquer. 🇮🇳</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a href={LINKS.enquiry} target="_blank" rel="noreferrer" className="wa-float">
      📩
    </a>
  );
}
