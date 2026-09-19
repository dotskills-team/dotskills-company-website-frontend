import Image from "next/image";
import Link from "next/link";

import type { BlogPost } from "@/types/blog";
import { formatDate } from "@/lib/blog";
import { Container } from "@/components/shared/container";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export default function ArticleHero({ post }: { post: BlogPost }) {
  return (
    <section className="border-b border-border">
      <Container className="py-12 lg:py-16">
        <Breadcrumb className="mb-8">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link href="/blog">Blog</Link>} />
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{post.category}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="max-w-3xl">
          <Badge variant="secondary" className="h-6 px-3 text-[13px]">
            {post.category}
          </Badge>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-[-0.02em] text-foreground md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {post.excerpt}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <Avatar size="lg">
              <AvatarFallback className="bg-secondary/10 font-semibold text-secondary">
                {post.author.initials}
              </AvatarFallback>
            </Avatar>
            <div className="text-sm">
              <p className="font-semibold text-foreground">{post.author.name}</p>
              <p className="text-muted-foreground">
                {formatDate(post.publishedAt)} · {post.readTime} min read
              </p>
            </div>
          </div>
        </div>

        {/* <div className="relative mt-10 aspect-16/8 w-full overflow-hidden rounded-[30px]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div> */}

        <div className="relative mt-10 aspect-16/8 w-full overflow-hidden rounded-[30px] lg:aspect-21/9 lg:max-h-105">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </Container>

    </section>
  );
}
