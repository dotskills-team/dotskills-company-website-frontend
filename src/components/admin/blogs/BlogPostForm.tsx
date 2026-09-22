'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import {
  blogPostFormSchema,
  toApiPayload,
  toFormData,
  type BlogPostFormData,
} from '../../../lib/validations/blog.schema.js';

import {
  useCreateBlogPost,
  useUpdateBlogPost,
  useBlogPostById,
} from '../../../lib/queries/blog.queries.js';

import { FormField, inputClass } from './FormField.js';
import { Spinner } from '../../../components/ui/spinner.js';
import type { BlogPost } from '../../../types/blog.js';

const CATEGORIES = ['ERP', 'Web Development', 'Mobile', 'AI', 'Cloud', 'Security'];

interface Props {
  mode: 'create' | 'edit';
  postId?: string;
  initialData?: BlogPost;
}

export function BlogPostForm({ mode, postId, initialData }: Props) {
  const router = useRouter();

  // Edit mode এ fetch (fallback — যদি page server-side দেয় না)
  const { data: fetchedPost, isLoading: isLoadingPost } = useBlogPostById(
    postId ?? '',
    mode === 'edit' && !initialData && Boolean(postId)
  );

  const post = initialData ?? fetchedPost;

  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<BlogPostFormData>({
    resolver: zodResolver(blogPostFormSchema),
    defaultValues: {
      slug: '',
      title: '',
      excerpt: '',
      category: 'ERP',
      tags: [] as unknown as string[],
      coverImage: '',
      authorName: '',
      authorRole: '',
      authorInitials: '',
      authorBio: '',
      publishedAt: new Date().toISOString().split('T')[0] ?? '',
    },
  });

  // Edit mode এ form reset when data loads
  useEffect(() => {
    if (mode === 'edit' && post) {
      reset(toFormData(post));
    }
  }, [mode, post, reset]);

  const onSubmit = async (values: BlogPostFormData) => {
    const payload = toApiPayload(values);

    try {
      if (mode === 'create') {
        await createMutation.mutateAsync(payload);
        toast.success('Blog post created successfully');
        router.push('/admin/blogs');
      } else if (postId) {
        await updateMutation.mutateAsync({ id: postId, payload });
        toast.success('Blog post updated successfully');
        router.push('/admin/blogs');
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong';
      toast.error(message);
    }
  };

  if (mode === 'edit' && isLoadingPost) {
    return (
      <div className="flex items-center gap-2 p-8 text-sm text-neutral-500">
        <Spinner /> Loading post...
      </div>
    );
  }

  const busy = isSubmitting || createMutation.isPending || updateMutation.isPending;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* ── Basic Info ── */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-lg font-semibold">Basic Information</h2>

        <FormField label="Slug" error={errors.slug?.message} required hint="URL-friendly: lowercase letters, numbers, hyphens only">
          <input {...register('slug')} className={inputClass} placeholder="erp-systems-that-scale" />
        </FormField>

        <FormField label="Title" error={errors.title?.message} required>
          <input {...register('title')} className={inputClass} placeholder="ERP systems that actually scale" />
        </FormField>

        <FormField label="Excerpt" error={errors.excerpt?.message} required hint="Max 300 characters">
          <textarea
            {...register('excerpt')}
            rows={3}
            className={inputClass}
            placeholder="Short summary shown on listing pages..."
          />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="Category" error={errors.category?.message} required>
            <select {...register('category')} className={inputClass}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </FormField>

          <FormField label="Published Date" error={errors.publishedAt?.message} required>
            <input type="date" {...register('publishedAt')} className={inputClass} />
          </FormField>
        </div>

        <FormField
          label="Tags"
          error={errors.tags?.message as string | undefined}
          hint="Comma-separated: ERP, Architecture, Scaling"
        >
          <input
            {...register('tags')}
            className={inputClass}
            placeholder="ERP, Architecture, Scaling"
          />
        </FormField>

        <FormField
          label="Cover Image URL"
          error={errors.coverImage?.message}
          required
          hint="Path or full URL: /services/erp.jpeg"
        >
          <input {...register('coverImage')} className={inputClass} placeholder="/services/erp.jpeg" />
        </FormField>
      </section>

      {/* ── Author Info ── */}
      <section className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-lg font-semibold">Author</h2>

        <div className="grid gap-4 sm:grid-cols-3">
          <FormField label="Name" error={errors.authorName?.message} required>
            <input {...register('authorName')} className={inputClass} placeholder="Farhan Kabir" />
          </FormField>

          <FormField label="Role" error={errors.authorRole?.message} required>
            <input {...register('authorRole')} className={inputClass} placeholder="Head of Engineering" />
          </FormField>

          <FormField label="Initials" error={errors.authorInitials?.message} required hint="Exactly 2 chars">
            <input
              {...register('authorInitials')}
              maxLength={2}
              className={inputClass}
              placeholder="FK"
            />
          </FormField>
        </div>

        <FormField label="Bio" error={errors.authorBio?.message} required hint="Max 500 characters">
          <textarea
            {...register('authorBio')}
            rows={3}
            className={inputClass}
            placeholder="Short author bio..."
          />
        </FormField>
      </section>

      {/* ── Actions ── */}
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={busy}
          className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={busy || (mode === 'edit' && !isDirty)}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {busy && <Spinner className="text-white" />}
          {mode === 'create' ? 'Create Post' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}