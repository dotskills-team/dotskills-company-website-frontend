
// import type {
//   AuthResponse,
//   LoginInput,
//   MeResponse,
//   RefreshResponse,
//   RegisterInput,
// } from "../../types/auth";

// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL ??
//   "http://localhost:4000/api/v1";

// interface ApiErrorResponse {
//   success?: boolean;
//   message?: string;
// }

// const request = async <T>(
//   endpoint: string,
//   options: RequestInit = {},
// ): Promise<T> => {
//   const response = await fetch(`${API_URL}${endpoint}`, {
//     ...options,
//     credentials: "include",
//     headers: {
//       "Content-Type": "application/json",
//       ...options.headers,
//     },
//   });

//   const data = (await response.json()) as T & ApiErrorResponse;

//   if (!response.ok) {
//     throw new Error(data.message ?? "Something went wrong");
//   }

//   return data;
// };

// export const register = (
//   input: RegisterInput,
// ): Promise<AuthResponse> =>
//   request<AuthResponse>("/auth/register", {
//     method: "POST",
//     body: JSON.stringify(input),
//   });

// export const login = (
//   input: LoginInput,
// ): Promise<AuthResponse> =>
//   request<AuthResponse>("/auth/login", {
//     method: "POST",
//     body: JSON.stringify(input),
//   });

// export const refresh = (): Promise<RefreshResponse> =>
//   request<RefreshResponse>("/auth/refresh", {
//     method: "POST",
//   });

// export const logout = async (): Promise<void> => {
//   await request<void>("/auth/logout", {
//     method: "POST",
//   });

//   if (typeof window !== "undefined") {
//     localStorage.removeItem("accessToken");
//   }
// };

// export const getMe = (
//   accessToken: string,
// ): Promise<MeResponse> =>
//   request<MeResponse>("/auth/me", {
//     method: "GET",
//     headers: {
//       Authorization: `Bearer ${accessToken}`,
//     },
//   });

import type {
  AuthResponse,
  LoginInput,
  MeResponse,
  RefreshResponse,
  RegisterInput,
} from "../../types/auth";

import { ApiError } from "./errors";
import { defaultMessageForStatus } from "./errors";
import type { ApiFieldError } from "./errors";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

interface ApiErrorBody {
  success?: boolean;
  message?: string;
  errors?: ApiFieldError[];
}

async function parseJson<T>(response: Response): Promise<T | null> {
  try {
    return (await response.json()) as T;
  } catch {
    return null; // empty body or non-JSON (e.g. HTML error page)
  }
}

const request = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  let response: Response;

  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  } catch {
    throw new ApiError(
      "Unable to reach the server. Check your internet connection.",
      0,
      undefined,
      "NETWORK_ERROR",
    );
  }

  const data = await parseJson<T & ApiErrorBody>(response);

  if (!response.ok) {
    throw new ApiError(
      data?.message || defaultMessageForStatus(response.status),
      response.status,
      data?.errors,
    );
  }

  // Successful but empty body (e.g. 204 on logout)
  return (data ?? ({} as T)) as T;
};

export const register = (input: RegisterInput): Promise<AuthResponse> =>
  request<AuthResponse>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });

export const login = (input: LoginInput): Promise<AuthResponse> =>
  request<AuthResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });

export const refresh = (): Promise<RefreshResponse> =>
  request<RefreshResponse>("/auth/refresh", {
    method: "POST",
  });

export const logout = async (): Promise<void> => {
  try {
    await request<void>("/auth/logout", { method: "POST" });
  } finally {
    // Always clear the local token, even if the server call fails
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken");
    }
  }
};

export const getMe = (accessToken: string): Promise<MeResponse> =>
  request<MeResponse>("/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });