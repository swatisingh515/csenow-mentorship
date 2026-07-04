// Domain types — mirror the Supabase table shapes.

export type PostType = "ca" | "editorial" | "answer" | "essay" | "pyq" | "mcq";

export type BlockType =
  | "paragraph"
  | "heading"
  | "bullets"
  | "highlight"
  | "divider";

export interface Block {
  type: BlockType;
  value: string;
}

export interface Question {
  question: string;
  year: string;
  options: string[]; // 4 options
  correct: string; // index as string: "0".."3"
  explanation: string;
}

export interface Post {
  id: string;
  type: PostType;
  title: string;
  post_date: string; // YYYY-MM-DD
  author: string;
  cats: string[];
  blocks: Block[];
  questions: Question[];
  published: boolean;
  created_at: string;
}

export type ProgramCat = "mains" | "prelims" | "complete" | "interview";

export interface Program {
  id: string;
  name: string;
  dur: string;
  price: number;
  orig_price: number | null;
  tagline: string;
  cat: ProgramCat;
  badge: string;
  feats: string[];
  pdf_id: string | null;
  created_at: string;
}

export interface Pdf {
  id: string;
  name: string;
  file_name: string;
  size: number;
  storage_path: string;
  program_id: string | null;
  created_at: string;
}

export interface Enquiry {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  stage: string;
  message: string;
  created_at: string;
}
