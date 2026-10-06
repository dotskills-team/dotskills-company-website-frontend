// "use client";

// import {
//   keepPreviousData,
//   useMutation,
//   useQuery,
//   useQueryClient,
//   type UseQueryOptions,
// } from "@tanstack/react-query";

// import { blogApi } from "@/lib/api/blog.api";
// import type { ApiError } from "@/lib/api/client";
// import type {
//   BlogPost,
//   BlogPostFilters,
//   BlogPostListResponse,
//   CreateBlogPostInput,
//   UpdateBlogPostInput,
// } from "@/types/blog";

// import { queryKeys } from "./queryKeys";

// /* Data layer only. User feedback (toasts) is shown by the component that
//    triggers the action, so it never depends on where the hook is used. */

// /* ─────────────────────────── QUERIES ─────────────────────────── */

// export function useBlogPosts(
//   filters: BlogPostFilters = {},
//   options?: Omit<
//     UseQueryOptions<BlogPostListResponse, ApiError>,
//     "queryKey" | "queryFn"
//   >,
// ) {
//   return useQuery<BlogPostListResponse, ApiError>({
//     queryKey: queryKeys.blog.list(filters),
//     queryFn: () => blogApi.list(filters),
//     staleTime: 60 * 1000,
//     placeholderData: keepPreviousData, // smooth pagination
//     ...options,
//   });
// }

// /** Public: published posts only. */
// export function useBlogPostBySlug(slug: string, enabled = true) {
//   return useQuery<BlogPost, ApiError>({
//     queryKey: queryKeys.blog.slug(slug),
//     queryFn: () => blogApi.getBySlug(slug),
//     staleTime: 5 * 60 * 1000,
//     enabled: enabled && Boolean(slug),
//   });
// }

// /** Admin: also returns unpublished / scheduled posts (used by the edit form). */
// export function useBlogPostById(id: string, enabled = true) {
//   return useQuery<BlogPost, ApiError>({
//     queryKey: queryKeys.blog.detail(id),
//     queryFn: () => blogApi.getById(id, { includeUnpublished: true }),
//     staleTime: 5 * 60 * 1000,
//     enabled: enabled && Boolean(id),
//   });
// }

// /* ─────────────────────────── MUTATIONS ─────────────────────────── */

// export function useCreateBlogPost() {
//   const queryClient = useQueryClient();

//   return useMutation<BlogPost, ApiError, CreateBlogPostInput>({
//     mutationFn: (payload) => blogApi.create(payload),

//     onSuccess: (post) => {
//       queryClient.setQueryData(queryKeys.blog.detail(post.id), post);
//       void queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
//     },
//   });
// }

// export function useUpdateBlogPost() {
//   const queryClient = useQueryClient();

//   return useMutation<
//     BlogPost,
//     ApiError,
//     { id: string; payload: UpdateBlogPostInput }
//   >({
//     mutationFn: ({ id, payload }) => blogApi.update(id, payload),

//     onSuccess: (post, { id }) => {
//       queryClient.setQueryData(queryKeys.blog.detail(id), post);
//       void queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
//       void queryClient.invalidateQueries({ queryKey: queryKeys.blog.slugs() });
//     },
//   });
// }

// export function useDeleteBlogPost() {
//   const queryClient = useQueryClient();

//   return useMutation<void, ApiError, string>({
//     mutationFn: (id) => blogApi.remove(id),

//     onSuccess: (_data, id) => {
//       queryClient.removeQueries({ queryKey: queryKeys.blog.detail(id) });
//       void queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
//       void queryClient.invalidateQueries({ queryKey: queryKeys.blog.slugs() });
//     },
//   });
// }
"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";

import { revalidateBlog } from "@/app/actions/revalidate-blog";
import { blogApi } from "@/lib/api/blog.api";
import type { ApiError } from "@/lib/api/client";
import type {
  BlogPost,
  BlogPostFilters,
  BlogPostListResponse,
  CreateBlogPostInput,
  UpdateBlogPostInput,
} from "@/types/blog";

import { queryKeys } from "./queryKeys";

/* Data layer only. User feedback (toasts) is shown by the component that
   triggers the action, so it never depends on where the hook is used. */

/** Public site cache refresh. Fail hole-o admin mutation break korbe na. */
async function refreshPublicSite(...slugs: Array<string | undefined>) {
  try {
    await revalidateBlog(...slugs);
  } catch (error) {
    console.error("Public blog revalidation failed:", error);
  }
}

/* ─────────────────────────── QUERIES ─────────────────────────── */

export function useBlogPosts(
  filters: BlogPostFilters = {},
  options?: Omit<
    UseQueryOptions<BlogPostListResponse, ApiError>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery<BlogPostListResponse, ApiError>({
    queryKey: queryKeys.blog.list(filters),
    queryFn: () => blogApi.list(filters),
    staleTime: 60 * 1000,
    placeholderData: keepPreviousData, // smooth pagination
    ...options,
  });
}

/** Public: published posts only. */
export function useBlogPostBySlug(slug: string, enabled = true) {
  return useQuery<BlogPost, ApiError>({
    queryKey: queryKeys.blog.slug(slug),
    queryFn: () => blogApi.getBySlug(slug),
    staleTime: 5 * 60 * 1000,
    enabled: enabled && Boolean(slug),
  });
}

/** Admin: also returns unpublished / scheduled posts (used by the edit form). */
export function useBlogPostById(id: string, enabled = true) {
  return useQuery<BlogPost, ApiError>({
    queryKey: queryKeys.blog.detail(id),
    queryFn: () => blogApi.getById(id, { includeUnpublished: true }),
    staleTime: 5 * 60 * 1000,
    enabled: enabled && Boolean(id),
  });
}

/* ─────────────────────────── MUTATIONS ─────────────────────────── */

export function useCreateBlogPost() {
  const queryClient = useQueryClient();

  return useMutation<BlogPost, ApiError, CreateBlogPostInput>({
    mutationFn: (payload) => blogApi.create(payload),

    onSuccess: async (post) => {
      queryClient.setQueryData(queryKeys.blog.detail(post.id), post);
      void queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });

      await refreshPublicSite(post.slug);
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

    onSuccess: async (post, { id }) => {
      // Cache overwrite korar age purano slug nao (slug change hole purano page-o refresh hobe)
      const previous = queryClient.getQueryData<BlogPost>(
        queryKeys.blog.detail(id),
      );

      queryClient.setQueryData(queryKeys.blog.detail(id), post);
      void queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
      void queryClient.invalidateQueries({ queryKey: queryKeys.blog.slugs() });

      await refreshPublicSite(post.slug, previous?.slug);
    },
  });
}

export function useDeleteBlogPost() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, string>({
    mutationFn: (id) => blogApi.remove(id),

    onSuccess: async (_data, id) => {
      const previous = queryClient.getQueryData<BlogPost>(
        queryKeys.blog.detail(id),
      );

      queryClient.removeQueries({ queryKey: queryKeys.blog.detail(id) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.blog.lists() });
      void queryClient.invalidateQueries({ queryKey: queryKeys.blog.slugs() });

      await refreshPublicSite(previous?.slug);
    },
  });
}