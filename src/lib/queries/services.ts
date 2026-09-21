"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createService,
  deleteService,
  getAdminServices,
  getServiceById,
  getServices,
  updateService,
} from "@/lib/api/services.js";

import type {
  CreateServiceInput,
  UpdateServiceInput,
} from "@/types/service.js";

export const serviceQueryKeys = {
  all: ["services"] as const,

  public: () => [...serviceQueryKeys.all, "public"] as const,

  admin: () => [...serviceQueryKeys.all, "admin"] as const,

  detail: (id: string) =>
    [...serviceQueryKeys.all, "detail", id] as const,
};

export function usePublicServices() {
  return useQuery({
    queryKey: serviceQueryKeys.public(),
    queryFn: getServices,
  });
}

export function useAdminServices(accessToken?: string) {
  return useQuery({
    queryKey: serviceQueryKeys.admin(),
    queryFn: () => getAdminServices(accessToken!),
    enabled: Boolean(accessToken),
  });
}

export function useAdminService(
  id: string,
  accessToken?: string,
) {
  return useQuery({
    queryKey: serviceQueryKeys.detail(id),
    queryFn: () => getServiceById(id, accessToken!),
    enabled: Boolean(id && accessToken),
  });
}

export function useCreateService(accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateServiceInput) => {
      if (!accessToken) {
        throw new Error("Authentication required");
      }

      return createService(input, accessToken);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: serviceQueryKeys.all,
      });
    },
  });
}

export function useUpdateService(accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: UpdateServiceInput;
    }) => {
      if (!accessToken) {
        throw new Error("Authentication required");
      }

      return updateService(id, input, accessToken);
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: serviceQueryKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: serviceQueryKeys.detail(variables.id),
      });
    },
  });
}

export function useDeleteService(accessToken?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => {
      if (!accessToken) {
        throw new Error("Authentication required");
      }

      return deleteService(id, accessToken);
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: serviceQueryKeys.all,
      });
    },
  });
}