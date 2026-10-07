"use client";

import { useEffect, useState } from "react";
import { Check,  Link2,MessageCircle,  } from "lucide-react";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa6";

interface ShareButtonsProps {
  title: string;
  /** "vertical" = sticky side rail (desktop), "horizontal" = row (mobile) */
  orientation?: "vertical" | "horizontal";
}

export default function ShareButtons({
  title,
  orientation = "vertical",
}: ShareButtonsProps) {
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setUrl(window.location.href.split("#")[0] ?? window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const links = [
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: FaFacebook,
    },
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: FaTwitter,
    },
    {
      label: "Share on LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: FaLinkedin,
    },
    {
      label: "Share on WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      icon: MessageCircle,
    },
  ];

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked – ignore */
    }
  };

  const item =
    "inline-flex size-11 items-center justify-center rounded-full border bg-card text-muted-foreground " +
    "shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary " +
    "hover:bg-secondary hover:text-white hover:shadow-md focus-visible:outline-none " +
    "focus-visible:ring-2 focus-visible:ring-secondary";

  return (
    <div
      className={
        orientation === "vertical"
          ? "flex flex-col items-center gap-3"
          : "flex flex-wrap items-center gap-3"
      }
    >
      <span
        className={
          orientation === "vertical"
            ? "text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground [writing-mode:vertical-rl] rotate-180"
            : "text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        }
      >
        Share
      </span>

      {links.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={url ? href : "#"}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={item}
        >
          <Icon className="size-[18px]" aria-hidden />
        </a>
      ))}

      <button
        type="button"
        onClick={() => void copyLink()}
        aria-label={copied ? "Link copied" : "Copy link"}
        title={copied ? "Copied!" : "Copy link"}
        className={item}
      >
        {copied ? (
          <Check className="size-[18px]" aria-hidden />
        ) : (
          <Link2 className="size-[18px]" aria-hidden />
        )}
      </button>
    </div>
  );
}