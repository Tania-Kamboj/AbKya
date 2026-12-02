import type { PublicUser } from "@app/shared";
import { api } from "./http";

export const userService = {
  updateProfile: (data: unknown) => api<{ user: PublicUser }>("/users/me", "PATCH", data),
  changePassword: (data: unknown) => api("/users/me/password", "PATCH", data),
  logoutAll: () => api("/users/me/logout-all", "POST"),
  deleteAccount: (data: unknown) => api("/users/me", "DELETE", data),
  exportUrl: "/api/v1/users/me/export",
};
