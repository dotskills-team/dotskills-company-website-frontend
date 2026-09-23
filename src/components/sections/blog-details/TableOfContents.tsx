// "use client";

// import { useEffect, useState } from "react";

// import type { ContentBlock } from "@/types/blog";
// import { slugifyHeading } from "@/lib/blog";

// export default function TableOfContents({ content }: { content: ContentBlock[] }) {
//   const headings = content
//     .filter((block): block is Extract<ContentBlock, { type: "heading" }> => block.type === "heading")
//     .map((block) => ({ text: block.text, id: slugifyHeading(block.text) }));

//   const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

//   useEffect(() => {
//     if (headings.length === 0) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         const visible = entries.find((entry) => entry.isIntersecting);
//         if (visible) setActiveId(visible.target.id);
//       },
//       { rootMargin: "-15% 0px -70% 0px" }
//     );

//     headings.forEach(({ id }) => {
//       const el = document.getElementById(id);
//       if (el) observer.observe(el);
//     });

//     return () => observer.disconnect();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   if (headings.length === 0) return null;

//   return (
//     <nav aria-label="Table of contents" className="sticky top-28">
//       <p className="mb-4 text-sm font-semibold text-foreground">On this page</p>
//       <ul className="space-y-1 border-l border-border">
//         {headings.map((heading) => (
//           <li key={heading.id}>
//             <a
//               href={`#${heading.id}`}
//               className={`-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors ${
//                 activeId === heading.id
//                   ? "border-secondary font-medium text-foreground"
//                   : "border-transparent text-muted-foreground hover:text-foreground"
//               }`}
//             >
//               {heading.text}
//             </a>
//           </li>
//         ))}
//       </ul>
//     </nav>
//   );
// }





"use client";

import { useMemo } from "react";

interface TableOfContentsProps {
  content?: string;
}

interface Heading {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents({
  content,
}: TableOfContentsProps) {
  const headings = useMemo<Heading[]>(() => {
    if (!content || typeof content !== "string") {
      return [];
    }

    const lines = content.split("\n");
    const result: Heading[] = [];

    for (const line of lines) {
      const match = line.match(/^(#{2,4})\s+(.+)$/);

      if (!match) {
        continue;
      }

      const hashes = match[1];
      const headingText = match[2];

      if (!hashes || !headingText) {
        continue;
      }

      const level = hashes.length;
      const text = headingText.trim();

      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

      result.push({
        id,
        text,
        level,
      });
    }

    return result;
  }, [content]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav className="sticky top-24 space-y-1 text-sm">
      <p className="mb-3 font-semibold text-foreground">
        On this page
      </p>

      <ul className="space-y-2 border-l border-border">
        {headings.map((heading) => (
          <li
            key={heading.id}
            style={{
              paddingLeft: `${(heading.level - 2) * 12}px`,
            }}
          >
            <a
              href={`#${heading.id}`}
              className="block border-l-2 border-transparent pl-3 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
