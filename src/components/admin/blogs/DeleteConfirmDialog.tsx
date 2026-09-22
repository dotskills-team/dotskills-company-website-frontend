'use client';

import { useEffect } from 'react';
import { toast } from 'sonner';
import { useDeleteBlogPost } from '../../../lib/queries/blog.queries.js';
import { Spinner } from '../../../components/ui/spinner.js';
// import { useDeleteBlogPost } from '@/lib/query/blog.queries';
// import { Spinner } from '@/components/ui/spinner';

interface Props {
  open: boolean;
  postId: string;
  postTitle: string;
  onClose: () => void;
}

export function DeleteConfirmDialog({ open, postId, postTitle, onClose }: Props) {
  const deleteMutation = useDeleteBlogPost();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(postId);
      toast.success('Blog post deleted');
      onClose();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Delete failed';
      toast.error(message);
    }
  };

  const busy = deleteMutation.isPending;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && !busy && onClose()}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl dark:bg-neutral-900">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
          Delete blog post?
        </h3>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Are you sure you want to delete{' '}
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
            “{postTitle}”
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            disabled={busy}
            className="rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 disabled:opacity-50 dark:border-neutral-700 dark:hover:bg-neutral-800"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
          >
            {busy && <Spinner className="text-white" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}