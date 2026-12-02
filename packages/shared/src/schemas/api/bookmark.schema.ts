import { z } from "zod";
import { ITEM_TYPES } from "../../constants/options";

export const bookmarkSchema = z.object({
  itemType: z.enum(ITEM_TYPES),
  itemSlug: z.string().regex(/^[a-z0-9-]{1,80}$/),
});
