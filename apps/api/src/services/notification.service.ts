// Decides which email to send and to whom. The wording lives in templates/.
import { env } from "../config/env";
import { contactEmail } from "../templates/contact.template";
import { feedbackEmail } from "../templates/feedback.template";
import { passwordResetEmail } from "../templates/password-reset.template";
import { sendMail, type Mail } from "./mail.service";

/** Sends a copy of a student's message to the site owner. A failed email never loses the message: it is already saved. */
async function notifyOwner(email: Omit<Mail, "to">) {
  if (!env.CONTACT_INBOX) {
    console.warn("CONTACT_INBOX is empty, so no email was sent. The message is saved in the database.");
    return;
  }
  await sendMail({ to: env.CONTACT_INBOX, ...email }).catch((err) => console.error(err));
}

export const notifyFeedback = (...args: Parameters<typeof feedbackEmail>) => notifyOwner(feedbackEmail(...args));
export const notifyContact = (...args: Parameters<typeof contactEmail>) => notifyOwner(contactEmail(...args));

export async function sendPasswordReset(to: string, token: string) {
  const link = `${env.APP_URL}/reset-password/${token}`;
  await sendMail({ to, ...passwordResetEmail(link) }).catch((err) => console.error(err));
}
