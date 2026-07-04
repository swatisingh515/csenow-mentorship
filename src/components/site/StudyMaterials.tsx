"use client";

import { useRouter } from "next/navigation";
import { toast } from "./Toaster";

interface Card {
  cls: string;
  ic: string;
  tag: { cls: string; label: string };
  title: string;
  desc: string;
  action: { type: "toast" } | { type: "nav"; href: string };
}

const CARDS: Card[] = [
  { cls: "rct1", ic: "📋", tag: { cls: "ctb-ca", label: "Free" }, title: "UPSC Study Calendar 2026", desc: "Week-by-week 12-month Prelims + Mains study schedule in printable PDF format.", action: { type: "toast" } },
  { cls: "rct2", ic: "📚", tag: { cls: "ctb-ca", label: "Free" }, title: "Complete GS Booklist 2026", desc: "Mentor-recommended books for every GS paper — standard sources with page priorities.", action: { type: "toast" } },
  { cls: "rct3", ic: "✍️", tag: { cls: "ctb-ca", label: "Free" }, title: "Answer Writing Templates", desc: "20 GS answer templates across all 4 papers with topper examples and framework annotations.", action: { type: "toast" } },
  { cls: "rct4", ic: "📄", tag: { cls: "ctb-ca", label: "Free" }, title: "UPSC Syllabus Breakdown", desc: "Complete Prelims + Mains syllabus with topic-wise source mapping and weightage analysis.", action: { type: "toast" } },
  { cls: "rct5", ic: "📋", tag: { cls: "ctb-pyq", label: "PYQ" }, title: "PYQ Practice Sets", desc: "Previous year questions with detailed explanations — posted regularly by mentors.", action: { type: "nav", href: "/current-affairs?tab=pyq" } },
  { cls: "rct6", ic: "📰", tag: { cls: "ctb-ca", label: "Daily" }, title: "Daily Current Affairs", desc: "Mentor-curated daily CA covering The Hindu, PIB and key government sources.", action: { type: "nav", href: "/current-affairs?tab=ca" } },
];

export function StudyMaterials() {
  const router = useRouter();
  return (
    <div className="res-g">
      {CARDS.map((c) => (
        <div
          key={c.title}
          className="card card-hov res-card"
          onClick={() =>
            c.action.type === "toast"
              ? toast("Downloading...", "📥")
              : router.push(c.action.href)
          }
        >
          <div className={`rc-top ${c.cls}`}>{c.ic}</div>
          <div className="rc-body">
            <span className={`cap-type-chip ${c.tag.cls}`}>{c.tag.label}</span>
            <div className="rc-title">{c.title}</div>
            <div className="rc-desc">{c.desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
