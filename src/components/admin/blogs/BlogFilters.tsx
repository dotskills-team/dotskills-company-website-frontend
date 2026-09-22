'use client';

import { useDebounce } from '@/hooks/useDebounce';
import { useEffect, useState } from 'react';

interface Props {
  onSearchChange: (v: string) => void;
  onCategoryChange: (v: string) => void;
  categories: string[];
  initialSearch?: string;
  initialCategory?: string;
}

export function BlogFilters({
  onSearchChange,
  onCategoryChange,
  categories,
  initialSearch = '',
  initialCategory = '',
}: Props) {
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    onSearchChange(debouncedSearch);
  }, [debouncedSearch, onSearchChange]);

  useEffect(() => {
    onCategoryChange(category);
  }, [category, onCategoryChange]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search posts..."
        className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 sm:max-w-xs"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
      >
        <option value="">All categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}