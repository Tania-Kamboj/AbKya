import { z } from "zod";

export const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address"));

const COMMON = new Set([
  "password", "password1", "password123", "12345678", "123456789", "1234567890",
  "qwerty123", "iloveyou", "11111111", "abcd1234", "india123",
]);

export const passwordSchema = z
  .string()
  .min(8, "Use at least 8 characters")
  .max(72, "Use 72 characters or fewer")
  .refine((p) => !COMMON.has(p.toLowerCase()), "This password is too common. Choose another one.");

export const name = z.string().trim().min(2, "Enter your name").max(60);
