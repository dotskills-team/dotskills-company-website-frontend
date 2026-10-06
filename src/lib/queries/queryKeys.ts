import type { BlogPostFilters } from "@/types/blog";

/* Built from standalone functions (no self-reference => no circular type errors) */

const blogAll = ["blog"] as const;
const blogLists = () => [...blogAll, "list"] as const;
const blogDetails = () => [...blogAll, "detail"] as const;
const blogSlugs = () => [...blogDetails(), "slug"] as const;

export const queryKeys = {
  blog: {
    all: blogAll,
    lists: blogLists,
    list: (filters: BlogPostFilters) => [...blogLists(), filters] as const,
    details: blogDetails,
    detail: (id: string) => [...blogDetails(), id] as const,
    slugs: blogSlugs,
    slug: (slug: string) => [...blogSlugs(), slug] as const,
  },
  session: {
    me: () => ["session", "me"] as const,
  },
};