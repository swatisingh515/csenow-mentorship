"use client";

import { useState } from "react";
import type { Program } from "@/lib/types";
import { PG_TOPS, PG_ICS, LINKS } from "@/lib/constants";
import { inr } from "@/lib/format";

export interface ProgramView extends Program {
  idx: number; // original position (drives the colour/icon theme)
  pdf: { name: string; url: string } | null;
}

const FILTERS: { key: string; label: string }[] = [
  { key: "all", label: "All Programs" },
  { key: "prelims", label: "Prelims" },
  { key: "mains", label: "Mains" },
  { key: "complete", label: "Complete Package" },
  { key: "interview", label: "Interview Prep" },
];

function ProgramCard({ p }: { p: ProgramView }) {
  const top = PG_TOPS[p.idx % 4];
  const ic = PG_ICS[p.idx % 4];
  return (
    <div className="prog-c" data-cat={p.cat}>
      <div className={`pg-top ${top}`}>
        {p.badge ? <span className="pg-bdg">{p.badge}</span> : null}
        <span className="pg-ic">{ic}</span>
        <div className="pg-title">{p.name}</div>
        <div className="pg-sub">{p.tagline}</div>
        <div className="pg-dur">📅 {p.dur}</div>
      </div>
      <div className="pg-body">
        {p.pdf ? (
          <a className="pg-pdf-at" href={p.pdf.url} target="_blank" rel="noreferrer">
            <div className="pdf-ic">PDF</div>
            <div><h4>{p.pdf.name}</h4><p>Download brochure</p></div>
            <span style={{ marginLeft: "auto", color: "var(--b600)" }}>⬇</span>
          </a>
        ) : (
          <div className="pg-no-pdf">
            <span>📎</span>
            <p>Contact <a href={LINKS.enquiry} target="_blank" rel="noreferrer" style={{ color: "var(--b600)" }}>@CSEnow_Enquiry</a> for full brochure</p>
          </div>
        )}
        <ul className="pg-fl">
          {(p.feats || []).map((f, i) => <li key={i}>{f}</li>)}
        </ul>
        <div className="pg-pr-row">
          <div>
            <div className="pg-price">
              {p.orig_price ? <span className="orig">₹{inr(p.orig_price)}</span> : null}
              ₹{inr(p.price)}<small> / {p.dur}</small>
            </div>
          </div>
          <a className="btn btn-b btn-sm" href={LINKS.enquiry} target="_blank" rel="noreferrer">Enquire →</a>
        </div>
      </div>
    </div>
  );
}

export function CoursesView({ programs }: { programs: ProgramView[] }) {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? programs : programs.filter((p) => p.cat === filter);

  return (
    <>
      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            className={`fb${filter === f.key ? " active" : ""}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p style={{ color: "var(--ink3)", padding: "2rem 0" }}>No programs in this category.</p>
      ) : (
        <div className="progs-g">
          {shown.map((p) => <ProgramCard key={p.id} p={p} />)}
        </div>
      )}
    </>
  );
}
