"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Loader2, ShieldAlert } from "lucide-react";

import { ErrorState } from "@/components/admin/ErrorState";
import { LOGIN_PATH, tokenStorage } from "@/lib/api/client";
import type { ApiError } from "@/lib/api/client";
import { getErrorMessage } from "@/lib/api/errors";
import { sessionApi, type SessionUser } from "@/lib/api/session.api";
import { queryKeys } from "@/lib/queries/queryKeys";

type TokenState = "checking" | "present" | "missing";

const subscribeNoop = () => () => undefined;

/** Reads the token on the client only (no hydration mismatch, no setState-in-effect). */
const useTokenState = (): TokenState =>
  useSyncExternalStore<TokenState>(
    subscribeNoop,
    () => (tokenStorage.get() ? "present" : "missing"),
    () => "checking",
  );

function FullPageSpinner() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center" aria-busy="true">
      <Loader2 className="h-6 w-6 animate-spin" style={{ color: "var(--secondary)" }} aria-label="Loading" />
    </div>
  );
}

/**
 * Wraps /admin. The backend is the real security boundary (it checks the role
 * on every request); this guard only gives a clean experience:
 *   no token → login · not an admin → "Access denied" · API/network error → retry
 */
export function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const tokenState = useTokenState();

  const meQuery = useQuery<SessionUser, ApiError>({
    queryKey: queryKeys.session.me(),
    queryFn: sessionApi.me,
    enabled: tokenState === "present",
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  useEffect(() => {
    if (tokenState === "missing") {
      router.replace(`${LOGIN_PATH}?redirectTo=${encodeURIComponent(pathname)}`);
    }
  }, [tokenState, router, pathname]);

  if (tokenState !== "present" || meQuery.isLoading) {
    return <FullPageSpinner />;
  }

  if (meQuery.isError) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <ErrorState
          title="Unable to verify your session"
          message={getErrorMessage(meQuery.error)}
          onRetry={() => void meQuery.refetch()}
          retrying={meQuery.isFetching}
        />
      </main>
    );
  }

  if (meQuery.data?.role !== "admin") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <div role="alert" className="ui-state ui-state-error">
          <div className="ui-state-icon">
            <ShieldAlert className="h-5 w-5" aria-hidden />
          </div>
          <h3 className="ui-state-title">Access denied</h3>
          <p className="ui-state-text">This area is only available to administrators.</p>
          <Link href="/" className="ui-btn ui-btn-outline ui-btn-sm">
            Back to home
          </Link>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
