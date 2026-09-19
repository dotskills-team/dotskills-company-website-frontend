"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";

export default function ShareRow() {
  const [copied, setCopied] = useState(false);

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API can be unavailable - fail silently for this nice-to-have.
    }
  }

  async function handleNativeShare() {
    if (navigator.share) {
      await navigator.share({ url: window.location.href, title: document.title });
    } else {
      handleCopyLink();
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-sm font-medium text-muted-foreground">Share</span>

      <button
        type="button"
        onClick={handleNativeShare}
        aria-label="Share this article"
        className="grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-secondary/40 hover:bg-secondary/10 hover:text-secondary"
      >
        <Share2 size={16} />
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        aria-label="Copy link to this article"
        className="grid size-9 place-items-center rounded-full border border-border text-foreground transition-colors hover:border-secondary/40 hover:bg-secondary/10 hover:text-secondary"
      >
        {copied ? <Check size={16} className="text-secondary" /> : <Link2 size={16} />}
      </button>
    </div>
  );
}
