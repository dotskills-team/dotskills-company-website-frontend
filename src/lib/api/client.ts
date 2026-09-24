import axios from "axios";
import type { AxiosError, AxiosInstance } from "axios";

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  message: string;
  errors?: {
    path: string;
    message: string;
  }[];
}

export class ApiError extends Error {
  public statusCode: number;
  public errors?: {
    path: string;
    message: string;
  }[];

  constructor(
    message: string,
    statusCode: number,
    errors?: {
      path: string;
      message: string;
    }[],
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;

    if (errors !== undefined) {
      this.errors = errors;
    }
  }
}

export const apiClient: AxiosInstance = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:4000/api/v1",

  timeout: 15000,

  withCredentials: true,
});

/**
 * Request interceptor
 *
 * - Attach access token
 * - JSON requests automatically use application/json
 * - FormData requests do NOT get a manual Content-Type
 *
 * Leaving Content-Type unset for FormData is important because
 * the browser/Axios must generate the multipart boundary.
 */
apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("accessToken");

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    /**
     * Do not manually set Content-Type for FormData.
     *
     * Axios/browser will automatically generate:
     *
     * multipart/form-data; boundary=...
     */
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    } else {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error),
);

/**
 * Response interceptor
 */
apiClient.interceptors.response.use(
  (response) => response,

  (error: AxiosError<ApiErrorResponse>) => {
    const statusCode = error.response?.status ?? 500;

    const message =
      error.response?.data?.message ??
      error.message ??
      "Something went wrong";

    const errors = error.response?.data?.errors;

    if (
      statusCode === 401 &&
      typeof window !== "undefined"
    ) {
      localStorage.removeItem("accessToken");

      if (!window.location.pathname.startsWith("/login")) {
        window.location.href = "/login";
      }
    }

    return Promise.reject(
      new ApiError(
        message,
        statusCode,
        errors,
      ),
    );
  },
);