// Talks to the email provider (Brevo or Resend).
import { env, isTest } from "../config/env";

export interface Mail {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}

/** Messages captured during tests. */
export const outbox: Mail[] = [];

export async function sendMail(mail: Mail) {
  if (isTest) {
    outbox.push(mail);
    return;
  }
  if (env.MAIL_PROVIDER === "console") {
    console.log(`\n--- email to ${mail.to} ---\n${mail.subject}\n\n${mail.text}\n--- end ---\n`);
    return;
  }
  const match = env.MAIL_FROM.match(/^(.*)<(.+)>$/);
  const sender = match ? { name: match[1]!.trim(), email: match[2]!.trim() } : { name: "AbKya", email: env.MAIL_FROM };
  const request =
    env.MAIL_PROVIDER === "brevo"
      ? {
          url: "https://api.brevo.com/v3/smtp/email",
          headers: { "api-key": env.MAIL_API_KEY } as Record<string, string>,
          body: { sender, to: [{ email: mail.to }], subject: mail.subject, textContent: mail.text, ...(mail.replyTo && { replyTo: { email: mail.replyTo } }) } as object,
        }
      : {
          url: "https://api.resend.com/emails",
          headers: { Authorization: `Bearer ${env.MAIL_API_KEY}` } as Record<string, string>,
          body: { from: env.MAIL_FROM, to: [mail.to], subject: mail.subject, text: mail.text, reply_to: mail.replyTo } as object,
        };
  const res = await fetch(request.url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...request.headers },
    body: JSON.stringify(request.body),
  });
  if (!res.ok) throw new Error(`Email provider returned ${res.status}: ${(await res.text()).slice(0, 300)}`);
}
