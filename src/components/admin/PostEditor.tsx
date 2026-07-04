"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { Block, BlockType, PostType, Question } from "@/lib/types";
import { POST_TYPES, SUBJECT_TAGS, AUTHORS } from "@/lib/constants";
import { today } from "@/lib/format";
import { createPost } from "@/app/actions/posts";
import { toast } from "@/components/site/Toaster";

const LETTERS = ["A", "B", "C", "D"];
const BLOCK_LABELS: Record<BlockType, string> = {
  paragraph: "¶ Paragraph",
  heading: "H Heading",
  bullets: "• Bullets",
  highlight: "💡 Highlight",
  divider: "— Divider",
};
const BLOCK_PH: Partial<Record<BlockType, string>> = {
  paragraph: "Write paragraph here...",
  heading: "Section heading",
  bullets: "Point 1\nPoint 2\nPoint 3",
  highlight: "Key point or takeaway",
};

function emptyQuestion(): Question {
  return { question: "", year: "", options: ["", "", "", ""], correct: "0", explanation: "" };
}

export function PostEditor() {
  const router = useRouter();
  const [pending, start] = useTransition();

  const [type, setType] = useState<PostType>("ca");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today());
  const [author, setAuthor] = useState(AUTHORS[0]);
  const [cats, setCats] = useState<string[]>([]);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [alert, setAlert] = useState<{ cls: string; msg: string } | null>(null);

  const isQuiz = type === "pyq" || type === "mcq";

  function selectType(t: PostType) {
    setType(t);
    if ((t === "pyq" || t === "mcq") && questions.length === 0) {
      setQuestions([emptyQuestion()]);
    }
  }

  // blocks
  const addBlock = (t: BlockType) => setBlocks((b) => [...b, { type: t, value: "" }]);
  const removeBlock = (i: number) => setBlocks((b) => b.filter((_, k) => k !== i));
  const updateBlock = (i: number, value: string) =>
    setBlocks((b) => b.map((blk, k) => (k === i ? { ...blk, value } : blk)));
  const moveBlock = (i: number, dir: "up" | "down") =>
    setBlocks((b) => {
      const j = dir === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= b.length) return b;
      const next = [...b];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  // questions
  const addQuestion = () => setQuestions((q) => [...q, emptyQuestion()]);
  const removeQuestion = (i: number) => setQuestions((q) => q.filter((_, k) => k !== i));
  const updateQuestion = (i: number, key: keyof Question, value: string) =>
    setQuestions((q) => q.map((qq, k) => (k === i ? { ...qq, [key]: value } : qq)));
  const updateOption = (i: number, oi: number, value: string) =>
    setQuestions((q) =>
      q.map((qq, k) =>
        k === i ? { ...qq, options: qq.options.map((o, m) => (m === oi ? value : o)) } : qq,
      ),
    );

  const toggleCat = (c: string) =>
    setCats((cur) => (cur.includes(c) ? cur.filter((x) => x !== c) : [...cur, c]));

  function reset() {
    setType("ca");
    setTitle("");
    setDate(today());
    setAuthor(AUTHORS[0]);
    setCats([]);
    setBlocks([]);
    setQuestions([]);
  }

  function publish() {
    setAlert(null);
    start(async () => {
      const res = await createPost({ type, title, post_date: date, author, cats, blocks, questions });
      if (res.ok) {
        setAlert({ cls: "alert-ok", msg: "✅ Post published! Visible live on the website now." });
        toast("Published! Post is now live.", "🚀");
        reset();
        router.refresh();
        setTimeout(() => setAlert(null), 2500);
      } else {
        setAlert({ cls: "alert-err", msg: "❌ " + (res.error || "Failed to publish.") });
      }
    });
  }

  return (
    <>
      <h2 className="hd" style={{ fontSize: "1.4rem", marginBottom: ".3rem" }}>Post New Content</h2>
      <p style={{ fontSize: ".82rem", color: "var(--ink3)", marginBottom: "1.8rem" }}>
        Choose a type, fill in the details, click Publish. Content appears live instantly — no code needed.
      </p>

      {/* 1. TYPE */}
      <div className="a-card">
        <div className="a-card-t">1️⃣ Choose Post Type</div>
        <div className="pt-sel">
          {POST_TYPES.map((pt) => (
            <div
              key={pt.type}
              className={`pt-opt${type === pt.type ? " on" : ""}`}
              onClick={() => selectType(pt.type)}
            >
              <span className="pto-ic">{pt.ic}</span>
              <h4>{pt.h}</h4>
              <p>{pt.p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. DETAILS */}
      <div className="a-card">
        <div className="a-card-t">2️⃣ Post Details</div>
        <div className="frow">
          <div className="fg"><label>Post Title *</label><input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Daily CA — 15 March 2026" /></div>
          <div className="fg"><label>Date *</label><input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></div>
        </div>
        <div className="fg">
          <label>Posted By</label>
          <select value={author} onChange={(e) => setAuthor(e.target.value)}>
            {AUTHORS.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
        <div className="fg">
          <label>Subject Tags (optional)</label>
          <div className="cat-sel">
            {SUBJECT_TAGS.map((tg) => (
              <span
                key={tg.c}
                className={`cs-opt${cats.includes(tg.c) ? " on" : ""}`}
                onClick={() => toggleCat(tg.c)}
              >
                {tg.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 3. CONTENT */}
      {isQuiz ? (
        <div className="a-card">
          <div className="a-card-t">3️⃣ Enter Questions</div>
          <div className="a-card-sub">Add one or more questions. Each gets 4 options — pick the radio to mark the correct answer.</div>
          {questions.map((q, i) => (
            <div className="pyq-ed" key={i}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                <span style={{ fontSize: ".82rem", fontWeight: 700, color: "var(--b700)" }}>Question {i + 1}</span>
                {questions.length > 1 ? (
                  <button className="btn btn-xs btn-red" onClick={() => removeQuestion(i)}>Remove</button>
                ) : null}
              </div>
              <div className="frow" style={{ marginBottom: ".8rem" }}>
                <div className="fg" style={{ marginBottom: 0 }}>
                  <label>Year (optional)</label>
                  <input className="cb-inp" value={q.year} placeholder="e.g. 2023" onChange={(e) => updateQuestion(i, "year", e.target.value)} />
                </div>
              </div>
              <div className="fg" style={{ marginBottom: ".8rem" }}>
                <label>Question *</label>
                <textarea className="cb-inp cb-ta" placeholder="Enter question text..." value={q.question} onChange={(e) => updateQuestion(i, "question", e.target.value)} />
              </div>
              <label style={{ display: "block", fontSize: ".7rem", fontWeight: 700, color: "var(--ink2)", marginBottom: ".5rem", textTransform: "uppercase", letterSpacing: ".05em" }}>
                Options — pick radio = correct answer
              </label>
              {q.options.map((o, oi) => (
                <div className="pyq-opt-row" key={oi}>
                  <input type="radio" name={`c_${i}`} checked={String(oi) === String(q.correct)} onChange={() => updateQuestion(i, "correct", String(oi))} />
                  <div className="opt-l">{LETTERS[oi]}</div>
                  <input type="text" value={o} placeholder={`Option ${LETTERS[oi]}`} onChange={(e) => updateOption(i, oi, e.target.value)} className="cb-inp" />
                </div>
              ))}
              <div className="fg" style={{ marginTop: ".8rem", marginBottom: 0 }}>
                <label>Explanation (optional)</label>
                <textarea className="cb-inp cb-ta" style={{ minHeight: 60 }} placeholder="Why is this the correct answer?" value={q.explanation} onChange={(e) => updateQuestion(i, "explanation", e.target.value)} />
              </div>
            </div>
          ))}
          <button className="add-blk" onClick={addQuestion}>+ Add Another Question</button>
        </div>
      ) : (
        <div className="a-card">
          <div className="a-card-t">3️⃣ Write Content</div>
          <div className="a-card-sub">Add content blocks in any order. Mix paragraphs, headings, bullets and highlights.</div>
          <div className="cb-list">
            {blocks.map((b, i) => (
              <div className="cb-item" key={i}>
                <div className="cb-hdr">
                  <span className="cb-type-lbl">{BLOCK_LABELS[b.type]}</span>
                  <div className="cb-acts">
                    <button className="cb-act up-act" title="Up" onClick={() => moveBlock(i, "up")}>↑</button>
                    <button className="cb-act" title="Down" onClick={() => moveBlock(i, "down")}>↓</button>
                    <button className="cb-act" title="Remove" onClick={() => removeBlock(i)}>✕</button>
                  </div>
                </div>
                {b.type === "divider" ? (
                  <span style={{ fontSize: ".74rem", color: "var(--ink3)", fontStyle: "italic" }}>Horizontal divider — no content</span>
                ) : b.type === "bullets" || b.type === "paragraph" ? (
                  <textarea className="cb-inp cb-ta" placeholder={BLOCK_PH[b.type]} value={b.value} onChange={(e) => updateBlock(i, e.target.value)} />
                ) : (
                  <input type="text" className="cb-inp" value={b.value} placeholder={BLOCK_PH[b.type]} onChange={(e) => updateBlock(i, e.target.value)} />
                )}
              </div>
            ))}
          </div>
          <div className="add-blk-row">
            <button className="add-blk" onClick={() => addBlock("paragraph")}>+ Paragraph</button>
            <button className="add-blk" onClick={() => addBlock("heading")}>+ Heading</button>
            <button className="add-blk" onClick={() => addBlock("bullets")}>+ Bullet List</button>
            <button className="add-blk" onClick={() => addBlock("highlight")}>+ 💡 Highlight</button>
            <button className="add-blk" onClick={() => addBlock("divider")}>+ Divider</button>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: ".8rem", flexWrap: "wrap", alignItems: "center" }}>
        <button className="btn btn-b" onClick={publish} disabled={pending} style={{ fontSize: ".93rem", padding: ".88rem 2rem" }}>
          {pending ? "Publishing…" : "🚀 Publish Now"}
        </button>
        <button
          style={{ background: "var(--g50)", border: "1px solid var(--border)", borderRadius: "var(--r8)", padding: ".75rem 1.2rem", color: "var(--ink2)", fontSize: ".82rem", fontWeight: 600 }}
          onClick={reset}
        >
          🔄 Clear
        </button>
      </div>
      {alert ? <div style={{ marginTop: "1rem" }}><div className={`alert ${alert.cls}`}>{alert.msg}</div></div> : null}
    </>
  );
}
