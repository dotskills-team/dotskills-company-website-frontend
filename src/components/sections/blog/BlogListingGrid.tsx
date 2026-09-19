"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { BlogPost } from "@/types/blog";
import { getCategories, toBlogCardData } from "@/lib/blog";
import BlogCard from "@/components/sections/home/blog/BlogCard";
import BlogCategoryFilter from "@/components/sections/blog/BlogCategoryFilter";

export default function BlogListingGrid({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(() => getCategories(), []);
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? posts : posts.filter((post) => post.category === active)),
    [posts, active]
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <BlogCategoryFilter categories={categories} active={active} onChange={setActive} />
        <p className="text-sm text-muted-foreground">
          {filtered.length} article{filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      <motion.div layout className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((post) => (
            <motion.div
              key={post.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <BlogCard blog={toBlogCardData(post)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-muted-foreground">
          No articles in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
