import { AlertTriangle } from "lucide-react";

import { AppButton } from "../common/appbutton";

interface ErrorStateProps {
  title?: string;
  message: string;
  onRetry?: () => void;
  retrying?: boolean;
}

export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
  retrying = false,
}: ErrorStateProps) {
  return (
    <div role="alert" className="ui-state ui-state-error">
      <div className="ui-state-icon">
        <AlertTriangle className="h-5 w-5" aria-hidden />
      </div>

      <h3 className="ui-state-title">{title}</h3>
      <p className="ui-state-text">{message}</p>

      {onRetry && (
        <AppButton variant="outline" size="sm" onClick={onRetry} loading={retrying}>
          Try again
        </AppButton>
      )}
    </div>
  );
}
