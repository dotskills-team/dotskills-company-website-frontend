export interface BlogImage {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
}

export interface BlogAuthor {
  name: string;
  role: string;
  initials: string;
  bio: string;
}

/** Article body blocks (rendered by ArticleContent). */
export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level?: 2 | 3 | undefined }
  | { type: "quote"; text: string; cite?: string | undefined }
  | { type: "code"; code: string; language?: string | undefined }
  | { type: "list"; items: string[]; ordered?: boolean | undefined }
  | { type: "image"; src: string; alt: string; caption?: string | undefined };

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: ContentBlock[];
  
description:string;
  category: string;
  tags: string[];
  coverImage: BlogImage;
  author: BlogAuthor;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
  /** Optional: backend may not send these yet. */
  featured?: boolean | undefined;
  readTime?: number | undefined;
}

export interface BlogPostFilters {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  search?: string;
  sort?: "newest" | "oldest";
  /** Admin only. The backend answers 401/403 for everyone else. */
  includeUnpublished?: boolean;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface BlogPostListResponse {
  success: boolean;
  message: string;
  data: BlogPost[];
  meta: PaginationMeta;
}

export interface BlogPostSingleResponse {
  success: boolean;
  message: string;
  data: BlogPost;
}

export type CreateBlogPostInput = Omit<
  BlogPost,
  "id" | "content" | "createdAt" | "updatedAt"
> & { content?: ContentBlock[] | undefined };

export type UpdateBlogPostInput = Partial<CreateBlogPostInput>;