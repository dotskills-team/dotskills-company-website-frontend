"use client";

import Image from "next/image";
import Link from "next/link";

import { AppButton } from "@/components/common/appbutton";
import { Modal } from "@/components/common/modal";
import type { BlogPost } from "@/types/blog";

interface BlogPreviewModalProps {
  open: boolean;
  post: BlogPost | null;
  onClose: () => void;
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });

export function BlogPreviewModal({ open, post, onClose }: BlogPreviewModalProps) {
  if (!post) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={post.title}
      description={`/${post.slug}`}
      footer={
        <>
          <AppButton variant="outline" size="sm" onClick={onClose}>
            Close
          </AppButton>
          <Link href={`/admin/blogs/${post.id}/edit`} className="ui-btn ui-btn-primary ui-btn-sm">
            Edit post
          </Link>
        </>
      }
    >
      <div className="space-y-5">
        <div className="ui-image-frame overflow-hidden" style={{ borderRadius: "var(--ui-radius-md)" }}>
          <Image
            src={post.coverImage.url}
            alt={`Cover image for ${post.title}`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="ui-badge">{post.category}</span>
          <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            {dateFormatter.format(new Date(post.publishedAt))}
          </span>
        </div>

        <p className="text-[0.9375rem] leading-7">{post.excerpt}</p>

        {post.tags.length > 0 && (
          <ul className="flex flex-wrap gap-2" aria-label="Tags">
            {post.tags.map((tag) => (
              <li key={tag} className="ui-badge ui-badge-secondary">
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-start gap-3 border-t pt-5" style={{ borderColor: "var(--border)" }}>
          <span className="ui-avatar" aria-hidden>
            {post.author.initials}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{post.author.name}</p>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {post.author.role}
            </p>
            <p className="mt-1 text-sm leading-6" style={{ color: "var(--muted-foreground)" }}>
              {post.author.bio}
            </p>
          </div>
        </div>
      </div>
    </Modal>
  );
}
