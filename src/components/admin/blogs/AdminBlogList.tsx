"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, FileText, Pencil, Search, Trash2 } from "lucide-react";

import { ErrorState } from "./../../../components/admin/ErrorState";
import { AppButton } from "./../../../components/common/appbutton";
import { useDebounce } from "@/hooks/useDebounce";
import { useBlogPosts } from "@/lib/queries/blog.queries";
import { getErrorMessage } from "@/lib/utils/error";
import type { BlogPost } from "@/types/blog";

import { BlogPreviewModal } from "./BlogPreviewModal";
import { DeleteConfirmDialog } from "./DeleteConfirmDialog";
import { Pagination } from "./Pagination";

const DEFAULT_PAGE_SIZE = 10;
const SKELETON_ROWS = 6;

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

const BORDER = "var(--border, rgba(127,127,127,0.2))";

const thStyle: React.CSSProperties = {
  position: "sticky",
  top: 0,
  zIndex: 1,
  whiteSpace: "nowrap",
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "var(--muted-foreground)",
  background: "var(--muted, rgba(127,127,127,0.08))",
};

function StatusBadge({ scheduled }: { scheduled: boolean }) {
  const color = scheduled ? "#f59e0b" : "#10b981";

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
      style={{
        color,
        background: `color-mix(in srgb, ${color} 14%, transparent)`,
        border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {scheduled ? "Scheduled" : "Published"}
    </span>
  );
}

const iconBtn =
  "inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors " +
  "hover:bg-[var(--muted,rgba(127,127,127,0.14))] focus-visible:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-[var(--primary,#6366f1)]";

export function AdminBlogList() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; title: string } | null>(null);
  const [previewPost, setPreviewPost] = useState<BlogPost | null>(null);
  const [now] = useState(() => Date.now()); // to mark scheduled posts

  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isFetching, isError, error, refetch } = useBlogPosts({
    page,
    limit: pageSize,
    includeUnpublished: true, // admins also see scheduled posts
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
  });

  const posts = data?.data ?? [];
  const meta = data?.meta;
  const isEmpty = !isLoading && !isError && posts.length === 0;
  const rowOffset = (page - 1) * pageSize;

  const handlePageChange = (next: number) => {
    setPage(next);
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLimitChange = (next: number) => {
    setPageSize(next);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="ui-search sm:max-w-sm sm:flex-1">
          <Search aria-hidden />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search posts…"
            aria-label="Search posts"
            className="ui-input"
          />
        </div>

        {meta && (
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            {meta.total} {meta.total === 1 ? "post" : "posts"} total
          </p>
        )}
      </div>

      {/* Content */}
      {isError ? (
        <ErrorState
          title="Unable to load posts"
          message={getErrorMessage(error)}
          onRetry={() => void refetch()}
          retrying={isFetching}
        />
      ) : isEmpty ? (
        <div className="ui-state">
          <div className="ui-state-icon">
            <FileText className="h-5 w-5" aria-hidden />
          </div>
          <h3 className="ui-state-title">
            {debouncedSearch ? "No matching posts" : page > 1 ? "No posts on this page" : "No posts yet"}
          </h3>
          <p className="ui-state-text">
            {debouncedSearch
              ? `Nothing found for “${debouncedSearch}”. Try a different keyword.`
              : page > 1
                ? "This page is empty, probably because the last post was removed."
                : "Create your first blog post to get started."}
          </p>

          {page > 1 ? (
            <AppButton variant="outline" size="sm" onClick={() => setPage(1)}>
              Back to first page
            </AppButton>
          ) : (
            !debouncedSearch && (
              <Link href="/admin/blogs/new" className="ui-btn ui-btn-primary ui-btn-sm">
                Create post
              </Link>
            )
          )}
        </div>
      ) : (
        <div
          className="ui-card ui-card-flush overflow-hidden"
          style={{ borderRadius: 14, boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(0,0,0,0.12)" }}
        >
          <div className="ui-table-wrap" style={{ maxHeight: "70vh", overflow: "auto" }}>
            <table className="ui-table" style={{ width: "100%", minWidth: 880 }}>
              <thead>
                <tr>
                  <th style={{ ...thStyle, width: 56 }}>#</th>
                  <th style={thStyle}>Post</th>
                  <th style={thStyle}>Category</th>
                  <th style={thStyle}>Author</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Published</th>
                  <th style={{ ...thStyle, textAlign: "right" }}>Actions</th>
                </tr>
              </thead>

              <tbody style={{ opacity: isFetching && !isLoading ? 0.55 : 1, transition: "opacity .15s" }}>
                {isLoading
                  ? Array.from({ length: SKELETON_ROWS }, (_, index) => (
                      <tr key={index}>
                        <td>
                          <div className="ui-skeleton" style={{ height: 14, width: 20 }} />
                        </td>
                        <td>
                          <div className="flex items-center gap-3">
                            <div className="ui-skeleton" style={{ height: 48, width: 72, borderRadius: 8 }} />
                            <div className="flex-1 space-y-2">
                              <div className="ui-skeleton" style={{ height: 14, width: "70%" }} />
                              <div className="ui-skeleton" style={{ height: 10, width: "40%" }} />
                            </div>
                          </div>
                        </td>
                        {[60, 70, 60, 70].map((width, cell) => (
                          <td key={cell}>
                            <div className="ui-skeleton" style={{ height: 16, width: `${width}%` }} />
                          </td>
                        ))}
                        <td>
                          <div className="ui-skeleton ml-auto" style={{ height: 32, width: 110 }} />
                        </td>
                      </tr>
                    ))
                  : posts.map((post, index) => {
                      const isScheduled = new Date(post.publishedAt).getTime() > now;

                      return (
                        <tr
                          key={post.id}
                          className="transition-colors hover:bg-[var(--muted,rgba(127,127,127,0.06))]"
                          style={{ borderTop: `1px solid ${BORDER}` }}
                        >
                          <td style={{ color: "var(--muted-foreground)", fontVariantNumeric: "tabular-nums" }}>
                            {String(rowOffset + index + 1).padStart(2, "0")}
                          </td>

                          <td style={{ maxWidth: 380 }}>
                            <div className="flex items-center gap-3">
                              {post.coverImage?.url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  src={post.coverImage.url}
                                  alt=""
                                  loading="lazy"
                                  className="h-12 w-[72px] shrink-0 rounded-lg object-cover"
                                  style={{ border: `1px solid ${BORDER}` }}
                                />
                              ) : (
                                <div
                                  className="flex h-12 w-[72px] shrink-0 items-center justify-center rounded-lg"
                                  style={{ background: "var(--muted, rgba(127,127,127,0.12))" }}
                                >
                                  <FileText className="h-4 w-4" style={{ color: "var(--muted-foreground)" }} aria-hidden />
                                </div>
                              )}

                              <div className="min-w-0">
                                <p className="line-clamp-1 font-semibold" title={post.title}>
                                  {post.title}
                                </p>
                                <p className="mt-0.5 line-clamp-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                                  /{post.slug}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span className="ui-badge whitespace-nowrap">{post.category}</span>
                          </td>

                          <td>
                            <div className="flex items-center gap-2.5">
                              <span
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
                                style={{
                                  background: "color-mix(in srgb, var(--primary, #6366f1) 14%, transparent)",
                                  color: "var(--primary, #6366f1)",
                                }}
                              >
                                {post.author?.initials ?? "?"}
                              </span>
                              <div className="min-w-0">
                                <p className="line-clamp-1 text-sm font-medium">{post.author?.name}</p>
                                <p className="line-clamp-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                                  {post.author?.role}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td>
                            <StatusBadge scheduled={isScheduled} />
                          </td>

                          <td className="whitespace-nowrap text-sm" style={{ color: "var(--muted-foreground)" }}>
                            {dateFormatter.format(new Date(post.publishedAt))}
                          </td>

                          <td>
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                className={iconBtn}
                                style={{ borderColor: BORDER }}
                                onClick={() => setPreviewPost(post)}
                                aria-label={`View ${post.title}`}
                                title="View"
                              >
                                <Eye className="h-4 w-4" aria-hidden />
                              </button>

                              <Link
                                href={`/admin/blogs/${post.id}/edit`}
                                className={iconBtn}
                                style={{ borderColor: BORDER }}
                                aria-label={`Edit ${post.title}`}
                                title="Edit"
                              >
                                <Pencil className="h-4 w-4" aria-hidden />
                              </Link>

                              <button
                                type="button"
                                className={iconBtn}
                                style={{ borderColor: BORDER, color: "#ef4444" }}
                                onClick={() => setDeleteTarget({ id: post.id, title: post.title })}
                                aria-label={`Delete ${post.title}`}
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
              </tbody>
            </table>
          </div>

          {/* Pagination (always visible, even for a single page) */}
          {meta && (
            <Pagination
              page={meta.page}
              limit={meta.limit}
              total={meta.total}
              totalPages={meta.totalPages}
              onPageChange={handlePageChange}
              onLimitChange={handleLimitChange}
              disabled={isFetching}
            />
          )}
        </div>
      )}

      {/* Dialogs */}
      {deleteTarget && (
        <DeleteConfirmDialog
          open
          postId={deleteTarget.id}
          postTitle={deleteTarget.title}
          onClose={() => setDeleteTarget(null)}
        />
      )}

      <BlogPreviewModal open={Boolean(previewPost)} post={previewPost} onClose={() => setPreviewPost(null)} />
    </div>
  );
}