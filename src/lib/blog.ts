// import type { BlogPost } from "@/types/blog";
// import type { Blog } from "@/components/sections/home/blog/blog.data";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL ??
//   "http://localhost:4000/api/v1";

// interface ApiListResponse<T> {
//   success: boolean;
//   message: string;
//   data: T[];
//   meta?: {
//     page: number;
//     limit: number;
//     total: number;
//     totalPages: number;
//   };
// }

// interface ApiSingleResponse<T> {
//   success: boolean;
//   message: string;
//   data: T;
// }

// /* ──────────────────────────── QUERIES ──────────────────────────── */

// export async function getAllPosts(): Promise<BlogPost[]> {
//   try {
//     const res = await fetch(`${API_URL}/posts?limit=100`, {
//       next: { revalidate: 60 },
//     });

//     if (!res.ok) {
//       console.error("Failed to fetch posts:", res.status);
//       return [];
//     }

//     const json = (await res.json()) as ApiListResponse<BlogPost>;

//     return json.data ?? [];
//   } catch (err) {
//     console.error("Error fetching blog posts:", err);
//     return [];
//   }
// }

// export async function getFeaturedPost(): Promise<
//   BlogPost | undefined
// > {
//   const posts = await getAllPosts();

//   if (posts.length === 0) {
//     return undefined;
//   }

//   const featured = posts.find(
//     (post) =>
//       (post as BlogPost & { featured?: boolean }).featured === true,
//   );

//   return featured ?? posts[0];
// }

// export async function getPostBySlug(
//   slug: string,
// ): Promise<BlogPost | undefined> {
//   try {
//     const res = await fetch(
//       `${API_URL}/posts/slug/${slug}`,
//       {
//         next: { revalidate: 60 },
//       },
//     );

//     if (!res.ok) {
//       if (res.status === 404) {
//         return undefined;
//       }

//       console.error("Failed to fetch post:", res.status);
//       return undefined;
//     }

//     const json =
//       (await res.json()) as ApiSingleResponse<BlogPost>;

//     return json.data;
//   } catch (err) {
//     console.error("Error fetching blog post:", err);
//     return undefined;
//   }
// }

// export async function getCategories(): Promise<string[]> {
//   try {
//     const posts = await getAllPosts();

//     const categories = Array.from(
//       new Set(posts.map((post) => post.category)),
//     );

//     return ["All", ...categories];
//   } catch (err) {
//     console.error("Error fetching categories:", err);
//     return ["All"];
//   }
// }

// export async function getRelatedPosts(
//   post: BlogPost,
//   limit = 3,
// ): Promise<BlogPost[]> {
//   try {
//     const res = await fetch(
//       `${API_URL}/posts?category=${encodeURIComponent(
//         post.category,
//       )}&limit=${limit + 1}`,
//       {
//         next: { revalidate: 60 },
//       },
//     );

//     if (!res.ok) {
//       return [];
//     }

//     const json =
//       (await res.json()) as ApiListResponse<BlogPost>;

//     const posts = json.data ?? [];

//     return posts
//       .filter((item) => item.id !== post.id)
//       .slice(0, limit);
//   } catch (err) {
//     console.error("Error fetching related posts:", err);
//     return [];
//   }
// }

// /* ──────────────────────────── HELPERS ──────────────────────────── */

// export function slugifyHeading(text: string): string {
//   return text
//     .toLowerCase()
//     .replace(/[^a-z0-9]+/g, "-")
//     .replace(/(^-|-$)/g, "");
// }

// export function formatDate(date: string): string {
//   return new Intl.DateTimeFormat("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   }).format(new Date(date));
// }

// /* ──────────────────────────── CARD MAPPER ──────────────────────────── */

// export function toBlogCardData(post: BlogPost): Blog {
//   return {
//     id: Number(post.id),

//     title: post.title,

//     description: post.excerpt,

//     // IMPORTANT:
//     // BlogPost.coverImage is an object.
//     // BlogCard.image expects a string URL.
//     image: post.coverImage.url,

//     href: `/blog/${post.slug}`,

//     category: post.category,

//     author: post.author.name,

//     publishedAt: formatDate(post.publishedAt),

//     readingTime: `${post.readTime ?? 5} min read`,

//     featured: post.featured ?? false,
//   };
// }

import type { BlogPost } from "@/types/blog";
import type { Blog } from "@/components/sections/home/blog/blog.data";

import { unstable_cache } from "next/cache";

import { getPostBySlugInternal, listPosts } from "@/server/internal";

/** Admin mutation-er por ei tag expire hoy, tai public page instant update hoy. */
export const BLOG_TAG = "blogs";

/** Tag expire na hole-o (ba scheduled post time hole) auto refresh. */
const REVALIDATE_SECONDS = 60;

interface ApiListResponse<T> {
  success: boolean;
  message: string;
  data: T[];
}

interface ApiSingleResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

const cacheOpts = { tags: [BLOG_TAG], revalidate: REVALIDATE_SECONDS };

/* Data comes straight from the in-app API (no HTTP call, no separate server). */
const fetchPostList = unstable_cache(
  async (query: Record<string, string>): Promise<BlogPost[]> => {
    const res = await listPosts<ApiListResponse<BlogPost>>(query);
    if (!res.ok) {
      console.error("Failed to fetch posts:", res.status);
      return [];
    }
    return res.json?.data ?? [];
  },
  ["blog-post-list"],
  cacheOpts,
);

const fetchPostBySlug = unstable_cache(
  async (slug: string): Promise<BlogPost | null> => {
    const res = await getPostBySlugInternal<ApiSingleResponse<BlogPost>>(slug);
    if (!res.ok) {
      if (res.status !== 404) console.error("Failed to fetch post:", res.status);
      return null;
    }
    return res.json?.data ?? null;
  },
  ["blog-post-by-slug"],
  cacheOpts,
);

/* ──────────────────────────── QUERIES ──────────────────────────── */

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const posts = await fetchPostList({ limit: "100" });
    const now = Date.now();

    // Scheduled (future) post public page e dekhabe na, newest first
    return posts
      .filter((post) => new Date(post.publishedAt).getTime() <= now)
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() -
          new Date(a.publishedAt).getTime(),
      );
  } catch (err) {
    console.error("Error fetching blog posts:", err);
    return [];
  }
}

export async function getFeaturedPost(): Promise<BlogPost | undefined> {
  const posts = await getAllPosts();

  if (posts.length === 0) return undefined;

  const featured = posts.find(
    (post) => (post as BlogPost & { featured?: boolean }).featured === true,
  );

  return featured ?? posts[0];
}

export async function getPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  try {
    return (await fetchPostBySlug(slug)) ?? undefined;
  } catch (err) {
    console.error("Error fetching blog post:", err);
    return undefined;
  }
}

export async function getCategories(): Promise<string[]> {
  const posts = await getAllPosts();
  const categories = Array.from(new Set(posts.map((post) => post.category)));
  return ["All", ...categories];
}

export async function getRelatedPosts(
  post: BlogPost,
  limit = 3,
): Promise<BlogPost[]> {
  try {
    const posts = await fetchPostList({ category: post.category, limit: String(limit + 1) });
    const now = Date.now();

    return posts
      .filter(
        (item) =>
          item.id !== post.id && new Date(item.publishedAt).getTime() <= now,
      )
      .slice(0, limit);
  } catch (err) {
    console.error("Error fetching related posts:", err);
    return [];
  }
}

/* ──────────────────────────── HELPERS ──────────────────────────── */

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

/* ──────────────────────────── CARD MAPPER ──────────────────────────── */

export function toBlogCardData(post: BlogPost): Blog {
  return {
    // Mongo id hex string, Number() korle NaN hoy. Tai string-i pass kori.
    // Better fix: blog.data.ts e `id: string | number` kore nao.
    id: post.id as unknown as number,
    title: post.title,
    description: post.excerpt,
    image: post.coverImage.url,
    href: `/blog/${post.slug}`,
    category: post.category,
    author: post.author.name,
    publishedAt: formatDate(post.publishedAt),
    readingTime: `${post.readTime ?? 5} min read`,
    featured: post.featured ?? false,
  };
}