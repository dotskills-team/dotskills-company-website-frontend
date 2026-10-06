import { ApiError } from "./../api/client";

/**
 * Converts ANY thrown value into a safe, user-friendly message.
 * Internal/server details (5xx) are never shown to the user.
 */
export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong. Please try again.",
): string => {
  if (!(error instanceof ApiError)) {
    return fallback;
  }

  const { statusCode, message } = error;

  if (statusCode === 0) return message; // network / timeout (already friendly)
  if (statusCode === 401) return "Your session has expired. Please sign in again.";
  if (statusCode === 403) return "You don't have permission to perform this action.";
  if (statusCode === 413) return "The file is too large. Maximum size is 5MB.";
  if (statusCode >= 500) return fallback;

  return message || fallback; // 400 / 404 / 409 / 429 → backend message
};
