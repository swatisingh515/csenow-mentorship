"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { serviceClient } from "@/lib/supabase/server";
import type { Block, PostType, Question } from "@/lib/types";

export type SaveResult = { ok: boolean; error?: string };

export interface NewPostInput {
  type: PostType;
  title: string;
  post_date: string;
  author: string;
  cats: string[];
  blocks: Block[];
  questions: Question[];
}

function revalidatePublic() {
  revalidatePath("/");
  revalidatePath("/current-affairs");
}

export async function createPost(input: NewPostInput): Promise<SaveResult> {
  await requireAdmin();

  const title = (input.title || "").trim();
  if (!title) return { ok: false, error: "Please enter a title." };
  if (!input.post_date) return { ok: false, error: "Please select a date." };

  const isQuiz = input.type === "pyq" || input.type === "mcq";
  if (isQuiz) {
    if (!input.questions.length || !input.questions[0].question.trim()) {
      return { ok: false, error: "Enter at least one question." };
    }
  } else if (!input.blocks.length) {
    return { ok: false, error: "Add at least one content block." };
  }

  try {
    const sb = serviceClient();
    const { error } = await sb.from("posts").insert({
      type: input.type,
      title,
      post_date: input.post_date,
      author: input.author || "CSENow Team",
      cats: input.cats || [],
      blocks: isQuiz ? [] : input.blocks,
      questions: isQuiz ? input.questions : [],
      published: true,
    });
    if (error) return { ok: false, error: error.message };
    revalidatePublic();
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to publish." };
  }
}

export async function deletePost(id: string): Promise<SaveResult> {
  await requireAdmin();
  try {
    const sb = serviceClient();
    const { error } = await sb.from("posts").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidatePublic();
    revalidatePath("/admin");
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Failed to delete." };
  }
}
