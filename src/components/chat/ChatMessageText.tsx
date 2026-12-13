import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
const linkClass = "font-semibold text-secondary underline underline-offset-2";

// Only our own pages and contact links become clickable.
function renderLink(label: string, href: string, key: number, onNavigate: () => void): ReactNode {
  if (/^\/(?!\/)/.test(href)) {
    return (
      <Link key={key} href={href} className={linkClass} onClick={onNavigate}>
        {label}
      </Link>
    );
  }
  if (/^(https:\/\/wa\.me\/|tel:|mailto:)/.test(href)) {
    return (
      <a key={key} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {label}
      </a>
    );
  }
  return label;
}

function renderInline(text: string, onNavigate: () => void): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    out.push(text.slice(last, match.index));
    const [whole, label = "", href = "", bold] = match;
    out.push(
      bold ? (
        <strong key={match.index}>{bold}</strong>
      ) : (
        renderLink(label, href, match.index, onNavigate)
      ),
    );
    last = match.index + whole.length;
  }
  out.push(text.slice(last));
  return out;
}

/** Renders the small markdown subset the assistant uses: links, bold, bullets. */
export default function ChatMessageText({
  text,
  onNavigate,
}: {
  text: string;
  onNavigate: () => void;
}) {
  return (
    <div className="space-y-1.5">
      {text
        .split(/\n+/)
        .filter((line) => line.trim())
        .map((line, i) => {
          const bullet = /^\s*(?:[-*•]|\d+\.)\s+(.*)$/.exec(line);
          return bullet ? (
            <p key={i} className="flex gap-2">
              <span aria-hidden="true" className="mt-[0.6em] size-1 shrink-0 rounded-full bg-current opacity-50" />
              <span className="min-w-0">{renderInline(bullet[1] ?? "", onNavigate)}</span>
            </p>
          ) : (
            <p key={i}>{renderInline(line, onNavigate)}</p>
          );
        })}
    </div>
  );
}
