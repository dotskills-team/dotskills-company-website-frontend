"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import { ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

import { AppButton } from "@/components/common/appbutton";
import { mediaApi } from "@/lib/api/media.api";
import { getErrorMessage } from "@/lib/utils/error";
import type { BlogImage } from "@/types/blog";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB (same as backend)
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

interface CoverImageUploaderProps {
  value: BlogImage | null;
  onChange: (image: BlogImage | null) => void;
  onUploadingChange?: (uploading: boolean) => void;
  error?: string | undefined;
  disabled?: boolean;
}

export function CoverImageUploader({
  value,
  onChange,
  onUploadingChange,
  error,
  disabled = false,
}: CoverImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const setUploading = (state: boolean) => {
    setIsUploading(state);
    onUploadingChange?.(state);
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];

    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error("Invalid format. Use JPG, PNG, WEBP or GIF.");
      input.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("Image size must be 5MB or less.");
      input.value = "";
      return;
    }

    try {
      setUploading(true);
      const image = await mediaApi.uploadBlogImage(file);
      onChange(image);
      toast.success("Cover image uploaded.");
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to upload image. Please try again."));
    } finally {
      setUploading(false);
      input.value = "";
    }
  };

  const handleRemove = () => {
    onChange(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        onChange={handleFileChange}
        className="hidden"
        tabIndex={-1}
      />

      {!value ? (
        <button
          type="button"
          className="ui-dropzone"
          disabled={disabled || isUploading}
          aria-invalid={Boolean(error)}
          onClick={() => inputRef.current?.click()}
        >
          {isUploading ? (
            <>
              <Loader2 className="h-8 w-8 animate-spin" aria-hidden />
              <span className="text-sm font-medium">Uploading image…</span>
            </>
          ) : (
            <>
              <span className="ui-dropzone-icon">
                <Upload className="h-5 w-5" aria-hidden />
              </span>
              <span className="text-sm font-semibold">Click to upload cover image</span>
              <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                JPG, PNG, WEBP or GIF · Maximum 5MB
              </span>
            </>
          )}
        </button>
      ) : (
        <div className="ui-image-preview">
          <div className="ui-image-frame">
            <Image
              src={value.url}
              alt="Blog cover preview"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>

          <div className="flex items-center justify-between gap-4 p-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <ImageIcon
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--muted-foreground)" }}
                  aria-hidden
                />
                <p className="truncate text-sm font-medium">{value.publicId}</p>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="ui-badge ui-badge-secondary">
                  {value.format.toUpperCase()}
                </span>
                <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {value.width} × {value.height} · {Math.round(value.bytes / 1024)} KB
                </span>
              </div>
            </div>

            <AppButton
              variant="danger"
              size="sm"
              onClick={handleRemove}
              disabled={disabled || isUploading}
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Remove
            </AppButton>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="ui-error">
          {error}
        </p>
      )}
    </div>
  );
}
