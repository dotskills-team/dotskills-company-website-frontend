import type { ReactNode } from "react";

interface AdminPageHeaderProps {
  title: string;
  description?: string | undefined;
  action?: ReactNode;
}

export function AdminPageHeader({
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <header className="ui-page-header">
      <div>
        <h1 className="ui-page-title">{title}</h1>
        {description && <p className="ui-page-desc">{description}</p>}
      </div>

      {action}
    </header>
  );
}
