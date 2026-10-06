import { apiClient } from "./client";

import type {
  ContactFilters,
  ContactListResponse,
  ContactMessage,
  ContactStatus,
  CreateContactInput,
} from "@/types/contact";

const CONTACT_ENDPOINT = "/contacts";

export const contactApi = {
  async submit(payload: CreateContactInput): Promise<void> {
    await apiClient.post(CONTACT_ENDPOINT, payload);
  },

  async list(filters: ContactFilters = {}): Promise<ContactListResponse> {
    const { data } = await apiClient.get<ContactListResponse>(CONTACT_ENDPOINT, { params: filters });
    return data;
  },

  async updateStatus(id: string, status: ContactStatus): Promise<ContactMessage> {
    const { data } = await apiClient.patch<{ data: ContactMessage }>(
      `${CONTACT_ENDPOINT}/${id}/status`,
      { status },
    );
    return data.data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`${CONTACT_ENDPOINT}/${id}`);
  },
};