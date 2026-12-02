import { z } from "zod";
import { slug, text } from "./fields";

export const categorySchema = z.object({
  slug,
  name: text,
  summary: text.max(160),
  bestIf: text,
  focus: z.array(text).min(1),
});
