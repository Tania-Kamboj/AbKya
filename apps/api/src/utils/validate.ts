import type { Request } from "express";
import type { z } from "zod";
import { HttpError } from "./http-error";

/** Parses the request body with a Zod schema; unknown fields are dropped. */
export function parseBody<T>(schema: z.ZodType<T>, req: Request): T {
  const result = schema.safeParse(req.body ?? {});
  if (result.success) return result.data;
  const fields: Record<string, string> = {};
  for (const issue of result.error.issues) fields[issue.path.join(".") || "form"] ??= issue.message;
  throw new HttpError(400, "invalid_input", Object.values(fields)[0] ?? "Check the form and try again", fields);
}
