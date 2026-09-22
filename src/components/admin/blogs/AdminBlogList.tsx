'use client';

import { useState } from 'react';
import Link from 'next/link';
// import { useBlogPosts } from '@/lib/query/blog.queries';
import { DeleteConfirmDialog } from './DeleteConfirmDialog';
import { BlogPreviewModal } from './BlogPreviewModal';
import { Spinner } from '@/components/ui/spinner';
import { useDebounce } from '@/hooks/useDebounce';
import type { BlogPost } from '@/types/blog';
import { useBlogPosts } from '@/lib/queries/blog.queries.js';

const PAGE_SIZE = 10;

export function AdminBlogList() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [previewPost, setPreviewPost] = useState<BlogPost | null>(null);

  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isFetching, isError, error } = useBlogPosts({
    page,
    limit: PAGE_SIZE,
    ...(debouncedSearch && { search: debouncedSearch }),
  });

  const posts = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search posts..."
          className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500 sm:max-w-xs"
        />

        <Link
          href="/admin/blogs/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + New Post
        </Link>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16 text-neutral-500">
          <Spinner className="mr-2" /> Loading posts...
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          {error.message}
        </div>
      ) : posts.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-12 text-center text-sm text-neutral-600">
          No posts found.{' '}
          <Link href="/admin/blogs/new" className="text-blue-600">
            Create your first post
          </Link>
          .
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
          <table className="w-full text-sm">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr className="text-left text-neutral-600">
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Published</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className={isFetching ? 'opacity-60 transition-opacity' : ''}>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-neutral-100 last:border-0">
                  <td className="px-4 py-3">
                    <p className="font-medium text-neutral-900">{post.title}</p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-neutral-500">
                      /{post.slug}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-neutral-600">
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {/* ✅ View — Modal trigger */}
                      <button
                        onClick={() => setPreviewPost(post)}
                        className="rounded-md px-2.5 py-1.5 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100"
                      >
                        View
                      </button>

                      <Link
                        href={`/admin/blogs/${post.id}/edit`}
                        className="rounded-md px-2.5 py-1.5 text-xs font-medium text-blue-600 transition hover:bg-blue-50"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => setDeleteTarget({ id: post.id, title: post.title })}
                        className="rounded-md px-2.5 py-1.5 text-xs font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <p className="text-neutral-600">
            Showing {(meta.page - 1) * meta.limit + 1}–
            {Math.min(meta.page * meta.limit, meta.total)} of {meta.total}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1 || isFetching}
              className="rounded-lg border px-3 py-1.5 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
              disabled={page === meta.totalPages || isFetching}
              className="rounded-lg border px-3 py-1.5 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Delete Dialog */}
      {deleteTarget && (
        <DeleteConfirmDialog
          open
          postId={deleteTarget.id}
          postTitle={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
        />
      )}

      {/* ✅ Preview Modal */}
      <BlogPreviewModal
        open={Boolean(previewPost)}
        post={previewPost}
        onClose={() => setPreviewPost(null)}
      />
    </div>
  );
}