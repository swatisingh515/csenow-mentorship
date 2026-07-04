"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LINKS } from "@/lib/constants";

export function Navbar() {
  const pathname = usePathname();
  const [mobOpen, setMobOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMob = () => setMobOpen(false);

  return (
    <div className="navbar">
      <div className="nav-in">
        <Link className="nav-logo" href="/">
          <span className="logo-box">CSE</span>CSENow
        </Link>

        <ul className="nav-tabs">
          <li>
            <Link
              className={`tab-trigger${isActive("/") ? " active" : ""}`}
              href="/"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className={`tab-trigger${isActive("/courses") ? " active" : ""}`}
              href="/courses"
            >
              Courses
            </Link>
          </li>

          <li className="hdd">
            <Link
              className={`tab-trigger${isActive("/current-affairs") ? " active" : ""}`}
              href="/current-affairs"
            >
              Current Affairs <span className="arr">▾</span>
            </Link>
            <div className="mega-dd wide">
              <div className="dd-cols">
                <div>
                  <div className="dd-section-title">Daily Content</div>
                  <Link className="dd-link" href="/current-affairs?tab=ca">
                    <span className="di">📰</span>Daily Current Affairs
                  </Link>
                  <Link className="dd-link" href="/current-affairs?tab=editorial">
                    <span className="di">✍️</span>Editorial Analysis
                  </Link>
                </div>
                <div>
                  <div className="dd-section-title">Prelims</div>
                  <Link className="dd-link" href="/current-affairs?tab=mcq">
                    <span className="di">🎯</span>Daily MCQ
                  </Link>
                  <Link className="dd-link" href="/current-affairs?tab=pyq">
                    <span className="di">📋</span>PYQ Practice
                  </Link>
                </div>
                <div>
                  <div className="dd-section-title">Mains</div>
                  <Link className="dd-link" href="/current-affairs?tab=answer">
                    <span className="di">📝</span>Answer Writing
                  </Link>
                  <Link className="dd-link" href="/current-affairs?tab=essay">
                    <span className="di">🖊️</span>Essay
                  </Link>
                </div>
                <div>
                  <div className="dd-section-title">All Posts</div>
                  <Link className="dd-link" href="/current-affairs?tab=all">
                    <span className="di">📚</span>View All
                  </Link>
                </div>
              </div>
            </div>
          </li>

          <li className="hdd">
            <Link
              className={`tab-trigger${isActive("/resources") ? " active" : ""}`}
              href="/resources"
            >
              Resources &amp; Contact <span className="arr">▾</span>
            </Link>
            <div className="mega-dd">
              <div className="dd-section-title">Resources</div>
              <Link className="dd-link" href="/resources#res-materials">
                <span className="di">📄</span>Study Materials
              </Link>
              <Link className="dd-link" href="/resources#res-channels">
                <span className="di">📣</span>Our Channels
              </Link>
              <Link className="dd-link" href="/resources#res-testimonials">
                <span className="di">⭐</span>Testimonials
              </Link>
              <div className="dd-divider" />
              <div className="dd-section-title">Contact</div>
              <Link className="dd-link" href="/resources#res-contact">
                <span className="di">📩</span>Send Enquiry
              </Link>
              <a className="dd-link" href={LINKS.enquiry} target="_blank" rel="noreferrer">
                <span className="di">💬</span>Telegram Enquiry
              </a>
            </div>
          </li>
        </ul>

        <div className="nav-right">
          <span className="nr-contact">@CSEnow_Enquiry</span>
          <Link className="btn btn-b" href="/courses">
            Enroll Now →
          </Link>
        </div>

        <button
          className="ham"
          aria-label="Toggle menu"
          onClick={() => setMobOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`mob-menu${mobOpen ? " open" : ""}`}>
        <Link className="mob-a" style={{ fontWeight: 800 }} href="/" onClick={closeMob}>
          🏠 Home
        </Link>
        <Link className="mob-a" href="/courses" onClick={closeMob}>
          🎓 Courses / Programs
        </Link>

        <div className="mob-tab-head">📰 Current Affairs</div>
        <div className="mob-indent">
          <Link className="mob-a" href="/current-affairs?tab=all" onClick={closeMob}><span className="mob-di">📚</span>All Posts</Link>
          <Link className="mob-a" href="/current-affairs?tab=ca" onClick={closeMob}><span className="mob-di">📰</span>Daily Current Affairs</Link>
          <Link className="mob-a" href="/current-affairs?tab=editorial" onClick={closeMob}><span className="mob-di">✍️</span>Editorial Analysis</Link>
          <Link className="mob-a" href="/current-affairs?tab=mcq" onClick={closeMob}><span className="mob-di">🎯</span>Daily MCQ</Link>
          <Link className="mob-a" href="/current-affairs?tab=pyq" onClick={closeMob}><span className="mob-di">📋</span>PYQ Practice</Link>
          <Link className="mob-a" href="/current-affairs?tab=answer" onClick={closeMob}><span className="mob-di">📝</span>Answer Writing</Link>
          <Link className="mob-a" href="/current-affairs?tab=essay" onClick={closeMob}><span className="mob-di">🖊️</span>Essay</Link>
        </div>

        <div className="mob-tab-head">📦 Resources &amp; Contact</div>
        <div className="mob-indent">
          <Link className="mob-a" href="/resources#res-materials" onClick={closeMob}><span className="mob-di">📄</span>Study Materials</Link>
          <Link className="mob-a" href="/resources#res-channels" onClick={closeMob}><span className="mob-di">📣</span>Our Channels</Link>
          <Link className="mob-a" href="/resources#res-testimonials" onClick={closeMob}><span className="mob-di">⭐</span>Testimonials</Link>
          <Link className="mob-a" href="/resources#res-contact" onClick={closeMob}><span className="mob-di">📩</span>Contact / Enquiry</Link>
        </div>

        <div className="mob-tab-head" style={{ marginTop: ".5rem", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>🔐 Admin</div>
        <div className="mob-indent">
          <Link className="mob-a" href="/admin" onClick={closeMob}><span className="mob-di">🔐</span>Mentor Login</Link>
        </div>
      </div>
    </div>
  );
}
