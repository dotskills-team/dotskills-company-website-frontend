// import { z } from "zod";

// import type { BlogImage, BlogPost } from "@/types/blog";

// const MAX_TAGS = 10;

// const splitTags = (value: string): string[] =>
//   value
//     .split(",")
//     .map((tag) => tag.trim())
//     .filter(Boolean);

// /** Rules mirror the backend validation so users get instant feedback. */
// export const blogPostFormSchema = z.object({
//   slug: z
//     .string()
//     .trim()
//     .min(3, "Slug must be at least 3 characters")
//     .max(200, "Slug must be at most 200 characters")
//     .regex(
//       /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
//       "Use lowercase letters, numbers and single hyphens (e.g. my-first-post)",
//     ),

//   title: z
//     .string()
//     .trim()
//     .min(5, "Title must be at least 5 characters")
//     .max(200, "Title must be at most 200 characters"),

//   excerpt: z
//     .string()
//     .trim()
//     .min(10, "Excerpt must be at least 10 characters")
//     .max(300, "Excerpt must be at most 300 characters"),
// // blogPostFormSchema এর ভেতরে
// content: z
//   .string()
//   .refine(
//     (html) => html.replace(/<[^>]*>/g, "").trim().length > 0 || /<img\s/i.test(html),
//     "Content is required",
//   ),
//   category: z
//     .string()
//     .trim()
//     .min(2, "Category is required")
//     .max(50, "Category must be at most 50 characters"),

//   tags: z
//     .string()
//     .transform(splitTags)
//     .pipe(
//       z
//         .array(z.string().max(30, "Each tag must be 30 characters or less"))
//         .max(MAX_TAGS, `Maximum ${MAX_TAGS} tags allowed`),
//     ),

//   /** Full Cloudinary metadata lives in the form (no separate state needed). */
//   coverImage: z
//     .custom<BlogImage | null>()
//     .refine(
//       (value): value is BlogImage => value != null && Boolean(value.url),
//       "Cover image is required",
//     ),

//   authorName: z.string().trim().min(2, "Author name is required").max(100),

//   authorRole: z.string().trim().min(2, "Author role is required").max(100),

//   authorInitials: z
//     .string()
//     .trim()
//     .length(2, "Initials must be exactly 2 characters")
//     .transform((value) => value.toUpperCase()),

//   authorBio: z
//     .string()
//     .trim()
//     .min(10, "Bio must be at least 10 characters")
//     .max(500, "Bio must be at most 500 characters"),

//   publishedAt: z.string().min(1, "Published date is required"),
// });

// export type BlogPostFormInput = z.input<typeof blogPostFormSchema>;
// export type BlogPostFormData = z.output<typeof blogPostFormSchema>;

// /** Form values → API payload */
// export function toApiPayload(form: BlogPostFormData) {
//   return {
//     slug: form.slug,
//     title: form.title,
//     excerpt: form.excerpt,
//     category: form.category,
//     tags: form.tags,
//     coverImage: form.coverImage,
//     author: {
//       name: form.authorName,
//       role: form.authorRole,
//       initials: form.authorInitials,
//       bio: form.authorBio,
//     },
//     publishedAt: new Date(form.publishedAt).toISOString(),
//   };
// }

// /** API post → form values (edit mode) */
// export function toFormData(post: BlogPost): BlogPostFormInput {
//   return {
//     slug: post.slug,
//     title: post.title,
//     excerpt: post.excerpt,
//     category: post.category,
//     tags: post.tags.join(", "),
//     coverImage: post.coverImage,
//     authorName: post.author.name,
//     authorRole: post.author.role,
//     authorInitials: post.author.initials,
//     authorBio: post.author.bio,
//     publishedAt: post.publishedAt.split("T")[0] ?? "",
//   };
// }
import { z } from "zod";

import type { BlogImage, BlogPost } from "@/types/blog";

const MAX_TAGS = 10;

const splitTags = (value: string): string[] =>
  value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

/** Rich text HTML must contain visible text or at least one image. */
const hasRichTextContent = (html: string): boolean =>
  html.replace(/<[^>]*>/g, "").trim().length > 0 || /<img\s/i.test(html);

/** Rules mirror the backend validation so users get instant feedback. */
export const blogPostFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, "Slug must be at least 3 characters")
    .max(200, "Slug must be at most 200 characters")
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase letters, numbers and single hyphens (e.g. my-first-post)",
    ),

  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters")
    .max(200, "Title must be at most 200 characters"),

  excerpt: z
    .string()
    .trim()
    .min(10, "Excerpt must be at least 10 characters")
    .max(300, "Excerpt must be at most 300 characters"),

  /** Rich text editor output (HTML). */
  description: z
    .string()
    .max(100000, "Description is too long")
    .refine(hasRichTextContent, "Description is required"),

  category: z
    .string()
    .trim()
    .min(2, "Category is required")
    .max(50, "Category must be at most 50 characters"),

  tags: z
    .string()
    .transform(splitTags)
    .pipe(
      z
        .array(z.string().max(30, "Each tag must be 30 characters or less"))
        .max(MAX_TAGS, `Maximum ${MAX_TAGS} tags allowed`),
    ),

  /** Full Cloudinary metadata lives in the form (no separate state needed). */
  coverImage: z
    .custom<BlogImage | null>()
    .refine(
      (value): value is BlogImage => value != null && Boolean(value.url),
      "Cover image is required",
    ),

  authorName: z.string().trim().min(2, "Author name is required").max(100),

  authorRole: z.string().trim().min(2, "Author role is required").max(100),

  authorInitials: z
    .string()
    .trim()
    .length(2, "Initials must be exactly 2 characters")
    .transform((value) => value.toUpperCase()),

  authorBio: z
    .string()
    .trim()
    .min(10, "Bio must be at least 10 characters")
    .max(500, "Bio must be at most 500 characters"),

  publishedAt: z.string().min(1, "Published date is required"),
});

export type BlogPostFormInput = z.input<typeof blogPostFormSchema>;
export type BlogPostFormData = z.output<typeof blogPostFormSchema>;

/** Form values → API payload */
export function toApiPayload(form: BlogPostFormData) {
  return {
    slug: form.slug,
    title: form.title,
    excerpt: form.excerpt,
    description: form.description,
    category: form.category,
    tags: form.tags,
    coverImage: form.coverImage,
    author: {
      name: form.authorName,
      role: form.authorRole,
      initials: form.authorInitials,
      bio: form.authorBio,
    },
    publishedAt: new Date(form.publishedAt).toISOString(),
  };
}

/** API post → form values (edit mode) */
export function toFormData(post: BlogPost): BlogPostFormInput {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    description: post.description ?? "",
    category: post.category,
    tags: post.tags.join(", "),
    coverImage: post.coverImage,
    authorName: post.author.name,
    authorRole: post.author.role,
    authorInitials: post.author.initials,
    authorBio: post.author.bio,
    publishedAt: post.publishedAt.split("T")[0] ?? "",
  };
}