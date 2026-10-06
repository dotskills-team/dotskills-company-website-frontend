import type { ReactNode } from "react";

interface SectionCardProps {
  title: string;
  description?: string | undefined;
  children: ReactNode;
}

export function SectionCard({ title, description, children }: SectionCardProps) {
  return (
    <section className="ui-card">
      <header className="ui-section-head">
        <h2 className="ui-section-title">{title}</h2>
        {description && <p className="ui-section-desc">{description}</p>}
      </header>

      {children}
    </section>
  );
}
