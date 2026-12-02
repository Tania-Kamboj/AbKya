// Sends one test email to CONTACT_INBOX and explains what happened. Run: npm run mail:test
import { env } from "../config/env";
import { sendMail } from "../services/mail.service";

const problems: string[] = [];
if (!env.CONTACT_INBOX) problems.push("CONTACT_INBOX is empty in apps/api/.env");
if (env.MAIL_PROVIDER === "console") problems.push('MAIL_PROVIDER is still "console". Change it to brevo in apps/api/.env');
if (env.MAIL_PROVIDER === "brevo" && !env.MAIL_API_KEY) problems.push("MAIL_API_KEY is empty. Paste your Brevo API key after the = sign");
if (env.MAIL_PROVIDER === "brevo" && env.MAIL_API_KEY.startsWith("xsmtpsib-")) {
  problems.push("This is an SMTP key. You need an API key, which starts with xkeysib-");
}

if (problems.length) {
  console.error(`Not ready yet:\n- ${problems.join("\n- ")}`);
  process.exitCode = 1;
} else {
  try {
    await sendMail({
      to: env.CONTACT_INBOX,
      subject: "Test email from AbKya",
      text: "If you can read this, email is working. Feedback and contact messages will arrive here.",
    });
    console.log(`Brevo accepted the email for ${env.CONTACT_INBOX}. Check your inbox and spam folder in a few minutes.`);
  } catch (error) {
    console.error(`Email was not sent.\n${(error as Error).message}`);
    process.exitCode = 1;
  }
}
