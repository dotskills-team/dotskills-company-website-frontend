export type ContactStatus = "new" | "read" | "replied" | "archived";

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  projectTypes: string[];
  budget: string;
  status: ContactStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ContactFilters {
  page?: number;
  limit?: number;
  search?: string;
  status?: ContactStatus;
}

export interface ContactListResponse {
  success: boolean;
  message: string;
  data: ContactMessage[];
  counts: Record<ContactStatus | "all", number>;
  meta: { page: number; limit: number; total: number; totalPages: number };
}

export interface CreateContactInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  projectTypes: string[];
  budget?: string;
  hpField?: string; // honeypot
}