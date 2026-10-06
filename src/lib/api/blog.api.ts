import { apiClient } from "./client";

import type {
  BlogPost,
  BlogPostFilters,
  BlogPostListResponse,
  BlogPostSingleResponse,
  CreateBlogPostInput,
  UpdateBlogPostInput,
} from "@/types/blog";

/** Must match the path where the backend mounts the blog router. */
const BLOG_ENDPOINT = "/posts";

export const blogApi = {
  async list(filters: BlogPostFilters = {}): Promise<BlogPostListResponse> {
    const { data } = await apiClient.get<BlogPostListResponse>(BLOG_ENDPOINT, {
      params: filters,
    });
    return data;
  },

  async getById(
    id: string,
    options: { includeUnpublished?: boolean } = {},
  ): Promise<BlogPost> {
    const { data } = await apiClient.get<BlogPostSingleResponse>(
      `${BLOG_ENDPOINT}/${id}`,
      { params: options.includeUnpublished ? { includeUnpublished: true } : {} },
    );
    return data.data;
  },

  async getBySlug(slug: string): Promise<BlogPost> {
    const { data } = await apiClient.get<BlogPostSingleResponse>(
      `${BLOG_ENDPOINT}/slug/${slug}`,
    );
    return data.data;
  },

  async create(payload: CreateBlogPostInput): Promise<BlogPost> {
    const { data } = await apiClient.post<BlogPostSingleResponse>(
      BLOG_ENDPOINT,
      payload,
    );
    return data.data;
  },

  async update(id: string, payload: UpdateBlogPostInput): Promise<BlogPost> {
    const { data } = await apiClient.patch<BlogPostSingleResponse>(
      `${BLOG_ENDPOINT}/${id}`,
      payload,
    );
    return data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`${BLOG_ENDPOINT}/${id}`);
  },
};