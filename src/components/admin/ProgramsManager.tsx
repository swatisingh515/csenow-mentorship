"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Program, ProgramCat } from "@/lib/types";
import { inr } from "@/lib/format";
import { saveProgram, deleteProgram } from "@/app/actions/programs";
import { toast } from "@/components/site/Toaster";

interface ProgramWithPdf extends Program {
  pdfName: string | null;
}

const CATS: { v: ProgramCat; label: string }[] = [
  { v: "mains", label: "Mains Focus" },
  { v: "prelims", label: "Prelims Focus" },
  { v: "complete", label: "Complete Package" },
  { v: "interview", label: "Interview Prep" },
];

const BLANK = {
  id: "",
  name: "",
  dur: "",
  price: "",
  orig: "",
  tagline: "",
  cat: "mains" as ProgramCat,
  feats: "",
  badge: "",
};

export function ProgramsManager({ programs }: { programs: ProgramWithPdf[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [form, setForm] = useState({ ...BLANK });
  const [alert, setAlert] = useState<{ cls: string; msg: string } | null>(null);

  function edit(p: ProgramWithPdf) {
    setForm({
      id: p.id,
      name: p.name,
      dur: p.dur || "",
      price: String(p.price),
      orig: p.orig_price ? String(p.orig_price) : "",
      tagline: p.tagline || "",
      cat: p.cat,
      feats: (p.feats || []).join("\n"),
      badge: p.badge || "",
    });
    toast("Editing: " + p.name, "✏️");
    if (typeof window !== "undefined") window.scrollTo({ top: 9999, behavior: "smooth" });
  }

  function save() {
    setAlert(null);
    start(async () => {
      const res = await saveProgram({
        id: form.id || undefined,
        name: form.name,
        dur: form.dur,
        price: Number(form.price),
        orig_price: form.orig ? Number(form.orig) : null,
        tagline: form.tagline,
        cat: form.cat,
        badge: form.badge,
        feats: form.feats.split("\n").map((f) => f.trim()).filter(Boolean),
      });
      if (res.ok) {
        setAlert({ cls: "alert-ok", msg: "✅ Saved!" });
        toast("Program saved!", "💾");
        setForm({ ...BLANK });
        router.refresh();
        setTimeout(() => setAlert(null), 2000);
      } else {
        setAlert({ cls: "alert-err", msg: "❌ " + (res.error || "Failed to save.") });
      }
    });
  }

  function del(id: string) {
    if (!confirm("Delete this program?")) return;
    start(async () => {
      const res = await deleteProgram(id);
      if (res.ok) {
        toast("Deleted.", "🗑️");
        router.refresh();
      } else {
        toast(res.error || "Failed to delete.", "❌");
      }
    });
  }

  return (
    <>
      <h2 className="hd" style={{ fontSize: "1.4rem", marginBottom: ".3rem" }}>Manage Programs</h2>
      <p style={{ fontSize: ".82rem", color: "var(--ink3)", marginBottom: "1.8rem" }}>
        Edit program details and prices. Attach PDF brochures on the Upload PDFs tab. Changes go live on the Courses page.
      </p>

      <div className="a-card">
        <div className="a-card-t">📋 Your Programs</div>
        {programs.length === 0 ? (
          <p style={{ fontSize: ".82rem", color: "var(--ink3)" }}>No programs yet.</p>
        ) : (
          <div className="pmgr">
            {programs.map((p) => (
              <div className="pm-item" key={p.id}>
                <span className="pm-ic">📋</span>
                <div className="pm-body">
                  <h4>{p.name}</h4>
                  <p>{p.dur || ""} · {p.pdfName ? "📎 " + p.pdfName : "No PDF attached"}</p>
                </div>
                <div className="pm-price">₹{inr(p.price)}</div>
                <div className="pm-acts">
                  <button className="btn btn-xs btn-ob" onClick={() => edit(p)}>✏️ Edit</button>
                  <button className="btn btn-xs btn-red" onClick={() => del(p.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="a-card">
        <div className="a-card-t">✏️ {form.id ? "Edit" : "Add"} Program</div>
        <div className="frow">
          <div className="fg"><label>Program Name *</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="UPSC GS Mentorship" /></div>
          <div className="fg"><label>Duration</label><input value={form.dur} onChange={(e) => setForm({ ...form, dur: e.target.value })} placeholder="6 Months" /></div>
        </div>
        <div className="frow">
          <div className="fg"><label>Price ₹ *</label><input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="9999" /></div>
          <div className="fg"><label>Original Price ₹ (crossed out)</label><input type="number" value={form.orig} onChange={(e) => setForm({ ...form, orig: e.target.value })} placeholder="14999" /></div>
        </div>
        <div className="fg"><label>Tagline</label><input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} placeholder="Complete Prelims + Mains strategy" /></div>
        <div className="fg">
          <label>Category</label>
          <select value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value as ProgramCat })}>
            {CATS.map((c) => <option key={c.v} value={c.v}>{c.label}</option>)}
          </select>
        </div>
        <div className="fg">
          <label>Features — one per line</label>
          <textarea style={{ height: 120 }} value={form.feats} onChange={(e) => setForm({ ...form, feats: e.target.value })} placeholder={"6-month custom study plan\nWeekly answer writing evaluation\nPersonal mentoring calls"} />
        </div>
        <div className="fg"><label>Badge (e.g. &quot;Most Popular&quot;)</label><input value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} placeholder="Most Popular" /></div>
        <div style={{ display: "flex", gap: ".7rem" }}>
          <button className="btn btn-b" onClick={save} disabled={pending}>{pending ? "Saving…" : "💾 Save"}</button>
          <button className="btn btn-ob" onClick={() => setForm({ ...BLANK })}>Clear</button>
        </div>
        {alert ? <div style={{ marginTop: ".8rem" }}><div className={`alert ${alert.cls}`}>{alert.msg}</div></div> : null}
      </div>
    </>
  );
}
