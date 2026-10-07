// import axios from "axios";
// import type {
//   AxiosError,
//   AxiosInstance,
//   InternalAxiosRequestConfig,
// } from "axios";

// /* ─────────────────────────────  Config  ───────────────────────────── */

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

// const ACCESS_TOKEN_KEY = "accessToken";
// const REQUEST_TIMEOUT_MS = 15_000;

// /** Where users are sent when their session cannot be restored. */
// export const LOGIN_PATH = "/login";

// /** Auth endpoints that must NEVER trigger a silent refresh (would loop). */
// const NO_REFRESH_PATHS = ["/auth/login", "/auth/register", "/auth/refresh"];

// /* ─────────────────────────────  Types  ───────────────────────────── */

// export interface ApiFieldError {
//   path: string;
//   message: string;
// }

// /** Shape returned by the backend error handler. */
// export interface ApiErrorResponse {
//   success: false;
//   message: string;
//   code?: string;
//   errors?: ApiFieldError[];
// }

// /** Single error type used across the whole frontend. */
// export class ApiError extends Error {
//   public readonly statusCode: number;
//   public readonly errors: ApiFieldError[];
//   public readonly code: string | undefined;

//   constructor(
//     message: string,
//     statusCode: number,
//     errors: ApiFieldError[] = [],
//     code?: string,
//   ) {
//     super(message);
//     Object.setPrototypeOf(this, new.target.prototype);

//     this.name = "ApiError";
//     this.statusCode = statusCode;
//     this.errors = errors;
//     this.code = code;
//   }
// }

// /* ─────────────────────────  Token storage  ─────────────────────────
//    After a successful login call:  tokenStorage.set(accessToken)
//    (If you keep the token in Redux instead, change ONLY get/set/clear here.) */

// export const tokenStorage = {
//   get: (): string | null =>
//     typeof window === "undefined"
//       ? null
//       : localStorage.getItem(ACCESS_TOKEN_KEY),

//   set: (token: string): void => {
//     if (typeof window !== "undefined") {
//       localStorage.setItem(ACCESS_TOKEN_KEY, token);
//     }
//   },

//   clear: (): void => {
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(ACCESS_TOKEN_KEY);
//     }
//   },
// };

// /* ─────────────────────────  Axios instance  ───────────────────────── */

// export const apiClient: AxiosInstance = axios.create({
//   baseURL: API_URL,
//   timeout: REQUEST_TIMEOUT_MS,
//   withCredentials: true, // sends the httpOnly refresh-token cookie
// });

// // No manual Content-Type: Axios sets application/json for objects and the
// // correct multipart boundary for FormData automatically.
// apiClient.interceptors.request.use((config) => {
//   const token = tokenStorage.get();

//   if (token) {
//     config.headers.set("Authorization", `Bearer ${token}`);
//   }

//   return config;
// });

// /* ───────────────────  Silent token refresh (single flight)  ─────────────────── */

// let refreshPromise: Promise<string> | null = null;

// const refreshAccessToken = (): Promise<string> => {
//   refreshPromise ??= axios
//     .post<{ data: { accessToken: string } }>(`${API_URL}/auth/refresh`, null, {
//       withCredentials: true,
//       timeout: REQUEST_TIMEOUT_MS,
//     })
//     .then((response) => {
//       const token = response.data.data.accessToken;
//       tokenStorage.set(token);
//       return token;
//     })
//     .finally(() => {
//       refreshPromise = null;
//     });

//   return refreshPromise;
// };

// const redirectToLogin = (): void => {
//   if (typeof window === "undefined") return;

//   const { pathname, search } = window.location;
//   if (pathname.startsWith(LOGIN_PATH)) return;

//   const redirectTo = encodeURIComponent(`${pathname}${search}`);
//   window.location.href = `${LOGIN_PATH}?redirectTo=${redirectTo}`;
// };

// const skipsRefresh = (url: string | undefined): boolean =>
//   NO_REFRESH_PATHS.some((path) => (url ?? "").includes(path));

// /* ─────────────────────────  Error normalisation  ───────────────────────── */

// const toApiError = (error: AxiosError<ApiErrorResponse>): ApiError => {
//   // No response => network down, CORS, server offline or timeout
//   if (!error.response) {
//     return new ApiError(
//       error.code === "ECONNABORTED"
//         ? "The request timed out. Please try again."
//         : "Cannot reach the server. Check your internet connection.",
//       0,
//     );
//   }

//   const { status, data } = error.response;

//   return new ApiError(
//     data?.message ?? error.message ?? "Something went wrong",
//     status,
//     data?.errors ?? [],
//     data?.code,
//   );
// };

// type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

// apiClient.interceptors.response.use(
//   (response) => response,

//   async (error: AxiosError<ApiErrorResponse>) => {
//     const original = error.config as RetriableConfig | undefined;

//     // Expired access token => refresh once, then replay the request
//     if (
//       error.response?.status === 401 &&
//       original &&
//       !original._retry &&
//       !skipsRefresh(original.url)
//     ) {
//       original._retry = true;

//       try {
//         const token = await refreshAccessToken();
//         original.headers.set("Authorization", `Bearer ${token}`);
//         return await apiClient(original);
//       } catch {
//         tokenStorage.clear();
//         redirectToLogin();
//       }
//     }

//     return Promise.reject(toApiError(error));
//   },
// );
import axios from "axios";
import type {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from "axios";

/* ─────────────────────────────  Config  ───────────────────────────── */

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

const ACCESS_TOKEN_KEY = "accessToken";
const REQUEST_TIMEOUT_MS = 15_000;

/** Where users are sent when their session cannot be restored. */
export const LOGIN_PATH = "/login";

/** Only this area of the site needs a logged-in session. */
const PROTECTED_AREA = "/admin";

/** Auth endpoints that must NEVER trigger a silent refresh (would loop). */
const NO_REFRESH_PATHS = ["/auth/login", "/auth/register", "/auth/refresh"];

/* ─────────────────────────────  Types  ───────────────────────────── */

export interface ApiFieldError {
  path: string;
  message: string;
}

/** Shape returned by the backend error handler. */
export interface ApiErrorResponse {
  success: false;
  message: string;
  code?: string;
  errors?: ApiFieldError[];
}

/** Single error type used across the whole frontend. */
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly errors: ApiFieldError[];
  public readonly code: string | undefined;

  constructor(
    message: string,
    statusCode: number,
    errors: ApiFieldError[] = [],
    code?: string,
  ) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
    this.code = code;
  }
}

/* ─────────────────────────  Token storage  ─────────────────────────
   After a successful login call:  tokenStorage.set(accessToken)
   (If you keep the token in Redux instead, change ONLY get/set/clear here.) */

export const tokenStorage = {
  get: (): string | null =>
    typeof window === "undefined"
      ? null
      : localStorage.getItem(ACCESS_TOKEN_KEY),

  set: (token: string): void => {
    if (typeof window !== "undefined") {
      localStorage.setItem(ACCESS_TOKEN_KEY, token);
    }
  },

  clear: (): void => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ACCESS_TOKEN_KEY);
    }
  },
};

/* ─────────────────────────  Axios instance  ───────────────────────── */

export const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: REQUEST_TIMEOUT_MS,
  withCredentials: true, // sends the httpOnly refresh-token cookie
});

// No manual Content-Type: Axios sets application/json for objects and the
// correct multipart boundary for FormData automatically.
apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.get();

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

/* ───────────────────  Silent token refresh (single flight)  ─────────────────── */

let refreshPromise: Promise<string> | null = null;

const refreshAccessToken = (): Promise<string> => {
  refreshPromise ??= axios
    .post<{ data: { accessToken: string } }>(`${API_URL}/auth/refresh`, null, {
      withCredentials: true,
      timeout: REQUEST_TIMEOUT_MS,
    })
    .then((response) => {
      const token = response.data.data.accessToken;
      tokenStorage.set(token);
      return token;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};

/** True while the visitor is inside the admin area (browser only). */
const isInProtectedArea = (): boolean =>
  typeof window !== "undefined" &&
  window.location.pathname.startsWith(PROTECTED_AREA);

const redirectToLogin = (): void => {
  if (typeof window === "undefined") return;

  // Public pages must never bounce a visitor to the login screen
  if (!isInProtectedArea()) return;

  const { pathname, search } = window.location;
  if (pathname.startsWith(LOGIN_PATH)) return;

  const redirectTo = encodeURIComponent(`${pathname}${search}`);
  window.location.href = `${LOGIN_PATH}?redirectTo=${redirectTo}`;
};

const skipsRefresh = (url: string | undefined): boolean =>
  NO_REFRESH_PATHS.some((path) => (url ?? "").includes(path));

/**
 * A silent refresh only makes sense for someone who is (or was) logged in:
 * the failed request carried an access token, or we are inside /admin.
 * Anonymous visitors on public pages never trigger /auth/refresh.
 */
const canTryRefresh = (config: InternalAxiosRequestConfig): boolean =>
  config.headers.has("Authorization") || isInProtectedArea();

/* ─────────────────────────  Error normalisation  ───────────────────────── */

const toApiError = (error: AxiosError<ApiErrorResponse>): ApiError => {
  // No response => network down, CORS, server offline or timeout
  if (!error.response) {
    return new ApiError(
      error.code === "ECONNABORTED"
        ? "The request timed out. Please try again."
        : "Cannot reach the server. Check your internet connection.",
      0,
    );
  }

  const { status, data } = error.response;

  return new ApiError(
    data?.message ?? error.message ?? "Something went wrong",
    status,
    data?.errors ?? [],
    data?.code,
  );
};

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

apiClient.interceptors.response.use(
  (response) => response,

  async (error: AxiosError<ApiErrorResponse>) => {
    const original = error.config as RetriableConfig | undefined;

    // Expired access token => refresh once, then replay the request
    if (
      error.response?.status === 401 &&
      original &&
      !original._retry &&
      !skipsRefresh(original.url) &&
      canTryRefresh(original)
    ) {
      original._retry = true;

      try {
        const token = await refreshAccessToken();
        original.headers.set("Authorization", `Bearer ${token}`);
        return await apiClient(original);
      } catch {
        tokenStorage.clear();
        redirectToLogin();
      }
    }

    return Promise.reject(toApiError(error));
  },
);