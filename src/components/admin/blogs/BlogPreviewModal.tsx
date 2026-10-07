"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";

import { AppButton } from "@/components/common/appbutton";
import { Modal } from "@/components/common/modal";
import type { BlogPost } from "@/types/blog";

interface BlogPreviewModalProps {
  open: boolean;
  post: BlogPost | null;
  onClose: () => void;
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "long" });

/** Collapsed height of the description preview (px). */
const COLLAPSED_HEIGHT = 160;

function DescriptionPreview({ html }: { html: string }) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const measure = () => setOverflowing(el.scrollHeight > COLLAPSED_HEIGHT + 8);
    measure();

    // images load later and change the height
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [html]);

  const isClamped = overflowing && !expanded;

  return (
    <div>
      <div className="relative">
        <div
          ref={contentRef}
          className="rte-content overflow-hidden transition-[max-height] duration-300"
          style={{ maxHeight: expanded ? "none" : COLLAPSED_HEIGHT }}
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {isClamped && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
            style={{
              background:
                "linear-gradient(to bottom, transparent, var(--background, #fff))",
            }}
          />
        )}
      </div>

      {overflowing && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="mt-2 inline-flex items-center gap-1 text-sm font-medium"
          style={{ color: "var(--primary, #6366f1)" }}
        >
          {expanded ? (
            <>
              Show less <ChevronUp className="h-4 w-4" aria-hidden />
            </>
          ) : (
            <>
              Show more <ChevronDown className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
      )}
    </div>
  );
}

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

        {/* Description (rich text) — collapsed by default */}
        <div className="border-t pt-5" style={{ borderColor: "var(--border)" }}>
          <h4
            className="mb-3 text-xs font-semibold uppercase tracking-wider"
            style={{ color: "var(--muted-foreground)" }}
          >
            Description
          </h4>

          {post.description ? (
            <DescriptionPreview key={post.id} html={post.description} />
          ) : (
            <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
              No description added yet.
            </p>
          )}
        </div>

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