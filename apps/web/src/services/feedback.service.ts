import type { FeedbackDto } from "@app/shared";
import { api } from "./http";

export const feedbackService = {
  send: (data: unknown) => api("/feedback", "POST", data),
  mine: () => api<{ feedback: FeedbackDto[] }>("/feedback/mine"),
};
