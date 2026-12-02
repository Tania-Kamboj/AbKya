import type { PublicUser } from "@app/shared";
import { api } from "./http";

export const authService = {
  me: () => api<{ user: PublicUser }>("/auth/me"),
  login: (data: unknown) => api<{ user: PublicUser }>("/auth/login", "POST", data),
  register: (data: unknown) => api<{ user: PublicUser }>("/auth/register", "POST", data),
  logout: () => api("/auth/logout", "POST"),
  forgotPassword: (data: unknown) => api("/auth/forgot-password", "POST", data),
  resetPassword: (data: unknown) => api("/auth/reset-password", "POST", data),
};
