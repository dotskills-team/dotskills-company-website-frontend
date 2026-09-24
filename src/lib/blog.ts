import type { BlogPost } from "@/types/blog";
import type { Blog } from "@/components/sections/home/blog/blog.data";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:4000/api/v1";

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

export async function getFeaturedPost(): Promise<
  BlogPost | undefined
> {
  const posts = await getAllPosts();

  if (posts.length === 0) {
    return undefined;
  }

  const featured = posts.find(
    (post) =>
      (post as BlogPost & { featured?: boolean }).featured === true,
  );

  return featured ?? posts[0];
}

export async function getPostBySlug(
  slug: string,
): Promise<BlogPost | undefined> {
  try {
    const res = await fetch(
      `${API_URL}/posts/slug/${slug}`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) {
      if (res.status === 404) {
        return undefined;
      }

      console.error("Failed to fetch post:", res.status);
      return undefined;
    }

    const json =
      (await res.json()) as ApiSingleResponse<BlogPost>;

    return json.data;
  } catch (err) {
    console.error("Error fetching blog post:", err);
    return undefined;
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    const posts = await getAllPosts();

    const categories = Array.from(
      new Set(posts.map((post) => post.category)),
    );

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
    const res = await fetch(
      `${API_URL}/posts?category=${encodeURIComponent(
        post.category,
      )}&limit=${limit + 1}`,
      {
        next: { revalidate: 60 },
      },
    );

    if (!res.ok) {
      return [];
    }

    const json =
      (await res.json()) as ApiListResponse<BlogPost>;

    const posts = json.data ?? [];

    return posts
      .filter((item) => item.id !== post.id)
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
    id: Number(post.id),

    title: post.title,

    description: post.excerpt,

    // IMPORTANT:
    // BlogPost.coverImage is an object.
    // BlogCard.image expects a string URL.
    image: post.coverImage.url,

    href: `/blog/${post.slug}`,

    category: post.category,

    author: post.author.name,

    publishedAt: formatDate(post.publishedAt),

    readingTime: `${post.readTime ?? 5} min read`,

    featured: post.featured ?? false,
  };
}