"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  User2,
} from "lucide-react";

import type { Blog } from "./blog.data";

interface BlogCardProps {
  blog: Blog;
}

const MAX_WORDS = 10;

function truncateWords(text: string, maxWords: number) {
  const words = text.trim().split(/\s+/);

  if (words.length <= maxWords) {
    return text;
  }

  return `${words.slice(0, maxWords).join(" ")}...`;
}

export default function BlogCard({
  blog,
}: BlogCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.article
      whileHover={{ y: -10 }}
      transition={{ duration: 0.35 }}
      className="
        group
        overflow-hidden
        rounded-xl
        border
        border-primary/10
        shadow-sm
        transition-all
        duration-500
        hover:border-secondary/40
        hover:shadow-2xl
        hover:shadow-secondary/10
        h-full
      "
    >
      {/* Image */}
      <div className="relative aspect-16/10 overflow-hidden lg:aspect-16/9 xl:aspect-16/10">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(min-width: 1280px) 33vw, (min-width: 1024px) 296px, (min-width: 640px) 50vw, 100vw"
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        />

        {/* Overlay */}
        <div
          className="
            absolute
            inset-0
            from-black/70
            via-black/20
            to-transparent
          "
        />

        {/* Category */}
        <div className="absolute left-5 top-5 lg:left-4 lg:top-4 xl:left-5 xl:top-5">
          <span
            className="
              rounded-full
              border
              border-white/20
              bg-secondary
              px-4
              py-2
              text-xs
              font-semibold
              tracking-wide
              text-white
              shadow-lg
              lg:px-3
              lg:py-1.5
              lg:text-[11px]
              xl:px-4
              xl:py-2
              xl:text-xs
            "
          >
            {blog.category}
          </span>
        </div>

        {/* Featured */}
        {blog.featured && (
          <div className="absolute right-5 top-5 lg:right-4 lg:top-4 xl:right-5 xl:top-5">
            <span
              className="
                rounded-full
                border
                border-white/20
                bg-white/15
                px-4
                py-2
                text-xs
                font-semibold
                text-white
                backdrop-blur-md
                lg:px-3
                lg:py-1.5
                lg:text-[11px]
                xl:px-4
                xl:py-2
                xl:text-xs
              "
            >
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex min-h-60 flex-col p-3 lg:min-h-0 lg:p-5 xl:min-h-80 xl:p-7">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground lg:gap-3 lg:text-[11px] xl:gap-4 xl:text-xs">
          <div className="flex items-center gap-1.5">
            <User2 className="size-3.5 text-secondary lg:size-3 xl:size-3.5" />
            {blog.author}
          </div>

          <div className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-secondary lg:size-3 xl:size-3.5" />
            {blog.publishedAt}
          </div>

          <div className="flex items-center gap-1.5">
            <Clock3 className="size-3.5 text-secondary lg:size-3 xl:size-3.5" />
            {blog.readingTime}
          </div>
        </div>

        {/* Title */}
        <h3
          className="
            mt-5
            text-xl
            font-bold
            leading-snug
            tracking-tight
            text-foreground
            transition-colors
            duration-300
            group-hover:text-secondary
            lg:mt-4
            lg:text-base
            xl:mt-5
            xl:text-xl
          "
        >
          {blog.title}
        </h3>

        {/* Description */}
        <div
          className="
            mt-4
            text-[12px]
            leading-7
            text-muted-foreground
            lg:mt-3
            lg:text-[11px]
            lg:leading-5
            xl:mt-4
            xl:text-[15px]
            xl:leading-7
          "
        >
          <span>
            {isExpanded
              ? blog.description
              : truncateWords(blog.description, MAX_WORDS)}
          </span>

          {blog.description.trim().split(/\s+/).length > MAX_WORDS && (
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="
                ml-2
                font-semibold
                text-secondary
                transition-colors
                hover:text-primary
              "
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-4 lg:pt-3 xl:pt-6">
          <Link
            href={blog.href}
            className="
              inline-flex
              items-center
              gap-3
              rounded-full
              px-5
              py-3
              font-semibold
              text-secondary
              transition-all
              duration-300
              hover:bg-secondary
              hover:text-white
              lg:-ml-3
              lg:gap-2
              lg:px-3
              lg:py-2
              lg:text-sm
              xl:ml-0
              xl:gap-3
              xl:px-5
              xl:py-3
              xl:text-base
            "
          >
            Read Article

            <ArrowUpRight
              className="
                size-4
                transition-transform
                duration-300
                group-hover:rotate-45
                lg:size-3.5
                xl:size-4
              "
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}