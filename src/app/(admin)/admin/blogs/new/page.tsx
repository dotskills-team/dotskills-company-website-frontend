import BlogPostForm from '@/components/admin/blogs/BlogPostForm';
import type { Metadata } from 'next';
// import { BlogPostForm } from '../../../../../components/admin/blogs/BlogPostForm';

export const metadata: Metadata = {
  title: 'New Blog Post — Admin',
  robots: { index: false, follow: false },
};

export default function NewBlogPostPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Create New Post</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Fill in the details below to publish a new blog post.
        </p>
      </header>

      <BlogPostForm mode="create" />
    </main>
  );
}