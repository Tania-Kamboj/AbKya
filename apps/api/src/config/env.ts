import { existsSync } from "node:fs";
import { z } from "zod";

if (process.env.NODE_ENV !== "production" && process.env.NODE_ENV !== "test") {
  for (const path of [".env", "apps/api/.env"]) if (existsSync(path)) process.loadEnvFile(path);
}

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().default(4000), // used by hosting providers in production
  API_PORT: z.coerce.number().default(4000), // used on your computer
  APP_URL: z.url().default("http://localhost:5173"),
  MONGODB_URI: z.string().default("mongodb://127.0.0.1:27017/abkyakarun"),
  JWT_SECRET: z.string().default("dev-only-secret-change-me-in-production-0000"),
  COOKIE_NAME: z.string().default("akk_session"),
  BCRYPT_COST: z.coerce.number().min(4).max(15).default(12),
  MAIL_PROVIDER: z.enum(["console", "brevo", "resend"]).default("console"),
  MAIL_API_KEY: z.string().default(""),
  MAIL_FROM: z.string().default("AbKya <no-reply@example.com>"),
  CONTACT_INBOX: z.string().default(""),
  TURNSTILE_SECRET: z.string().default(""),
});

// On Vercel the site address is known automatically, so APP_URL does not have to be typed in.
if (!process.env.APP_URL && process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  process.env.APP_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
}

const parsed = schema.parse(process.env);

if (parsed.NODE_ENV === "production") {
  const problems: string[] = [];
  if (!process.env.JWT_SECRET || parsed.JWT_SECRET.length < 32) problems.push("JWT_SECRET must be set (32+ characters)");
  if (!process.env.MONGODB_URI) problems.push("MONGODB_URI must be set");
  if (!process.env.APP_URL) problems.push("APP_URL must be set");
  if (parsed.MAIL_PROVIDER === "console") problems.push("MAIL_PROVIDER must be brevo or resend");
  if (!parsed.MAIL_API_KEY) problems.push("MAIL_API_KEY must be set");
  if (!parsed.CONTACT_INBOX) problems.push("CONTACT_INBOX must be set, so feedback reaches you");
  if (problems.length) throw new Error(`Invalid production configuration:\n- ${problems.join("\n- ")}`);
}

export const env = parsed;
export const isProd = env.NODE_ENV === "production";
export const isTest = env.NODE_ENV === "test";
