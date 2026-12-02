import { ContactMessage } from "../models";

export interface NewContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const create = (data: NewContactMessage) => ContactMessage.create(data);
