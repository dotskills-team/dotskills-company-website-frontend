"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { contactApi } from "@/lib/api/contact.api";
import type { ApiError } from "@/lib/api/client";
import type {
  ContactFilters,
  ContactListResponse,
  ContactMessage,
  ContactStatus,
  CreateContactInput,
} from "@/types/contact";

export const contactKeys = {
  all: ["contacts"] as const,
  list: (filters: ContactFilters) => ["contacts", "list", filters] as const,
};

/** Public contact form */
export function useSubmitContact() {
  return useMutation<void, ApiError, CreateContactInput>({
    mutationFn: (payload) => contactApi.submit(payload),
  });
}

/** Admin */
export function useContacts(filters: ContactFilters = {}) {
  return useQuery<ContactListResponse, ApiError>({
    queryKey: contactKeys.list(filters),
    queryFn: () => contactApi.list(filters),
    staleTime: 30 * 1000,
    placeholderData: keepPreviousData,
  });
}

export function useUpdateContactStatus() {
  const queryClient = useQueryClient();

  return useMutation<ContactMessage, ApiError, { id: string; status: ContactStatus }>({
    mutationFn: ({ id, status }) => contactApi.updateStatus(id, status),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: contactKeys.all });
    },
  });
}

export function useDeleteContact() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, string>({
    mutationFn: (id) => contactApi.remove(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: contactKeys.all });
    },
  });
}