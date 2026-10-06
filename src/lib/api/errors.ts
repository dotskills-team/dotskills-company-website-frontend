export type ApiErrorCode =
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "CANCELLED"
  | "UNAUTHORIZED"
  | "FORBIDDEN"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "PAYLOAD_TOO_LARGE"
  | "RATE_LIMITED"
  | "SERVER_ERROR"
  | "UNKNOWN";

export interface ApiFieldError {
  path: string;
  message: string;
}

export const DEFAULT_ERROR_MESSAGE =
  "Something went wrong. Please try again.";

export function codeFromStatus(statusCode: number): ApiErrorCode {
  if (statusCode === 401) return "UNAUTHORIZED";
  if (statusCode === 403) return "FORBIDDEN";
  if (statusCode === 404) return "NOT_FOUND";
  if (statusCode === 413) return "PAYLOAD_TOO_LARGE";
  if (statusCode === 422 || statusCode === 400) return "VALIDATION_ERROR";
  if (statusCode === 429) return "RATE_LIMITED";
  if (statusCode >= 500) return "SERVER_ERROR";
  return "UNKNOWN";
}

export function defaultMessageForStatus(statusCode: number): string {
  switch (codeFromStatus(statusCode)) {
    case "UNAUTHORIZED":
      return "Your session has expired. Please log in again.";
    case "FORBIDDEN":
      return "You don't have permission to perform this action.";
    case "NOT_FOUND":
      return "The requested resource was not found.";
    case "PAYLOAD_TOO_LARGE":
      return "The file is too large. Please choose a smaller one.";
    case "VALIDATION_ERROR":
      return "Some of the submitted information is invalid.";
    case "RATE_LIMITED":
      return "Too many requests. Please wait a moment and try again.";
    case "SERVER_ERROR":
      return "Our server ran into a problem. Please try again shortly.";
    default:
      return DEFAULT_ERROR_MESSAGE;
  }
}

export class ApiError extends Error {
  public statusCode: number;
  public code: ApiErrorCode;
  public errors?: ApiFieldError[];

  constructor(
    message: string,
    statusCode: number,
    errors?: ApiFieldError[],
    code?: ApiErrorCode,
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code ?? codeFromStatus(statusCode);

    if (errors !== undefined) {
      this.errors = errors;
    }
  }
}

/* ───────────── Helpers ───────────── */

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function isNotFoundError(error: unknown): boolean {
  return isApiError(error) && error.code === "NOT_FOUND";
}

export function isCancelledError(error: unknown): boolean {
  return isApiError(error) && error.code === "CANCELLED";
}

/** Retry only for network problems, timeouts and 5xx. Never for 4xx. */
export function isRetryableError(error: unknown): boolean {
  if (!isApiError(error)) return false;

  return (
    error.code === "NETWORK_ERROR" ||
    error.code === "TIMEOUT" ||
    error.code === "SERVER_ERROR"
  );
}

/** Always returns a safe, user-friendly string. */
export function getErrorMessage(
  error: unknown,
  fallback: string = DEFAULT_ERROR_MESSAGE,
): string {
  if (isApiError(error)) return error.message || fallback;
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;

  return fallback;
}

export function getFieldErrors(error: unknown): ApiFieldError[] {
  return isApiError(error) ? (error.errors ?? []) : [];
}