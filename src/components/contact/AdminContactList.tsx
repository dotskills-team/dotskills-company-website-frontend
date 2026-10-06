"use client";

import { useEffect, useState } from "react";
import { Building2, Inbox, Loader2, Mail, Phone, Search, Trash2, Wallet, X } from "lucide-react";
import { toast } from "sonner";

import { ErrorState } from "@/components/admin/ErrorState";
import { useDebounce } from "@/hooks/useDebounce";
import {
  useContacts,
  useDeleteContact,
  useUpdateContactStatus,
} from "@/lib/queries/contact.queries";
import { getErrorMessage } from "@/lib/utils/error";
import type { ContactMessage, ContactStatus } from "@/types/contact";

const PAGE_SIZE = 10;
const BORDER = "var(--border, rgba(127,127,127,0.2))";

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short" });

const STATUS_META: Record<ContactStatus, { label: string; color: string }> = {
  new: { label: "New", color: "#3b82f6" },
  read: { label: "Read", color: "#f59e0b" },
  replied: { label: "Replied", color: "#10b981" },
  archived: { label: "Archived", color: "#6b7280" },
};

const TABS: Array<{ key: ContactStatus | "all"; label: string }> = [
  { key: "all", label: "All" },
  { key: "new", label: "New" },
  { key: "read", label: "Read" },
  { key: "replied", label: "Replied" },
  { key: "archived", label: "Archived" },
];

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

const pagerBtn =
  "inline-flex h-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors " +
  "hover:bg-[var(--muted,rgba(127,127,127,0.12))] disabled:pointer-events-none disabled:opacity-40";

function StatusBadge({ status }: { status: ContactStatus }) {
  const { label, color } = STATUS_META[status];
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
      {label}
    </span>
  );
}

export function AdminContactList() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ContactStatus | "all">("all");
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isFetching, isError, error, refetch } = useContacts({
    page,
    limit: PAGE_SIZE,
    ...(status !== "all" ? { status } : {}),
    ...(debouncedSearch ? { search: debouncedSearch } : {}),
  });

  const updateStatus = useUpdateContactStatus();

  const items = data?.data ?? [];
  const meta = data?.meta;
  const counts = data?.counts;
  const isEmpty = !isLoading && !isError && items.length === 0;

  // Last item delete korle empty page theke back
  useEffect(() => {
    if (meta && page > meta.totalPages) setPage(meta.totalPages);
  }, [meta, page]);

  const openMessage = (item: ContactMessage) => {
    setSelected(item);

    // First open = automatically "read"
    if (item.status === "new") {
      updateStatus.mutate(
        { id: item.id, status: "read" },
        { onSuccess: (updated) => setSelected((cur) => (cur?.id === updated.id ? updated : cur)) },
      );
    }
  };

  const changeStatus = (item: ContactMessage, next: ContactStatus) => {
    updateStatus.mutate(
      { id: item.id, status: next },
      {
        onSuccess: (updated) => {
          setSelected((cur) => (cur?.id === updated.id ? updated : cur));
          toast.success(`Marked as ${STATUS_META[next].label.toLowerCase()}`);
        },
        onError: (err) => toast.error(getErrorMessage(err)),
      },
    );
  };

  return (
    <div className="space-y-5">
      {/* Status tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab) => {
          const active = status === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => {
                setStatus(tab.key);
                setPage(1);
              }}
              className="inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors"
              style={
                active
                  ? {
                      background: "var(--primary, #6366f1)",
                      color: "var(--primary-foreground, #fff)",
                      borderColor: "var(--primary, #6366f1)",
                    }
                  : { borderColor: BORDER }
              }
            >
              {tab.label}
              <span className="text-xs tabular-nums" style={{ opacity: 0.75 }}>
                {counts?.[tab.key] ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="ui-search sm:max-w-sm">
        <Search aria-hidden />
        <input
          type="search"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Search name, email, company…"
          aria-label="Search messages"
          className="ui-input"
        />
      </div>

      {/* Content */}
      {isError ? (
        <ErrorState
          title="Unable to load messages"
          message={getErrorMessage(error)}
          onRetry={() => void refetch()}
          retrying={isFetching}
        />
      ) : isEmpty ? (
        <div className="ui-state">
          <div className="ui-state-icon">
            <Inbox className="h-5 w-5" aria-hidden />
          </div>
          <h3 className="ui-state-title">{debouncedSearch || status !== "all" ? "No matching messages" : "No messages yet"}</h3>
          <p className="ui-state-text">
            {debouncedSearch || status !== "all"
              ? "Try a different keyword or filter."
              : "New inquiries from the contact form will appear here."}
          </p>
        </div>
      ) : (
        <div
          className="ui-card ui-card-flush overflow-hidden"
          style={{ borderRadius: 14, boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 8px 24px -12px rgba(0,0,0,0.12)" }}
        >
          <div className="ui-table-wrap" style={{ maxHeight: "70vh", overflow: "auto" }}>
            <table className="ui-table" style={{ width: "100%", minWidth: 860 }}>
              <thead>
                <tr>
                  <th style={thStyle}>Contact</th>
                  <th style={thStyle}>Project</th>
                  <th style={thStyle}>Budget</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Received</th>
                </tr>
              </thead>

              <tbody style={{ opacity: isFetching && !isLoading ? 0.55 : 1, transition: "opacity .15s" }}>
                {isLoading
                  ? Array.from({ length: 6 }, (_, i) => (
                      <tr key={i}>
                        {[70, 60, 40, 30, 40].map((w, c) => (
                          <td key={c}>
                            <div className="ui-skeleton" style={{ height: 16, width: `${w}%` }} />
                          </td>
                        ))}
                      </tr>
                    ))
                  : items.map((item) => {
                      const unread = item.status === "new";
                      return (
                        <tr
                          key={item.id}
                          onClick={() => openMessage(item)}
                          className="cursor-pointer transition-colors hover:bg-[var(--muted,rgba(127,127,127,0.06))]"
                          style={{ borderTop: `1px solid ${BORDER}` }}
                        >
                          <td style={{ maxWidth: 280 }}>
                            <p className="line-clamp-1" style={{ fontWeight: unread ? 700 : 600 }}>
                              {item.name}
                            </p>
                            <p className="line-clamp-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
                              {item.email}
                            </p>
                          </td>

                          <td style={{ maxWidth: 300 }}>
                            <div className="flex flex-wrap gap-1.5">
                              {item.projectTypes.slice(0, 2).map((type) => (
                                <span key={type} className="ui-badge whitespace-nowrap">
                                  {type}
                                </span>
                              ))}
                              {item.projectTypes.length > 2 && (
                                <span className="ui-badge ui-badge-secondary">+{item.projectTypes.length - 2}</span>
                              )}
                            </div>
                          </td>

                          <td className="whitespace-nowrap text-sm" style={{ color: "var(--muted-foreground)" }}>
                            {item.budget || "—"}
                          </td>

                          <td>
                            <StatusBadge status={item.status} />
                          </td>

                          <td className="whitespace-nowrap text-sm" style={{ color: "var(--muted-foreground)" }}>
                            {dateFormatter.format(new Date(item.createdAt))}
                          </td>
                        </tr>
                      );
                    })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {meta && (
            <div
              className="flex flex-col gap-3 border-t px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between"
              style={{ borderColor: BORDER }}
            >
              <p style={{ color: "var(--muted-foreground)" }}>
                Showing{" "}
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  {meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1}–{Math.min(meta.page * meta.limit, meta.total)}
                </span>{" "}
                of{" "}
                <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                  {meta.total}
                </span>{" "}
                messages
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={pagerBtn}
                  style={{ borderColor: BORDER }}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1 || isFetching}
                >
                  Previous
                </button>
                <span className="px-2 tabular-nums" style={{ color: "var(--muted-foreground)" }}>
                  {meta.page} / {meta.totalPages}
                </span>
                <button
                  type="button"
                  className={pagerBtn}
                  style={{ borderColor: BORDER }}
                  onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                  disabled={page >= meta.totalPages || isFetching}
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {selected && (
        <ContactDetailModal
          item={selected}
          busy={updateStatus.isPending}
          onClose={() => setSelected(null)}
          onStatusChange={(next) => changeStatus(selected, next)}
        />
      )}
    </div>
  );
}

/* ───────────────────────── DETAIL MODAL ───────────────────────── */

function ContactDetailModal({
  item,
  busy,
  onClose,
  onStatusChange,
}: {
  item: ContactMessage;
  busy: boolean;
  onClose: () => void;
  onStatusChange: (status: ContactStatus) => void;
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const deleteContact = useDeleteContact();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleDelete = () => {
    deleteContact.mutate(item.id, {
      onSuccess: () => {
        toast.success("Message deleted");
        onClose();
      },
      onError: (err) => toast.error(getErrorMessage(err)),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(2px)" }}
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Message from ${item.name}`}
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl"
        style={{ background: "var(--card, var(--background, #fff))", border: `1px solid ${BORDER}`, boxShadow: "0 24px 60px -20px rgba(0,0,0,0.45)" }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b p-5" style={{ borderColor: BORDER }}>
          <div className="min-w-0">
            <h2 className="line-clamp-1 text-lg font-bold">{item.name}</h2>
            <p className="mt-0.5 text-xs" style={{ color: "var(--muted-foreground)" }}>
              {dateFormatter.format(new Date(item.createdAt))}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <StatusBadge status={item.status} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors hover:bg-[var(--muted,rgba(127,127,127,0.14))]"
              style={{ borderColor: BORDER }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 overflow-y-auto p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoItem icon={<Mail className="h-4 w-4" />} label="Email">
              <a href={`mailto:${item.email}`} className="break-all underline-offset-2 hover:underline">
                {item.email}
              </a>
            </InfoItem>

            <InfoItem icon={<Phone className="h-4 w-4" />} label="Phone">
              {item.phone ? (
                <a href={`tel:${item.phone}`} className="underline-offset-2 hover:underline">
                  {item.phone}
                </a>
              ) : (
                "—"
              )}
            </InfoItem>

            <InfoItem icon={<Building2 className="h-4 w-4" />} label="Company">
              {item.company || "—"}
            </InfoItem>

            <InfoItem icon={<Wallet className="h-4 w-4" />} label="Budget">
              {item.budget || "—"}
            </InfoItem>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
              Project type
            </p>
            <div className="flex flex-wrap gap-2">
              {item.projectTypes.map((type) => (
                <span key={type} className="ui-badge">
                  {type}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--muted-foreground)" }}>
              Message
            </p>
            <p
              className="whitespace-pre-wrap break-words rounded-xl p-4 text-sm leading-7"
              style={{ background: "var(--muted, rgba(127,127,127,0.08))" }}
            >
              {item.message}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex flex-col gap-3 border-t p-5 sm:flex-row sm:items-center sm:justify-between"
          style={{ borderColor: BORDER }}
        >
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
              Status
              <select
                value={item.status}
                disabled={busy}
                onChange={(event) => onStatusChange(event.target.value as ContactStatus)}
                className="ui-input"
                style={{ width: "auto", height: 36, padding: "0 28px 0 10px", cursor: "pointer" }}
              >
                {(Object.keys(STATUS_META) as ContactStatus[]).map((key) => (
                  <option key={key} value={key}>
                    {STATUS_META[key].label}
                  </option>
                ))}
              </select>
            </label>

            <a
              href={`mailto:${item.email}?subject=${encodeURIComponent("Re: your project inquiry")}`}
              onClick={() => item.status !== "replied" && onStatusChange("replied")}
              className="ui-btn ui-btn-primary ui-btn-sm"
            >
              Reply by email
            </a>
          </div>

          {confirmDelete ? (
            <div className="flex items-center gap-2">
              <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                Delete permanently?
              </span>
              <button type="button" className={pagerBtn} style={{ borderColor: BORDER }} onClick={() => setConfirmDelete(false)} disabled={deleteContact.isPending}>
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleteContact.isPending}
                className={pagerBtn + " gap-2"}
                style={{ borderColor: "#ef4444", background: "#ef4444", color: "#fff" }}
              >
                {deleteContact.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                Delete
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className={pagerBtn + " gap-2"}
              style={{ borderColor: BORDER, color: "#ef4444" }}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border p-3" style={{ borderColor: BORDER }}>
      <span style={{ color: "var(--muted-foreground)", marginTop: 2 }}>{icon}</span>
      <div className="min-w-0">
        <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
          {label}
        </p>
        <p className="text-sm font-medium">{children}</p>
      </div>
    </div>
  );
}