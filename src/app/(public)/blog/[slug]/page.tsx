// import type { Metadata } from "next";
// import { notFound } from "next/navigation";

// import { Container } from "@/components/shared/container";
// import ReadingProgressBar from "@/components/sections/blog-details/ReadingProgressBar";
// import ArticleHero from "@/components/sections/blog-details/ArticleHero";
// import TableOfContents from "@/components/sections/blog-details/TableOfContents";
// import ArticleContent from "@/components/sections/blog-details/ArticleContent";
// import ShareRow from "@/components/sections/blog-details/ShareRow";
// import AuthorCard from "@/components/sections/blog-details/AuthorCard";
// import RelatedPosts from "@/components/sections/blog-details/RelatedPosts";
// import BlogNewsletterCTA from "@/components/sections/blog/BlogNewsletterCTA";
// import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";

// interface PageProps {
//   params: Promise<{ slug: string }>;
// }

// export async function generateStaticParams() {
//   return getAllPosts().map((post) => ({ slug: post.slug }));
// }

// export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
//   const { slug } = await params;
//   const post = getPostBySlug(slug);
//   if (!post) return {};

//   return {
//     title: post.title,
//     description: post.excerpt,
//     openGraph: {
//       title: post.title,
//       description: post.excerpt,
//       images: [post.coverImage],
//     },
//   };
// }

// export default async function BlogDetailsPage({ params }: PageProps) {
//   const { slug } = await params;
//   const post = getPostBySlug(slug);
//   if (!post) notFound();

//   const related = getRelatedPosts(post);

//   return (
//     <>
//       <ReadingProgressBar />
//       <ArticleHero post={post} />

//       <Container className="py-14 lg:py-20">
//         <div className="grid gap-12 lg:grid-cols-[1fr_260px]">
//           <article>
//             <ArticleContent content={post.content} />

//             <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-y border-border py-6">
//               <div className="flex flex-wrap gap-2">
//                 {post.tags.map((tag) => (
//                   <span
//                     key={tag}
//                     className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-border"
//                   >
//                     #{tag}
//                   </span>
//                 ))}
//               </div>
//               <ShareRow />
//             </div>

//             <div className="mt-10">
//               <AuthorCard author={post.author} />
//             </div>
//           </article>

//           <aside className="hidden lg:block">
//             <TableOfContents content={post.content} />
//           </aside>
//         </div>

//         <div className="mt-20">
//           <RelatedPosts posts={related} />
//         </div>
//       </Container>

//       <BlogNewsletterCTA />
//     </>
//   );
// }



// import type { Metadata } from "next";
// import { notFound } from "next/navigation";

// import { Container } from "@/components/shared/container";
// import ReadingProgressBar from "@/components/sections/blog-details/ReadingProgressBar";
// import ArticleHero from "@/components/sections/blog-details/ArticleHero";
// import TableOfContents from "@/components/sections/blog-details/TableOfContents";
// import ArticleContent from "@/components/sections/blog-details/ArticleContent";
// import ShareSidebar from "@/components/sections/blog-details/ShareSidebar";
// import AuthorCard from "@/components/sections/blog-details/AuthorCard";
// import RelatedPosts from "@/components/sections/blog-details/RelatedPosts";
// import BlogNewsletterCTA from "@/components/sections/blog/BlogNewsletterCTA";
// import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";

// interface PageProps {
//   params: Promise<{ slug: string }>;
// }

// export async function generateStaticParams() {
//   return getAllPosts().map((post) => ({ slug: post.slug }));
// }

// export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
//   const { slug } = await params;
//   const post = getPostBySlug(slug);
//   if (!post) return {};

//   return {
//     title: post.title,
//     description: post.excerpt,
//     openGraph: {
//       title: post.title,
//       description: post.excerpt,
//       images: [post.coverImage],
//     },
//   };
// }

// export default async function BlogDetailsPage({ params }: PageProps) {
//   const { slug } = await params;
//   const post = getPostBySlug(slug);
//   if (!post) notFound();

//   const related = getRelatedPosts(post);

//   return (
//     <>
//       <ReadingProgressBar />
//       <ArticleHero post={post} />

//       <Container className="py-14 lg:py-20">
//         {/* Table of contents (left) · article (middle) · share icons (right) */}
//         {/* <div className="grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-12">
//           <aside className="hidden lg:block">
//             <TableOfContents content={post.content} />
//           </aside>

//           <article>
//             <ArticleContent content={post.content} />

//             <div className="mt-10 flex flex-wrap gap-2 border-y border-border py-6">
//               {post.tags.map((tag) => (
//                 <span
//                   key={tag}
//                   className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-border"
//                 >
//                   #{tag}
//                 </span>
//               ))}
//             </div>

//             <div className="mt-10">
//               <AuthorCard author={post.author} />
//             </div>
//           </article>

//           <aside className="hidden lg:block">
//             <ShareSidebar title={post.title} />
//           </aside>
//         </div> */}

// <div className="grid gap-10 lg:grid-cols-[20%_60%_20%] lg:gap-10">
//   <aside className="hidden lg:block">
//     <TableOfContents content={post.content} />
//   </aside>

//   <article className="min-w-0">
//     <ArticleContent content={post.content} />

//     <div className="mt-10 flex flex-wrap gap-2 border-y border-border py-6">
//       {post.tags.map((tag) => (
//         <span
//           key={tag}
//           className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-border"
//         >
//           #{tag}
//         </span>
//       ))}
//     </div>

//     <div className="mt-10">
//       <AuthorCard author={post.author} />
//     </div>
//   </article>

//   <aside className="hidden lg:block">
//     <ShareSidebar title={post.title} />
//   </aside>
// </div>

//         <div className="mt-20">
//           <RelatedPosts posts={related} />
//         </div>
//       </Container>

//       <BlogNewsletterCTA />
//     </>
//   );
// }


import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/shared/container";
import ReadingProgressBar from "@/components/sections/blog-details/ReadingProgressBar";
import ArticleHero from "@/components/sections/blog-details/ArticleHero";
import TableOfContents from "@/components/sections/blog-details/TableOfContents";
import ArticleContent from "@/components/sections/blog-details/ArticleContent";
import ShareSidebar from "@/components/sections/blog-details/ShareSidebar";
import AuthorCard from "@/components/sections/blog-details/AuthorCard";
import RelatedPosts from "@/components/sections/blog-details/RelatedPosts";
import BlogNewsletterCTA from "@/components/sections/blog/BlogNewsletterCTA";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post);

  return (
    <>
      <ReadingProgressBar />
      <ArticleHero post={post} />

      <Container className="py-14 lg:py-20">
        {/* Table of contents (left, 20%) · article (middle, 60%) · share icons (right, 20%) */}
        {/* <div className="grid gap-10 lg:grid-cols-[20%_60%_20%] lg:gap-10"> */}
        <div className="grid gap-10 lg:grid-cols-[1fr_3fr_1fr] lg:gap-10">
          <aside className="hidden lg:block">
            <TableOfContents content={post.content} />
          </aside>

          <article className="min-w-0">
            <ArticleContent content={post.content} />

            <div className="mt-10 flex flex-wrap gap-2 border-y border-border py-6">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-inset ring-border"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Mobile/Tablet: share icons shown below the article */}
            <div className="mt-8 lg:hidden">
              <ShareSidebar title={post.title} />
            </div>

            <div className="mt-10">
              <AuthorCard author={post.author} />
            </div>
          </article>

          <aside className="hidden lg:block">
            <ShareSidebar title={post.title} />
          </aside>
        </div>

        <div className="mt-20">
          <RelatedPosts posts={related} />
        </div>
      </Container>

      <BlogNewsletterCTA />
    </>
  );
}