"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import BlogHeader from "./BlogHeader";
import { blogs } from "./blog.data";
import { Container } from "@/components/shared/container";
import { AiBackground, useRise } from "@/components/shared/ai-ui";

const pad = (n: number) => String(n).padStart(2, "0");
const MAX_LIST = 4;

export default function BlogSection() {
  const rise = useRise();

  const lead = blogs.find((b) => b.featured) ?? blogs[0];
  const rest = blogs.filter((b) => b.id !== lead?.id).slice(0, MAX_LIST);

  if (!lead) return null;

  return (
    <section
      aria-label="Latest articles"
      className="relative isolate overflow-hidden py-12 sm:py-16 lg:py-14 xl:py-20"
    >
      <AiBackground />

      <Container className="relative">
        <div className="px-4 sm:px-6 lg:px-0">
          <BlogHeader />

          <div className="mt-8 grid gap-10 sm:mt-10 lg:mt-9 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-x-8 xl:mt-12 xl:gap-x-14">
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
                  <span aria-hidden="true" className="size-1 rounded-full bg-border" />
                  <span>{lead.publishedAt}</span>
                  <span aria-hidden="true" className="size-1 rounded-full bg-border" />
                  <span>{lead.readingTime}</span>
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
                    By <span className="font-semibold text-foreground">{lead.author}</span>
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
                        <span aria-hidden="true" className="size-1 rounded-full bg-border" />
                        <span>{blog.readingTime}</span>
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
                Discover expert insights, development tips and technology trends.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}