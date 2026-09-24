import { apiClient } from "./client";

import type {
  BlogPost,
  BlogPostFilters,
  BlogPostListResponse,
  BlogPostSingleResponse,
  CreateBlogPostInput,
  UpdateBlogPostInput,
} from "@/types/blog";

export const blogApi = {
  async list(
    filters: BlogPostFilters = {},
  ): Promise<BlogPostListResponse> {
    const { data } =
      await apiClient.get<BlogPostListResponse>(
        "/posts",
        {
          params: filters,
        },
      );

    return data;
  },

  async getById(id: string): Promise<BlogPost> {
    const { data } =
      await apiClient.get<BlogPostSingleResponse>(
        `/posts/${id}`,
      );

    return data.data;
  },

  async getBySlug(slug: string): Promise<BlogPost> {
    const { data } =
      await apiClient.get<BlogPostSingleResponse>(
        `/posts/slug/${slug}`,
      );

    return data.data;
  },

  async create(
    payload: CreateBlogPostInput,
  ): Promise<BlogPost> {
    const { data } =
      await apiClient.post<BlogPostSingleResponse>(
        "/posts",
        payload,
      );

    return data.data;
  },

  async update(
    id: string,
    payload: UpdateBlogPostInput,
  ): Promise<BlogPost> {
    const { data } =
      await apiClient.patch<BlogPostSingleResponse>(
        `/posts/${id}`,
        payload,
      );

    return data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/posts/${id}`);
  },
};