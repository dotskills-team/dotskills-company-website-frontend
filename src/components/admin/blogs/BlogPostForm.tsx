
"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import {
  blogPostFormSchema,
  toApiPayload,
  toFormData,
  type BlogPostFormData,
  type BlogPostFormInput,
} from "@/lib/validations/blog.schema";

import {
  useCreateBlogPost,
  useUpdateBlogPost,
  useBlogPostById,
} from "@/lib/queries/blog.queries";

import { FormField, inputClass } from "./FormField";
import { Spinner } from "@/components/ui/spinner";
import type { BlogPost } from "@/types/blog";

const CATEGORIES = [
  "ERP",
  "Web Development",
  "Mobile",
  "AI",
  "Cloud",
  "Security",
];

interface Props {
  mode: "create" | "edit";
  postId?: string;
  initialData?: BlogPost;
}

export function BlogPostForm({
  mode,
  postId,
  initialData,
}: Props) {
  const router = useRouter();

  const {
    data: fetchedPost,
    isLoading: isLoadingPost,
  } = useBlogPostById(
    postId ?? "",
    mode === "edit" &&
      !initialData &&
      Boolean(postId),
  );

  const post = initialData ?? fetchedPost;

  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();

  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
      isDirty,
    },
  } = useForm<
    BlogPostFormInput,
    unknown,
    BlogPostFormData
  >({
    resolver: zodResolver(blogPostFormSchema),

    defaultValues: {
      slug: "",
      title: "",
      excerpt: "",
      category: "ERP",
      tags: "",
      coverImage: "",
      authorName: "",
      authorRole: "",
      authorInitials: "",
      authorBio: "",
      publishedAt:
        new Date().toISOString().split("T")[0] ?? "",
    },
  });

  useEffect(() => {
    if (mode === "edit" && post) {
      reset(toFormData(post));
    }
  }, [mode, post, reset]);

  const onSubmit = async (
    values: BlogPostFormData,
  ): Promise<void> => {
    try {
      const payload = toApiPayload(values);

      if (mode === "create") {
        await createMutation.mutateAsync(payload);

        toast.success(
          "Blog post created successfully",
        );

        router.push("/admin/blogs");
        return;
      }

      if (postId) {
        await updateMutation.mutateAsync({
          id: postId,
          payload,
        });

        toast.success(
          "Blog post updated successfully",
        );

        router.push("/admin/blogs");
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      toast.error(message);
    }
  };

  if (mode === "edit" && isLoadingPost) {
    return (
      <div className="flex items-center gap-2 p-8 text-sm text-neutral-500">
        <Spinner />
        Loading post...
      </div>
    );
  }

  const busy =
    isSubmitting ||
    createMutation.isPending ||
    updateMutation.isPending;

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      {/* Basic Information */}
      <section className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Add the main information for your blog post.
          </p>
        </div>

        <FormField
          label="Slug"
          {...(errors.slug?.message
            ? { error: errors.slug.message }
            : {})}
          required
          hint="URL-friendly: lowercase letters, numbers, and hyphens only"
        >
          <input
            {...register("slug")}
            className={inputClass}
            placeholder="erp-systems-that-scale"
          />
        </FormField>

        <FormField
          label="Title"
          {...(errors.title?.message
            ? { error: errors.title.message }
            : {})}
          required
        >
          <input
            {...register("title")}
            className={inputClass}
            placeholder="ERP systems that actually scale"
          />
        </FormField>

        <FormField
          label="Excerpt"
          {...(errors.excerpt?.message
            ? { error: errors.excerpt.message }
            : {})}
          required
          hint="Maximum 300 characters"
        >
          <textarea
            {...register("excerpt")}
            rows={3}
            className={inputClass}
            placeholder="Short summary shown on listing pages..."
          />
        </FormField>

        <div className="grid gap-5 md:grid-cols-2">
          <FormField
            label="Category"
            {...(errors.category?.message
              ? { error: errors.category.message }
              : {})}
            required
          >
            <select
              {...register("category")}
              className={inputClass}
            >
              {CATEGORIES.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            label="Published Date"
            {...(errors.publishedAt?.message
              ? {
                  error: errors.publishedAt.message,
                }
              : {})}
            required
          >
            <input
              type="date"
              {...register("publishedAt")}
              className={inputClass}
            />
          </FormField>
        </div>

        <FormField
          label="Tags"
          {...(typeof errors.tags?.message === "string"
            ? { error: errors.tags.message }
            : {})}
          hint="Comma-separated: ERP, Architecture, Scaling"
        >
          <input
            {...register("tags")}
            className={inputClass}
            placeholder="ERP, Architecture, Scaling"
          />
        </FormField>

        <FormField
          label="Cover Image URL"
          {...(errors.coverImage?.message
            ? { error: errors.coverImage.message }
            : {})}
          required
          hint="Path or full URL: /services/erp.jpeg"
        >
          <input
            {...register("coverImage")}
            className={inputClass}
            placeholder="/services/erp.jpeg"
          />
        </FormField>
      </section>

      {/* Author Information */}
      <section className="space-y-6 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
            Author Information
          </h2>

          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Add the author information displayed with
            the blog post.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <FormField
            label="Name"
            {...(errors.authorName?.message
              ? {
                  error: errors.authorName.message,
                }
              : {})}
            required
          >
            <input
              {...register("authorName")}
              className={inputClass}
              placeholder="Farhan Kabir"
            />
          </FormField>

          <FormField
            label="Role"
            {...(errors.authorRole?.message
              ? {
                  error: errors.authorRole.message,
                }
              : {})}
            required
          >
            <input
              {...register("authorRole")}
              className={inputClass}
              placeholder="Head of Engineering"
            />
          </FormField>

          <FormField
            label="Initials"
            {...(errors.authorInitials?.message
              ? {
                  error: errors.authorInitials.message,
                }
              : {})}
            required
            hint="Exactly 2 characters"
          >
            <input
              {...register("authorInitials")}
              maxLength={2}
              className={inputClass}
              placeholder="FK"
            />
          </FormField>
        </div>

        <FormField
          label="Bio"
          {...(errors.authorBio?.message
            ? { error: errors.authorBio.message }
            : {})}
          required
          hint="Maximum 500 characters"
        >
          <textarea
            {...register("authorBio")}
            rows={4}
            className={inputClass}
            placeholder="Short author bio..."
          />
        </FormField>
      </section>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={busy}
          className="rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={
            busy ||
            (mode === "edit" && !isDirty)
          }
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {busy && (
            <Spinner className="text-white" />
          )}

          {mode === "create"
            ? "Create Post"
            : "Save Changes"}
        </button>
      </div>
    </form>
  );
}

