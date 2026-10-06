// "use client";

// import { useMemo, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";

// import type { BlogPost } from "@/types/blog";
// import BlogCard from "@/components/sections/home/blog/BlogCard";
// import BlogCategoryFilter from "@/components/sections/blog/BlogCategoryFilter";

// type BlogListingGridProps = {
//   posts: BlogPost[];
//   categories?: string[];
// };

// export default function BlogListingGrid({
//   posts,
//   categories,
// }: BlogListingGridProps) {
//   const [active, setActive] = useState("All");

//   const derivedCategories = useMemo(() => {
//     if (categories && categories.length > 0) {
//       return categories;
//     }

//     const unique = Array.from(
//       new Set(posts.map((post) => post.category)),
//     );

//     return ["All", ...unique];
//   }, [categories, posts]);

//   const filtered = useMemo(() => {
//     if (active === "All") {
//       return posts;
//     }

//     return posts.filter(
//       (post) => post.category === active,
//     );
//   }, [posts, active]);

//   return (
//     <div>
//       <div className="flex flex-wrap items-center justify-between gap-4">
//         <BlogCategoryFilter
//           categories={derivedCategories}
//           active={active}
//           onChange={setActive}
//         />

//         <p className="text-sm text-muted-foreground">
//           {filtered.length} article
//           {filtered.length === 1 ? "" : "s"}
//         </p>
//       </div>

//       <motion.div
//         layout
//         className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
//       >
//         <AnimatePresence mode="popLayout">
//           {filtered.map((post) => (
//             <motion.div
//               key={post.id}
//               layout
//               initial={{
//                 opacity: 0,
//                 scale: 0.97,
//               }}
//               animate={{
//                 opacity: 1,
//                 scale: 1,
//               }}
//               exit={{
//                 opacity: 0,
//                 scale: 0.97,
//               }}
//               transition={{
//                 duration: 0.25,
//                 ease: "easeOut",
//               }}
//             >
//               <BlogCard
//                 blog={{
//                   id: Number(post.id) || 0,

//                   title: post.title,

//                   description: post.excerpt,

//                   // Cloudinary image URL
//                   image: post.coverImage.url,

//                   href: `/blog/${post.slug}`,

//                   category: post.category,

//                   author: post.author.name,

//                   publishedAt: new Date(
//                     post.publishedAt,
//                   ).toLocaleDateString("en-US", {
//                     month: "long",
//                     day: "numeric",
//                     year: "numeric",
//                   }),

//                   readingTime: `${post.readTime ?? 5} min read`,

//                   featured: post.featured ?? false,
//                 }}
//               />
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </motion.div>

//       {filtered.length === 0 && (
//         <p className="mt-16 text-center text-muted-foreground">
//           No articles in this category yet — check back soon.
//         </p>
//       )}
//     </div>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import type { BlogPost } from "@/types/blog";
import BlogCard from "@/components/sections/home/blog/BlogCard";
import BlogCategoryFilter from "@/components/sections/blog/BlogCategoryFilter";

type BlogListingGridProps = {
  posts: BlogPost[];
  categories?: string[];
};

export default function BlogListingGrid({
  posts,
  categories,
}: BlogListingGridProps) {
  const [active, setActive] = useState("All");

  const derivedCategories = useMemo(() => {
    if (categories && categories.length > 0) {
      return categories;
    }

    const unique = Array.from(
      new Set(posts.map((post) => post.category)),
    );

    return ["All", ...unique];
  }, [categories, posts]);

  const filtered = useMemo(() => {
    if (active === "All") {
      return posts;
    }

    return posts.filter(
      (post) => post.category === active,
    );
  }, [posts, active]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <BlogCategoryFilter
          categories={derivedCategories}
          active={active}
          onChange={setActive}
        />

        <p className="text-xs text-muted-foreground sm:text-sm lg:text-xs xl:text-sm">
          {filtered.length} article
          {filtered.length === 1 ? "" : "s"}
        </p>
      </div>

      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3 lg:mt-6 lg:grid-cols-3 lg:gap-3 xl:mt-8 xl:gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((post) => (
            <motion.div
              key={post.id}
              layout
              initial={{
                opacity: 0,
                scale: 0.97,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.97,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              className="mx-auto w-full max-w-md lg:max-w-[18.5rem] xl:max-w-none"
            >
              <BlogCard
                blog={{
                  id: Number(post.id) || 0,

                  title: post.title,

                  description: post.excerpt,

                  // Cloudinary image URL
                  image: post.coverImage.url,

                  href: `/blog/${post.slug}`,

                  category: post.category,

                  author: post.author.name,

                  publishedAt: new Date(
                    post.publishedAt,
                  ).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  }),

                  readingTime: `${post.readTime ?? 5} min read`,

                  featured: post.featured ?? false,
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-sm text-muted-foreground sm:mt-16 sm:text-base">
          No articles in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}