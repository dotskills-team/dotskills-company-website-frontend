import type {
  AuthResponse,
  LoginInput,
  MeResponse,
  RefreshResponse,
  RegisterInput,
} from "../../types/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

interface ApiErrorResponse {
  success?: boolean;
  message?: string;
}

const request = async <T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> => {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = (await response.json()) as T & ApiErrorResponse;

  if (!response.ok) {
    throw new Error(data.message ?? "Something went wrong");
  }

  return data;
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

// export const logout = (): Promise<void> =>
//   request<void>("/auth/logout", {
//     method: "POST",
//   });

export const logout = async (): Promise<void> => {
  await request<void>('/auth/logout', { method: 'POST' });
  
  // ✅ Local access token clear
  if (typeof window !== 'undefined') {
    localStorage.removeItem('accessToken');
  }
};







export const getMe = (accessToken: string): Promise<MeResponse> =>
  request<MeResponse>("/auth/me", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });