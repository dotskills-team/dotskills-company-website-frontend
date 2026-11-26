"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Loader2, RotateCw } from "lucide-react";

import BlogHeader from "./BlogHeader";
import { Container } from "@/components/shared/container";
import { AiBackground, useRise } from "@/components/shared/ai-ui";
import { useBlogPosts } from "@/lib/queries/blog.queries";
import { getErrorMessage } from "@/lib/api/errors";
import type { BlogPost } from "@/types/blog";

/* ═════════════ Config ═════════════ */

/** Public blog detail route. Change this if your route is different (e.g. "/blogs"). */
const BLOG_BASE_PATH = "/blog";

const MAX_LIST = 4;
/** 1 lead + MAX_LIST. Extra 1 so a featured post still shows up if it isn't the newest. */
const FETCH_LIMIT = MAX_LIST + 2;

const pad = (n: number) => String(n).padStart(2, "0");

/* ═════════════ API post → card data ═════════════ */

interface CardPost {
  id: string;
  href: string;
  image: string;
  title: string;
  category: string;
  publishedAt: string;
  readingTime: string | null;
  author: string;
  description: string;
  featured: boolean;
}

function toCardPost(post: BlogPost): CardPost {
  return {
    id: post.id,
    href: `${BLOG_BASE_PATH}/${post.slug}`,
    image: post.coverImage.url,
    title: post.title,
    category: post.category,
    publishedAt: new Date(post.publishedAt).toLocaleDateString("en-US", {
      dateStyle: "medium",
    }),
    readingTime: post.readTime ? `${post.readTime} min read` : null,
    author: post.author.name,
    description: post.excerpt,
    featured: Boolean(post.featured),
  };
}

/* ═════════════ Small dot separator ═════════════ */

function Dot() {
  return (
    <span aria-hidden="true" className="size-1 rounded-full bg-border" />
  );
}

/* ═════════════ Loading skeleton (same layout) ═════════════ */

function BlogListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading articles"
      className="mt-8 grid gap-10 sm:mt-10 lg:mt-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-8 xl:mt-8 lap:mt-10 desk:mt-12 xl:gap-x-14"
    >
      {/* lead */}
      <div className="min-w-0 animate-pulse">
        <div className="aspect-[16/10] rounded-xl bg-muted sm:rounded-2xl" />
        <div className="mt-5 space-y-3 sm:mt-6">
          <div className="h-3 w-1/2 rounded bg-muted" />
          <div className="h-7 w-5/6 rounded bg-muted" />
          <div className="h-3 w-full rounded bg-muted" />
          <div className="h-3 w-2/3 rounded bg-muted" />
        </div>
      </div>

      {/* list */}
      <div className="min-w-0 animate-pulse">
        <div className="border-b border-border pb-3">
          <div className="h-3 w-24 rounded bg-muted" />
        </div>
        {Array.from({ length: MAX_LIST }).map((_, i) => (
          <div
            key={i}
            className="flex items-center gap-4 border-b border-border py-5"
          >
            <div className="h-3 w-6 rounded bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-2.5 w-1/3 rounded bg-muted" />
              <div className="h-4 w-5/6 rounded bg-muted" />
              <div className="h-2.5 w-1/4 rounded bg-muted" />
            </div>
            <div className="size-16 shrink-0 rounded-lg bg-muted sm:size-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═════════════ Error fallback ═════════════ */

function BlogListError({
  message,
  onRetry,
  retrying,
}: {
  message: string;
  onRetry: () => void;
  retrying: boolean;
}) {
  return (
    <div
      role="alert"
      className="mt-8 flex flex-col items-center rounded-2xl border border-border bg-card/60 px-6 py-14 text-center sm:mt-10"
    >
      <p className="text-base font-semibold text-foreground">
        Couldn&apos;t load articles
      </p>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{message}</p>

      <button
        type="button"
        onClick={onRetry}
        disabled={retrying}
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-muted disabled:pointer-events-none disabled:opacity-60"
      >
        {retrying ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <RotateCw className="size-4" />
        )}
        {retrying ? "Retrying..." : "Try again"}
      </button>
    </div>
  );
}

/* ═════════════ Section ═════════════ */

export default function BlogSection() {
  const rise = useRise();

  const { data, isLoading, isError, error, refetch, isFetching } =
    useBlogPosts({ page: 1, limit: FETCH_LIMIT });

  const blogs = (data?.data ?? []).map(toCardPost);

  const lead = blogs.find((b) => b.featured) ?? blogs[0];
  const rest = blogs.filter((b) => b.id !== lead?.id).slice(0, MAX_LIST);

  // Nothing to show (and nothing failed): hide the whole section
  if (!isLoading && !isError && !lead) return null;

  return (
    <section
      aria-label="Latest articles"
      className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-14 xl:py-14 lap:py-16 desk:py-20"
    >
      <AiBackground />

      <Container className="relative">
        <div className="px-4 sm:px-6 lg:px-0">
          <BlogHeader />

          {isLoading ? (
            <BlogListSkeleton />
          ) : isError ? (
            <BlogListError
              message={getErrorMessage(error)}
              onRetry={() => void refetch()}
              retrying={isFetching}
            />
          ) : lead ? (
            <div className="mt-8 grid gap-10 sm:mt-10 lg:mt-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-8 xl:mt-8 lap:mt-10 desk:mt-12 xl:gap-x-14">
              {/* LEAD ARTICLE */}
              <motion.article
                {...rise(0, 20)}
                className="group relative min-w-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-muted ring-1 ring-border sm:rounded-2xl">
                  <Image
                    src={lead.image}
                    alt={lead.title}
                    fill
                    sizes="(min-width: 1280px) 45vw, (min-width: 1024px) 50vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 text-[11px] font-semibold text-foreground backdrop-blur-md sm:left-4 sm:top-4 sm:text-xs">
                    {lead.featured ? "Featured" : "Latest"}
                  </span>
                </div>

                <div className="mt-5 sm:mt-6">
                  <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">
                    <span className="text-secondary">{lead.category}</span>
                    <Dot />
                    <span>{lead.publishedAt}</span>
                    {lead.readingTime && (
                      <>
                        <Dot />
                        <span>{lead.readingTime}</span>
                      </>
                    )}
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-secondary sm:text-2xl lg:text-[1.5rem] xl:text-3xl">
                    <Link
                      href={lead.href}
                      className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-secondary/60"
                    >
                      {lead.title}
                    </Link>
                  </h3>

                  <p className="mt-3 line-clamp-3 max-w-2xl text-[13px] leading-6 text-muted-foreground sm:text-sm sm:leading-7 xl:text-[15px]">
                    {lead.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
                    <span className="truncate text-xs text-muted-foreground">
                      By{" "}
                      <span className="font-semibold text-foreground">
                        {lead.author}
                      </span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-foreground transition-colors group-hover:text-secondary sm:text-sm">
                      Read article
                      <ArrowRight
                        className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </motion.article>

              {/* ARTICLE LIST */}
              <div className="min-w-0">
                <div className="flex items-center justify-between border-b border-foreground/80 pb-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-foreground sm:text-xs">
                    More to read
                  </p>
                  <p className="font-mono text-[11px] tabular-nums text-muted-foreground sm:text-xs">
                    {pad(rest.length)} articles
                  </p>
                </div>

                <ul>
                  {rest.map((blog, index) => (
                    <motion.li
                      key={blog.id}
                      {...rise(index * 0.06, 16)}
                      className="group relative flex items-center gap-3 border-b border-border py-4 transition-colors hover:bg-secondary/[0.03] sm:gap-5 sm:py-5 lg:gap-4 lg:py-3.5 xl:gap-5 xl:py-5"
                    >
                      <span className="w-6 shrink-0 self-start pt-1 font-mono text-[11px] font-bold tabular-nums text-muted-foreground transition-colors group-hover:text-secondary sm:w-8 sm:text-xs">
                        {pad(index + 2)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-x-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:text-[11px]">
                          <span className="text-secondary">{blog.category}</span>
                          {blog.readingTime && (
                            <>
                              <Dot />
                              <span>{blog.readingTime}</span>
                            </>
                          )}
                        </p>

                        <h3 className="mt-1.5 text-base font-bold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-secondary sm:text-lg lg:text-[1.0625rem] xl:text-xl">
                          <Link
                            href={blog.href}
                            className="line-clamp-2 outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-secondary/60"
                          >
                            {blog.title}
                          </Link>
                        </h3>

                        <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">
                          {blog.publishedAt}
                        </p>
                      </div>

                      <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted sm:size-20 lg:size-16 xl:size-20">
                        <Image
                          src={blog.image}
                          alt=""
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-110"
                        />
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="hidden size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-secondary sm:block"
                      />
                    </motion.li>
                  ))}
                </ul>

                <p className="mt-4 text-xs leading-5 text-muted-foreground">
                  Discover expert insights, development tips and technology
                  trends.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}