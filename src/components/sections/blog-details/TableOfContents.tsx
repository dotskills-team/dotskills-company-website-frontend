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

import { useEffect, useState } from "react";

import type { ContentBlock } from "@/types/blog";
import { slugifyHeading } from "@/lib/blog";

export default function TableOfContents({ content }: { content: ContentBlock[] }) {
  const headings = content
    .filter((block): block is Extract<ContentBlock, { type: "heading" }> => block.type === "heading")
    .map((block) => ({ text: block.text, id: slugifyHeading(block.text) }));

  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (headings.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-28 rounded-2xl border border-border bg-muted/40 p-6"
    >
      <p className="w-fit text-lg font-bold text-foreground underline decoration-2 underline-offset-4">
        Table of contents
      </p>
      <ul className="mt-5 space-y-4">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={`block text-[15px] leading-snug transition-colors ${
                activeId === heading.id
                  ? "font-semibold text-secondary"
                  : "text-foreground/70 hover:text-secondary"
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
