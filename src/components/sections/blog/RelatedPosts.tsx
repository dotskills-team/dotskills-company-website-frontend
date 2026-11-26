import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import BlogCard from "@/components/sections/home/blog/BlogCard";
import { getAllPosts } from "@/lib/blog";

interface RelatedPostsProps {
  currentId: string;
  category: string;
  limit?: number;
}

export default async function RelatedPosts({
  currentId,
  category,
  limit = 3,
}: RelatedPostsProps) {
  const posts = await getAllPosts();

  const related = posts
    .filter((post) => post.category === category && post.id !== currentId)
    .slice(0, limit);

  if (related.length === 0) return null;

  return (
    <section
      aria-labelledby="related-posts-heading"
      className="mt-20 border-t bg-muted/30 py-16 lg:mt-16 lap:mt-20 desk:mt-28 lg:py-14 lap:py-16 desk:py-20"
    >
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              {category}
            </p>
            <h2
              id="related-posts-heading"
              className="mt-2 text-2xl font-bold tracking-tight md:text-3xl"
            >
              Related articles
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary"
          >
            View all articles
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:gap-8">
          {related.map((post) => (
            <div key={post.id} className="mx-auto w-full max-w-md lg:max-w-none">
              <BlogCard
                blog={{
                  id: Number(post.id) || 0,
                  title: post.title,
                  description: post.excerpt,
                  image: post.coverImage.url,
                  href: `/blog/${post.slug}`,
                  category: post.category,
                  author: post.author.name,
                  publishedAt: new Date(post.publishedAt).toLocaleDateString(
                    "en-US",
                    { month: "long", day: "numeric", year: "numeric" },
                  ),
                  readingTime: `${post.readTime ?? 5} min read`,
                  featured: post.featured ?? false,
                }}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}