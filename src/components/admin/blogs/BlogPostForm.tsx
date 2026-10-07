"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm, type FieldErrors } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { ErrorState } from "@/components/admin/ErrorState";
import { AppButton } from "@/components/common/appbutton";
import { FormField } from "@/components/common/FormField";
import { SectionCard } from "@/components/common/SectionCard";
import { RichTextEditor } from "@/components/common/RichTextEditor";
import { ApiError } from "@/lib/api/client";
import {
  useBlogPostById,
  useCreateBlogPost,
  useUpdateBlogPost,
} from "@/lib/queries/blog.queries";
import { getErrorMessage } from "@/lib/utils/error";
import { slugify } from "@/lib/utils/slugify";
import { getBlogFormErrors } from "@/lib/validations/blog.error";
import {
  blogPostFormSchema,
  toApiPayload,
  toFormData,
  type BlogPostFormData,
  type BlogPostFormInput,
} from "@/lib/validations/blog.schema";

import { CoverImageUploader } from "@/components/common/CoverImageUploader";
// TODO: adjust to your real Cloudinary upload helper
import { mediaApi } from "@/lib/api/media.api";

interface BlogPostFormProps {
  mode: "create" | "edit";
  postId?: string;
  onSuccess?: () => void;
}

const LIST_ROUTE = "/admin/blogs";

const DEFAULT_VALUES: BlogPostFormInput = {
  slug: "",
  title: "",
  excerpt: "",
  description: "",
  category: "",
  tags: "",
  coverImage: null,
  authorName: "",
  authorRole: "",
  authorInitials: "",
  authorBio: "",
  publishedAt: "",
};

/** Uploads an image for the editor and returns its public URL. */
// async function uploadEditorImage(file: File): Promise<string> {
//   // TODO: replace with your actual upload call. It must resolve to the image URL string.
//   const result = await mediaApi.uploadImage(file);
//   return typeof result === "string" ? result : result.url;
// }
/** Uploads an image for the editor and returns its public URL. */
async function uploadEditorImage(file: File): Promise<string> {
  const image = await mediaApi.uploadBlogImage(file);
  return image.url;
}
function FormSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Loading form">
      {[260, 280, 220].map((height) => (
        <div key={height} className="ui-skeleton" style={{ height }} />
      ))}
    </div>
  );
}

export default function BlogPostForm({ mode, postId, onSuccess }: BlogPostFormProps) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [isUploading, setIsUploading] = useState(false);
  const hydratedRef = useRef(false);

  /* ───────── data & mutations ───────── */

  const postQuery = useBlogPostById(postId ?? "", isEdit && Boolean(postId));
  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();

  /* ───────── form ───────── */

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    watch,
    control,
    formState: { errors, isSubmitting, dirtyFields },
  } = useForm<BlogPostFormInput, unknown, BlogPostFormData>({
    resolver: zodResolver(blogPostFormSchema),
    defaultValues: DEFAULT_VALUES,
  });

  /* Fill the form ONCE when the post arrives (refetches must not wipe edits) */
  useEffect(() => {
    if (!isEdit || !postQuery.data || hydratedRef.current) return;

    reset(toFormData(postQuery.data));
    hydratedRef.current = true;
  }, [isEdit, postQuery.data, reset]);

  /* Auto-generate the slug from the title until the user edits the slug */
  const title = watch("title");
  const isSlugDirty = Boolean(dirtyFields.slug);

  useEffect(() => {
    if (isEdit || isSlugDirty) return;
    setValue("slug", slugify(title ?? ""));
  }, [isEdit, isSlugDirty, title, setValue]);

  /* ───────── submit ───────── */

  const isSaving =
    isSubmitting || createMutation.isPending || updateMutation.isPending;

  /** Shows backend field errors under the inputs; returns how many were mapped. */
  const showServerFieldErrors = (error: unknown): number => {
    if (!(error instanceof ApiError)) return 0;

    const fieldErrors = getBlogFormErrors(error);

    fieldErrors.forEach(({ field, message }) =>
      setError(field, { type: "server", message }),
    );

    return fieldErrors.length;
  };

  const onSubmit = async (values: BlogPostFormData) => {
    try {
      const payload = toApiPayload(values);

      if (isEdit) {
        if (!postId) {
          toast.error("Blog post ID is missing.");
          return;
        }

        await updateMutation.mutateAsync({ id: postId, payload });
        toast.success("Blog post updated successfully.");
      } else {
        await createMutation.mutateAsync(payload);
        toast.success("Blog post created successfully.");
      }

      onSuccess?.();
      router.push(LIST_ROUTE);
    } catch (error) {
      const mappedFields = showServerFieldErrors(error);
      const isConflict = error instanceof ApiError && error.statusCode === 409;

      toast.error(
        mappedFields > 0 && !isConflict
          ? "Please fix the highlighted fields."
          : getErrorMessage(
              error,
              isEdit
                ? "Failed to update blog post. Please try again."
                : "Failed to create blog post. Please try again.",
            ),
      );
    }
  };

  /** Runs when client-side validation fails (no network request is made). */
  const onInvalid = (formErrors: FieldErrors<BlogPostFormInput>) => {
    const firstField = Object.keys(formErrors)[0];
    const firstMessage = firstField
      ? (formErrors[firstField as keyof BlogPostFormInput]?.message as string | undefined)
      : undefined;

    toast.error(firstMessage ?? "Please fix the highlighted fields.");

    if (firstField) {
      document
        .getElementById(firstField)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  /* ───────── loading / error (edit mode) ───────── */

  if (isEdit && postQuery.isLoading) {
    return <FormSkeleton />;
  }

  if (isEdit && postQuery.isError) {
    const notFound =
      postQuery.error instanceof ApiError && postQuery.error.statusCode === 404;

    return (
      <ErrorState
        title={notFound ? "Post not found" : "Unable to load this post"}
        message={
          notFound
            ? "This blog post doesn't exist or has been removed."
            : getErrorMessage(postQuery.error)
        }
        onRetry={notFound ? () => router.push(LIST_ROUTE) : () => void postQuery.refetch()}
        retrying={postQuery.isFetching}
      />
    );
  }

  /* ───────── render ───────── */

  return (
    <form
      onSubmit={handleSubmit(onSubmit, onInvalid)}
      noValidate
      className="space-y-6"
    >
      {/* Basic information */}
      <SectionCard
        title="Basic information"
        description="Title, URL slug and a short summary shown in listings."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Title" htmlFor="title" required error={errors.title?.message}>
            <input
              id="title"
              {...register("title")}
              className="ui-input"
              placeholder="Enter blog title"
              aria-invalid={Boolean(errors.title)}
            />
          </FormField>

          <FormField
            label="Slug"
            htmlFor="slug"
            required
            error={errors.slug?.message}
            hint={isEdit ? undefined : "Generated from the title. You can edit it."}
          >
            <input
              id="slug"
              {...register("slug")}
              className="ui-input"
              placeholder="blog-post-slug"
              aria-invalid={Boolean(errors.slug)}
            />
          </FormField>

          <FormField label="Category" htmlFor="category" required error={errors.category?.message}>
            <input
              id="category"
              {...register("category")}
              className="ui-input"
              placeholder="Technology"
              aria-invalid={Boolean(errors.category)}
            />
          </FormField>

          <FormField label="Published date" htmlFor="publishedAt" required error={errors.publishedAt?.message}>
            <input
              id="publishedAt"
              type="date"
              {...register("publishedAt")}
              className="ui-input"
              aria-invalid={Boolean(errors.publishedAt)}
            />
          </FormField>
        </div>

        <FormField className="mt-5" label="Excerpt" htmlFor="excerpt" required error={errors.excerpt?.message}>
          <textarea
            id="excerpt"
            rows={4}
            {...register("excerpt")}
            className="ui-input"
            placeholder="Write a short description of the blog post…"
            aria-invalid={Boolean(errors.excerpt)}
          />
        </FormField>

        <FormField
          className="mt-5"
          label="Tags"
          htmlFor="tags"
          error={errors.tags?.message}
          hint="Separate tags with commas (maximum 10)."
        >
          <input
            id="tags"
            {...register("tags")}
            className="ui-input"
            placeholder="Next.js, React, TypeScript"
            aria-invalid={Boolean(errors.tags)}
          />
        </FormField>
      </SectionCard>

      {/* Description (rich text) */}
      <SectionCard
        title="Description"
        description="The full article. Use headings, lists, links and images to structure it."
      >
        <div id="description">
          <Controller
            control={control}
            name="description"
            render={({ field, fieldState }) => (
              <RichTextEditor
                value={field.value ?? ""}
                onChange={field.onChange}
                error={fieldState.error?.message}
                disabled={isSaving}
                minHeight={420}
                onImageUpload={uploadEditorImage}
                placeholder="Start writing your article…"
              />
            )}
          />
        </div>
      </SectionCard>

      {/* Cover image */}
      <SectionCard title="Cover image" description="The main image displayed with this blog post.">
        <Controller
          control={control}
          name="coverImage"
          render={({ field, fieldState }) => (
            <CoverImageUploader
              value={field.value}
              onChange={field.onChange}
              onUploadingChange={setIsUploading}
              error={fieldState.error?.message}
              disabled={isSaving}
            />
          )}
        />
      </SectionCard>

      {/* Author */}
      <SectionCard title="Author" description="Author details displayed with the article.">
        <div className="grid gap-5 md:grid-cols-2">
          <FormField label="Name" htmlFor="authorName" required error={errors.authorName?.message}>
            <input
              id="authorName"
              {...register("authorName")}
              className="ui-input"
              placeholder="John Doe"
              aria-invalid={Boolean(errors.authorName)}
            />
          </FormField>

          <FormField label="Role" htmlFor="authorRole" required error={errors.authorRole?.message}>
            <input
              id="authorRole"
              {...register("authorRole")}
              className="ui-input"
              placeholder="Software Engineer"
              aria-invalid={Boolean(errors.authorRole)}
            />
          </FormField>

          <FormField label="Initials" htmlFor="authorInitials" required error={errors.authorInitials?.message}>
            <input
              id="authorInitials"
              {...register("authorInitials")}
              maxLength={2}
              className="ui-input uppercase"
              placeholder="JD"
              aria-invalid={Boolean(errors.authorInitials)}
            />
          </FormField>

          <FormField label="Bio" htmlFor="authorBio" required error={errors.authorBio?.message}>
            <textarea
              id="authorBio"
              rows={3}
              {...register("authorBio")}
              className="ui-input"
              placeholder="Short author biography…"
              aria-invalid={Boolean(errors.authorBio)}
            />
          </FormField>
        </div>
      </SectionCard>

      {/* Actions */}
      <div className="ui-action-bar">
        <AppButton variant="outline" onClick={() => router.push(LIST_ROUTE)} disabled={isSaving}>
          Cancel
        </AppButton>

        <AppButton type="submit" loading={isSaving} disabled={isUploading} className="min-w-[10rem]">
          {isUploading ? "Uploading…" : isSaving ? "Saving…" : isEdit ? "Update post" : "Create post"}
        </AppButton>
      </div>
    </form>
  );
}