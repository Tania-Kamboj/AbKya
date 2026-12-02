import { env } from "../config/env";
import { HttpError } from "../utils/http-error";

/** Cloudflare's human check. Switched off until a secret is configured. */
export async function verifyHuman(token: string | undefined, ip: string | undefined) {
  if (!env.TURNSTILE_SECRET) return;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token ?? "" });
  if (ip) body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json()) as { success: boolean };
  if (!data.success) throw new HttpError(400, "bot_check_failed", "Please complete the human check and try again");
}
