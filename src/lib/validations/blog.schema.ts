import { z } from "zod";

export const blogPostFormSchema = z.object({
  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters")
    .max(200, "Slug must be at most 200 characters")
    .regex(
      /^[a-z0-9-]+$/,
      "Only lowercase letters, numbers, and hyphens are allowed",
    ),

  title: z
    .string()
    .min(5, "Title must be at least 5 characters")
    .max(200, "Title must be at most 200 characters"),

  excerpt: z
    .string()
    .min(10, "Excerpt must be at least 10 characters")
    .max(300, "Excerpt must be at most 300 characters"),

  category: z
    .string()
    .min(2, "Category is required")
    .max(50, "Category must be at most 50 characters"),

  tags: z.string().transform((value) =>
    value
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
  ),

  /**
   * This is kept in the form only for validation/state sync.
   * Actual Cloudinary metadata is stored separately as BlogImage.
   */
  coverImage: z.string().min(1, "Cover image is required"),

  authorName: z
    .string()
    .min(2, "Author name is required"),

  authorRole: z
    .string()
    .min(2, "Author role is required"),

  authorInitials: z
    .string()
    .length(2, "Initials must be exactly 2 characters"),

  authorBio: z
    .string()
    .min(10, "Bio must be at least 10 characters")
    .max(500, "Bio must be at most 500 characters"),

  publishedAt: z.string().min(1, "Published date is required"),
});

export type BlogPostFormInput = z.input<typeof blogPostFormSchema>;

export type BlogPostFormData = z.output<typeof blogPostFormSchema>;

export function toApiPayload(
  form: BlogPostFormData,
  coverImage: {
    url: string;
    publicId: string;
    width: number;
    height: number;
    format: string;
    bytes: number;
  },
) {
  return {
    slug: form.slug,
    title: form.title,
    excerpt: form.excerpt,
    category: form.category,
    tags: form.tags,

    coverImage,

    author: {
      name: form.authorName,
      role: form.authorRole,
      initials: form.authorInitials,
      bio: form.authorBio,
    },

    publishedAt: new Date(form.publishedAt).toISOString(),
  };
}

export function toFormData(post: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: {
    url: string;
  };
  author: {
    name: string;
    role: string;
    initials: string;
    bio: string;
  };
  publishedAt: string;
}): BlogPostFormInput {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags.join(", "),

    coverImage: post.coverImage.url,

    authorName: post.author.name,
    authorRole: post.author.role,
    authorInitials: post.author.initials,
    authorBio: post.author.bio,

    publishedAt: post.publishedAt.split("T")[0] ?? "",
  };
}