import { apiClient } from "./client";

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  status: "active" | "inactive";
}

export const sessionApi = {
  async me(): Promise<SessionUser> {
    const { data } = await apiClient.get<{ data: { user: SessionUser } }>(
      "/auth/me",
    );
    return data.data.user;
  },
};