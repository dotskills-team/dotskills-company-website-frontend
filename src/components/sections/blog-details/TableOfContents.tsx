"use client";

import { useEffect, useMemo, useState } from "react";

import type { ContentBlock } from "@/types/blog";
import { slugifyHeading } from "@/lib/blog";

interface TableOfContentsProps {
  content: ContentBlock[];
}

interface Heading {
  id: string;
  text: string;
  level: 2 | 3;
}

export default function TableOfContents({
  content,
}: TableOfContentsProps) {
  const headings = useMemo<Heading[]>(() => {
    return content
      .filter(
        (block): block is Extract<ContentBlock, { type: "heading" }> =>
          block.type === "heading",
      )
      .map((block) => ({
        id: slugifyHeading(block.text),
        text: block.text,
        level: block.level,
      }));
  }, [content]);

  const [activeId, setActiveId] = useState<string | null>(
    headings[0]?.id ?? null,
  );

  useEffect(() => {
    if (headings.length === 0) {
      setActiveId(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0,
      },
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-28"
    >
      <p className="mb-4 text-sm font-semibold text-foreground">
        On this page
      </p>

      <ul className="space-y-1 border-l border-border">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={() => setActiveId(heading.id)}
              className={[
                "-ml-px block border-l-2 py-1.5 text-sm transition-colors",
                heading.level === 3 ? "pl-7" : "pl-4",
                activeId === heading.id
                  ? "border-secondary font-medium text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              ].join(" ")}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}