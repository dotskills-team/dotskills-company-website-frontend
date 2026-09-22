import { z } from 'zod';

export const blogPostFormSchema = z.object({
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .max(200)
    .regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens'),
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters').max(300),
  category: z.string().min(2, 'Category is required').max(50),
  tags: z.string().transform((v) =>
    v
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
  ),
  coverImage: z.string().min(1, 'Cover image is required'),
  authorName: z.string().min(2, 'Author name is required'),
  authorRole: z.string().min(2, 'Author role is required'),
  authorInitials: z.string().length(2, 'Initials must be exactly 2 characters'),
  authorBio: z.string().min(10, 'Bio must be at least 10 characters').max(500),
  publishedAt: z.string().min(1, 'Published date is required'),
});

export type BlogPostFormData = z.infer<typeof blogPostFormSchema>;

// Transform form data → API payload
export function toApiPayload(form: BlogPostFormData) {
  return {
    slug: form.slug,
    title: form.title,
    excerpt: form.excerpt,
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

// Transform API post → form data (edit mode)
export function toFormData(post: {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  coverImage: string;
  author: { name: string; role: string; initials: string; bio: string };
  publishedAt: string;
}): BlogPostFormData {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags.join(', ') as unknown as string[],
    coverImage: post.coverImage,
    authorName: post.author.name,
    authorRole: post.author.role,
    authorInitials: post.author.initials,
    authorBio: post.author.bio,
    publishedAt: post.publishedAt.split('T')[0] ?? '',
  };
}