import type { BlogPostFilters } from '@/types/blog';

export const queryKeys = {
  blog: {
    all: ['blog'] as const,
    lists: () => [...queryKeys.blog.all, 'list'] as const,
    list: (filters: BlogPostFilters) => [...queryKeys.blog.lists(), filters] as const,
    details: () => [...queryKeys.blog.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.blog.details(), id] as const,
    slug: (slug: string) => [...queryKeys.blog.details(), 'slug', slug] as const,
  },
};