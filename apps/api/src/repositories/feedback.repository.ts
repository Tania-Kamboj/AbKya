import type { feedbackSchema } from "@app/shared";
import type { z } from "zod";
import { Feedback } from "../models";

export type NewFeedback = z.infer<typeof feedbackSchema> & { userId: string };

export const create = (data: NewFeedback) => Feedback.create(data);
export const findByUser = (userId: string) => Feedback.find({ userId }).sort({ createdAt: -1 }).limit(50);
export const exportByUser = (userId: string) => Feedback.find({ userId }).select("category message rating status createdAt -_id").lean();
export const deleteByUser = (userId: string) => Feedback.deleteMany({ userId });
