import { z } from "zod";
import { email, name, passwordSchema } from "./fields";

export const registerSchema = z.object({
  name,
  email,
  password: passwordSchema,
  acceptTerms: z.literal(true, { error: "Please accept the Terms and Privacy Policy" }),
  turnstileToken: z.string().optional(),
});

export const loginSchema = z.object({ email, password: z.string().min(1, "Enter your password").max(200) });

export const forgotSchema = z.object({ email });

export const resetSchema = z.object({ token: z.string().min(20).max(200), password: passwordSchema });
