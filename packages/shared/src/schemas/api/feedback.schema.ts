import { z } from "zod";
import { FEEDBACK_CATEGORIES } from "../../constants/options";

export const feedbackSchema = z.object({
  category: z.enum(FEEDBACK_CATEGORIES),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(2000),
  rating: z.number().int().min(1).max(5).optional(),
  pageUrl: z.string().max(300).optional(),
});
