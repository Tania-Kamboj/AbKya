import * as contacts from "../repositories/contact.repository";
import type { NewContactMessage } from "../repositories/contact.repository";
import { notifyContact } from "./notification.service";

export async function submit(message: NewContactMessage) {
  await contacts.create(message);
  await notifyContact(message);
}
