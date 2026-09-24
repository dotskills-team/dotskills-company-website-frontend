"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  ImageIcon,
  Loader2,
  Trash2,
  Upload,
  X,
} from "lucide-react";

import {
  blogPostFormSchema,
  toApiPayload,
  toFormData,
  type BlogPostFormData,
  type BlogPostFormInput,
} from "@/lib/validations/blog.schema";

import type { BlogImage } from "@/types/blog";

import { mediaApi } from "@/lib/api/media.api";

import {
  useBlogPostById,
  useCreateBlogPost,
  useUpdateBlogPost,
} from "@/lib/queries/blog.queries";

interface BlogPostFormProps {
  mode: "create" | "edit";
  postId?: string;
  onSuccess?: () => void;
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];

export default function BlogPostForm({
  mode,
  postId,
  onSuccess,
}: BlogPostFormProps) {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  /* ─────────────────────────────
     BLOG DATA
  ───────────────────────────── */

  const {
    data: post,
    isLoading: isPostLoading,
  } = useBlogPostById(
    postId ?? "",
    mode === "edit" && Boolean(postId),
  );

  /* ─────────────────────────────
     MUTATIONS
  ───────────────────────────── */

  const createMutation = useCreateBlogPost();
  const updateMutation = useUpdateBlogPost();

  /* ─────────────────────────────
     IMAGE STATE
  ───────────────────────────── */

  const [coverImage, setCoverImage] =
    useState<BlogImage | null>(null);

  const [isUploadingImage, setIsUploadingImage] =
    useState(false);

  /* ─────────────────────────────
     FORM
  ───────────────────────────── */

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<BlogPostFormInput, unknown, BlogPostFormData>({
    resolver: zodResolver(blogPostFormSchema),

    defaultValues: {
      slug: "",
      title: "",
      excerpt: "",
      category: "",
      tags: "",
      coverImage: "",
      authorName: "",
      authorRole: "",
      authorInitials: "",
      authorBio: "",
      publishedAt: "",
    },
  });

  /* ─────────────────────────────
     EDIT MODE INITIALIZATION
  ───────────────────────────── */

  useEffect(() => {
    if (mode !== "edit" || !post) {
      return;
    }

    reset(toFormData(post));

    setCoverImage(post.coverImage);

    setValue("coverImage", post.coverImage.url, {
      shouldValidate: true,
    });
  }, [
    mode,
    post,
    reset,
    setValue,
  ]);

  /* ─────────────────────────────
     IMAGE UPLOAD
  ───────────────────────────── */

  const handleImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error(
        "Invalid image format. Use JPG, PNG, WEBP or GIF.",
      );

      event.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error(
        "Image size must be 5MB or less.",
      );

      event.target.value = "";
      return;
    }

    try {
      setIsUploadingImage(true);

      const uploadedImage =
        await mediaApi.uploadBlogImage(file);

      setCoverImage(uploadedImage);

      setValue("coverImage", uploadedImage.url, {
        shouldDirty: true,
        shouldTouch: true,
        shouldValidate: true,
      });

      toast.success(
        "Cover image uploaded successfully.",
      );
    } catch (error) {
      console.error(
        "Cover image upload failed:",
        error,
      );

      toast.error(
        "Failed to upload image. Please try again.",
      );
    } finally {
      setIsUploadingImage(false);

      event.target.value = "";
    }
  };

  /* ─────────────────────────────
     REMOVE IMAGE
  ───────────────────────────── */

  const handleRemoveImage = () => {
    setCoverImage(null);

    setValue("coverImage", "", {
      shouldDirty: true,
      shouldTouch: true,
      shouldValidate: true,
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  /* ─────────────────────────────
     SUBMIT
  ───────────────────────────── */

  const onSubmit = async (
    values: BlogPostFormData,
  ) => {
    if (!coverImage) {
      toast.error("Please upload a cover image.");
      return;
    }

    try {
      const payload = toApiPayload(
        values,
        coverImage,
      );

      /* ─────────────────────
         CREATE
      ───────────────────── */

      if (mode === "create") {
        await createMutation.mutateAsync(payload);

        toast.success(
          "Blog post created successfully.",
        );

        onSuccess?.();

        setTimeout(() => {
          router.push("/admin/blogs");
        }, 800);

        return;
      }

      /* ─────────────────────
         UPDATE
      ───────────────────── */

      if (!postId) {
        toast.error("Blog post ID is missing.");
        return;
      }

      await updateMutation.mutateAsync({
        id: postId,
        payload,
      });

      toast.success(
        "Blog post updated successfully.",
      );

      onSuccess?.();

      setTimeout(() => {
        router.push("/admin/blogs");
      }, 800);
    } catch (error) {
      console.error(
        "Blog post save failed:",
        error,
      );

      toast.error(
        mode === "create"
          ? "Failed to create blog post. Please try again."
          : "Failed to update blog post. Please try again.",
      );
    }
  };

  /* ─────────────────────────────
     BUSY STATE
  ───────────────────────────── */

  const busy =
    isSubmitting ||
    createMutation.isPending ||
    updateMutation.isPending ||
    isUploadingImage;

  /* ─────────────────────────────
     EDIT LOADING
  ───────────────────────────── */

  if (
    mode === "edit" &&
    isPostLoading
  ) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  /* ─────────────────────────────
     FORM
  ───────────────────────────── */

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-8"
    >
      {/* ─────────────────────────
          BASIC INFORMATION
      ───────────────────────── */}

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Add the main information for your blog post.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Title */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Title
            </label>

            <input
              {...register("title")}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
              placeholder="Enter blog title"
            />

            {errors.title && (
              <p className="mt-1 text-sm text-red-500">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Slug */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Slug
            </label>

            <input
              {...register("slug")}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
              placeholder="blog-post-slug"
            />

            {errors.slug && (
              <p className="mt-1 text-sm text-red-500">
                {errors.slug.message}
              </p>
            )}
          </div>

          {/* Category */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Category
            </label>

            <input
              {...register("category")}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
              placeholder="Technology"
            />

            {errors.category && (
              <p className="mt-1 text-sm text-red-500">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Published Date */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Published Date
            </label>

            <input
              type="date"
              {...register("publishedAt")}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
            />

            {errors.publishedAt && (
              <p className="mt-1 text-sm text-red-500">
                {errors.publishedAt.message}
              </p>
            )}
          </div>
        </div>

        {/* Excerpt */}

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium">
            Excerpt
          </label>

          <textarea
            {...register("excerpt")}
            rows={4}
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
            placeholder="Write a short description of the blog post..."
          />

          {errors.excerpt && (
            <p className="mt-1 text-sm text-red-500">
              {errors.excerpt.message}
            </p>
          )}
        </div>

        {/* Tags */}

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium">
            Tags
          </label>

          <input
            {...register("tags")}
            className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
            placeholder="Next.js, React, TypeScript"
          />

          <p className="mt-1 text-xs text-gray-500">
            Separate multiple tags with commas.
          </p>

          {errors.tags && (
            <p className="mt-1 text-sm text-red-500">
              {errors.tags.message}
            </p>
          )}
        </div>
      </section>

      {/* ─────────────────────────
          COVER IMAGE
      ───────────────────────── */}

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Cover Image
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Upload the main image for this blog post.
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          onChange={handleImageUpload}
          className="hidden"
        />

        {!coverImage ? (
          <button
            type="button"
            disabled={isUploadingImage}
            onClick={() =>
              fileInputRef.current?.click()
            }
            className="flex min-h-[220px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 transition hover:border-gray-500 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isUploadingImage ? (
              <>
                <Loader2 className="mb-3 h-8 w-8 animate-spin text-gray-500" />

                <span className="text-sm font-medium text-gray-700">
                  Uploading image...
                </span>
              </>
            ) : (
              <>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
                  <Upload className="h-5 w-5 text-gray-700" />
                </div>

                <span className="text-sm font-semibold text-gray-900">
                  Click to upload cover image
                </span>

                <span className="mt-1 text-xs text-gray-500">
                  JPG, PNG, WEBP or GIF • Maximum 5MB
                </span>
              </>
            )}
          </button>
        ) : (
          <div className="overflow-hidden rounded-2xl border">
            <div className="relative aspect-[16/8] w-full bg-gray-100">
              <Image
                src={coverImage.url}
                alt="Blog cover preview"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />

              <div className="absolute right-3 top-3">
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  disabled={busy}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-md transition hover:bg-white disabled:opacity-50"
                  aria-label="Remove cover image"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 shrink-0 text-gray-500" />

                  <p className="truncate text-sm font-medium text-gray-900">
                    {coverImage.publicId}
                  </p>
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  {coverImage.width &&
                  coverImage.height
                    ? `${coverImage.width} × ${coverImage.height} · `
                    : ""}

                  {coverImage.format
                    ? `${coverImage.format.toUpperCase()} · `
                    : ""}

                  {coverImage.bytes
                    ? `${Math.round(
                        coverImage.bytes / 1024,
                      )} KB`
                    : ""}
                </p>
              </div>

              <button
                type="button"
                onClick={handleRemoveImage}
                disabled={busy}
                className="flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            </div>
          </div>
        )}

        {errors.coverImage && (
          <p className="mt-2 text-sm text-red-500">
            {errors.coverImage.message}
          </p>
        )}
      </section>

      {/* ─────────────────────────
          AUTHOR
      ───────────────────────── */}

      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900">
            Author
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Add the author information displayed with the article.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Name */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Name
            </label>

            <input
              {...register("authorName")}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
              placeholder="John Doe"
            />

            {errors.authorName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.authorName.message}
              </p>
            )}
          </div>

          {/* Role */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Role
            </label>

            <input
              {...register("authorRole")}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
              placeholder="Software Engineer"
            />

            {errors.authorRole && (
              <p className="mt-1 text-sm text-red-500">
                {errors.authorRole.message}
              </p>
            )}
          </div>

          {/* Initials */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Initials
            </label>

            <input
              {...register("authorInitials")}
              maxLength={2}
              className="w-full rounded-xl border px-4 py-3 uppercase outline-none transition focus:border-black"
              placeholder="JD"
            />

            {errors.authorInitials && (
              <p className="mt-1 text-sm text-red-500">
                {errors.authorInitials.message}
              </p>
            )}
          </div>

          {/* Bio */}

          <div>
            <label className="mb-2 block text-sm font-medium">
              Bio
            </label>

            <textarea
              {...register("authorBio")}
              rows={3}
              className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-black"
              placeholder="Short author biography..."
            />

            {errors.authorBio && (
              <p className="mt-1 text-sm text-red-500">
                {errors.authorBio.message}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ─────────────────────────
          SUBMIT
      ───────────────────────── */}

      <div className="flex items-center justify-end gap-3">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-w-[150px] items-center justify-center gap-2 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}

          {isUploadingImage
            ? "Uploading..."
            : createMutation.isPending ||
                updateMutation.isPending
              ? "Saving..."
              : mode === "create"
                ? "Create Blog Post"
                : "Update Blog Post"}
        </button>
      </div>
    </form>
  );
}