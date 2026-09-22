"use client";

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

export default function BlogCard({
  blog,
}: BlogCardProps) {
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
      {/* ================================================= */}
      {/* Image */}
      {/* ================================================= */}

      <div className="relative aspect-16/10 overflow-hidden">

        {/* <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="
            object-cover
            transition-transform
            duration-700
            group-hover:scale-110
          "
        /> */}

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

        <div className="absolute left-5 top-5">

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
            "
          >
            {blog.category}
          </span>

        </div>

        {/* Featured */}

        {blog.featured && (
          <div className="absolute right-5 top-5">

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
              "
            >
              Featured
            </span>

          </div>
        )}
      </div>

      {/* ================================================= */}
      {/* Content */}
      {/* ================================================= */}

      <div className="flex min-h-80 flex-col p-7">

        {/* Meta */}

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">

          <div className="flex items-center gap-1.5">
            <User2 className="size-3.5 text-secondary" />
            {blog.author}
          </div>

          <div className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5 text-secondary" />
            {blog.publishedAt}
          </div>

          <div className="flex items-center gap-1.5">
            <Clock3 className="size-3.5 text-secondary" />
            {blog.readingTime}
          </div>

        </div>

        {/* Title */}

        <h3
          className="
            mt-5
            text-2xl
            font-bold
            leading-snug
            tracking-tight
            text-foreground
            transition-colors
            duration-300
            group-hover:text-secondary
          "
        >
          {blog.title}
        </h3>

        {/* Description */}

        <p
          className="
            mt-4
            text-[15px]
            leading-7
            text-muted-foreground
          "
        >
          {blog.description}
        </p>

        {/* CTA */}

        <div className="mt-auto pt-8 ">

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
            "
          >
            Read Article

            <ArrowUpRight
              className="
                size-4
                transition-transform
                duration-300
                group-hover:rotate-45
              "
            />

          </Link>

        </div>

      </div>
    </motion.article>
  );
}