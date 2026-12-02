import { api } from "./http";

export const contactService = {
  send: (data: unknown) => api("/contact", "POST", data),
};
