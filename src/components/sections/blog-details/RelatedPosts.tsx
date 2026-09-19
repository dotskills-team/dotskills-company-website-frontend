import type { BlogPost } from "@/types/blog";
import { toBlogCardData } from "@/lib/blog";
import BlogCard from "@/components/sections/home/blog/BlogCard";

export default function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-black tracking-tight text-foreground">Keep reading</h2>
      <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.id} blog={toBlogCardData(post)} />
        ))}
      </div>
    </section>
  );
}
