export interface TocItem {
  id: string;
  text: string;
  level: 1 | 2 | 3;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&nbsp;": " ",
};

const decodeEntities = (value: string): string =>
  value.replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (match) => ENTITIES[match] ?? match);

/** Unicode-safe slug (works for Bengali headings too). */
const toId = (text: string): string =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "") || "section";

/**
 * Adds an `id` to every h1–h3 in the HTML and returns the table of contents.
 * Pure string work, so it is safe to run in a server component.
 */
export function buildToc(html: string): { html: string; items: TocItem[] } {
  const items: TocItem[] = [];
  const used = new Map<string, number>();

  const output = html.replace(
    /<h([1-3])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (match: string, level: string, attrs: string, inner: string) => {
      const text = decodeEntities(inner.replace(/<[^>]*>/g, ""))
        .replace(/\s+/g, " ")
        .trim();

      if (!text) return match;

      const base = toId(text);
      const count = used.get(base) ?? 0;
      used.set(base, count + 1);

      const id = count === 0 ? base : `${base}-${count}`;
      const cleanAttrs = attrs.replace(/\sid="[^"]*"/i, "");

      items.push({ id, text, level: Number(level) as 1 | 2 | 3 });

      return `<h${level}${cleanAttrs} id="${id}">${inner}</h${level}>`;
    },
  );

  return { html: output, items };
}