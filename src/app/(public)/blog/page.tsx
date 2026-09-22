import type { Metadata } from "next";

import { Container } from "@/components/shared/container";
import BlogPageHero from "@/components/sections/blog/BlogPageHero";
import FeaturedPostCard from "@/components/sections/blog/FeaturedPostCard";
import BlogListingGrid from "@/components/sections/blog/BlogListingGrid";
import BlogNewsletterCTA from "@/components/sections/blog/BlogNewsletterCTA";
import { getAllPosts, getFeaturedPost } from "@/lib/blog";
import { getCategories } from "@/lib/blog.js";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering write-ups, product thinking, and lessons from ERP, SaaS, and AI projects built by dotSkills.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const featured = await getFeaturedPost();
  const categories = await getCategories();   // ← যোগ করুন

  const rest = featured
    ? posts.filter((post) => post.id !== featured.id)
    : posts;

  return (
    <>
      <BlogPageHero postCount={posts.length} />

      <Container className="pb-20 lg:pb-28">
        {featured && (
          <div className="mb-16">
            <FeaturedPostCard post={featured} />
          </div>
        )}

        <BlogListingGrid posts={rest} categories={categories} />   {/* ← pass করুন */}
      </Container>

      <BlogNewsletterCTA />
    </>
  );
}