"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

type PageItem = number | "ellipsis-left" | "ellipsis-right";

function getPageItems(current: number, total: number, siblings = 1): PageItem[] {
  // first + last + current + siblings*2 + 2 ellipses
  const maxVisible = siblings * 2 + 5;

  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const left = Math.max(current - siblings, 1);
  const right = Math.min(current + siblings, total);
  const showLeftEllipsis = left > 2;
  const showRightEllipsis = right < total - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const count = siblings * 2 + 3;
    return [...Array.from({ length: count }, (_, i) => i + 1), "ellipsis-right", total];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const count = siblings * 2 + 3;
    return [1, "ellipsis-left", ...Array.from({ length: count }, (_, i) => total - count + 1 + i)];
  }

  return [
    1,
    "ellipsis-left",
    ...Array.from({ length: right - left + 1 }, (_, i) => left + i),
    "ellipsis-right",
    total,
  ];
}

interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  limitOptions?: number[];
  disabled?: boolean;
}

const navBtn =
  "inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm transition-colors " +
  "hover:bg-[var(--muted,rgba(127,127,127,0.12))] disabled:pointer-events-none disabled:opacity-40 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary,#6366f1)]";

export function Pagination({
  page,
  limit,
  total,
  totalPages,
  onPageChange,
  onLimitChange,
  limitOptions = [10, 20, 50],
  disabled = false,
}: PaginationProps) {
  const safeTotalPages = Math.max(totalPages, 1);
  const from = total === 0 ? 0 : (page - 1) * limit + 1;
  const to = Math.min(page * limit, total);
  const items = getPageItems(page, safeTotalPages);

  const isFirst = page <= 1;
  const isLast = page >= safeTotalPages;

  return (
    <div
      className="flex flex-col gap-4 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
      style={{ borderColor: "var(--border, rgba(127,127,127,0.2))" }}
    >
      {/* Left: range + page size */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <p style={{ color: "var(--muted-foreground)" }}>
          Showing <span className="font-semibold" style={{ color: "var(--foreground)" }}>{from}–{to}</span> of{" "}
          <span className="font-semibold" style={{ color: "var(--foreground)" }}>{total}</span> posts
        </p>

        {onLimitChange && (
          <label className="flex items-center gap-2" style={{ color: "var(--muted-foreground)" }}>
            Rows per page
            <select
              value={limit}
              onChange={(event) => onLimitChange(Number(event.target.value))}
              disabled={disabled}
              className="ui-input"
              style={{ width: "auto", height: 36, padding: "0 28px 0 10px", cursor: "pointer" }}
              aria-label="Rows per page"
            >
              {limitOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Right: page controls */}
      <nav className="flex items-center gap-1.5" aria-label="Pagination">
        <button
          type="button"
          className={navBtn}
          style={{ borderColor: "var(--border, rgba(127,127,127,0.25))" }}
          onClick={() => onPageChange(1)}
          disabled={isFirst || disabled}
          aria-label="First page"
        >
          <ChevronsLeft className="h-4 w-4" aria-hidden />
        </button>

        <button
          type="button"
          className={navBtn}
          style={{ borderColor: "var(--border, rgba(127,127,127,0.25))" }}
          onClick={() => onPageChange(page - 1)}
          disabled={isFirst || disabled}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>

        <div className="mx-1 flex items-center gap-1.5">
          {items.map((item) => {
            if (typeof item !== "number") {
              return (
                <span
                  key={item}
                  className="inline-flex h-9 w-6 items-center justify-center text-sm select-none"
                  style={{ color: "var(--muted-foreground)" }}
                  aria-hidden
                >
                  …
                </span>
              );
            }

            const active = item === page;

            return (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                disabled={disabled}
                aria-label={`Page ${item}`}
                aria-current={active ? "page" : undefined}
                className={navBtn + " min-w-9 w-auto px-3 font-medium"}
                style={
                  active
                    ? {
                        background: "var(--primary, #6366f1)",
                        color: "var(--primary-foreground, #fff)",
                        borderColor: "var(--primary, #6366f1)",
                        boxShadow: "0 4px 14px -4px var(--primary, #6366f1)",
                      }
                    : { borderColor: "var(--border, rgba(127,127,127,0.25))" }
                }
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={navBtn}
          style={{ borderColor: "var(--border, rgba(127,127,127,0.25))" }}
          onClick={() => onPageChange(page + 1)}
          disabled={isLast || disabled}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>

        <button
          type="button"
          className={navBtn}
          style={{ borderColor: "var(--border, rgba(127,127,127,0.25))" }}
          onClick={() => onPageChange(safeTotalPages)}
          disabled={isLast || disabled}
          aria-label="Last page"
        >
          <ChevronsRight className="h-4 w-4" aria-hidden />
        </button>
      </nav>
    </div>
  );
}