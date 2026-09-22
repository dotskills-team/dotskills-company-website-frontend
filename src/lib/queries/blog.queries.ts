'use client';

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
  type UseQueryOptions,
} from '@tanstack/react-query';
import { blogApi } from '@/lib/api/blog.api';
import { queryKeys } from './queryKeys';
import { ApiError } from '@/lib/api/client';
import type {
  BlogPost,
  BlogPostFilters,
  BlogPostListResponse,
  CreateBlogPostInput,
  UpdateBlogPostInput,
} from '@/types/blog';

/* ─────────────────────────── QUERIES ─────────────────────────── */

export function useBlogPosts(
  filters: BlogPostFilters = {},
  options?: Omit<
    UseQueryOptions<BlogPostListResponse, ApiError>,
    'queryKey' | 'queryFn'
  >
) {
  return useQuery<BlogPostListResponse, ApiError>({
    queryKey: queryKeys.blog.list(filters),
    queryFn: () => blogApi.list(filters),
    staleTime: 60 * 1000, // 1 min
    placeholderData: keepPreviousData, // smooth pagination
    ...options,
  });
}

export function useBlogPostBySlug(slug: string, enabled = true) {
  return useQuery<BlogPost, ApiError>({
    queryKey: queryKeys.blog.slug(slug),
    queryFn: () => blogApi.getBySlug(slug),
    staleTime: 5 * 60 * 1000, // 5 min
    enabled: enabled && Boolean(slug),
  });
}

export function useBlogPostById(id: string, enabled = true) {
  return useQuery<BlogPost, ApiError>({
    queryKey: queryKeys.blog.detail(id),
    queryFn: () => blogApi.getById(id),
    staleTime: 5 * 60 * 1000,
    enabled: enabled && Boolean(id),
  });
}

/* ─────────────────────────── MUTATIONS ─────────────────────────── */

export function useCreateBlogPost() {
  const queryClient = useQueryClient();

  return useMutation<BlogPost, ApiError, CreateBlogPostInput>({
    mutationFn: (payload) => blogApi.create(payload),
    onSuccess: (newPost) => {
      // সব list refetch
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
      // নতুন post cache এ সেট
      queryClient.setQueryData(queryKeys.blog.detail(newPost.id), newPost);
      queryClient.setQueryData(queryKeys.blog.slug(newPost.slug), newPost);
    },
  });
}

export function useUpdateBlogPost() {
  const queryClient = useQueryClient();

  return useMutation<
    BlogPost,
    ApiError,
    { id: string; payload: UpdateBlogPostInput }
  >({
    mutationFn: ({ id, payload }) => blogApi.update(id, payload),
    onSuccess: (updatedPost, { id }) => {
      // specific post cache update
      queryClient.setQueryData(queryKeys.blog.detail(id), updatedPost);
      queryClient.setQueryData(queryKeys.blog.slug(updatedPost.slug), updatedPost);
      // সব list invalidate (কারণ title/tags change হতে পারে)
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
    },
  });
}

export function useDeleteBlogPost() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, string>({
    mutationFn: (id) => blogApi.remove(id),
    onSuccess: (_data, id) => {
      // deleted post এর cache remove
      queryClient.removeQueries({ queryKey: queryKeys.blog.detail(id) });
      // সব list invalidate
      queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
    },
  });
}