
import type { Metadata } from 'next';
// import { AdminBlogList } from '../../../../components/admin/blogs/AdminBlogList';
import { AdminBlogList } from '../../../../components/admin/blogs/AdminBlogList';

export const metadata: Metadata = {
  title: 'Manage Blog — Admin',
  robots: { index: false, follow: false },
};

export default function AdminBlogPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Manage Blog Posts</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Create, edit, and delete blog posts.
        </p>
      </header> */}

      <AdminBlogList />
    </main>
  );
}