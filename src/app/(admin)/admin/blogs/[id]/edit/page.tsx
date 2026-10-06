import type { Metadata } from "next";

import { AdminPageHeader } from "@/components/admin/adminPageheader";
import BlogPostForm from "@/components/admin/blogs/BlogPostForm";

export const metadata: Metadata = {
  title: "Edit Blog Post — Admin",
  robots: { index: false, follow: false },
};

interface EditBlogPostPageProps {
  params: Promise<{ id: string }>;
}

/**
 * The post is loaded on the client (with the user's access token) by the form,
 * which also renders the loading / not-found / error states.
 */
export default async function EditBlogPostPage({ params }: EditBlogPostPageProps) {
  const { id } = await params;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <AdminPageHeader
        title="Edit blog post"
        description="Update the details below and save your changes."
      />

      <BlogPostForm mode="edit" postId={id} />
    </main>
  );
}
