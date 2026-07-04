import type { PostType } from "./types";

// Category / post-type metadata (ported from `CM` in the original file).
export const CM: Record<
  PostType,
  { l: string; ic: string; cls: string }
> = {
  ca: { l: "Daily CA", ic: "📰", cls: "ctb-ca" },
  pyq: { l: "PYQ", ic: "📋", cls: "ctb-pyq" },
  mcq: { l: "Daily MCQ", ic: "🎯", cls: "ctb-mcq" },
  editorial: { l: "Editorial", ic: "✍️", cls: "ctb-ed" },
  answer: { l: "Answer Writing", ic: "📝", cls: "ctb-ans" },
  essay: { l: "Essay", ic: "🖊️", cls: "ctb-essay" },
};

export function typeMeta(t: string) {
  return CM[t as PostType] ?? { l: t, ic: "📌", cls: "ctb-notes" };
}

// Sub-tabs shown on the Current Affairs page.
export const CA_TABS: { tab: string; label: string }[] = [
  { tab: "all", label: "📚 All" },
  { tab: "ca", label: "📰 Daily CA" },
  { tab: "editorial", label: "✍️ Editorial" },
  { tab: "mcq", label: "🎯 Daily MCQ" },
  { tab: "pyq", label: "📋 PYQ" },
  { tab: "answer", label: "📝 Answer Writing" },
  { tab: "essay", label: "🖊️ Essay" },
];

// Post types available in the admin editor.
export const POST_TYPES: {
  type: PostType;
  ic: string;
  h: string;
  p: string;
}[] = [
  { type: "ca", ic: "📰", h: "Daily Current Affairs", p: "Today's CA from The Hindu, PIB etc." },
  { type: "pyq", ic: "📋", h: "PYQ Practice", p: "Previous year questions with answers" },
  { type: "editorial", ic: "✍️", h: "Editorial Analysis", p: "Breakdown of important editorials" },
  { type: "mcq", ic: "🎯", h: "Daily MCQ", p: "Practice MCQs for Prelims" },
  { type: "answer", ic: "📝", h: "Answer Writing", p: "Mains answer examples & tips" },
  { type: "essay", ic: "🖊️", h: "Essay", p: "Essay tips, examples & analysis" },
];

// Subject tags for posts.
export const SUBJECT_TAGS: { c: string; label: string }[] = [
  { c: "polity", label: "🏛️ Polity" },
  { c: "economy", label: "💹 Economy" },
  { c: "environment", label: "🌿 Environment" },
  { c: "ir", label: "🌐 Int. Relations" },
  { c: "geography", label: "🗺️ Geography" },
  { c: "science", label: "🔬 Science" },
  { c: "history", label: "📜 History" },
  { c: "ethics", label: "⚖️ Ethics" },
  { c: "society", label: "👥 Society" },
  { c: "strategy", label: "🎯 Strategy" },
];

export const SUBJECT_LABELS: Record<string, string> = Object.fromEntries(
  SUBJECT_TAGS.map((t) => [t.c, t.label.replace(/^\S+\s/, "")]),
);

export const THUMB_COLORS = ["cpt1", "cpt2", "cpt3", "cpt4", "cpt5"];
export const PG_TOPS = ["pb1", "pb2", "pb3", "pb4"];
export const PG_ICS = ["🎯", "🏆", "🌱", "🎙️"];

export const AUTHORS = ["Avinash", "Ankur", "CSENow Team"];

// External channels reused across the site.
export const LINKS = {
  telegram: "https://t.me/CSEnow",
  enquiry: "https://t.me/CSEnow_Enquiry",
  sociology: "https://t.me/Sociology_CurrentAffairs",
  youtube: "https://youtube.com/@csenow",
};
