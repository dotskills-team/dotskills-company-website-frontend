import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { BlogPost } from "@/types/blog";
// import { formatDate } from "@/lib/blog";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/blog";

export default function FeaturedPostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group relative block overflow-hidden rounded-[30px] bg-primary"
    >
      <div className="grid md:grid-cols-2">
        <div className="relative order-2 flex flex-col justify-center gap-5 p-8 md:order-1 md:p-12">
          <Badge variant="secondary" className="h-6 w-fit px-3 text-[13px]">
            {post.category}
          </Badge>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-primary-foreground md:text-3xl">
            {post.title}
          </h2>

          <p className="max-w-md text-[15px] leading-relaxed text-primary-foreground/60">
            {post.excerpt}
          </p>
         

          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-primary-foreground/50">
            <span className="font-medium text-primary-foreground/85">
              {post.author.name}
            </span>
            <span aria-hidden>·</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span aria-hidden>·</span>
            <span>{post.readTime} min read</span>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
            Read the full story
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <div className="relative order-1 aspect-4/3 overflow-hidden md:order-2 md:aspect-auto">
          <Image
            src={post.coverImage.url}
            alt={post.title}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-t from-primary/70 via-transparent to-transparent md:bg-linear-to-l" />
        </div>
      </div>
    </Link>
  );
}
