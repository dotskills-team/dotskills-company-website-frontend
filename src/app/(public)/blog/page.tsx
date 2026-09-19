import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import BlogPageHero from "@/components/sections/blog/BlogPageHero";
import FeaturedPostCard from "@/components/sections/blog/FeaturedPostCard";
import BlogListingGrid from "@/components/sections/blog/BlogListingGrid";
import BlogNewsletterCTA from "@/components/sections/blog/BlogNewsletterCTA";
import { getAllPosts, getFeaturedPost } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering write-ups, product thinking, and lessons from ERP, SaaS, and AI projects built by dotSkills.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = getFeaturedPost();
  const rest = posts.filter((post) => post.id !== featured?.id);

  return (
    <>
      <BlogPageHero postCount={posts.length} />

      <Container className="pb-20 lg:pb-28">
        {featured && <div className="mb-16">
          <FeaturedPostCard post={featured} />
        </div>}

        <BlogListingGrid posts={rest} />
      </Container>

      <BlogNewsletterCTA />
    </>
  );
}
