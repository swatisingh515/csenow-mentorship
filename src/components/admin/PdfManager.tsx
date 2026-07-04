"use client";

import { useActionState, useEffect, useRef, useTransition } from "react";
import { useRouter } from "next/navigation";
import { uploadPdf, deletePdf, type SaveResult } from "@/app/actions/pdfs";
import { toast } from "@/components/site/Toaster";

interface PdfView {
  id: string;
  name: string;
  file_name: string;
  size: number;
  url: string;
  programName: string | null;
}

export function PdfManager({
  programs,
  pdfs,
}: {
  programs: { id: string; name: string }[];
  pdfs: PdfView[];
}) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, action, pending] = useActionState<SaveResult | null, FormData>(
    uploadPdf,
    null,
  );
  const [delPending, startDel] = useTransition();

  useEffect(() => {
    if (state?.ok) {
      toast("PDF uploaded!", "📄");
      formRef.current?.reset();
      router.refresh();
    } else if (state?.error) {
      toast(state.error, "❌");
    }
  }, [state, router]);

  function del(id: string) {
    if (!confirm("Delete this PDF?")) return;
    startDel(async () => {
      const res = await deletePdf(id);
      if (res.ok) {
        toast("PDF deleted.", "🗑️");
        router.refresh();
      } else {
        toast(res.error || "Failed to delete.", "❌");
      }
    });
  }

  return (
    <>
      <h2 className="hd" style={{ fontSize: "1.4rem", marginBottom: ".3rem" }}>Upload PDF Brochures</h2>
      <p style={{ fontSize: ".82rem", color: "var(--ink3)", marginBottom: "1.8rem" }}>
        Upload program brochures. They appear as downloadable attachments on the Courses page.
      </p>

      <div className="a-card">
        <div className="a-card-t">📤 Upload New PDF</div>
        <form ref={formRef} action={action}>
          <div className="fg">
            <label>Link to Program</label>
            <select name="program_id" defaultValue="">
              <option value="">Not linked to any program</option>
              {programs.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div className="fg">
            <label>Display Name</label>
            <input name="name" placeholder="Pre Cum Mains Mentorship 2026/27 Brochure" />
          </div>
          <div className="fg">
            <label>PDF File (max 10MB)</label>
            <input type="file" name="file" accept="application/pdf,.pdf" required />
          </div>
          <button className="btn btn-b" type="submit" disabled={pending}>
            {pending ? "Uploading…" : "📤 Upload PDF"}
          </button>
        </form>
      </div>

      <div className="a-card">
        <div className="a-card-t">📁 Uploaded PDFs</div>
        {pdfs.length === 0 ? (
          <p style={{ fontSize: ".82rem", color: "var(--ink3)" }}>No PDFs uploaded yet.</p>
        ) : (
          <div className="pdf-list">
            {pdfs.map((p) => (
              <div className="pdf-item" key={p.id}>
                <div className="pdf-ic">PDF</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: ".82rem", fontWeight: 700 }}>{p.name}</h4>
                  <p style={{ fontSize: ".7rem", color: "var(--ink3)" }}>
                    {p.file_name} · {(p.size / 1024).toFixed(0)}KB{p.programName ? " · " + p.programName : ""}
                  </p>
                </div>
                <div style={{ display: "flex", gap: ".4rem", flexShrink: 0 }}>
                  <a className="btn btn-xs btn-ob" href={p.url} target="_blank" rel="noreferrer">⬇ View</a>
                  <button className="btn btn-xs btn-red" disabled={delPending} onClick={() => del(p.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
