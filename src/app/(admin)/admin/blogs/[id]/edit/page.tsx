import { BlogPostForm } from '@/components/admin/blogs/BlogPostForm.js';
import { blogApi } from '@/lib/api/blog.api.js';
import { ApiError } from '@/lib/api/client.js';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
// import { blogApi } from '@/lib/api/blog.api';
// import { ApiError } from '@/lib/api/client';
// import { BlogPostForm } from '../../components/BlogPostForm';

export const metadata: Metadata = {
  title: 'Edit Blog Post — Admin',
  robots: { index: false, follow: false },
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditBlogPostPage({ params }: Props) {
  const { id } = await params;

  let post;
  try {
    post = await blogApi.getById(id);
  } catch (err) {
    if (err instanceof ApiError && err.statusCode === 404) {
      notFound();
    }
    throw err;
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Edit Blog Post</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Update the details below and save your changes.
        </p>
      </header>

      <BlogPostForm mode="edit" postId={id} initialData={post} />
    </main>
  );
}