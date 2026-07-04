import type { Block, Post, Question } from "@/lib/types";
import { typeMeta, SUBJECT_LABELS } from "@/lib/constants";
import { longDate } from "@/lib/format";
import { ShareButtons } from "./ShareButtons";

const LETTERS = ["A", "B", "C", "D"];

function TypePill({ type }: { type: string }) {
  const m = typeMeta(type);
  return <span className={`cap-type-chip ${m.cls}`}>{m.ic} {m.l}</span>;
}

function QuestionBlock({ q, i }: { q: Question; i: number }) {
  const correctIdx = parseInt(q.correct, 10);
  return (
    <div className="pyq-block">
      {q.year ? <div className="pyq-year">📅 UPSC {q.year}</div> : null}
      <div className="pyq-q">Q{i + 1}. {q.question}</div>
      <div className="pyq-opts">
        {(q.options || []).map((o, oi) => {
          const isC = String(oi) === String(q.correct);
          return (
            <div key={oi} className={`pyq-opt${isC ? " correct" : ""}`}>
              <div className="pyq-ol">{LETTERS[oi]}</div>
              <span>{o}</span>
              {isC ? (
                <span style={{ marginLeft: ".4rem", fontSize: ".7rem", color: "var(--green)", fontWeight: 700 }}>✓</span>
              ) : null}
            </div>
          );
        })}
      </div>
      {q.options && q.options[correctIdx] !== undefined ? (
        <div className="pyq-ans">✅ Correct: {q.options[correctIdx]}</div>
      ) : null}
      {q.explanation ? (
        <div className="pyq-exp"><strong>Explanation:</strong> {q.explanation}</div>
      ) : null}
    </div>
  );
}

function ContentBlock({ b, i }: { b: Block; i: number }) {
  if (b.type === "paragraph") return <p className="rp">{b.value}</p>;
  if (b.type === "heading") return <div className="rh">{b.value}</div>;
  if (b.type === "bullets") {
    const items = (b.value || "").split("\n").map((x) => x.trim()).filter(Boolean);
    return (
      <ul className="rb">
        {items.map((x, k) => <li key={k}>{x}</li>)}
      </ul>
    );
  }
  if (b.type === "highlight")
    return <div className="rhl"><strong>💡 Key Point:</strong> {b.value}</div>;
  if (b.type === "divider") return <div className="rdiv" />;
  return null;
}

export function PostCard({ post }: { post: Post }) {
  const isQuiz = post.type === "pyq" || post.type === "mcq";
  const cats = (post.cats || []).filter(Boolean);

  const hasBody = isQuiz
    ? (post.questions || []).length > 0
    : (post.blocks || []).length > 0;

  return (
    <div className="ca-post">
      <div className="cap-head">
        <div className="cap-meta">
          <span className="cap-date-pill">📅 {longDate(post.post_date)}</span>
          <TypePill type={post.type} />
          {cats.map((c) => (
            <span
              key={c}
              style={{ fontSize: ".6rem", fontWeight: 700, background: "var(--g100)", color: "var(--ink3)", padding: ".18rem .6rem", borderRadius: "100px" }}
            >
              {SUBJECT_LABELS[c] || c}
            </span>
          ))}
        </div>
        <div className="cap-heading">{post.title}</div>
        <div className="cap-author-row">
          <div className="cap-author-av">{(post.author || "T")[0]}</div>
          <span className="cap-author">By {post.author || "CSENow Team"}</span>
        </div>
      </div>

      <div className="cap-body">
        {!hasBody ? (
          <p className="rp" style={{ color: "var(--ink3)", fontStyle: "italic" }}>
            No content added.
          </p>
        ) : isQuiz ? (
          (post.questions || []).map((q, i) => <QuestionBlock key={i} q={q} i={i} />)
        ) : (
          (post.blocks || []).map((b, i) => <ContentBlock key={i} b={b} i={i} />)
        )}
      </div>

      <div className="cap-foot">
        <ShareButtons title={post.title} />
      </div>
    </div>
  );
}
