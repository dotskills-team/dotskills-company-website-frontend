import type {
  CreateServiceInput,
  Service,
  ServicesResponse,
  UpdateServiceInput,
} from "../../types/service.js";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:4000/api/v1";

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

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message ?? "Something went wrong");
  }

  return data as T;
};

export const getServices = (): Promise<ServicesResponse> =>
  request<ServicesResponse>("/services");

export const getAdminServices = (
  accessToken: string,
): Promise<ServicesResponse> =>
  request<ServicesResponse>("/services/admin", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

export const getServiceById = (
  id: string,
  accessToken: string,
): Promise<{ data: { service: Service } }> =>
  request<{ data: { service: Service } }>(
    `/services/admin/${id}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );

export const createService = (
  input: CreateServiceInput,
  accessToken: string,
): Promise<{ data: { service: Service } }> =>
  request<{ data: { service: Service } }>("/services", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(input),
  });

export const updateService = (
  id: string,
  input: UpdateServiceInput,
  accessToken: string,
): Promise<{ data: { service: Service } }> =>
  request<{ data: { service: Service } }>(
    `/services/${id}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(input),
    },
  );

export const deleteService = (
  id: string,
  accessToken: string,
): Promise<{ success: boolean; message: string }> =>
  request<{ success: boolean; message: string }>(
    `/services/${id}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );