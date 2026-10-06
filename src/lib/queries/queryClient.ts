import { QueryClient } from "@tanstack/react-query";
import { isRetryableError } from "@/lib/api/errors";

const MAX_RETRIES = 2;

export function makeQueryClient(): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        refetchOnWindowFocus: false,
        // 4xx: retry nai. Network/timeout/5xx: max 2 bar
        retry: (failureCount, error) =>
          failureCount < MAX_RETRIES && isRetryableError(error),
        retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
      },
      mutations: {
        retry: false,
      },
    },
  });
}