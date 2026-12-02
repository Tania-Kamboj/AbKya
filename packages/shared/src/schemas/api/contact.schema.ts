import { z } from "zod";
import { email, name } from "./fields";

export const contactSchema = z.object({
  name,
  email,
  subject: z.string().trim().min(3, "Add a subject").max(120),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(3000),
  website: z.string().max(0).optional(), // honeypot: real people leave it empty
  turnstileToken: z.string().optional(),
});
