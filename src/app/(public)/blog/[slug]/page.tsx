import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/shared/container";
import ReadingProgressBar from "@/components/sections/blog-details/ReadingProgressBar";
import ArticleHero from "@/components/sections/blog-details/ArticleHero";
import TableOfContents from "@/components/sections/blog-details/TableOfContents";
import ArticleContent from "@/components/sections/blog-details/ArticleContent";
import ShareSidebar from "@/components/sections/blog-details/ShareSidebar";
import AuthorCard from "@/components/sections/blog-details/AuthorCard";
import RelatedPosts from "@/components/sections/blog-details/RelatedPosts";
import BlogNewsletterCTA from "@/components/sections/blog/BlogNewsletterCTA";

import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const posts = await getAllPosts();

    if (!Array.isArray(posts)) {
      return [];
    }

    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (err) {
    console.error("generateStaticParams error:", err);
    return [];
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,

    openGraph: {
      title: post.title,
      description: post.excerpt,

      // IMPORTANT:
      // coverImage is an object, so use .url
      images: [
        {
          url: post.coverImage.url,
          width: post.coverImage.width,
          height: post.coverImage.height,
          alt: post.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage.url],
    },
  };
}

export default async function BlogDetailsPage({
  params,
}: PageProps) {
  const { slug } = await params;

  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const related = await getRelatedPosts(post);

  const content =
    Array.isArray(post.content) && post.content.length > 0
      ? post.content
      : [
          {
            type: "paragraph" as const,
            text: post.excerpt,
          },
        ];

  return (
    <>
      <ReadingProgressBar />

      <ArticleHero post={post} />

      <Container className="py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_3fr_1fr] lg:gap-10">
          <aside className="hidden lg:block">
            <TableOfContents content={content} />
          </aside>

          <article className="min-w-0">
            <ArticleContent content={content} />

            <div className="mt-10 flex flex-wrap gap-2 border-y border-border py-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-border"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-8 lg:hidden">
              <ShareSidebar title={post.title} />
            </div>

            <div className="mt-10">
              <AuthorCard author={post.author} />
            </div>
          </article>

          <aside className="hidden lg:block">
            <ShareSidebar title={post.title} />
          </aside>
        </div>

        <div className="mt-20">
          <RelatedPosts posts={related} />
        </div>
      </Container>

      <BlogNewsletterCTA />
    </>
  );
}