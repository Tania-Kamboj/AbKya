import { z } from "zod";
import { CLASS_LEVELS } from "../../constants/options";
import { STREAM_SLUGS } from "../../constants/streams";
import { name, passwordSchema } from "./fields";

export const profileSchema = z.object({
  name: name.optional(),
  classLevel: z.enum(CLASS_LEVELS).nullable().optional(),
  stream: z.enum(STREAM_SLUGS).nullable().optional(),
  state: z.string().trim().max(60).optional(),
  city: z.string().trim().max(60).optional(),
});

export const changePasswordSchema = z.object({ currentPassword: z.string().min(1).max(200), newPassword: passwordSchema });

export const deleteAccountSchema = z.object({ password: z.string().min(1).max(200) });
