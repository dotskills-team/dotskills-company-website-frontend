import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/adminPageheader";
import BlogPostForm from "@/components/admin/blogs/BlogPostForm";

export const metadata: Metadata = {
  title: "New Blog Post — Admin",
  robots: { index: false, follow: false },
};

export default function NewBlogPostPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Create new post"
        description="Fill in the details below to publish a new blog post."
      />

      <BlogPostForm mode="create" />
    </main>
  );
}
