import type { BlogPost } from "@/types/blog";
import type { Blog } from "@/components/sections/home/blog/blog.data";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

interface ApiListResponse<T> {
  success: boolean;
  message: string;
  data: T[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface ApiSingleResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

/* ──────────────────────────── QUERIES ──────────────────────────── */

export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${API_URL}/posts?limit=100`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error("Failed to fetch posts:", res.status);
      return [];
    }

    const json = (await res.json()) as ApiListResponse<BlogPost>;
    return json.data ?? [];
  } catch (err) {
    console.error("Error fetching blog posts:", err);
    return [];
  }
}

export async function getFeaturedPost(): Promise<BlogPost | undefined> {
  const posts = await getAllPosts();
  if (posts.length === 0) return undefined;

  // Backend এ `featured` field না থাকলে প্রথম post return করুন
  // অথবা চাইলে backend এ featured field যোগ করুন
  const featured = posts.find(
    (p) => (p as BlogPost & { featured?: boolean }).featured === true,
  );
  return featured ?? posts[0];
}

export async function getPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  try {
    const res = await fetch(`${API_URL}/posts/slug/${slug}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      if (res.status === 404) return undefined;
      console.error("Failed to fetch post:", res.status);
      return undefined;
    }

    const json = (await res.json()) as ApiSingleResponse<BlogPost>;
    return json.data;
  } catch (err) {
    console.error("Error fetching blog post:", err);
    return undefined;
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    const posts = await getAllPosts();
    const categories = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...categories];
  } catch (err) {
    console.error("Error fetching categories:", err);
    return ["All"];
  }
}

export async function getRelatedPosts(
  post: BlogPost,
  limit = 3,
): Promise<BlogPost[]> {
  try {
    // একই category এর posts খুঁজুন
    const res = await fetch(
      `${API_URL}/posts?category=${encodeURIComponent(post.category)}&limit=${limit + 1}`,
      { next: { revalidate: 60 } },
    );

    if (!res.ok) return [];

    const json = (await res.json()) as ApiListResponse<BlogPost>;
    const posts = json.data ?? [];

    // নিজের post বাদ দিন
    return posts.filter((p) => p.id !== post.id).slice(0, limit);
  } catch (err) {
    console.error("Error fetching related posts:", err);
    return [];
  }
}

/* ──────────────────────────── HELPERS ──────────────────────────── */

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function toBlogCardData(post: BlogPost): Blog {
  return {
    id: Number(post.id),
    title: post.title,
    description: post.excerpt,
    image: post.coverImage,
    href: `/blog/${post.slug}`,
    category: post.category,
    author: post.author.name,
    publishedAt: formatDate(post.publishedAt),
    readingTime: `5 min read`, // Backend এ `readTime` field না থাকলে default
    featured: false, // Backend এ `featured` field না থাকলে default
  };
}