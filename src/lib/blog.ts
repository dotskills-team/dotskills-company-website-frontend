import { blogPosts } from "@/data/blog-posts.data";
import type { BlogPost } from "@/types/blog";
import type { Blog } from "@/components/sections/home/blog/blog.data";

export function getAllPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getFeaturedPost(): BlogPost | undefined {
  return getAllPosts().find((post) => post.featured) ?? getAllPosts()[0];
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getCategories(): string[] {
  const set = new Set(blogPosts.map((post) => post.category));
  return ["All", ...Array.from(set)];
}

export function getRelatedPosts(post: BlogPost, limit = 3): BlogPost[] {
  return getAllPosts()
    .filter((p) => p.id !== post.id)
    .sort((a, b) => {
      const aScore = a.category === post.category ? 1 : 0;
      const bScore = b.category === post.category ? 1 : 0;
      return bScore - aScore;
    })
    .slice(0, limit);
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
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

/**
 * Adapts a rich BlogPost into the flat `Blog` shape the homepage's
 * BlogCard/BlogSection already expect, so the full blog system and the
 * homepage teaser carousel render from one canonical dataset instead of
 * two copies that could drift apart.
 */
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
    readingTime: `${post.readTime} min read`,
    featured: post.featured,
  };
}
