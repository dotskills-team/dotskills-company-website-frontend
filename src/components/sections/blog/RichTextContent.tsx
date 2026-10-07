interface RichTextContentProps {
  html: string;
  className?: string | undefined;
}

/**
 * Renders rich text HTML written in the admin editor.
 * The HTML is sanitized by the backend before it is saved.
 */
export default function RichTextContent({ html, className }: RichTextContentProps) {
  if (!html?.trim()) return null;

  return (
    <div
      className={["rte-content", className].filter(Boolean).join(" ")}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}