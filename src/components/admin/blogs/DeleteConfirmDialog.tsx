"use client";

import { Trash2 } from "lucide-react";

import { AppButton } from "@/components/common/appbutton";
import { Modal } from "@/components/common/modal";
import { useDeleteBlogPost } from "@/lib/queries/blog.queries";
import { getErrorMessage } from "@/lib/utils/error";

interface DeleteConfirmDialogProps {
  open: boolean;
  postId: string;
  postTitle: string;
  onClose: () => void;
}

export function DeleteConfirmDialog({
  open,
  postId,
  postTitle,
  onClose,
}: DeleteConfirmDialogProps) {
  // Success / error toasts are handled inside the hook.
  const deleteMutation = useDeleteBlogPost();

  const handleDelete = () => {
    deleteMutation.mutate(postId, { onSuccess: onClose });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Delete blog post"
      description="This action cannot be undone."
      closeDisabled={deleteMutation.isPending}
      footer={
        <>
          <AppButton variant="outline" onClick={onClose} disabled={deleteMutation.isPending}>
            Cancel
          </AppButton>
          <AppButton variant="destructive" onClick={handleDelete} loading={deleteMutation.isPending}>
            <Trash2 className="h-4 w-4" aria-hidden />
            Delete post
          </AppButton>
        </>
      }
    >
      <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
        You are about to permanently delete{" "}
        <strong style={{ color: "var(--foreground)" }}>“{postTitle}”</strong>.
      </p>

      {deleteMutation.isError && (
        <p role="alert" className="ui-error mt-3">
          {getErrorMessage(deleteMutation.error, "Could not delete this post. Please try again.")}
        </p>
      )}
    </Modal>
  );
}
