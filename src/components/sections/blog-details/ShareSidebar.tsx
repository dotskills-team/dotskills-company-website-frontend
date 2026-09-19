"use client";

import { useEffect, useState } from "react";

type ShareTarget = "linkedin" | "x" | "facebook";

function shareUrl(target: ShareTarget, pageUrl: string, title: string) {
  const url = encodeURIComponent(pageUrl);
  const text = encodeURIComponent(title);

  switch (target) {
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    case "x":
      return `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
    case "facebook":
      return `https://www.facebook.com/sharer/sharer.php?u=${url}`;
  }
}

// Simple, original circle-glyph marks (not the platforms' official logo
// artwork) — enough to read at a glance without reproducing brand assets.
function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M6.94 8.5H4.11V19h2.83V8.5ZM5.53 4.5a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28ZM19.89 19h-2.82v-5.4c0-1.29-.02-2.94-1.79-2.94-1.8 0-2.07 1.4-2.07 2.85V19H10.4V8.5h2.71v1.43h.04c.38-.71 1.3-1.46 2.68-1.46 2.86 0 3.39 1.88 3.39 4.33V19Z" />
    </svg>
  );
}

function XGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
      <path d="M18.24 3h2.77l-6.06 6.93L22 21h-5.58l-4.37-5.7L6.03 21H3.25l6.48-7.41L2 3h5.72l3.95 5.22L18.24 3Zm-.97 16.3h1.53L7.83 4.62H6.19l11.08 14.68Z" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M14.5 8.5h2V5.6c-.35-.05-1.54-.15-2.94-.15-2.91 0-4.9 1.78-4.9 5.04v2.51H6.4v3.25h2.86V21h3.27v-4.75h2.75l.44-3.25h-3.19v-2.18c0-.94.26-1.32 1.97-1.32Z" />
    </svg>
  );
}

const SHARE_ITEMS: { target: ShareTarget; label: string; icon: () => React.ReactElement }[] = [
  { target: "linkedin", label: "Share on LinkedIn", icon: LinkedInGlyph },
  { target: "x", label: "Share on X", icon: XGlyph },
  { target: "facebook", label: "Share on Facebook", icon: FacebookGlyph },
];

export default function ShareSidebar({ title }: { title: string }) {
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  return (
    <div className="sticky top-28 rounded-2xl border border-border p-5 text-center">
      <p className="text-sm text-muted-foreground">Share the post:</p>
      <div className="mt-4 flex items-center gap-3 justify-center">
        {SHARE_ITEMS.map(({ target, label, icon: Icon }) => (
          <a
            key={target}
            href={pageUrl ? shareUrl(target, pageUrl, title) : "#"}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-10 place-items-center rounded-full border border-foreground/25 text-foreground transition-colors hover:border-secondary hover:bg-secondary/10 hover:text-secondary"
          >
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}
