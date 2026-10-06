"use server";

import { revalidatePath, updateTag } from "next/cache";

/** Admin create/update/delete-er por call hoy. Slug change hole old + new dutoi pass koro. */
export async function revalidateBlog(...slugs: Array<string | undefined>) {
  updateTag("blogs");

  revalidatePath("/blog");
  revalidatePath("/");

  for (const slug of new Set(slugs)) {
    if (slug) revalidatePath(`/blog/${slug}`);
  }
}