import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";

import { Container } from "@/components/shared/container";
import BlogToc from "@/components/sections/blog/BlogToc";
import ReadingProgress from "@/components/sections/blog/ReadingProgress";
import RelatedPosts from "@/components/sections/blog/RelatedPosts";
import RichTextContent from "@/components/sections/blog/RichTextContent";
import ShareButtons from "@/components/sections/blog/ShareButtons";
import { Badge } from "@/components/ui/badge";
import { formatDate, getPostBySlug } from "@/lib/blog";
import { buildToc } from "@/lib/utils/richText";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return { title: "Post not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage?.url ? [post.coverImage.url] : [],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const { html, items } = buildToc(post.description ?? "");
  const hasToc = items.length > 0;

  return (
    <article>
      <ReadingProgress />

      {/* ───────── Full-width banner ───────── */}
      <header className="relative isolate flex min-h-[460px] items-end overflow-hidden bg-primary lg:min-h-[480px] lap:min-h-[560px] desk:min-h-[640px]">
        {post.coverImage?.url && (
          <Image
            src={post.coverImage.url}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover"
          />
        )}

        {/* Readability layers */}
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-primary via-primary/55 to-primary/10" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary/60 via-transparent to-transparent" />

        {/* Decorative accent */}
        <div
          aria-hidden
          className="absolute -right-24 -top-24 -z-10 size-96 rounded-full bg-secondary/20 blur-3xl"
        />

        {/* Back to blog — pinned to the top of the banner */}
        <div className="absolute inset-x-0 top-0 z-10 pt-24 lg:pt-16 lap:pt-20 desk:pt-28">
          <Container>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to blog
            </Link>
          </Container>
        </div>

        <Container className="w-full pb-14 pt-44 lg:pb-12 lap:pb-16 desk:pb-20">
          <div className="max-w-4xl">
            <Badge variant="secondary" className="h-7 w-fit px-4 text-[13px]">
              {post.category}
            </Badge>

            <h1 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-primary-foreground sm:text-4xl lg:text-[2.6rem] lap:text-[3.1rem] desk:text-6xl">
              {post.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/75 lg:text-[15px] lap:text-base desk:text-lg">
              {post.excerpt}
            </p>
          </div>

          {/* Meta strip */}
          <div className="mt-10 inline-flex max-w-full flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-bold text-white">
                {post.author.initials}
              </span>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-white">{post.author.name}</p>
                <p className="text-xs text-white/60">{post.author.role}</p>
              </div>
            </div>

            <span className="hidden h-8 w-px bg-white/20 sm:block" aria-hidden />

            <span className="inline-flex items-center gap-2 text-sm text-white/80">
              <CalendarDays className="size-4 text-secondary" aria-hidden />
              {formatDate(post.publishedAt)}
            </span>

            {post.readTime ? (
              <span className="inline-flex items-center gap-2 text-sm text-white/80">
                <Clock3 className="size-4 text-secondary" aria-hidden />
                {post.readTime} min read
              </span>
            ) : null}
          </div>
        </Container>
      </header>

      {/* ───────── Body: contents | article | share ───────── */}
      <Container>
        <div
          className={
            hasToc
              ? "mt-10 grid gap-8 lg:mt-10 lap:mt-12 desk:mt-16 lg:grid-cols-[240px_minmax(0,1fr)_56px] lg:gap-12"
              : "mt-10 grid gap-8 lg:mt-10 lap:mt-12 desk:mt-16 lg:grid-cols-[minmax(0,1fr)_56px] lg:gap-12"
          }
        >
          {/* Left: sticky contents */}
          {hasToc && (
            <aside className="lg:sticky lg:top-24 lg:self-start">
              <BlogToc items={items} />
            </aside>
          )}

          {/* Center: article */}
          <div className="mx-auto min-w-0 w-full max-w-3xl">
            <RichTextContent
              html={html}
              className="[&_h1]:scroll-mt-28 [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28"
            />

            {post.tags.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-2 border-t pt-6" aria-label="Tags">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <Badge variant="secondary">{tag}</Badge>
                  </li>
                ))}
              </ul>
            )}

            {/* Mobile share row */}
            <div className="mt-8 border-t pt-6 lg:hidden">
              <ShareButtons title={post.title} orientation="horizontal" />
            </div>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border bg-card p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary/15 text-sm font-semibold text-secondary">
                {post.author.initials}
              </span>
              <div className="min-w-0">
                <p className="font-semibold">{post.author.name}</p>
                <p className="text-sm text-muted-foreground">{post.author.role}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {post.author.bio}
                </p>
              </div>
            </div>
          </div>

          {/* Right: sticky share rail (desktop) */}
          <aside className="hidden lg:sticky lg:top-24 lg:block lg:self-start">
            <ShareButtons title={post.title} orientation="vertical" />
          </aside>
        </div>
      </Container>

      {/* ───────── Related posts (same category) ───────── */}
      <RelatedPosts currentId={post.id} category={post.category} />
    </article>
  );
}