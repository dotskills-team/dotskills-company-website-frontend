'use client';

import { useState, useCallback } from 'react';
// import { useBlogPosts } from '@/lib/query/blog.queries';
import { BlogCard } from './BlogCard.js';
import { BlogFilters } from './BlogFilters.js';
import { useBlogPosts } from '@/lib/queries/blog.queries.js';

const CATEGORIES = ['ERP', 'Web Development', 'Mobile', 'AI', 'Cloud', 'Security'];
const PAGE_SIZE = 9;

export function BlogList() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const handleSearch = useCallback((v: string) => {
    setSearch(v);
    setPage(1);
  }, []);

  const handleCategory = useCallback((v: string) => {
    setCategory(v);
    setPage(1);
  }, []);

  const { data, isLoading, isError, error, isFetching } = useBlogPosts({
    page,
    limit: PAGE_SIZE,
    ...(search && { search }),
    ...(category && { category }),
  });

  if (isLoading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl bg-neutral-200 dark:bg-neutral-800" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        <p className="font-semibold">Failed to load posts</p>
        <p className="mt-1">{error.message}</p>
      </div>
    );
  }

  const posts = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-8">
      <BlogFilters
        onSearchChange={handleSearch}
        onCategoryChange={handleCategory}
        categories={CATEGORIES}
      />

      {posts.length === 0 ? (
        <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-12 text-center">
          <p className="text-neutral-600">No blog posts found.</p>
        </div>
      ) : (
        <div
          className={`grid gap-6 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${
            isFetching ? 'opacity-60' : 'opacity-100'
          }`}
        >
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {meta && meta.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-sm text-neutral-600">
            Page {meta.page} of {meta.totalPages}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
            disabled={page === meta.totalPages}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}